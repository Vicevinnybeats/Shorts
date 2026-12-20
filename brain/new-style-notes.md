# New style: notes from the owner's pasted prompts (2026-12-10/11)

Status: COLLECTING. Do not analyse, plan or render until the owner pastes the last prompt and says go.
Then first give the owner a "what's best to use" overview, and stop.

## Keep from before
- Same series and stories ("Unbelievable Luck", true stories, survivor = hero). Use the examples below
  only as method, NOT their story (boat / pilothouse is just the example).
- No Warden AI skill, no "Skill provided by Warden AI" credit.
- Free only, no credit card, nothing published without the owner's OK.

## Owner wishes (verbatim-ish)
- 2.5D, maybe with Blender, and CONSTANT camera movement.
- Open and closed loops to keep people hooked (open a question, pay it off later; keep one open at all times).
- Rescan the Zelva Studio shorts (videos + scripts) with the rea-video reverse-engineering tool
  (github.com/JuneYaooo/rea-video, available here as the `rea-video` skill), using the lists below.
- Pick a NEW colour theme that matches Zelva's look but is our own (study Zelva colour schemes first).
- Find a free image tool that runs on our own machines (not a paid cloud), and a free video model
  (owner asked about "Seedance 2.5" and "Nano Banana 3" - check if really free; do not assume).
- "Install cinemap" (not found yet as of 2026-12-11; ask the owner for the link).

## Prompt method (from the slides)
1. Words for the video model ("FL04"): "Lens about 32 mm, shallow depth of field like f/2.8, focus on his
   hands, then on his eyes, then on the pilothouse window."
2. The camera itself = Blender (works like a real camera, held on every frame): focal 32 mm, f/2.8,
   focus hands > eyes > window.
3. Storyboard method (PJ Ace, @pjaccetturo): storyboard = the comic-strip plan of a film.
   "Several moves, one go." Fly-through test: push in, circle, pull back, dive through.
4. Example video prompt:
   CAMERA STYLE. One continuous flight ... matching @video1 beat for beat, fast from the very first frame,
   curving, changing direction without ever stopping. Lens about 32 mm, shallow depth of field like f/2.8,
   focus on his hands, then on his eyes, then on the pilothouse window.
   STORYBOARD. A the bollard slides off the lens, B low beside his coiling hands, C round behind him,
   D round to his right as he looks up, E rise along his eyeline, F rush into the dark window,
   G dark glass fills the frame.
5. Pipeline of agents/folders: SCRIPT WRITER -> IMAGE PROMPTER -> VIDEO PROMPTER -> EDITOR
   (your script -> draft ...).
6. Knowledge files: characters.md, backgrounds.md, camera.md, movement.md.
7. Analysis list (how to study a reference short):
   01 4 Shorts -> 2 pictures / second
   02 write the second on each picture
   03 list every camera move
   04 every gesture, every background
   05 2-3 examples + the exact second
8. Camera moves seen in Zelva shorts:
   01 push in to the face  02 pull back, he walks  03 circle: back -> face
   04 slide along faces    05 ground level, look up  06 follow the fall
9. Script rules:
   01 paradox title + 1 emoji  02 action in sentence 1  03 ~7 words per sentence
   04 time markers (Day 30 . Day 60 . Day 80)  05 last line answers the title
10. Expressions: "copy Zelva" in the prompt gives much stronger faces (huge open mouths, teeth,
    tears, side-eye, wide white eyes, freckles/blush) than without. (Text style only; never feed
    Zelva frames to the models.)

## Checked 2026-12-11: Nano Banana 3 (released ~2026-12-08)
- Gemini API: NO free tier (paid only, ~$0.034/1K image, $0.05/2K). Needs billing = card -> not usable.
- Free only by hand in the Gemini app (no API, no automation, unknown daily limit). Blog sources, not Google's page.

