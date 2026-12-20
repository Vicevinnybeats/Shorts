# Owner feedback

| Date | Episode / stage | Feedback | What we changed |
|---|---|---|---|
| 2026-11-14 | ant-kitchen test video | Cuts are good. Wants better camera moves and lighting, much faster rendering, one channel with one theme ("Why the Second Draw Always Wins" style, not history), 2.5D, diverse hooky titles, no Zapier yet, show videos in the chat | Switched to one theme + 2.5D; new title list; Zapier paused |
| 2026-11-14 | goalkeeper-still v2 | Crowd noise hides the voice at the start; keep that in mind for every clip | Mixer: beds levelled vs voice (-16 LU) + ducked -10 dB on words, hits <= voice -4 LU, no beds in the first 3 s; hook crowd removed; remix-audio workflow |

## Episode 2 remake feedback (standing rules)
- No on-screen text may overlap animation, other text or the captions: keep board/diagram text above y≈1350 and inside the frame width; split long lines.
- Never repeat the same visual across consecutive shots (e.g. the old dot diagrams in slow/snake/fair). Each shot gets its own image.
- No character's feet/body sits in the caption band in wide shots; lanes/rows end above it.
- Avoid abstract "dots" for people: show the characters themselves.

## 2026-11-16 owner rejected "Why You Always Pick the Slow Queue" (video 2)
- "I don't like it": removed from Drive, to be replaced by another video (not started until the owner says so).

## 2026-11-17 owner: "Make just 3 stories about GTA 6 in the same style but don't make the video yet"
- Scripts only (gta-countdown, gta-delay, gta-download). Same theme: everyday moment + science rule, our own cast.
- IP: no Rockstar logo, game footage, characters or map; the game is only named in words. Metadata will say "not affiliated with Rockstar Games".

## 2026-11-18 owner: GTA 6 will be out when the limit resets -> 3 other (post-launch) stories, verified info
- New scripts: gta-allnighter, gta-minimap, gta-hype (work after launch). Pre-launch scripts kept, marked outdated.
- After launch: re-check verified launch facts (official sales/records from Take-Two/Rockstar, not rumours) before building.

## 2026-11-20 scheduled post-launch fact check (GTA 6)
- Verified: Metacritic 99 (ties highest ever). Not verified: sales (only Sensor Tower estimates; Take-Two gave no figure yet).
- All 3 post-launch scripts still accurate. Suggested addition to gta-hype: the 99 Metacritic line. Re-check sales after Take-Two reports.

## 2026-11-21 owner on What If 1: "some animations are wrong" + "the voice pauses too much, should be natural" (REMEMBER)
Problems found in wi-gta-nosleep (never repeat them):
1. Typewriter labels held half-typed ("LAUNCH NIG", "PLAY · SLEEP · REPEA") -> labels finish in <=0.35 s, no cut words on held frames.
2. Choice cards shown half-built at the start AND at the end -> once, at the end, fully built fast.
3. Character close-ups ran behind the captions -> bodies always above y 1430.
4. Empty black frames with tiny HUD -> bigger counters/bars, fill y 300-1350, add environment.
5. Chapter screens overlapping subtitles/counter -> clear spacing, hide counter during chapters.
6. Leftover glitch grid over the next beat (microsleep eyes) -> clean transitions.
7. End text repeating the narration word for word -> on-screen text 2-4 words.
Voice: pipeline/voice/kokoro_tts.py now reads lines as flowing paragraphs, trims chunk silences, 0.16 s breath gap.
Kit fixes + rules live in library/whatif and brain/style-whatif.md ("Motion fixes 2026-11-21").

