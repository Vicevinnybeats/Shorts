# Zelva camera v2, measured 2026-12-14 (5 private study shorts, text notes only)
Videos: divers 105 s, orphans 87 s, flowers 91 s, cheer (gunfighter kid) 106 s, killers (sultan/dogs) 91 s.
Method: optical flow per frame (old zan/cam.py data) -> per-shot zoom/pan/tilt/roll/shake/ease; Lab frame-difference
cut detection; and I went through every video at 2 frames/s myself (contact sheets in the scratchpad, never shared).
Owner asked: "fix the camera movements for every video again, analyze again zelva studio how they do".

## Numbers
| | divers | orphans | flowers | cheer | killers |
|---|---|---|---|---|---|
| hard cuts found automatically | 31 | 25 | 30 | 24 | 36 |
| new view every (by eye, incl. soft cuts) | ~1.6 s | ~1.7 s | ~1.8 s | ~2.0 s | ~1.5 s |
| shots pushing in / pulling out | 12 / 6 | 8 / 5 | 9 / 7 | 8 / 5 | 14 / 4 |
| drift/hold shots (< 4 % zoom) | 12 | 9 | 13 | 9 | 15 |
| shots with a whip pan | 3 | 5 | 3 | 4 | 7 |
| median push per shot (log zoom) | 0.05 | 0.08 | 0.05 | 0.05 | 0.05 |
| crash zooms (p90 push) | 0.48 | 1.1 | 0.88 | 0.67 | 1.2 |
| median pan / tilt (fraction of frame) | 5 / 4 % | 5 / 6 % | 2 / 4 % | 3 / 2 % | 10 / 1 % |
| median roll | 1.0 deg | 1.0 | 0.6 | 0.15 | 0.3 |
| handheld jitter (px/frame at 270 wide) | 0.3 | 0.4 | 0.3 | 0.4 | 1.1 |
Over all 146 auto-detected shots: ~35 % push in, ~18 % pull out (=> pull-outs are ~1 in 3 of the zooming shots),
~40 % drift/hold, ~5 % slide/orbit only, whips on ~15 % of shots (as transitions).
Easing of zooms (64 clear zooms): 48 % ACCELERATE into the cut (ease in: crash into a face), 28 % settle (ease out),
23 % linear. => our old "always fast-then-slow" was wrong for push-ins.

## What I saw, move by move (the vocabulary)
- Push into a face on every reaction; on shock words a crash push to an extreme close-up of the eyes or mouth
  (boss ECU, doctor "keep the cure alive", wife "her eyes", sultan's eyes popping).
- Pull out from a face to a tiny figure in a big dark or empty space (trapped miner, old man in the field, wife "alone
  in the dark"), and the final pull-out to the whole crowd/landscape (orphans crowd, pink farm, stadium mascot).
- Crane up over a place (pink farm from above, arena of dogs, plaza of kids); crane down into a scene.
- Slide along faces / a row (divers in suits, rivals smiling, kids at a table, line of people with arms).
- Low "ground level looking up" on heroes and towers (mine tower, Hoover, hero with the lantern, riders).
- Top-down: on a chest of gold, a shaft, a funeral, the old man with dogs spinning (top-down spin).
- Things rushing AT the lens: riders, a dog leaping, a train, dogs charging, a gun barrel pushed until it fills the frame.
- Follow the fall / descent: diver sinking into the shaft, looking down the dark shaft.
- Over-the-shoulder with a big blurred foreground head/object (gun, helmet, window frame) ~1 in 7 shots.
- Same framing, time passes: the line of boys gets shorter; seasons cycle while the kid practises.
- People walk TOWARDS the camera while it backs away (kid out of the smoke, wife on the garden path, old man with dogs).
- Whip pans and white flashes only as transitions (time or place jumps), never inside a long shot.
- Camera heights: eye level for dialogue and faces; LOW for heroes, towers, riders; HIGH or top-down for groups,
  shafts, gold, funerals, crowds; AT water level for peril in water. Faces are centred and symmetric; two-shots are
  off-centre over a shoulder. Lens: faces fill the frame (tele feel), places are wide; heavy depth of field.

## Story order (all five follow it)
- HOOK 0-5 s: starts inside the peak moment, 2-4 fast views (1-1.5 s), a push or something rushing at the lens.
- CONTEXT: a big establishing reveal (crane/pull) + word card over a held wide; groups get a slide.
- BUILD: alternating push-ins (reactions) and pull-outs (place, loneliness); each beat = wide -> medium -> face.
- TWIST 70-90 %: fastest cutting, crash pushes, rush at lens, top-down spin, whips; music swells here.
- END last 10 %: a big pull-out/crane-up reveal OR a low hero push with the object raised (lantern); the last view
  holds 1.5-3 s and the video ends on the last word.
- Cuts land on the first word of a new phrase; the caption (1-4 words) changes with them.

## Presets in code (pipeline/three/src/zcam.js PRESETS; zm: { preset, ...overrides }; pass c to zelvaMove)
| preset | push | dolly | crane | orbit | slide | pan/tilt | roll | ease | use |
|---|---|---|---|---|---|---|---|---|---|
| pushFace | 0.2 | 0.12 | | | | 3/2 % | 1.0 | in | reaction, emotion, ends CU |
| crashFace | 0.6 | 0.2 | | | | 0 | 0.5 | in | shock word, <= 1.2 s, ends ECU |
| pullReveal | -0.22 | -0.3 | 0.12 | | | 2/2 % | 0.8 | out | place, crowd, loneliness, ending |
| slideFaces | 0.05 | | | | 0.45 (aim 0.5) | 0 | 0.4 | inout | rows of people, lists |
| orbitHero | 0.08 | | 0.06 | 28 deg | | 0 | 0.8 | inout | decision, hero moment |
| craneUp | -0.12 | -0.1 | 0.5 | | | 0 | 0.5 | out | big picture, endings |
| craneDown | 0.1 | | -0.4 | | | 0 | 0.5 | out | arriving in a scene |
| followFall | 0.06 | | -0.6 | | | 0 | 1.5 | in | falls, dives, descents |
| groundLookUp | 0.12 | | 0.08 | | | 2/3 % | 1.5 | out | camera low: heroes, towers |
| topDownSpin | 0.14 | | | | | 0 | 15 | inout | top-down chaos or joy |
| whipTo | 0.08 | | | | | 4 % | 0.6 | in | + whip out; next shot whip 'in' |
| rushAtLens | 0.8 | 0.3 | | | | 0 | 1.2 | in | things coming at the camera |
| drift | 0.04 | | | | | 3/2 % | 0.6 | linear | holds, cards, dialogue |
push = log lens factor (starts at the episode framing); dolly/crane = fraction of the subject distance by the end;
orbit/slide centred on the episode framing; all moves pivot around c.look so the subject stays where it was framed.
Rules: shot_rules.js CAMERA_GRAMMAR, SHOT_LENGTH, EASE, MIX_OF_MOVES, SUBJECT_PIVOT; checks zoomMix() and presetRuns().
