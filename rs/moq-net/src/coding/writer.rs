use std::fmt::Debug;
use std::ops::{Deref, DerefMut};

use crate::{Error, coding::*, ietf, stats::diagnostics::CURRENT};

/// A wrapper around a [web_transport_trait::SendStream] that will reset on Drop.
pub struct Writer<S: web_transport_trait::SendStream, V> {
	stream: Option<S>,
	buffer: bytes::BytesMut,
	batch_bytes: usize,
	version: V,
}

struct Batch<'a, S: web_transport_trait::SendStream, V>(&'a mut Writer<S, V>);

impl<S: web_transport_trait::SendStream, V> Deref for Batch<'_, S, V> {
	type Target = Writer<S, V>;
	fn deref(&self) -> &Self::Target {
		self.0
	}
}

impl<S: web_transport_trait::SendStream, V> DerefMut for Batch<'_, S, V> {
	fn deref_mut(&mut self) -> &mut Self::Target {
		self.0
	}
}

impl<S: web_transport_trait::SendStream, V> Drop for Batch<'_, S, V> {
	fn drop(&mut self) {
		self.0.batch_bytes = 0;
	}
}

impl<S: web_transport_trait::SendStream, V> Writer<S, V> {
	/// Create a new writer for the given stream and version.
	pub fn new(stream: S, version: V) -> Self {
		Self {
			stream: Some(stream),
			buffer: Default::default(),
			batch_bytes: 0,
			version,
		}
	}

	// A stalled header holds the entire batch. Count the shared payload once,
	// even if the current write is a clone of one frame in that batch.
	pub(crate) fn batch(&mut self, frames: &crate::frame::Buffer) -> impl DerefMut<Target = Self> + '_ {
		self.batch_bytes = frames.filled().iter().map(|frame| frame.payload.len()).sum();
		Batch(self)
	}

	/// Encode the given message to the stream.
	pub async fn encode<T: Encode<V> + Debug>(&mut self, msg: &T) -> Result<(), Error>
	where
		V: Clone,
	{
		self.buffer.clear();
		msg.encode(&mut self.buffer, self.version.clone())?;

		while !self.buffer.is_empty() {
			let size = self.buffer.len().max(self.batch_bytes);
			let write = self.stream.as_mut().unwrap().write_buf(&mut self.buffer);
			CURRENT.write(size, write).await.map_err(Error::from_transport)?;
		}

		Ok(())
	}

	pub(crate) async fn write<Buf: bytes::Buf + Send>(&mut self, buf: &mut Buf) -> Result<usize, Error> {
		let size = buf.remaining().max(self.batch_bytes);
		let write = self.stream.as_mut().unwrap().write_buf(buf);
		CURRENT.write(size, write).await.map_err(Error::from_transport)
	}

	/// Write the entire `Buf` to the stream.
	///
	/// NOTE: This can avoid performing a copy when using `Bytes`.
	pub async fn write_all<Buf: bytes::Buf + Send>(&mut self, buf: &mut Buf) -> Result<(), Error> {
		while buf.has_remaining() {
			self.write(buf).await?;
		}
		Ok(())
	}

	/// Write the entire [`bytes::Bytes`] chunk to the stream.
	pub async fn write_chunk(&mut self, chunk: bytes::Bytes) -> Result<(), Error> {
		let size = chunk.len().max(self.batch_bytes);
		let write = self.stream.as_mut().unwrap().write_chunk(chunk);
		CURRENT.write(size, write).await.map_err(Error::from_transport)
	}

	/// Mark the stream as finished.
	pub fn finish(&mut self) -> Result<(), Error> {
		self.stream.as_mut().unwrap().finish().map_err(Error::from_transport)
	}

	/// Abort the stream with the given error.
	///
	/// Consumes the writer: a later write won't compile, and the [`Drop`] fallback can't
	/// reset a second time and overwrite the reason with a plain [`Error::Cancel`].
	pub fn abort(mut self, err: &Error) {
		if let Some(mut stream) = self.stream.take() {
			stream.reset(err.to_code());
		}
	}

	/// Finish the stream and wait for the peer to acknowledge everything written.
	///
	/// [`Self::finish`] alone is not enough to deliver a final message. A stream that has sent
	/// its FIN is still retransmitting unacknowledged data, and a RESET_STREAM from that state
	/// discards it, so the [`Drop`] fallback below can throw away bytes the peer never read.
	/// Consuming the writer is what removes that fallback, and waiting for the acknowledgement
	/// is what makes the bytes safe.
	pub async fn close(mut self) -> Result<(), Error> {
		let Some(mut stream) = self.stream.take() else {
			return Ok(());
		};

		stream.finish().map_err(Error::from_transport)?;
		stream.closed().await.map_err(Error::from_transport)?;

		Ok(())
	}

	/// Wait for the stream to be closed, or the [Self::finish] to be acknowledged by the peer.
	pub async fn closed(&mut self) -> Result<(), Error> {
		self.stream
			.as_mut()
			.unwrap()
			.closed()
			.await
			.map_err(Error::from_transport)?;
		Ok(())
	}

	/// Set the stream's send order: streams with HIGHER values are transmitted first.
	///
	/// This is the transport trait's convention (matching W3C `sendOrder` and quinn's
	/// scheduler) and the model's [`Subscription::priority`](crate::track::Subscription),
	/// where higher values preempt lower ones. The lite priority queue's rank is the
	/// opposite (0 = most urgent); rank holders convert via `PriorityHandle::send_order`.
	pub fn set_priority(&mut self, send_order: u8) {
		self.stream.as_mut().unwrap().set_priority(send_order);
	}

	/// Cast the writer to a different version, used during version negotiation.
	pub fn with_version<O>(mut self, version: O) -> Writer<S, O> {
		Writer {
			// We need to use an Option so Drop doesn't reset the stream.
			stream: self.stream.take(),
			buffer: std::mem::take(&mut self.buffer),
			batch_bytes: 0,
			version,
		}
	}
}

