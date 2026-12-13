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
