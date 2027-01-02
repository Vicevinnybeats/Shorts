# Mistakes made and how to never repeat them (owner asked 2026-12-11: "save mistakes so you don't make them again")

READ THIS BEFORE EVERY RENDER. Add a line every time something goes wrong.

## Blender 2.5D camera (pipeline/blender/cam25d.py, .github/workflows/blender-test.yml)
1. ffmpeg is NOT on the GitHub runner by default -> install it with apt in the same step as the Blender libs.
   (Run 1 rendered for 21 min, then failed on the last step.)
2. Never aim the camera with a Track-To constraint when it looks straight down at the card: the roll flips at random
   (shot upside down). Never keyframe `to_track_quat().to_euler()` either: Euler angles jump and the camera spins
   between keys. USE plain tilt angles: rx = atan2(dy, -dz), ry = -atan2(dx, -dz), rz = roll.
3. Camera too close = only shirt buttons. At 32 mm a 9:16 still fills the frame at dist 0.89 card widths.
   Use dist 0.55-0.85 and depth 0.10-0.15 (0.35 was far too strong).
4. A 2.5D move can only travel INSIDE the picture: keep cam u, v within 0.5 +- 0.5*(1 - dist/0.89), or black edges
   show. Big travels (hands -> eyes -> sky) need a taller/wider still (e.g. 1:2) or one still per beat.
5. Check the frames (contact sheet at 2 fps) BEFORE sending a clip to the owner. Never send a broken render.
6. Cycles CPU on GitHub is slow: ~17 min per 3 s shot at 720p (16-32 samples). Plan parallel jobs (matrix, one
   shot per job) or a faster renderer before a full 90 s video.
7. The Claude container cannot download Blender or Hugging Face models (proxy 403). Render on GitHub, not here.

## Pictures (Qwen-Image-Edit / Z-Image on Kaggle)
8. Faces appear inside mushroom clouds / skies -> every cloud, sky or explosion prompt must say
   "the cloud has no face, no eyes, no people in the sky".
9. Stubble and beards on a clean-shaven man keep coming back -> "completely clean-shaven, smooth chin, no stubble"
   in the sheet AND in every still prompt with his face.