## 2026-12-04 owner rejected "He Had Money For One Last Rocket" (first full Kaggle episode, REMEMBER)
"Images not even close to Zelva Studio, no Zelva camera movements, not smooth, faces different on every shot, doesn't look like Elon."
Causes found:
1. Style anchor was the "1930s ink cel" prompt, not the measured Zelva look (golden-hour painterly depth, muted retro palette, blush caricatures). Use a Zelva-look style reference IMAGE, not words only.
2. Every keyframe was made from a blank canvas: no character reference -> new face each shot. Every shot must take the approved character sheet as an input image (Qwen-Image-Edit is multi-image).
3. Only 8 images + 5 clips for 43 s; Zelva uses a new view every ~2 s, 20-30 moving shots. Parallax on 3 stills is not Zelva motion.
4. Wan 5B clips at 480x864 upscaled look soft/blurry; faces warp.
5. Free T4 cost: 13.7 min/image + 15.5 min/clip -> 25+ moving shots do not fit one video per day. Speed or cadence must change.
Rule: no more full episodes until a look test (character sheet + 3 shots + one camera move) is approved.

## 2026-12-04 - owner on the lighthouse look test (episode-03-lighthouse-2)
- Owner: "It's still not the same like zelva studio". Faces were consistent now, but the look is still off.
- Owner will look himself at what to improve. No new run until he replies.
- My side-by-side with the Zelva study sheets found these gaps:
  1. Lighting: Zelva uses one strong light per scene (low golden sun, lanterns), with rim light, soft gradients, glow and real shadows. Ours is flat, even and shadowless.
  2. Lines and texture: Zelva has thin, slightly uneven ink lines with hatching strokes on skin and cloth, plus grain. Ours has thick uniform sticker outlines and clean fills.
  3. Palette: Zelva keeps a narrow palette per scene (peach/pink against navy). Ours uses saturated primary colours (yellow coat, red, orange).
  4. Characters: Zelva has whole-body salmon skin, small dot eyes and no ball nose. Ours has an orange ball nose and round blush, which reads as generic kids' cartoon.
  5. Camera: Zelva uses extreme close-ups (a hand, a needle, a bottle), over-the-shoulder shots, tiny figures in big worlds, and a blurred background. Ours are mostly centred medium shots.
  6. Pace: Zelva shows a new image every ~1.5 s. Ours was ~2.9 s (18 shots in 52 s).
  7. Zelva adds small title cards ("22 ORPHAN BOYS / 70-DAY TRIP").
- Cheap fixes: rewrite the style and lighting text in every prompt; redesign the characters (no ball nose); write a shot list with more close-ups and depth; add ~30 images per 45 s; add a render-side grade (warm gradient light, grain, vignette, background blur) and title cards.

## 2026-12-11 Blender 2.5D test (Day 1, Plum & Apricot look)
- Owner: "it's not what I like to see". Asked for other themes/styles, e.g. like Zack D. Films or other famous
  channels. Do NOT build more in the Plum & Apricot 2.5D look until the owner picks a new direction.

## 2026-12-13 owner on the three.js 2.5D look test (three-test-day1.mp4)
- Liked the direction enough to ask for the full video. Changes wanted:
  1. Characters must be 3D (real 3D toon models, not flat cut-out layers).
  2. Small details were wrong, e.g. the clouds in the sky (flat cut-out clouds with a straight band underneath).
  3. Sound effects too loud: voice must clearly lead, effects well below it.
- Then remake the whole video (full Day 1 script, ~85 s).

## 2026-12-13 owner after the full Day-1 3D remake (luck-01-day1-3d.mp4)
- "for the next videos add more environment in the background to fill out empty spaces make video 2 now"
- Rule from now on: no empty backgrounds. Every shot needs set dressing behind the subject (props, furniture,
  buildings, trees, people far away, mountains, weather particles). Check each test still for blank walls/sky/floor.
- Next: Day 2 (Vesna Vulovic, 1972) in the same three.js 3D toon pipeline.

## 2026-12-13 owner after Day 3 (luck-03-day3-3d.mp4)
- "take a look that the legs or hands doesn't go through the clothing and the small boat looks to be underwater also
  fix that and save it for next videos and analyze again zelva camera movements and blur and keep doing the same
  movements like zelva". Then: "make video 4 already". "Don't upload yet on the internet, just Drive."
- Done: person.js (two-part long skirt, thighs/shins hidden when seated under it, shorter stride under long skirts,
  wider shoulders, crossed hands only in front of the body) + QA scene `--mod rigtest` (all presets x walk/sit/hold/
  stand, front + side). Boats: floatBoat()/oceanHoles() in sets_ep3.js (gunwale above water, no water inside the hull,
  foam ring). Zelva camera: zelva-camera.md + src/zcam.js + edge blur and lighter grain in post.js.
