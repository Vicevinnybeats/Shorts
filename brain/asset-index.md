# Asset index

Filled in Phase 1 from `/library/index.json` (characters x emotions, environments, objects, textures, camera moves,
lighting presets, audio moods). Each entry also records which episodes used it, so videos never look the same.

## environments25/army.tsx (episode gta-army, 2026-11-20) - generic military office, park run, university gym
No real insignia, logos, flags or unit badges anywhere (wording rule in episodes/gta-army/RESEARCH.md).
- `ARMY` palette (office beige/olive, steel desk, gold pass, sunrise park, gym maroon/gold, audio player).
- `CounselorOffice({ f })` full 1080x1920 backdrop (cached): beige wall + olive wainscot, window with half-lowered
  blinds, corkboard with blank forms + sticky note, big NOV wall calendar, filing cabinet, potted plant, ceiling light,
  live wall clock (f). Floor line y 1250; floor calm in y 1440-1640.
- `Desk({ x, y, scale })` steel desk front (x centre, y floor, 760 wide); `DESK_TOP = 180` (top height, x scale).
  Seating: `SEATED_POSE` + `seatedY(deskY, scale)`; draw the Person (shadow 0) BEFORE the Desk.
- `Contract({ x, y, scale, signed 0..1, label = "CONTRACT" })` 440x580 sheet centred; signature draws on.
  `SIGN_END`, `contractSignPoint(t)` give the pen-tip position in Contract-local units.
- `Pen({ x, y, rot = 30, scale })` ballpoint, (x, y) = tip, ~300 long.
- `PassCard({ x, y, scale, pop 0..1 })` golden ticket "4 DAY PASS" (600x320 centred), pop = overshoot + turn + shine.
- `Calendar({ x, y, scale, circled 0..1, month = "NOV", day = 14 })` 460x580 page centred, real 2026 weekday layout,
  red hand-drawn ring draws around `day`.
- Uniform: `SOLDIER_LOOK` (= CAST.soldier1), `SOLDIER2_LOOK` (= CAST.soldier2), `COUNSELOR_LOOK` (= CAST.counselor);
  add `CamoShirt` (darker blobs + blank chest tape + collar) and optional `PatrolCap` with the SAME props as the Person.
- `Headphones({ x, y, scale, facing?, pose?, rot?, color })` same x/y/scale as the Person (feet); profile poses
  (runPose) get one cup + band, front poses two cups. Kai (CAST.kai) runs with them.
- `ParkPath({ f, scroll })` (alias `RunPath`) sunrise park: sky/sun still, hills p 0.1, tree line p 0.3, path + near
  trees + bench p 1; `scroll` px moves the world left (keep the runner centred). Runner feet on the path at y ~1330.
- `Gym({ f })` university gym backdrop (cached): three big windows, maroon/gold stripe, far treadmills row,
  dumbbell rack, rubber floor from y 1250.
- `Treadmill({ x, y, scale, f, speed = 14 })` side view facing +x, moving belt; `TREADMILL_DECK = 70` (runner at
  y - 70*scale).
- `Audiobook({ x, y, scale, locked 0..1 })` old-school pocket player (300x500 centred) with a book cover (no text),
  click wheel, earbuds; `locked` dims the screen and pops a gold padlock.
- CAST keys added in library/style/channel.ts: `soldier1`, `soldier2`, `counselor`.

## WHAT IF series - Golden Neon kit (2026-11-21)
Files: `library/whatif/kit.tsx` (+ `figure.tsx`), rules `brain/style-whatif.md`, previews `library/previews/whatif/kit.png`,
`characters.png`. First used by `episodes/wi-gta-nosleep`.
- `NeonFigure({ x, y (feet), scale, look: LOOKS.remy|mo|june|kit|randy, pose, expr, f, tilt, blink, prop })` ~430 tall.
- HUD: `LiveCounter({ f, from, to, at, dur, tag, label, unit, display })`, `CompareBars({ f, y, rows:[{label, fill, at, color, value}] })`,
  `ChapterScreen({ f, id, big, small, y, size, at, out, glitch })`, `ChoiceCards({ f, y, cards, pick, pickAt })`,
  `Phone({ x, y, scale, p }) + Notification({ y, title, body, muted })`, `Stamp`, `HudText`, `StrokeWord("WHAT IF")`.