impl<S: web_transport_trait::SendStream> Writer<S, ietf::Version> {
	/// Encode an IETF `Message` to the stream, writing `[type_id][size][body]`.
	pub async fn encode_message<T: ietf::Message>(&mut self, msg: &T) -> Result<(), Error> {
		self.encode(&T::ID).await?;
		self.encode(msg).await
	}
}

impl<S: web_transport_trait::SendStream, V> Drop for Writer<S, V> {
	fn drop(&mut self) {
		if let Some(mut stream) = self.stream.take() {
			// Unlike the Quinn default, we abort the stream on drop.
			stream.reset(Error::Cancel.to_code());
		}
	}
}

#[cfg(test)]
mod tests {
	use super::*;
	use crate::lite::test_transport::{Log, SinkSend};

	#[test]
	fn blocked_header_accounts_for_the_batch_only_until_the_writer_returns() {
		let mut writer = Writer::new(SinkSend::new(Log::default()), crate::lite::Version::Lite05);
		let mut frames = crate::frame::Buffer::new();
		for payload in ["first", "second"] {
			frames
				.push(crate::frame::Frame {
					timestamp: crate::Timestamp::from_millis(0).unwrap(),
					payload: payload.into(),
				})
				.unwrap();
		}
		assert_eq!(writer.batch(&frames).batch_bytes, 11);
		assert_eq!(writer.batch_bytes, 0);
	}

	#[test]
	fn set_priority_forwards_send_order() {
		let log = Log::default();
		let mut writer = Writer::new(SinkSend::new(log.clone()), crate::lite::Version::Lite05);

		for send_order in 0u8..=255 {
			writer.set_priority(send_order);
		}

		assert_eq!(log.priorities(), (0u8..=255).collect::<Vec<_>>());
	}
}