10. Clown-red noses on real people -> "nose the same colour as the face".
11. A flash prompt made light come OUT of his mouth/chest -> say where the light comes FROM ("white light from the
    left behind the camera lights his face").
12. Shots with no character reference (blank canvas) paint stray big faces -> never make empty shots; put the hero
    small in landscapes.
13. Never use the Zelva frames as model input; text style only. Never upload/commit them.

## Runs and waiting
14. A 35-clip Kaggle run (7.5 h) is longer than the GitHub job wait (5.5 h) -> plan ~22 moving shots per run or a
    collect_only pass afterwards. Kaggle can also queue before starting, so finish times slip.
15. Background waiters stop at 2 h: start them with the longest timeout and check manually after; do not restart
    one that hit its limit.
16. Before telling the owner a time, base it on measured numbers in render-log.md, and say when it is an estimate.

## Owner wishes that were missed before
17. Warden AI skill and its credit are dropped (2026-12-07): never add "Skill provided by Warden AI" again.
18. Free only: no paid APIs (Nano Banana 3 and Seedance 2.5 have no real free API).

## three.js route (2026-12-13)
19. GitHub artifact downloads go to a blob host the Claude container cannot reach -> workflows that Claude must
    read (voice.yml) publish to a DRAFT RELEASE instead; release assets download fine.
20. skills.sh was blocked until the owner allowed it; `npx skills find` then printed "No skills found" silently.
    If a search finds nothing at all, check the host first (curl the API) before concluding there are no skills.
21. Cut-out heads seen from behind need their own back layer (hair from behind); do not draw many hair stripes
    on it or it reads as a striped hat.
22. Keep the flash readable: burn the lit side white, keep the face visible on the other side, white-out only
    after the line lands.
23. Flat cut-out characters were not wanted: build characters as real 3D toon models (shaded, outlined).
24. Clouds: never flat cut-out planes with a straight band; build them from 3D puff spheres, toon-shaded.
25. SFX must sit well under the voice: effects bus about -12 dB under the voice, ducked further on words; check the
    loudness of effects alone vs voice alone (effects at least 10 LU quieter) before sending.
26. Empty backgrounds (plain walls, bare floor, empty sky behind a face) read as unfinished -> dress every set in
    depth: foreground props, mid-ground furniture/people, background buildings/trees/mountains, particles.
27. layer.js part() centres the plane on its box; setting .position afterwards drops that offset. Walls drawn from
    y 0..H need position.y = H/2; a map moved later needs its offset added back. Use clearRect for real window holes.
28. Huge scaled 3D clouds carry huge inverted-hull outlines; a camera inside one renders black. Keep sky cameras
    well outside cloud hulls (deck far below, wisps at radius 110+).
29. Person rig lying face-up: rx = -PI/2 with ry = 0 (head toward -z). Check head-on-pillow in a still before render.
30. Two flat things in the same plane flicker (z-fighting): Day 2 roster board sat exactly on its frame box, and a
    ground box ran under the office floor. Keep 3+ cm between parallel surfaces; lower outside ground below floors.
31. Camera offsets written as world vectors (face + V(x,y,z)) end up behind the character when she is turned.
    Use a front(person, dist, side, up) helper that follows root rotation for every face shot.
32. Extras in a boat sit on seats 1-3; put the hero on another seat (stern) or she sits inside an extra.
33. Ship propellers must be below the hull bottom (y -12.6 for a hull to -11) or the hull hides them.
34. Rigid long-skirt cone: legs poke through when walking, and when seated the skirt sticks out through the shins.
    Fixed in person.js (two-part skirt, hide legs under it when seated). Run `--mod rigtest` stills before every video.
35. Open lifeboat hull on the ocean plane = water inside the boat, reads as sinking. Use floatBoat() + oceanHoles().
36. Our camera moved far too little on screen vs Zelva (2 % vs 8-20 % push). Use zcam.js zelvaMove on every shot.
37. record.mjs --words is a URL relative to the repo root (/build/three/ep4/words.json), not a filesystem path;
    a filesystem path hangs the page until the 120 s timeout.
38. Coarse terrain grids at a shoreline put the shore (and the hero) under the water plane. Use 200+ segments
    near water and check feet vs water level in a still.
39. Lightning flashes: cap post flash at 0.6 and scene uFlash at 0.55, or the frame turns pure white.
40. Bolt cylinders + halos near the camera read as fat pipes. Keep halo widths small and bolts 30+ m from the lens.
41. A hat brim hides the face in close-ups. Plan a hatOff state or a low camera when the face is the beat.
42. Any bolt in a close-up (camera within ~3 m of the target) renders as a white slab, even thin. In close-ups show
    only the flash + smoke; show the bolt itself in wide shots.
43. Whisper alignment can silently fail on the first seconds (evenly spread word times). Check the first 20 s of
    words.json against the waveform pauses before captions; fix from pause segments if spread evenly.
44. A camera below a single-sided water plane sees nothing (or a black wall). Keep cameras at or above face height
    in water sets, or make the water DoubleSide.
45. An additive glow under a water surface disappears. Put light sources at the surface and add a key light
    from the same side so the face is not black.
46. txt() sizes in part() painters are in metres, not pixels: size 40 makes a giant blob. Use 0.05-0.3.
47. Check toon G helper argument order (G.cyl(r0,r1,h,s), G.torus(r,t,arc)) before building; wrong order makes
    discs or needles.
48. getWorldPosition() at set-build time can be wrong (parents not yet placed/updated). Use explicit look targets,
    or call updateMatrixWorld(true) first.
49. Gemini voice reads slowly with long pauses (Days 10, 11, 13, 14 came out 95-116 s). Trim pauses to ~0.45 s
    (keep voice_orig.wav + pause_cuts.json, remap words.json), keep 0.8 s before big beats.
50. Object literal typo (`step = 0.26` instead of `step: 0.26`) kills the whole module silently in the page.
    Run `node --check` on new set files before rendering.
51. Hands that should touch something (sink, wall, rail, rope, panel, another person, own hands praying) floated
    5-15 cm off it (Day 5, owner). Eyeballed armR/elbowR/crossR never land. Use person.reach(side, worldTarget) (IK,
    warns "misses by" when out of reach: then move the person, the arm is only 0.54 m).
52. Seated Harrison sat 0.4 m too low and his legs went through the chamber bench (Day 5, 1:20, owner). Use
    set({ sit: 1 }) then person.sitOn(seatTopY); never guess the root y of a seated person.
53. zcam zm pan/tilt are FRACTIONS of the frame, not direction flags: pan: 1 swept a whole frame width and lost the
    subject (Days 5, 7; owner "camera movements out of sight"). zelvaMove now caps |pan| 0.15, |tilt| 0.12.
    Use ±0.05-0.12.
54. Mid-shot stills hide framing errors. Check start, middle and end of EVERY shot (shot_rules.js checkTimes())
    - the Day 5 diver shot ended inside the wreck hull, the 60-hours two-shot lost Harrison at the end, the wall
    walk ended with his head in the upside-down sink.
55. Moving a person for a contact can put another person or a helmet in front of the face: re-check the camera.
56. Every shot zoomed in (Day 7: 46 push-ins, 1 pull-out; Day 8: 43/7). The zcam defaults pull out 1 in 5, but explicit
    zm push values in epN.js overrode them all to positive. Use zoomMix() and plan pull-outs per shot.
57. All sound effects were synthesized in code (thin, synthetic). Use real recordings: Openverse + earshot (see tools.md).
58. three.js localToWorld() calls updateWorldMatrix() first, so `o.position.copy(p).sub(o.localToWorld(off))` re-reads
    the NEW position and leaves the object near the origin (Day 8: the popped balloon was never in the farmer's hand and
    two cameras looked at the world origin, so the farmer was out of frame). Compute the offset first, then copy.
59. Reach targets for a kid (arm 0.40 m) must be within about chest height -0.15 m and to the side or front: a point at the
    shoulder or behind it misses even when it is "close". Reach warnings now print the render time (t=...).
60. A "held" prop placed at hands(p) + offset floats: the palms never touch it. Use a two-hand hold (ep7 holdAt: reach R
    and L to the prop centre +- 0.11 m along the body's right axis) and keep the prop within reach (about 0.25 m in
    front of the chest, 0.2 m below it). Day 7: the rock in her hands, the hug, the rock in her lap.
61. A set prop can be out of a person's reach (Day 7 clothes line at 2.0 m, adult reach about 1.9 m): lower the prop for
    that episode instead of letting the arms wave in the air. Also check that a person does not stand inside furniture
    (Day 7: Ann stood inside the coffee table in three shots).
62. Owner (Day 7): do not always zoom in. About 1 in 3 moving shots pulls out (zm push -0.1 plus the dolly reversed, so
    the END frame is the old, already checked start frame); never more than 3 push-ins in a row; run zoomMix().
63. A torus scaled only in x/y keeps its tube thickness on z: ink lines became 3 cm black bands. Scale all three axes.
64. Limb pieces must overlap at the joints (thigh into shin, sleeve into forearm); a gap of even 1 cm shows as a dark
    outline ring at the knee or the elbow. Bare legs need no ankle "sock" cylinder.
65. Hands are now big (5 fingers): after changing a body part, re-run the contact check (record.mjs --times at the
    start/middle/end of every shot) and grep for "misses by"; Days 5, 7 and 8 passed with zero misses (441 stills).
66. craneUp / craneDown move the camera by crane x D, and D defaults to the distance to c.look: with a far look (a wall
    map 12 m away, the horizon) the camera flies through the ceiling or the floor and the end still is an empty
    colour field (Day 11: 3 shots). Give these presets zm.dist (1-2 m indoors, 6 m outside, 60 m over clouds).
67. The default 'line' mouth reads as a SMILE. Tense or sad beats need mouth 'flat' (person.js, Day 11) or 'o'.
68. Never add a `// comment` in the middle of a one-line shot(...) callback: it comments out the rest of the line
    and the whole module fails to load ("Unexpected token )"), so every record.mjs process dies after 120 s (Day 12
    ink render). Use `/* ... */` inside a line, and render one still after every edit before committing.
69. A one-frame dip inside a flash envelope (lightning 1 -> 0.3 -> 0.85) is an A-B-A flicker spike when the dip is
    shorter than two frames (0.06 s at 30 fps can land on one frame). Keep every step of a flash >= 0.07 s (Day 4).
70. sets_ep3 makeIceberg() leaves its ice pieces at unit size (scale 1) over a huge flat base disk, so at sea scale
    an iceberg reads as pebbles on a pale blue slab. Independent per-vertex jitter on a non-indexed Icosahedron also
    cracks it into glass shards. Use makeBerg() from sets_ep15.js (position-hashed jitter, no disk) (Day 15).
71. A hard toon key light on a round face draws a sharp orange/hatched terminator band across it in close-ups;
    it reads as a "smear" but is not a broken mesh (checked by hiding meshes). Soften or move the key for face
    close-ups if it bothers; do not hunt for a stray mesh (QA Days 1/3/11).
72. A hospital blanket made as a thin rigid slab floats above a lying body: from a low camera you see hands and
    feet under it. Make it a block from the mattress top to just over the toes (Day 2 lieBed: y 0.82, scale y 2.6),
    and reset its scale in the per-frame reset (QA Day 2).
73. person.reach() toward a target out of arm's reach (seat backs while walking the aisle) leaves the hand
    hovering 5-11 cm off. Call reach(..., { quiet: true }) and, if it returns > 0.03, set the arm back to relaxed
    (QA Day 9 sullyAisle).
74. mix_real.py's sample-peak alimiter (0.84) lets AAC overshoot to -0.2..-0.7 dBTP. Check true peak on the
    final mp4 (ebur128 peak=true) and fix with pipeline/audio/qa_remix.py (true-peak limiter, TP <= -1) (QA 2/5/6/7/13).
75. Crash/impact fx at full level on top of the narration masks words (Day 5 "when the boat flips over").
    Duck fx at least 6 dB under the voice wherever the voice is on (qa_remix.py --duck 6).
76. A camera placed outside a glass dome/cage (Day 6 turret) puts its frame ribs between lens and face; on the
    hero's name card a rib covered his face. Keep the lens inside the cage, or check the face stays clear all shot.
77. makeIceberg's parent group (sea.bergs) was hidden in the iceberg shot, so only the splash spheres showed
    ("pebbles"). After a set swap, check the group AND the child are visible in that shot (QA Day 3).
78. A glint made from a plain PlaneGeometry with an additive MeshBasicMaterial and no texture renders as a
    white square (Day 13 ring sparkle over her face). Give it a radial/star texture with transparent edges.
79. ffmpeg overlay with enable='between(n,a,b)' to splice re-rendered frames silently kept the OLD frames.
    splice_fix.py now trims and concats the segments and checks the frame count; always look at a spliced frame.
80. A camera that blends (lerp) from a far wide into the hook framing can fly THROUGH a big prop on the way
    (Day 14 end loop went through the whale). Start the wide on the same line as the end framing (pull back
    along it and up) and check a still in the middle of the blend, not only the start and the end.
81. Day 21 voice: the CI aligner (faster-whisper) heard only 103 of 230 words, so words.json was mostly interpolated
    (0.15 s per word, then gaps of 3-4 s) although the voice itself was fine. Check words.json before building: if the
    times look uniform, rebuild it from the voice's own pauses (ffmpeg silencedetect n=-35dB d=0.25: one speech
    segment per sentence; words spread by letter count inside each segment). Day 21 matched 42 of 42 sentences.
    Tool: python3 pipeline/voice/words_from_pauses.py <script.txt> <voice.wav> <out.json> --old <words.json>
    (log-ratio match of phrases to segments; prints each sentence's start next to the old time).
82. Day 21 map shots: a high camera over a finite map board saw its edge running into the dark, and a thin ring drawn at y 0.3 broke into dashes (depth fight at 900 m). Fix: lay a wider low-res land/sea plane under the board (depthWrite off, drawn first), set the light's clear/fog to a sky haze, and draw thin overlay lines (rings, traces) with depthTest off and a width that scales with camera height.
83. Day 3 opening captions: the aligner stretched the first two words to 1.07 s each, so the hook's captions ran up
    to 2 s behind the voice although the word count was right. Check the first 5 s of every words.json against the
    voice's pauses (silencedetect), not only the totals: the hook is where a late caption hurts most.
84. Day 17 closing shots: a shirt held up by its hanger with the hook at chest + 0.32 m put the hook over his mouth
    (he looked like he was biting it). Something held up in front of the body keeps its top below the chin
    (chest + 0.18 m or lower); check the face in every "holds it up" shot.
85. Day 19 boat close-up: a standing man right behind a seated one shows nothing but his wide straw-hat brim above
    the seated man's head, so it reads as a halo or a floating disc. Put a helper beside, not directly behind, the
    subject of a close-up (or hide his hat), and check the top of the head in push-in shots.
86. Day 20 free-fall close-up: the looping speed wisps (small cloud puffs) flew straight through a camera 0.75 m
    from her face, giving three white frames (a flash). Turn the wisps off (or keep them away from the lens) in
    every close shot; check every sky close-up for flicker.
87. Day 22 helm close-up: the hand was aimed at a fixed point where the tiller rests, but the tiller swings, so in
    the close-up his hand floated in the air above the deck. Aim a grip at the moving part itself
    (part.localToWorld(...)) every frame, and check the hand in every close-up where something moves.
88. Day 25 open boat: (a) sitting near the side of a round hull with straight shins, his feet came out under the
    hull; (b) kneeling used the floor height of the boat at rest while the boat heaves, so his boots poked out
    below. Seat people inboard with knees tucked (knee ~2.0), take the floor height from boat.localToWorld every
    frame, and look under every hull in low side shots.
89. Day 28 sloop: he stood on the centre line of the cockpit and the boom (x 0, 1.35 m above the cockpit floor) ran
    through his shoulder. Before standing anyone on a boat, list the spars at body height (boom, tiller, stays) and
    stand them off those lines; look at the back view too.
90. Day 28: two agents re-encoded the same day at once - a builder's SKIP_RENDER re-encode from the frames folder
    wiped a QA splice made minutes earlier. Put fix frames into the day's frames folder as well as splicing, and
    re-check the mp4 after anyone else's re-encode.
91. Days 27/28 (render manager): the builder fixed shots and re-encoded/re-muxed AFTER QA had started (ep27qa/ep28qa
    existed): Day 28's re-encode wiped a QA splice, Day 27's re-mux brought back a too-loud peak. Rule: once a day has
    a qa-log entry or a build/three/epNNqa/ folder, the builder never re-encodes or remixes it; send the fix (file,
    shot, frames) to the QA agent instead. Check for epNNqa before every SKIP_RENDER re-encode.
91. Day 30 rain shot: a craneDown move on a hillside ended under the ground (the crane drops the lens ~0.6 m and the
    path rises toward the cave), showing the underside of the rocks and the cave tube. Start crane moves high enough
    for the ground under the END position, and still the last frames of every crane shot.
92. Day 30 sump: the lens 0.75 m off the diver in a 1.35 m tube plus a sideways slide sat inside the wall for the first
    frames and swept wall rocks over the subject. In tubes and tunnels keep the lens near the centre line and the
    slide small; still the first frames of each shot.
93. Caption sync check only looked at words after a pause in the word times. Where the aligner runs the words on
    without a gap ("number... and", "below. And") but the voice pauses, the caption came up 0.45-0.65 s before the
    voice and no check saw it. Check every caption chunk start (3 words or punctuation) against the voice stem.

## Re-hook remakes + posting (17 Dec) - read before every remake/post
94. Re-hook cut started at Whisper's word start: the first syllable of the cut line ("Jim", "Laura", "Ches-") stayed in
    (Days 4, 8, 9, 10) and the caption showed a stray word. Put cut a/b inside the real pause (10 ms RMS < -45 dB) and move
    the shot boundary with it so no 1-3 frame flash of the cut shot remains.
95. Name card (LOWER) ran into the next shot (Day 5 capsize). Its end must be <= the end of the shot that shows the person.
96. Insert shots framed blindly: camera inside the hull (Day 5 D), moon behind the figure (Day 6 A), object too small /
    chair in the way (Day 7 A), washed-out view (Day 9 A). Still the FIRST, MIDDLE and LAST frame of every insert.
97. remap_sfx.py assumed one file layout; Day 9 had another import, bed loop and beds() signature -> generated sfx was
    wrong until fixed. Always diff the generated sfx_real_epNr.py, end beds with Ve(...), drop events inside cuts.
98. Gemini TTS sometimes returns no audio (finishReason) for long style prompts with quoted lines; keep voice_style
    simple, retry is now built in (gemini_tts.py).
99. Buffer -> YouTube silently did not post Day 2 (IG + TikTok did). Found only because the owner looked. Verify YouTube
    ~10 min after every post; re-queue YouTube only, after owner OK, and have the owner delete the stuck post (duplicate risk).
100. Rendered and queued many days ahead before seeing data (Days 3-10). Owner wants day-by-day: analyse, improve, then
    make the next one. Don't build more than 1 day ahead of the newest analysis.
101. Day 2 (posted 17 Dec, owner screenshot, "SHE WALKS" at ~1:20): at the physio parallel bars Vesna's arms were set
    with fixed angles (armR/armL 0.5, crossR/L -0.35) so her hands floated beside/above the bars instead of holding them
    (src/ep2r2.js shots at 78.5 and 79.9). Owner: "she should take the bars like a real human, dont make that again".
    RULE: whenever someone holds/leans on/pulls something (bars, rails, ropes, railings, wheel, ladder, door, hand of
    another person), drive the hand with IK onto the object: vesB.set({ ikR: <world point ON the bar, at shoulder width,
    moving with her as she walks>, ikL: ..., handR: 'grip', handL: 'grip' }) - person.js already supports ikR/ikL + grip.
    Palm on top of the bar, fingers wrapped under, elbows slightly bent, shoulders over the hands. CHECK: still the first,
    middle and last frame of every shot where a hand touches something, from the camera AND from the side; no gap, no
    hand through the object. Same family as #87 (hand floating above the deck) - this is now a hard check before render.
102. On-screen text going out of the frame (owner 17 Dec: "sometimes its out of the window"): name cards (LOWER) in most
    scenes are NOT scaled to fit (only captions and title cards are), and the subtitle line never is. Run
    pipeline/three/check_text_fit.py on every scene before rendering; keep every box inside x 40..1040 and name cards
    clear of the Shorts buttons on the right (x < ~940 at 60-90 % height).
103. Frozen shots (owner 17 Dec, Day 2 "SAME AIRLINE" screenshot: "here its not animated"): a person held one pose for
    the whole shot (only a slow camera push), e.g. Day 2 the clerk/Vesna at the desk, Day 3 Violet standing on deck,
    the nurse, the lifeboat crew sitting still while "another lifeboat pulls her out". RULE for every video from Day 3 on:
    every shot with a person has visible body motion, not just the camera: a gesture, head turn, walk, lean, wave,
    breath/nod, or an action that matches the line ("pulls her out" = people actually pulling). CHECK: per shot, first /
    middle / last frame side by side (sheet) - the pose must change; plus pipeline/three/check_motion.py for frozen
    pictures. Day 3 v3 fixed: baby held with IK + rocking, woman's hands on the bundle when she grabs it, nurse stops and
    clasps her hands, two sailors (real rigs) lean over the side and grip her wrists, smile/turn close-up, wave, proud
    stance, lean-in at "Tell me below".
104. Day 2 captions ran out of the frame (12 lines, e.g. "High over Czechoslovakia" 1455 px): ep2r2.js had no 980 px
    fit for captions. pipeline/three/check_text_fit.py now finds this; Days 3-10 scenes pass. Run it on every scene.
105. Owner wants to SEE each video before it is queued ("Make from now day by day from day 3 so i can correct on time").
    Send the finished posting file to the owner first, queue only after their OK.

## 106. Main character placed on a boat seat that an extra already uses (Day 3 v4, owner 18 Dec "bugs with the boats")
- inBoat(vioN, b, 2, 1) put Violet exactly on extra #1 of sea.boats[0] (extras sit at x = +-beam*0.22, seats 1-3): two bodies inside each other.
- Fix: clearAround(b, person, r) hides extras within r (and on her side for the jump), restored + rotation reset in renderAt.
- Rule: every time a main person goes into a boat/bench/row with extras, render a TOP-DOWN debug still once and check overlaps.

## 107. Jump/dive offsets in WORLD space on a rotated boat (Day 3 v4, owner: "when she jumps off it's also bugging")
- She started on the far side (local -x) and flew by a world offset (-2.4, -1.4) straight through the hull, then lay on the rail.
- Fix: whole move in boat-local space: seat -> stand on the near gunwale -> arc out over the side -> under the surface; forward dive
  pitch is POSITIVE rx with place() (negative = falls backward). Check 4 stills across the move before rendering.

## 108. Music bed still too quiet (owner 18 Dec "music can be a bit louder")
- v4 at -29 LUFS (14 dB under the voice) was still too soft on a phone. Now -26 LUFS (11 dB under). Keep 10-12 dB under the voice.

## 109. Lifeboats slid sideways (owner 18 Dec "the lifeboat was also going sideways somewhere at the end")
- Three shots (Carpathia rescue, drift toward the propellers, the D re-hook) moved boats in x/z with a fixed heading, so they
  slid 26-95 degrees off their own length. Boat forward axis is local z: bow = -(sin ry, cos ry), stern = +(sin ry, cos ry).
- Fix: move every boat along its own axis: pos += (sin ry, cos ry) * dist (or set ry from the direction it travels).
  Rowed boats go bow-first; a boat being pulled can drift stern-first. Check: any shot where a boat or ship moves, compare
  the move direction with the heading before rendering.

## 110. Narration too dry (owner 18 Dec: "remake day 3 with a voice that has more life and more emotion because it's dry")
- The Gemini style prompt asked for a "calm, slightly rough storyteller ... steady, brisk pace". Calm = flat.
- Fix (every video from now on): emotional storyteller style prompt that names the feeling per story beat (wonder, rising
  tension, hushed shock, relief, warm admiration), "vary pace and pitch like a real person telling a friend, never monotone",
  brisk ~2.8 words/s, short breaths, quick beat before twists. Template: LittleEpicShorts episodes/luck-03-v6a/shots.json.
- Make 2-3 takes (different voices) in one go, tighten pauses with pipeline/three/revoice.py prep (hook <= 0.4 s, rest <= 0.7 s)
  and send the owner a short A/B clip. A finished video can be re-voiced WITHOUT re-cutting: revoice.py map writes a time
  map from the old to the new word list (scene ep3r6.js + sound sfx_real_ep3r6.py use it).

## LF1 scene build (18 Dec)
- A camera placed "in front of" a face in a two-person shot often sits right behind the other person's head. For two-shots
  put the camera off the line between the two faces (side or 3/4), never on it.
- Helmets/hats built as near-half spheres cover the eyes at the head's scale. Keep the shell above the brow and tilt it back.
- Close-ups of gloved hands look wrong in this style (glove + bare fingers). Use medium shots for hand actions.
- Long-form timing: never key shots on a fraction of a script line; key on the exact sentence.
- Headwear in person-based rigs: attach at the head CENTRE (head pivot + 0.17), not the neck/head pivot. Checked by a contact sheet, never by guessing offsets.
- Two-shot of a sitting + kneeling pair: the faces are almost on one vertical line, so a 'perpendicular to the faces' camera is unreliable. Use the sitting person's side (camFace side offset) and check both sides with a 1-frame test (--times).
- A still review only shows the middle frame, so a frozen person passes it. Run the pose check (pipeline/three/pose_sheets.py: start | middle | end per shot) before every full render. LF1 had ~25 near-frozen person shots (seat, hanging, ledge, knot, two-shots). Fixed with a life layer in person.js (breathing + head drift, on by default in luck_base episodes) and a real action per line (strain, swing, climb-and-slip, walk, gesture).
- Buffer -> YouTube failed or stalled twice (Day 2 needed a re-queue at 19:15; Day 3 v6 missing at 19:44 on 18 Dec). Check
  that the Short is live at ~19:10 UTC every posting day, not only at the 20:43 Brussels analytics run.

- 18 Dec: LF1 voice run at 16:50 UTC died on the Gemini free daily quota after 4 of 9 chunks, and the chunks were lost
  (job killed by its timeout during 429 retries, so no release). Fix: script in 4 big chunks (~270-550 words each,
  keep each under ~4 min of audio), each chunk saved with its request text (chunk_NN.txt), release always uploads them,
  the run stops at once on a PerDay 429, and voice.yml takes `resume=<release tag>` to reuse finished chunks.
  Quota resets at midnight Pacific (08:00 UTC). Count requests per day: Shorts voice runs share the same quota.
- 18 Dec LF1 voice: a style prompt with "about 2.6 words per second ... never long pauses" made Gemini rush (part 4 at
  188 wpm, total stuck at 9:28 even after adding 126 words). Nothing was dropped (checked with the new asr.yml
  transcript diff). Fix: "Unhurried: about 2.3 words per second ... real dramatic pause before each twist" -> part 1
  went 136 s -> 183 s. Always check words-per-minute per chunk (150 is right, 180+ is rushed) and run asr.yml.
  Gemini can also hang for 5 min (read timeout): the script now retries timeouts. voice.yml keep=2,3 keeps good parts.
- 18 Dec: Day 1 opened with 14 s of setup (date, name, age, job) after the hook: weakest part of its retention curve
  (relative 0.54). Never put a CV between the hook and the first action.
- 18 Dec: three long-form voice runs used the whole free Gemini TTS day, so the Day 4 re-voice had to wait until 08:00
  UTC. Daily Shorts voice comes FIRST each day; long-form re-voices only after the day's Short is voiced.
- 19 Dec: a detached (setsid nohup) render does NOT survive a container restart while the session is idle; it died
  2 min after the turn ended. Long renders run as tracked background tasks, resumable, and get checked.
- 19 Dec 18:27 UTC: queued Day 4 with a 180 MB file -> all 3 Buffer adds gave "Process exited" (same as Day 2 on 16 Dec
  with 225 MB). The lesson "keep Buffer/Zapier posting files under ~100 MB (7 Mbps max)" was in after-31-plan.md but not
  in the posting checklist. Rule: posting copy = crf 18 -maxrate 7M -bufsize 14M, check size < 100 MB BEFORE the Drive upload.

- 29 Dec ~16:00Z: owner calls the flat kit look "the old style". New Year, dog film, bag were made in it although The Wrong Car (2.5D) was the approved look. MISTAKE: I kept "old style = channel default" from 27 Dec after he had moved on to 2.5D. FIX: OWNER-STYLE.md, compare picture + script before sending.
- 2.5D: before every final render look at shoulders, hips and hands at 2x zoom. Ballet had sleeves torn loose under the shoulder cap; small in old Shorts, big in close shots.
- 2 Jan, owner on the shirt video (screenshot of the classroom): "The arms are wrong, just fix that." The elbows bent UP. Cause: the Dark Parable kit bends the elbow the wrong way (joint(..., -1) in person()), so every person in that style had it, the red line video too. I had looked at the sheet and missed it. FIX: see OWNER-STYLE.md section 5.
