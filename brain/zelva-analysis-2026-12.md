# Zelva Studio analysis, 2026-12-11 (rea-video + 2-fps timestamped frame grids)

Sources: 3 Zelva shorts kept ONLY in the session scratchpad (desert-mine divers 105 s, sultan/dogs advisor 90 s,
Pistol Pete 1 of 3 still processing) + 4 Zelva scripts + earlier notes on "22 orphans" and "flowers for blind wife".
Private study material: never upload, commit or feed Zelva frames to a model. Text notes only.
rea-video ran without a VLM (no key); I reviewed the frames myself. Its "AI vs 3D" label is low-confidence (0.41).

## Picture
- Look: 2D ink characters with hatching + riso/grain texture; sets often look like toon-shaded 3D (mine tower, train,
  tunnels in "divers") => it is a 2.5D/3D-world-with-2D-characters look. Camera ALWAYS moves (no still frames).
- Shots: ~45-55 per 90-105 s => a new view every ~1.8-2.2 s. Scene detector: 50-85 cut/motion events per video.
- Colours (k-means over the whole video):
  divers  #1f2737 navy 22%, #0a0d11 black 18%, #344457, #714439 brown, #e7987f salmon skin, #99bbd2 pale sky, #d06e47 orange
  sultan  #325573, #3f69b1 cobalt, #da7881 pink skin, #094aa1 deep blue, #de6b47 orange-red, #e7b555 mustard
  Pistol  #2c2a37, #374976, #e39a86 salmon, #c27d44 ochre, #98adcf, #4277b9
  => Zelva formula: one COOL dark base (navy/cobalt) + WARM salmon-pink skin as the brightest thing + one orange and one
  yellow accent. One palette per scene (desert coral+sky, underwater teal, interior lavender+pink window light).
- Captions: 1-4 words, mustard yellow, heavy rounded sans, dark soft shadow, ~78 % down. Text cards for numbers
  ("1000ft under").

## Camera moves seen (with seconds)
- divers: 0-3 s medium on the miner tapping in water (start INSIDE the peak moment); 3-4.5 s dive down the shaft
  (follow the fall); 5-8 s ground-level look up the tower + crane up; 8-9.5 s slide along faces -> push in to the boss's
  face; 14-17 s pull back from face to tiny figure in black; 23-25 s low angle on miners hammering; 37-42 s
  over-the-shoulder kid -> boss reaction ECU; 45-49 s slide along a row of divers to Hoover, push in; 57-59.5 s high
  wide train then low rush past; 62-65 s descend underwater with the diver; 81-88 s faces at waterline, camera AT
  water level; 96.5 s face lit from above "he sees the sky" (pull up into the light); ends on lantern raised.
- sultan: 0-1 s dragged towards camera; 1.5 s dog leaps AT the lens; 2-4 s low angle up the pit wall; 4.5 s
  over-the-shoulder to the sultan far away; 5.5-7 s symmetrical push in; 9.5 s ECU eye side-glance; 12.5 s whip pan
  between two faces; 25.5 s top-down on the gold chest; 39-44 s camera circles the old man with the dogs; 47-49.5 s
  arms-wide hero shot through dog backs; 51.5-54 s huge crane over the arena; 58-60 s dogs rush AT the camera;
  62-63 s top-down spin with dogs around him; 66.5 s sultan ECU eyes popping; 88-90 s walking towards camera with dogs.
- Moves list (= owner's slide): push in to face, pull back while he walks, circle back->face, slide along faces,
  ground level looking up, follow the fall. Plus: whip pan face-to-face, top-down spin, things rushing AT the lens.

## Faces and gestures
- Reaction close-up after every story beat (boss, kid, sultan, dog keeper). ECU of eyes for suspicion / shock.
- Big gestures: fist raised, finger raised ("one thing"), hands on face, arms wide, coins pushed with both hands,
  lantern held up. Expressions very strong (eyes popping, teeth, side-eye) — "copy Zelva" level.

## Sound
- One male narrator (~128 Hz, ~94 % of the time) + DIFFERENT short voices for quoted lines (sultan, advisor, kid,
  neighbour). => Gemini TTS multi-speaker can do this for free.
- 28-35 SFX hits per video, many ON cuts (whoosh, splash, tap, crowd). Music quiet / almost absent; swells at the end.

## Script and loops (from 4 scripts + transcripts)
- 250-295 words, ~2.7 words/s, ~7 words per sentence. First sentence = action in the peak moment, present tense.
- Open loops: "So, what's in the bottle?" (closed ~25 s later), "everyone thinks he's dead" -> "tap tap tap. He's
  alive" (~15 s), "Give me 10 days" (why? closed at day 11), "Two down, four to go" counters keep a loop open all
  the way. Time markers: "Day six. Day nine. After 206 hours" / "Day 11".
- A surprising real fact mid-video re-hooks ("Herbert Hoover. Yes, the future president").
- Last line closes the title's question with irony ("I'm going back to the mine", "The real gold wasn't in the river",
  "he lets every one of them go free").