- Publishing: Drive folder only. Never YouTube/Instagram/TikTok until the owner says so.

## 2026-12-14 owner after Day 4 (luck-04-day4-3d.mp4)
- "i dont like the countdown from 1 to 7 its not so nice so make it different" -> replaced the big yellow number
  disc + bolt row with hand-drawn tally marks (4 strokes + a slash for 5), each scratched on with a spark and a chalk
  scratch sound at the strike. Rule: no big centre number badges / counters; count with in-style marks instead.
- "make already the next one while rendering the other" -> start the next video while a render runs.
- 2026-12-14 "also start day 6 while this renders" -> Day 6 (Alkemade) facts + script + voice started during the
  Day 5 render.
- 2026-12-14 "Make 7 already while 6 is rendering" -> plan row 7 (Roy Sullivan) was already Day 4, so Day 7 =
  plan row 8, Ann Hodges meteorite 1954 (row 2 Joughin skipped for now: Titanic again after Day 3). Facts in
  ep07-hodges-facts.md, script + voice dispatched.
- 2026-12-14 "Make 8 also already" + "make agents like i did before each task for each thing" -> work split into
  parallel agents: Day 7 builder (ep7.js + stills), Day 8 writer (facts + script + voice; topic Laura Buxton balloon,
  plan row 15, picked for variety after two fall stories); main session does Day 5 mix/upload + Day 6 render.
  Rule: when several videos are in flight, give each task its own agent.

## 2026-12-14 owner on Day 5 + Day 6 (fix + remember for every next video)
- "Fix day 5 his arms and that objects doesn't touch each other, and at 1:20 he's going through the bench."
  RULE: when a hand should touch something (sink, wall, rope, panel, another person, own hands when praying) the hand
  must really touch it: solve the arm with person.reach(side, target) (IK in person.js), never eyeball armR/elbowR.
  Seated people sit ON the seat: use person.sitOn(seatY) after set({sit:1}). Nobody may pass through furniture.
  Check every contact shot in a close still before the full render.
- "The camera movements of day 6 are out of sight sometimes."
  RULE: the subject must stay in frame for the WHOLE shot, not only in the middle still. Check first, middle and last
  frame of every moving shot (start/mid/end stills), with the zm push/pan/roll applied, before the full render.
- 2026-12-14 owner: "for the next videos dont always zoom in but also zoom out and you use wordpress/openverse to improve
  sounds for the other next videos after 6 and also the repo Leonxlnx/earshot and clipwing/skills"
  RULE (camera, Day 7+): about 1 in 3 moving shots zooms OUT (zm push -0.08..-0.25 or a dolly back): reveals, big-picture
  moments, ends of beats, the last shot. Never more than 3 push-ins in a row. Check with zoomMix() in shot_rules.js.
  RULE (sound, Day 7+): real recordings instead of code-made sounds: Openverse (api.openverse.org, CC0/PDM first, CC-BY
  only with credit in the post txt, never NC/ND), earshot (`earshot make "<words>"`, public-domain learned, ours to use)
  and clipwing/skills real-sfx ideas (cue list -> pick -> place on the exact frame, levels, critique). Code synthesis only
  as a last resort for things no recording has.
- 2026-12-14 owner: "could you also add a soundtrack for each video like zelva does and fix the camera movements for every
  video again analyze again zelva studio how they do and i prefer ink painted characters so remake them all and reupload
  them again"
  PLAN: (1) music bed per video (quiet under the voice, swells at the twist/end, CC0 from Openverse);
  (2) Zelva camera re-analysis -> camera grammar presets in zcam.js, applied to every episode;
  (3) ink-painted characters (ink outlines, hatching, riso grain) -> style test first, then re-render Days 1-14 and
  replace them on Drive (owner approved the re-upload). Days 7/8 full renders paused until the ink style is chosen.
- 2026-12-14 owner: "B strong is good ... look back to zelva how the hands and characters look like and use the same style
  but with my characters look at the hands clothing feet legs" -> zelva-characters.md + person.js body restyle.