## 2026-12-13 owner: back to Zelva-type videos, three.js only, no server render
- Wants 2.5D characters, blurry camera on zooms (DOF + zoom blur), camera ALWAYS moving, using the moves list above.
- Build: pipeline/three (cut-out layered characters drawn in code, toon 3D sets, own DOF/zoom-blur post),
  frames recorded locally in headless Chromium, voice = Gemini via .github/workflows/voice.yml (draft release).
- Script skills installed from skills.sh (vercel-labs/skills CLI): short-form-video, youtube-scriptwriting,
  storytelling-hooks (in LittleEpicShorts/.claude/skills). Use them for every script: 3 hook layers, open-loop
  table, rehook ~40 s, bookend + sentence loop. Day 1 draft: episodes/luck-01-three/full-script.md (needs OK).

## 19 Dec ~19:30 UTC owner: "can you make for day 5 another style of filming and animation a complete new look from those
## github repos i sended?" (after approving Day 4 with the Qwen voice)
- Picked nocodehack/animation-engine (Apache-2.0, Python + ModernGL): glossy toy-like 3D, round "bean" characters with a
  strong rim light, deep colours, Fredoka captions at 68% height. Runs here on CPU (Mesa llvmpipe under xvfb-run).
  cartoon-shorts-kit (flat 2D card characters) needs Remotion + Poly Haven textures (host blocked) -> not used.
- The engine is winter-themed (snow, pines); sets for other stories are built from boxes/balls with its fixed paint
  numbers (32 red, 35 navy, 31 cream, 34 lit window, 46 warm light, 48 brass, 49 water, 8 dark for hair).
- Character lessons: the bald "plain" head under the cyan night rim reads like a glass helmet -> give short hair
  (dark ball cap on the skull). Head centre is 2.86 units above the feet; caption band is 68% down -> keep faces in the
  upper half. In a vertical frame two people side by side never fit: use over-the-shoulder / depth staging.
- Day 5 = Harrison Okene, episodes/luck-05-ae (script with the 2 true re-hooks inside, "He prays" dropped: not in the
  facts file). Qwen voice 100.8 s, 232/232 words, longest pause 0.5 s (release qwen-luck-05-ae-7).
- Phase 1 = 10.7 s style test (pocket / sinking / hand grab / deck / tug) -> send to owner -> full Day 5 only after OK.
- Workflow fix: the pause-cap line read shots.json even when qwen.json had pause_cap (crash for new episodes).

## 19 Dec 19:40 UTC - Day 5 style test rendered (phase 1)
- animation-engine preview 1080x1920, 10.7 s, 9.9 MB, -14.5 LUFS, render took ~70 min CPU (llvmpipe).
- File: LittleEpicShorts/build/share/luck-05-style-test-ae.mp4, sent to owner.
- Good: clean toy-3D look, readable caption, warm dawn deck shot, sinking tug reads well.
- Weak: diver helmet in the hand shot is a big yellow blob filling the corner, hands barely visible;
  the pocket shot reads dark. Fix both before the full Day 5 if the owner likes the look.
- Speed: ~6.5 min CPU per second of video at preview -> a 100 s Short is ~11 h. Full Day 5 needs draft-quality
  checks first and probably a lighter shadow setting or CI rendering.

## 19 Dec ~21:05 UTC owner: "Keep the old look but make a totally new one look for now for day 5 to test out"
- Read as: the ink look stays the main style; Day 5 is a full test in the animation-engine look.
- Full Day 5 scene: LittleEpicShorts pipeline/ae/stories/okene_full/scene.py, 41 shots on the Qwen voice (scene time =
  voice time), dispatch per shot via m.shot. Sound: pipeline/three/sfx_real_ep5ae.py (music -25.9 LUFS stem).