- Stage: `Stage({ cam, hud })`, `Plane({ p })`, `Bake({ id, done })`, `Spotlight`, `Particles`, `FloorGlow`, `RoomLines`, `Skyline`.
- Props: `Controller`, `TV`, `Couch(part)`, `SnackPile(n, at)`, `Bed` + `Blanket`, `Clock(hours)`, `CarBack`, `Road(bend)`,
  `MissionMarker(broken)`, `Bubble`, `Calendar30(lit, cross)`, `Zzz`, `RepeatIcon`, `MoonIcon`.

## Texture library (2026-12-13) - reuse for every new set
- Code: LittleEpicShorts `pipeline/three/src/textures.js`: `TEX.<painter>(ctx, x0,y0,x1,y1, opts)` in metres, and
  `texPart(name, x0,y0,x1,y1, ppm, opts, partOpts)` returns a ready mesh. `PRESETS` = 33 named looks.
- Painters: woodFloor (oak/walnut/teak/pine/grey), checkerTiles, wall (dado, rail, panels, stripes), wallpaper
  (flower/dots/diamond), brick, cobbles, roofTiles, hullPlates, oceanTop (day/night), starSky, snowGround, grass,
  paper (grid/ruled), rug, curtain, bookSpines, windowPanes, sign(text), metal.
- PNG copies (1024 px, 4 m wide): `assets/textures/*.png`, re-export with `node pipeline/three/export_textures.mjs`.
- Day 3 sets also reusable: sea set (ocean shader, liners, warship, iceberg, lifeboats, gulls), boat deck, ship
  corridor, dock/quay, hospital ward, pampas ranch, map desk, under water (pipeline/three/src/sets_ep3.js).

## sets_ep4.js (2026-12-13) - mountain / storm kit
- forest(): instanced pines (toon tinst), thousands of trees cheaply. makeRidges(): 4 layered mountain rings.
- makeBolt(): lightning (cylinder pool + halos), makeRain(): LineSegments rain, makeStormClouds/makeChaseCloud.
- makeFlames/makeSmoke (burns shown as smoke), makeTruck (cab with seat + steering wheel), burnedHat.
- Sets: summit lookout tower, mountain road + cabin, yard, ranger station, camp trail, lake with shore, museum hall.

## sets_ep5.js (2026-12-14) - sea disaster / under water kit
- makeTug, makeTanker, makePlatform (flare), makeDiveShip, makeSeaSet (ocean + boats + buoys).
- makeBathroom (rolls upside down, water + foam), makePocket (upside-down cabin, water shader with a moving light,
  floating debris), makeSeabed (wreck, light shafts, bubbles, guide line), makeDiveDeck (chamber + crane),
  makeChamberIn, makeHand (glove/hand with curl). person.js: diveHelmet + tank presets, skin per preset.

## sets_ep6.js (2026-12-14) - WW2 night air / snow forest kit
- makeBomber (no insignia), makeFighter, makeNightSky (moon, stars, cloud deck), makeTurretIn (rear turret inside).
- makeSnowForest (pines + snow mound + branches), makeLantern, makeOffice (interrogation room), makeWreck,
  makeCertificate (made-up certificate, no real crest).

## sets_ep7.js (2026-12-14) - 1950s small town / meteorite kit
- makeRock, makeMeteor (flicker + trail), makeDust(update(kD,kC,floorY)), makeLivingRoom (couch, quilt, radio with
  dent, clock, roof hole toggle), makeCar(body,top,{police}), makeTown (crowd, police car, truck, camera flashes).
- makeLawOffice (cash, magnifier, papers), makeMuseum7, makeFarm (cotton, barn, silo, hay, new car),
  makeNewspaper (made-up masthead). person.js presets: ann, annCoat, landlady, airman, cop, reporter (fedora),
  doctor, lawyer, farmer.

## person.js tools (2026-12-14)
- reach(side 'R'|'L', worldTarget) -> miss in m: arm IK so the palm lands on the point (seeds + pattern search,
  works with the ik flag that lifts the cross cap). Use for every touch/hold. set() of arm keys resets it.
