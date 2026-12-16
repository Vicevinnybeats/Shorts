# Performance

| Episode | Platform | Published | Views 48 h | Avg view % | Likes | Comments | Notes |
|---|---|---|---|---|---|---|---|

## 2026-11-15: GL mode is the bottleneck for 2.5D
- Benchmark (tickle, 60 frames, scale 1, pinned to 2 CPUs like the runner): --gl=swangle 0.72-0.80 s/frame;
  --gl=swiftshader 0.10-0.14 s/frame; --gl=angle 0.11-0.14 s/frame. Same picture (PSNR 40-44 dB = JPEG noise).
- swangle forced WebGL-style GPU emulation for flat SVG pages; 2.5D episodes now render with swiftshader (default in
  render-final, render-stills, bench-render); 3D episodes set "gl": "swangle" in episode.json (ant-kitchen).
- Chunk default 6 -> 3: per-job setup (~1 min + whole-minute rounding) dominates once frames are fast.
  Expected per video: ~25-35 runner minutes (was ~110-120), ~12-15 min waiting (was ~30).

## Day 1 - He Survived BOTH Atomic Bombs (posted 16 Dec 19:01 UTC)
- YouTube mOYTwTCtKaM: 28 views / 2 likes at +19 min; 55 views / 3 likes / 0 comments at +51 min.
- 16 Dec ~21:45 UTC (+2 h 45 min): 295 views, 11 likes (3.7 % of views), 1 comment (ours), public Short, HD, 1:34.
  YouTube Analytics API (youtubeanalytics.googleapis.com/v2/reports via Zapier youtube_make_api_get_request) IS reachable,
  but returns no rows yet (lag 24-48 h). Retention query that will work then:
  ids=channel==MINE, metrics=audienceWatchRatio,relativeRetentionPerformance, dimensions=elapsedVideoTimeRatio, filters=video==ID.
- TikTok Day 1 (owner screenshot, ~4 h after posting): headline counter 0 views, but the real-time graph shows ~10 plays
  (total play time 2:01, average watch time 12.2 s of 94 s = 13 %, watched full 0 %, 0 likes/follows). The view counter lags.
  12 s = the end of the flat setup line "August 1945. Tsutomu Yamaguchi, 29. He designs ships in Nagasaki." -> viewers
  leave right at the setup, exactly the weak spot from the story-loop check.
