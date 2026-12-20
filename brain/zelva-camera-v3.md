# Zelva camera v3: HOW it moves (20 Dec 2026, owner: "analyze zelva studio again, camera movements only")
Private study material: text notes only, no frames or videos committed. 5 study shorts (divers, orphans, flowers, cheer, killers).
Method: old per-frame flow data (zan/*.json) re-measured with scratchpad/zan3/motion.py + 12 fps frame strips around
transitions, looked at by eye.

## Correction of v1/v2
- The old flow numbers measured pan from the TOP-LEFT corner, so every zoom also showed up as a diagonal pan
  ("push + pan right + tilt down"). Re-measured from the frame centre: Zelva barely pans.
  Pan is ~0.5-3 % of the frame per second (median ~1 %). Tilt is small too and mostly goes up with a push-in (towards the eyes).
- v2's "35 % push, whips on 15 % of shots" was too high on whips: real whip-smears are rare, about 0-3 per video.

## Numbers (finer cut detection: a new view every ~1.7-2.0 s, like v2 by eye)
| | divers | orphans | flowers | cheer | killers |
|---|---|---|---|---|---|
| views | 46 | 40 | 43 | 51 | 48 |
| near-still views (< 4 % move) | 48 % | 33 % | 40 % | 33 % | 25 % |
| plain push (zoom only) / pull | most common move in all five, push:pull ≈ 2:1 |||||
| zoom speed while moving | ~7 % per second (0.07 log/s); a 2 s view ends ~13 % closer |||||
| handheld jitter at 270 px wide | 0.2 | 0.3 | 0.15 | 0.2 | 0.55 px/frame, at ~4.5-6 Hz |
| zoom direction kept across a cut | 26 times the same, 5 times reversed |||||
- Timing inside a zooming view (140 views): typical is a smooth S-curve, with ~70 % of the move in the middle half.
  23 % SNAP in: half the move in the first quarter, then a creep. 11 % CRASH: half the move in the last quarter, into the cut.

## How it moves, seen frame by frame
1. ARRIVE WITH ENERGY, THEN CREEP. A new view lands with 2-3 frames of motion: a directional smear/whip, a foreground
   head or shoulder sliding past the lens, or a quick zoom snap. Then the camera almost stops and creeps for the rest of
   the view while the characters act. (Sultan, old man "for 30 years", rivals.)
2. ECU BRIDGE. Push hard into an eye or face (crash, ends on the eye) -> CUT -> the next view opens on another
   extreme close-up -> fast pull-out that slows down (boss's eye -> diver's face in the helmet -> whole diver in the desert).
3. MOMENTUM CARRIES OVER THE CUT. A push is usually followed by another push; the zoom does not reverse at a cut
   except in an ECU bridge.
4. HOLDS ARE REAL. A quarter to half of all views are near-still (only jitter + the character moving). Movement comes from
   the acting and from the cuts, not from the camera drifting all the time.
5. REAL 3D MOVES ONLY IN THE 3D-LOOKING SHOTS: POV rushing forward (up the ladder), low angle looking up with a slow orbit
   and roll (mine tower), a crane down that reveals people at the bottom. The flat ink shots are zoom only.
6. CHARACTERS MOVE, NOT THE CAMERA: people walk towards the lens, dogs leap at it, someone crosses the foreground. The camera
   stays almost still and lets them fill the frame.
7. HOOK: push slowly on the faces, then pull back fast with a tilt down (the pit wall rises into frame) and something leaps at
   the lens.
8. Roll: under 1 degree in most views. Bigger roll (2-6 degrees) only during a 3D move or a whip.

## What to do in our engine (replaces v2 presets where they disagree)
- Default view = SNAP-IN or S-curve push of 8-15 %, NOT a constant drift and NOT always ease-in.
- 1 in 3 views a HOLD: zoom < 3 %, jitter only.
- Pull-outs ~1 in 3 of the zooming views; the big pull-out mostly right after an ECU (bridge) or at the end.
- Pans/slides only when following something; otherwise keep pan < 3 % of the frame.
- Transitions: a 2-3 frame smear or a foreground pass on about 1 in 6 cuts; ECU bridge 1-2 times per video.
- Keep the zoom direction across cuts; reverse only through an ECU bridge.
- Orbits/cranes only in big 3D places (sea, ship, deck, chamber); never inside small rooms.