- sitOn(seatTopY): after set({ sit: 1 }), moves the root so the bottom rests on the seat. point('seat').
- pipeline/three/rerender.py: re-render only some shots (voice-time ranges) into the full-frame folder.
- pipeline/three/src/shot_rules.js: SHOT_RULES checklist + checkTimes(s, e) for start/mid/end stills.
- zcam.js PRESETS (2026-12-14, camera grammar v2 from zelva-camera-v2.md): pushFace, crashFace, pullReveal, slideFaces,
  orbitHero, craneUp, craneDown, followFall, groundLookUp, topDownSpin, whipTo, rushAtLens, drift. Use zm: { preset } and
  call zelvaMove(camera, sh, u, t, si, c.lens, c) so dolly/orbit/crane/slide pivot on c.look. Checks: zoomMix, presetRuns.

## Real sound library (2026-12-14) - Shorts repo build/sfxlib (not committed: big files; rebuild from the caches/scripts)
- `build/sfxlib/openverse/files/<id>.wav` + `credits.json` (title, creator, licence, landing URL). All picks so far CC0.
  Beds: Japanese cicadas 635ca943, train interior 4e757493, airliner cabin 4f938c61, prop plane pass 2e81cb4f,
  "Double Prop plane" drone 8f943436, "Plane flying overhead" eccc84ee, atlantic storm 8f5c94d4, underwater river 00f4549f,
  scuba divers under water d06c7134, old truck engine e69af2c0, ship creaking b00500a4, crowd murmur 93fc7f6c,
  seagulls 6d2d138c, metal creak groan b61489e9 (pick 0..2), radio static 9882c390.
  Music (all CC0, freesound): Tension Ambience fb89c7f5 (neilraouf), Thriller Ambient ef6aadad (unfa),
  Wide Cinematic Ambient for Tension 0f849cb9, Emotional Uplifting Soundtrack - For Her 4051c373 (from 40 s: no drums),
  Emotional Spiritual Soundtrack e405fcf5, Free Cinematic Emotional Piano f4035f1b. Measured: no pulse, warm/low.
- `build/sfxlib/earshot/<sound>_s<seed>_<hash>.wav`: cached earshot renders (~400). Catalogue: `earshot list`.
- Cue kinds in `fx_real_cues.json`: bed:<set>, cut-whoosh, card, step, hit-layer moments (blast, crash, thunder, grab...),
  loop-rise; `music` lists the pieces with start offsets.
- Per day stems: `build/three/epN/audio_real/` (fx_real.wav, music.wav, v_n, fx_n, mix) - reuse for the ink remake
  (cut times stay the same).

## Day 9 sets and rigs (2026-12-15) - LittleEpicShorts pipeline/three/src/sets_ep9.js
- `makeAirliner({cockpit})`: generic white twin-jet, plain grey stripe, no name/logo/registration. Nose to local -z,
  right wing +x, R 2 (closed cylinder: door figures stand outside at x +-2.04). userData: engL/engR (spin, smoke),
  doorL/doorR + overL/overR (hinged panels), raftL/raftR (yellow rings at x +-4, y -0.62), gear, wingPt(side, span, chord),
  cockpit child (captain left x -0.55). `makeCockpit()` + `CP`: screens, warning lamps, thrust levers, side sticks, QRH binder.
- `makeNY()` + `NY`: Hudson along z (north -z), Manhattan x>300 (taller midtown), NJ low-rise + Palisades x<-300,
  generic suspension bridge at z -3400 (deck 64), piers, ice floes, tugs, winter ocean shader (seaY for floats).
- `makeAirport()` + `AP`: snowy field, runway along x (top 3.22), taxiway, apron, terminal, 4 parked airliners, hangars,
  tower; `makeTowerCab()` + `TC`: controller seat/desk, radar scope (`drawScope`, redraw per frame).
- `makeFerry(seed)`: generic commuter ferry (bowPt, deckY 2.45, side ladder at (-4.7, 1, -12.2)); `makeFlock(n)` stylised
  Canada geese in a V; `makePuff` feather puff (no gore); `makeWingCrowd(n)` standing passengers for wings/rafts.
- People (ep9.js, person.js presets with overrides): Sully = officer (grey hair, moustache, watch, no cap/insignia),
  Skiles = officer, attendant = vesna (cap:false), controller = clerk (shirt, glasses), passengers annCoat/tsutomu,
  deckhand = honke (flat cap, yellow shirt). Sound: sfx_real_ep9.py, stems build/three/ep9/audio_real/.
