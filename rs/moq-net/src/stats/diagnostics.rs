use std::{
	collections::BTreeSet,
	future::poll_fn,
	sync::{
		LazyLock, Mutex,
		atomic::{AtomicU64, Ordering::Relaxed},
	},
	time::Duration,
};

use web_async::time::Instant;

/// Process-wide resource use, independent of traffic tiers and broadcast publication.
#[derive(Debug, Clone, Default)]
#[non_exhaustive]
pub struct Diagnostics {
	/// Lite registrations waiting for the subscription to open.
	pub lite_pending: u64,
	/// Lite registrations serving an open subscription.
	pub lite_active: u64,
	/// Lite registration attempts since process start.
	pub lite_starts: u64,
	/// Registrations released without a clean upstream finish, including failures.
	pub lite_cancellations: u64,
	/// Registrations closed by a clean upstream finish.
	pub lite_completions: u64,
	/// Live groups waiting for the transport to open a stream.
	pub waiting_groups: u64,
	/// Time spent by the oldest waiting group, zero when none are waiting.
	pub oldest_group_wait: Duration,
	/// Stream writes pending on the transport.
	pub blocked_writers: u64,
	/// Bytes in pending writes or their retained frame batches, counted per writer.
	pub blocked_bytes: u64,
	/// Unfinished routed tracks with readers.
	pub routed_active: u64,
	/// Unfinished routed tracks waiting for a reader to return.
	pub routed_idle: u64,
	/// Finished or aborted routed tracks awaiting cleanup.
	pub routed_finished: u64,
	/// Immutable track metadata entries retained by live broadcast routes.
	pub routed_metadata: u64,
	/// Routed tracks removed after their idle period.
	pub routed_evictions: u64,
}

impl Diagnostics {
	/// Read current values. Concurrent changes may fall between individual reads.
	pub fn snapshot() -> Self {
		CURRENT.snapshot()
	}
}

pub(crate) static CURRENT: LazyLock<Counters> = LazyLock::new(Counters::default);

#[derive(Default)]
pub(crate) struct Counters {
	lite_pending: AtomicU64,
	lite_active: AtomicU64,
	lite_starts: AtomicU64,
	lite_cancellations: AtomicU64,
	lite_completions: AtomicU64,
	// A sequence number breaks ties when several opens block on the same tick.
	next_wait: AtomicU64,
	waiting: Mutex<BTreeSet<(Instant, u64)>>,
	blocked_writers: AtomicU64,
	blocked_bytes: AtomicU64,
	routed_active: AtomicU64,
	routed_idle: AtomicU64,
	routed_finished: AtomicU64,
	pub(crate) routed_metadata: AtomicU64,
	pub(crate) routed_evictions: AtomicU64,
}

impl Counters {
	fn snapshot(&self) -> Diagnostics {
		let waiting = self.waiting.lock().unwrap();
		Diagnostics {
			lite_pending: self.lite_pending.load(Relaxed),
			lite_active: self.lite_active.load(Relaxed),
			lite_starts: self.lite_starts.load(Relaxed),
			lite_cancellations: self.lite_cancellations.load(Relaxed),
			lite_completions: self.lite_completions.load(Relaxed),
			waiting_groups: waiting.len() as u64,
			oldest_group_wait: waiting.first().map(|(at, _)| at.elapsed()).unwrap_or_default(),
			blocked_writers: self.blocked_writers.load(Relaxed),
			blocked_bytes: self.blocked_bytes.load(Relaxed),
			routed_active: self.routed_active.load(Relaxed),
			routed_idle: self.routed_idle.load(Relaxed),
			routed_finished: self.routed_finished.load(Relaxed),
			routed_metadata: self.routed_metadata.load(Relaxed),
			routed_evictions: self.routed_evictions.load(Relaxed),
		}
	}

	pub(crate) fn register(&self) -> Registration<'_> {
		self.lite_starts.fetch_add(1, Relaxed);
		Registration {
			counters: self,
			state: Gauge::new(&self.lite_pending, 1),
			completed: false,
		}
	}

	pub(crate) fn route(&self, used: bool, ended: bool) -> Gauge<'_> {
		let counter = match (used, ended) {
			(_, true) => &self.routed_finished,
			(true, false) => &self.routed_active,
			(false, false) => &self.routed_idle,
		};
		Gauge::new(counter, 1)
	}

	pub(crate) async fn open<F: Future>(&self, future: F) -> F::Output {
		on_pending(future, || {
			let key = (Instant::now(), self.next_wait.fetch_add(1, Relaxed));
			self.waiting.lock().unwrap().insert(key);
			Waiting { counters: self, key }
		})
		.await
	}

	pub(crate) async fn write<F: Future>(&self, bytes: usize, future: F) -> F::Output {
		on_pending(future, || {
			(
				Gauge::new(&self.blocked_writers, 1),
				Gauge::new(&self.blocked_bytes, bytes as u64),
			)
		})
		.await
	}
}

