//! This test needs a separate process because it reads process-wide counters.

use moq_net::{Origin, broadcast, stats::Diagnostics};
use tokio::time::{Duration, sleep};

#[tokio::test(start_paused = true)]
async fn route_eviction_preserves_metadata_until_the_broadcast_closes() {
	let origin = Origin::random().produce();
	let source = origin
		.create_broadcast("test", broadcast::Route::new().with_announce(true))
		.unwrap();
	let mut dynamic = source.dynamic();
	sleep(Duration::from_millis(1)).await;
	let broadcast = origin.consume().request_broadcast("test").await.unwrap();
	let reader = broadcast.track("video").unwrap();
	let mut producer = dynamic.requested_track().await.unwrap().accept(None);
	reader.info().await.unwrap();
	assert_eq!(Diagnostics::snapshot().routed_active, 1);
	drop(reader);
	sleep(Duration::from_millis(1)).await;
	assert_eq!(Diagnostics::snapshot().routed_idle, 1);
	producer.finish().unwrap();
	sleep(Duration::from_millis(1)).await;
	assert_eq!(Diagnostics::snapshot().routed_finished, 1);
	sleep(Duration::from_secs(60)).await;
	let expired = Diagnostics::snapshot();
	assert_eq!(expired.routed_active + expired.routed_idle + expired.routed_finished, 0);
	assert_eq!(expired.routed_evictions, 1);
	assert_eq!(expired.routed_metadata, 1);
	drop((producer, broadcast, dynamic, source, origin));
	sleep(Duration::from_secs(60)).await;
	assert_eq!(Diagnostics::snapshot().routed_metadata, 0);
}
