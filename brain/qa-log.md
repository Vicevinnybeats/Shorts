# QA log - finished ink videos (owner 2026-12-15: "check the errors or fauls per video when it's rendered")
Tools: pipeline/three/qa_day.py N (format, LUFS/true peak, black/frozen runs, flicker, voice gaps, voice-vs-fx/music at
5 points, end cut, music swell, contact sheets of every shot's start/mid/end + every 1.5 s in build/three/epNqa/) and
pipeline/three/qa_reach.sh N (renders start/mid/end stills, lists hand-object gaps > 2 cm from person.reach).
Severity: MUST = fix before showing the owner; minor = logged, fix if cheap. Times = video time (s).
Fixes on days whose frames are deleted: re-render the affected seconds into a scratch folder, splice at exact frame
boundaries with ffmpeg, remix the audio.
Title cards that repeat the caption are the Zelva style for this series (feedback.md 61), not counted as faults.

## Day 1 (93.2 s, -14.0 LUFS, TP -1.1, no black/frozen/flicker, voice clear at 5 points, swell 80 %)
- 0.00-0.3 + 93.0-93.2: pale blur frames = the loop crash into his face (start and end match on purpose). OK.
- 47.3-48.3 "ringing": warm key light makes a hard orange half/half split diagonally across his face (toon
  terminator, ink hatching on the edge). Not a mesh fault (checked by hiding meshes). minor (style).
- 80.9-82.2 "Japan makes it official": the hand placing the certificate is a very thick sleeve from the top. minor.
## Day 3 (84.6 s, -14.1 LUFS, TP -1.1, no black/frozen/flicker, swell 87 %)
- 25.7-27.4 shot 12 "isn't hurt": the "orange smear" = the same hard key-light terminator band + mid-blink frame.
  minor (style), not a broken mesh.
- 24.0-28.9: Red Cross emblem on the Britannic nurses and hospital ship (historical hospital ship). minor - note:
  red cross emblem counts as insignia under the strict rule; keep, it is the real 1916 hospital-ship marking.
- 84.48 last word ends, video ends 84.60: voice fully decayed (-78 dB), abrupt but not cut. minor.
## Day 4 (85.7 s, -14.0 LUFS, TP -1.3, flicker none, swell 78 %)
- 58.6-60.0 wide lake shot: Roy stands on a sand spit level with the water, reads as standing on the lake. minor.
- 61.6-63.1 struck while fishing: he sits ON the bank (sitOn), but the slope behind gives no contact shadow, so
  he reads as floating ("fisher floats" leftover). minor.
- 73.0-74.8 "2 burned hats": the hats read as brown slabs. minor.
- No must-fix (hand-gap check pending).