// Only instrument writes and opens that actually suspend. The guard lives
// through repeat polls and is released on completion or cancellation.
async fn on_pending<F: Future, G>(future: F, start: impl Fn() -> G) -> F::Output {
	let mut future = std::pin::pin!(future);
	let mut guard = None;
	poll_fn(|cx| {
		let result = future.as_mut().poll(cx);
		if result.is_pending() {
			guard.get_or_insert_with(&start);
		}
		result
	})
	.await
}

struct Waiting<'a> {
	counters: &'a Counters,
	key: (Instant, u64),
}

impl Drop for Waiting<'_> {
	fn drop(&mut self) {
		self.counters.waiting.lock().unwrap().remove(&self.key);
	}
}

pub(crate) struct Gauge<'a>(&'a AtomicU64, u64);

impl<'a> Gauge<'a> {
	fn new(counter: &'a AtomicU64, amount: u64) -> Self {
		counter.fetch_add(amount, Relaxed);
		Self(counter, amount)
	}
}

impl Drop for Gauge<'_> {
	fn drop(&mut self) {
		self.0.fetch_sub(self.1, Relaxed);
	}
}

pub(crate) struct Registration<'a> {
	counters: &'a Counters,
	state: Gauge<'a>,
	completed: bool,
}

impl Registration<'_> {
	pub(crate) fn activate(&mut self) {
		self.state = Gauge::new(&self.counters.lite_active, 1);
	}

	pub(crate) fn complete(&mut self) {
		self.completed = true;
	}
}

impl Drop for Registration<'_> {
	fn drop(&mut self) {
		if self.completed {
			self.counters.lite_completions.fetch_add(1, Relaxed);
		} else {
			self.counters.lite_cancellations.fetch_add(1, Relaxed);
		}
	}
}

#[cfg(test)]
mod tests {
	use super::*;
	use std::future::pending;

	#[test]
	fn registration_counts_pending_and_active_cancellations_separately_from_fin() {
		let counters = Counters::default();
		let cancelled = counters.register();
		let mut done = counters.register();
		let mut interrupted = counters.register();
		done.activate();
		interrupted.activate();
		let live = counters.snapshot();
		assert_eq!((live.lite_starts, live.lite_pending, live.lite_active), (3, 1, 2));
		drop(cancelled);
		drop(interrupted);
		done.complete();
		drop(done);
		let closed = counters.snapshot();
		assert_eq!((closed.lite_pending, closed.lite_active), (0, 0));
		assert_eq!((closed.lite_cancellations, closed.lite_completions), (2, 1));
	}

	#[tokio::test(start_paused = true)]
	async fn cancelling_the_oldest_open_exposes_the_next_wait() {
		let counters = Counters::default();
		let mut first = Box::pin(counters.open(pending::<()>()));
		let mut second = Box::pin(counters.open(pending::<()>()));
		let mut third = Box::pin(counters.open(pending::<()>()));
		assert!(futures::poll!(&mut first).is_pending());
		tokio::time::advance(Duration::from_secs(2)).await;
		assert!(futures::poll!(&mut second).is_pending());
		assert!(futures::poll!(&mut third).is_pending());
		tokio::time::advance(Duration::from_secs(1)).await;
		assert!(futures::poll!(&mut first).is_pending());
		assert_eq!(counters.snapshot().waiting_groups, 3);
		assert_eq!(counters.snapshot().oldest_group_wait, Duration::from_secs(3));
		drop(first);
		drop(second);
		assert_eq!(counters.snapshot().waiting_groups, 1);
		assert_eq!(counters.snapshot().oldest_group_wait, Duration::from_secs(1));
		drop(third);
		assert_eq!(counters.snapshot().waiting_groups, 0);
		assert_eq!(counters.snapshot().oldest_group_wait, Duration::ZERO);
	}

	#[tokio::test]
	async fn blocked_writes_release_bytes_on_completion_and_cancellation() {
		let counters = Counters::default();
		let (resume, gate) = futures::channel::oneshot::channel();
		let mut cancelled = Box::pin(counters.write(20, pending::<()>()));
		let mut done = Box::pin(counters.write(7, gate));
		assert!(futures::poll!(&mut cancelled).is_pending());
		assert!(futures::poll!(&mut done).is_pending());
		assert!(futures::poll!(&mut done).is_pending());
		let both = counters.snapshot();
		assert_eq!((both.blocked_writers, both.blocked_bytes), (2, 27));
		drop(cancelled);
		assert_eq!(counters.snapshot().blocked_bytes, 7);
		resume.send(()).unwrap();
		done.await.unwrap();
		let empty = counters.snapshot();
		assert_eq!((empty.blocked_writers, empty.blocked_bytes), (0, 0));
	}
}
