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
## Day 2 (102.4 s, -14.1 LUFS, swell 79 %)
- TP -0.3 dBTP (AAC overshoot after the sample-peak limiter). MUST. Fix: qa_remix.py (true-peak limiter) - pending splice.
- 76.4-78.8 shot 34 "She's paralysed": hospital blanket floats as a slab above her, hands and feet poke out under it.
  MUST. Fixed: ep2.js lieBed blanket is now a duvet block (y 0.82, scale y 2.6, reset each frame); 4.1-6.0 and
  71.45-78.85 re-rendered and spliced (trim+concat, 3072 frames). Re-checked in the mp4: duvet lies on her, no
  hands or feet under it; -14.1 LUFS, TP -1.8. Fixed.
- s9 subject small in frame. minor.
- Hand gaps (qa_reach): none > 2 cm.
## Day 3 (continued)
- 0.3-3.6 opening captions out of sync: the aligner gave "She" and "was" 1.07 s each, so "She was on" stayed on
  screen while the voice already said "And she survived", and "Titanic. And she survived." flashed by in the pause
  (up to 2 s late, in the hook). MUST (aligner fault, mistake 81 type). Fix: words 1-8 set by the voice's pauses
  (0.05-1.3 / 1.75-2.75), TITANIC card moved to the word (0.75-1.65); re-rendering 0-3.6, then splice.
- 35.0-36.75 shot 16 "it hits an iceberg": the iceberg is a cluster of ball-size lumps (makeIceberg scales its
  lumps by 1, size only moves them), reads as pebbles against the liner; far bergs at 3.0-4.5 and 42.4-45.7 are
  invisible specks. MUST (lead from builder A, mistake 70). Fixing: additive makeBigBerg in sets_ep3.js (the
  makeBerg approach of sets_ep15.js), ep3.js swaps the bergs at the same places; in the iceberg shot the bergs
  group was hidden (only the splash spheres showed) - now shown, berg at the bow beside the splash, ice chunks
  smaller. Re-rendered 3.0-4.53, 34.9-36.8, 42.4-45.8 and spliced; re-checked in the mp4 (real berg at the hull).
## Day 5 (95.7 s)
- TP -0.7 dBTP. MUST. Fixed: qa_remix.py -> I -14.4 LUFS, TP -2.9 dBTP.
- 18.0-19.0 "when the boat flips over" + 20.0: crash fx -17.7 dB over the voice -21.4 dB. MUST. Fixed: fx ducked
  6 dB under the voice (qa_remix --duck 6): 18 s voice -20.1 / fx -27.2, 19 s -23.7 / -27.4; the loud fx at 20.0-20.3
  is in a voice gap (voice back at 20.4, fx -22 dB under it).
- swell at 73 % (target 74-92). minor.
## Day 6 (87.7 s, swell 83 %)
- TP -0.2 dBTP + voice buried at 46.9 s (fx -23.7 vs voice -21.3). MUST. Fixed: qa_remix --duck 6 -> I -14.2 LUFS,
  TP -1.7 dBTP.
- 6.5-7.85 shot 4 "Nicholas Alkemade" (his name card): the camera sat OUTSIDE the turret dome, a dark frame rib
  sweeps across and covers his face. MUST. Fixed: ep6.js camera moved inside the dome (offset 0.55/1.15 ->
  0.32/0.85); 6.5-7.85 re-rendered (41 frames) and spliced; re-checked 6.4-7.9 in the mp4: face clear.
- 8 voice gaps of 1.2-1.7 s (15.7, 19.7, 28.1, 32.1, 41.1, 56.9, 73.1, 80.9) = dramatic beats filled by fx. minor.
- 38.3-39.1 "Stars spinning": empty starry sky POV. minor.
- Hand gaps (qa_reach): none > 2 cm.
## Day 7 (77.6 s, swell 84 %)
- TP -0.7 dBTP. MUST. Fixed: qa_remix --duck 6 -> I -14.2 LUFS, TP -1.6 dBTP.
- 14.7-16.3 "under a blanket": no blanket visible in the close-up. minor.
- Picture: no must-fix (handover at 70.7, magnifier at 47, rock at 33 checked zoomed).
## Day 8 (82.1 s, -14.1 LUFS, TP -1.2, swell 90 %)
- 62.4-63.9 grey rabbits sit in the foreground at knee height, little contact shadow. minor.
- Hand gaps (qa_reach): none > 2 cm. No must-fix.
## Day 9 (86.1 s, -14.1 LUFS, TP -1.1, swell 86 %)
- 77.4-80.8 shots 49-50 "Twice / nobody is left behind": Sully walks the aisle with both hands out to the seat
  backs, but the backs are out of reach: hands hover 5-11 cm off them (qa_reach). MUST. Fix: ep9.js sullyAisle - a
  hand that misses by > 3 cm hangs relaxed; 75.4-80.8 re-rendered and spliced; re-checked in the mp4: hands on the
  seat backs where they reach, relaxed where not. Final mp4 -14.1 LUFS, TP -1.1.
