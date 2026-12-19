# Tools research 19 Dec 2026 (owner: "do a deep research for tools or skill that could help fixing that ... and a better free voice")
Problems from the lf01 review (feedback.md 19 Dec): bodies clip into slopes, rope through the head, camera inside the
mountain, arm through the face, flat-looking slopes, gliding feet (walk + crawl), broken-looking fall, boring voice at the end.
No ready-made skill for this was found (skills search empty); the installed threejs-animation / threejs-interaction /
shot-director skills cover the theory. The fixes are code tools we add to our own engine + an automatic QA.

## A. Picture: tools (all free, open source)
1. three-mesh-bvh (MIT) - fast raycast/shapecast against any mesh. Use for: snap every foot/knee/hand to the real
   surface; push bodies out of the slope; keep the camera outside geometry (ray from subject to camera); detect a rope
   or prop going through a head. https://github.com/gkjohnson/three-mesh-bvh
2. Foot locking + leg IK (technique, Vulkan foot-placement tutorial; three.js forum "Procedural Leg IK + Rapier"):
   during stance a foot is PINNED to the ground; the step length/frequency comes from the distance the body travels, so
   feet can't glide. Same for hands and knees in a crawl. We already have reach() IK for hands: extend it to feet.
3. Real motion clips: Quaternius Universal Animation Library 1 + 2 (CC0, glTF, 250+ clips incl. crawl, climb, death
   falls, push, sit). Needs a small adapter from their humanoid rig to our person.js joints.
   Text-to-motion (for moves no library has): NVIDIA Kimodo (code Apache-2.0, text -> BVH; weights under NVIDIA model
   licences + a gated 8B text encoder: check licence + GPU on Kaggle first); Tencent HY-Motion 1.0 (needs 24-26 GB
   VRAM: too big for free Kaggle). Clips are baked once, then played in the render (no GPU at render time).
4. Falls and ropes: Rapier (Apache-2.0, WASM) ragdoll baked once per shot and played back; ropes as a Verlet chain
   with sphere colliders on head/body (simple, deterministic) or Rapier rope joints.
5. Automatic geometry QA (new script, our own): render-time debug pass that flags per frame: joints below the terrain
   or inside a mesh, camera inside geometry, rope/prop segments through the head/torso spheres, forearm through
   head/torso, foot speed while in contact (sliding). It prints shot + time like check_motion.py.
6. Slopes: shot rule - every slope shot shows the incline against something level (horizon, a person standing
   upright, a rope line) and the camera is never pitched to the slope's own angle.

## B. Voice: free options (Gemini TTS risk: forum reports in Nov 2026 the free tier of newer Gemini TTS models was cut
to ~10 requests/day and 2.5-preview TTS has a shutdown date; we already lost a day to the quota)
| Model | Licence | Why | Where it can run free |
|---|---|---|---|
| Qwen3-TTS 1.7B VoiceDesign (Alibaba, Jan 2026) | Apache-2.0 | voice + emotion from a text instruction ("suspenseful narrator, slow build, relief at the end"), per line | Kaggle GPU (CPU too slow for 1.7B) |
| Chatterbox / Chatterbox Turbo (Resemble AI) | MIT | one "exaggeration" knob from flat to dramatic, strong in blind tests (vendor numbers) | Kaggle GPU |
| Kokoro-82M | Apache-2.0 | very fast on CPU, clean but calm (less emotion) | GitHub Actions CPU |
| Dia (Nari Labs), Orpheus (Canopy) | Apache-2.0 | expressive, tags like (sighs) | Kaggle GPU |
| Avoid: XTTS-v2, F5-TTS, Fish Speech (non-commercial weights), ElevenLabs (credits) |
"Boring at the end" is partly ours: lf01 parts 1 and 4 used the calm "unhurried 2.3 w/s" style. Fix with any model:
voice per scene/paragraph with its own emotion instruction (tension, relief, awe) instead of one style for 10 minutes.
Plan: same test passage (lf01 ending + a Day 4 hook) in Qwen3-TTS VoiceDesign, Chatterbox and Gemini Fenrir -> owner
picks by ear -> new voice workflow (Kaggle) with per-paragraph emotion.

Sources: three-mesh-bvh README; discourse.threejs.org (procedural leg IK + Rapier, ragdoll with rapier); docs.vulkan.org
foot placement; quaternius.com UAL 1/2; arxiv 2603.15546 (Kimodo), 2512.23464 (HY-Motion); resemble.ai Chatterbox;
huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice (apache-2.0); bentoml/micdrop/beam TTS 2026 lists;
discuss.ai.google.dev Gemini TTS free quota thread (Nov 2026).

## Owner-suggested repos (evaluated 19 Dec, read-only, no code run)
- WinkLore/cartoon-shorts-kit (MIT, credits Mr omi): very useful. Port into our three.js engine, with credit:
  contacts checker (hand <=1 cm and never 3 mm inside, planted feet do not slide, >=3 cm air between bodies/props),
  camera checker (NaN, cuts, still %, roll, FOV), stepWalk with planted feet, ik2 two-bone IK, catenary rope,
  references/known_errors.md. Do NOT adopt its Remotion + 2D card-character pipeline (different look).
- nocodehack/animation-engine (Apache-2.0): Python/ModernGL engine, voice via ElevenLabs (paid). Not worth switching.
  Borrow ideas only: foot slip < 2 px on screen while the camera moves, camera-jerk spikes, review question
  "where does the picture stop keeping up with the story?".
