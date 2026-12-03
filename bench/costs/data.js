window.BENCHMARK_DATA = {
  "lastUpdate": 1796282257790,
  "repoUrl": "https://github.com/saronic-technologies/moq-rs",
  "entries": {
    "MoQ nightly costs": [
      {
        "commit": {
          "author": {
            "name": "Luke Curley",
            "username": "kixelated",
            "email": "kixelated@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2dcb5f89948d9d2ff2822e795ccec6537f0e173a",
          "message": "feat(json)!: moq-json writes take a value and a time (#8938)\n\nCo-authored-by: quest fixer <quest-fixer@localhost>",
          "timestamp": "2026-11-17T17:28:45Z",
          "url": "https://github.com/saronic-technologies/moq-rs/commit/2dcb5f89948d9d2ff2822e795ccec6537f0e173a"
        },
        "date": 1795417764814,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=20/probes=0/us_per_update",
            "value": 24.817,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=200/probes=0/us_per_update",
            "value": 19.084,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=20/probes=0/us_per_update",
            "value": 17.469,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=200/probes=0/us_per_update",
            "value": 35.157,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=20/probes=0/us_per_update",
            "value": 44.043,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=200/probes=0/us_per_update",
            "value": 40.145,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=0ms/ns_per_callback",
            "value": 326.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=80ms/ns_per_callback",
            "value": 160.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=0ms/ns_per_callback",
            "value": 135.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=80ms/ns_per_callback",
            "value": 90.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=0ms/ns_per_callback",
            "value": 89.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=80ms/ns_per_callback",
            "value": 110.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=0ms/ns_per_callback",
            "value": 38.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=80ms/ns_per_callback",
            "value": 41.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=0ms/ns_per_callback",
            "value": 33.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=80ms/ns_per_callback",
            "value": 32.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=0ms/ns_per_callback",
            "value": 38.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=80ms/ns_per_callback",
            "value": 52.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=0ms/ns_per_callback",
            "value": 35.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=80ms/ns_per_callback",
            "value": 38.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=0ms/ns_per_callback",
            "value": 34.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=80ms/ns_per_callback",
            "value": 31.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=0ms/ns_per_callback",
            "value": 30.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=80ms/ns_per_callback",
            "value": 30.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 7282,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 17090,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 52745,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 251436,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 13527,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 42404,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 198661,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 48796,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=estimate/ns_per_op",
            "value": 55519,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=estimate/ns_per_op",
            "value": 54885,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 264901,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 8207,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 17261,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 52347,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 219995,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=demand/ns_per_op",
            "value": 17998,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=demand/ns_per_op",
            "value": 48098,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=demand/ns_per_op",
            "value": 231379,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=demand/ns_per_op",
            "value": 53326,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=demand/ns_per_op",
            "value": 58862,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=demand/ns_per_op",
            "value": 57075,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 304756,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 4171,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 12973,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 45513,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 242849,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 12919,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 44902,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 342839,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 47999,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=ceiling/ns_per_op",
            "value": 60026,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=ceiling/ns_per_op",
            "value": 51057,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 324178,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 139,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4440,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 63750,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1011808,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4925,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=peek/ns_per_op",
            "value": 59200,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1059088,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=peek/ns_per_op",
            "value": 59707,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=peek/ns_per_op",
            "value": 69052,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=peek/ns_per_op",
            "value": 61248,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 246213,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=1/update_us",
            "value": 346.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=8/update_us",
            "value": 971.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=32/update_us",
            "value": 2667.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=1/update_us",
            "value": 337.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=8/update_us",
            "value": 2183.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=32/update_us",
            "value": 9613,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=1/update_us",
            "value": 1304,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=8/update_us",
            "value": 9653.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=32/update_us",
            "value": 37951.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=1/update_us",
            "value": 185.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=8/update_us",
            "value": 610.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=32/update_us",
            "value": 2230.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=1/update_us",
            "value": 291.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=8/update_us",
            "value": 1857,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=32/update_us",
            "value": 7186.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=1/update_us",
            "value": 967.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=8/update_us",
            "value": 7043.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=32/update_us",
            "value": 27085,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=1/update_us",
            "value": 95.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=8/update_us",
            "value": 476.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=32/update_us",
            "value": 1934.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=1/update_us",
            "value": 266.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=8/update_us",
            "value": 1779.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=32/update_us",
            "value": 7229,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=1/update_us",
            "value": 979.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=8/update_us",
            "value": 7078.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=32/update_us",
            "value": 27649.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=1/update_us",
            "value": 110.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=8/update_us",
            "value": 496.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=32/update_us",
            "value": 1930.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=1/update_us",
            "value": 317.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=8/update_us",
            "value": 2024.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=32/update_us",
            "value": 7176.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=1/update_us",
            "value": 995.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=8/update_us",
            "value": 7312.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=32/update_us",
            "value": 29549.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=1/update_us",
            "value": 169.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=8/update_us",
            "value": 805.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=32/update_us",
            "value": 3244.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=1/update_us",
            "value": 368,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=8/update_us",
            "value": 2745.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=32/update_us",
            "value": 11307,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=1/update_us",
            "value": 1315.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=8/update_us",
            "value": 10810.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=32/update_us",
            "value": 44237.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=1/update_us",
            "value": 15.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=8/update_us",
            "value": 64.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=32/update_us",
            "value": 347.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=1/update_us",
            "value": 34.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=8/update_us",
            "value": 263.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=32/update_us",
            "value": 927.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=1/update_us",
            "value": 170.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=8/update_us",
            "value": 869.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=32/update_us",
            "value": 3087.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=1/create_remove_and_read_us",
            "value": 28.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=8/create_remove_and_read_us",
            "value": 27.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=32/create_remove_and_read_us",
            "value": 84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=1/create_remove_and_read_us",
            "value": 23.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=8/create_remove_and_read_us",
            "value": 28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=32/create_remove_and_read_us",
            "value": 28.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=1/create_remove_and_read_us",
            "value": 6.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=8/create_remove_and_read_us",
            "value": 10,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=32/create_remove_and_read_us",
            "value": 43.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=1/update_and_read_us",
            "value": 99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=8/update_and_read_us",
            "value": 48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=32/update_and_read_us",
            "value": 62.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=1/update_and_read_us",
            "value": 28.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=8/update_and_read_us",
            "value": 30.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=32/update_and_read_us",
            "value": 51.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=1/update_and_read_us",
            "value": 28.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=8/update_and_read_us",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=32/update_and_read_us",
            "value": 44.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=1/update_and_read_us",
            "value": 20.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=8/update_and_read_us",
            "value": 14.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=32/update_and_read_us",
            "value": 34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=1/update_and_read_us",
            "value": 14.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=8/update_and_read_us",
            "value": 17.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=32/update_and_read_us",
            "value": 35.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=1/update_and_read_us",
            "value": 109.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=8/update_and_read_us",
            "value": 27.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=32/update_and_read_us",
            "value": 39.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=1/grant_update_us",
            "value": 9.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=8/grant_update_us",
            "value": 20.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=32/grant_update_us",
            "value": 69.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=1/grant_update_us",
            "value": 7.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=8/grant_update_us",
            "value": 57.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=32/grant_update_us",
            "value": 223.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=1/grant_update_us",
            "value": 27.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=8/grant_update_us",
            "value": 217.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=32/grant_update_us",
            "value": 904.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=1/update_us",
            "value": 530.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=8/update_us",
            "value": 205.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=32/update_us",
            "value": 306.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=1/update_us",
            "value": 293.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=8/update_us",
            "value": 448.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=32/update_us",
            "value": 741.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=1/update_us",
            "value": 842.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=8/update_us",
            "value": 877.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=32/update_us",
            "value": 2493.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=8/update_and_consume_us",
            "value": 10.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=32/update_and_consume_us",
            "value": 10.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=128/update_and_consume_us",
            "value": 29.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=8/update_and_consume_us",
            "value": 3.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=32/update_and_consume_us",
            "value": 3.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=128/update_and_consume_us",
            "value": 9.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=8/update_and_consume_us",
            "value": 3.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=32/update_and_consume_us",
            "value": 3.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=128/update_and_consume_us",
            "value": 3.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=1/duplicates=0/select_us",
            "value": 19.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=8/duplicates=0/select_us",
            "value": 49.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=32/duplicates=0/select_us",
            "value": 190.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=1/duplicates=0/select_us",
            "value": 5.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=8/duplicates=0/select_us",
            "value": 49.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=32/duplicates=0/select_us",
            "value": 192.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=1/duplicates=0/select_us",
            "value": 5.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=8/duplicates=0/select_us",
            "value": 41.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=32/duplicates=0/select_us",
            "value": 181.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=1/stale=0/invalidate_us",
            "value": 5.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=8/stale=0/invalidate_us",
            "value": 24.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=32/stale=0/invalidate_us",
            "value": 82.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=1/stale=0/invalidate_us",
            "value": 2.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=8/stale=0/invalidate_us",
            "value": 18.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=32/stale=0/invalidate_us",
            "value": 77.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=1/stale=0/invalidate_us",
            "value": 2.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=8/stale=0/invalidate_us",
            "value": 18.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=32/stale=0/invalidate_us",
            "value": 79.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=1/refused=256/retire_us",
            "value": 6.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=8/refused=2048/retire_us",
            "value": 38.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=32/refused=8192/retire_us",
            "value": 136.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=1/refused=256/retire_us",
            "value": 149.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=8/refused=2048/retire_us",
            "value": 44.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=32/refused=8192/retire_us",
            "value": 142.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=1/refused=256/retire_us",
            "value": 16.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=8/refused=2048/retire_us",
            "value": 50.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=32/refused=8192/retire_us",
            "value": 174.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=1/update_us",
            "value": 361.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=8/update_us",
            "value": 31.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=32/update_us",
            "value": 40.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=1/update_us",
            "value": 35.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=8/update_us",
            "value": 31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=32/update_us",
            "value": 30.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=1/update_us",
            "value": 53.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=8/update_us",
            "value": 50.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=32/update_us",
            "value": 339.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 75921,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 11951,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 39633,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 7635,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 26785,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 7175,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 24763,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 7615,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 50755,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 15278,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 29767,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 8525,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 80729,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 55584,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 570843,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 526489,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 58771,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 8933,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=7680/warnings=7680/ns_per_op",
            "value": 45534,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=270/warnings=270/ns_per_op",
            "value": 16383,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=8160/warnings=8160/ns_per_op",
            "value": 135763,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=510/warnings=510/ns_per_op",
            "value": 109701,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=8184/warnings=8184/ns_per_op",
            "value": 953258,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=1023/warnings=1023/ns_per_op",
            "value": 822886,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 47269,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 52250,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 2736,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 3926,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 2127,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 2860,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 2109,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 3095,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=1/ops=9600/gaps=0/warnings=0/ns_per_op",
            "value": 13404,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=8/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 24857,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 20061,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=8/ops=61440/gaps=0/warnings=0/ns_per_op",
            "value": 23559,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=1/catalog_publishes=2/subscribe_updates=2/unlimited_subscribe_updates=1000/elapsed_ms",
            "value": 38.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=4/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 26.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=16/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 29,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=1/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 45.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=4/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 43.2,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=16/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 46.4,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=1/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 109.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=4/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 109.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=16/catalog_publishes=2/subscribe_updates=512/unlimited_subscribe_updates=256000/elapsed_ms",
            "value": 118.2,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/arm_us",
            "value": 177.73200000000065,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/advance_us",
            "value": 5.568000000000239,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/cancel_us",
            "value": 237.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/arm_us",
            "value": 113.98699999999984,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/advance_us",
            "value": 10.607999999999507,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/cancel_us",
            "value": 129.4430000000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/arm_us",
            "value": 80.4190000000009,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/advance_us",
            "value": 52.78599999999933,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/cancel_us",
            "value": 68.84099999999904,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/arm_us",
            "value": 853.7989999999986,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/advance_us",
            "value": 7.697000000000287,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1442.9750000000006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/arm_us",
            "value": 666.6179999999997,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/advance_us",
            "value": 13.32000000000022,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1268.4579999999955,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/arm_us",
            "value": 684.993999999996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/advance_us",
            "value": 65.91400000000647,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1241.785,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 721.067000000005,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 351.0569999999973,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 713.8269999999949,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/arm_us",
            "value": 12666.687000000024,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/advance_us",
            "value": 10.88899999996329,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 16396.179999999986,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/arm_us",
            "value": 9284.306999999955,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/advance_us",
            "value": 25.352999999995518,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 20744.71399999999,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/arm_us",
            "value": 9312.837000000058,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/advance_us",
            "value": 117.2430000000304,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 20513.12299999995,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 8867.45600000006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 767.3890000000938,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 19747.446999999964,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/arm_us",
            "value": 60.12999999995827,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/advance_us",
            "value": 0.6960000000617583,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/cancel_us",
            "value": 27.344999999968422,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/arm_us",
            "value": 72.43400000004385,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/advance_us",
            "value": 3.4399999999550346,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/cancel_us",
            "value": 26.457000000050357,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/arm_us",
            "value": 75.31400000004851,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/advance_us",
            "value": 26.184000000057495,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/cancel_us",
            "value": 2.8079999999590655,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1910.2440000000342,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/advance_us",
            "value": 4.375999999979285,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 398.97099999996044,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1835.4410000000598,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/advance_us",
            "value": 10.472000000049775,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 393.3149999999159,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1827.93700000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/advance_us",
            "value": 55.25799999998071,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 355.62500000003183,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1813.6969999999337,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 363.1700000000819,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 10.192999999958374,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/arm_us",
            "value": 333253.59400000004,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/advance_us",
            "value": 16.26399999986461,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 13404.946999999993,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/arm_us",
            "value": 330153.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/advance_us",
            "value": 50.57900000065274,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13332.88100000027,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/arm_us",
            "value": 328808.50100000045,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/advance_us",
            "value": 323.6639999995532,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 13157.154000000446,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 325684.2350000006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 2691.4209999995364,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10483.307000000423,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/arm_us",
            "value": 86.0740000007354,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/advance_us",
            "value": 94.96299999955227,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/cancel_us",
            "value": 153.08399999958056,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/arm_us",
            "value": 60.40899999970861,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/advance_us",
            "value": 92.6820000004227,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/cancel_us",
            "value": 121.66699999943376,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/arm_us",
            "value": 59.12999999964086,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/advance_us",
            "value": 576.0640000007697,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/cancel_us",
            "value": 63.69000000086089,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/arm_us",
            "value": 649.9950000015815,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/advance_us",
            "value": 44.26499999863154,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1530.6840000012016,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/arm_us",
            "value": 647.2909999993135,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/advance_us",
            "value": 109.80300000119314,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1386.0310000000027,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/arm_us",
            "value": 644.4100000007893,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/advance_us",
            "value": 684.2839999990247,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1432.9049999996641,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 758.3329999997659,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 6640.03700000103,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 729.8929999997199,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/arm_us",
            "value": 10246.499999999287,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/advance_us",
            "value": 104.48300000098243,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 17413.000000000466,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/arm_us",
            "value": 9294.193000001542,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/advance_us",
            "value": 207.6939999988099,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 22681.101999998646,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/arm_us",
            "value": 9867.969000000812,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/advance_us",
            "value": 889.4170000003214,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 23789.550000001327,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 9986.037000000579,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 12174.58699999952,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 17846.804000000702,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/arm_us",
            "value": 59.9450000008801,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/advance_us",
            "value": 22.664999998596613,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/cancel_us",
            "value": 28.969000000870437,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/arm_us",
            "value": 63.393999998879735,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/advance_us",
            "value": 82.77900000030058,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/cancel_us",
            "value": 27.528000000529573,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/arm_us",
            "value": 69.45799999994051,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/advance_us",
            "value": 589.2880000010337,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/cancel_us",
            "value": 5.008000000088941,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1833.2119999995484,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/advance_us",
            "value": 44.640999998591724,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 383.67399999879126,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1866.4609999996173,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/advance_us",
            "value": 116.58700000043609,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 395.6430000016553,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1867.1810000014375,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/advance_us",
            "value": 746.8449999996665,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 351.8420000000333,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1926.727000000028,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 6840.922999999748,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 13.784000000669039,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/arm_us",
            "value": 331044.7660000009,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/advance_us",
            "value": 150.2439999985654,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 13530.751000000237,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/arm_us",
            "value": 281665.2430000013,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/advance_us",
            "value": 966.5260000001581,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13597.185000000536,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/arm_us",
            "value": 285452.9670000011,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/advance_us",
            "value": 1457.8209999999672,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 13135.283000001436,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 299092.5850000022,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 9775.723999999173,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10454.07300000079,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1/decoded=1/us_per_fragment",
            "value": 18.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=64/decoded=64/us_per_fragment",
            "value": 27.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1024/decoded=1024/us_per_fragment",
            "value": 159.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=4294967295/decoded=0/us_per_fragment",
            "value": 6.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1/decoded=1/us_per_fragment",
            "value": 62.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=64/decoded=64/us_per_fragment",
            "value": 74.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1024/decoded=1024/us_per_fragment",
            "value": 136.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=4294967295/decoded=0/us_per_fragment",
            "value": 4.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/us",
            "value": 2960.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/us",
            "value": 1085.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/us",
            "value": 1165.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/us",
            "value": 359.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/us",
            "value": 1207.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/us",
            "value": 367.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/us",
            "value": 3610.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/us",
            "value": 924,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/us",
            "value": 3116.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/us",
            "value": 1447.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/us",
            "value": 3145.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/us",
            "value": 1079,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/us",
            "value": 11372.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/us",
            "value": 3380.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/us",
            "value": 10558.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/us",
            "value": 2689.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/us",
            "value": 10135.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/us",
            "value": 4926.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle/size_bytes",
            "value": 178211,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle_gzip/size_bytes",
            "value": 53948,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1482,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 13325,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 6362,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 8075798,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 3004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12130,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 5616,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7909734,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1332,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 10692,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 1846,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7976581,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 2740,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12050,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 2601,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7978385,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_join",
            "value": 14760.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_delivery",
            "value": 1592.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_join",
            "value": 4625.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_delivery",
            "value": 574.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_join",
            "value": 3173.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_delivery",
            "value": 463.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_join",
            "value": 3372.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_delivery",
            "value": 1292.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_join",
            "value": 375.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_delivery",
            "value": 547.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_join",
            "value": 271.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_delivery",
            "value": 598.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_join",
            "value": 891.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_delivery",
            "value": 1348.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_join",
            "value": 385.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_delivery",
            "value": 600.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_join",
            "value": 359.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_delivery",
            "value": 575.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 19579,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 8434,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 9458,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5518,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4993,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5116,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5218,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5562,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5737,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5466,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5641,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5737,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6095,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6177,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6220,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4695,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4783,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4843,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 5162,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 6567,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 6968,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5869,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5890,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 6250,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5051,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 4992,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5652,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4262,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4805,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 5720,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4690,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4601,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 5262,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6233,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6968,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6821,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/seal_us",
            "value": 42.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/open_us",
            "value": 38.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/seal_us",
            "value": 39.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/open_us",
            "value": 36.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/seal_us",
            "value": 38.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/open_us",
            "value": 35.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/seal_us",
            "value": 41.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/open_us",
            "value": 37.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/seal_us",
            "value": 41.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/open_us",
            "value": 38.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/seal_us",
            "value": 44.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/open_us",
            "value": 37.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/seal_us",
            "value": 60.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/open_us",
            "value": 52.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/seal_us",
            "value": 68.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/open_us",
            "value": 55.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/seal_us",
            "value": 67.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/open_us",
            "value": 55.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/seal_us",
            "value": 260.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/open_us",
            "value": 221.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/seal_us",
            "value": 259.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/open_us",
            "value": 202.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/seal_us",
            "value": 253.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/open_us",
            "value": 173.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=1/step_us",
            "value": 277.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=8/step_us",
            "value": 42.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=1/step_us",
            "value": 119.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=8/step_us",
            "value": 36.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=1/step_us",
            "value": 215.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=8/step_us",
            "value": 46.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=1/step_us",
            "value": 524.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=8/step_us",
            "value": 117.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=1/fill_us",
            "value": 1990.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=8/fill_us",
            "value": 6933.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=1/fill_us",
            "value": 660.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=8/fill_us",
            "value": 4050.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=1/fill_us",
            "value": 787.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=8/fill_us",
            "value": 4352.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=8/update_us",
            "value": 520.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=32/update_us",
            "value": 536.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=128/update_us",
            "value": 1159.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=8/update_us",
            "value": 223.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=32/update_us",
            "value": 404.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=128/update_us",
            "value": 1121.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=8/update_us",
            "value": 372.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=32/update_us",
            "value": 501.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=128/update_us",
            "value": 1231.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=8/update_us",
            "value": 192,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=32/update_us",
            "value": 340.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=128/update_us",
            "value": 1049.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=8/update_us",
            "value": 108.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=32/update_us",
            "value": 291.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=128/update_us",
            "value": 1049.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=8/update_us",
            "value": 145.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=32/update_us",
            "value": 349,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=128/update_us",
            "value": 1062.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=1/watch_us",
            "value": 56.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=8/watch_us",
            "value": 121.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=32/watch_us",
            "value": 376.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=1/watch_us",
            "value": 34.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=8/watch_us",
            "value": 120.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=32/watch_us",
            "value": 429.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=1/watch_us",
            "value": 44.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=8/watch_us",
            "value": 144.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=32/watch_us",
            "value": 567.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/ns_per_frame",
            "value": 5207,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/first_frame_us",
            "value": 12.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 1068,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 40.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1039,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 39.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1043,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 38.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 6268,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 12.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 1403,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 18.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1063,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 39.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1054,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 39.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 6585,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 13.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 5753,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 12.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 1498,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 23.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1013,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 39.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1149,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2522.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/ns_per_frame",
            "value": 12319,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/first_frame_us",
            "value": 186.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 3529,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 138.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 3101,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 119.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2221,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 85.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 9826,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 68.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 2874,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 66.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 2180,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 89.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2098,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 82.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 10638,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 68.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 10144,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 70.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 2837,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 69.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1933,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 76.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1105,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2360.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=in/ns_per_frame",
            "value": 215.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=reordered/ns_per_frame",
            "value": 86.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=in/ns_per_frame",
            "value": 205.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=reordered/ns_per_frame",
            "value": 89.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=in/ns_per_frame",
            "value": 240.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=reordered/ns_per_frame",
            "value": 103.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=in/ns_per_frame",
            "value": 280.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=reordered/ns_per_frame",
            "value": 113.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-codec/keys=1/changed=1/ms_per_update",
            "value": 0.003428,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=1/ms_per_update",
            "value": 0.004982,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=10/ms_per_update",
            "value": 0.007312,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=1/ms_per_update",
            "value": 0.019398,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=10/ms_per_update",
            "value": 0.022076,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=1/ms_per_update",
            "value": 0.634436,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=10/ms_per_update",
            "value": 0.64008,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/json_parse_us",
            "value": 1.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/parse_us",
            "value": 5.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/json_parse_us",
            "value": 0.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/parse_us",
            "value": 0.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/json_parse_us",
            "value": 21.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/parse_us",
            "value": 26.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/json_parse_us",
            "value": 1106.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/parse_us",
            "value": 1723.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/json_parse_us",
            "value": 1.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/parse_us",
            "value": 6.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/json_parse_us",
            "value": 13.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/parse_us",
            "value": 67.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/json_parse_us",
            "value": 279.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/parse_us",
            "value": 844.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=false/ns_per_record",
            "value": 4903.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=true/ns_per_record",
            "value": 15704.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=false/ns_per_record",
            "value": 7194.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=true/ns_per_record",
            "value": 13232.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=false/ns_per_record",
            "value": 1207.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=true/ns_per_record",
            "value": 6507.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=false/ns_per_record",
            "value": 3044.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=true/ns_per_record",
            "value": 10083.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=ascending/ns_per_arrival",
            "value": 2587,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=descending/ns_per_arrival",
            "value": 3559,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=shuffled/ns_per_arrival",
            "value": 2473,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=rolling/ns_per_arrival",
            "value": 2456,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=ascending/ns_per_arrival",
            "value": 1151,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=descending/ns_per_arrival",
            "value": 2520,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=shuffled/ns_per_arrival",
            "value": 2703,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=rolling/ns_per_arrival",
            "value": 1531,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=ascending/ns_per_arrival",
            "value": 1106,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=descending/ns_per_arrival",
            "value": 2718,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=shuffled/ns_per_arrival",
            "value": 3358,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=rolling/ns_per_arrival",
            "value": 1953,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/encode_ns",
            "value": 65525,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/decode_ns",
            "value": 9253,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/encode_ns",
            "value": 65221,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/decode_ns",
            "value": 9167,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/encode_ns",
            "value": 54035,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/decode_ns",
            "value": 7427,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/encode_ns",
            "value": 54412,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/decode_ns",
            "value": 7656,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/encode_ns",
            "value": 6147,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/decode_ns",
            "value": 2042,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/encode_ns",
            "value": 5539,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/decode_ns",
            "value": 2005,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/encode_ns",
            "value": 13384,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/decode_ns",
            "value": 5855,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/encode_ns",
            "value": 17283,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/decode_ns",
            "value": 8874,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/encode_ns",
            "value": 2564,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/decode_ns",
            "value": 1686,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/encode_ns",
            "value": 2815,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/decode_ns",
            "value": 1998,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/encode_ns",
            "value": 9741,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/decode_ns",
            "value": 5036,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/encode_ns",
            "value": 9958,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/decode_ns",
            "value": 5133,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=0/held_estimates=1/update_us",
            "value": 6.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=1/held_estimates=1/update_us",
            "value": 7.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=8/held_estimates=1/update_us",
            "value": 18.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=64/held_estimates=1/update_us",
            "value": 112.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=0/held_estimates=32/update_us",
            "value": 2.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=1/held_estimates=32/update_us",
            "value": 4.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=8/held_estimates=32/update_us",
            "value": 17.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=64/held_estimates=32/update_us",
            "value": 116.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=0/held_estimates=256/update_us",
            "value": 3.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=1/held_estimates=256/update_us",
            "value": 4.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=8/held_estimates=256/update_us",
            "value": 17.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=64/held_estimates=256/update_us",
            "value": 123.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=0/held_estimates=0/update_us",
            "value": 0.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=1/held_estimates=1/update_us",
            "value": 4.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=8/held_estimates=1/update_us",
            "value": 21.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=64/held_estimates=1/update_us",
            "value": 161.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=0/held_estimates=0/update_us",
            "value": 0.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=1/held_estimates=32/update_us",
            "value": 3.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=8/held_estimates=32/update_us",
            "value": 18.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=64/held_estimates=32/update_us",
            "value": 175.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=0/held_estimates=0/update_us",
            "value": 0.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=1/held_estimates=256/update_us",
            "value": 3.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=8/held_estimates=256/update_us",
            "value": 18.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=64/held_estimates=256/update_us",
            "value": 160.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=collect/members=126/ms_per_op",
            "value": 3.931,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=covers/members=126/ms_per_op",
            "value": 2.971,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=collect/members=510/ms_per_op",
            "value": 43.337,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=covers/members=510/ms_per_op",
            "value": 37.793,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=collect/members=2046/ms_per_op",
            "value": 508.257,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=covers/members=2046/ms_per_op",
            "value": 464.373,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=collect/members=62/ms_per_op",
            "value": 1.059,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=covers/members=62/ms_per_op",
            "value": 0.654,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=collect/members=126/ms_per_op",
            "value": 6.633,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=covers/members=126/ms_per_op",
            "value": 5.252,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=collect/members=254/ms_per_op",
            "value": 43.187,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=covers/members=254/ms_per_op",
            "value": 37.352,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=4/ns_per_change",
            "value": 5708.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=16/ns_per_change",
            "value": 7102.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=64/ns_per_change",
            "value": 15293.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=4/ns_per_change",
            "value": 660.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=16/ns_per_change",
            "value": 2259.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=64/ns_per_change",
            "value": 10246.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=4/ns_per_change",
            "value": 644.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=16/ns_per_change",
            "value": 2083.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=64/ns_per_change",
            "value": 8947.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1/us_per_read",
            "value": 8.609,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=32/us_per_read",
            "value": 0.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1024/us_per_read",
            "value": 0.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=16384/us_per_read",
            "value": 0.268,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1025/kind=stream/frames=1/us_per_record",
            "value": 10.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=16/us_per_record",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=256/us_per_record",
            "value": 230.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=empty/frames=256/us_per_record",
            "value": 182.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=max_data/frames=204/us_per_record",
            "value": 90.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16381/kind=stream/frames=1/us_per_record",
            "value": 9.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16384/kind=stream/frames=16/us_per_record",
            "value": 16.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16128/kind=stream/frames=256/us_per_record",
            "value": 224.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=empty/frames=4095/us_per_record",
            "value": 3651.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=max_data/frames=3276/us_per_record",
            "value": 1082.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1200/chunks=14/ns_per_byte",
            "value": 0.943,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=16384/chunks=1/ns_per_byte",
            "value": 0.073,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.064,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1200/chunks=219/ns_per_byte",
            "value": 0.483,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=16384/chunks=16/ns_per_byte",
            "value": 0.219,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1200/chunks=874/ns_per_byte",
            "value": 0.485,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=16384/chunks=64/ns_per_byte",
            "value": 0.251,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.001,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=1/refresh_us",
            "value": 1041.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=8/refresh_us",
            "value": 1805.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=32/refresh_us",
            "value": 2875.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=1/refresh_us",
            "value": 495.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=8/refresh_us",
            "value": 656.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=32/refresh_us",
            "value": 1884.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=1/refresh_us",
            "value": 328.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=8/refresh_us",
            "value": 574.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=32/refresh_us",
            "value": 1659.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=1/refresh_us",
            "value": 507.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=8/refresh_us",
            "value": 1586,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=32/refresh_us",
            "value": 6285.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=1/refresh_us",
            "value": 422.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=8/refresh_us",
            "value": 1392.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=32/refresh_us",
            "value": 6327.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=1/refresh_us",
            "value": 399.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=8/refresh_us",
            "value": 1402.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=32/refresh_us",
            "value": 5627.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=1/refresh_us",
            "value": 2580.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=8/refresh_us",
            "value": 18948.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=32/refresh_us",
            "value": 78156.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=1/refresh_us",
            "value": 2662.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=8/refresh_us",
            "value": 19046.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=32/refresh_us",
            "value": 80417.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=1/refresh_us",
            "value": 2396.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=8/refresh_us",
            "value": 18382.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=32/refresh_us",
            "value": 77164.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 167.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 147,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 3.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 18.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 103,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 128.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/max_us",
            "value": 126,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/max_us",
            "value": 42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 94.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/max_us",
            "value": 143,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 18.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/max_us",
            "value": 60,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 108.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/max_us",
            "value": 107,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/max_us",
            "value": 44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 91.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/max_us",
            "value": 132,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 45.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/max_us",
            "value": 1419,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 552.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 550,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 4.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 809.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 2127,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 20,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 881.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/max_us",
            "value": 878,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/max_us",
            "value": 12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 905.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/max_us",
            "value": 1945,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 25.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/max_us",
            "value": 68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 683.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/max_us",
            "value": 682,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/max_us",
            "value": 38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 942.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/max_us",
            "value": 2312,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 26.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/max_us",
            "value": 117,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 2230.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 2228,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 5.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 2623.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 4745,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 21.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 70,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 6008.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/max_us",
            "value": 6006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 7.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/max_us",
            "value": 36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 4479.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/max_us",
            "value": 6621,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 34.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/max_us",
            "value": 76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 4700.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/max_us",
            "value": 4698,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 8.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/max_us",
            "value": 38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 4795.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/max_us",
            "value": 8318,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 33.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/max_us",
            "value": 63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=1/update_us",
            "value": 72.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=8/update_us",
            "value": 195.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=32/update_us",
            "value": 726.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=1/update_us",
            "value": 45.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=8/update_us",
            "value": 187.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=32/update_us",
            "value": 700.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=1/update_us",
            "value": 71.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=8/update_us",
            "value": 218.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=32/update_us",
            "value": 714.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=1/update_us",
            "value": 7.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=8/update_us",
            "value": 9.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=32/update_us",
            "value": 8.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=1/update_us",
            "value": 16.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=8/update_us",
            "value": 11.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=32/update_us",
            "value": 15.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=1/update_us",
            "value": 30.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=8/update_us",
            "value": 33.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=32/update_us",
            "value": 30.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=1/cancel_us",
            "value": 17.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=8/cancel_us",
            "value": 71.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=32/cancel_us",
            "value": 148.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=1/cancel_us",
            "value": 6.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=8/cancel_us",
            "value": 37.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=32/cancel_us",
            "value": 107.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=1/cancel_us",
            "value": 7.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=8/cancel_us",
            "value": 32.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=32/cancel_us",
            "value": 101.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=1/settle_us",
            "value": 62.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=16/settle_us",
            "value": 88.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=128/settle_us",
            "value": 496.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=1/settle_us",
            "value": 46.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=16/settle_us",
            "value": 119.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=128/settle_us",
            "value": 475.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=1/settle_us",
            "value": 101.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=16/settle_us",
            "value": 153.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=128/settle_us",
            "value": 785.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=0/cancel_us",
            "value": 2.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=128/cancel_us",
            "value": 4.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=0/cancel_us",
            "value": 3.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=128/cancel_us",
            "value": 5.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=0/cancel_us",
            "value": 5.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=128/cancel_us",
            "value": 7.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=0/cancel_us",
            "value": 20.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=128/cancel_us",
            "value": 37.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/active_ms",
            "value": 4.02,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/settled_ms",
            "value": 5.98,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/active_ms",
            "value": 11.28,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/settled_ms",
            "value": 21.14,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/active_ms",
            "value": 17.18,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/settled_ms",
            "value": 26.98,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/active_ms",
            "value": 56.51,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/settled_ms",
            "value": 92.86,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/active_ms",
            "value": 80.76,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/settled_ms",
            "value": 119.87,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/active_ms",
            "value": 206.53,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/settled_ms",
            "value": 323.19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/active_ms",
            "value": 4.61,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/settled_ms",
            "value": 6.94,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/active_ms",
            "value": 13.13,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/settled_ms",
            "value": 22.82,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/active_ms",
            "value": 19.12,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/settled_ms",
            "value": 28.07,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/active_ms",
            "value": 55.65,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/settled_ms",
            "value": 86.28,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/active_ms",
            "value": 87.66,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/settled_ms",
            "value": 119.01,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/active_ms",
            "value": 208.95,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/settled_ms",
            "value": 330.56,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/active_ms",
            "value": 5.49,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/settled_ms",
            "value": 5.5,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/active_ms",
            "value": 6.15,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/settled_ms",
            "value": 6.16,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/active_ms",
            "value": 26.25,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/settled_ms",
            "value": 26.26,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/active_ms",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/settled_ms",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/active_ms",
            "value": 90.99,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/settled_ms",
            "value": 91,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/active_ms",
            "value": 106.97,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/settled_ms",
            "value": 106.97,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/active_us",
            "value": 9.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/settled_us",
            "value": 16.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/active_us",
            "value": 108.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/settled_us",
            "value": 211.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/active_us",
            "value": 2564.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/settled_us",
            "value": 5460.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/active_us",
            "value": 13.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/settled_us",
            "value": 22.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/active_us",
            "value": 120.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/settled_us",
            "value": 225.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/active_us",
            "value": 2412.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/settled_us",
            "value": 4487,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/active_us",
            "value": 22.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/settled_us",
            "value": 37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/active_us",
            "value": 178.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/settled_us",
            "value": 318.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/active_us",
            "value": 2962.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/settled_us",
            "value": 5098.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/active_us",
            "value": 4.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/settled_us",
            "value": 9.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/active_us",
            "value": 109.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/settled_us",
            "value": 206.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/active_us",
            "value": 2175.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/settled_us",
            "value": 3997.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/active_us",
            "value": 5.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/settled_us",
            "value": 12.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/active_us",
            "value": 113,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/settled_us",
            "value": 218.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/active_us",
            "value": 2175.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/settled_us",
            "value": 4134.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/active_us",
            "value": 12.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/settled_us",
            "value": 33.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/active_us",
            "value": 139.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/settled_us",
            "value": 263.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/active_us",
            "value": 2989.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/settled_us",
            "value": 5194.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=1/update_us",
            "value": 656.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=8/update_us",
            "value": 1330.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=1/update_us",
            "value": 1639.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=8/update_us",
            "value": 9002.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=1/update_us",
            "value": 4644.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=8/update_us",
            "value": 33130.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=1/update_us",
            "value": 125.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=8/update_us",
            "value": 569.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=1/update_us",
            "value": 1124.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=8/update_us",
            "value": 7908.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=1/update_us",
            "value": 3966.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=8/update_us",
            "value": 31216.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/direct_us",
            "value": 8.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/front_us",
            "value": 11.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/fork_us",
            "value": 10.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/direct_us",
            "value": 3.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/front_us",
            "value": 6.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/fork_us",
            "value": 5.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/direct_us",
            "value": 3.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/front_us",
            "value": 5.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/fork_us",
            "value": 6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/direct_us",
            "value": 6.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/front_us",
            "value": 11.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/fork_us",
            "value": 12.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/direct_us",
            "value": 3.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/front_us",
            "value": 6.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/fork_us",
            "value": 6.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/direct_us",
            "value": 3.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/front_us",
            "value": 6.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/fork_us",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/direct_us",
            "value": 5.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/front_us",
            "value": 10.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/fork_us",
            "value": 10.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/direct_us",
            "value": 3.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/front_us",
            "value": 7.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/fork_us",
            "value": 7.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/direct_us",
            "value": 3.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/front_us",
            "value": 6.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/fork_us",
            "value": 6.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=1/flap_us",
            "value": 100.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=16/flap_us",
            "value": 47.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=64/flap_us",
            "value": 28.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=1/flap_us",
            "value": 39.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=16/flap_us",
            "value": 12.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=64/flap_us",
            "value": 10.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=1/flap_us",
            "value": 28.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=16/flap_us",
            "value": 8.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=64/flap_us",
            "value": 6.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=0/readable_us",
            "value": 6.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=0/readable_us",
            "value": 4.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=0/readable_us",
            "value": 1.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1/readable_us",
            "value": 4.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1/readable_us",
            "value": 2.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1/readable_us",
            "value": 2.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=64/readable_us",
            "value": 8.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=64/readable_us",
            "value": 4.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=64/readable_us",
            "value": 3.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1024/readable_us",
            "value": 25.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1024/readable_us",
            "value": 14.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1024/readable_us",
            "value": 8.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/signals/op=new-error/ns_per_op",
            "value": 288,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-close/ns_per_op",
            "value": 2320,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-get-close/ns_per_op",
            "value": 2346,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/slow-group/groups=1/warnings=1/bytes=51/catchup_ms",
            "value": 2.261,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=16/warnings=1/bytes=53/catchup_ms",
            "value": 0.902,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=256/warnings=1/bytes=55/catchup_ms",
            "value": 2.788,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=1024/warnings=1/bytes=57/catchup_ms",
            "value": 6.214,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 1680.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 449.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 596.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 915.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 349.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 220.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 373.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 177.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 126.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 449.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 93.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 164.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 242.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 85.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 109.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 272.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 59.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 101.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 237.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 29.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 112.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 199.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 40.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 125.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 257.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 40.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 96.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 9582.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 1669.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 2086.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 2250.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 746.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 565.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 1235.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 455.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 362.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 3561.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 415.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 574.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 1181.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 343.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 316.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 1118.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 371.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 320.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 3402.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 358.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 442.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 1514.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 403.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 356.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 1138.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 792.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 322.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=1/groups=128/drop_us",
            "value": 222.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=4/groups=128/drop_us",
            "value": 111.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=16/groups=128/drop_us",
            "value": 75.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=1/groups=128/drop_us",
            "value": 84.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=4/groups=128/drop_us",
            "value": 69.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=16/groups=128/drop_us",
            "value": 67.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=1/groups=128/drop_us",
            "value": 72.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=4/groups=128/drop_us",
            "value": 66.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=16/groups=128/drop_us",
            "value": 79.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/publish_us",
            "value": 25.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/end_us",
            "value": 32.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/idle_us",
            "value": 147.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/publish_us",
            "value": 16.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/end_us",
            "value": 33.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/idle_us",
            "value": 281.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/publish_us",
            "value": 15.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/end_us",
            "value": 52.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/idle_us",
            "value": 950.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/publish_us",
            "value": 12.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/end_us",
            "value": 110.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/idle_us",
            "value": 4181.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/publish_us",
            "value": 31.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/end_us",
            "value": 33.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/idle_us",
            "value": 160.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/publish_us",
            "value": 22.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/end_us",
            "value": 39.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/idle_us",
            "value": 338.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/publish_us",
            "value": 21.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/end_us",
            "value": 69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/idle_us",
            "value": 1378.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/publish_us",
            "value": 24.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/end_us",
            "value": 185,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/idle_us",
            "value": 7157.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/publish_us",
            "value": 107.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/end_us",
            "value": 59.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/idle_us",
            "value": 177,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/publish_us",
            "value": 95.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/end_us",
            "value": 76.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/idle_us",
            "value": 705,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/publish_us",
            "value": 81.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/end_us",
            "value": 130.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/idle_us",
            "value": 3260.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/publish_us",
            "value": 80.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/end_us",
            "value": 347.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/idle_us",
            "value": 17554.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/publish_us",
            "value": 180.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/end_us",
            "value": 27.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/idle_us",
            "value": 290.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/publish_us",
            "value": 249.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/end_us",
            "value": 37.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/idle_us",
            "value": 418,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/publish_us",
            "value": 252.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/end_us",
            "value": 62.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/idle_us",
            "value": 1205,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/publish_us",
            "value": 215.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/end_us",
            "value": 146.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/idle_us",
            "value": 4561.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/publish_us",
            "value": 1053.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/end_us",
            "value": 37.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/idle_us",
            "value": 430.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/publish_us",
            "value": 1016.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/end_us",
            "value": 45.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/idle_us",
            "value": 657.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/publish_us",
            "value": 966.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/end_us",
            "value": 74.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/idle_us",
            "value": 1841,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/publish_us",
            "value": 865.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/end_us",
            "value": 200.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/idle_us",
            "value": 8395.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/publish_us",
            "value": 3988.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/end_us",
            "value": 62.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/idle_us",
            "value": 894.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/publish_us",
            "value": 3896.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/end_us",
            "value": 84.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/idle_us",
            "value": 1528.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/publish_us",
            "value": 3442.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/end_us",
            "value": 119.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/idle_us",
            "value": 4551.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/publish_us",
            "value": 3259.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/end_us",
            "value": 366.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/idle_us",
            "value": 19758.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/publish_us",
            "value": 102,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/end_us",
            "value": 28.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/idle_us",
            "value": 286.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/publish_us",
            "value": 105.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/end_us",
            "value": 33.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/idle_us",
            "value": 479.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/publish_us",
            "value": 106,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/end_us",
            "value": 63.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/idle_us",
            "value": 1285,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/publish_us",
            "value": 117.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/end_us",
            "value": 116.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/idle_us",
            "value": 4949.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/publish_us",
            "value": 545.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/end_us",
            "value": 35.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/idle_us",
            "value": 403.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/publish_us",
            "value": 564.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/end_us",
            "value": 49.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/idle_us",
            "value": 641.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/publish_us",
            "value": 534.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/end_us",
            "value": 74.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/idle_us",
            "value": 1717.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/publish_us",
            "value": 494.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/end_us",
            "value": 220.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/idle_us",
            "value": 7779,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/publish_us",
            "value": 2286.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/end_us",
            "value": 75.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/idle_us",
            "value": 1043.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/publish_us",
            "value": 2309.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/end_us",
            "value": 90.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/idle_us",
            "value": 1661.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/publish_us",
            "value": 2208.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/end_us",
            "value": 132.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/idle_us",
            "value": 4818.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/publish_us",
            "value": 2179.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/end_us",
            "value": 403.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/idle_us",
            "value": 19980.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=encode/ns_per_op",
            "value": 50.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode-varint/ns_per_op",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=encode/ns_per_op",
            "value": 50.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode/ns_per_op",
            "value": 8.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode-varint/ns_per_op",
            "value": 8.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=encode/ns_per_op",
            "value": 54.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode/ns_per_op",
            "value": 7.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode-varint/ns_per_op",
            "value": 8.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=encode/ns_per_op",
            "value": 51.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode/ns_per_op",
            "value": 17.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode-varint/ns_per_op",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=encode/ns_per_op",
            "value": 51.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode-varint/ns_per_op",
            "value": 11.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=encode/ns_per_op",
            "value": 52.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode/ns_per_op",
            "value": 9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode-varint/ns_per_op",
            "value": 13.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=encode/ns_per_op",
            "value": 56.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode/ns_per_op",
            "value": 9.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode-varint/ns_per_op",
            "value": 13.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=encode/ns_per_op",
            "value": 61.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode/ns_per_op",
            "value": 21.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode-varint/ns_per_op",
            "value": 16.1,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Curley",
            "username": "kixelated",
            "email": "kixelated@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2dcb5f89948d9d2ff2822e795ccec6537f0e173a",
          "message": "feat(json)!: moq-json writes take a value and a time (#8938)\n\nCo-authored-by: quest fixer <quest-fixer@localhost>",
          "timestamp": "2026-11-17T17:28:45Z",
          "url": "https://github.com/saronic-technologies/moq-rs/commit/2dcb5f89948d9d2ff2822e795ccec6537f0e173a"
        },
        "date": 1796022563894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=20/probes=0/us_per_update",
            "value": 25.492,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=200/probes=0/us_per_update",
            "value": 14.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=20/probes=0/us_per_update",
            "value": 17.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=200/probes=0/us_per_update",
            "value": 28.713,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=20/probes=0/us_per_update",
            "value": 38.576,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=200/probes=0/us_per_update",
            "value": 38.026,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=0ms/ns_per_callback",
            "value": 573.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=80ms/ns_per_callback",
            "value": 118.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=0ms/ns_per_callback",
            "value": 181.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=80ms/ns_per_callback",
            "value": 90,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=0ms/ns_per_callback",
            "value": 88.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=80ms/ns_per_callback",
            "value": 189.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=0ms/ns_per_callback",
            "value": 35.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=80ms/ns_per_callback",
            "value": 40.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=0ms/ns_per_callback",
            "value": 32.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=80ms/ns_per_callback",
            "value": 32.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=0ms/ns_per_callback",
            "value": 50.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=80ms/ns_per_callback",
            "value": 47.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=0ms/ns_per_callback",
            "value": 34.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=80ms/ns_per_callback",
            "value": 43,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=0ms/ns_per_callback",
            "value": 41.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=80ms/ns_per_callback",
            "value": 41.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=0ms/ns_per_callback",
            "value": 30.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=80ms/ns_per_callback",
            "value": 30.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 5549,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 13543,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 43885,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 215907,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 11737,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 44982,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 183165,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 39858,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=estimate/ns_per_op",
            "value": 52144,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=estimate/ns_per_op",
            "value": 44073,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 219539,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 7461,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 15314,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 48128,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 222798,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=demand/ns_per_op",
            "value": 13870,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=demand/ns_per_op",
            "value": 48158,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=demand/ns_per_op",
            "value": 303486,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=demand/ns_per_op",
            "value": 44950,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=demand/ns_per_op",
            "value": 53630,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=demand/ns_per_op",
            "value": 50777,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 248383,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 3633,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 11941,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 81377,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 234819,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 12111,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 38952,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 210888,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 50303,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=ceiling/ns_per_op",
            "value": 53106,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=ceiling/ns_per_op",
            "value": 47310,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 251437,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 134,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4251,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 62400,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1042761,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4666,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=peek/ns_per_op",
            "value": 63395,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1083355,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=peek/ns_per_op",
            "value": 57228,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=peek/ns_per_op",
            "value": 66245,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=peek/ns_per_op",
            "value": 63670,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 261916,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=1/update_us",
            "value": 347.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=8/update_us",
            "value": 956.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=32/update_us",
            "value": 2505.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=1/update_us",
            "value": 316.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=8/update_us",
            "value": 2095.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=32/update_us",
            "value": 9008.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=1/update_us",
            "value": 1192.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=8/update_us",
            "value": 8938.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=32/update_us",
            "value": 35031.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=1/update_us",
            "value": 183.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=8/update_us",
            "value": 534,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=32/update_us",
            "value": 2098.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=1/update_us",
            "value": 261,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=8/update_us",
            "value": 1829,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=32/update_us",
            "value": 6865.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=1/update_us",
            "value": 892.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=8/update_us",
            "value": 6645,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=32/update_us",
            "value": 25485.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=1/update_us",
            "value": 50.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=8/update_us",
            "value": 439.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=32/update_us",
            "value": 1879.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=1/update_us",
            "value": 248.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=8/update_us",
            "value": 1664.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=32/update_us",
            "value": 6725.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=1/update_us",
            "value": 882.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=8/update_us",
            "value": 6667.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=32/update_us",
            "value": 25341.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=1/update_us",
            "value": 58.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=8/update_us",
            "value": 481.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=32/update_us",
            "value": 1872.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=1/update_us",
            "value": 212.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=8/update_us",
            "value": 1905.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=32/update_us",
            "value": 6859.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=1/update_us",
            "value": 897.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=8/update_us",
            "value": 6757.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=32/update_us",
            "value": 26485.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=1/update_us",
            "value": 137.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=8/update_us",
            "value": 728.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=32/update_us",
            "value": 3050,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=1/update_us",
            "value": 370.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=8/update_us",
            "value": 2576.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=32/update_us",
            "value": 10498.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=1/update_us",
            "value": 1298.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=8/update_us",
            "value": 10050.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=32/update_us",
            "value": 40940.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=1/update_us",
            "value": 12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=8/update_us",
            "value": 64.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=32/update_us",
            "value": 312.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=1/update_us",
            "value": 34.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=8/update_us",
            "value": 232.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=32/update_us",
            "value": 862.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=1/update_us",
            "value": 150.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=8/update_us",
            "value": 799.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=32/update_us",
            "value": 2981.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=1/create_remove_and_read_us",
            "value": 26.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=8/create_remove_and_read_us",
            "value": 25.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=32/create_remove_and_read_us",
            "value": 65.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=1/create_remove_and_read_us",
            "value": 18.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=8/create_remove_and_read_us",
            "value": 21.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=32/create_remove_and_read_us",
            "value": 28.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=1/create_remove_and_read_us",
            "value": 10.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=8/create_remove_and_read_us",
            "value": 17.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=32/create_remove_and_read_us",
            "value": 24.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=1/update_and_read_us",
            "value": 102.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=8/update_and_read_us",
            "value": 47.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=32/update_and_read_us",
            "value": 56.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=1/update_and_read_us",
            "value": 30,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=8/update_and_read_us",
            "value": 29.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=32/update_and_read_us",
            "value": 40.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=1/update_and_read_us",
            "value": 26.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=8/update_and_read_us",
            "value": 28.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=32/update_and_read_us",
            "value": 47.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=1/update_and_read_us",
            "value": 18.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=8/update_and_read_us",
            "value": 14.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=32/update_and_read_us",
            "value": 32.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=1/update_and_read_us",
            "value": 13.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=8/update_and_read_us",
            "value": 20.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=32/update_and_read_us",
            "value": 32.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=1/update_and_read_us",
            "value": 26.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=8/update_and_read_us",
            "value": 23.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=32/update_and_read_us",
            "value": 35.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=1/grant_update_us",
            "value": 4.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=8/grant_update_us",
            "value": 19.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=32/grant_update_us",
            "value": 59.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=1/grant_update_us",
            "value": 13.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=8/grant_update_us",
            "value": 50.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=32/grant_update_us",
            "value": 210.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=1/grant_update_us",
            "value": 27.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=8/grant_update_us",
            "value": 202.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=32/grant_update_us",
            "value": 848.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=1/update_us",
            "value": 503.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=8/update_us",
            "value": 162.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=32/update_us",
            "value": 231.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=1/update_us",
            "value": 266.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=8/update_us",
            "value": 315.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=32/update_us",
            "value": 646.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=1/update_us",
            "value": 697.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=8/update_us",
            "value": 914.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=32/update_us",
            "value": 2803.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=8/update_and_consume_us",
            "value": 7.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=32/update_and_consume_us",
            "value": 12.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=128/update_and_consume_us",
            "value": 30.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=8/update_and_consume_us",
            "value": 3.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=32/update_and_consume_us",
            "value": 4.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=128/update_and_consume_us",
            "value": 7.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=8/update_and_consume_us",
            "value": 3.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=32/update_and_consume_us",
            "value": 3.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=128/update_and_consume_us",
            "value": 3.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=1/duplicates=0/select_us",
            "value": 9.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=8/duplicates=0/select_us",
            "value": 58.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=32/duplicates=0/select_us",
            "value": 170.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=1/duplicates=0/select_us",
            "value": 5.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=8/duplicates=0/select_us",
            "value": 34.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=32/duplicates=0/select_us",
            "value": 180.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=1/duplicates=0/select_us",
            "value": 5.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=8/duplicates=0/select_us",
            "value": 37.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=32/duplicates=0/select_us",
            "value": 153.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=1/stale=0/invalidate_us",
            "value": 5.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=8/stale=0/invalidate_us",
            "value": 33.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=32/stale=0/invalidate_us",
            "value": 92.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=1/stale=0/invalidate_us",
            "value": 2.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=8/stale=0/invalidate_us",
            "value": 17.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=32/stale=0/invalidate_us",
            "value": 73.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=1/stale=0/invalidate_us",
            "value": 2.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=8/stale=0/invalidate_us",
            "value": 20.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=32/stale=0/invalidate_us",
            "value": 117.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=1/refused=256/retire_us",
            "value": 6.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=8/refused=2048/retire_us",
            "value": 35.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=32/refused=8192/retire_us",
            "value": 142.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=1/refused=256/retire_us",
            "value": 8.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=8/refused=2048/retire_us",
            "value": 102.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=32/refused=8192/retire_us",
            "value": 132.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=1/refused=256/retire_us",
            "value": 15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=8/refused=2048/retire_us",
            "value": 45.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=32/refused=8192/retire_us",
            "value": 168.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=1/update_us",
            "value": 351.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=8/update_us",
            "value": 27.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=32/update_us",
            "value": 2394.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=1/update_us",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=8/update_us",
            "value": 28.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=32/update_us",
            "value": 29.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=1/update_us",
            "value": 44.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=8/update_us",
            "value": 41.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=32/update_us",
            "value": 47.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 65306,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 11494,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 34059,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 7097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 24195,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 6579,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 23276,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 7181,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 41109,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 13871,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 26571,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 8097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 73208,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 44671,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 507238,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 463851,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 50425,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 8485,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=7680/warnings=7680/ns_per_op",
            "value": 43547,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=270/warnings=270/ns_per_op",
            "value": 15607,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=8160/warnings=8160/ns_per_op",
            "value": 122318,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=510/warnings=510/ns_per_op",
            "value": 99203,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=8184/warnings=8184/ns_per_op",
            "value": 836866,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=1023/warnings=1023/ns_per_op",
            "value": 731715,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 44100,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 46107,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 2453,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 3295,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 1784,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 2584,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 1887,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 2830,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=1/ops=9600/gaps=0/warnings=0/ns_per_op",
            "value": 13248,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=8/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 23432,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 18088,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=8/ops=61440/gaps=0/warnings=0/ns_per_op",
            "value": 21634,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=1/catalog_publishes=2/subscribe_updates=2/unlimited_subscribe_updates=1000/elapsed_ms",
            "value": 35.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=4/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=16/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 26.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=1/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 41.7,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=4/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 38.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=16/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 47.9,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=1/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 101.4,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=4/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=16/catalog_publishes=2/subscribe_updates=512/unlimited_subscribe_updates=256000/elapsed_ms",
            "value": 111.7,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/arm_us",
            "value": 153.28500000000034,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/advance_us",
            "value": 5.791999999999575,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/cancel_us",
            "value": 213.06200000000075,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/arm_us",
            "value": 104.18699999999959,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/advance_us",
            "value": 11.639999999999873,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/cancel_us",
            "value": 132.05199999999985,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/arm_us",
            "value": 73.41899999999946,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/advance_us",
            "value": 59.69699999999989,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/cancel_us",
            "value": 67.28999999999985,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/arm_us",
            "value": 810.1599999999997,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/advance_us",
            "value": 6.280000000000285,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1407.083,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/arm_us",
            "value": 634.4589999999996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/advance_us",
            "value": 10.760999999995136,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1309.9999999999952,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/arm_us",
            "value": 594.7219999999973,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/advance_us",
            "value": 60.17699999999593,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1173.8999999999962,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 679.1400000000039,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 303.68900000000565,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 674.0999999999957,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/arm_us",
            "value": 12685.405000000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/advance_us",
            "value": 7.8410000000133095,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 16558.527999999995,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/arm_us",
            "value": 8377.804000000026,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/advance_us",
            "value": 17.119999999977153,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 18794.475999999973,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/arm_us",
            "value": 8727.981999999996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/advance_us",
            "value": 93.01099999998996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 19627.860000000055,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 8625.361999999996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 653.7720000000036,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 18544.15599999993,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/arm_us",
            "value": 52.11300000007668,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/advance_us",
            "value": 0.6080000000565633,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/cancel_us",
            "value": 26.440999999977066,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/arm_us",
            "value": 54.48999999998705,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/advance_us",
            "value": 2.9680000000098516,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/cancel_us",
            "value": 24.312000000008993,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/arm_us",
            "value": 52.91299999998955,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/advance_us",
            "value": 23.752999999942404,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/cancel_us",
            "value": 1.288000000045031,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1784.2769999999746,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/advance_us",
            "value": 2.9210000000148284,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 365.7630000000154,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1826.125999999931,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/advance_us",
            "value": 8.647999999993772,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 390.7719999999699,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1774.716999999896,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/advance_us",
            "value": 46.434000000090236,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 322.49799999999595,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1757.5729999999794,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 344.77000000003954,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 7.1120000000064465,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/arm_us",
            "value": 300426.39499999996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/advance_us",
            "value": 14.735999999857086,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 12693.946000000324,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/arm_us",
            "value": 304894.4690000003,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/advance_us",
            "value": 48.46499999985099,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 12634.98399999935,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/arm_us",
            "value": 300702.8879999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/advance_us",
            "value": 320.20100000045204,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 12560.661999999866,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 304768.20899999986,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 2617.6379999997152,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10197.27199999943,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/arm_us",
            "value": 79.76199999939126,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/advance_us",
            "value": 84.2899999988731,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/cancel_us",
            "value": 150.66900000056194,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/arm_us",
            "value": 57.178000000931206,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/advance_us",
            "value": 131.15599999946426,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/cancel_us",
            "value": 119.47499999951106,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/arm_us",
            "value": 62.64999999984866,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/advance_us",
            "value": 656.5389999996114,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/cancel_us",
            "value": 63.873000000967295,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/arm_us",
            "value": 603.5140000003594,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/advance_us",
            "value": 40.11299999910989,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1336.143999998967,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/arm_us",
            "value": 585.9780000009778,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/advance_us",
            "value": 105.17900000013469,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1307.1110000000772,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/arm_us",
            "value": 612.6819999990403,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/advance_us",
            "value": 691.3810000005469,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1314.2950000001292,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 641.1869999992632,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 6691.806999999244,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 660.9879999996338,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/arm_us",
            "value": 10256.44900000043,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/advance_us",
            "value": 97.18599999905564,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 16913.648000001558,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/arm_us",
            "value": 9055.301000000327,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/advance_us",
            "value": 184.58900000041467,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 20195.849000001544,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/arm_us",
            "value": 9184.097000001202,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/advance_us",
            "value": 840.567999999621,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 20815.50799999968,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 9410.13600000042,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 12096.960000000763,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 15070.031999999628,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/arm_us",
            "value": 57.418000000325264,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/advance_us",
            "value": 20.95300000110001,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/cancel_us",
            "value": 30.049000000872184,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/arm_us",
            "value": 61.29800000053365,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/advance_us",
            "value": 71.81000000127824,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/cancel_us",
            "value": 26.80099999997765,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/arm_us",
            "value": 65.95399999969231,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/advance_us",
            "value": 637.7389999997831,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/cancel_us",
            "value": 4.455999998754123,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1815.3500000007625,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/advance_us",
            "value": 34.873000000516186,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 392.2760000004928,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1798.6930000006396,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/advance_us",
            "value": 100.8110000002489,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 373.41899999955785,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1816.4859999997134,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/advance_us",
            "value": 772.462999999334,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 340.16999999948894,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1883.192000001145,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 7039.106000000174,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 7.128999999622465,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/arm_us",
            "value": 295262.2030000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/advance_us",
            "value": 120.8440000009432,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 12712.241999999605,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/arm_us",
            "value": 273058.23899999994,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/advance_us",
            "value": 453.0930000000808,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 12671.19300000013,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/arm_us",
            "value": 281439.06400000013,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/advance_us",
            "value": 1410.8020000003307,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 12924.913000000743,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 297331.0650000003,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 9984.561000001122,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10179.951000000074,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1/decoded=1/us_per_fragment",
            "value": 16.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=64/decoded=64/us_per_fragment",
            "value": 27.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1024/decoded=1024/us_per_fragment",
            "value": 154.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=4294967295/decoded=0/us_per_fragment",
            "value": 6.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1/decoded=1/us_per_fragment",
            "value": 51.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=64/decoded=64/us_per_fragment",
            "value": 63.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1024/decoded=1024/us_per_fragment",
            "value": 131.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=4294967295/decoded=0/us_per_fragment",
            "value": 7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/us",
            "value": 2884,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/us",
            "value": 830.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/us",
            "value": 979.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/us",
            "value": 449.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/us",
            "value": 990.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/us",
            "value": 356.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/us",
            "value": 3386.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/us",
            "value": 813.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/us",
            "value": 2893.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/us",
            "value": 1282.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/us",
            "value": 2775.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/us",
            "value": 1043,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/us",
            "value": 10931.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/us",
            "value": 2743.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/us",
            "value": 10020,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/us",
            "value": 2667.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/us",
            "value": 10191.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/us",
            "value": 3884.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle/size_bytes",
            "value": 178211,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle_gzip/size_bytes",
            "value": 53948,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1341,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12867,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 5242,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7831212,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 2040,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 11832,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 5671,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7790934,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1051,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 10860,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 1600,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7759150,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1845,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 11741,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 2518,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7788077,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_join",
            "value": 14012,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_delivery",
            "value": 1466.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_join",
            "value": 5553.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_delivery",
            "value": 536,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_join",
            "value": 2249,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_delivery",
            "value": 444.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_join",
            "value": 3845.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_delivery",
            "value": 1168.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_join",
            "value": 362.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_delivery",
            "value": 528.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_join",
            "value": 1287.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_delivery",
            "value": 512.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_join",
            "value": 971.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_delivery",
            "value": 1174,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_join",
            "value": 300.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_delivery",
            "value": 570.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_join",
            "value": 337.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_delivery",
            "value": 548.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 18893,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 7934,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 7691,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5016,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4695,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4772,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 4924,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5325,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5505,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5186,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5373,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5576,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 5467,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 5311,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 5426,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4320,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4624,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4633,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 4773,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 5816,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 6766,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5491,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5491,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5668,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5932,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5737,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5232,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4441,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 5304,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4469,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4885,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 5528,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4754,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6128,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6195,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6194,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/seal_us",
            "value": 39.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/open_us",
            "value": 35.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/seal_us",
            "value": 37.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/open_us",
            "value": 34.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/seal_us",
            "value": 35.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/open_us",
            "value": 34.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/seal_us",
            "value": 40.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/open_us",
            "value": 35.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/seal_us",
            "value": 39.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/open_us",
            "value": 36.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/seal_us",
            "value": 38.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/open_us",
            "value": 36.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/seal_us",
            "value": 55.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/open_us",
            "value": 50.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/seal_us",
            "value": 54.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/open_us",
            "value": 49.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/seal_us",
            "value": 60.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/open_us",
            "value": 51.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/seal_us",
            "value": 211.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/open_us",
            "value": 216.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/seal_us",
            "value": 237.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/open_us",
            "value": 161.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/seal_us",
            "value": 274.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/open_us",
            "value": 162.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=1/step_us",
            "value": 243.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=8/step_us",
            "value": 41.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=1/step_us",
            "value": 113.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=8/step_us",
            "value": 32.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=1/step_us",
            "value": 184.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=8/step_us",
            "value": 43.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=1/step_us",
            "value": 510.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=8/step_us",
            "value": 107.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=1/fill_us",
            "value": 1437.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=8/fill_us",
            "value": 4469.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=1/fill_us",
            "value": 606.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=8/fill_us",
            "value": 2425.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=1/fill_us",
            "value": 730.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=8/fill_us",
            "value": 3746.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=8/update_us",
            "value": 458.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=32/update_us",
            "value": 624.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=128/update_us",
            "value": 1031.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=8/update_us",
            "value": 202.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=32/update_us",
            "value": 362.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=128/update_us",
            "value": 1041.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=8/update_us",
            "value": 331.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=32/update_us",
            "value": 450.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=128/update_us",
            "value": 1121.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=8/update_us",
            "value": 161.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=32/update_us",
            "value": 307.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=128/update_us",
            "value": 988.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=8/update_us",
            "value": 137.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=32/update_us",
            "value": 263.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=128/update_us",
            "value": 962.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=8/update_us",
            "value": 233.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=32/update_us",
            "value": 298.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=128/update_us",
            "value": 968.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=1/watch_us",
            "value": 49.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=8/watch_us",
            "value": 105.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=32/watch_us",
            "value": 319.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=1/watch_us",
            "value": 31.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=8/watch_us",
            "value": 96.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=32/watch_us",
            "value": 348.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=1/watch_us",
            "value": 34.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=8/watch_us",
            "value": 133.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=32/watch_us",
            "value": 425.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/ns_per_frame",
            "value": 4657,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/first_frame_us",
            "value": 11.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 990,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 37.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 985,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 36.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 990,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 35.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 5553,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 11.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 1329,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 17.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1002,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 37.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1022,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 38.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 5896,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 11.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 5201,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 11.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 1417,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 21.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 972,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 36.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1090,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2383.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/ns_per_frame",
            "value": 10805,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/first_frame_us",
            "value": 161.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 3094,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 132.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 2962,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 121.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2086,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 85.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 9126,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 63.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 2873,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 61.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 2018,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 82.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1968,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 73.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 10560,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 63.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 9103,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 61.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 3436,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 93.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1833,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 72.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1114,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2374.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=in/ns_per_frame",
            "value": 212.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=reordered/ns_per_frame",
            "value": 87.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=in/ns_per_frame",
            "value": 206.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=reordered/ns_per_frame",
            "value": 88.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=in/ns_per_frame",
            "value": 241.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=reordered/ns_per_frame",
            "value": 108.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=in/ns_per_frame",
            "value": 279.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=reordered/ns_per_frame",
            "value": 110,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-codec/keys=1/changed=1/ms_per_update",
            "value": 0.003303,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=1/ms_per_update",
            "value": 0.004812,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=10/ms_per_update",
            "value": 0.005824,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=1/ms_per_update",
            "value": 0.019051,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=10/ms_per_update",
            "value": 0.021552,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=1/ms_per_update",
            "value": 0.610763,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=10/ms_per_update",
            "value": 0.615341,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/json_parse_us",
            "value": 1.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/parse_us",
            "value": 5.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/json_parse_us",
            "value": 0.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/parse_us",
            "value": 0.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/json_parse_us",
            "value": 21.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/parse_us",
            "value": 26.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/json_parse_us",
            "value": 1062.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/parse_us",
            "value": 1692.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/json_parse_us",
            "value": 1.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/parse_us",
            "value": 6.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/json_parse_us",
            "value": 12.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/parse_us",
            "value": 65.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/json_parse_us",
            "value": 273.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/parse_us",
            "value": 820.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=false/ns_per_record",
            "value": 4481.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=true/ns_per_record",
            "value": 12922.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=false/ns_per_record",
            "value": 6223.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=true/ns_per_record",
            "value": 8741.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=false/ns_per_record",
            "value": 1123.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=true/ns_per_record",
            "value": 4934.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=false/ns_per_record",
            "value": 2561,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=true/ns_per_record",
            "value": 7396.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=ascending/ns_per_arrival",
            "value": 2660,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=descending/ns_per_arrival",
            "value": 3220,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=shuffled/ns_per_arrival",
            "value": 2441,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=rolling/ns_per_arrival",
            "value": 2263,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=ascending/ns_per_arrival",
            "value": 1062,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=descending/ns_per_arrival",
            "value": 2500,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=shuffled/ns_per_arrival",
            "value": 2643,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=rolling/ns_per_arrival",
            "value": 1530,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=ascending/ns_per_arrival",
            "value": 1108,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=descending/ns_per_arrival",
            "value": 2719,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=shuffled/ns_per_arrival",
            "value": 3097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=rolling/ns_per_arrival",
            "value": 1935,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/encode_ns",
            "value": 63621,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/decode_ns",
            "value": 9130,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/encode_ns",
            "value": 63493,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/decode_ns",
            "value": 9288,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/encode_ns",
            "value": 52903,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/decode_ns",
            "value": 7581,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/encode_ns",
            "value": 52934,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/decode_ns",
            "value": 7612,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/encode_ns",
            "value": 5439,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/decode_ns",
            "value": 2003,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/encode_ns",
            "value": 5024,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/decode_ns",
            "value": 1992,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/encode_ns",
            "value": 12013,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/decode_ns",
            "value": 5625,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/encode_ns",
            "value": 15495,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/decode_ns",
            "value": 8504,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/encode_ns",
            "value": 2212,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/decode_ns",
            "value": 1655,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/encode_ns",
            "value": 2445,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/decode_ns",
            "value": 1987,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/encode_ns",
            "value": 8785,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/decode_ns",
            "value": 5062,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/encode_ns",
            "value": 8767,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/decode_ns",
            "value": 4975,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=0/held_estimates=1/update_us",
            "value": 5.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=1/held_estimates=1/update_us",
            "value": 6.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=8/held_estimates=1/update_us",
            "value": 17.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=64/held_estimates=1/update_us",
            "value": 100.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=0/held_estimates=32/update_us",
            "value": 2.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=1/held_estimates=32/update_us",
            "value": 4.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=8/held_estimates=32/update_us",
            "value": 15.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=64/held_estimates=32/update_us",
            "value": 103.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=0/held_estimates=256/update_us",
            "value": 2.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=1/held_estimates=256/update_us",
            "value": 4.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=8/held_estimates=256/update_us",
            "value": 15.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=64/held_estimates=256/update_us",
            "value": 101.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=0/held_estimates=0/update_us",
            "value": 1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=1/held_estimates=1/update_us",
            "value": 3.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=8/held_estimates=1/update_us",
            "value": 19.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=64/held_estimates=1/update_us",
            "value": 143.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=0/held_estimates=0/update_us",
            "value": 0.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=1/held_estimates=32/update_us",
            "value": 2.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=8/held_estimates=32/update_us",
            "value": 16.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=64/held_estimates=32/update_us",
            "value": 150.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=0/held_estimates=0/update_us",
            "value": 0.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=1/held_estimates=256/update_us",
            "value": 3.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=8/held_estimates=256/update_us",
            "value": 17.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=64/held_estimates=256/update_us",
            "value": 132.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=collect/members=126/ms_per_op",
            "value": 4.548,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=covers/members=126/ms_per_op",
            "value": 2.902,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=collect/members=510/ms_per_op",
            "value": 43.036,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=covers/members=510/ms_per_op",
            "value": 37.453,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=collect/members=2046/ms_per_op",
            "value": 514.027,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=covers/members=2046/ms_per_op",
            "value": 470.628,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=collect/members=62/ms_per_op",
            "value": 0.945,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=covers/members=62/ms_per_op",
            "value": 0.618,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=collect/members=126/ms_per_op",
            "value": 6.11,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=covers/members=126/ms_per_op",
            "value": 4.786,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=collect/members=254/ms_per_op",
            "value": 42.097,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=covers/members=254/ms_per_op",
            "value": 36.014,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=4/ns_per_change",
            "value": 5122.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=16/ns_per_change",
            "value": 7250.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=64/ns_per_change",
            "value": 14729.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=4/ns_per_change",
            "value": 630.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=16/ns_per_change",
            "value": 2156.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=64/ns_per_change",
            "value": 9717.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=4/ns_per_change",
            "value": 515.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=16/ns_per_change",
            "value": 1969.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=64/ns_per_change",
            "value": 8415.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1/us_per_read",
            "value": 11.272,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=32/us_per_read",
            "value": 0.747,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1024/us_per_read",
            "value": 0.277,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=16384/us_per_read",
            "value": 0.264,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1025/kind=stream/frames=1/us_per_record",
            "value": 10.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=16/us_per_record",
            "value": 30.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=256/us_per_record",
            "value": 217.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=empty/frames=256/us_per_record",
            "value": 178,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=max_data/frames=204/us_per_record",
            "value": 86.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16381/kind=stream/frames=1/us_per_record",
            "value": 9.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16384/kind=stream/frames=16/us_per_record",
            "value": 16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16128/kind=stream/frames=256/us_per_record",
            "value": 219.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=empty/frames=4095/us_per_record",
            "value": 3582.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=max_data/frames=3276/us_per_record",
            "value": 1049.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1200/chunks=14/ns_per_byte",
            "value": 0.866,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=16384/chunks=1/ns_per_byte",
            "value": 0.114,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.056,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1200/chunks=219/ns_per_byte",
            "value": 0.424,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=16384/chunks=16/ns_per_byte",
            "value": 0.186,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1200/chunks=874/ns_per_byte",
            "value": 0.421,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=16384/chunks=64/ns_per_byte",
            "value": 0.201,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.001,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=1/refresh_us",
            "value": 794.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=8/refresh_us",
            "value": 1597.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=32/refresh_us",
            "value": 2322.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=1/refresh_us",
            "value": 373.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=8/refresh_us",
            "value": 637.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=32/refresh_us",
            "value": 1601.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=1/refresh_us",
            "value": 336.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=8/refresh_us",
            "value": 445.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=32/refresh_us",
            "value": 1486.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=1/refresh_us",
            "value": 367.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=8/refresh_us",
            "value": 1387.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=32/refresh_us",
            "value": 5757.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=1/refresh_us",
            "value": 341.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=8/refresh_us",
            "value": 1087.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=32/refresh_us",
            "value": 4871.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=1/refresh_us",
            "value": 358.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=8/refresh_us",
            "value": 1246.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=32/refresh_us",
            "value": 5170.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=1/refresh_us",
            "value": 2005.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=8/refresh_us",
            "value": 17973.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=32/refresh_us",
            "value": 69743.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=1/refresh_us",
            "value": 2252.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=8/refresh_us",
            "value": 17995.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=32/refresh_us",
            "value": 59634.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=1/refresh_us",
            "value": 1928.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=8/refresh_us",
            "value": 14892.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=32/refresh_us",
            "value": 69902.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 189.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 187,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 7.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 103.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 144,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 19.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 123.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/max_us",
            "value": 122,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/max_us",
            "value": 34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 105.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/max_us",
            "value": 131,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 17.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/max_us",
            "value": 55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 95.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/max_us",
            "value": 94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/max_us",
            "value": 32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 85.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/max_us",
            "value": 122,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 18.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/max_us",
            "value": 51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 460.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 459,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 722.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 1512,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 19.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 569.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/max_us",
            "value": 567,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/max_us",
            "value": 6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 922.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/max_us",
            "value": 2732,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 24.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/max_us",
            "value": 71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 609.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/max_us",
            "value": 608,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/max_us",
            "value": 32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 943.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/max_us",
            "value": 2155,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 26.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/max_us",
            "value": 64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 2960,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 2958,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 5.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 2244.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 4805,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 16.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 3519.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/max_us",
            "value": 3518,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/max_us",
            "value": 32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 3385.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/max_us",
            "value": 5356,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 31.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/max_us",
            "value": 65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 2885.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/max_us",
            "value": 2884,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 7.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/max_us",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 3694.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/max_us",
            "value": 5757,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/max_us",
            "value": 68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=1/update_us",
            "value": 67.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=8/update_us",
            "value": 175.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=32/update_us",
            "value": 618.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=1/update_us",
            "value": 40.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=8/update_us",
            "value": 171.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=32/update_us",
            "value": 635.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=1/update_us",
            "value": 66.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=8/update_us",
            "value": 198.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=32/update_us",
            "value": 641.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=1/update_us",
            "value": 7.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=8/update_us",
            "value": 7.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=32/update_us",
            "value": 8.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=1/update_us",
            "value": 15.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=8/update_us",
            "value": 14.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=32/update_us",
            "value": 13.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=1/update_us",
            "value": 29.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=8/update_us",
            "value": 30.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=32/update_us",
            "value": 28.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=1/cancel_us",
            "value": 13.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=8/cancel_us",
            "value": 41.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=32/cancel_us",
            "value": 135.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=1/cancel_us",
            "value": 6.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=8/cancel_us",
            "value": 35.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=32/cancel_us",
            "value": 88.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=1/cancel_us",
            "value": 5.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=8/cancel_us",
            "value": 28.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=32/cancel_us",
            "value": 95.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=1/settle_us",
            "value": 24.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=16/settle_us",
            "value": 68.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=128/settle_us",
            "value": 441.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=1/settle_us",
            "value": 51.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=16/settle_us",
            "value": 77.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=128/settle_us",
            "value": 394.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=1/settle_us",
            "value": 56.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=16/settle_us",
            "value": 147.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=128/settle_us",
            "value": 577.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=0/cancel_us",
            "value": 2.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=128/cancel_us",
            "value": 3.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=0/cancel_us",
            "value": 3.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=128/cancel_us",
            "value": 4.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=0/cancel_us",
            "value": 5.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=128/cancel_us",
            "value": 6.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=0/cancel_us",
            "value": 18.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=128/cancel_us",
            "value": 33.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/active_ms",
            "value": 3.39,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/settled_ms",
            "value": 4.97,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/active_ms",
            "value": 9.08,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/settled_ms",
            "value": 16.25,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/active_ms",
            "value": 14.93,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/settled_ms",
            "value": 25.06,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/active_ms",
            "value": 48.31,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/settled_ms",
            "value": 80.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/active_ms",
            "value": 75.03,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/settled_ms",
            "value": 110.18,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/active_ms",
            "value": 184.32,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/settled_ms",
            "value": 288.79,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/active_ms",
            "value": 4.15,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/settled_ms",
            "value": 6.19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/active_ms",
            "value": 10.06,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/settled_ms",
            "value": 15.11,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/active_ms",
            "value": 16.67,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/settled_ms",
            "value": 22.66,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/active_ms",
            "value": 50.29,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/settled_ms",
            "value": 77.59,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/active_ms",
            "value": 84.17,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/settled_ms",
            "value": 116.72,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/active_ms",
            "value": 199.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/settled_ms",
            "value": 319.05,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/active_ms",
            "value": 5.13,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/settled_ms",
            "value": 5.13,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/active_ms",
            "value": 4.94,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/settled_ms",
            "value": 4.94,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/active_ms",
            "value": 17.86,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/settled_ms",
            "value": 17.86,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/active_ms",
            "value": 20.88,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/settled_ms",
            "value": 20.88,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/active_ms",
            "value": 86.59,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/settled_ms",
            "value": 86.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/active_ms",
            "value": 89.95,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/settled_ms",
            "value": 89.95,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/active_us",
            "value": 9.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/settled_us",
            "value": 20.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/active_us",
            "value": 111.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/settled_us",
            "value": 198.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/active_us",
            "value": 1950.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/settled_us",
            "value": 3854.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/active_us",
            "value": 12.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/settled_us",
            "value": 21.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/active_us",
            "value": 118.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/settled_us",
            "value": 222.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/active_us",
            "value": 1748.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/settled_us",
            "value": 3486.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/active_us",
            "value": 19.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/settled_us",
            "value": 31.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/active_us",
            "value": 141.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/settled_us",
            "value": 247.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/active_us",
            "value": 2169.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/settled_us",
            "value": 4073.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/active_us",
            "value": 3.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/settled_us",
            "value": 8.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/active_us",
            "value": 113,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/settled_us",
            "value": 213.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/active_us",
            "value": 1795.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/settled_us",
            "value": 3567.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/active_us",
            "value": 4.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/settled_us",
            "value": 11.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/active_us",
            "value": 107.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/settled_us",
            "value": 210.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/active_us",
            "value": 1859.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/settled_us",
            "value": 3831.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/active_us",
            "value": 9.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/settled_us",
            "value": 22.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/active_us",
            "value": 119.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/settled_us",
            "value": 231.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/active_us",
            "value": 2467.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/settled_us",
            "value": 4519.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=1/update_us",
            "value": 629.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=8/update_us",
            "value": 1274.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=1/update_us",
            "value": 1505.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=8/update_us",
            "value": 9323.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=1/update_us",
            "value": 4349.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=8/update_us",
            "value": 32575.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=1/update_us",
            "value": 107.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=8/update_us",
            "value": 625.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=1/update_us",
            "value": 1076.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=8/update_us",
            "value": 8201.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=1/update_us",
            "value": 3904.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=8/update_us",
            "value": 29797.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/direct_us",
            "value": 7.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/front_us",
            "value": 10.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/fork_us",
            "value": 10.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/direct_us",
            "value": 3.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/front_us",
            "value": 5.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/fork_us",
            "value": 5.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/direct_us",
            "value": 2.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/front_us",
            "value": 5.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/fork_us",
            "value": 6.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/direct_us",
            "value": 6.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/front_us",
            "value": 11.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/fork_us",
            "value": 11.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/direct_us",
            "value": 3.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/front_us",
            "value": 6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/fork_us",
            "value": 6.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/direct_us",
            "value": 3.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/front_us",
            "value": 6.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/fork_us",
            "value": 5.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/direct_us",
            "value": 5.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/front_us",
            "value": 11.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/fork_us",
            "value": 11.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/direct_us",
            "value": 3.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/front_us",
            "value": 6.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/fork_us",
            "value": 7.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/direct_us",
            "value": 3.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/front_us",
            "value": 6.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/fork_us",
            "value": 6.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=1/flap_us",
            "value": 79.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=16/flap_us",
            "value": 31.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=64/flap_us",
            "value": 24.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=1/flap_us",
            "value": 28.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=16/flap_us",
            "value": 9.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=64/flap_us",
            "value": 8.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=1/flap_us",
            "value": 17.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=16/flap_us",
            "value": 5.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=64/flap_us",
            "value": 5.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=0/readable_us",
            "value": 7.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=0/readable_us",
            "value": 5.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=0/readable_us",
            "value": 2.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1/readable_us",
            "value": 3.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1/readable_us",
            "value": 1.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1/readable_us",
            "value": 1.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=64/readable_us",
            "value": 4.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=64/readable_us",
            "value": 2.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=64/readable_us",
            "value": 2.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1024/readable_us",
            "value": 22.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1024/readable_us",
            "value": 10.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1024/readable_us",
            "value": 6.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/signals/op=new-error/ns_per_op",
            "value": 309,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-close/ns_per_op",
            "value": 2083,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-get-close/ns_per_op",
            "value": 2311,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/slow-group/groups=1/warnings=1/bytes=51/catchup_ms",
            "value": 2.033,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=16/warnings=1/bytes=53/catchup_ms",
            "value": 0.949,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=256/warnings=1/bytes=55/catchup_ms",
            "value": 2.142,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=1024/warnings=1/bytes=57/catchup_ms",
            "value": 6.158,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 1479.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 387.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 488.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 861.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 264.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 163.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 353.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 110.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 76.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 297.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 69.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 115.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 189.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 60.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 63.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 233.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 42.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 68.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 180.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 20.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 72.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 151.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 28.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 71.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 221.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 33.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 84.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 7676.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 1318.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 1579.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 1962.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 623.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 431.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 1032.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 320.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 254.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 3150.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 319.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 442.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 1047.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 268.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 266.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 910.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 323.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 304.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 2771.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 295.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 327.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 1195.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 349.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 277.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 907.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 735.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 355.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=1/groups=128/drop_us",
            "value": 191.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=4/groups=128/drop_us",
            "value": 82.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=16/groups=128/drop_us",
            "value": 63.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=1/groups=128/drop_us",
            "value": 65.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=4/groups=128/drop_us",
            "value": 58.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=16/groups=128/drop_us",
            "value": 54.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=1/groups=128/drop_us",
            "value": 61.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=4/groups=128/drop_us",
            "value": 54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=16/groups=128/drop_us",
            "value": 53.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/publish_us",
            "value": 22.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/end_us",
            "value": 19.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/idle_us",
            "value": 94.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/publish_us",
            "value": 14.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/end_us",
            "value": 24.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/idle_us",
            "value": 222.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/publish_us",
            "value": 14.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/end_us",
            "value": 38.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/idle_us",
            "value": 829.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/publish_us",
            "value": 9.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/end_us",
            "value": 70.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/idle_us",
            "value": 3188.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/publish_us",
            "value": 27.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/end_us",
            "value": 25.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/idle_us",
            "value": 90.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/publish_us",
            "value": 18.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/end_us",
            "value": 26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/idle_us",
            "value": 276.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/publish_us",
            "value": 19.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/end_us",
            "value": 42.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/idle_us",
            "value": 1029.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/publish_us",
            "value": 18.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/end_us",
            "value": 104.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/idle_us",
            "value": 5284.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/publish_us",
            "value": 75.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/end_us",
            "value": 42.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/idle_us",
            "value": 141.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/publish_us",
            "value": 95.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/end_us",
            "value": 56.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/idle_us",
            "value": 553.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/publish_us",
            "value": 64.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/end_us",
            "value": 80.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/idle_us",
            "value": 2722.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/publish_us",
            "value": 60.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/end_us",
            "value": 204.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/idle_us",
            "value": 14549.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/publish_us",
            "value": 151.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/end_us",
            "value": 21.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/idle_us",
            "value": 258.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/publish_us",
            "value": 148,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/end_us",
            "value": 24.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/idle_us",
            "value": 393.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/publish_us",
            "value": 154.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/end_us",
            "value": 37.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/idle_us",
            "value": 987.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/publish_us",
            "value": 206.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/end_us",
            "value": 76.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/idle_us",
            "value": 3275.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/publish_us",
            "value": 935.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/end_us",
            "value": 26.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/idle_us",
            "value": 334.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/publish_us",
            "value": 879.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/end_us",
            "value": 32.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/idle_us",
            "value": 516.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/publish_us",
            "value": 835.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/end_us",
            "value": 49.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/idle_us",
            "value": 1453.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/publish_us",
            "value": 786.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/end_us",
            "value": 123.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/idle_us",
            "value": 6242.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/publish_us",
            "value": 3482.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/end_us",
            "value": 51.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/idle_us",
            "value": 797.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/publish_us",
            "value": 3380.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/end_us",
            "value": 65.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/idle_us",
            "value": 1281.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/publish_us",
            "value": 3171.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/end_us",
            "value": 89.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/idle_us",
            "value": 3633.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/publish_us",
            "value": 3034.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/end_us",
            "value": 270.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/idle_us",
            "value": 17732.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/publish_us",
            "value": 98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/end_us",
            "value": 20.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/idle_us",
            "value": 229.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/publish_us",
            "value": 109.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/end_us",
            "value": 21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/idle_us",
            "value": 327.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/publish_us",
            "value": 117.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/end_us",
            "value": 34.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/idle_us",
            "value": 873.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/publish_us",
            "value": 99.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/end_us",
            "value": 75.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/idle_us",
            "value": 3513,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/publish_us",
            "value": 474.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/end_us",
            "value": 29.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/idle_us",
            "value": 335.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/publish_us",
            "value": 507.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/end_us",
            "value": 36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/idle_us",
            "value": 551.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/publish_us",
            "value": 466.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/end_us",
            "value": 59.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/idle_us",
            "value": 1491.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/publish_us",
            "value": 477,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/end_us",
            "value": 136.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/idle_us",
            "value": 6630.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/publish_us",
            "value": 2050.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/end_us",
            "value": 55.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/idle_us",
            "value": 787.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/publish_us",
            "value": 2051.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/end_us",
            "value": 62.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/idle_us",
            "value": 1246.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/publish_us",
            "value": 1940.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/end_us",
            "value": 122.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/idle_us",
            "value": 3788.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/publish_us",
            "value": 1942.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/end_us",
            "value": 334.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/idle_us",
            "value": 18589.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=encode/ns_per_op",
            "value": 49.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode-varint/ns_per_op",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=encode/ns_per_op",
            "value": 49.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode/ns_per_op",
            "value": 13.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode-varint/ns_per_op",
            "value": 8.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=encode/ns_per_op",
            "value": 53.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode/ns_per_op",
            "value": 7.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode-varint/ns_per_op",
            "value": 8.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=encode/ns_per_op",
            "value": 50.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode/ns_per_op",
            "value": 17.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode-varint/ns_per_op",
            "value": 11.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=encode/ns_per_op",
            "value": 51.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode-varint/ns_per_op",
            "value": 11.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=encode/ns_per_op",
            "value": 51.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode/ns_per_op",
            "value": 9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode-varint/ns_per_op",
            "value": 13.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=encode/ns_per_op",
            "value": 56.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode/ns_per_op",
            "value": 9.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode-varint/ns_per_op",
            "value": 13.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=encode/ns_per_op",
            "value": 61,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode/ns_per_op",
            "value": 21.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode-varint/ns_per_op",
            "value": 16,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Curley",
            "username": "kixelated",
            "email": "kixelated@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2dcb5f89948d9d2ff2822e795ccec6537f0e173a",
          "message": "feat(json)!: moq-json writes take a value and a time (#8938)\n\nCo-authored-by: quest fixer <quest-fixer@localhost>",
          "timestamp": "2026-11-17T17:28:45Z",
          "url": "https://github.com/saronic-technologies/moq-rs/commit/2dcb5f89948d9d2ff2822e795ccec6537f0e173a"
        },
        "date": 1796109201300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=20/probes=0/us_per_update",
            "value": 19.544,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=200/probes=0/us_per_update",
            "value": 15.629,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=20/probes=0/us_per_update",
            "value": 20.633,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=200/probes=0/us_per_update",
            "value": 32.433,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=20/probes=0/us_per_update",
            "value": 40.808,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=200/probes=0/us_per_update",
            "value": 44.244,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=0ms/ns_per_callback",
            "value": 332.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=80ms/ns_per_callback",
            "value": 157.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=0ms/ns_per_callback",
            "value": 153.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=80ms/ns_per_callback",
            "value": 86.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=0ms/ns_per_callback",
            "value": 113.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=80ms/ns_per_callback",
            "value": 190.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=0ms/ns_per_callback",
            "value": 37.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=80ms/ns_per_callback",
            "value": 42.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=0ms/ns_per_callback",
            "value": 33.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=80ms/ns_per_callback",
            "value": 32.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=0ms/ns_per_callback",
            "value": 45.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=80ms/ns_per_callback",
            "value": 48.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=0ms/ns_per_callback",
            "value": 34.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=80ms/ns_per_callback",
            "value": 40.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=0ms/ns_per_callback",
            "value": 42.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=80ms/ns_per_callback",
            "value": 41.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=0ms/ns_per_callback",
            "value": 30.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=80ms/ns_per_callback",
            "value": 31,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 6483,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 16643,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 53824,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 254016,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 14400,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 49713,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 205269,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 49095,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=estimate/ns_per_op",
            "value": 54232,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=estimate/ns_per_op",
            "value": 56857,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 250899,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 9837,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 16986,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 63575,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 256423,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=demand/ns_per_op",
            "value": 18387,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=demand/ns_per_op",
            "value": 48388,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=demand/ns_per_op",
            "value": 230302,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=demand/ns_per_op",
            "value": 63827,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=demand/ns_per_op",
            "value": 59190,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=demand/ns_per_op",
            "value": 58852,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 326232,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 4297,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 14688,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 48332,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 248437,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 14136,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 44372,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 238616,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 49399,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=ceiling/ns_per_op",
            "value": 63211,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=ceiling/ns_per_op",
            "value": 105291,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 419717,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 155,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4617,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 57166,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1033179,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4940,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=peek/ns_per_op",
            "value": 57631,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1063278,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=peek/ns_per_op",
            "value": 58331,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=peek/ns_per_op",
            "value": 70243,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=peek/ns_per_op",
            "value": 62593,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 237774,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=1/update_us",
            "value": 345.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=8/update_us",
            "value": 1202.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=32/update_us",
            "value": 2991.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=1/update_us",
            "value": 371.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=8/update_us",
            "value": 2381,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=32/update_us",
            "value": 10342.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=1/update_us",
            "value": 1379.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=8/update_us",
            "value": 10231.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=32/update_us",
            "value": 39952.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=1/update_us",
            "value": 115.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=8/update_us",
            "value": 643.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=32/update_us",
            "value": 2428,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=1/update_us",
            "value": 287.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=8/update_us",
            "value": 1923.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=32/update_us",
            "value": 7549.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=1/update_us",
            "value": 1032.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=8/update_us",
            "value": 7586,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=32/update_us",
            "value": 29731.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=1/update_us",
            "value": 59.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=8/update_us",
            "value": 519.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=32/update_us",
            "value": 2201.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=1/update_us",
            "value": 304.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=8/update_us",
            "value": 2063.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=32/update_us",
            "value": 7753.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=1/update_us",
            "value": 1085,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=8/update_us",
            "value": 7486.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=32/update_us",
            "value": 28895.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=1/update_us",
            "value": 117.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=8/update_us",
            "value": 596.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=32/update_us",
            "value": 2060.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=1/update_us",
            "value": 307.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=8/update_us",
            "value": 2174.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=32/update_us",
            "value": 7811.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=1/update_us",
            "value": 1091.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=8/update_us",
            "value": 8082.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=32/update_us",
            "value": 31431,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=1/update_us",
            "value": 189,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=8/update_us",
            "value": 913.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=32/update_us",
            "value": 3849.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=1/update_us",
            "value": 407,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=8/update_us",
            "value": 3141.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=32/update_us",
            "value": 12932.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=1/update_us",
            "value": 1511.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=8/update_us",
            "value": 12511.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=32/update_us",
            "value": 47544.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=1/update_us",
            "value": 14.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=8/update_us",
            "value": 69.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=32/update_us",
            "value": 352.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=1/update_us",
            "value": 40.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=8/update_us",
            "value": 331.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=32/update_us",
            "value": 1040.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=1/update_us",
            "value": 177.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=8/update_us",
            "value": 858.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=32/update_us",
            "value": 3375.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=1/create_remove_and_read_us",
            "value": 30.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=8/create_remove_and_read_us",
            "value": 28.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=32/create_remove_and_read_us",
            "value": 76.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=1/create_remove_and_read_us",
            "value": 18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=8/create_remove_and_read_us",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=32/create_remove_and_read_us",
            "value": 34.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=1/create_remove_and_read_us",
            "value": 16.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=8/create_remove_and_read_us",
            "value": 22.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=32/create_remove_and_read_us",
            "value": 26.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=1/update_and_read_us",
            "value": 106.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=8/update_and_read_us",
            "value": 50,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=32/update_and_read_us",
            "value": 65.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=1/update_and_read_us",
            "value": 36.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=8/update_and_read_us",
            "value": 30.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=32/update_and_read_us",
            "value": 190.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=1/update_and_read_us",
            "value": 31.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=8/update_and_read_us",
            "value": 31.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=32/update_and_read_us",
            "value": 45.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=1/update_and_read_us",
            "value": 20.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=8/update_and_read_us",
            "value": 16.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=32/update_and_read_us",
            "value": 34.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=1/update_and_read_us",
            "value": 14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=8/update_and_read_us",
            "value": 17.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=32/update_and_read_us",
            "value": 29.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=1/update_and_read_us",
            "value": 140.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=8/update_and_read_us",
            "value": 28.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=32/update_and_read_us",
            "value": 40.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=1/grant_update_us",
            "value": 5.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=8/grant_update_us",
            "value": 21.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=32/grant_update_us",
            "value": 61.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=1/grant_update_us",
            "value": 6.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=8/grant_update_us",
            "value": 54.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=32/grant_update_us",
            "value": 218.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=1/grant_update_us",
            "value": 27.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=8/grant_update_us",
            "value": 211.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=32/grant_update_us",
            "value": 886.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=1/update_us",
            "value": 578.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=8/update_us",
            "value": 223.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=32/update_us",
            "value": 399.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=1/update_us",
            "value": 342.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=8/update_us",
            "value": 470.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=32/update_us",
            "value": 755.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=1/update_us",
            "value": 1001.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=8/update_us",
            "value": 1073.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=32/update_us",
            "value": 2660.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=8/update_and_consume_us",
            "value": 7.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=32/update_and_consume_us",
            "value": 10.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=128/update_and_consume_us",
            "value": 29.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=8/update_and_consume_us",
            "value": 3.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=32/update_and_consume_us",
            "value": 4.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=128/update_and_consume_us",
            "value": 8.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=8/update_and_consume_us",
            "value": 4.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=32/update_and_consume_us",
            "value": 4.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=128/update_and_consume_us",
            "value": 3.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=1/duplicates=0/select_us",
            "value": 12.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=8/duplicates=0/select_us",
            "value": 56.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=32/duplicates=0/select_us",
            "value": 188.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=1/duplicates=0/select_us",
            "value": 17.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=8/duplicates=0/select_us",
            "value": 47.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=32/duplicates=0/select_us",
            "value": 193.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=1/duplicates=0/select_us",
            "value": 4.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=8/duplicates=0/select_us",
            "value": 56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=32/duplicates=0/select_us",
            "value": 176.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=1/stale=0/invalidate_us",
            "value": 5.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=8/stale=0/invalidate_us",
            "value": 21.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=32/stale=0/invalidate_us",
            "value": 88.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=1/stale=0/invalidate_us",
            "value": 3.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=8/stale=0/invalidate_us",
            "value": 19.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=32/stale=0/invalidate_us",
            "value": 106.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=1/stale=0/invalidate_us",
            "value": 3.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=8/stale=0/invalidate_us",
            "value": 19.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=32/stale=0/invalidate_us",
            "value": 85.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=1/refused=256/retire_us",
            "value": 9.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=8/refused=2048/retire_us",
            "value": 36.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=32/refused=8192/retire_us",
            "value": 311.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=1/refused=256/retire_us",
            "value": 8.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=8/refused=2048/retire_us",
            "value": 61.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=32/refused=8192/retire_us",
            "value": 161.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=1/refused=256/retire_us",
            "value": 17.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=8/refused=2048/retire_us",
            "value": 53.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=32/refused=8192/retire_us",
            "value": 171.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=1/update_us",
            "value": 336.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=8/update_us",
            "value": 34.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=32/update_us",
            "value": 37.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=1/update_us",
            "value": 35.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=8/update_us",
            "value": 31.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=32/update_us",
            "value": 35.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=1/update_us",
            "value": 50.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=8/update_us",
            "value": 47.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=32/update_us",
            "value": 356.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 75996,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 11909,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 33494,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 7425,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 30523,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 6832,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 25377,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 7556,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 44097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 8519,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 43325,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 9263,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 77275,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 45246,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 520920,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 505836,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 53398,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 8935,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=7680/warnings=7680/ns_per_op",
            "value": 59391,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=270/warnings=270/ns_per_op",
            "value": 11939,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=8160/warnings=8160/ns_per_op",
            "value": 132518,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=510/warnings=510/ns_per_op",
            "value": 103984,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=8184/warnings=8184/ns_per_op",
            "value": 900397,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=1023/warnings=1023/ns_per_op",
            "value": 782765,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 48130,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 51219,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 2759,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 4245,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 1977,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 3003,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 2045,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 3172,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=1/ops=9600/gaps=0/warnings=0/ns_per_op",
            "value": 15618,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=8/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 19336,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 17376,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=8/ops=61440/gaps=0/warnings=0/ns_per_op",
            "value": 22126,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=1/catalog_publishes=2/subscribe_updates=2/unlimited_subscribe_updates=1000/elapsed_ms",
            "value": 37.7,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=4/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=16/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 28.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=1/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 44.1,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=4/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 42.5,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=16/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 50.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=1/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 105.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=4/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 109.5,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=16/catalog_publishes=2/subscribe_updates=512/unlimited_subscribe_updates=256000/elapsed_ms",
            "value": 118.4,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/arm_us",
            "value": 160.12499999999898,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/advance_us",
            "value": 5.568000000000239,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/cancel_us",
            "value": 192.98200000000065,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/arm_us",
            "value": 107.80299999999876,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/advance_us",
            "value": 11.16000000000028,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/cancel_us",
            "value": 129.2680000000015,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/arm_us",
            "value": 76.3379999999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/advance_us",
            "value": 52.538000000000196,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/cancel_us",
            "value": 67.46599999999958,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/arm_us",
            "value": 849.498999999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/advance_us",
            "value": 7.8400000000016234,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1456.237999999999,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/arm_us",
            "value": 685.4130000000041,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/advance_us",
            "value": 13.111999999999568,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1363.779000000001,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/arm_us",
            "value": 671.7489999999984,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/advance_us",
            "value": 70.36200000000292,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1255.0389999999966,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 740.5509999999964,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 326.55399999998735,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 692.861999999991,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/arm_us",
            "value": 12931.308,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/advance_us",
            "value": 11.43199999998501,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 16653.009,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/arm_us",
            "value": 9165.989999999965,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/advance_us",
            "value": 28.02499999995689,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 21186.157999999978,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/arm_us",
            "value": 9175.503000000048,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/advance_us",
            "value": 116.66700000000674,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 20959.00700000004,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 9384.244999999964,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 759.3440000000555,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 20066.403000000035,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/arm_us",
            "value": 66.02599999996528,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/advance_us",
            "value": 0.8800000000519503,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/cancel_us",
            "value": 29.78500000006079,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/arm_us",
            "value": 67.92199999995319,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/advance_us",
            "value": 3.4480000000485234,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/cancel_us",
            "value": 25.78500000004169,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/arm_us",
            "value": 68.99399999997513,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/advance_us",
            "value": 27.009000000020933,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/cancel_us",
            "value": 2.399999999965985,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1892.4829999999702,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/advance_us",
            "value": 4.416000000105669,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 389.87599999995837,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1916.3240000000314,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/advance_us",
            "value": 11.663999999996122,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 390.7560000000103,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1785.2319999999509,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/advance_us",
            "value": 54.12899999998899,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 317.5299999999197,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1760.2699999999913,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 368.77900000001773,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 7.496000000060121,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/arm_us",
            "value": 326500.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/advance_us",
            "value": 16.784999999799766,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 13155.219000000216,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/arm_us",
            "value": 341178.99099999975,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/advance_us",
            "value": 50.05799999980809,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13324.287000000368,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/arm_us",
            "value": 346575.53800000006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/advance_us",
            "value": 344.53899999971327,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 13010.09299999987,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 347347.6580000006,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 2646.1159999998927,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10366.248999998788,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/arm_us",
            "value": 103.0430000009801,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/advance_us",
            "value": 95.59499999886611,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/cancel_us",
            "value": 145.02100000026985,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/arm_us",
            "value": 62.94600000001083,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/advance_us",
            "value": 111.05199999838078,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/cancel_us",
            "value": 117.7719999996043,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/arm_us",
            "value": 66.52200000098674,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/advance_us",
            "value": 652.868999999555,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/cancel_us",
            "value": 67.40999999965425,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/arm_us",
            "value": 626.5079999993759,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/advance_us",
            "value": 46.33000000103493,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1460.3900000001886,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/arm_us",
            "value": 639.0919999994367,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/advance_us",
            "value": 124.02800000018033,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1452.8300000001764,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/arm_us",
            "value": 657.8929999996035,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/advance_us",
            "value": 773.7520000009681,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1489.9110000005749,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 688.4849999987637,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 7399.267000000691,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 750.6159999993542,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/arm_us",
            "value": 10443.355999999767,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/advance_us",
            "value": 109.67600000003586,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 20118.85600000096,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/arm_us",
            "value": 12199.354999998832,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/advance_us",
            "value": 228.43099999954575,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 17541.80599999927,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/arm_us",
            "value": 10336.871999999858,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/advance_us",
            "value": 965.3830000006565,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 22292.98099999869,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 11047.110999999859,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 11388.890000000174,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 17956.32300000034,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/arm_us",
            "value": 68.84200000058627,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/advance_us",
            "value": 38.01799999928335,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/cancel_us",
            "value": 45.60199999832548,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/arm_us",
            "value": 56.62599999959639,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/advance_us",
            "value": 74.09099999858881,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/cancel_us",
            "value": 27.86500000001979,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/arm_us",
            "value": 62.02599999960512,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/advance_us",
            "value": 657.429000000775,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/cancel_us",
            "value": 4.335999999966589,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1776.4079999997193,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/advance_us",
            "value": 40.60100000060629,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 376.79599999864877,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1867.5719999991998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/advance_us",
            "value": 116.37900000096124,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 382.42799999898125,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1791.9369999999617,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/advance_us",
            "value": 781.2410000005912,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 340.7389999993029,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1855.8110000012675,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 6955.740999999762,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 12.5449999995908,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/arm_us",
            "value": 311205.5459999992,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/advance_us",
            "value": 411.5890000011859,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 13902.534000000742,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/arm_us",
            "value": 284022.9049999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/advance_us",
            "value": 747.9120000007242,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13671.566999999413,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/arm_us",
            "value": 292242.1720000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/advance_us",
            "value": 1709.6620000011171,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 13963.016000001517,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 303703.7180000007,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 10685.616999999183,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10697.938000001159,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1/decoded=1/us_per_fragment",
            "value": 17.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=64/decoded=64/us_per_fragment",
            "value": 27.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1024/decoded=1024/us_per_fragment",
            "value": 162.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=4294967295/decoded=0/us_per_fragment",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1/decoded=1/us_per_fragment",
            "value": 75.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=64/decoded=64/us_per_fragment",
            "value": 81.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1024/decoded=1024/us_per_fragment",
            "value": 138.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=4294967295/decoded=0/us_per_fragment",
            "value": 4.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/us",
            "value": 3289.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/us",
            "value": 949,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/us",
            "value": 1068.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/us",
            "value": 624.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/us",
            "value": 1089.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/us",
            "value": 381.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/us",
            "value": 3289.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/us",
            "value": 935.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/us",
            "value": 3222,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/us",
            "value": 1634.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/us",
            "value": 3305.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/us",
            "value": 1032.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/us",
            "value": 10766.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/us",
            "value": 3564.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/us",
            "value": 10572.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/us",
            "value": 3242.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/us",
            "value": 10239.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/us",
            "value": 4377.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle/size_bytes",
            "value": 178211,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle_gzip/size_bytes",
            "value": 53948,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1509,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 13877,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 6029,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 8007198,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 2090,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12026,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 9511,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7856778,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1034,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 11561,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 1503,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7907789,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1892,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12503,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 2788,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7812347,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_join",
            "value": 16280.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_delivery",
            "value": 2671.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_join",
            "value": 91067.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_delivery",
            "value": 582.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_join",
            "value": 2613.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_delivery",
            "value": 570,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_join",
            "value": 4935.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_delivery",
            "value": 1247.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_join",
            "value": 518,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_delivery",
            "value": 591.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_join",
            "value": 295.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_delivery",
            "value": 638.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_join",
            "value": 596.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_delivery",
            "value": 1341.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_join",
            "value": 387.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_delivery",
            "value": 623.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_join",
            "value": 379.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_delivery",
            "value": 662.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 19387,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 8893,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 10273,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5598,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5462,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 5200,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5408,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5827,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 6396,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5742,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5868,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5929,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6725,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6950,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 7111,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4977,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 5009,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 5037,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 5226,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 6540,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 7720,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 6159,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 6144,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 6228,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5122,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 7170,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 5399,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 5067,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4967,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 6097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4441,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4672,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 5172,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6080,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6672,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 7189,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/seal_us",
            "value": 44.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/open_us",
            "value": 39.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/seal_us",
            "value": 40.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/open_us",
            "value": 36.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/seal_us",
            "value": 39.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/open_us",
            "value": 36.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/seal_us",
            "value": 42.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/open_us",
            "value": 39.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/seal_us",
            "value": 44.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/open_us",
            "value": 38.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/seal_us",
            "value": 44.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/open_us",
            "value": 38.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/seal_us",
            "value": 62.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/open_us",
            "value": 52.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/seal_us",
            "value": 67.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/open_us",
            "value": 50.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/seal_us",
            "value": 66.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/open_us",
            "value": 57.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/seal_us",
            "value": 259.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/open_us",
            "value": 206.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/seal_us",
            "value": 282.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/open_us",
            "value": 212.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/seal_us",
            "value": 298.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/open_us",
            "value": 176.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=1/step_us",
            "value": 270.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=8/step_us",
            "value": 44.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=1/step_us",
            "value": 126.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=8/step_us",
            "value": 35.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=1/step_us",
            "value": 215.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=8/step_us",
            "value": 46.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=1/step_us",
            "value": 909.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=8/step_us",
            "value": 221.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=1/fill_us",
            "value": 1466.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=8/fill_us",
            "value": 5407.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=1/fill_us",
            "value": 723.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=8/fill_us",
            "value": 3087.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=1/fill_us",
            "value": 904.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=8/fill_us",
            "value": 4839.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=8/update_us",
            "value": 552.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=32/update_us",
            "value": 724.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=128/update_us",
            "value": 1322.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=8/update_us",
            "value": 233.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=32/update_us",
            "value": 414.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=128/update_us",
            "value": 1206.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=8/update_us",
            "value": 410.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=32/update_us",
            "value": 552,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=128/update_us",
            "value": 1420,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=8/update_us",
            "value": 218.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=32/update_us",
            "value": 372.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=128/update_us",
            "value": 1196.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=8/update_us",
            "value": 175.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=32/update_us",
            "value": 353.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=128/update_us",
            "value": 1247.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=8/update_us",
            "value": 240.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=32/update_us",
            "value": 395.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=128/update_us",
            "value": 1179.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=1/watch_us",
            "value": 55.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=8/watch_us",
            "value": 132.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=32/watch_us",
            "value": 452.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=1/watch_us",
            "value": 38.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=8/watch_us",
            "value": 128.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=32/watch_us",
            "value": 500.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=1/watch_us",
            "value": 52.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=8/watch_us",
            "value": 161.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=32/watch_us",
            "value": 588.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/ns_per_frame",
            "value": 5367,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/first_frame_us",
            "value": 14.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 1071,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 40.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1067,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 40.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1076,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 40.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 6473,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 13.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 1462,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 18.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1073,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 41.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1100,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 41.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 6904,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 14.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 6055,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 13.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 1551,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 22.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1033,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 38.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1232,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2760.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/ns_per_frame",
            "value": 13116,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/first_frame_us",
            "value": 192.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 3554,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 142.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 3370,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 139.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2167,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 88.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 10178,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 73.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 2816,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 64.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 2201,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 90.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2270,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 91.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 11301,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 72.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 10827,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 71.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 3140,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 77.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1734,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 68.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1107,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2378.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=in/ns_per_frame",
            "value": 218.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=reordered/ns_per_frame",
            "value": 88.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=in/ns_per_frame",
            "value": 207.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=reordered/ns_per_frame",
            "value": 87.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=in/ns_per_frame",
            "value": 243.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=reordered/ns_per_frame",
            "value": 102.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=in/ns_per_frame",
            "value": 283.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=reordered/ns_per_frame",
            "value": 116.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-codec/keys=1/changed=1/ms_per_update",
            "value": 0.003575,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=1/ms_per_update",
            "value": 0.00527,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=10/ms_per_update",
            "value": 0.006207,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=1/ms_per_update",
            "value": 0.020059,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=10/ms_per_update",
            "value": 0.022113,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=1/ms_per_update",
            "value": 0.643881,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=10/ms_per_update",
            "value": 0.64758,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/json_parse_us",
            "value": 1.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/parse_us",
            "value": 5.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/json_parse_us",
            "value": 0.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/parse_us",
            "value": 0.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/json_parse_us",
            "value": 22.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/parse_us",
            "value": 26.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/json_parse_us",
            "value": 1117.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/parse_us",
            "value": 1731.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/json_parse_us",
            "value": 1.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/parse_us",
            "value": 6.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/json_parse_us",
            "value": 13.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/parse_us",
            "value": 68.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/json_parse_us",
            "value": 288.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/parse_us",
            "value": 846.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=false/ns_per_record",
            "value": 5402.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=true/ns_per_record",
            "value": 15698.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=false/ns_per_record",
            "value": 6391.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=true/ns_per_record",
            "value": 12367.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=false/ns_per_record",
            "value": 1255.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=true/ns_per_record",
            "value": 4276.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=false/ns_per_record",
            "value": 4820.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=true/ns_per_record",
            "value": 9860.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=ascending/ns_per_arrival",
            "value": 2589,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=descending/ns_per_arrival",
            "value": 3743,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=shuffled/ns_per_arrival",
            "value": 2466,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=rolling/ns_per_arrival",
            "value": 2525,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=ascending/ns_per_arrival",
            "value": 1142,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=descending/ns_per_arrival",
            "value": 2473,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=shuffled/ns_per_arrival",
            "value": 2694,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=rolling/ns_per_arrival",
            "value": 1541,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=ascending/ns_per_arrival",
            "value": 1111,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=descending/ns_per_arrival",
            "value": 2700,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=shuffled/ns_per_arrival",
            "value": 3802,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=rolling/ns_per_arrival",
            "value": 1969,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/encode_ns",
            "value": 66994,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/decode_ns",
            "value": 9540,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/encode_ns",
            "value": 67218,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/decode_ns",
            "value": 9440,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/encode_ns",
            "value": 56191,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/decode_ns",
            "value": 7699,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/encode_ns",
            "value": 56016,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/decode_ns",
            "value": 7743,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/encode_ns",
            "value": 6445,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/decode_ns",
            "value": 2097,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/encode_ns",
            "value": 5780,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/decode_ns",
            "value": 2045,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/encode_ns",
            "value": 13846,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/decode_ns",
            "value": 5994,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/encode_ns",
            "value": 17548,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/decode_ns",
            "value": 8963,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/encode_ns",
            "value": 2598,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/decode_ns",
            "value": 1710,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/encode_ns",
            "value": 2885,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/decode_ns",
            "value": 2052,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/encode_ns",
            "value": 10253,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/decode_ns",
            "value": 5314,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/encode_ns",
            "value": 10249,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/decode_ns",
            "value": 5228,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=0/held_estimates=1/update_us",
            "value": 6.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=1/held_estimates=1/update_us",
            "value": 7.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=8/held_estimates=1/update_us",
            "value": 19.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=64/held_estimates=1/update_us",
            "value": 113.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=0/held_estimates=32/update_us",
            "value": 2.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=1/held_estimates=32/update_us",
            "value": 4.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=8/held_estimates=32/update_us",
            "value": 18.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=64/held_estimates=32/update_us",
            "value": 124.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=0/held_estimates=256/update_us",
            "value": 3.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=1/held_estimates=256/update_us",
            "value": 4.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=8/held_estimates=256/update_us",
            "value": 17.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=64/held_estimates=256/update_us",
            "value": 129.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=0/held_estimates=0/update_us",
            "value": 0.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=1/held_estimates=1/update_us",
            "value": 4.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=8/held_estimates=1/update_us",
            "value": 24.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=64/held_estimates=1/update_us",
            "value": 182.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=0/held_estimates=0/update_us",
            "value": 0.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=1/held_estimates=32/update_us",
            "value": 3.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=8/held_estimates=32/update_us",
            "value": 21.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=64/held_estimates=32/update_us",
            "value": 195.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=0/held_estimates=0/update_us",
            "value": 0.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=1/held_estimates=256/update_us",
            "value": 3.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=8/held_estimates=256/update_us",
            "value": 19.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=64/held_estimates=256/update_us",
            "value": 165.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=collect/members=126/ms_per_op",
            "value": 4.703,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=covers/members=126/ms_per_op",
            "value": 2.902,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=collect/members=510/ms_per_op",
            "value": 43.56,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=covers/members=510/ms_per_op",
            "value": 37.724,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=collect/members=2046/ms_per_op",
            "value": 514.498,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=covers/members=2046/ms_per_op",
            "value": 480.252,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=collect/members=62/ms_per_op",
            "value": 1.061,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=covers/members=62/ms_per_op",
            "value": 0.665,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=collect/members=126/ms_per_op",
            "value": 6.766,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=covers/members=126/ms_per_op",
            "value": 5.002,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=collect/members=254/ms_per_op",
            "value": 46.235,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=covers/members=254/ms_per_op",
            "value": 37.862,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=4/ns_per_change",
            "value": 5545.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=16/ns_per_change",
            "value": 6785.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=64/ns_per_change",
            "value": 15665.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=4/ns_per_change",
            "value": 635.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=16/ns_per_change",
            "value": 2338.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=64/ns_per_change",
            "value": 10249.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=4/ns_per_change",
            "value": 557.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=16/ns_per_change",
            "value": 2178.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=64/ns_per_change",
            "value": 8920.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1/us_per_read",
            "value": 9.361,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=32/us_per_read",
            "value": 0.683,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1024/us_per_read",
            "value": 0.307,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=16384/us_per_read",
            "value": 0.272,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1025/kind=stream/frames=1/us_per_record",
            "value": 10.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=16/us_per_record",
            "value": 31.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=256/us_per_record",
            "value": 226.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=empty/frames=256/us_per_record",
            "value": 181.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=max_data/frames=204/us_per_record",
            "value": 91.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16381/kind=stream/frames=1/us_per_record",
            "value": 8.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16384/kind=stream/frames=16/us_per_record",
            "value": 17.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16128/kind=stream/frames=256/us_per_record",
            "value": 236,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=empty/frames=4095/us_per_record",
            "value": 3764.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=max_data/frames=3276/us_per_record",
            "value": 1104.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1200/chunks=14/ns_per_byte",
            "value": 0.989,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=16384/chunks=1/ns_per_byte",
            "value": 0.075,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.064,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1200/chunks=219/ns_per_byte",
            "value": 0.475,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=16384/chunks=16/ns_per_byte",
            "value": 0.223,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1200/chunks=874/ns_per_byte",
            "value": 0.51,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=16384/chunks=64/ns_per_byte",
            "value": 0.243,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.001,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=1/refresh_us",
            "value": 861.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=8/refresh_us",
            "value": 1641.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=32/refresh_us",
            "value": 2591.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=1/refresh_us",
            "value": 453.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=8/refresh_us",
            "value": 599.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=32/refresh_us",
            "value": 1752.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=1/refresh_us",
            "value": 295.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=8/refresh_us",
            "value": 534.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=32/refresh_us",
            "value": 1762.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=1/refresh_us",
            "value": 401.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=8/refresh_us",
            "value": 1524.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=32/refresh_us",
            "value": 7074.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=1/refresh_us",
            "value": 322.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=8/refresh_us",
            "value": 1196.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=32/refresh_us",
            "value": 5271.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=1/refresh_us",
            "value": 403,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=8/refresh_us",
            "value": 1313.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=32/refresh_us",
            "value": 4691.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=1/refresh_us",
            "value": 2697.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=8/refresh_us",
            "value": 21583.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=32/refresh_us",
            "value": 83616.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=1/refresh_us",
            "value": 2669.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=8/refresh_us",
            "value": 23250.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=32/refresh_us",
            "value": 83744.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=1/refresh_us",
            "value": 2290.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=8/refresh_us",
            "value": 21585.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=32/refresh_us",
            "value": 85785.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 228,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 214,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 6.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 81.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 106,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 19.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 100,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 139.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/max_us",
            "value": 137,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 7.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/max_us",
            "value": 39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 106.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/max_us",
            "value": 156,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 22.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/max_us",
            "value": 74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 168.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/max_us",
            "value": 165,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/max_us",
            "value": 19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 106.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/max_us",
            "value": 135,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 22.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/max_us",
            "value": 99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 669.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 666,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 6.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 608.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 750,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 924.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/max_us",
            "value": 902,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 7.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/max_us",
            "value": 39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 933,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/max_us",
            "value": 1062,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 30.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/max_us",
            "value": 107,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 1063.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/max_us",
            "value": 1061,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 8.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/max_us",
            "value": 19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 1186.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/max_us",
            "value": 1781,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 29.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/max_us",
            "value": 103,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 2908.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 2906,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 5.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 2935.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 5903,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 17.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 4603.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/max_us",
            "value": 4601,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 8.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/max_us",
            "value": 31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 4723.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/max_us",
            "value": 6686,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 35.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/max_us",
            "value": 69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 5149.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/max_us",
            "value": 5147,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 9.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/max_us",
            "value": 43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 5306.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/max_us",
            "value": 8560,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 29.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/max_us",
            "value": 111,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=1/update_us",
            "value": 81.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=8/update_us",
            "value": 203.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=32/update_us",
            "value": 778.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=1/update_us",
            "value": 47.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=8/update_us",
            "value": 198.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=32/update_us",
            "value": 770.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=1/update_us",
            "value": 82.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=8/update_us",
            "value": 235.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=32/update_us",
            "value": 818.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=1/update_us",
            "value": 8.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=8/update_us",
            "value": 9.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=32/update_us",
            "value": 9.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=1/update_us",
            "value": 17.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=8/update_us",
            "value": 17.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=32/update_us",
            "value": 13.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=1/update_us",
            "value": 30.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=8/update_us",
            "value": 32.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=32/update_us",
            "value": 33.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=1/cancel_us",
            "value": 16.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=8/cancel_us",
            "value": 46.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=32/cancel_us",
            "value": 158.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=1/cancel_us",
            "value": 6.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=8/cancel_us",
            "value": 40.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=32/cancel_us",
            "value": 107.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=1/cancel_us",
            "value": 6.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=8/cancel_us",
            "value": 35.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=32/cancel_us",
            "value": 140.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=1/settle_us",
            "value": 57.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=16/settle_us",
            "value": 126.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=128/settle_us",
            "value": 545.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=1/settle_us",
            "value": 63.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=16/settle_us",
            "value": 126.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=128/settle_us",
            "value": 554.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=1/settle_us",
            "value": 112.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=16/settle_us",
            "value": 141.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=128/settle_us",
            "value": 881.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=0/cancel_us",
            "value": 3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=128/cancel_us",
            "value": 4.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=0/cancel_us",
            "value": 3.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=128/cancel_us",
            "value": 5.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=0/cancel_us",
            "value": 6.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=128/cancel_us",
            "value": 7.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=0/cancel_us",
            "value": 20.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=128/cancel_us",
            "value": 35.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/active_ms",
            "value": 4.32,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/settled_ms",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/active_ms",
            "value": 12.61,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/settled_ms",
            "value": 22.88,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/active_ms",
            "value": 19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/settled_ms",
            "value": 28.18,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/active_ms",
            "value": 58.96,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/settled_ms",
            "value": 97.73,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/active_ms",
            "value": 83.29,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/settled_ms",
            "value": 116.51,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/active_ms",
            "value": 230.67,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/settled_ms",
            "value": 377.37,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/active_ms",
            "value": 5.34,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/settled_ms",
            "value": 7.88,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/active_ms",
            "value": 12.98,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/settled_ms",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/active_ms",
            "value": 21.44,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/settled_ms",
            "value": 31.04,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/active_ms",
            "value": 61.19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/settled_ms",
            "value": 96.19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/active_ms",
            "value": 93.9,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/settled_ms",
            "value": 143.96,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/active_ms",
            "value": 251.96,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/settled_ms",
            "value": 408.94,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/active_ms",
            "value": 6.12,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/settled_ms",
            "value": 6.12,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/active_ms",
            "value": 7.19,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/settled_ms",
            "value": 7.22,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/active_ms",
            "value": 20.95,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/settled_ms",
            "value": 20.96,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/active_ms",
            "value": 28.15,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/settled_ms",
            "value": 28.16,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/active_ms",
            "value": 99.14,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/settled_ms",
            "value": 99.15,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/active_ms",
            "value": 113.44,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/settled_ms",
            "value": 113.45,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/active_us",
            "value": 12.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/settled_us",
            "value": 25.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/active_us",
            "value": 149.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/settled_us",
            "value": 272.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/active_us",
            "value": 2773.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/settled_us",
            "value": 4878.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/active_us",
            "value": 11.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/settled_us",
            "value": 19.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/active_us",
            "value": 129.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/settled_us",
            "value": 253.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/active_us",
            "value": 2864.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/settled_us",
            "value": 4973.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/active_us",
            "value": 34.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/settled_us",
            "value": 54.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/active_us",
            "value": 206.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/settled_us",
            "value": 344.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/active_us",
            "value": 3508.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/settled_us",
            "value": 6026.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/active_us",
            "value": 3.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/settled_us",
            "value": 7.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/active_us",
            "value": 130.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/settled_us",
            "value": 236.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/active_us",
            "value": 2957.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/settled_us",
            "value": 5358.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/active_us",
            "value": 5.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/settled_us",
            "value": 14.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/active_us",
            "value": 125.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/settled_us",
            "value": 237.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/active_us",
            "value": 3115.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/settled_us",
            "value": 5551.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/active_us",
            "value": 16.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/settled_us",
            "value": 37.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/active_us",
            "value": 169,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/settled_us",
            "value": 302.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/active_us",
            "value": 3507.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/settled_us",
            "value": 6040.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=1/update_us",
            "value": 761.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=8/update_us",
            "value": 1382.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=1/update_us",
            "value": 1690.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=8/update_us",
            "value": 10473.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=1/update_us",
            "value": 4732.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=8/update_us",
            "value": 33830.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=1/update_us",
            "value": 116.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=8/update_us",
            "value": 599.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=1/update_us",
            "value": 1202.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=8/update_us",
            "value": 8181.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=1/update_us",
            "value": 4329.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=8/update_us",
            "value": 31775.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/direct_us",
            "value": 8.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/front_us",
            "value": 11.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/fork_us",
            "value": 12.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/direct_us",
            "value": 3.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/front_us",
            "value": 5.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/fork_us",
            "value": 7.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/direct_us",
            "value": 3.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/front_us",
            "value": 5.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/fork_us",
            "value": 5.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/direct_us",
            "value": 5.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/front_us",
            "value": 11.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/fork_us",
            "value": 12.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/direct_us",
            "value": 3.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/front_us",
            "value": 7.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/fork_us",
            "value": 7.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/direct_us",
            "value": 3.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/front_us",
            "value": 6.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/fork_us",
            "value": 6.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/direct_us",
            "value": 5.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/front_us",
            "value": 11.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/fork_us",
            "value": 11.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/direct_us",
            "value": 3.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/front_us",
            "value": 7.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/fork_us",
            "value": 7.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/direct_us",
            "value": 3.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/front_us",
            "value": 6.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/fork_us",
            "value": 6.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=1/flap_us",
            "value": 97.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=16/flap_us",
            "value": 42.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=64/flap_us",
            "value": 32.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=1/flap_us",
            "value": 39.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=16/flap_us",
            "value": 14.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=64/flap_us",
            "value": 11.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=1/flap_us",
            "value": 24.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=16/flap_us",
            "value": 7.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=64/flap_us",
            "value": 6.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=0/readable_us",
            "value": 7.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=0/readable_us",
            "value": 4.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=0/readable_us",
            "value": 2.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1/readable_us",
            "value": 4.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1/readable_us",
            "value": 3.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1/readable_us",
            "value": 2.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=64/readable_us",
            "value": 9.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=64/readable_us",
            "value": 6.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=64/readable_us",
            "value": 5.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1024/readable_us",
            "value": 32.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1024/readable_us",
            "value": 16.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1024/readable_us",
            "value": 9.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/signals/op=new-error/ns_per_op",
            "value": 345,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-close/ns_per_op",
            "value": 2336,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-get-close/ns_per_op",
            "value": 2385,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/slow-group/groups=1/warnings=1/bytes=51/catchup_ms",
            "value": 2.329,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=16/warnings=1/bytes=53/catchup_ms",
            "value": 0.904,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=256/warnings=1/bytes=55/catchup_ms",
            "value": 3.116,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=1024/warnings=1/bytes=57/catchup_ms",
            "value": 7.191,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 1801.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 427.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 619.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 925.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 368.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 235.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 465.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 147.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 120.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 453.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 90.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 157.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 234.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 99.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 115.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 288,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 47.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 104.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 251.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 27.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 124.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 227.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 47.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 137.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 260.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 43.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 112.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 10184.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 1729.89,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 2182.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 2452.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 941.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 1004.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 1502.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 423.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 378.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 4126.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 443.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 659.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 1523.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 378.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 357.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 1162.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 415.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 326.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 4154.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 425.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 535.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 1550.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 400.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 366.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 1240.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 577.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 326.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=1/groups=128/drop_us",
            "value": 213.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=4/groups=128/drop_us",
            "value": 103.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=16/groups=128/drop_us",
            "value": 77.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=1/groups=128/drop_us",
            "value": 80.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=4/groups=128/drop_us",
            "value": 67.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=16/groups=128/drop_us",
            "value": 69.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=1/groups=128/drop_us",
            "value": 71.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=4/groups=128/drop_us",
            "value": 69.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=16/groups=128/drop_us",
            "value": 80.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/publish_us",
            "value": 26.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/end_us",
            "value": 37.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/idle_us",
            "value": 186.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/publish_us",
            "value": 15.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/end_us",
            "value": 38.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/idle_us",
            "value": 304.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/publish_us",
            "value": 16.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/end_us",
            "value": 67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/idle_us",
            "value": 1233.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/publish_us",
            "value": 12.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/end_us",
            "value": 165.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/idle_us",
            "value": 4650.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/publish_us",
            "value": 23.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/end_us",
            "value": 32.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/idle_us",
            "value": 121.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/publish_us",
            "value": 22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/end_us",
            "value": 36.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/idle_us",
            "value": 354.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/publish_us",
            "value": 22.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/end_us",
            "value": 74.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/idle_us",
            "value": 1390.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/publish_us",
            "value": 22.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/end_us",
            "value": 194.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/idle_us",
            "value": 7295.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/publish_us",
            "value": 88.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/end_us",
            "value": 55.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/idle_us",
            "value": 182.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/publish_us",
            "value": 93.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/end_us",
            "value": 75.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/idle_us",
            "value": 659.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/publish_us",
            "value": 78.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/end_us",
            "value": 112.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/idle_us",
            "value": 3425.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/publish_us",
            "value": 74.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/end_us",
            "value": 388.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/idle_us",
            "value": 17430.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/publish_us",
            "value": 151.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/end_us",
            "value": 32.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/idle_us",
            "value": 346.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/publish_us",
            "value": 155.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/end_us",
            "value": 37.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/idle_us",
            "value": 525.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/publish_us",
            "value": 156.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/end_us",
            "value": 63.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/idle_us",
            "value": 1373.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/publish_us",
            "value": 173.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/end_us",
            "value": 149.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/idle_us",
            "value": 4593.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/publish_us",
            "value": 1030.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/end_us",
            "value": 38.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/idle_us",
            "value": 420,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/publish_us",
            "value": 996.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/end_us",
            "value": 53.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/idle_us",
            "value": 672.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/publish_us",
            "value": 897.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/end_us",
            "value": 71.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/idle_us",
            "value": 1918.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/publish_us",
            "value": 843.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/end_us",
            "value": 206.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/idle_us",
            "value": 7836,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/publish_us",
            "value": 3981,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/end_us",
            "value": 76.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/idle_us",
            "value": 955.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/publish_us",
            "value": 3721.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/end_us",
            "value": 87.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/idle_us",
            "value": 1650.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/publish_us",
            "value": 3566.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/end_us",
            "value": 155.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/idle_us",
            "value": 4633.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/publish_us",
            "value": 3261.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/end_us",
            "value": 387.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/idle_us",
            "value": 19275.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/publish_us",
            "value": 132.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/end_us",
            "value": 33.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/idle_us",
            "value": 317.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/publish_us",
            "value": 143.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/end_us",
            "value": 44.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/idle_us",
            "value": 474.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/publish_us",
            "value": 145.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/end_us",
            "value": 73.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/idle_us",
            "value": 1268.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/publish_us",
            "value": 112.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/end_us",
            "value": 142.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/idle_us",
            "value": 5112.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/publish_us",
            "value": 563.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/end_us",
            "value": 40.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/idle_us",
            "value": 406.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/publish_us",
            "value": 582.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/end_us",
            "value": 62.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/idle_us",
            "value": 715.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/publish_us",
            "value": 534.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/end_us",
            "value": 96.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/idle_us",
            "value": 1885,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/publish_us",
            "value": 465,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/end_us",
            "value": 249.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/idle_us",
            "value": 8205.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/publish_us",
            "value": 2353.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/end_us",
            "value": 79.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/idle_us",
            "value": 992.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/publish_us",
            "value": 2292.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/end_us",
            "value": 86.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/idle_us",
            "value": 1622.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/publish_us",
            "value": 2152.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/end_us",
            "value": 162.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/idle_us",
            "value": 4720.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/publish_us",
            "value": 2067.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/end_us",
            "value": 381.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/idle_us",
            "value": 19404.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=encode/ns_per_op",
            "value": 50.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode-varint/ns_per_op",
            "value": 8.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=encode/ns_per_op",
            "value": 49.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode/ns_per_op",
            "value": 8.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode-varint/ns_per_op",
            "value": 8.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=encode/ns_per_op",
            "value": 54.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode/ns_per_op",
            "value": 7.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode-varint/ns_per_op",
            "value": 8.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=encode/ns_per_op",
            "value": 51.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode/ns_per_op",
            "value": 17.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode-varint/ns_per_op",
            "value": 11,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=encode/ns_per_op",
            "value": 52.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode-varint/ns_per_op",
            "value": 11.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=encode/ns_per_op",
            "value": 52.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode/ns_per_op",
            "value": 9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode-varint/ns_per_op",
            "value": 13.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=encode/ns_per_op",
            "value": 56.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode/ns_per_op",
            "value": 9.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode-varint/ns_per_op",
            "value": 13.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=encode/ns_per_op",
            "value": 61.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode/ns_per_op",
            "value": 21.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode-varint/ns_per_op",
            "value": 16,
            "unit": "ns"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Curley",
            "username": "kixelated",
            "email": "kixelated@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2dcb5f89948d9d2ff2822e795ccec6537f0e173a",
          "message": "feat(json)!: moq-json writes take a value and a time (#8938)\n\nCo-authored-by: quest fixer <quest-fixer@localhost>",
          "timestamp": "2026-11-17T17:28:45Z",
          "url": "https://github.com/saronic-technologies/moq-rs/commit/2dcb5f89948d9d2ff2822e795ccec6537f0e173a"
        },
        "date": 1796282257177,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=20/probes=0/us_per_update",
            "value": 20.828,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=1/updates=200/probes=0/us_per_update",
            "value": 14.404,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=20/probes=0/us_per_update",
            "value": 19.466,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=8/updates=200/probes=0/us_per_update",
            "value": 29.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=20/probes=0/us_per_update",
            "value": 56.235,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-support/probe=promise/renditions=32/updates=200/probes=0/us_per_update",
            "value": 38.958,
            "unit": "us"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=0ms/ns_per_callback",
            "value": 333.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=120/warmup=80ms/ns_per_callback",
            "value": 144.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=0ms/ns_per_callback",
            "value": 145.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=960/warmup=80ms/ns_per_callback",
            "value": 92.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=0ms/ns_per_callback",
            "value": 89.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=1/frames=2880/warmup=80ms/ns_per_callback",
            "value": 183.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=0ms/ns_per_callback",
            "value": 37,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=120/warmup=80ms/ns_per_callback",
            "value": 41.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=0ms/ns_per_callback",
            "value": 32.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=960/warmup=80ms/ns_per_callback",
            "value": 32.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=0ms/ns_per_callback",
            "value": 38.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=16/frames=2880/warmup=80ms/ns_per_callback",
            "value": 47.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=0ms/ns_per_callback",
            "value": 32.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=120/warmup=80ms/ns_per_callback",
            "value": 38.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=0ms/ns_per_callback",
            "value": 42.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=960/warmup=80ms/ns_per_callback",
            "value": 41.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=0ms/ns_per_callback",
            "value": 30.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/audio-warmup/decoders=64/frames=2880/warmup=80ms/ns_per_callback",
            "value": 30.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 7755,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 13834,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 45161,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 220710,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 12123,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 43013,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 183482,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 39919,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=estimate/ns_per_op",
            "value": 58777,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=estimate/ns_per_op",
            "value": 45078,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=estimate/ns_per_op",
            "value": 222808,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 7211,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 15201,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 48424,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 219198,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=demand/ns_per_op",
            "value": 15017,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=demand/ns_per_op",
            "value": 50008,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=demand/ns_per_op",
            "value": 276571,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=demand/ns_per_op",
            "value": 44202,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=demand/ns_per_op",
            "value": 53873,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=demand/ns_per_op",
            "value": 48983,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=demand/ns_per_op",
            "value": 246553,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 4227,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 14400,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 44577,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 201132,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 11486,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 45020,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 208098,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 47022,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=ceiling/ns_per_op",
            "value": 59464,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=ceiling/ns_per_op",
            "value": 45980,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=ceiling/ns_per_op",
            "value": 236307,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=1/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 162,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4274,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 64862,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1003888,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=16/tiers=16/idle=0/observers=1/op=peek/ns_per_op",
            "value": 4896,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=64/idle=0/observers=1/op=peek/ns_per_op",
            "value": 62149,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=256/tiers=256/idle=0/observers=1/op=peek/ns_per_op",
            "value": 1079459,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=4/idle=0/observers=1/op=peek/ns_per_op",
            "value": 56550,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=32/observers=1/op=peek/ns_per_op",
            "value": 65250,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=1/reservations=64/tiers=1/idle=0/observers=4/op=peek/ns_per_op",
            "value": 57903,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/bandwidth/connections=4/reservations=64/tiers=1/idle=0/observers=1/op=peek/ns_per_op",
            "value": 266383,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=1/update_us",
            "value": 423.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=8/update_us",
            "value": 1155.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=8/observers=32/update_us",
            "value": 2450.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=1/update_us",
            "value": 320.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=8/update_us",
            "value": 2115.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=32/observers=32/update_us",
            "value": 9065,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=1/update_us",
            "value": 1236.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=8/update_us",
            "value": 9292.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=unscoped/routes=128/observers=32/update_us",
            "value": 35557.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=1/update_us",
            "value": 168.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=8/update_us",
            "value": 570.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=8/observers=32/update_us",
            "value": 2042.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=1/update_us",
            "value": 261.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=8/update_us",
            "value": 1814.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=32/observers=32/update_us",
            "value": 7049.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=1/update_us",
            "value": 933.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=8/update_us",
            "value": 6693.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=distinct-scopes/routes=128/observers=32/update_us",
            "value": 26273,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=1/update_us",
            "value": 53.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=8/update_us",
            "value": 507.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=8/observers=32/update_us",
            "value": 1932.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=1/update_us",
            "value": 225.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=8/update_us",
            "value": 1696.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=32/observers=32/update_us",
            "value": 6717.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=1/update_us",
            "value": 888.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=8/update_us",
            "value": 6680.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=producer-scopes/routes=128/observers=32/update_us",
            "value": 25681.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=1/update_us",
            "value": 62.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=8/update_us",
            "value": 482,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=8/observers=32/update_us",
            "value": 1847.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=1/update_us",
            "value": 244.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=8/update_us",
            "value": 2056.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=32/observers=32/update_us",
            "value": 6768.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=1/update_us",
            "value": 940.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=8/update_us",
            "value": 6825,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=rooted-producers/routes=128/observers=32/update_us",
            "value": 27335.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=1/update_us",
            "value": 157.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=8/update_us",
            "value": 832,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=8/observers=32/update_us",
            "value": 3107.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=1/update_us",
            "value": 333.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=8/update_us",
            "value": 2601.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=32/observers=32/update_us",
            "value": 10818.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=1/update_us",
            "value": 1291.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=8/update_us",
            "value": 10509.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=full-name/routes=128/observers=32/update_us",
            "value": 41445.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=1/update_us",
            "value": 13.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=8/update_us",
            "value": 62.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=8/observers=32/update_us",
            "value": 300.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=1/update_us",
            "value": 32.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=8/update_us",
            "value": 269.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=32/observers=32/update_us",
            "value": 916.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=1/update_us",
            "value": 148.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=8/update_us",
            "value": 838.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=overlap-only/routes=128/observers=32/update_us",
            "value": 3105,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=1/create_remove_and_read_us",
            "value": 21.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=8/create_remove_and_read_us",
            "value": 25.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=8/listings=32/create_remove_and_read_us",
            "value": 75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=1/create_remove_and_read_us",
            "value": 6.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=8/create_remove_and_read_us",
            "value": 27.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=128/listings=32/create_remove_and_read_us",
            "value": 33.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=1/create_remove_and_read_us",
            "value": 5.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=8/create_remove_and_read_us",
            "value": 8.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/tracks=1024/listings=32/create_remove_and_read_us",
            "value": 22.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=1/update_and_read_us",
            "value": 91.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=8/update_and_read_us",
            "value": 44.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=8/readers=32/update_and_read_us",
            "value": 56.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=1/update_and_read_us",
            "value": 67.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=8/update_and_read_us",
            "value": 28.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=32/readers=32/update_and_read_us",
            "value": 40,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=1/update_and_read_us",
            "value": 25.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=8/update_and_read_us",
            "value": 27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=unpinned/routes=128/readers=32/update_and_read_us",
            "value": 41.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=1/update_and_read_us",
            "value": 15.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=8/update_and_read_us",
            "value": 12.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=8/readers=32/update_and_read_us",
            "value": 29.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=1/update_and_read_us",
            "value": 11.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=8/update_and_read_us",
            "value": 15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=32/readers=32/update_and_read_us",
            "value": 27.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=1/update_and_read_us",
            "value": 21.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=8/update_and_read_us",
            "value": 23.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/request=pinned/routes=128/readers=32/update_and_read_us",
            "value": 35.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=1/grant_update_us",
            "value": 7.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=8/grant_update_us",
            "value": 19.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=8/fetches=32/grant_update_us",
            "value": 61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=1/grant_update_us",
            "value": 6.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=8/grant_update_us",
            "value": 54.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=32/fetches=32/grant_update_us",
            "value": 217.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=1/grant_update_us",
            "value": 27.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=8/grant_update_us",
            "value": 210.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/auth=fetch/patterns=128/fetches=32/grant_update_us",
            "value": 885.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=1/update_us",
            "value": 462,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=8/update_us",
            "value": 284.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=8/readers=32/update_us",
            "value": 263.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=1/update_us",
            "value": 412.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=8/update_us",
            "value": 303.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=32/readers=32/update_us",
            "value": 603.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=1/update_us",
            "value": 841.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=8/update_us",
            "value": 750.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/restart=restart/paths=128/readers=32/update_us",
            "value": 2252.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=8/update_and_consume_us",
            "value": 9.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=32/update_and_consume_us",
            "value": 9.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=8/consumers=128/update_and_consume_us",
            "value": 27.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=8/update_and_consume_us",
            "value": 3.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=32/update_and_consume_us",
            "value": 3.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=32/consumers=128/update_and_consume_us",
            "value": 8.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=8/update_and_consume_us",
            "value": 3.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=32/update_and_consume_us",
            "value": 3.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/subscriber=cache/announcements=128/consumers=128/update_and_consume_us",
            "value": 3.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=1/duplicates=0/select_us",
            "value": 22.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=8/duplicates=0/select_us",
            "value": 46.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=8/consumers=32/duplicates=0/select_us",
            "value": 175.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=1/duplicates=0/select_us",
            "value": 4.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=8/duplicates=0/select_us",
            "value": 46.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=32/consumers=32/duplicates=0/select_us",
            "value": 173.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=1/duplicates=0/select_us",
            "value": 4.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=8/duplicates=0/select_us",
            "value": 36.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/alternation=alternation/announcements=128/consumers=32/duplicates=0/select_us",
            "value": 159.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=1/stale=0/invalidate_us",
            "value": 5.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=8/stale=0/invalidate_us",
            "value": 28.01,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=8/consumers=32/stale=0/invalidate_us",
            "value": 93.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=1/stale=0/invalidate_us",
            "value": 2.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=8/stale=0/invalidate_us",
            "value": 16.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=32/consumers=32/stale=0/invalidate_us",
            "value": 89.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=1/stale=0/invalidate_us",
            "value": 3.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=8/stale=0/invalidate_us",
            "value": 18.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/blind=blind/announcements=128/consumers=32/stale=0/invalidate_us",
            "value": 78.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=1/refused=256/retire_us",
            "value": 5.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=8/refused=2048/retire_us",
            "value": 37.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=8/consumers=32/refused=8192/retire_us",
            "value": 135.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=1/refused=256/retire_us",
            "value": 39.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=8/refused=2048/retire_us",
            "value": 41.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=32/consumers=32/refused=8192/retire_us",
            "value": 152.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=1/refused=256/retire_us",
            "value": 15.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=8/refused=2048/retire_us",
            "value": 46.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/retirement=retirement/routes=128/consumers=32/refused=8192/retire_us",
            "value": 158.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=1/update_us",
            "value": 392.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=8/update_us",
            "value": 26.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=8/observers=32/update_us",
            "value": 30.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=1/update_us",
            "value": 27.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=8/update_us",
            "value": 24.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=32/observers=32/update_us",
            "value": 28.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=1/update_us",
            "value": 50.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=8/update_us",
            "value": 43.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/broadcasts/scope=stalled-announce/routes=128/observers=32/update_us",
            "value": 48.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 67062,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 10748,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 29599,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 7034,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 28402,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 6670,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 24116,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=steady/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 6993,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 41093,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 7989,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 39251,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=0/warnings=0/ns_per_op",
            "value": 8712,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 74611,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 41853,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 502768,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=0/warnings=0/ns_per_op",
            "value": 488774,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=0/ns_per_op",
            "value": 50077,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1/frames=30/publishers=1/players=1/ops=8220/gaps=0/warnings=0/ns_per_op",
            "value": 8490,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=7680/warnings=7680/ns_per_op",
            "value": 48038,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=16/frames=30/publishers=1/players=1/ops=8640/gaps=270/warnings=270/ns_per_op",
            "value": 11234,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=8160/warnings=8160/ns_per_op",
            "value": 116045,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=256/frames=30/publishers=1/players=1/ops=15360/gaps=510/warnings=510/ns_per_op",
            "value": 101794,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=8184/warnings=8184/ns_per_op",
            "value": 862560,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=sparse/groups=1024/frames=30/publishers=1/players=1/ops=30720/gaps=1023/warnings=1023/ns_per_op",
            "value": 739777,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 40967,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8192/ns_per_op",
            "value": 46592,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 2551,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=16/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=512/ns_per_op",
            "value": 3297,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 1663,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=256/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=32/ns_per_op",
            "value": 2577,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=1/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 1929,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=burst/groups=1024/frames=30/publishers=1/players=1/ops=8192/gaps=0/warnings=8/ns_per_op",
            "value": 3068,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=1/ops=9600/gaps=0/warnings=0/ns_per_op",
            "value": 15745,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=1/players=8/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 18969,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=1/ops=15360/gaps=0/warnings=0/ns_per_op",
            "value": 16811,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/buffered/scenario=lookahead/groups=64/frames=30/publishers=4/players=8/ops=61440/gaps=0/warnings=0/ns_per_op",
            "value": 21173,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=1/catalog_publishes=2/subscribe_updates=2/unlimited_subscribe_updates=1000/elapsed_ms",
            "value": 35.5,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=4/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=1/viewers=16/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=1/catalog_publishes=2/subscribe_updates=8/unlimited_subscribe_updates=4000/elapsed_ms",
            "value": 41.5,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=4/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 39.4,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=4/viewers=16/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 48.6,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=1/catalog_publishes=2/subscribe_updates=32/unlimited_subscribe_updates=16000/elapsed_ms",
            "value": 100.7,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=4/catalog_publishes=2/subscribe_updates=128/unlimited_subscribe_updates=64000/elapsed_ms",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/catalog/tracks=16/viewers=16/catalog_publishes=2/subscribe_updates=512/unlimited_subscribe_updates=256000/elapsed_ms",
            "value": 112,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/arm_us",
            "value": 162.86199999999872,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/advance_us",
            "value": 5.7109999999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=1/cancel_us",
            "value": 218.672999999999,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/arm_us",
            "value": 105.08199999999945,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/advance_us",
            "value": 9.999000000000535,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=10/cancel_us",
            "value": 135.135,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/arm_us",
            "value": 77.04299999999975,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/advance_us",
            "value": 59.84400000000001,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=100/ready=100/cancel_us",
            "value": 67.72400000000012,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/arm_us",
            "value": 817.2980000000009,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/advance_us",
            "value": 6.527000000001948,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1425.3299999999988,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/arm_us",
            "value": 621.1669999999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/advance_us",
            "value": 11.88799999999901,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1318.7290000000048,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/arm_us",
            "value": 651.7570000000035,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/advance_us",
            "value": 60.572000000000514,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1168.4990000000041,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 665.1240000000058,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 322.1860000000021,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 674.9310000000008,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/arm_us",
            "value": 11351.35600000001,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/advance_us",
            "value": 9.854999999987513,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 15752.882,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/arm_us",
            "value": 8633.695000000045,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/advance_us",
            "value": 21.44700000002331,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 19843.78000000004,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/arm_us",
            "value": 8417.293999999969,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/advance_us",
            "value": 114.2970000000787,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 19551.615999999965,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 8651.100999999926,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 637.7659999999423,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 17987.543000000074,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/arm_us",
            "value": 64.85999999995329,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/advance_us",
            "value": 0.8559999999988577,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=1/cancel_us",
            "value": 29.2220000000043,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/arm_us",
            "value": 67.0910000000049,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/advance_us",
            "value": 3.207999999972344,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=10/cancel_us",
            "value": 25.39000000001579,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/arm_us",
            "value": 72.76300000000901,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/advance_us",
            "value": 25.494999999978063,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=100/ready=100/cancel_us",
            "value": 1.8159999999625143,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1868.1009999999105,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/advance_us",
            "value": 4.184000000009291,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 376.8479999999954,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1856.7180000000008,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/advance_us",
            "value": 9.59100000000035,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 357.91199999994205,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1753.8370000000896,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/advance_us",
            "value": 72.22699999999804,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 318.8750000000482,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1783.531000000039,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 353.15300000002026,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 6.975000000011278,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/arm_us",
            "value": 326305.752,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/advance_us",
            "value": 15.959000000066226,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 12845.228000000134,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/arm_us",
            "value": 327577.34299999994,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/advance_us",
            "value": 50.116999999772815,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13153.399000000263,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/arm_us",
            "value": 332905.53699999966,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/advance_us",
            "value": 323.77899999937654,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 12922.526999999718,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 324594.2670000004,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 2597.0299999989948,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=jump/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10381.094000000303,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/arm_us",
            "value": 67.13200000012876,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/advance_us",
            "value": 89.62699999938195,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=1/cancel_us",
            "value": 151.74999999908323,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/arm_us",
            "value": 57.348000000274624,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/advance_us",
            "value": 94.4580000013957,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=10/cancel_us",
            "value": 116.54400000043097,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/arm_us",
            "value": 56.98900000061258,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/advance_us",
            "value": 587.7929999987828,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=100/ready=100/cancel_us",
            "value": 60.81199999971432,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/arm_us",
            "value": 621.4949999994133,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/advance_us",
            "value": 42.83699999905366,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1/cancel_us",
            "value": 1400.0280000000203,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/arm_us",
            "value": 595.4639999999927,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/advance_us",
            "value": 135.6869999999617,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=10/cancel_us",
            "value": 1324.4570000006206,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/arm_us",
            "value": 627.8870000005554,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/advance_us",
            "value": 702.2500000002765,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=100/cancel_us",
            "value": 1359.7900000004302,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/arm_us",
            "value": 687.6590000010765,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/advance_us",
            "value": 6428.162000000157,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=1000/ready=1000/cancel_us",
            "value": 714.073000001008,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/arm_us",
            "value": 11481.117000001177,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/advance_us",
            "value": 114.45699999967474,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1/cancel_us",
            "value": 15189.433999999892,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/arm_us",
            "value": 9507.519000000684,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/advance_us",
            "value": 187.88400000084948,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=10/cancel_us",
            "value": 21466.372000000774,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/arm_us",
            "value": 9531.804000000193,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/advance_us",
            "value": 985.8630000017001,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=100/cancel_us",
            "value": 19773.314000000028,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/arm_us",
            "value": 12087.180000000444,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/advance_us",
            "value": 7720.898999999918,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=individual/armed=10000/ready=1000/cancel_us",
            "value": 16214.292000000569,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/arm_us",
            "value": 59.97199999910663,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/advance_us",
            "value": 17.583000000740867,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=1/cancel_us",
            "value": 28.429999998479616,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/arm_us",
            "value": 59.868999998798245,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/advance_us",
            "value": 70.41899999967427,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=10/cancel_us",
            "value": 26.397999999971944,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/arm_us",
            "value": 66.96300000112387,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/advance_us",
            "value": 666.3800000005722,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=100/ready=100/cancel_us",
            "value": 4.77599999976519,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/arm_us",
            "value": 1814.807999999175,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/advance_us",
            "value": 37.26199999982782,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1/cancel_us",
            "value": 400.3580000007787,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/arm_us",
            "value": 1799.0809999992052,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/advance_us",
            "value": 105.37700000168115,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=10/cancel_us",
            "value": 396.469999999681,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/arm_us",
            "value": 1803.024999999252,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/advance_us",
            "value": 681.7229999996925,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=100/cancel_us",
            "value": 368.15200000091863,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/arm_us",
            "value": 1876.3720000006288,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/advance_us",
            "value": 6762.978999999177,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=1000/ready=1000/cancel_us",
            "value": 8.431000000200584,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/arm_us",
            "value": 332256.36099999974,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/advance_us",
            "value": 147.49500000107219,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1/cancel_us",
            "value": 13108.687999998438,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/arm_us",
            "value": 284472.8759999998,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/advance_us",
            "value": 761.2529999987601,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=10/cancel_us",
            "value": 13043.72499999954,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/arm_us",
            "value": 278053.82700000156,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/advance_us",
            "value": 1567.6410000014585,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=100/cancel_us",
            "value": 12797.91699999987,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/arm_us",
            "value": 291934.8570000002,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/advance_us",
            "value": 10210.048000000825,
            "unit": "us"
          },
          {
            "name": "bench-js/js/clock/mode=advance/scope=shared/armed=10000/ready=1000/cancel_us",
            "value": 10396.906999998464,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1/decoded=1/us_per_fragment",
            "value": 15.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=64/decoded=64/us_per_fragment",
            "value": 26.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=1024/decoded=1024/us_per_fragment",
            "value": 148.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=1024/declared=4294967295/decoded=0/us_per_fragment",
            "value": 5.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1/decoded=1/us_per_fragment",
            "value": 56.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=64/decoded=64/us_per_fragment",
            "value": 65.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=1024/decoded=1024/us_per_fragment",
            "value": 132.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/cmaf/mdat_bytes=65536/declared=4294967295/decoded=0/us_per_fragment",
            "value": 4.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/us",
            "value": 2879.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/us",
            "value": 830.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/us",
            "value": 921.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/us",
            "value": 470.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/us",
            "value": 949.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=publish/size_bytes",
            "value": 740,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/us",
            "value": 333.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=16/phase=read/size_bytes",
            "value": 71680,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/us",
            "value": 3076.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/us",
            "value": 881.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/us",
            "value": 2765.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/us",
            "value": 1719.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/us",
            "value": 2722.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=publish/size_bytes",
            "value": 2960,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/us",
            "value": 1035.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=16/phase=read/size_bytes",
            "value": 286720,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/us",
            "value": 10981.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/us",
            "value": 2253,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=1/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/us",
            "value": 10230.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/us",
            "value": 2661.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=4/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/us",
            "value": 9469.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=publish/size_bytes",
            "value": 11840,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/us",
            "value": 4283.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/compression/publishers=16/readers=16/phase=read/size_bytes",
            "value": 1146880,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle/size_bytes",
            "value": 178211,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/measurement=consumer_bundle_gzip/size_bytes",
            "value": 53948,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1372,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 12953,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 5572,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7894579,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1996,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 4608000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 11942,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 2340002,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 6150,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 32513792,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7767241,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=1/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 32537848,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 928,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 10365,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 1453,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7771851,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=1/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/ns_per_frame",
            "value": 1879,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=0/size_bytes",
            "value": 18432000,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/ns_per_frame",
            "value": 11940,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=256/compressed=1/size_bytes",
            "value": 9360008,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/ns_per_frame",
            "value": 2474,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=0/size_bytes",
            "value": 130055168,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/ns_per_frame",
            "value": 7761941,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/compression/publishers=4/readers=4/frame_bytes=1048576/compressed=1/size_bytes",
            "value": 130151392,
            "unit": "bytes"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_join",
            "value": 7179.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=1/ns_per_delivery",
            "value": 1369,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_join",
            "value": 5245.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=16/ns_per_delivery",
            "value": 524.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_join",
            "value": 2370.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=1/readers=64/ns_per_delivery",
            "value": 416.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_join",
            "value": 3445.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=1/ns_per_delivery",
            "value": 1169.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_join",
            "value": 487.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=16/ns_per_delivery",
            "value": 516.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_join",
            "value": 269.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=16/readers=64/ns_per_delivery",
            "value": 523.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_join",
            "value": 954.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=1/ns_per_delivery",
            "value": 1275.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_join",
            "value": 348.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=16/ns_per_delivery",
            "value": 558.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_join",
            "value": 268.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/datagrams/tracks=64/readers=64/ns_per_delivery",
            "value": 555.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 16305,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 8290,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=1/ns_per_frame",
            "value": 8406,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4888,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4638,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=1/readers=8/ns_per_frame",
            "value": 4770,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 4988,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5501,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=1/ns_per_frame",
            "value": 5545,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5338,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5239,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1/publishers=4/readers=8/ns_per_frame",
            "value": 5490,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 5502,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 5874,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=1/ns_per_frame",
            "value": 6282,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4593,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4671,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=1/readers=8/ns_per_frame",
            "value": 4458,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 4794,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 5319,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=1/ns_per_frame",
            "value": 7223,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5423,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5419,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=64/publishers=4/readers=8/ns_per_frame",
            "value": 5654,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 4901,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 10245,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=1/ns_per_frame",
            "value": 4877,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4677,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 4636,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=1/readers=8/ns_per_frame",
            "value": 5381,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 4704,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 5002,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=1/ns_per_frame",
            "value": 5317,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=0/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 5902,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=1/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6585,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/drift/time_mode=2/retained=1024/publishers=4/readers=8/ns_per_frame",
            "value": 6365,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/seal_us",
            "value": 40.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=1/frames=1024/open_us",
            "value": 36.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/seal_us",
            "value": 37.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=8/frames=1024/open_us",
            "value": 35.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/seal_us",
            "value": 35.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=160/depth=64/frames=1024/open_us",
            "value": 34.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/seal_us",
            "value": 41.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=1/frames=1024/open_us",
            "value": 37.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/seal_us",
            "value": 38.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=8/frames=1024/open_us",
            "value": 36.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/seal_us",
            "value": 39.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=1160/depth=64/frames=1024/open_us",
            "value": 36.65,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/seal_us",
            "value": 51.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=1/frames=1024/open_us",
            "value": 51.97,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/seal_us",
            "value": 61.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=8/frames=1024/open_us",
            "value": 50.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/seal_us",
            "value": 64.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=16384/depth=64/frames=1024/open_us",
            "value": 53.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/seal_us",
            "value": 330.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=1/frames=128/open_us",
            "value": 219.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/seal_us",
            "value": 217.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=8/frames=128/open_us",
            "value": 170.08,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/seal_us",
            "value": 254.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/e2ee/bytes=262144/depth=64/frames=128/open_us",
            "value": 176.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=1/step_us",
            "value": 242.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=250/readers=8/step_us",
            "value": 42.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=1/step_us",
            "value": 110.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=1000/readers=8/step_us",
            "value": 33.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=1/step_us",
            "value": 188.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=4000/readers=8/step_us",
            "value": 45.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=1/step_us",
            "value": 501.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fill-probe/runs=16000/readers=8/step_us",
            "value": 107.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=1/fill_us",
            "value": 1285.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=2/subscribers=8/fill_us",
            "value": 4219.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=1/fill_us",
            "value": 568.16,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=16/subscribers=8/fill_us",
            "value": 2492.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=1/fill_us",
            "value": 678.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/fills/groups=128/subscribers=8/fill_us",
            "value": 3644.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=8/update_us",
            "value": 455,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=32/update_us",
            "value": 471.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=1/routes=128/update_us",
            "value": 1026,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=8/update_us",
            "value": 200.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=32/update_us",
            "value": 340.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=4/routes=128/update_us",
            "value": 996,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=8/update_us",
            "value": 311.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=32/update_us",
            "value": 443.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=covering/heads=16/routes=128/update_us",
            "value": 1140.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=8/update_us",
            "value": 180.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=32/update_us",
            "value": 303.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=1/routes=128/update_us",
            "value": 934,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=8/update_us",
            "value": 99.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=32/update_us",
            "value": 262.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=4/routes=128/update_us",
            "value": 963,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=8/update_us",
            "value": 134.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=32/update_us",
            "value": 390.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/touched=single/heads=16/routes=128/update_us",
            "value": 993.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=1/watch_us",
            "value": 48.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=8/watch_us",
            "value": 100.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=8/sessions=32/watch_us",
            "value": 346.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=1/watch_us",
            "value": 31.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=8/watch_us",
            "value": 102.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=128/sessions=32/watch_us",
            "value": 367.74,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=1/watch_us",
            "value": 38.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=8/watch_us",
            "value": 121.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/forward/watchers=2048/sessions=32/watch_us",
            "value": 471.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/ns_per_frame",
            "value": 4708,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.1/first_frame_us",
            "value": 12.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 1002,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 38.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 989,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 36.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 989,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 37.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 5515,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 11.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 1329,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 16.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 38.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1022,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 38.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 5867,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 12.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 5167,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 11.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 1423,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 21.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 964,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 37.47,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1111,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=lite/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2437.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/ns_per_frame",
            "value": 10525,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=24/frames_per_chunk=1.3/first_frame_us",
            "value": 156.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/ns_per_frame",
            "value": 3071,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=1200/frames_per_chunk=50.0/first_frame_us",
            "value": 129.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 2760,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 110.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 2060,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 80.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/ns_per_frame",
            "value": 8900,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=108/frames_per_chunk=1.0/first_frame_us",
            "value": 64.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/ns_per_frame",
            "value": 2688,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=1200/frames_per_chunk=10.0/first_frame_us",
            "value": 58.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/ns_per_frame",
            "value": 1973,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=16384/frames_per_chunk=50.0/first_frame_us",
            "value": 79.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1991,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=100/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 80.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/ns_per_frame",
            "value": 10303,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1008/frames_per_chunk=1.0/first_frame_us",
            "value": 64.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/ns_per_frame",
            "value": 9504,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=1200/frames_per_chunk=1.2/first_frame_us",
            "value": 65.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/ns_per_frame",
            "value": 2913,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=16384/frames_per_chunk=12.5/first_frame_us",
            "value": 73.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/ns_per_frame",
            "value": 1673,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=1000/chunk_bytes=65536/frames_per_chunk=50.0/first_frame_us",
            "value": 65.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/ns_per_frame",
            "value": 1118,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/frames/protocol=ietf/frame_bytes=16/chunk_bytes=65536/frames_per_chunk=3000.0/first_frame_us",
            "value": 2290.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=in/ns_per_frame",
            "value": 210.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=64/order=reordered/ns_per_frame",
            "value": 85.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=in/ns_per_frame",
            "value": 204.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=512/order=reordered/ns_per_frame",
            "value": 87,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=in/ns_per_frame",
            "value": 239.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=4096/order=reordered/ns_per_frame",
            "value": 103.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=in/ns_per_frame",
            "value": 280.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/jitter/held=8192/order=reordered/ns_per_frame",
            "value": 113.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-codec/keys=1/changed=1/ms_per_update",
            "value": 0.003764,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=1/ms_per_update",
            "value": 0.004079,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=10/changed=10/ms_per_update",
            "value": 0.005687,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=1/ms_per_update",
            "value": 0.019523,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=100/changed=10/ms_per_update",
            "value": 0.019278,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=1/ms_per_update",
            "value": 0.616798,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-codec/keys=1000/changed=10/ms_per_update",
            "value": 0.619808,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/json_parse_us",
            "value": 1.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=catalog/bytes=1026/parse_us",
            "value": 5.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/json_parse_us",
            "value": 0.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-16/bytes=199/parse_us",
            "value": 0.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/json_parse_us",
            "value": 20.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-1024/bytes=12295/parse_us",
            "value": 26.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/json_parse_us",
            "value": 1054.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=unicode-65536/bytes=786439/parse_us",
            "value": 1700.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/json_parse_us",
            "value": 1.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-10/bytes=1413/parse_us",
            "value": 6.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/json_parse_us",
            "value": 12.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-100/bytes=14362/parse_us",
            "value": 65.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/json_parse_us",
            "value": 272.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-parse/frame=stats-1000/bytes=146993/parse_us",
            "value": 819.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=false/ns_per_record",
            "value": 4536,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=16/compress=true/ns_per_record",
            "value": 12795.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=false/ns_per_record",
            "value": 6143.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=64/payload_bytes=1024/compress=true/ns_per_record",
            "value": 9370.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=false/ns_per_record",
            "value": 1128.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=16/compress=true/ns_per_record",
            "value": 5579.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=false/ns_per_record",
            "value": 2527.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/json-stream/records=1024/payload_bytes=1024/compress=true/ns_per_record",
            "value": 6938.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=ascending/ns_per_arrival",
            "value": 2435,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=descending/ns_per_arrival",
            "value": 3521,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=shuffled/ns_per_arrival",
            "value": 2534,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=2048/order=rolling/ns_per_arrival",
            "value": 2292,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=ascending/ns_per_arrival",
            "value": 1125,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=descending/ns_per_arrival",
            "value": 2476,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=shuffled/ns_per_arrival",
            "value": 2616,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=8192/order=rolling/ns_per_arrival",
            "value": 1524,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=ascending/ns_per_arrival",
            "value": 1108,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=descending/ns_per_arrival",
            "value": 2716,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=shuffled/ns_per_arrival",
            "value": 3115,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/ledger/arrivals=32768/order=rolling/ns_per_arrival",
            "value": 1921,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/encode_ns",
            "value": 62311,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad06/bytes=369/decode_ns",
            "value": 9185,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/encode_ns",
            "value": 62380,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Video/version=ff0dad07/bytes=304/decode_ns",
            "value": 9006,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/encode_ns",
            "value": 52106,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad06/bytes=297/decode_ns",
            "value": 7346,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/encode_ns",
            "value": 52227,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Audio/version=ff0dad07/bytes=248/decode_ns",
            "value": 7368,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/encode_ns",
            "value": 5397,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad06/bytes=5/decode_ns",
            "value": 1987,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/encode_ns",
            "value": 4971,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Group/version=ff0dad07/bytes=5/decode_ns",
            "value": 1977,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/encode_ns",
            "value": 12181,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad06/bytes=26/decode_ns",
            "value": 5719,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/encode_ns",
            "value": 15669,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Subscribe/version=ff0dad07/bytes=31/decode_ns",
            "value": 8473,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/encode_ns",
            "value": 2207,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad06/bytes=11/decode_ns",
            "value": 1656,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/encode_ns",
            "value": 2429,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Datagram/version=ff0dad07/bytes=9/decode_ns",
            "value": 1936,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/encode_ns",
            "value": 8754,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad06/bytes=15/decode_ns",
            "value": 4945,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/encode_ns",
            "value": 8869,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/lite-varint/sample=Setup/version=ff0dad07/bytes=15/decode_ns",
            "value": 4838,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=0/held_estimates=1/update_us",
            "value": 5.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=1/held_estimates=1/update_us",
            "value": 7.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=8/held_estimates=1/update_us",
            "value": 17.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=1/readers=64/held_estimates=1/update_us",
            "value": 99.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=0/held_estimates=32/update_us",
            "value": 2.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=1/held_estimates=32/update_us",
            "value": 4.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=8/held_estimates=32/update_us",
            "value": 15.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=32/readers=64/held_estimates=32/update_us",
            "value": 100.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=0/held_estimates=256/update_us",
            "value": 2.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=1/held_estimates=256/update_us",
            "value": 4.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=8/held_estimates=256/update_us",
            "value": 14.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=eager/connections=256/readers=64/held_estimates=256/update_us",
            "value": 102.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=0/held_estimates=0/update_us",
            "value": 1.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=1/held_estimates=1/update_us",
            "value": 3.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=8/held_estimates=1/update_us",
            "value": 18.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=1/readers=64/held_estimates=1/update_us",
            "value": 141.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=0/held_estimates=0/update_us",
            "value": 0.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=1/held_estimates=32/update_us",
            "value": 3.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=8/held_estimates=32/update_us",
            "value": 17.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=32/readers=64/held_estimates=32/update_us",
            "value": 145.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=0/held_estimates=0/update_us",
            "value": 0.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=1/held_estimates=256/update_us",
            "value": 2.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=8/held_estimates=256/update_us",
            "value": 20.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/observed/forwarding=observed/connections=256/readers=64/held_estimates=256/update_us",
            "value": 134.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=collect/members=126/ms_per_op",
            "value": 3.85,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=mask/op=covers/members=126/ms_per_op",
            "value": 2.944,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=collect/members=510/ms_per_op",
            "value": 44.142,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=mask/op=covers/members=510/ms_per_op",
            "value": 37.09,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=collect/members=2046/ms_per_op",
            "value": 527.794,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=mask/op=covers/members=2046/ms_per_op",
            "value": 471.618,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=collect/members=62/ms_per_op",
            "value": 1.137,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=4096/shape=chain/op=covers/members=62/ms_per_op",
            "value": 0.618,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=collect/members=126/ms_per_op",
            "value": 6.945,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=16384/shape=chain/op=covers/members=126/ms_per_op",
            "value": 4.835,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=collect/members=254/ms_per_op",
            "value": 42.217,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/pattern/bytes=65535/shape=chain/op=covers/members=254/ms_per_op",
            "value": 36.938,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=4/ns_per_change",
            "value": 5307.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=16/ns_per_change",
            "value": 6632,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=1/streams=64/ns_per_change",
            "value": 14884.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=4/ns_per_change",
            "value": 642.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=16/ns_per_change",
            "value": 2122.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=16/streams=64/ns_per_change",
            "value": 8732.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=4/ns_per_change",
            "value": 636.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=16/ns_per_change",
            "value": 2087.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/priority/subscriptions=128/streams=64/ns_per_change",
            "value": 8407.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1/us_per_read",
            "value": 8.703,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=32/us_per_read",
            "value": 0.678,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=1024/us_per_read",
            "value": 0.297,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-datagrams/backlog=16384/us_per_read",
            "value": 0.273,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1025/kind=stream/frames=1/us_per_record",
            "value": 9.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=16/us_per_record",
            "value": 29.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=stream/frames=256/us_per_record",
            "value": 224.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=empty/frames=256/us_per_record",
            "value": 178,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=1024/kind=max_data/frames=204/us_per_record",
            "value": 87.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16381/kind=stream/frames=1/us_per_record",
            "value": 8.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16384/kind=stream/frames=16/us_per_record",
            "value": 16.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16128/kind=stream/frames=256/us_per_record",
            "value": 223.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=empty/frames=4095/us_per_record",
            "value": 3550.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/qmux-record/record_bytes=16380/kind=max_data/frames=3276/us_per_record",
            "value": 1060.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1200/chunks=14/ns_per_byte",
            "value": 0.851,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=16384/chunks=1/ns_per_byte",
            "value": 0.071,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=16384/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.066,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1200/chunks=219/ns_per_byte",
            "value": 0.448,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=16384/chunks=16/ns_per_byte",
            "value": 0.189,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=262144/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.004,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1200/chunks=874/ns_per_byte",
            "value": 0.468,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=16384/chunks=64/ns_per_byte",
            "value": 0.217,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/reader/frame_bytes=1048576/chunk_bytes=1048576/chunks=1/ns_per_byte",
            "value": 0.001,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=1/refresh_us",
            "value": 815.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=8/refresh_us",
            "value": 1643.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=1/joined=32/refresh_us",
            "value": 2326.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=1/refresh_us",
            "value": 370.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=8/refresh_us",
            "value": 559.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=8/joined=32/refresh_us",
            "value": 1528.18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=1/refresh_us",
            "value": 298.04,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=8/refresh_us",
            "value": 499.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1/tracks=32/joined=32/refresh_us",
            "value": 1622.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=1/refresh_us",
            "value": 362.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=8/refresh_us",
            "value": 1364.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=1/joined=32/refresh_us",
            "value": 7071.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=1/refresh_us",
            "value": 343.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=8/refresh_us",
            "value": 1083.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=8/joined=32/refresh_us",
            "value": 5259.26,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=1/refresh_us",
            "value": 391.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=8/refresh_us",
            "value": 1231.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=64/tracks=32/joined=32/refresh_us",
            "value": 4957.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=1/refresh_us",
            "value": 1815.66,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=8/refresh_us",
            "value": 16463.05,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=1/joined=32/refresh_us",
            "value": 65946.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=1/refresh_us",
            "value": 1980.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=8/refresh_us",
            "value": 17221.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=8/joined=32/refresh_us",
            "value": 67325.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=1/refresh_us",
            "value": 1890.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=8/refresh_us",
            "value": 16493.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/refresh/retained=1024/tracks=32/joined=32/refresh_us",
            "value": 69097.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 101.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 4.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 10,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 65.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 19.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 105.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=1/max_us",
            "value": 103,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=1/max_us",
            "value": 25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 84.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=reverse/subscribers=8/max_us",
            "value": 110,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 21.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=reverse/subscribers=8/max_us",
            "value": 60,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 108.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=1/max_us",
            "value": 107,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=1/max_us",
            "value": 41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 77.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=join/order=mixed/subscribers=8/max_us",
            "value": 109,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 20.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=64/kind=append/order=mixed/subscribers=8/max_us",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 456.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 455,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 4.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 553.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 599,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 517.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=1/max_us",
            "value": 516,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 5.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=1/max_us",
            "value": 30,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 901.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=reverse/subscribers=8/max_us",
            "value": 2815,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 24.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=reverse/subscribers=8/max_us",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 650.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=1/max_us",
            "value": 649,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 6.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=1/max_us",
            "value": 13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 852.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=join/order=mixed/subscribers=8/max_us",
            "value": 1637,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 34.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=512/kind=append/order=mixed/subscribers=8/max_us",
            "value": 862,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/us_per_op",
            "value": 2990.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=1/max_us",
            "value": 2988,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/us_per_op",
            "value": 4.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=1/max_us",
            "value": 10,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/us_per_op",
            "value": 2352.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=monotonic/subscribers=8/max_us",
            "value": 4380,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/us_per_op",
            "value": 17.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=monotonic/subscribers=8/max_us",
            "value": 55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/us_per_op",
            "value": 2738.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=1/max_us",
            "value": 2737,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/us_per_op",
            "value": 6.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=1/max_us",
            "value": 11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/us_per_op",
            "value": 3773.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=reverse/subscribers=8/max_us",
            "value": 6441,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/us_per_op",
            "value": 27.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=reverse/subscribers=8/max_us",
            "value": 61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/us_per_op",
            "value": 3724.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=1/max_us",
            "value": 3724,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/us_per_op",
            "value": 7.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=1/max_us",
            "value": 31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/us_per_op",
            "value": 3810.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=join/order=mixed/subscribers=8/max_us",
            "value": 6506,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/us_per_op",
            "value": 29.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/replay/groups=2048/kind=append/order=mixed/subscribers=8/max_us",
            "value": 67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=1/update_us",
            "value": 66.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=8/update_us",
            "value": 170.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=8/followers=32/update_us",
            "value": 623.49,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=1/update_us",
            "value": 38.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=8/update_us",
            "value": 166.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=32/followers=32/update_us",
            "value": 657.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=1/update_us",
            "value": 65.06,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=8/update_us",
            "value": 199.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=watched/routes=128/followers=32/update_us",
            "value": 657.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=1/update_us",
            "value": 7.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=8/update_us",
            "value": 7.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=8/followers=32/update_us",
            "value": 8.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=1/update_us",
            "value": 15.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=8/update_us",
            "value": 14.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=32/followers=32/update_us",
            "value": 14.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=1/update_us",
            "value": 29.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=8/update_us",
            "value": 30.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/touched=unrelated/routes=128/followers=32/update_us",
            "value": 29.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=1/cancel_us",
            "value": 15.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=8/cancel_us",
            "value": 54.37,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=8/waiters=32/cancel_us",
            "value": 137.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=1/cancel_us",
            "value": 7.13,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=8/cancel_us",
            "value": 34.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=128/waiters=32/cancel_us",
            "value": 87.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=1/cancel_us",
            "value": 6.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=8/cancel_us",
            "value": 27.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/unrelated=2048/waiters=32/cancel_us",
            "value": 95.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=1/settle_us",
            "value": 53.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=16/settle_us",
            "value": 76.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=128/landed=128/settle_us",
            "value": 477.15,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=1/settle_us",
            "value": 30.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=16/settle_us",
            "value": 90.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=1024/landed=128/settle_us",
            "value": 398.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=1/settle_us",
            "value": 80.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=16/settle_us",
            "value": 112.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/pending=8192/landed=128/settle_us",
            "value": 567.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=0/cancel_us",
            "value": 3.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=0/extra_routes=128/cancel_us",
            "value": 4.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=0/cancel_us",
            "value": 2.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=1/extra_routes=128/cancel_us",
            "value": 4.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=0/cancel_us",
            "value": 5.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=16/extra_routes=128/cancel_us",
            "value": 7.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=0/cancel_us",
            "value": 20.28,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/failovers=128/extra_routes=128/cancel_us",
            "value": 34.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/active_ms",
            "value": 3.42,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=1/settled_ms",
            "value": 5.3,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/active_ms",
            "value": 9.46,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=1024/waiters=4/settled_ms",
            "value": 16.57,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/active_ms",
            "value": 14.69,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=1/settled_ms",
            "value": 21.53,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/active_ms",
            "value": 41.2,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=4096/waiters=4/settled_ms",
            "value": 77.44,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/active_ms",
            "value": 68.08,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=1/settled_ms",
            "value": 97.04,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/active_ms",
            "value": 189.99,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-forward/paths=16384/waiters=4/settled_ms",
            "value": 301.33,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/active_ms",
            "value": 3.91,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=1/settled_ms",
            "value": 5.76,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/active_ms",
            "value": 9.38,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=1024/waiters=4/settled_ms",
            "value": 17.4,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/active_ms",
            "value": 14.93,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=1/settled_ms",
            "value": 22.63,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/active_ms",
            "value": 49.79,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=4096/waiters=4/settled_ms",
            "value": 80.17,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/active_ms",
            "value": 82.64,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=1/settled_ms",
            "value": 111.87,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/active_ms",
            "value": 198.39,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=cancel-reverse/paths=16384/waiters=4/settled_ms",
            "value": 321.31,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/active_ms",
            "value": 4.22,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=1/settled_ms",
            "value": 4.22,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/active_ms",
            "value": 4.72,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=1024/waiters=4/settled_ms",
            "value": 4.72,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/active_ms",
            "value": 17.42,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=1/settled_ms",
            "value": 17.43,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/active_ms",
            "value": 21.46,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=4096/waiters=4/settled_ms",
            "value": 21.46,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/active_ms",
            "value": 86.03,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=1/settled_ms",
            "value": 86.04,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/active_ms",
            "value": 87.14,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/operation=drain-local/paths=16384/waiters=4/settled_ms",
            "value": 87.14,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/active_us",
            "value": 13.94,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1/settled_us",
            "value": 24.93,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/active_us",
            "value": 143.75,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=64/settled_us",
            "value": 265.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/active_us",
            "value": 2170.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=1/cancelled=1024/settled_us",
            "value": 3990.48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/active_us",
            "value": 10.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1/settled_us",
            "value": 19.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/active_us",
            "value": 111.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=64/settled_us",
            "value": 234.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/active_us",
            "value": 1957.71,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=16/cancelled=1024/settled_us",
            "value": 3525.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/active_us",
            "value": 17.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1/settled_us",
            "value": 29.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/active_us",
            "value": 137.17,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=64/settled_us",
            "value": 236.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/active_us",
            "value": 2053.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=false/routes=128/cancelled=1024/settled_us",
            "value": 3874.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/active_us",
            "value": 3.52,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1/settled_us",
            "value": 7.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/active_us",
            "value": 97.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=64/settled_us",
            "value": 193.27,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/active_us",
            "value": 1593.03,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=1/cancelled=1024/settled_us",
            "value": 3163.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/active_us",
            "value": 4.58,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1/settled_us",
            "value": 11.43,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/active_us",
            "value": 106.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=64/settled_us",
            "value": 227.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/active_us",
            "value": 1539.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=16/cancelled=1024/settled_us",
            "value": 3303.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/active_us",
            "value": 8.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1/settled_us",
            "value": 21.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/active_us",
            "value": 119.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=64/settled_us",
            "value": 235.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/active_us",
            "value": 2393.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/survivor=true/routes=128/cancelled=1024/settled_us",
            "value": 4338.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=1/update_us",
            "value": 562.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=1/subscribers=8/update_us",
            "value": 1170.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=1/update_us",
            "value": 1506.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=32/subscribers=8/update_us",
            "value": 9333.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=1/update_us",
            "value": 4121.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=18/namespaces=128/subscribers=8/update_us",
            "value": 30368.33,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=1/update_us",
            "value": 100.59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=1/subscribers=8/update_us",
            "value": 559.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=1/update_us",
            "value": 1112.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=32/subscribers=8/update_us",
            "value": 8393.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=1/update_us",
            "value": 3948.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/requests/namespace_update=namespace_update/draft=21/namespaces=128/subscribers=8/update_us",
            "value": 32329.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/direct_us",
            "value": 7.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/front_us",
            "value": 10.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=0/fork_us",
            "value": 10.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/direct_us",
            "value": 3.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/front_us",
            "value": 6.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=0/fork_us",
            "value": 5.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/direct_us",
            "value": 2.91,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/front_us",
            "value": 5.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=0/fork_us",
            "value": 6.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/direct_us",
            "value": 5.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/front_us",
            "value": 9.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=1/fork_us",
            "value": 10.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/direct_us",
            "value": 3.42,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/front_us",
            "value": 6.46,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=1/fork_us",
            "value": 6.88,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/direct_us",
            "value": 2.96,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/front_us",
            "value": 5.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=1/fork_us",
            "value": 6.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/direct_us",
            "value": 6.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/front_us",
            "value": 11.62,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/swaps=16/fork_us",
            "value": 11.68,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/direct_us",
            "value": 3.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/front_us",
            "value": 6.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/swaps=16/fork_us",
            "value": 6.83,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/direct_us",
            "value": 2.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/front_us",
            "value": 6.82,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/swaps=16/fork_us",
            "value": 5.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=1/flap_us",
            "value": 72.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=16/flap_us",
            "value": 29.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/flaps=64/flap_us",
            "value": 21.56,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=1/flap_us",
            "value": 28.85,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=16/flap_us",
            "value": 10.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/flaps=64/flap_us",
            "value": 8.31,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=1/flap_us",
            "value": 21.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=16/flap_us",
            "value": 6.95,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/flaps=64/flap_us",
            "value": 5.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=0/readable_us",
            "value": 5.77,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=0/readable_us",
            "value": 4.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=0/readable_us",
            "value": 2.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1/readable_us",
            "value": 4.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1/readable_us",
            "value": 2.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1/readable_us",
            "value": 2.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=64/readable_us",
            "value": 8.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=64/readable_us",
            "value": 3.45,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=64/readable_us",
            "value": 2.79,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=1/replayed_frames=1024/readable_us",
            "value": 23.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=4/replayed_frames=1024/readable_us",
            "value": 11.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/resume/readers=16/replayed_frames=1024/readable_us",
            "value": 7.39,
            "unit": "us"
          },
          {
            "name": "bench-js/js/signals/op=new-error/ns_per_op",
            "value": 310,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-close/ns_per_op",
            "value": 2105,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/signals/op=create-get-close/ns_per_op",
            "value": 2383,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/slow-group/groups=1/warnings=1/bytes=51/catchup_ms",
            "value": 1.994,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=16/warnings=1/bytes=53/catchup_ms",
            "value": 0.818,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=256/warnings=1/bytes=55/catchup_ms",
            "value": 2.119,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/slow-group/groups=1024/warnings=1/bytes=57/catchup_ms",
            "value": 5.451,
            "unit": "ms"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 1517.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 408.63,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 505.09,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 829.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 234.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 148.55,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 291.12,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 133.22,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 76.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 397.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 72.57,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 129.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 183.21,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 58.98,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 59.41,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 220.19,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 33.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 72.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 167.51,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 21.64,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 73.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 155.81,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 28.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 70.29,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 226.86,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 34.53,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=local/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 90.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/open_us",
            "value": 7218.44,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/frame_us",
            "value": 1116.54,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=1/close_us",
            "value": 1520.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/open_us",
            "value": 1869.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/frame_us",
            "value": 633.73,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=8/close_us",
            "value": 423.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/open_us",
            "value": 938.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/frame_us",
            "value": 330.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=1/sessions_per_endpoint=32/close_us",
            "value": 239.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/open_us",
            "value": 2936.36,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/frame_us",
            "value": 349.92,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=1/close_us",
            "value": 472.35,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/open_us",
            "value": 1009.34,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/frame_us",
            "value": 255.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=8/close_us",
            "value": 264.84,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/open_us",
            "value": 876.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/frame_us",
            "value": 297.87,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=8/sessions_per_endpoint=32/close_us",
            "value": 278.76,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/open_us",
            "value": 2742.07,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/frame_us",
            "value": 279.69,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=1/close_us",
            "value": 343.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/open_us",
            "value": 1165.72,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/frame_us",
            "value": 344.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=8/close_us",
            "value": 289.02,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/open_us",
            "value": 956.99,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/frame_us",
            "value": 746.67,
            "unit": "us"
          },
          {
            "name": "bench-js/js/socket/mode=lite07/endpoints=32/sessions_per_endpoint=32/close_us",
            "value": 272.25,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=1/groups=128/drop_us",
            "value": 194.23,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=4/groups=128/drop_us",
            "value": 86.24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=1/subscribers=16/groups=128/drop_us",
            "value": 67.14,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=1/groups=128/drop_us",
            "value": 64.78,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=4/groups=128/drop_us",
            "value": 61.38,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=4/subscribers=16/groups=128/drop_us",
            "value": 53.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=1/groups=128/drop_us",
            "value": 60.61,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=4/groups=128/drop_us",
            "value": 54.11,
            "unit": "us"
          },
          {
            "name": "bench-js/js/subscribe-drop/publishers=16/subscribers=16/groups=128/drop_us",
            "value": 56.32,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/publish_us",
            "value": 23.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/end_us",
            "value": 20.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=0/operation=read/idle_us",
            "value": 106.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/publish_us",
            "value": 13.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/end_us",
            "value": 24.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=0/operation=read/idle_us",
            "value": 225.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/publish_us",
            "value": 13.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/end_us",
            "value": 36.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=0/operation=read/idle_us",
            "value": 867.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/publish_us",
            "value": 9.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/end_us",
            "value": 74.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=0/operation=read/idle_us",
            "value": 3150.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/publish_us",
            "value": 21.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/end_us",
            "value": 27.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=0/operation=read/idle_us",
            "value": 88.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/publish_us",
            "value": 20.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/end_us",
            "value": 26.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=0/operation=read/idle_us",
            "value": 259.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/publish_us",
            "value": 19.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/end_us",
            "value": 41.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=0/operation=read/idle_us",
            "value": 955.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/publish_us",
            "value": 19.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/end_us",
            "value": 94.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=0/operation=read/idle_us",
            "value": 5241.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/publish_us",
            "value": 93.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/end_us",
            "value": 43.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=0/operation=read/idle_us",
            "value": 133.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/publish_us",
            "value": 88.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/end_us",
            "value": 55.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=0/operation=read/idle_us",
            "value": 535.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/publish_us",
            "value": 67.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/end_us",
            "value": 77.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=0/operation=read/idle_us",
            "value": 2636.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/publish_us",
            "value": 57.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/end_us",
            "value": 208.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=0/operation=read/idle_us",
            "value": 14158.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/publish_us",
            "value": 213.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/end_us",
            "value": 18,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=read/idle_us",
            "value": 217.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/publish_us",
            "value": 208.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/end_us",
            "value": 21.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=read/idle_us",
            "value": 335.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/publish_us",
            "value": 215.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/end_us",
            "value": 35.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=read/idle_us",
            "value": 877.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/publish_us",
            "value": 190,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/end_us",
            "value": 71.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=read/idle_us",
            "value": 3464.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/publish_us",
            "value": 887.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/end_us",
            "value": 26.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=read/idle_us",
            "value": 321.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/publish_us",
            "value": 869.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/end_us",
            "value": 32.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=read/idle_us",
            "value": 530.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/publish_us",
            "value": 836.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/end_us",
            "value": 48,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=read/idle_us",
            "value": 1410.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/publish_us",
            "value": 759,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/end_us",
            "value": 107.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=read/idle_us",
            "value": 6219.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/publish_us",
            "value": 3382.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/end_us",
            "value": 50.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=read/idle_us",
            "value": 721.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/publish_us",
            "value": 3309.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/end_us",
            "value": 59,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=read/idle_us",
            "value": 1222.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/publish_us",
            "value": 3117.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/end_us",
            "value": 97.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=read/idle_us",
            "value": 3667.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/publish_us",
            "value": 2966.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/end_us",
            "value": 234.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=read/idle_us",
            "value": 16924.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/publish_us",
            "value": 89.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/end_us",
            "value": 18.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=1/held=16/operation=open/idle_us",
            "value": 213.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/publish_us",
            "value": 119.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/end_us",
            "value": 22.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=1/held=16/operation=open/idle_us",
            "value": 335.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/publish_us",
            "value": 124.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/end_us",
            "value": 35.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=1/held=16/operation=open/idle_us",
            "value": 907.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/publish_us",
            "value": 104.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/end_us",
            "value": 72.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=1/held=16/operation=open/idle_us",
            "value": 3485.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/publish_us",
            "value": 504.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/end_us",
            "value": 24,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=4/held=16/operation=open/idle_us",
            "value": 342.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/publish_us",
            "value": 513.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/end_us",
            "value": 34.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=4/held=16/operation=open/idle_us",
            "value": 521.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/publish_us",
            "value": 477.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/end_us",
            "value": 59.7,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=4/held=16/operation=open/idle_us",
            "value": 1457.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/publish_us",
            "value": 465.5,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/end_us",
            "value": 135,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=4/held=16/operation=open/idle_us",
            "value": 6550.8,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/publish_us",
            "value": 2037.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/end_us",
            "value": 54.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=25/subscribers=16/held=16/operation=open/idle_us",
            "value": 766.3,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/publish_us",
            "value": 2029,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/end_us",
            "value": 66.2,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=100/subscribers=16/held=16/operation=open/idle_us",
            "value": 1342.6,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/publish_us",
            "value": 1981.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/end_us",
            "value": 100.9,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=400/subscribers=16/held=16/operation=open/idle_us",
            "value": 3914.1,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/publish_us",
            "value": 2009.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/end_us",
            "value": 352.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/track/retained=1500/subscribers=16/held=16/operation=open/idle_us",
            "value": 17822.4,
            "unit": "us"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=encode/ns_per_op",
            "value": 50.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=1-byte/op=decode-varint/ns_per_op",
            "value": 8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=encode/ns_per_op",
            "value": 49.6,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode/ns_per_op",
            "value": 8.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=2-byte/op=decode-varint/ns_per_op",
            "value": 8.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=encode/ns_per_op",
            "value": 53.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode/ns_per_op",
            "value": 7.9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=4-byte/op=decode-varint/ns_per_op",
            "value": 8.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=encode/ns_per_op",
            "value": 51.3,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode/ns_per_op",
            "value": 17.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=quic/value=8-byte/op=decode-varint/ns_per_op",
            "value": 11.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=encode/ns_per_op",
            "value": 51.5,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode/ns_per_op",
            "value": 5.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=1-byte/op=decode-varint/ns_per_op",
            "value": 11.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=encode/ns_per_op",
            "value": 51.8,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode/ns_per_op",
            "value": 9,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=2-byte/op=decode-varint/ns_per_op",
            "value": 13.1,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=encode/ns_per_op",
            "value": 56.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode/ns_per_op",
            "value": 9.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=4-byte/op=decode-varint/ns_per_op",
            "value": 13.4,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=encode/ns_per_op",
            "value": 62.2,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode/ns_per_op",
            "value": 21.7,
            "unit": "ns"
          },
          {
            "name": "bench-js/js/varint/format=leading-ones/value=8-byte/op=decode-varint/ns_per_op",
            "value": 16,
            "unit": "ns"
          }
        ]
      }
    ]
  }
}