- 40.2-43.0 + 68.0-70.0 first officer's hand 3.3 cm off the binder (QRH). minor (at the 3 cm tolerance).
- 80.9-82.4 Sully's hand 4 cm off the door frame, hidden behind the door panel in frame. minor.
- 74.2-75.4 a red seat-belt light glows above his head. minor.
- 63.6-65.9 deckhand pulls a passenger up the ferry ladder: reads as stacked people, but feet are on the rungs. minor.
## Day 10 (84.6 s, -14.1 LUFS, TP -1.0, voice gap 62.1-63.3 = radio silence beat, swell 83 %)
- No must-fix in the sheets; hand gaps (qa_reach): none > 2 cm.
## Day 11 (80.4 s, -14.0 LUFS, TP -1.2)
- 0-6.6 + 18-32: red alarm light gives the same hard terminator band on Petrov's face. minor (style).
- 66.1 "medal": push-in crops the top of his head. minor.
- No must-fix (hand-gap check pending).
## Day 12 (88.8 s, -14.1 LUFS, TP -1.1, swell 78 %)
- 64.5-65.0 "the drill": camera drifts until half his face leaves the right edge (last 0.4 s of the shot). minor.
- No must-fix (hand-gap check pending).
## Day 13 (78.8 s, -14.1 LUFS, swell 76 %)
- TP -0.8 dBTP. MUST. Fixed: qa_remix --duck 6 -> I -14.2 LUFS, TP -1.9 dBTP.
- Ring glint = a plain white square plane: 1.7-3.0 (saucer), 35.5-36.6 ("Or is it?"), 49.6-50.5 (a white square
  over her face on "Then she sees"), 65.5-67.1, 75.2-76.2 (her hand). MUST. Fixed: sets_ep13.js makeRing glint
  gets a soft star texture; those seconds re-rendered and spliced; re-checked in the mp4 at 2.3/36.0/49.9/50.05/66.0/
  75.6: soft star glint, no square. Final mp4: -14.2 LUFS, TP -1.9.
- 28.4 "they even rebuild": Ola half out of the right edge. minor.
- Hand-gap check (qa_reach) runs after the open re-renders; any fault found is fixed by splice.

Day 13: QA passed

Day 1: QA passed
Day 5: QA passed
Day 6: QA passed
Day 7: QA passed
## Day 14 (78.8 s, swell 73 %)
- TP -0.8 dBTP; fx over the voice at 19-20 s. MUST. Fixed: qa_remix --duck 6 -> I -14.1 LUFS, TP -2.7 dBTP.
- 63.3-65.1 "no broken bones": stands in the ward with no contact shadow. minor.
- 56.6-58.2 crewmate pulls him up: hands meet at the gunwale, ok. Swell 73 % (target 74-92). minor.
- No picture must-fix.

Day 14: QA passed

Day 9: QA passed

Day 8: QA passed
Day 10: QA passed

