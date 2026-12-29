> **NEWEST STYLE RULE: brain/OWNER-STYLE.md (29 Dec, 2.5D look of The Wrong Car + the two pasted scripts). It wins over everything older in this file.**

# Style decisions

| Date | Decision | Why |
|---|---|---|
| 2026-11-13 | Look engine = the skill's `templates/bridge` (ink pass, lens blur, grade, toon cards, painted textures), fetched fresh each run | Owner's choice of visual style; repo stays small |
| 2026-11-13 | Captions: Montserrat 900 (bundled, OFL), uppercase, 1-3 word phrases, active word yellow #ffd93b, white text, 14 px dark outline, at 66 % height | Owner wants bold captions readable on a phone; skill's own rule "no captions" does NOT apply to this channel |
| 2026-11-13 | Narrator engine: Kokoro (Apache-2.0). Voice: pending owner pick from health/voice/ (am_michael, bm_george, am_fenrir, af_heart) | VoiceStudio's OmniVoice model is non-commercial; Kokoro is free for commercial use and fast on CPU |
| 2026-11-14 | Render budget profile: 3D buffer 540x960 (dpr 0.5) stretched to 1080x1920, captions full-res page text; ink pass on; lens blur = one 28-tap gather fed by the ink pass depth (no MSAA); bloom off by default; shadow map 1024 | Full skill look measured 46 s/frame; budget profile 5.8 s/frame (4 CPUs) - fits the free minutes |
| 2026-11-14 | Captions at 76 % height, wrap to two lines, 78-108 px | Clear of the subject and of the YouTube/IG buttons |
| 2026-11-14 | Push-in = lens narrowing (creep), never camera travel | Camera travel toward a far look point flew through the subject |
| 2026-11-14 | First episode: Tiny World "The Sugar Road" (ant-kitchen), narrator Kokoro am_michael (owner has not picked a voice yet) | Owner asked for one video to see the look |
| 2026-11-14 | 2.5D engine (src/engine25): DOM/SVG depth layers + parallax camera (snap zoom, pans, push-ins, whip, pull-out, impact kick), overlay lighting (grade, floodlight beams, key-light pool, vignette, flash), speed lines instead of motion blur | 0.49 s/frame at 1080x1920 on 4 CPUs (vs 5.8 s budget 3D, 46 s full 3D); owner wants fast renders and better camera/light |
| 2026-11-14 | 2.5D characters (library/characters25): skill-style bean heads, plum ink, stick limbs; front-view poses symmetric, profile flag for runs/dives; crowd from simplified figures with distance fade | Skill look adapted to 2.5D |
| 2026-11-14 | 2.5D speed rules: crowd drawn once per pose into a cached image (CrowdImg); lighting overlays without CSS blend modes; render with --concurrency=2 and 6 chunks for 2.5D | First 2.5D render ran 2.2-3 s/frame on the 2-CPU runner (0.49 locally) |
| 2026-11-14 | Animation polish: breathing + arm sway on idle characters, run cycle with knee lift + arm pump + body bob, kick wind-up, diving arcs with 2 ghost trail copies + grass burst, squash on catch, 7-frame crossfade only where the place changes, captions at 80 % height | Owner: "make good animations" |
| 2026-11-15 | Owner: "forget video 1, keep the style you're making now". The 3D style (ant-kitchen test, WebGL/swangle) is retired; every video is the current 2.5D look (style-bible.md, team build, swiftshader renders) | Owner choice |

## 2026-12-14 Ink-painted characters (owner: "i prefer ink painted characters so remake them all")
- Code: pipeline/three/src/toon.js INK_U + INK_PRESETS + setInk(); every person.js part is a character part (char:1).
  Switch: `node record.mjs ... --ink off|A|B|C`, URL `?ink=`, default INK_DEFAULT = 'B'. Sets keep the toon look.
- B (default, strong, Zelva-like): warm ink contour 2.6x, wobbly (noise on local position, stable on the object) and
  thicker on the shadow side; light paper fills (shadow lifted 70 %) so hatching carries the shadow; diagonal hatching
  from the terminator, cross-hatch in the core shadow (10 px spacing at 1080 wide, 2.6 px pen); skin hatched only
  along the light/shadow turn (a face fully in shadow stays clean); paper wash + riso grain.
- A (subtle): 1.45x outline, single light hatching. C (painterly wash): watercolour mottling + pigment pooling at
  edges, soft bands, sparse hatching (reads blotchy on skin; not recommended).
- Hatching is screen-space but anchored to each part's projected origin, so lines travel with the body (no
  "shower door" swimming) and keep a constant pen width on screen.
- Cost: no measurable change per frame (stills 1.8-2.2 s for off/A/B/C alike).
- Test: pipeline/three/inktest.mjs renders the same stills in several styles; sheets in the session scratchpad
  (ink/compare_*.jpg). Known limits: dark clothes and dark skin show little hatching (dark-on-dark); box-shaped props
  can show a slightly detached lower stroke (sketchy, acceptable).

## 2026-12-14 owner picked ink style B (strong)
- "B strong is good". B is the default for every episode (record.mjs --ink B).
- Next: hands, clothing, feet and legs in the Zelva way but with our own characters (zelva-characters.md).

## 2026-12-15 Zelva body parts on our characters (person.js, code commit 333d4ed)
- Hands: palm + 4 two-segment fingers + thumb, nails and a knuckle line, ~0.54 head long. Poses relax/open/flat/grip/
  fist/point with set({ handR: 'point', handL: 'fist' }). Default: grip while reach() holds something or a briefcase
  is carried, relax otherwise. Use 'point' with point(), 'open' for surprise, 'flat' on a table, 'fist' for anger/fear.
- Limbs are tapered lathe shapes; ink crease lines at elbow, waist, knee and ankle; cuffs, trouser hems, shirt placket,
  jacket opening, lapels and pocket flaps. Shoes are rounded uppers on flat dark soles; `boots: true` gives boots.
- Faces, heads, hair, colours, presets and the skeleton are unchanged, so reach() and sitOn() work as before.
- QA: `inktest.mjs <out> "handtest:0.5,3.5,5.5,6.5,7.5" --styles B` shows hand poses close up and every body.
- Cost: about 1.03x per frame (A/B: 12.7 s vs 13.0 s for the same 7 style-B stills).