- 2026-12-14 owner: "just remake from 1 to 9 and then start making the other ones till 14".
  ORDER: remake Days 1-9 (ink B, new bodies, Zelva camera presets, real sounds + music), replace on Drive, then build 10-14.
- 2026-12-15 owner: "Correct them all and make from 1 to 14 again" -> all 14 days get the full remake (ink B, Zelva
  bodies, camera presets, real sounds + music, all shot rules) and go to Drive.
- 2026-12-15 owner: "Make them al to 31 show them at the end before upload" -> build Days 15-31 in the same
  remake look (ink B, Zelva bodies + camera presets, real sounds + music, all shot rules), render all 31, then SHOW
  all videos to the owner before ANY Drive upload. No upload until the owner approves after seeing them.
- 2026-12-15 owner: "Make them all and check the errors or fauls per video when it's rendered" -> QA agent reviews every
  rendered ink mp4 (technical + picture + sound), logs faults in qa-log.md, fixes the must-fix ones before showing.

## Story loop check (16 Dec, owner shared an IG post on the "dopamine loop": stakes, big question, head fake, re-hook)
- Our scripts already do: stakes (named person + clear danger in line 1), big question (hook = "how did they live?"),
  head fakes (Day 1 "Home... is Nagasaki", Day 7 landlady sues), loop ending ("Because this is the true story of...").
- Weak spots to fix in NEW scripts:
  1. Seconds 3-10 are often flat setup (year, age, job). Cut to one line or move it after the first re-hook.
  2. Middles run as plain chronology with no open question (e.g. Day 1 "He spends the night in a shelter").
     Add a re-hook roughly every 12-15 s: "But that was only the first bomb." / "And then it got worse."
  3. Each re-hook must be TRUE (no fake cliffhangers; true-story rules still apply).
- Measure: compare swipe-away seconds in the analytics against where the re-hooks are.

## Video quality (16 Dec, owner: "Why is the quality lower than on claude")
- Frames are true 1080x1920, but our final encode is weak: pipeline/three/mix.sh uses x264 CRF 23 capped at 6 Mbps
  (Day 1 file = 5.6 Mbps), and frames are JPEG 0.93 first. Ink lines + paper grain need more bits, and every platform
  re-compresses again, so detail smears.
