# Stick3D pack - INSTALLED 2026-11-21 (owner's zip "Stick3D-Pack-v4")
What: 9:16 "stick figure in 3D" engine: bean-body 2D puppets (big round head, ink outline, stick limbs, expressive
faces, IK hands, sweat/nervous acting) inside 3D toon rooms (three.js via @remotion/three) with props, light shafts,
dust, camera rigs (Catmull-Rom paths, FOV kicks), transitions. Owner decision: the WHAT IF series uses THIS look,
in the Golden Neon colour theme (black/navy rooms, gold #f5b942 + coral #ff7a59 + cyan #5fd4e6 accents, glow/shafts).
## Where things are
- Engine: library/stick3d/{toon.tsx (Box, BrickWall, CanvasPlane, Surface, Billboard, Shadow), puppet.ts (Look, Pose,
  drawPuppet), kit.tsx (Rig, CamSet, Person, Lights, Room, Desk, Door, Sign, Clock, Calendar, ChartScreen, Stairs, Chip,
  Grade, seg/lerp/clamp), props.tsx (Floor, WallDoor, SideWall, Glow, Shaft, Plant, Shelf, Frame, WindowCity, Lamp,
  Monitor, Chair, Cooler, Cabinet, Rug, Dust), extra.tsx (Cam/camAt, FaceGroup/hand, Extrude, Arrow3D, Domino, Globe,
  Crown, Throne, SpotCone, Curtain, Lectern, Building, StreetLamp, StreetSign, Taxi, Hydrant, Bench, Bin, Barrier,
  PressCam, ChipStack, Card, Dice, HangLamp, Mug, Stars)}
- Reference episodes (code only, not compiled): library/stick3d/examples/*.tsx.ref (patterns: jump-back shock, stairs,
  door walk-through, carry box, dominoes, crown physics, cable snap, whip transition).
- Pack rules (data, adapted, not blindly followed): brain/stick3d/{RULES, STYLE-SPEC, STYLE-RULES-v2, ACTION-LIBRARY,
  QUALITY-CHECKLIST, CREATIVE-FREEDOM}.md + MASTER-PROMPT.reference.md. Our channel rules win where they differ
  (format 1080x1920, our captions/safe area, NO "trim silences for fast pace": owner wants natural pauses).
- Install test: composition "Stick3DTest" (src/tests/Stick3DTest.tsx) with NEON3D palette + REMY3D look.
## Must know
- 3D needs GL "swangle" (swiftshader gives no WebGL context). Episode.json: "gl": "swangle". ~4.7 s per half-scale
  still on this CPU -> renders are slow; use more chunks (6) on GitHub Actions (repo is public = free minutes).
- Shaft colour = "r,g,b" string; Dust colour = rgba() string.
- NOT committed: the pack's BENCHMARK mp4 and voiceover mp3 (reference media, never commit/re-upload).
- Keep text real: every fact verified with sources in RESEARCH.md, as always.
## Voice (owner 2026-11-21, 2nd note: "too fast, no pauses between sentences")
- kokoro_tts.py: one chunk per sentence + real pause NARRATOR_GAP (default 0.42 s); episode.json "speed" (What If: 0.92)
  and "pause" override per episode. Voice bm_george, music "cinematic".
## Next (NOT started, owner: "don't start yet")
- What If 1 (wi-gta-nosleep) + 2 (wi-gta-leonida): deleted from Drive (trash) -> REMAKE both with Stick3D in Golden Neon.
- Owner wants better 3D objects made with Blender (MCP) and saved here -> see "Blender objects" when done.
## Own voice (owner asked 2026-11-21)
- Owner may record his own narration (more real than TTS). Upload folder: Drive "What if/Voice recordings (upload here)"
  id 1F6XSSLmmOwDsKYZEjTQLwjTJO5NjTLoA. Pipeline path to add when the first file arrives: use the uploaded file as
  voice.wav and run pipeline/voice/align_words.py (word timings) instead of Kokoro; captions follow the real voice.
## Blender objects (built headless on GitHub Actions, saved for reuse in every later video)
How: write blender/models/<name>.py (helpers in blender/models/_lib.py: palette, box/cyl/ball/torus, export, preview), push ->
workflow blender-models (Blender 4.2.3 LTS tarball, cached) writes library/models/<name>.glb + previews/<name>.png +
BUILD-LOG.txt and commits them back ([skip ci]). Use in Remotion: `<Glb name="couch" p=... fallback={...} />`
(library/stick3d/glb.tsx: toon material + ink outlines, emissive parts unlit; served via public/models -> ../library/models).
Units: 1 = scene unit (puppet h 2.5); origin at floor centre unless noted; front faces the camera (+Z in three).

| name | file | what it is | colours | used in |
|---|---|---|---|---|
| couch | library/models/couch.glb | 3-seat couch, seat top 0.92, puppet sits inside the seat (legs hidden) | navy #252d48/#2e3758, coral pillow, gold emissive base strip | wi-gta-nosleep den (hook, crash, hour0, hour17, hour24, micro, ask) |
| side_table | library/models/side_table.glb | snack side table, top at 1.0, lower shelf | dark wood #3a2717/#24180e, gold emissive edge | den |
| game_controller | library/models/game_controller.glb | controller 0.56 wide (origin centre) | dark #1c2032, coral/gold/amber buttons, gold light bar | Remy's hands, speedrun station |
| chips_bag | library/models/chips_bag.glb | chips bag 0.62 tall | coral, gold band | den snacks |
| soda_can | library/models/soda_can.glb | can 0.34 tall | gold metal, coral band | den snacks |
| pizza_box | library/models/pizza_box.glb | pizza box 0.95 square | cardboard #b9772e, coral logo | den snacks |
| smartphone | library/models/smartphone.glb | phone on a stand (origin centre), screen drawn in scene | dark, ink screen | hour0 (SILENT) |
| toy_car | library/models/toy_car.glb | toy car 1.35 long along +X | coral, dark glass/wheels, cyan headlights, gold roof light | hour24 game road |
| mic_stand | library/models/mic_stand.glb | mic stand, mic at ~1.95 | dark base, steel pole, gold ring | day2 stage |
| radio_1964 | library/models/radio_1964.glb | 1960s table radio | walnut #5a3a1e, amber dial/grille | 1964 room |
| tv_1964 | library/models/tv_1964.glb | 1960s console TV with rabbit ears (top ~2.9) | wood, dark screen, cream knobs | 1964 room (OFF) |
| bed_1964 | library/models/bed_1964.glb | wooden bed 4.4 long, headboard at -X, mattress top 0.95 | wood, cream mattress, white pillow, gold trim | Randy sleeps 14 h |
| suitcase | library/models/suitcase.glb | rolling suitcase, shell ~1.0 + pulled handle to 1.6 (front -Y), use s 0.72 at a puppet's hand | coral shell + ribs, cyan/gold stickers, gold grip | wi-gta-leonida hook, miami |
| palm_tree | library/models/palm_tree.glb | palm, trunk leans to +X, crown ~5 high | brown ringed trunk, two greens, coconuts | wi-gta-leonida street, golf, beach, respawn |
| beach_umbrella | library/models/beach_umbrella.glb | striped umbrella (rim ~2.15, r 1.25) + towel; s 1.3 so a puppet fits under it | coral/cream panels, gold tip, cyan towel | wi-gta-leonida wish, beach (sky, ask), respawn |
| sports_car | library/models/sports_car.glb | low sports car 2.8 long along +X | gold body, coral stripe, cyan head/underglow, coral tail | wi-gta-leonida wish (fast cars) |
| golf_flag | library/models/golf_flag.glb | hole cup + flag pole 2.4 + golf ball | white pole, coral flag, gold band | wi-gta-leonida golf |
| alligator | library/models/alligator.glb | Florida alligator ~3.6 long, snout +X, belly on the ground | olive #4c6b34/#3a5428, cream belly/teeth, gold emissive eyes | wi-gta-leonida golf/twist/above, wish swamp, map (s 0.26) |
| flat_tv | library/models/flat_tv.glb | flat TV on a media console, screen centre z 1.95 (2.4x1.36, picture drawn by the scene on a Panel just in front) | wood console + gold strip, ink frame, coral LED | wi-gta-leonida tv (hurricane cone) |
Florida set pieces (code, not .glb): library/stick3d/leonida.tsx - FloridaMap (real outline slab + 67 county dots), SkyWall, StormCloud, Bolt, Water, Spiral, Tufts, Rain.
| city_block | library/models/city_block.glb | cluster of 6 pastel towers (up to ~22 tall) with glassy window bands, for skylines | cream/peach/sky-blue/terracotta, blue glass | wi-gta-nosleep daylight (window views, plaza) |
| desert_mesa | library/models/desert_mesa.glb | layered red-rock mesa ~24 wide, 11 tall (scale wide/flat) | rust/orange rock bands | wi-gta-nosleep desert highway |
| cloud_puff | library/models/cloud_puff.glb | soft low-poly cloud ~7 wide | white | daylight skies |
| palm_tree_day | library/models/palm_tree_day.glb | curved palm ~6 tall (What If 2 keeps its own palm_tree) | brown trunk, green fronds | wi-gta-nosleep daylight (den view, 1964 San Diego, plaza) |
| window_frame | library/models/window_frame.glb | open window frame 6x4 with mullions + sill (scale to the opening) | warm white | daylight interiors (WindowWall in library/stick3d/daylight.tsx) |
| cactus | library/models/cactus.glb | saguaro ~4 tall | green | wi-gta-nosleep desert highway |
| skyscraper_roof | library/models/skyscraper_roof.glb | roof deck (top y 0, 12x12, parapet, stair hut with coral door at (-3.6,-3.4) facing +z, AC, water tank, mast); tower runs DOWN to y -70 with window bands | cream facade, blue glass, terracotta caps | wi-gta-physics roof (hook, test1, gravity dolly zoom, ask) |
| parachute | library/models/parachute.glb | round canopy r 2.8 (rim y 5.0, top ~6.7), 12 cords to a harness at y 1.5; origin = hanging puppet's feet | coral/cream panels, gold apex + harness | wi-gta-physics chute |
| crash_dummy | library/models/crash_dummy.glb | SEATED crash-test dummy, origin = pelvis bottom, faces +z, head top ~1.9, hands at steering height | yellow #f2c230, dark joints, black/yellow target marks | wi-gta-physics belt (on car_seat at (0, 0.62, 0.05)) |
| car_seat | library/models/car_seat.glb | crash-test sled: car seat (cushion top 0.62) on a grey platform with rails + steering wheel/dash in front (+z) | navy seat, coral piping, gold rails | wi-gta-physics belt |
| speed_sign_30 | library/models/speed_sign_30.glb | round "30" speed-limit sign on a 3.3 pole, sign centre y 2.8, faces +z | white face, red ring, black 30 | wi-gta-physics school street |
| school_building | library/models/school_building.glb | 2-storey school 16x7x7.4 + clock tower (~11.6), porch + coral doors, flag pole at +x, low fence at z +6.2; faces +z | warm brick, cream trim, blue windows | wi-gta-physics test3/survive/zone |
| stairwell | library/models/stairwell.glb | one flight of 12 steps DOWN from a landing (x -4.2, y 3.0) to the floor at x +3.0 (step 0.6 x 0.25, 2.2 deep), back wall z -1.3 with window, coral rail | cream steps, gold nosings, coral rail | wi-gta-physics stairs |
| burger | library/models/burger.glb | cartoon burger ~0.62 wide, 0.5 tall (origin bottom centre) | sesame bun, lettuce, cheese, patty, coral tomato | wi-gta-healing test2 (cyan hologram "game heal") |
| plaster | library/models/plaster.glb | close-up FINGER (along +X, tip at +X, r 0.32, axis z 0.36) with a sticking plaster round the middle; use s ~0.34 on a table | skin #f3d2b3, tan band, cream pad | wi-gta-healing cut (insert on the picnic table) |
| picnic_table | library/models/picnic_table.glb | park picnic table 2.6 long along X, top y 1.05, benches both sides | honey wood, coral/cream checked runner | wi-gta-healing park (hook, test1, cut, scar, ask) |
| donation_chair | library/models/donation_chair.glb | blood-donor chair, cushion top 0.78 (puppet feet at y 0.18 to "sit"), reclined back, leg rest, padded arm rest at +X | coral upholstery, white plinth, gold trim | wi-gta-healing donor centre |
| blood_bag_stand | library/models/blood_bag_stand.glb | wheeled stand, pole 2.6, STYLISED bag (amber plasma top / coral red cells, white label + drop) at x +0.4, tube ends in a capped connector (no needle) | steel, amber, coral, cyan cap | wi-gta-healing test2/plasma (rot PI so the tube points to the chair) |
| xray_lightbox | library/models/xray_lightbox.glb | wall X-ray lightbox, glowing screen 2.4x1.7 at y 2.25 (film drawn by the scene on a Panel ~0.15 in front) | cream frame, pale-blue emissive screen, gold switch light | wi-gta-healing xray |
| arm_cast | library/models/arm_cast.glb | forearm cast along X (0.7, r 0.11) + skin fist + navy sling cradle with a short strap; hold at (0, 0.4h, +0.14) in front of a puppet (FaceGroup) | white cast with coral/gold/cyan doodles, navy sling | wi-gta-healing test3, xray, rest, realbar, outro |
| hospital_bed | library/models/hospital_bed.glb | clinic bed 3.2 long along X, head end -X raised, mattress top 1.0, side rails, wheels | mint frame, white sheets, coral blanket | wi-gta-healing xray |
| cash_bill | library/models/cash_bill.glb | ONE stylised banknote 0.36 x 0.155 x 0.006, lies flat, origin bottom centre (no portrait/text/serials) | greens, light frame, dark oval | wi-gta-money bill (on the kitchen scale, s 1.6), count (flying bill) |
| cash_brick | library/models/cash_brick.glb | brick of 10 stylised bundles (1,000 bills) 0.36 x 0.155 x 0.22, origin bottom centre; story scale 1.1 -> 10 bricks = 2.42 tall (~1 m vs Remy) | greens, cream paper bands | wi-gta-money tenk, tower, test2, count, split |
| duffel_bag | library/models/duffel_bag.glb | heist duffel 1.1 long along X, body ~0.62, open zip with green bundle tops, handles to ~0.9; origin floor centre | navy canvas, coral end caps, gold zip/buckles | wi-gta-money hook, test1, weight, test3, bank, recap, outro, ask |
| kitchen_scale | library/models/kitchen_scale.glb | digital scale 0.5 x 0.42, plate top 0.105, display window (0.25 x 0.045) at y 0.036, z +0.218 (digits drawn by the scene on a Panel) | white base, steel plate, dark display, gold rim | wi-gta-money bill (s 1.6), weight + outro (s 2.6 floor scale) |
| potato_sack | library/models/potato_sack.glb | burlap sack ~0.95 tall, tied neck, blank label patch, 3 potatoes at the foot | tan burlap, cream/coral label | wi-gta-money weight (s 1.45) |
| desk_clock | library/models/desk_clock.glb | twin-bell alarm clock, face r 0.235 centre y 0.36 at z +0.08 (ticks + hands drawn by the scene on a Panel) | coral body, gold rim/bells, white face | wi-gta-money count |
| kitchen_counter | library/models/kitchen_counter.glb | kitchen counter 4.0 x 0.9, worktop top 1.3, sink at x +1.2, herb pot at x -1.7; back edge at z -0.45 | mint cabinets, cream top, gold edge/knobs | wi-gta-money kitchen (bill, tenk, weight, tower) |
| bank_counter | library/models/bank_counter.glb | generic bank teller counter 5.0 long, top 1.32, two open teller windows (centres x +-1.25, no glass), header 2.85 with gold strip + amber sign lights, trays, paper stack, bell, lamp (no name/logo) | warm wood, cream marble top, gold | wi-gta-money test3, bank, split |
| pier | library/models/pier.glb | wooden pier, origin = WATER LEVEL at the near end; deck 3.4 wide, top y 1.2, runs from z +1.6 to z -16; posts into the water, rails (gap + swim ladder at +x, z -10.1), bollards, flag | honey/grey wood, steel ladder, coral flag | wi-gta-breath hook, test1, land, ask (Glb at z 4) |
| stopwatch | library/models/stopwatch.glb | handheld stopwatch, origin = dial centre, dial r 0.29 faces +z (scene draws the hand), crown + lanyard loop on top | gold case, cream dial, ink ticks, coral crown | wi-gta-breath land, ask (s 0.55 at a puppet's hand) |
| life_jacket | library/models/life_jacket.glb | life vest, origin = centre, 0.86 wide; on the bean puppet use FaceGroup (0, 0.4h, 0.26) scale [0.92, 0.42, 0.6]*h/2.5 | bright orange, navy straps, gold buckles, cream reflectors | wi-gta-breath rule, surface |
| lifeguard_chair | library/models/lifeguard_chair.glb | tall lifeguard chair, seat top 2.3, foot board 1.73 (puppet stands on it at +0.53 z), ladder front, striped umbrella (top ~4.4), ring on the back | white frame, coral seat/umbrella | wi-gta-breath pool (test3, safety, surface) |
| pool_ladder | library/models/pool_ladder.glb | pool ladder, origin = deck edge; rails rise 0.9 and go down the wall to -1.7 on the +z side, 4 steps | steel, cream steps + gold edges | wi-gta-breath pool (rot -PI/2 on the right wall) |
| buoy | library/models/buoy.glb | dive buoy, origin = water line; orange float, diver-down flag (top 1.6), guide line down to -14 with depth marks + weight | orange, white, red flag, cream line, gold weight | wi-gta-breath pier sea, freediver, record, cold lake |
| life_ring_post | library/models/life_ring_post.glb | rescue post 2.5 tall with a ring buoy (R 0.45, centre y 1.58) and a coiled throw rope; faces +z | dark wood, coral/white ring, gold stripe | wi-gta-breath cold shore (test2, rule) |
| swim_ring | library/models/swim_ring.glb | swim ring / ring buoy lying flat (XZ), R 0.62, tube 0.2, origin centre; grab rope + 4 clips | 8 coral/white segments, cream rope | wi-gta-respawn ocean, far, ask (Remy floats in it, water level y 0) |
| map_pin | library/models/map_pin.glb | location pin, origin = TIP, axis +y, head ball r 0.5 at 1.45 (total ~1.95); emissive | cyan body, white discs, gold ring | wi-gta-respawn random spawn pin on the globe |
| ice_floe | library/models/ice_floe.glb | 7-sided ice slab ~5 wide, snow cap top ~1.2, two broken blocks + spike; scale freely for ridges/bergs | pale/ice blue sides, white snow | wi-gta-respawn ice sheet (ice, iceb) |
Water set pieces (code, not .glb): library/stick3d/water.tsx - WaterSurface (translucent + caustic glints), Caustics, Ripples, UnderwaterWorld (blue dome + fog + surface from below), LightShafts, Bubbles.
| bed_modern | library/models/bed_modern.glb | modern double bed 3.2 long along X, headboard at -X (gold light strip), mattress top 0.9 | light oak, cream sheets, coral duvet, white pillows | wi-gta-npc wake (dawn bedroom), loop (s 0.5) |
| bus_stop | library/models/bus_stop.glb | city bus shelter 3.4 wide, roof ~2.95, open front -> +z, glass back + side, bench (seat 0.62), blank round cyan sign on a pole at x -2.2, curb slab | cream roof + coral edges, steel, pale glass, amber ad panel | wi-gta-npc commute (rot PI), loop (s 0.5) |
| city_bus | library/models/city_bus.glb | city bus 7.6 long along +X (front +X), roof ~3.1, door side faces +z, blank cyan destination strip, 6 wheels | cream body, coral band, gold roof line, blue windows | wi-gta-npc commute |
| office_desk | library/models/office_desk.glb | office desk 2.4 x 1.1, top 1.12, modesty panel faces +z; monitor OFF-CENTRE at x +0.55 with its screen facing -z (worker stands behind at z ~-1.1, x -0.3), keyboard, mug, plant, lamp, navy chair, grey cubicle partition at z -1.6 | cream top, mint panel/drawers, dark monitor, gold trims | wi-gta-npc work (+ 2 coworker desks), loop (s 0.55) |
| broom | library/models/broom.glb | broom, origin = bristle bottom, handle up to 2.0; hold in a FaceGroup at (0.55, 0.05, 0.25) rot z ~0.28 for a puppet h 2.5 | honey handle, coral grip, gold ferrule, straw head | wi-gta-npc chores |
| cyan_coupe | library/models/cyan_coupe.glb | generic "main character" coupe 3.0 long along +X (no brand), spoiler | glossy cyan, gold stripe + rims, white head / coral tail lights, cyan underglow | wi-gta-npc car (s 1.5, the fast car Remy waves at) |
| iguana | library/models/iguana.glb | cute green iguana ~1.5 long along +X (snout +X, striped tail to -X), origin = belly on the ground; big friendly eyes, back crest, orange dewlap | bright/dark greens, pale belly | wi-gta-snow iguana (on palm fronds, drops softly), stunned (belly-up: rot X PI, lift 0.36*s), climbs back (s 0.8-0.9) |
| manatee | library/models/manatee.glb | cute manatee ~3.4 long along +X (head +X, round paddle tail -X), origin = body centre (place ~0.7 under the water line, s 0.75-0.8) | light grey (lighter than real: reads under tinted water), pale muzzle with whisker dots | wi-gta-snow manatee (top-down, huddle at the outflow) |
| snowman | library/models/snowman.glb | small snowman ~1.55 tall (3 balls), coal eyes/smile/buttons, carrot nose (+z), stick arms, coral scarf, tiny sunglasses on the head | white, coral, ink | wi-gta-snow snowman (s 1.25), puddle (melts: squash y), ask (s 0.7) |
| power_plant | library/models/power_plant.glb | generic coastal power plant on a 16x10 pad (origin ground centre): main hall, turbine hall at +X, two banded stacks (top ~13.7 at z -3.6), seawall along z +5 with a big round OUTFLOW mouth at x 0 (centre y -0.15), gold railing; steam/warm water drawn by the scene | cream, mint, coral, concrete | wi-gta-snow manatee (warm-water outflow) |
| store_shelf | library/models/store_shelf.glb | beach-store shelf 4.4 x 0.8 x 2.5 (front +z), shelf tops 0.28/0.88/1.48/2.08: beach balls, sunscreen, flip flops with an EMPTY gap x -0.65..+0.65 on row 2 (two bare pegs), hats + towels; blank coral header | cream back, mint frame, gold lips | wi-gta-snow shovel (missing snow shovel outline drawn in the gap) |
| deco_hotel_pink | library/models/deco_hotel_pink.glb | generic pastel Art-Deco-style beach hotel 8 x 4, body 7 tall, stepped parapet ~8.3, centre fin 9.5, eyebrow ledges, speed lines, canopy + glass doors (front +z); shared builder blender/models/_deco.py | pastel pink, seafoam trim, coral accents | wi-gta-snow beach + street (Vice City look) |
| deco_hotel_mint | library/models/deco_hotel_mint.glb | same hotel as deco_hotel_pink | pastel mint, peach trim, sky-blue accents | wi-gta-snow beach, street, store window |
| stone_column | library/models/stone_column.glb | ONE generic sandstone temple column (our own design, no real monument): plinth, 5 banded drums, flared capital, abacus; top ~7.4, r 0.62; origin floor centre; shared builder blender/models/_temple.py. Lying fallen: rot z PI/2, centre y 0.645*s | sand #e6bd84/#d4a66b, darker bands | wi-eclipse-2027 courtyard, grove (fallen perch for birds, s 0.8), dunes |
| temple_colonnade | library/models/temple_colonnade.glb | generic colonnade: platform 17 x 4 (top 0.35), 4 columns at x -6/-2/+2/+6, lintel + cornice (top ~8.7), broken stump at +9.6, two fallen drums in front; front +z | sandstone | wi-eclipse-2027 temple courtyard (main at z -10, side rot PI/2, back z -26) |
| acacia_tree | library/models/acacia_tree.glb | umbrella acacia: trunk + 3 branches, flat canopy of squashed puffs (underside ~3.7, top ~5.0, ~7.5 across), origin trunk foot | bark browns, olive greens | wi-eclipse-2027 grove (crescent light spots under it, birds) |
| small_bird | library/models/small_bird.glb | cute perching sparrow ~0.36 long along +X (beak +X), origin feet | brown back, cream belly, amber beak | wi-eclipse-2027 birds (s 1.9 on a fallen column) |
Puppet additions (library/stick3d/puppet.ts, additive): Look.eclipse (frame colour: black filter lenses over the eyes), Look.eclipseUp (pushed up on the beanie = OFF), Pose.front (arms/hands drawn in front of the face).
