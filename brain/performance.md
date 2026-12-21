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

## 17 Dec 19:46 UTC daily check
- Day 1 mOYTwTCtKaM (+48 h 45 min): 896 views, 24 likes (2.7 %), 1 comment (ours). No custom thumbnail.
- Day 2 h3127B4Ri-M (re-queued, live since ~19:15 UTC, +31 min): 91 views, 13 likes (14 %), 1 comment. Public, HD, 1:44.
- YouTube Analytics API: still 0 rows for 15-17 Dec, even for Day 1 at +48 h. New channel: expect up to 72 h lag.
  Retention per second (the most useful number) is not available yet; re-check in the 18 Dec 22:15 UTC analysis.
- TikTok / Instagram Day 2: asked the owner for insight screenshots.
- 17 Dec ~19:46 UTC: first real viewer comment on Day 2 (Vesna), @tjms721: "Definitely a miracle... it wasn't her time. The Lord saves!!!"
  Owner replies by hand. Signal: the "miracle / wasn't her time" angle makes people comment; end-card question can lean on it.

## Day 2 (Vesna) at +1 h, owner screenshots 17 Dec 20:00 UTC
- TikTok: 0 counted views (counter lags), ~3 plays, total play 16 s, average watch 5.5 s (5 %), full 0 %,
  "most viewers stopped at 0:02". Tiny sample.
- Instagram Reel: retention 100 % -> ~50 % by ~5 s -> ~20 % by ~10 s -> ~12 % flat until 1:43 (those who pass ~15 s stay
  to the end). Sources: Reels tab 82.5 %, Explore 13.8 %, Profile 3.7 %.
- Mapped to the script: 0-1.1 "She fell ten kilometres" (pale sky, tumbling plane parts, NO person, no card on frame 0),
  then 0.7 s silence, "No parachute", 0.6 s silence, "And she lived" (first face at ~5 s), 0.9 s silence,
  "wasn't even supposed to be on that plane", 1.1 s silence, airline mix-up at 9-12 s (gaps = word end to next start).
  -> the drop happens exactly in the slow, gap-filled hook. Once the story question is set (mix-up, ~12 s), people stay.

## 17 Dec 22:12 UTC: Day 2 three-hour check
- Day 2 h3127B4Ri-M (+2 h 57 min since the 19:15 re-queue): 477 views, 35 likes (7.3 %), 5 comments.
- Day 1 at the same age (+2 h 45 min): 295 views, 11 likes (3.7 %). Day 2 = +62 % views, 2x like rate, 5x comments.
- Day 1 now (+51 h): 911 views, 26 likes (2.9 %). Retention rows still empty for both (Analytics lag > 48 h).
- Comment run 22:01: no new top-level comments to answer. A religion argument started under @tjms721's comment
  ("The Lord isn't real", "So your god was happy for the other 27 to die?"); owner replied once by hand. Auto-replies stay
  out of religion debates (rule 3: politics/religion arguments skipped).
- 18 Dec 00:01 auto-reply (Day 2): "would you go back to the same job?" -> "She actually did go back to the airline, but at a desk job instead of flying" (fact: ep02-vesna-facts.md)
- 18 Dec 00:47 reply in the religion thread (Day 2), owner asked to answer it: "Everyone sees it their own way and that's okay, what matters is she made it and never gave up"
- 18 Dec 00:46 stats: Day 2 870 views / 49 likes / 8 comments (+5.5 h); Day 1 911 / 26 / 1.
- 18 Dec 18:13 comment run: nothing new. Note: our 00:47 reply in the religion thread does not show in the API (5 replies listed, ours missing), likely held by YouTube; not reposted.

## 18 Dec 19:44 UTC daily run
- Day 3 v6 (Buffer, 18 Dec 19:00 UTC) is NOT on YouTube at +44 min (search + uploads playlist: only Day 1 and Day 2).
  Buffer has no read action in Zapier, so the cause is unknown. Asked the owner.
- Day 2 h3127B4Ri-M (+24.5 h): 1128 views, 49 likes (4.3 %), 9 comments. 870 of them came in the first 5.5 h.
- Day 1 mOYTwTCtKaM (+72.5 h): 966 views, 27 likes (2.8 %), 1 comment. +55 views in the last day.
- YouTube Analytics rows (views/retention) still empty for 15-18 Dec (lag). Retention mapping waits for the next run.
- Custom thumbnail retry (Day 1) was blocked by the permission check this run; the owner sets thumbnails by hand.
- 18 Dec 20:02 comment run: nothing new (same 3 threads; the 00:47 religion-thread reply is still not visible, not reposted).
- 18 Dec 21:4x UTC Day 3 (DG5k1r5Rjxs) comment "I think god loves her rip" -> replied "Three disasters and she still lived to 83, what a life" (owner asked; religion-neutral)
- 18 Dec 22:10 comment run: nothing new (Day 3 comment already answered 21:35; Day 2 religion-thread reply from 00:47 still not visible, not reposted).