- Lessons from 3 still passes (one still per shot, then 77 dense stills):
  - Camera behind the character = no face. Put the camera on the side the character faces (rot(yaw) maps +Z to
    (sin yaw, 0, cos yaw)); check the horizontal FOV: vertical 44 deg gives only ~26 deg wide in 9:16.
  - Cameras outside a room's walls give a grey frame (fourfeet, found): keep the eye inside the room box.
  - Diver helmet: a ball shell behind the face + a smooth torus ring (lathe) reads as a helmet; 44 small balls read as a
    caterpillar; a ball over the whole head reads as a yellow blob.
  - Swimmers: lean 1.25-1.3 and nod about -0.15 (face forward); nod > 0 makes them stare at the floor.
  - walk() needs LOCAL time (t - shot start) or the walker is 100 units away.
  - Hands meeting: keep the diver's helmet under the water line (o.y -1.2) so only the arm comes up.
- Render: llvmpipe ~3.3 s per 1080x1920 frame -> ~2.8 h for 101 s. Background tasks stop at 2 h, so render per shot
  (pipeline/ae/render_shots.sh 1 20, then 21 41) and join.

## 19 Dec 23:10 UTC: cartoon-shorts-kit (WinkLore) now runs here
- Owner asked for "a new style that doesn't make errors" from the repos they sent.
- Blocked hosts (polyhaven.com, remotion.media) worked around:
  - Skies + linen texture: procedural stand-ins made by scratchpad/tools/make_csk_assets.py (gradient HDR skies, noise weave). Same filenames the kit expects, no kit code changed.
  - Browser: the system chrome-headless-shell (/opt/pw-browsers/chromium_headless_shell-1243/...) via --browser-executable, with --gl=swangle (CPU WebGL).
- `npm run check` on the example: RESULT: PASS (planted feet 0.0 mm slide, clearances, camera).
- Speed: ~2.5-3 s per 1080x1920 frame on 4 cores (shared with the Day 5 render). A 70 s short ≈ 2100 frames ≈ 1.5-1.8 h.
- Look: flat 2D "card" characters (face always to camera) with outlines, in a painted 3D world, word-by-word captions built in. Very clean, kid-cartoon tone.
- Fit for true survival stories: the look is light/comic; survivor stories would need the calmer acting and no gags. To discuss with owner.

## 20 Dec: "Cartoon Shorts Kit" by @Bruceisrich (bruce-stickstyle.pages.dev)
- The site only unlocks in the browser after you paste a link to one of his X posts (not his profile), in the same tab.
  The ZIP itself is a static file: assets/ricksclips-style-kit.zip (23.6 MB). Downloaded into scratchpad (never committed:
  it holds study frames of other channels' videos).
- Contents: "Ricks Clips Style Kit" by @caesarscales, MIT. 2D canvas bean-head character cards in a 3D three.js world
  (ink, depth blur, grade), Blender/EEVEE set builder (needs a GPU), rulebook, script/hook guides, a measured study of
  19 Ricks Clips videos, and a set-quality study (Celyxi) about detailed sets.
- Swaps needed for our rules: ElevenLabs voice (paid) -> our free Qwen voice; Blender EEVEE (GPU) -> its three.js path.

## Ricks Clips / Bruce stick-style kit (20 Dec)
- three.js world + 2D canvas character cards, ink + DOF post. Runs headless here with playwright at ~1.7-2.1 s/frame (a 94 s Short = ~1.5 h).
- Patch: render.mjs must load playwright via createRequire and the absolute /opt/node-tools path.
- Built-in captions.py reads our words.json format directly.

## 20 Dec: "Zelva Style Kit" by @nicoovance (zelva-kit.pages.dev, MIT)
- Unlock page like the Bruce kit; the ZIP is a static file nico-zelva-kit.zip (23 MB). Host added to the environment allowlist.
- Contents: SKILL/RULEBOOK/STYLE_BIBLE measured from 14 Zelva videos, camera method, captions.py (Poppins ExtraBold #EEC10C
  at 80% height, 2-3 word chunks), SFX rules; study frames of Zelva videos (private, never commit).
- Its pipeline is paid: Higgsfield (GPT Image 2.6, Nano Banana 3, HappyWan clips) + ElevenLabs. Not allowed here.
- Free adaptation used for Day 5: the Ricks-kit three.js world + new zrick() Zelva caricature drawer + grade + kit captions.
