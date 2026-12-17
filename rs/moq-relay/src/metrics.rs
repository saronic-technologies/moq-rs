//! Process and cache measurements for the private Prometheus endpoint.
use std::fmt::{Display, Write};

fn metric(out: &mut String, name: &str, help: &str, value: impl Display) {
	let kind = if name.ends_with("_total") { "counter" } else { "gauge" };
	let _ = writeln!(out, "# HELP moq_relay_{name} {help}");
	let _ = writeln!(out, "# TYPE moq_relay_{name} {kind}");
	let _ = writeln!(out, "moq_relay_{name} {value}");
}

pub(super) fn append(out: &mut String, pool: Option<&moq_net::cache::Pool>) {
	if let Some(pool) = pool {
		metric(
			out,
			"cache_used_bytes",
			"Cached payload and group overhead.",
			pool.used(),
		);
		if let Some(budget) = pool.capacity() {
			metric(out, "cache_budget_bytes", "Current cache target when bounded.", budget);
		}
		metric(
			out,
			"cache_evictions_total",
			"Groups evicted by age or cache pressure.",
			pool.evictions(),
		);
	}

	let net = moq_net::stats::Diagnostics::snapshot();
	metric(
		out,
		"lite_pending",
		"Lite registrations waiting for setup.",
		net.lite_pending,
	);
	metric(out, "lite_active", "Open Lite registrations.", net.lite_active);
	metric(out, "lite_starts_total", "Lite registration attempts.", net.lite_starts);
	metric(
		out,
		"lite_cancellations_total",
		"Lite registrations removed without a clean finish, including errors.",
		net.lite_cancellations,
	);
	metric(
		out,
		"lite_completions_total",
		"Lite registrations closed by an upstream finish.",
		net.lite_completions,
	);
	metric(
		out,
		"waiting_groups",
		"Groups waiting to open a stream.",
		net.waiting_groups,
	);
	metric(
		out,
		"oldest_group_wait_seconds",
		"Age of the oldest pending stream open, or zero if none.",
		net.oldest_group_wait.as_secs_f64(),
	);
	metric(
		out,
		"blocked_writers",
		"Stream writes waiting for the transport.",
		net.blocked_writers,
	);
	metric(
		out,
		"blocked_bytes",
		"Bytes held per pending write including frame batches.",
		net.blocked_bytes,
	);
	metric(out, "routed_active", "Routed tracks with readers.", net.routed_active);
	metric(
		out,
		"routed_idle",
		"Unfinished routes without readers.",
		net.routed_idle,
	);
	metric(
		out,
		"routed_finished",
		"Finished or aborted tracks awaiting cleanup.",
		net.routed_finished,
	);
	metric(
		out,
		"routed_metadata",
		"Metadata entries held by live broadcast routes.",
		net.routed_metadata,
	);
	metric(
		out,
		"routed_evictions_total",
		"Routed tracks removed after their idle period.",
		net.routed_evictions,
	);
	#[cfg(feature = "quinn")]
	transport(out);
	#[cfg(feature = "jemalloc")]
	allocator(out);
}

#[cfg(feature = "quinn")]
fn transport(out: &mut String) {
	let quic = quinn::process_stats();
	metric(
		out,
		"quinn_connections",
		"Established QUIC connections.",
		quic.connections,
	);
	metric(
		out,
		"quinn_notifications",
		"Registered send stream notifications.",
		quic.stopped_registrations,
	);
	metric(
		out,
		"quinn_waiters",
		"Waiters on send stream notifications.",
		quic.stopped_waiters,
	);
	metric(
		out,
		"quinn_notifications_without_waiters",
		"Send stream registrations without any waiters.",
		quic.stopped_without_waiters,
	);
	metric(
		out,
		"quinn_cancelled_notifications_total",
		"Registrations released when the last waiter cancelled.",
		quic.stopped_cancelled_total,
	);
	metric(
		out,
		"quinn_blocked_writers",
		"QUIC streams waiting to resume a write.",
		quic.blocked_writers,
	);
	metric(
		out,
		"quinn_buffered_send_bytes",
		"Payload bytes charged to QUIC send windows.",
		quic.buffered_send_bytes,
	);
	metric(
		out,
		"quinn_blocked_send_bytes",
		"Send window bytes on streams with a blocked writer.",
		quic.blocked_send_bytes,
	);
	metric(
		out,
		"quinn_available_uni_streams",
		"Additional unidirectional streams allowed by peers.",
		quic.available_uni_streams,
	);
	metric(
		out,
		"quinn_connections_without_uni_credit",
		"Connections without credit to open a unidirectional stream.",
		quic.connections_without_uni_credit,
	);
	metric(
		out,
		"quinn_max_rtt_seconds",
		"Maximum smoothed RTT across established paths with measurements.",
		quic.max_rtt.as_secs_f64(),
	);
	metric(
		out,
		"quinn_sent_bytes_total",
		"UDP payload bytes sent.",
		quic.sent_bytes_total,
	);
	metric(
		out,
		"quinn_sent_packets_total",
		"QUIC packets sent.",
		quic.sent_packets_total,
	);
	metric(
		out,
		"quinn_lost_packets_total",
		"QUIC packets declared lost.",
		quic.lost_packets_total,
	);
}

#[cfg(feature = "jemalloc")]
fn allocator(out: &mut String) {
	use tikv_jemalloc_ctl::{epoch, stats};
	// Refresh once per scrape. A failed read must not look like a zero allocation.
	if epoch::advance().is_err() {
		return;
	}
	if let Ok(bytes) = stats::allocated::read() {
		metric(
			out,
			"jemalloc_allocated_bytes",
			"Bytes allocated by the application.",
			bytes,
		);
	}
	if let Ok(bytes) = stats::active::read() {
		metric(out, "jemalloc_active_bytes", "Bytes in active allocator pages.", bytes);
	}
	if let Ok(bytes) = stats::resident::read() {
		metric(
			out,
			"jemalloc_resident_bytes",
			"Resident bytes attributed to the allocator.",
			bytes,
		);
	}
}

#[cfg(test)]
mod tests {
	#[test]
	fn scrape_reports_the_current_budget_and_omits_unbounded_targets() {
		let pool = moq_net::cache::Pool::new(256);
		let mut out = String::new();
		super::append(&mut out, Some(&pool));
		assert!(out.contains("\nmoq_relay_cache_budget_bytes 256\n"));
		assert!(out.contains("# TYPE moq_relay_cache_evictions_total counter\n"));
		assert!(out.contains("# TYPE moq_relay_lite_active gauge\n"));
		#[cfg(feature = "quinn")]
		assert!(out.contains("# TYPE moq_relay_quinn_waiters gauge\n"));
		#[cfg(feature = "jemalloc")]
		assert!(out.contains("# TYPE moq_relay_jemalloc_allocated_bytes gauge\n"));
		pool.resize(None);
		out.clear();
		super::append(&mut out, Some(&pool));
		assert!(!out.contains("cache_budget_bytes"));
		assert!(out.contains("\nmoq_relay_cache_used_bytes 0\n"));
	}
}