## 18 Dec 22:20 UTC: Days 1-3 analysis (scheduled task)
- Stats: Day 1 mOYTwTCtKaM 966 views / 27 likes / 1 comment (+75 h, flat). Day 2 h3127B4Ri-M 1128 / 49 / 9 (+27 h, flat
  since +24.5 h). Day 3 DG5k1r5Rjxs 424 / 16 / 2 at +2 h 12 min (Day 2 had 477 at +3 h: Day 3 is on the same track).
- Analytics (only Day 1 has rows yet; Day 2/3 still lagging): Day 1 = 875 counted views, average view 89 s of 94 s
  = 95.7 % (lots of loop replays), 0 subscribers.
- Day 1 retention curve (audienceWatchRatio / relative to similar Shorts):
  - 0-5 % (0-5 s, hook "One man. Two atomic bombs...") 1.58 -> 1.51: replays push it over 1. Relative 0.67 -> 0.55.
  - 5-20 % (5-19 s, "August 1945. Tsutomu Yamaguchi, 29. He designs ships in Nagasaki. His company sends him...")
    1.51 -> 1.00, relative 0.54 (worst part): the date/name/job setup loses people vs other Shorts.
  - 20-92 % (19-86 s) flat 1.00 -> 0.87, relative rises to 0.93 at 65 %: once the story moves, people stay.
  - 92-100 % (86-94 s, "Or the unluckiest? Tell me below. Because this is...") 0.87 -> 0.47: normal end + loop.
- No IG/TikTok numbers yet (no API): asked the owner for insight screenshots.
- 19 Dec 04:01 comment run: nothing new. "Both lol😂" (Day 3) left unanswered: the owner declined the reply twice (00:01, 02:01), not retried. Religion-thread reply from 00:47 still not visible, not reposted.
- 19 Dec 06:01 comment run: nothing new ("Both lol" still left: owner declined).
- 19 Dec 08:01 comment run: nothing new ("Both lol" still left: owner declined).
- 19 Dec 10:01 comment run: nothing new ("Both lol" still left: owner declined).
- 19 Dec 12:01 comment run: nothing new ("Both lol" still left: owner declined).
- 19 Dec 14:01 comment run: nothing new ("Both lol" still left: owner declined).
- 19 Dec 16:01 comment run: nothing new ("Both lol" still left: owner declined; religion round already answered 00:47, still held).
- 19 Dec 18:01 comment run: nothing new ("Both lol" still left: owner declined; religion round already answered 00:47, still held).

## 19 Dec 19:44 UTC daily run
- Day 4 (Anna, Buffer 19:31 UTC) NOT on YouTube yet at +13 min (search forMine + uploads playlist). Day 3 also showed up
  late (20:07 for a 19:00 slot), so not alarming yet; re-check scheduled 19:57 UTC.
- Day 3 DG5k1r5Rjxs (+23.6 h): 1185 views, 25 likes (2.1 %), 3 comments.
- Day 2 h3127B4Ri-M (+48.5 h): 1301 views, 58 likes (4.5 %), 9 comments.
- Day 1 mOYTwTCtKaM (+96.7 h): 970 views, 28 likes (2.9 %), 1 comment. Flat.
- Analytics: still only Day 1 rows (875 counted views, avg 89 s = 95.7 %, 0 subs, 0 shares). Day 2/3 retention empty (lag).
- 19 Dec 20:01 comment run: nothing new ("Both lol" still left: owner declined; religion round already answered 00:47, still held).
- 19 Dec 22:01 comment run: nothing new (Day 4 no comments yet; "Both lol" still left: owner declined).
- 20 Dec 00:01 UTC comment run: nothing new (5 threads, all handled earlier; 'Both lol' still skipped as owner declined)
- 20 Dec 02:01 UTC comment run: nothing new
- 20 Dec 04:01 UTC comment run: nothing new
- 20 Dec 06:01 UTC comment run: nothing new
- 20 Dec 08:01 UTC comment run: nothing new
- 20 Dec 10:01 UTC comment run: nothing new
- 21 Dec 20:20 UTC catch-up (session was idle 20 Dec 12:00 - 21 Dec 20:15, 17 comment runs + 2 analytics runs queued): comments nothing new.
  Stats: Day 1 970 v / 28 likes, Day 2 1301 / 58 / 9 comments, Day 3 1243 / 25 / 3, Day 4 uli5Lht1qg0 12 views (!) after ~47 h. No post 20 + 21 Dec (Day 5 waiting).