## Caption sync check, all days (lead from builder A, mistake 81)
- words.json word count = script word count on every built day (1-23, 25, 26, 28, 29, 31).
- Voice vs caption mask (8 s windows) and opening pauses: in sync everywhere except
  - Day 3 opening (above, fixing);
  - Day 29: words 1-80 are interpolated (0.15 s each, "He fell" starts at 5.16 s while the voice starts at 0.3 s;
    the first 17 s of captions are wrong). MUST before render: rebuild words.json from the pauses (mistake 81 recipe).
    Not touched by QA (builder's day, not rendered yet).
  - Day 20 26-36 s and 48-56 s: the weak match was breath/noise at -40 dB in the voice track; per-phrase check
    (She pulls / Nothing / It doesn't open / She starts to spin / Faster / At seven hundred feet / her reserve opens)
    shows every caption within 0.4 s of its words. In sync.
Day 2: QA passed
- Day 3 opening captions: re-rendered 0-3.6 with the fixed words, spliced (2538 frames); re-checked in the mp4:
  "She was on" / "the Titanic" + card / "And she survived" / "But that wasn't" now follow the voice. -14.1 LUFS, TP -1.1. Fixed.
## Day 11 hand gaps (qa_reach): none > 2 cm.
## Day 12 hand gaps (qa_reach)
- 71.4-72.5 miner R misses 13 cm: miners seen from behind, hand not in view. minor.
- 77.6-78.9 rescuer's hand 24 cm short of the miner's chest: from the camera it reads as a hand on his shoulder. minor.
- 80.9-83.1 rescuer's hand 25 cm short of Urzua: the rescuer is hidden behind a miner. minor.
Day 11: QA passed
Day 12: QA passed
## Day 3 hand gaps (qa_reach): none > 2 cm.
Day 3: QA passed
## Day 4 hand gaps (qa_reach)
- 21.6-28.5 and 40.3-42.5 old Roy's hands miss their target by 3.1 cm (just over the 2 cm line), not visible. minor.
Day 4: QA passed
## Day 15 (80.8 s, 44 shots, swell 84 %, tail 0.64 s)
- TP -0.6 dBTP and fx over the voice at 14.0 and 66.5 s. MUST. Fixed: qa_remix --duck 6 -> -14.0 LUFS, TP -1.9.
- Captions: word count 221 = script; voice vs caption mask in sync in every 8 s window (no aligner fault).
- Voice gaps 74.85-76.75 and 77.35-78.55 are the CTA pauses ("Would you have stayed?" / "Tell me below."). minor.
- 1.7-3.1 and 42.4-43.9 the sinking ship is small and dark in an almost empty frame. minor.
- 33.2-35.4 the hull fills half the frame as a black slab while the deck chairs fall. minor.
- 24.0-25.2 the lifeboat's gunwale hides the lower half of the child's face. minor.
- 57.3-57.6 treading water, his left hand breaks the surface apart from the sleeve for ~3 frames (reads as a loose hand). minor.
- 64.2-67.6 the seated, freezing Joughin hugs himself; the forearms merge into one block. minor.
- No picture must-fix (hand-gap check running).
## Day 13 hand gaps (qa_reach), all checked in the mp4, minor
- 33.5-34.4 Lena's hand 4 cm above the plate; 40.4-42.1 and 69.1-71.2 her free right hand gestures 12-14 cm short of
  its mark (reads as a gesture); 57.9-59.2 her left hand 38 cm short, off screen (the shot is the pointing hand);
  71.4-72.8 Dad's hands 3-8 cm off the ring tool (they read as gripping it); 73.0-76.1 Dad's left hand 25 cm short,
  only his hand shows at the frame edge, gesturing. No must-fix.
## Day 14 hand gaps (qa_reach): none > 2 cm.
## Day 15 hand gaps (qa_reach): none > 2 cm.
Day 15: QA passed
## Day 16 (82.0 s, 49 shots, swell 80 %, tail 0.63 s)
- TP -0.8 dBTP and fx over the voice at 21.0-21.5 s. MUST. Fixed: qa_remix --duck 6 -> -14.1 LUFS, TP -1.9.
- Captions: 243 words = script, in sync with the voice in every 8 s window.
- 50.6-53.9 the river is the same brown as the forest floor, so "she floats down the river" reads as lying on the ground. minor.
- 66.6-68.6 Herzog is a speck far down the runway. minor.
- 77.4-78.6 grown-up Juliane: hatching runs over the face where it meets the grey hair. minor.
- 35.0-36.4 the cut on her arm shows only as a white bandage, no gore. ok.
- Hand gaps (qa_reach): none > 2 cm.
Day 16: QA passed
## Leads to check when the days render (builders B and C)
- Day 23: one hand misses the torch by 2 cm.
- Day 26: the bench people's hands sit 9 cm off their knees; the 1993 slip is 3 cm off.
- Day 28: in the pumping shot the raft's canopy hides most of his face.
- Day 29: the Upper East Side shot shows only the tower, no person; the "ropes" shot shows only part of his hat;
  a yellow post at the right edge of the twist shot; the instructor is cut off in "if it falls" and fills the top
  of the frame in "lie down". Plus the words.json fault above.
- Day 30 (builder A): the night "Alive" crowd shot is dark and hard to read; "blocks the way out" shows only water
  under the low roof, no boy; 4 stretcher-grip reach misses of 4 cm.
## Day 17 (71.4 s, 41 shots, swell 75 %, tail 0.64 s)
- TP -0.8 dBTP and fx over the voice at 57.5-58.0 s. MUST. Fixed: qa_remix --duck 6 -> -14.1 LUFS, TP -1.8.
- 65.7-68.9 closing shots ("When did you last check your old pockets?" / "Tell me below"): the shirt hanger's hook
  sits over his mouth, so he looks like he is biting it. MUST. Fixed: ep17.js proud() holds the shirt 14 cm lower
  (hook below the chin); 65.7-68.88 re-rendered and spliced (2142 frames). Re-checked: face clear. TP -1.8.
- Captions: 200 words = script, in sync.
- 2.8-4.6, 28.7-31.7: rooms and houses with no person (closet / "days pass"). minor (time-passing shots).
- 22.7-24.8 the claims office shows two tiny figures. minor.
- 68.85 the last frames before the cut are blurred (transition blur, in the original too). minor.
- Hand gaps (qa_reach): none > 2 cm.
Day 17: QA passed
## Day 18 (76.4 s, 34 shots, swell 82 %, tail 0.50 s)
- TP -1.1 but fx over the voice at 20.0, 21.5, 39.0 and 61.0 s. MUST. Fixed: qa_remix --duck 6 -> -14.1 LUFS, TP -1.8.
- 57.8-59.15 hospital "Broken bones. But alive": the captain's fingers poke up through the blanket and Ogden's hand
  reaches into it. MUST. Fixed: ep18.js shot 57.5 lays both his hands on the blanket top (y 0.935), Ogden holds
  them there; re-rendered 57.8-59.14 and spliced (2292 frames). Re-checked: hands on the blanket, TP -1.8.
- Voice gaps 61.25-62.6 and 69.7-71.1 are the pauses before "And the twist?" and "Would you fly again?". minor.
- 48.8-50.4 his grip on the captain's leg shows the thumb sticking up (reads a bit like a thumbs-up). minor.
- 63.6-65.9 the fitter's right hand hovers above the window frame. minor.
- Captions: 190 words = script, in sync. Hand gaps (qa_reach): none > 2 cm.
Day 18: QA passed
## Day 19 (82.5 s, 54 shots, swell 81 %, tail 0.56 s)
- TP -1.0 dBTP, fx over the voice at 19.0 and 67.0 s. MUST. Fixed: qa_remix --duck 6 -> -14.1 LUFS, TP -1.8.
- 65.24-67.7 on the fishing boat ("He's lost nine kilos. But he's alive."): the fisherman behind him is hidden except
  his straw-hat brim, which floats over Poon's head like a halo. MUST. Fixed: ep19.js inBoat() puts the fisherman
  further to the side (x +0.62, z -0.5, turned 0.75), his hand still on Poon's shoulder; re-rendered 65.24-67.68 and
  spliced (2475 frames). Re-checked: no halo, TP -1.8.
- Hand gaps (qa_reach), checked in the mp4, all minor: 24.0-24.7 swim strokes in open water; 46.6-47.7 reaching
  for the seabird; 49.5-51.1 hand shading his eyes; 52.6-53.8 waving at the plane; 61.3-62.1 fisherman waving;
  40.2-42.7 arms out in the rain (4 cm).
- Captions: 248 words = script, in sync.
Day 19: QA passed
## Day 20 (84.9 s, 41 shots, swell 84 %, tail 0.62 s)
- TP +0.8 dBTP, fx over the voice at 5.5, 9.5, 21.5, 22.5, 38.5 and 65.0 s. MUST. Fixed: qa_remix --duck 6 ->
  -14.2 LUFS, TP -1.4.
- 26.47-26.57 flicker: a speed wisp (cloud puff) flies through the close face camera, 3 white/grey frames. MUST.
  Fixed: ep20.js shot 25.4 calls SU.rush(tv0, 40, false) (no wisps); re-rendered 25.70-26.69 and spliced (2547
  frames). Re-checked: flicker none.
- Voice gaps 14.15-16.05 (the plane flies past before "She jumps") and 21.65-23.4 (the free-fall beat before "She
  pulls her main parachute") are designed beats filled with wind and engine sound. minor.
- Captions: 180 words = script, in sync (see the caption check above). Hand gaps (qa_reach): none > 2 cm.
Day 20: QA passed
## Day 21 (84.5 s, 40 shots, swell 82 %, tail 0.34 s)
- TP -1.0 dBTP, "voice buried" at 21.88 and fx louder at 21.0/31.5/58.5/74.0 s. MUST. Fixed: qa_remix --duck 9 ->
  -14.1 LUFS, TP -1.8. Re-checked in 0.25 s steps: every fx peak left now sits in a pause between words
  (11.5-12.2, 21.25-21.6, 23.0-23.6, 74.0-74.6); lowest margin on a spoken word is 4.5 dB on "And" at 74.75. minor.
- 59.5-59.8 "he sees it": crash zoom so close that one eye is cut at the left edge for ~0.3 s. Designed punch-in.
  minor.
- 37.2 "Ginestlay": the woman behind him is cut at the right edge. minor.
- 45.97-46.6 opening the laptop: right hand 5.8 cm off the rising lid at the start of the move, then on the lid
  edge (hand at the frame edge). Reads as reaching. minor.
- Voice ends 84.1 s, video 84.5 s: not cut mid-word; the end is the same rising loop sting as Days 19-20.
- Captions: 230 words = script. Sync checked at 12 points across the video (onsets after pauses): all within
  0.05 s except a soft "And" at 3.34 (0.17 s). In sync.
Day 21: QA passed
## Day 22 (81.5 s, 45 shots, swell 83 %, tail 0.67 s)
- TP -0.5 dBTP. MUST. Fixed: qa_remix --duck 9 -> -14.2 LUFS, TP -1.7. The fx note at 68.0 is the designed
  "And the twist?" suck/impact: it peaks in the pause and drops 10 dB when the voice starts at 68.7. minor.
- 46.2-51.1 in the boat (s24-s26, "across the wildest sea on Earth"): his left hand aimed at a fixed point while
  the tiller swings, so in the close-up the hand floats in the air over the deck (12-19 cm off). MUST. Fixed:
  ep22.js atHelm() aims the grip at the tiller itself; re-rendered 45.82-50.87 and spliced (2445 frames).
  Re-checked: hand on the rail/tiller bar, seams clean, -14.2 LUFS, TP -1.7. qa_reach still reports ~15 cm to the
  tiller end (arm at full stretch), but in the picture the hand rests on the bar. minor.
- 12.0-14.1 name card "Ernest Shackleton": binoculars cover his eyes (mouth and cheek visible). minor.
- 14.3-14.6 foreground man cut at the right edge as the shot opens. minor.
- 30.0-32.7 "On floating ice": top-down camp, the stove smoke rises straight at the lens as a column of blue
  puffs; reads a bit odd but clear. minor.
- 40.3-42.5 "nobody will ever look for them there": wide of the island beach, the men are specks. minor.
- Captions: 224 words = script; 12 sample onsets within 0.14 s except one at 0.34 s. In sync.
Day 22: QA passed
## Day 23 (77.5 s, 41 shots, swell 81 %, tail 0.60 s)
- TP -0.9 dBTP, fx over the voice at 65.5-66.5. MUST. Fixed: qa_remix --duck 9 -> -14.2 LUFS, TP -1.5. What is
  left at 66.0 is the designed "And the twist?" hit: it peaks in the pause and drops 13 dB as the voice starts at
  66.2. minor.
- Coordinator lead (hand 2 cm off the torch): qa_reach finds no gap > 2 cm; at 30.6 the firefighter's hand holds
  the torch. OK.
- 28.9-30.2 the second woman behind the mother is cut at the right edge. minor.
- 66.1-75 grown-up Jessica close-ups: a child is cut at the right edge. minor.
- Captions: 201 words = script; 12 sample onsets within 0.16 s. In sync.
Day 23: QA passed
## Day 24 (75.6 s, 36 shots, swell 83 %, tail 0.44 s)
- TP -0.6 dBTP, fx louder at 14.0/19.0/23.0/43.5/47.5/55.0. MUST. Fixed: qa_remix --duck 9 -> -14.2 LUFS, TP
  -1.6. Per-word check: the weak spots (2.77 "a", 27.14 "But", 34.94 "He") are cut whooshes in the silence just
  before the voice comes in (words.json starts ~0.15 s early there); the spoken vowels sit 15-25 dB over the fx.
  minor.
- 32.1-33.5 "He tries to cut it free": empty fist in front of his chest, no knife. 35.0-36.5 "reserve": hand in
  front of the chest near the handle. Read as gestures. minor.
- Canopy cells red/yellow/black/white alternate; not a flag layout. OK.
- Captions: 191 words = script; 12 sample onsets within 0.1 s except 0.32 s and 0.24 s. In sync. Hand gaps
  (qa_reach): none > 2 cm.
Day 24: QA passed
## Day 25 (82.5 s, 50 shots, swell 83 %, tail 0.52 s)
- TP -0.7 dBTP. MUST. Fixed: qa_remix --duck 6 -> -14.1 LUFS, TP -1.7.
- 17.2-19.1 and 33.8-35.1 fishing in the boat ("a quick shark-fishing trip", "He catches fish"): his feet stick
  out under the hull. MUST. Fixed: ep25.js fishing() seats him inboard (x -0.05) with knees tucked (knee 2.0).
- 35.1-37.2 "He grabs turtles": his boots poke out under the hull (kneel height ignored the boat heave) and the
  turtle's head pushes into his face. MUST. Fixed: that shot lifts him to the boat's real floor height each frame
  and turns the turtle's head away from him.
  Re-rendered 17.22-19.12, 33.84-35.12 and 35.12-37.23, spliced (2475 frames). Re-checked: no feet under the
  hull, face clear, seams clean, -14.1 LUFS, TP -1.7.
- 33.8-35.1 the fish jumps on the line beside the hull, not in his hands. minor.
- Hand gaps (qa_reach), checked in the mp4, all minor: 40.0 hands up to the rain (5.5 cm); 45.7-47.2 the
  mother's hand near the daughter's raised hand (11.5 cm); 56.9-58.1 swimming (hands at the water, head only).
- 74.4-76.4 the scientist is cut at the top edge. minor.
- Captions: 226 words = script; 12 sample onsets within 0.1 s except 0.22 s and 0.17 s. In sync.
Day 25: QA passed
## Day 26 (72.8 s, 40 shots, swell 78 %, tail 0.64 s)
- TP -1.2 dBTP but fx over the voice at 8.5/21.0/36.5 and on the first word "She" (0.2 dB margin). MUST. Fixed:
  qa_remix --duck 9 -> -14.0 LUFS, TP -1.9; every spoken word now peaks >= 8 dB over the fx.
- Captions: 179 words = script. Mostly in sync, but a few chunks start 0.3-0.4 s before the voice: "Four wins."
  (37.2, voice at 37.65), "it." (42.7, said at ~42.5), "So how did she" (62.8, voice at 63.1). minor (under
  0.5 s, the chunk is still on screen while it is said). -> FIXED on the coordinator's request: words.json retimed
  from words_aligner.json where the voice stem confirms it ("Four wins. More than twenty million dollars in
  total.", "People could hardly believe it. One lucky", "Newspapers called her the", "So how did she do"), plus
  "Thirteen" (21.75), "Reporters" (46.12) and "And" (55.82) set to their real onsets (backup:
  ep26qa/words_before_qa.json). Re-rendered 21.6-22.5, 37.0-43.6, 46.0-46.9, 47.4-49.1, 55.85-56.5, 62.6-63.8 and
  spliced (2184 frames). Re-checked: every phrase start within 0.2 s of the voice, captions switch on the word,
  -14.0 LUFS, TP -1.9.
- Coordinator leads: the bench man's hands are 9 cm off his knees (qa_reach, same value in every shot where he is
  in the set) - in the mp4 at 41.1-42.9 his hands rest on his knees and the woman holds the newspaper. minor.
  The 1993 slip is 3 cm off her hands (9.5-16.3) - reads as held. minor.
- 37.1-37.3 the clerk's hand is cut at the lower left edge. minor.
Day 26: QA passed
## Day 27 (84.6 s, 42 shots, swell 82 %, tail 0.44 s)
- TP -0.7 dBTP, fx louder than the voice in 9 windows. MUST. Fixed: qa_remix --duck 9 -> -14.1 LUFS, TP -1.6;
  every word peaks >= 8 dB over the fx. (The mp4 was re-muxed once after my first remix; I remixed again after
  the splice and re-checked Days 20-27: all -14.0..-14.2 LUFS, TP -1.4..-1.9.)
- Captions: three phrase starts off the voice: "Beck Weathers" 0.22 s late, "May," 0.30 s late, "He says he"
  0.34 s early. Fixed: words.json retimed to the voice (backup ep27qa/words_before_qa.json); re-rendered 5.6-6.1,
  11.85-12.4, 75.1-75.7 and spliced (2538 frames). Re-checked: all 40 phrase starts within 0.2 s.
- 20.0-23.4 "and up here the air is thin": over-the-shoulder, his hood a blurred shape and his raised hand; no
  face for 3.4 s. Designed POV. minor.
- 31.0-31.6 "Snow": low camera behind him, only legs and pack. minor.
- 75.2-77.4 the family on the sofa: a standing man is cut at the right edge. minor.
- Hand gaps (qa_reach): none > 2 cm.
Day 27: QA passed
## Day 28 (89.5 s, 50 shots, swell 81 %, tail 0.47 s)
- TP -0.4 dBTP, fx louder than the voice at 19.0/19.5/71.5. MUST. Fixed: qa_remix --duck 9 -> -14.1 LUFS,
  TP -1.0 (remixed again after the builder's re-encode and my splice). The three windows are pauses (cut whooshes,
  the twist hit at 72); every word is >= 13 dB over the fx in 0.25 s windows.
- Captions: "He jumps into his life raft" 0.46 s late, "Ships pass by" 0.31 s late (checked on voice.wav). Fixed:
  words.json 60-65 and 134-136 retimed (backup ep28qa/words_before_qa.json); re-rendered 25.4-26.95 and 51.6-52.45,
  spliced. phrase check: no phrase start off by > 0.2 s.
- 22.4-23.8 "Water pours in": the boom ran through his shoulder (he stood on the centre line under it). MUST. Fixed:
  ep28.js stands him at x 0.38; re-rendered 22.38-23.8, spliced; the boom is behind him now.
- The builder's second re-encode (20:28) replaced my first splice. Spliced again, remixed (-14.1 LUFS, TP -1.0)
  and copied my 115 fix frames into build/three/ep28x (originals kept in my scratchpad), so a later SKIP_RENDER
  re-encode keeps them. Re-checked in the mp4: boom behind him (f690), captions switch at f764 and f1551.
- Coordinator lead: the pumping shot 47.7-50.2, canopy over his face - the builder re-shot it from the door side
  (a76bf31, b14e16c) and re-encoded. Checked in the final mp4 (46.2-50.0): his face shows in both. fixed (builder).
- 63.2-63.9 "Birds": low camera, his face slides in half-cut at the bottom then the right edge; the far birds read
  as small grey T shapes. minor.
- 67.1 "that lived under it": face cut at the left edge behind the canopy. minor.
- Hand gaps (qa_reach): 3 cm on the spear gun 44.2-45.7 minor; 13-24 cm at 53-54 (waving), 62-63 (pointing),
  75-79 (pointing) are free-air gestures, no object.
Day 28: QA passed
## Day 29 (68.7 s, 39 shots, swell 83 %, tail 0.60 s)
- TP -0.8 dBTP. MUST. Fixed: qa_remix --duck 9 -> -14.1 LUFS, TP -1.8 (re-measured after the splice); every word
  >= 7.8 dB over the fx (0.25 s RMS), "on" 42.66 sits in a pause (see below).
- 35.0-35.9 "He's rushed to the hospital": a street extra stood 2 m in front of the lens and showed as a black pill
  shape with a disc head in front of the van. MUST. Fixed: ep29.js hides the extras within 5 m of the camera in that
  shot; re-rendered 34.3-35.92, spliced (2061 frames), fix frames copied into build/three/ep29x. Checked f1074.
- Captions: all 36 phrase starts within 0.2 s of voice.wav. "on Christmas Day" shows 0.25 s before the voice
  (a pause after "Then..."). minor, left (0.2-0.4 s band).
- Coordinator leads: Upper East Side 9.6-11.4 is a look-up at the tower, no person - establishing shot. minor.
  "Ropes" 19.0-19.7: his hat and a dark face at the lower left edge. minor. Twist shot 57.1-59.4: the board is clear,
  a yellow rig post stays at the right edge as background. minor. "If it falls" 59.6-60.9 the instructor is in
  frame; "lie down" 61.1-62.6 he stands at the top of the frame, head and helmet visible. fixed (builder 0e4f279).
- 13.2-15.0 top-down on the platform: his head at the top edge. minor. 38.6 a doctor cut at the right edge. minor.
- Hand gaps (qa_reach): none > 2 cm.
Day 29: QA passed
## Day 30 (76.6 s, 41 shots, swell 86 %, tail 0.46 s)
- Loudness -14.0 LUFS, TP -1.1, but 21 words had the fx within 8 dB ("the" 3.6 s at 1.1 dB, "the" 66.4 at 3.1 dB,
  "them..." 22.2 at 3.8). MUST (voice buried). Fixed: qa_remix --duck 9 -> -14.1 LUFS, TP -1.9; lowest word now
  6.3 dB ("cave..." 2.56, under the cave-drip cue).
- 19.93-20.13 "rain comes": the craneDown move took the lens under the hillside for the last 6 frames (flat green, then
  a grey underside with the black cave tube). MUST. Fixed: ep30.js starts the camera at y 4.0 (was 3.2); re-rendered
  18.48-20.15.
- 59.70-59.90 "and divers carry": the lens started inside the tube wall - 6 near-black frames of rock at the cut.
  MUST. Fixed: camera nearer the tube centre (x -0.4 off the diver, was -0.75) and slide 0.12 (was 0.3; -0.3 tested
  and swept a rock over his face at 60.6); re-rendered 59.7-62.2. Both runs spliced (2298 frames), seams checked,
  fix frames copied into build/three/ep30x.
- Captions: all 40 phrase starts within 0.2 s of the voice.
- Render manager leads (re-shoots it tested read worse): "Their coach once" 28.0-29.4 almost black apart from a torch;
  "and blocks the way out" 22.6-24.2 water only; the night "Alive" crowd 64.6-65.9 dark and small. minor. The Saman
  Kunan lines (50.5-55.3) show the tanks and the empty passage - fits, no face of the man who died.
- 55.4-57.9 "Today a statue of him stands near the cave": shown as a white plinth with candles and marigolds, no
  statue. minor (no face of the dead man, but the words say statue).
- 45.7-46.5 "Brilliant": the divers' heads at both frame edges, half cut. 67.4 the first monk cut at the left edge.
  37.9-38.7 the soldiers half hidden in the bushes. minor.
- Hand gaps (qa_reach): the stretcher grips 62.3-66.2 miss by 3.7-4.3 cm in a wide shot (rescuers ~1/6 of the frame
  height) - reads as held. minor.
Day 30: QA passed
## Day 31 (82.8 s, 38 shots, swell 82 %, tail 0.56 s) - the museum recap
- Loudness -14.1 LUFS, TP -1.0 (at the limit), but the cut whooshes at each exhibit covered the first word: "The"
  17.72 at 0 dB, "And" 77.28 at 0.2 dB, "map." 56.36 at 1.2. MUST (voice buried). Fixed: qa_remix --duck 9 ->
  -14.2 LUFS, TP -3.3; the low words left are the whoosh BEFORE the voice starts (voice onset 0.1-0.2 s after the
  word time), >= 5 dB once he speaks.
- Captions: "and tell me" 0.45 s early and "And the twist?" 0.50 s early (no pause in the word times before them, so
  the pause-based phrase check missed both; found with a chunk-start check). Fixed: words.json 217 and 221 retimed
  to voice.wav (backup ep31qa/words_before_capfix.json); re-rendered 76.0-77.9, spliced; switches at f2298, f2334.
- Name cards are right for Days 1-30 (Day 27 Beck Weathers .. Day 30 Thai cave boys); they slide in from the left, so
  the first frame of each shot cuts the first letters - complete a few frames later. Exhibits stand on their
  plinths or are held (ticket, lottery tickets); the lightning bolt (Day 4) and the parachute (Day 20) hang as
  display symbols. minor/none.
- Hand gaps (qa_reach): none > 2 cm.
Day 31: QA passed
## Caption timing pass, Days 2-31 (coordinator: fix > 0.4 s, check voice.wav first, leave 0.2-0.4 s)
- Fixed (words.json retimed to voice.wav, backup epNqa/words_before_capfix.json; ~1-2 s re-rendered and spliced;
  every switch checked on the frame in the final mp4; loudness unchanged):
  Day 2: "January 1972" +0.54 late, "A villager" 0.42 early, "Some reporters later" 0.42 early, "So.." / "luck?"
  (f283, f1798, f2577, f2851, f2877). Day 4: "1942" +0.58, "1972" +0.49, "1976" +0.50 late (f339, f1015, f1575).
  Day 5: "Then.." +0.80 late, "They didn't expect" 0.44 early, "Would you ever" 0.66 early (f1598, f1823, f2675).
  Day 6: "The branches slow" 0.65 early (f1373). Day 12: "Day ten" 0.42 early (f1602). Day 15: "The ship is"
  0.42 early (f891). Day 18: "Would you fly" 0.44 early (f2134). Day 31: see above.
- Checked and fine (skipped): Day 20 "Two" (voice 75.03 vs caption 74.96). Day 10 "Then..." is 0.27 s LATE (spoken
  14.36-14.61), Day 13 "it." x2 (the word's quiet tail), Day 17 "Wait..." (spoken 39.46-39.61, caption +0.05),
  Days 16/22/26 (0.42-0.44 at -30 dB, < 0.3 at -36 dB: soft onsets).
- Left (0.2-0.4 s band): Day 2 The/January/Vesna 0.24-0.26, Day 4 Roy/1973/Seven, Day 5 into/Two, Day 12 six
  groups 0.22-0.38, Day 15 Charles/April/Then/Tell, Day 18 Frostbite, Day 29 "on Christmas Day" 0.25.
- New check: scratchpad chunkcheck.py looks at EVERY caption chunk start (3 words or punctuation), not only words
  after a pause, against the v_n stem: all 31 days now show no chunk shown > 0.4 s before the voice.
## Day 30 addendum - "Their coach once" (coordinator: lighting only)
- The near-black shot is the torch close-up 27.88-29.4 ("Just their flashlights", the "Their coach once" caption
  comes up over its last 2 frames). Fixed: a new 'torch' light preset for that shot only (shade 0.13 -> 0.3, fog
  0.07 -> 0.03, warmer clear colour); the cave roof, rocks, water and his hand now read. Action and camera unchanged.
  Re-rendered 27.88-29.41, spliced (2298 frames), frames copied into build/three/ep30x; -14.1 LUFS, TP -1.9.
- Note: the coach and the boys are not in that frame (the camera looks past the torch at the water), so lighting
  cannot show them there; the coach is lit and clear in the next shot from 29.4. Left as is (no action change).