## Day 10 sets and rigs (2026-12-15) - LittleEpicShorts pipeline/three/src/sets_ep10.js
- `makeStack()`: plain white CSM + gold-foil LM docked (no logos, flags, patches). Stack frame along z (CM apex z 0,
  SM z 3.3..., LM z -5.45). userData: blow(k) (bay panel off at k >= 1.5, 14 debris), vent(tv, k) (48 O2 puffs from
  bayC), flash, lmGlow/lmWin (DoubleSide triangles), cmWin. `makeEarth(R)`, `makeMoon(R)` (sun-lit shader + rim),
  `makeStarfield` (moved to the camera each frame).
- `makeCMCabin()` + `CM` (SEAT_Y, X, PANEL overhead, GRIP(i, side)): couches, overhead panel with canvas O2 gauge
  (gaugeAt), warn(on) lamps, hand mic, windows. `makeLMCabin()` + `LMC` (BARS hand holds y 1.02, WIN, GAUGE y 1.55,
  SOCKET, FIX, HATCH): triangle windows with drawWindow(view, side) Earth/Moon, frostAt, lampsOn, winAt, square
  canister, bag-and-tape fix, hose. Crew stand at z -0.22 facing -z; the front wall is at -0.82 (cameras < 0.6 m).
- `makeMissionControl()` + `MC` (ROWS, STEP, DESK, SEAT_Y): tiered consoles (shared screen textures, no names),
  wall trajectory plot (wallAt), seated extras. `makeEngRoom()` + `ENG.TOP`: table with canister, socket box, bag,
  cards, tape, hose; chalkboard sketches without words. `makeRocket()` (plain white/black bands, flame),
  `makeLaunchPad()` (smokeAt), `makeCapsule()` (plasmaAt, collar), `makeChutes()` (open(k)), `makeShipDeck()`
  (plain grey, no hull number, helicopter, sailors).
- People (ep10.js presets via Object.assign(PRESETS)): lovell/haise/swigert in plain white coveralls (jacket = suit,
  no tie, no insignia), mcLead/mcB with headsets, eng1-3 white shirt + tie. Sound: sfx_real_ep10.py, stems
  build/three/ep10/audio_real/.
## Day 11 sets and rigs (2026-12-15) - LittleEpicShorts pipeline/three/src/sets_ep11.js
- `makeBunker()` + `BK` (PLAT 0.7 platform, DESK_Y 1.48, SEAT z 0.95 / SEAT_Y 1.18, PHONE, CUP, LOG, RAIL_Z -1.15,
  ROWS of operator consoles at z -8.2 / -5.0, SCOPE_SEAT + SCOPE for the ground-radar operator, MAP / BANNER / CLOCK on
  the front wall z -11.8). userData: map (canvas, `drawWarMap(c, {n, ghost, what, alarm})`, generic world map, 1-5
  missile arcs or a ghost "thousands" fan), banner (`drawBanner(c, on)`, the English word LAUNCH), 8 beacons (alarm
  red), lamps, extras (seated, skip row 1 console 2), dscr (desk screen, `drawDeskScreen(c, mode)`), scope
  (`drawEmptyScope(c, a)` sweep with nothing on it), clock, phone (handset + coiled cord rebuilt from world points).
- `makeOutside()` + `OUT` (bunker mound, masts, the ground radar dish at RADAR (30, 0, 30), fence r 58, forest r 64+),
  `makeSatellite()`, `makeCloudSea()` (sun glints), `makeFlat()` + `FL` (sofa, table, lamp, clock, rug, window with
  a sill at SILL_Y 0.98 and night blocks), `makeHall()` + `HL` (stage, spot, guests, clap(tv, on)), `makeAward()`.
- No flags, stars, insignia, hammer-and-sickle or logos anywhere; plain grey-green uniforms.
- People (ep11.js): pet = greyOfficer (no cap, dark hair), petOld = old (grey hair, brown jacket), opA/opB/opC
  operators. person.js mouth 'flat' (worried) added. Sound: sfx_real_ep11.py, stems build/three/ep11/audio_real/.
- Voice tool: LittleEpicShorts pipeline/voice/trim_pauses.py <ep_dir> [--keep 0.5] [--beat 0.8] [--beats t,t,...]
  shortens long pauses, keeps voice_orig.wav + words_untrimmed.json, writes voice.wav, words.json, pause_cuts.json.