- Fix for new renders: PNG or JPEG 0.98 frames, x264 CRF 16-17, preset slow, maxrate ~16M (files ~2x bigger, fine for Buffer/Drive).
- Drive and Buffer previews stream a lower-res copy; judge quality on the real file or the live post after processing.
- Owner (16 Dec): "on instagram only tik tok looks good for now and youtube to but instagram not".
  So the problem is Instagram's own re-compression (it hits fine grain/ink texture hardest), worse with our 6 Mbps source.
  Instagram also gives better encoding to videos once they get more views (said by Instagram's head, Adam Mosseri, 2024).
  Plan: keep Days 1-7 as they are; the remakes get the high-bitrate export, and test a version with a bit less paper grain
  for Instagram only. Owner tip: Instagram app > Settings > Data usage and media quality > turn OFF Data saver.
- Test 16 Dec (ep8 t20-22, then re-compressed at 3 Mbps like Instagram): higher source bitrate alone barely helps
  (SSIM 0.945 -> 0.947); GRAIN=0.5 helps clearly (0.974). Grain is the real lever for Instagram.
  Pipeline now: record.mjs --grain / --q (0.98 default), ink_day.sh GRAIN= SUFFIX= FR=, export CRF 17 / max 16 Mbps.
  Render speed: ~2 s/frame per process, 4 cores -> a 90 s day takes ~35-45 min with 3 processes.
- Limits (16 Dec): Buffer free = max 10 QUEUED posts per channel at a time (not monthly); deleting a queued post frees
  a slot. Zapier = Pro trial until 12 Jan 2027 (1000 tasks/month, 24 used), then Free 100/month.

## Re-hook remakes: lessons (16 Dec)
- edl.py: old times like 49.3 + 0.3 = 49.5999.. fell BEFORE an insert at 49.6, so the "WORLD WAR I" card showed inside the
  insert. Fixed with an epsilon (1e-6) in o2n (Python + generated JS). Always check stills inside each insert for stray cards.
- Put inserts exactly on old shot boundaries (clean picture cut), lead 0.05 s when the pause before is already long.
- Cut a flat line at its shot boundary too, or a 1-frame flash of the cut shot stays.
- Back-of-head framing reads badly for an emotional re-hook: use front(person, d, side, up) to see the face.
- Posting files for Buffer via Zapier: keep under ~100 MB (CRF 18, max 7 Mbps); 225 MB made Zapier time out.

## Lesson 1 (17 Dec, TikTok Day 1 data): viewers leave at ~12 s = the first flat setup line
- Day 1 TikTok average watch 12.2 s; that second is "August 1945. Tsutomu Yamaguchi, 29. He designs ships in Nagasaki."
- Rule for every remake: no date/name/age/job line before the first re-hook; put a fresh open question (true) by ~8-10 s.
  Days 2 and 3 remakes already cut their setup line; keep doing it, and check the 8-12 s window first in every script.
- 17 Dec owner: "add lighting and good colors and lighter spots and higher quality in objects from day 2" -> look v2 knobs
  (brighter, richer colour, soft highlight spots, stronger rim) on every remake; model detail upgrade from Day 4.
- 17 Dec owner: a Short remake never took 3 h -> estimate from the render log (Day 3 remake: ~35 min script-to-file).

## 17 Dec: stop after Day 10 (owner) (UPDATED 17 Dec: now stop after Day 3)
- Owner: "stop after 10". Remake + queue Days 3-10 only. Don't start Day 11+ until the owner says so.
- Lesson (re-hook cuts): a cut must start inside the real pause before the cut line, not at Whisper's word start: Whisper
  starts can be 0.1-0.2 s late, so the first syllable of the name ("Jim", "Laura", "Ches-") stayed in. Check the voice
  energy around the cut edges (below -45 dB) before rendering.
- Buffer->YouTube can silently not post (Day 2, 17 Dec) while IG/TikTok work. Always verify YouTube with forMine search ~10 min after post time.

## 17 Dec: day-by-day improvement (owner, latest rule)
- "stop after day 3" then "After the analysis from day 1 to day 3 start improving always day by day thats better and save
  the mistakes and what you can improve into mybrain". Loop per day: data (3 h + 24 h) -> lesson -> change list -> apply to
  the next video only -> check -> post -> verify on all 3 -> repeat. Mistakes go in mistakes.md, lessons here,
  numbers in performance.md.

## Lesson 2 (17 Dec daily check): early like rate is the first signal we get, use it until retention arrives
- Day 2 got 13 likes on 91 views in its first 31 min (14 %); Day 1 sits at 2.7 % after 2 days (11 likes / 295 views at +2 h 45 min = 3.7 %).
- YouTube Analytics retention still has no rows after 48 h on this new channel, so we can't map drops yet.
- Rule: in every daily check, log views + likes at a fixed age (+30 min, +3 h, +48 h) so episodes compare fairly;
  judge the hook by the +3 h like rate until retention data shows up.
- Next video change (Day 3 v3, already in render): every person moves, hands grip with IK, all text fits in frame.

## 17 Dec: auto-reply to YouTube comments (owner asked)
- Owner: "auto comment on what people say with short answers that are natural and no emojis between phrases and no periods".
- Scheduled task trig_01HKVKr3eNYnZCSoVmpL7dF7, every 2 h (:01), replies via Zapier YouTube comments.insert (parentId).
- Rules: 4-16 words, no periods, no emoji mid-sentence (max one at the end, usually none), commenter's language,
  only true facts, never twice per thread, skip spam/hate/politics/criticism (flag criticism to owner).
- Instagram + TikTok comments: no API route here (Buffer/Zapier can't reply) -> owner replies there by hand.

## Lesson 3 (17 Dec, Day 2 IG/TikTok retention): the hook is too slow, with dead air and no face at frame 0
- IG: half the viewers gone by 5 s, 80 % by 10 s; then the curve is flat to the end (the body works, the first 10 s don't).
- Day 2 hook = 4 short lines with 0.6-1.1 s silence after each (word end -> next start); first person on screen only at ~5 s; frame 0 is a pale sky.
- Rules from now on:
  1. Pauses in the first 10 s max ~0.4 s (cut the silence, keep the music running).
  2. The survivor's face (or the person in danger) on screen at frame 0, plus a card on frame 0, high contrast, not pale.
  3. The story question (the twist) must be said by ~6 s, not ~12 s.
- Day 3 v3 check: face at frame 0 OK, twist ("not the only disaster") said by 5 s OK, gaps 0.5-0.9 s (shorter than Day 2).
  No shot cut falls inside those gaps, so trimming would make jump cuts -> Day 3 stays; rule 1 is applied at the
  voice step from Day 4 on (tighter pauses in the TTS/word timing before rendering).

## 17 Dec owner rules (keep for every video)
- "Always try to improve after every video": each new day = previous lessons applied + one new improvement, noted here.
- "take a look for the text that is going into the window and not out for all of the next videos": run
  pipeline/three/check_text_fit.py on every scene before rendering (exit 1 = fix first), plus a look at the stills.
- "you can replace day 3 with a better version just dont push it yet to buffer": better versions are allowed any time,
  but nothing goes to Buffer/Drive until the owner says OK.
- "use emotional tracks in the background not too loud to keep people engaging too from the github repos":
  music = emotional pieces (Openverse CC0 via WordPress/openverse: 'spirit', 'uplift', 'piano' in music_plan.Q),
  bed about -26 LUFS (11 dB under the voice at -15; -33 and -29 were both too quiet, owner 18 Dec), one swell at the payoff.
  Tension drones only as a short layer under danger, never the whole bed.
## Day 3 v4 (17 Dec): v3 + hook pauses ramped to <= 0.45 s (edl.py new "ramp" edit: smooth speed-up, no jump cut),
  -1.47 s (83.27 s), + emotional music (spirit -> uplift, +5 dB, -29 LUFS). Sent to owner; NOT queued.

## Lesson 4 (17 Dec, Day 2 vs Day 1 at +3 h): the re-hook remake is clearly better, keep the format
- Day 2 v2 (setup cut, re-hooks, look v2) at +3 h: 477 views / 7.3 % likes / 5 comments vs Day 1 295 / 3.7 % / 0.
- The "miracle / wasn't her time" angle pulls comments (and arguments: more comments = more reach, but never take sides).
- Keep: re-hooks every ~20 s, look v2, a question at the end. Add: lesson 3 (tight hook, face at frame 0).

## 18 Dec: owner "make a double look and answer the comments"
- Auto-replies now also answer replies INSIDE threads (after our last reply), one reply per thread per round, and
  double-check the whole list. Religion arguments: answer neutrally, never take a side, bring it back to the survivor.

## Lesson 5 (18 Dec): a Short gets most of its views in its first ~5 hours
- Day 2: 870 views by +5.5 h, 1128 by +24.5 h (77 % in the first 5.5 h). Day 1: +55 views on its third day.
- So the post must be live ON TIME and the first hours decide the video: check at 19:10 UTC every day that the post is
  live, and fix it right away (a late post loses the evening window).

## Owner 18 Dec ~22:15 UTC: "Can you use this for the next days stories" (after hearing the LF1 Joe Simpson voice)
- Rule from Day 4 on: same voice approach as the long-form. Fenrir, emotional storyteller, "lively but never rushed:
  about 2.6 words per second ... a real dramatic pause before each twist" (Shorts stay a bit brisker than LF1's 2.3).
- Every voice run: pause_cap 0.7 s for Shorts (0.9 for long-form), then voice_qa.txt in the release: dropped/changed
  words, wpm (140-165 right, 175+ rushed), long silences. Read it before rendering; fix captions to what was said.
- Day 4 was rendered with the old brisk voice (build/share/luck-04-day4-v2.mp4): re-voice it with the new style first.

## Lesson 6 (18 Dec, Day 1 retention curve): the setup after the hook is where we lose people
- Day 1 lost the most (relative 0.54) at 5-19 s: date, full name, age, job, company. From 19 s on (the story moves)
  it was 0.9+ of similar Shorts and 95.7 % average view. Days 2-3 already cut the setup (lesson 3); keep it that way.
- Rule: after the hook, the next line is an action or a stake, never a CV. Name/date go on a lower-third card over action.
- Day 4 v3 already follows it: hook -> "Most people are never hit even once..." -> 1942 storm in 12 s, name only as a card.

## 19 Dec 2026: owner rejected Day 4 Roy Sullivan ("I dont like day 4 ... it's boring this one")
- Lesson 7: a list story (strike 1, 2, 3 ... 7) feels the same every beat and bores, even with re-hooks. Pick stories with
  ONE continuous life-or-death situation that gets worse minute by minute, then a turn and an ironic payoff.
- Owner chose a BRAND-NEW topic (not a built Day 5-31 story). New Day 4 = Anna Bågenholm, 80 min under the ice (1999).

## 19 Dec 2026: owner review of long-form lf01 (Joe Simpson) - 9 screenshots
1. 1:46 "going up": climbers sink INTO the mountain slope (bodies clip through terrain).
2. 1:59: two climbers on the ridge stand inside/on the cornice without real contact; same clipping.
3. 2:19 "and lands hard": the fall looks wrong (limbs bent apart, body doesn't fall like a body).
4. 3:17 "dragging": the rope passes THROUGH his head; the camera flies inside/outside the mountain ("out of the map"),
   also in the first shot.
5. 4:19 "and it's gone": his arm bends through his face/chest (wrong arm pose).
6. 6:05 / 6:41: no slope visible, the ground reads flat (the story is on a steep glacier/moraine).
7. Walking and crawling: feet GLIDE instead of stepping (foot sliding), even when crawling.
8. Voice: "sounds so boring at the end" -> wants a better, still free voice model.
Owner: research tools/skills first, don't start correcting yet.
Lesson 8: our QA (check_motion + stills) misses geometry bugs. Needed automatic checks: body parts below the terrain or
inside meshes, camera inside geometry, rope/props through heads, limbs through the body, foot sliding while in contact.

## 19 Dec ~14:50 UTC owner: "use qwen for the new voice and remake day 4 ... if its not good i will remake another style
## for all videos starting again from day 4 ... i will delete the other videos that are posted and start back from day 4"
- Day 4 (Anna) is back ON with the Qwen3-TTS voice. It is a test of the new voice + the new QA: the owner judges it; if it
  is not good, a new style for every video from Day 4 on. The owner deletes posted videos himself; I delete nothing online.
- Long-form lf01 video files deleted on request ("i dont need it anymore till i get a good result"): master, 1080p export,
  720p preview, big render folders. Kept: script, voice, words, code, qa jpgs.
- Lesson 9 (19 Dec): geo_check.mjs found what the stills hid: (1) IK reach() pulled whole bodies DOWN toward low targets ->
  friends sunk 0.5 m into the ice; fix ctx.reachNoY = true (bodies only slide, never sink) + fixed reaches; (2) people
  placed with a fixed offset from a prop ended up under it (skis through a friend's torso) -> place people from the prop's
  own direction (beside it, on the far side, outside the hole); (3) a walk path through the camera (dF at 59 s); (4) a
  zelva camera move that dives under the snow (fall shot). Run geo_check on EVERY episode before the full render.
- Lesson 10 (19 Dec): Qwen3-TTS reads ~2.7 w/s but leaves 0.6-0.7 s after every sentence (take 1: 128 s for a 96 s script).
  Fix: a "brisk pace, very short breaths" style before every beat instruct, gap 0.25 s, pause cap 0.42 s.

## 19 Dec ~18:05 UTC owner verdict on Day 4 (Anna, Qwen voice): "Day 4 is good"
- The Qwen3-TTS voice (CustomVoice 1.7B, speaker Ryan, brisk style, gap 0.25, pause cap 0.42) + the current ink style
  are approved. Keep this recipe for Day 5 onward; no new style needed.
- Pipeline that worked: qwen_voice.yml (CI) -> warp_map + make_voice_map -> geo_check (fix everything not intended) ->
  one still per shot -> full render (3 parts, ~53 min) -> sfx_real + mix_real -> QA -> send. Still needs the owner's OK
  before anything is queued.
- Lesson 11 (19 Dec daily run): Day 3 got the same reach as Day 2 at ~24 h (1185 vs 1128 views) but half the like rate
  (2.1 % vs 4.5 %) and a third of the comments (3 vs 9). Day 2 = ONE impossible number up front ("10 km, no parachute");
  Day 3 = three ship events to follow. Change for Day 5: open on one hard, impossible number ("three days at the bottom of
  the sea, in a sunken boat") in the first line and in the title; keep the middle to one place (the air pocket).

## 20 Dec: Day 5 "looks good but I want more camera movements like zelva studio"
- Day 5 animation-engine look approved in principle; cameras were too still (only 0.2-0.4 m drift, 2-4 deg zoom).
- Fix: a camera layer `zelva()` in the scene file, built from zelva-camera-v2.md: push-ins with ease IN (crash on shock words:
  hook, cold), pull-outs for loneliness (fourfeet, walls, onlyone, sixty), orbits on hero/wide shots (name, storm, kill,
  chamber, question, helmet), crane down/up (seabed, coast, alone, surface, kill), slide along the divers, whip pans only as
  transitions (coast>storm, walls>cabin, ascend>chamber, + whip-ins on seabed, divers, found, twist) with motion blur,
  roll ~1 deg, light handheld jitter, impact shakes on capsize/thump/grab.
- Lessons: inside small rooms NO orbit (search orbit put the eye in the wall = black frame) and keep pushes <= .15 on
  shots already framed close (listen, sixty, light, grab cropped the face). Crash pushes only where the base framing is medium.
- Rule for every future video: every shot gets a named move; no shot is a plain drift unless it is a "time passes" hold.

## 20 Dec ~04:20 UTC owner: "Make day 5 and make sure you're using a good voice that is more emotional"
- Day 5 is rebuilt with the zelva-camera-v3 moves + a new, more emotional Qwen take.
- Two takes (CI, free): emotion instruct PER LINE (23 beats), no "brisk, never slow" style, pause cap 0.6.
  A = Ryan: 138 s, 101 wpm, flat contrast (joy vs whisper +0.3 dB), dropped "this is the" in the last line -> rejected.
  B = Aiden: 93 s, 149 wpm, pace varies 69-219 wpm per line, joy vs whisper +2.8 dB -> chosen; line 20 dropped
  "pressure chamber so his body could adjust" -> retake of only that line (two seeds), spliced in.
- Lesson 12: a style line like "brisk, never slow" flattens every emotion instruct; put pace control in pause_cap instead.
- Lesson 13: Qwen sometimes silently drops the end of a long line; QA (word match) catches it; retake that beat only.

## 20 Dec: "Make sure that the environment is better in the background" (Zelva again: camera + backgrounds)
- Owner wants richer backgrounds like Zelva. Study in brain/zelva-backgrounds.md.
- Lesson 14: never leave a void behind the character. Every set needs texture, 3-6 props that say what the place is,
  one motivated light, and a far layer (haze/backdrop). Check the background of EVERY still, not only the character.
- Lesson 15: the engine's stock sky streaks at the horizon in storm/night light and under water; cover it with the
  underwater gradient backdrop or the open-sea plane, and apply engine_sky_horizon.patch.
- Lesson 16: a capsized/sunk vessel has no lit windows.

## 20 Dec: lessons from the Ricks Clips kit remake of Day 5
- Lesson 17: 9:16 frames are narrow: horizontal half-width = dist * tan(fov/2) * 0.5625. Two characters need the camera ~2.4 m back at fov 40+.
- Lesson 18: floating props, cables, containers and cranes drift in front of faces. Check every shot midpoint still for blocked faces and move the prop, not the camera.
- Lesson 19: ink outline passes draw net-like lines on a displaced sea. Exclude the water from the ink pass.
- Lesson 20: palms built from straight boxes read as wind turbines; leaves must droop.
