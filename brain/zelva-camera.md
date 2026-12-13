# Zelva camera + blur, measured 2026-12-13 (optical flow over 3 private study shorts; text notes only)
Method: scratchpad/zan/cam.py (Farneback flow -> per-frame affine: zoom, pan, roll), stats.py per shot, blur.py
(Laplacian sharpness centre vs edges, grain). Same numbers on our Day 3 for comparison.

| per shot (median) | Zelva divers / cheer / killers | ours Day 3 |
|---|---|---|
| push (log zoom over shot) | 0.08 / 0.07 / 0.20 (some 0.7-1.9) | 0.02 |
| pan (px at 270 wide) | 22 / 12 / 57 (5-20 % of frame) | 2 |
| roll (deg) | 1.0 / 0.2 / 0.8 (up to 6) | 0.3 |
| handheld jitter (px/frame) | 0.3 / 0.36 / 1.3 | 0.03 |
| edge sharpness / centre | 0.34 / 0.30 / 0.43 | 0.54 |
| frames with soft edges | 69 / 74 / 63 % | 45 % |
| grain | 0.33 | 0.93 |

Most common move: PUSH-IN combined with a diagonal pan+tilt and a slow roll, easing fast-then-slow. ~1 in 5 shots
pulls out. Static ("drift") shots exist but are a minority and still wobble.
Rules now in code (src/zcam.js zelvaMove, post.js uEdge):
- every shot: push 10-26 % (or pull 8-18 %), pan up to +-10 % frame, tilt +-8 %, roll 0.6-2.8 deg, ease 1-(1-u)^2.2;
- handheld wobble ~0.0045 rad slow + 0.0009 rad fast on top;
- soft edge blur outside a centre oval, grain 0.03 (was 0.075).
Override per shot with zm: { push, pan, tilt, roll, hand } or zm: 'still'.
