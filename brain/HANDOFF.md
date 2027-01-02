> **NEWEST STYLE RULE: brain/OWNER-STYLE.md (29 Dec, 2.5D look of The Wrong Car + the two pasted scripts). It wins over everything older in this file.**

# HANDOFF - START HERE in a new chat (updated 2026-12-21 ~20:30 UTC, Day 1 recount)
Read this block first, then channel-rules.md, feedback.md, mistakes.md, after-31-plan.md. Everything older below the line is history.

## 1. Where things live
- Brain (rules, facts, logs): repo Vicevinnybeats/Shorts, folder brain/. Branch claude/dazzling-bohr-1cenfq.
  Commit: `cd /home/user/shorts && git add brain && git commit -qm "..." && git push -q origin claude/dazzling-bohr-1cenfq`
- Code: repo Vicevinnybeats/LittleEpicShorts (PUBLIC, never commit secrets or study frames), same branch.
  Code commits end with the Co-Authored-By + Claude-Session lines. No PRs unless the owner asks.
- Never touch Vicevinnybeats/Vinny-Portal-website or any other repo.
- build/ is gitignored: rendered MP4s live only in the session container (and the copies sent to the owner).
- Channel: "Survived Anyway", YouTube UCHqKyg0VL--pUm6gAz6p9fA. Owner in Europe/Brussels (UTC+1).

## 2. Owner's standing rules (short)
- Free tools only. No paid AI APIs, no API keys. Higgsfield credits = never (balance 0). ElevenLabs = never.
- Never publish, upload or queue anything without the owner's explicit OK. One day at a time; send each video and wait.
- True stories: every fact 2+ sources (brain/epNN-*-facts.md), survivor is the hero, no gore, no logos/flags, re-hooks TRUE.
- Picture: text inside the frame, real body motion in every shot, check every still (faces not blocked).
- Sound: voice first, music low (~-26 LUFS under voice), final ~-14 LUFS. Posting files < 100 MB (crf 18, maxrate 7M).
- Comment replies: 4-18 words, no periods, no emojis between phrases, religion-neutral, answer replies in threads too.
  Never reply to "Both lol" (thread UgzhHC0lg1XQyBXneup4AaABAg): owner declined.
- Never retry: YouTube thumbnail update (denied), ElevenLabs, GitHub release create/delete/edit (403).
- Buffer -> YouTube failed on the first try 3 days running: check ~10 min after each 19:00 UTC slot; re-queue only with OK.
- Use mybrain (`mybrain query ...`) before searching code; keep mybrain-out/ out of commits.

## 3. NEW COUNT: the Zelva Okene video is DAY 1 (owner, 21 Dec 20:23 UTC)
Owner: "upload already the first video today and it count again as day 1". The Harrison Okene video (Zelva look) is
posted TODAY and is Day 1 of a fresh count. The next video is Day 2. (Old Days 1-4 stay live on the channel.)
- Drive main folder: "5 - Trapped at the Bottom of the Sea for 3 Days (post).mp4" id 1GfI7f8ENTdl1PAmpsAsk_0Tgxmw-iKB7
  (85,653,762 bytes, shared by link). Texts: LittleEpicShorts episodes/luck-05-full/post.txt.
- Buffer 21 Dec 20:35 UTC: YouTube 6b298ad41eefaf90420d9e0f, Instagram 6b298ae11d2449b04f09e099, TikTok 6b298aed952d1c46e703372e.
- DELETED by owner 21 Dec ~20:27 UTC (no longer queued): the 22 Dec 19:00 UTC posts of the same video: YouTube 6b2989e937af2ee42f097d34,
  Instagram 6b2989f642c678e3890066f9, and probably a TikTok one (that call timed out but likely went through).
- Check YouTube ~20:46 UTC (search forMine). Buffer -> YouTube failed on the first try before: if missing, ask the owner,
  then re-queue YouTube only.
The other two cuts (not used, kept as options): build/share/luck-05-okene-emo.mp4 (animation-engine 3D, 48 MB) and
luck-05-okene-kit.mp4 (Bruce / Ricks Clips kit, 39 MB). Zelva = build/share/luck-05-okene-zelva.mp4 (86 MB).
- If the MP4s are gone (new container): the owner has the sent copies, or re-render (~1.3 h each):
  - kit: download https://bruce-stickstyle.pages.dev/assets/ricksclips-style-kit.zip, `python3 tools/new_project.py okene`,
    then follow LittleEpicShorts pipeline/kit/okene/README.md (patch render.mjs to load playwright via createRequire from
    /opt/node-tools/node_modules/playwright/index.js). Captions: pipeline/kit/okene/words.json.
  - zelva: same project copied to okene_zelva + pipeline/kit/okene_zelva (zel.js appended to web/toon.js, story.js, main.js),
    captions with the Zelva kit's tools/captions.py (needs {"words": [...]}) and Poppins-ExtraBold (google/fonts on GitHub).
  - audio: voice episodes/luck-05-emo-b/voice_spliced.wav; fx pipeline/three/sfx_real_ep5ae.py --warp; mix pipeline/audio/mix_real.py.
- Kits: Bruce kit (MIT, @caesarscales) and Zelva kit (zelva-kit.pages.dev, MIT, @nicoovance). Both hosts are on the env allowlist.
  The Zelva kit's own pipeline is paid (Higgsfield + ElevenLabs): only its look rules + captions are used. Its reference
  frames of Zelva videos are private study material: never commit or upload them.

## 4. Channel numbers (21 Dec 20:20 UTC, videos.list)
- Day 1 mOYTwTCtKaM (16 Dec): 970 views, 28 likes. Day 2 h3127B4Ri-M (17 Dec): 1301 views, 58 likes, 9 comments.
- Day 3 DG5k1r5Rjxs (18 Dec): 1243 views, 25 likes. Day 4 uli5Lht1qg0 (19 Dec 21:08): only 12 views after 2 days -> check why
  (late upload? Buffer retry?) and tell the owner. Nothing posted 20 + 21 Dec (Day 5 waiting for the owner's choice).

## 5. Open items for the next chat
1. DONE: owner deleted the duplicate 22 Dec Buffer posts. Confirm Day 1 is live on YouTube/IG/TikTok.
   Next: Day 2 of the new count (Zelva look?) -> send to owner, wait for OK, then queue.
2. Look into Day 4's 12 views (YouTube Analytics, traffic source) and report.
3. Daily analytics run was missed on 20 Dec (session idle); last comment check 21 Dec 20:20 UTC: nothing new.
4. Unanswered question to the owner: test the cartoon-shorts-kit style for Day 6?
5. Scheduled tasks (they fire into the session that created them; recreate in a new chat if needed):
   - comment replies every 2 h at :01 UTC (trig_01HKVKr3eNYnZCSoVmpL7dF7)
   - daily analytics + next-day build at 20:43 Brussels (trig_01DAKCNa7MD8BfxuNWAu6srm)
   - week-1 review 23 Dec (trig_01HsMMr28dHhbkLRkgGTsiMg)

## 6. Session 21 Dec ~20:30 UTC (new chat, LittleEpicShorts branch claude/gallant-keller-9v6twk)
- New cloud environment "Survived Anyway shorts" (personal, both repos) allows bruce-stickstyle.pages.dev + zelva-kit.pages.dev.
- Day 2 (new count) = Nicholas Alkemade in the Zelva look: episodes/luck-06-zelva (script, qwen.json Aiden per-line emotion,
  post.txt). Voice: qwen_voice.yml run 50891987665. One builder agent builds pipeline/kit/alkemade_zelva ->
  build/share/luck-06-alkemade-zelva.mp4. Owner 21 Dec 20:29: "check day 1 and upload it today when finished".
- Day 1 LIVE on YouTube 21 Dec 20:35:05 UTC: https://youtube.com/shorts/9Maxr5DGalA (Buffer worked first try this time).
- Owner 21 Dec: "Send Day 2 first" -> when the Alkemade video is done, send it to the owner and WAIT for the OK before Drive/Buffer.
- Owner 21 Dec: "make a better version of Day 2 with better camera movements" -> builder told: apply zelva-camera v1-v3 fully, big visible moves every shot (crash push-ins, pull-back reveals, orbits, crane through branches, dolly zoom, tumbling fall cam, whip transitions), plus a start/end framing check per shot.
- Owner 21 Dec: "start making day 3, dont upload" -> Day 3 (new count) = Ann Hodges (meteorite), episodes/luck-07-zelva, voice run 50909270892, second builder in worktree /home/user/wt-day3 (branch day3-hodges, merge later), full render waits for Day 2. Owner also said: keep ALL old videos (delete nothing).
- 21 Dec ~23:00 UTC: Day 2 Alkemade DONE + SENT: build/share/luck-06-alkemade-zelva.mp4 (84.7 MB, 93.4 s, -14.2 LUFS, 46 shots, all with big named moves, camcheck.mjs). Voice qwen-luck-06-zelva-12 (all 200 words heard). Code pipeline/kit/alkemade_zelva (4f84b2d, 9395ac8). Weak: dark shots (Night., Stars spinning), sfx are earshot renders (openverse blocked), low-contrast caption on the certificate. WAITING for owner verdict.
- Day 3 Hodges DONE + SENT: build/share/luck-07-hodges-zelva.mp4 (79.7 MB, 87.7 s, -14.2 LUFS, 45 shots, camcheck all BIG). Voice qwen-luck-07-zelva-13 (219/221 words). Code pipeline/kit/hodges_zelva (5c0afc1, merged into claude/gallant-keller-9v6twk). Seen in sheet: Ann wears a purple coat + hat from ~54 s (can read as another woman), farmer car shot (80 s) reads poorly, lying-down faces very tight. WAITING for owner verdict; post nothing.
- Owner 22 Dec: "Edit day 6 and 7, the persons are not always on camera, make them again in the center always" -> re-making Day 2 (luck-06 Alkemade) and Day 3 (luck-07 Hodges) with the new centering rule (channel-rules.md bottom). Post nothing.
- Owner 22 Dec: "Stop and remake them using this skill (github.com/hieudvu/beomap-lab) combined with the last one" -> Day 2 + Day 3 re-made with the zelva-animated grammar (hold-burst-hold, 26-34 shots, captions at 78 %) + the centering rule. Same voices.

---------------------------------------------------------------------------------------------------------------
# (history below)
# HANDOFF - where we left off (2026-11-21 16:05 UTC) - read this FIRST in a new chat (owner wants: brain, not chat history)
Work branch: claude/determined-feynman-hahwfr (NOT merged to main; render on this branch). Repo is PUBLIC.

## NOW (open items, in order)
>>> 2026-12-16: ALL 31 Unbelievable Luck videos + post txts are on Drive (folder 'Unbelievable Luck - Shorts'), old Day 1-6 files trashed. Drive ONLY. NEXT (only on owner's go): after-31-plan.md (channel name, Zapier scheduled uploads, retention analytics). Staging copies trashed (owner asked).
>>> NEW (2026-11-30, branch claude/dazzling-bohr-1cenfq): owner wants a new FORMAT: Zelva-style true-story shorts
>>> about famous people (style breakdown: Vicevinnybeats/LittleEpicShorts docs/zelva-style-breakdown.md). Episode 1 =
>>> episodes/le-ronald-wayne ("He Sold 10% of Apple for $800"): script + RESEARCH (fact-checked) + STORYBOARD written.
>>> Owner asked for a NEW voice (not Algieba): full-script takes Rasalgethi/Schedar/Sulafat in health/voice/takes/le-ronald-wayne
>>> (workflow voice-take.yml). WAITING: owner picks voice + approves script + decides visuals (Higgsfield has 0 credits).
>>> START HERE (2026-11-28, later): Live Events #1 = ECLIPSE (episodes/wi-eclipse-2027). Script approved, built
>>> (5a1c626). RENDERED (run 46177343002, 78 s) + final frame sheet checked (cues in sync, no double text, glasses safe)
>>> + PREVIEW SENT 2026-11-28 19:20. WAITING for owner verdict -> Drive (brain/drive.md) only after approval.
>>> Known small issues: bird covers Remy's face (birds shot), card D text small, Sun drawn ~30 deg high (real ~75).
>>> Earlier START HERE (2026-11-28): What If 1-9 (all GTA 6) are DONE and in Drive "What if" folder (mp4 + txt each).
>>> NEXT: owner picks from the non-GTA LIVE-EVENT "what if / imagine" ideas in brain/topics.md (eclipse 2027, moon
>>> landing 1969, rocket launch, World Cup final, Woodstock). Then: fact-check -> script.txt + RESEARCH.md -> one builder
>>> per video using brain/BUILDER-BRIEF.md (worktree, max 2 renders queued) -> check frame sheet for double text ->
>>> GO_FINAL -> send preview -> Drive after approval (brain/drive.md flow). Older items below are history.
0. (2026-11-27) Owner approved GTA 6 #7-#9 (What if / Imagine, not game-vs-real): wi-gta-snow, wi-gta-npc,
   wi-gta-respawn - built (#7 c018803, #8 d9fe365, #9 a3722fd); all three GO_FINAL renders queued -> check, send
   previews. ALL THREE RENDERED + SENT: #9 respawn (run 45982716765, 78 s, clean colours), #7 snow (run
   45984610895, 68 s), #8 NPC (run 45991415866, 72 s; first #8 run was cancelled by the queue). Waiting for verdicts.
   AFTER THAT:
   owner wants NEW non-GTA "what if / imagine" suggestions about LIVE EVENTS - 5 ideas PROPOSED (topics.md), waiting.
   #5 money + #6 breath still waiting for owner verdict (Drive after approval).
00. (owner 2026-11-26) "Make 2 and 3": two builder agents in separate worktrees on separate local branches
   (lesson: never two builders on one checkout). What If 2 = bright restyle of wi-gta-leonida; What If 3 = build
   wi-gta-physics (script fact-checked 2026-11-26, unchanged). Same look/rules as What If 1. Then GO_FINAL each,
   previews to owner; Drive only after approval.
   STATUS 2026-11-26 ~17:35: What If 2 restyled (673aa8f) render started; What If 3 built (9a223fd, 7 new models,
   question card fixed to A-D) render queued after it. What If 2 DONE + SENT (run 45868417105, 102 s, 1-5 kHz -22.5,
   A-D captions verified). What If 3 DONE + SENT (run 45868954706, 89 s, 1-5 kHz -22.0). Both WAITING for owner
   2026-11-26 owner: make #4-#6 ONE BY ONE. #4 wi-gta-healing: script + RESEARCH written (fact-checked) -> builder
   Builder resumed + DONE (860b2fd, 8 new models); RENDERED + SENT (run 45906889106, 78 s, 1-5 kHz -21.1).
   What If 4 APPROVED + in Drive (2026-11-27). Owner: "make 5 and 6" -> scripts + fact-check written
   (wi-gta-money, wi-gta-breath), two builders in separate worktrees, then GO_FINAL each, previews.
   STATUS: #5 built (cbc7ecb, 8 models) render started; #6 built (666dc6d, 7 models + library/stick3d/water.tsx)
   render queued. #5 DONE + SENT (run 45920511178, 82 s, 1-5 kHz -22.5). #6 rendered (run 45920660937) but had 2 double-text
   labels -> fixed (e303789), re-render DONE + SENT (run 45927056138, 85 s). Both #5 + #6 WAITING for verdict. Drive only after approval.
   (Earlier: stopped by the 5-hour usage limit; resume = SendMessage to the builder.) Restart the builder
   (same brief as What If 3, see channel-rules) after the reset.
   UPLOADED 2026-11-26: What If 2 + 3 in Drive 'What if' folder (mp4 + txt). Next: owner approves 3 new GTA titles
   (brain/topics.md #4-#6) -> fact-check -> scripts -> build one at a time. Then the new theme test.
* REMEMBER (owner 2026-11-24): after GTA What If #1-#3 -> a NEW THEME test video; more named camera moves per shot
  (pull back, dolly zoom, crane + land, push-in, orbit, tracking, low angle, top-down). Details: channel-rules.md bottom.
0000000000. WHAT IF 1 APPROVED + IN DRIVE 'What if' folder (2026-11-23, 68 MB mp4 + txt). Owner: do nothing else
   until he asks. Next (only on request): What If 2 bright restyle (owner may test Blender MCP locally first).
   History: CAPTION FIX re-render SENT (run 45074484655, 88 s, PLAY/SLEEP/REPEAT verified). Earlier: (run 45068163389, 84 s, Gemini Algieba confirmed in log, 213 words aligned,
   1-5 kHz -21.8). Waiting for owner verdict. Known weak: dark couch, faint WHAT IF title, props near captions.
   Was: GO again (owner ~21:15): What If 1 bright restyle + motion skill rules (brain/motion-design.md) + Algieba.
   Builder stopped; only done: 6 bright-look Blender scripts (city_block, desert_mesa, cloud_puff, cactus,
   window_frame, palm_tree_day; palm_tree.py restored for What If 2). daylight.tsx + story restyle NOT started.
   Was: (2026-11-22 ~20:45) GO for What If 1 in the BRIGHT big-3D-world daylight look (cloud only), Gemini Algieba.
   Builder agent re-styles episodes/wi-gta-nosleep (keep script, cuts, Remy, no double text). Then GO_FINAL, preview.
   What If 2: owner tests Blender MCP locally first; wait for his models/feedback.
000000000. (2026-11-22 20:20) GEMINI_API_KEY secret ADDED. Gemini samples OK; owner PICKED ALGIEBA, wired as render-final default (Kokoro fallback). Gemini = default voice for all videos (after owner picks a
   voice from the samples). Next build (on "go" only): What If 1 GTA story in the bright daylight big-3D-world look
   (owner reference stills) with Remy. Not started.
00000000. (2026-11-22) Gemini TTS option: pipeline/voice/gemini_tts.py + gemini-voices.yml (committed [skip ci]).
   WAITING: owner adds GitHub secret GEMINI_API_KEY -> dispatch gemini-voices on this branch -> send samples -> pick ->
   wire "tts": "gemini" into render-final (voice -> align_words.py) -> re-render What If 1 + 2 if he wants.
0000000. (owner 2026-11-22) slower voice + spaces between sentences -> flow "spaced" (speed 0.97, 0.38 s / 0.65 s).
   What If 1 slower DONE+SENT (run 45038579654, 90 s, 1-5 kHz -20.3; small issue: DAY 2 chapter overlaps the
   SHE SELLS bubble for a moment). What If 2 slower DONE+SENT (run 45038587691, 93 s, 1-5 kHz -20.3).
   Both WAITING for owner verdict -> approved: Drive 'What if' folder (brain/drive.md). Next: #3 wi-gta-physics on 'go'. Next topic = #3 wi-gta-physics (script ready, not built).
000000. (owner ~20:20) "make both videos for now" without picking a voice -> kept Kokoro am_liam (default).
   What If 1 (cuts + am_liam, run 44939643924, 68 s, 1-5 kHz -20.0) SENT. What If 2 RENDERED (run 44947593679, 69 s, 1-5 kHz -20.1) and SENT 21:18. Both waiting for owner verdict;
   approved -> Drive 'What if' folder via Zapier + drive-put (brain/drive.md).
   Voice pick from health/voice/compare still open; a different voice = re-render (picture timing follows the voice).
00000. (owner ~19:25) "use GitHub tools for good voiceovers, it's a loop; fix video 1, then video 2".
   What If 2 render CANCELLED (run 44940497484). tts-compare DONE (6 files in health/voice/compare/, sent 20:17) ->
   -> he picks -> wire engine into render-final -> re-render What If 1 (re-edit 1fac241 already has real cuts) ->
   owner OK -> only then What If 2 (f0c934a, GO_FINAL file exists; re-touch it to render).
   Note: What If 1 render with cuts + am_liam finished (run 44939643924, preview committed) - NOT sent, voice will change.
0000. (owner ~19:05) "No cuts, everything pasted together" -> What If 2 render CANCELLED (run 44938267008).
   Voice: natural = per-line takes + 0.45 s pauses (kokoro_tts.py, render-final default). Picture: builder re-edits
   What If 1 into real shots + cuts with @remotion/transitions; then the same for What If 2. Then render both, previews.
   STATUS: What If 1 re-edit DONE (1fac241, 23 shots, hard cuts + 5 transitions), render started. What If 2 next.
000. (owner 2026-11-21 ~18:30) Voice am_liam natural 1.05 = default. BOTH videos in progress (owner asked for both):
   What If 1 fix (no double text, microsleep framing, calm motion graphics) + What If 2 (wi-gta-leonida) remake in Stick3D
   + Blender props + lighting/shadows/camera carry-over, am_liam. One builder agent per video. Then GO_FINAL each,
   previews to owner. Items below are history.
   STATUS: What If 1 RENDERED (run 44936176684): 54.6 s, am_liam ~3.9 words/s (same rate as the sample owner chose),
   master -14.1, 1-5 kHz -20.0 (clearest so far). Preview sent, WAITING for verdict.
   What If 2 rebuilt (75f8ed6, 7 new Blender models, stills checked) -> GO_FINAL render started.
   Lesson: two builders on one checkout -> a stale-index commit deleted files; use a worktree on a SEPARATE local branch.
00. OWNER: bm_george "not natural, too slow" -> voice-samples.yml makes 11 Kokoro voices (natural flow, speed 1.05)
   into health/voice/samples/*.mp3 -> send to owner, he picks -> set render-final default + episode.json
   (NARRATOR_FLOW natural must be wired into render-final's Kokoro step), then re-render What If 1, then What If 2.
0. What If 1 REDO RENDERED (run 44927000990, 106.7 s, bm_george; master -14.1, 1-5 kHz -23.9, bass -15.7). Preview sent to
   owner - WAITING for verdict. Seen in frame sheet: microsleep shot frames Remy half off the right edge (fix if owner
   wants changes). Then: Drive "What if" folder via Zapier + drive-put (brain/drive.md), then What If 2.
   Items 1-3 below are history (owner dropped his clone).
1. What If 1 sound fix DONE (remix 2, run 44922935325): clarity band 1-5 kHz -28.3 -> -23.4 LUFS (old What If 2 -23.7,
   gta-radio -21.2), bass -17.0, master -14.1; voice_eq in episode.json, music level_lu -19. Preview sent to owner,
   WAITING for verdict. GitHub artifact downloads are blocked by this sandbox's proxy -> deliver via repo preview or Drive.
2. Owner voice complaints (What If 1 render): "not natural, phrases glued, muddy, not loud/clear, old videos were louder".
   Done: clarity EQ (no afftdn denoise), music lower. Still open: NATURAL FLOW -> regenerate voice with chatterbox
   --chunk-chars 160 --exag 0.5 --cfg 0.5 --gap 0.35 --ref-len 20 (test: voice-compare.yml run 44921323877, artifact
   final-voicecompare, A=old B=natural C=Kokoro; not yet sent to owner). Then wire chosen settings into render-final.
3. Muddy REFERENCE: assets/voice/owner_ref.wav.enc was over-cleaned (denoise + pauses cut). The original
   "Vincent_Short_Voice.mp3" (4 min) is NOT in Drive anymore -> asked owner to re-upload it in chat. If he does: make a
   new lightly processed ref (no denoise, keep natural pauses, loudnorm), encrypt with a NEW key (openssl aes-256-cbc
   -pbkdf2), owner adds it as secret (e.g. VOICE_KEY2) - never commit plain audio, never print the key except to owner.
   "Vice vinny New school samples.mp3" = a mastered beat (FL Studio, -6.6 LUFS, no pauses), NOT a voice reference.
4. After owner approves What If 1: full MP4 to Drive "What if" folder as What If 1 (flow brain/drive.md: Zapier
   resumable session + drive-put; render-final's own Drive step is skipped - no rclone secrets). Then What If 2 remake.

## What exists now
- What If 1 rebuilt in Stick3D (owner's pack look AS-IS, Golden Neon colours only) + 12 Blender .glb props + lighting rig
  in every scene (commits face8f4, 7d5cec9). Script facts fixed: "AT the drink-drive limit", "tongue twisters".
  Metadata: contains_synthetic_media true + "Narration: AI voice clone of the creator's own voice."
- Voice: Chatterbox (MIT) owner clone = DEFAULT narrator in render-final (episode.json "clone" default owner; "none" ->
  Kokoro). Settings exag 0.65 cfg 0.4 ref_start 20 pause 0.42 (overridable per episode: exag, cfg, ref_start, pause,
  voice_eq, clone_engine). Default chain now = clarity EQ (see render-final), NOT afftdn.
- Blender: headless Blender 4.2 LTS on Actions (.github/workflows/blender-models.yml, on push blender/models/**).
  Scripts blender/models/*.py -> library/models/<name>.glb + previews/; loader library/stick3d/glb.tsx (falls back to
  box props); public/models -> ../library/models. Table of models: brain/stick3d/README.md "Blender objects". REUSE first.
- Remix sound only (5 min, no new picture): remix-audio.yml (inputs episode, run_id; dispatch on this branch).

## Series state
- Old series (TheLittleEpic, 2.5D): videos 1-13 in Drive folder 1-uCqfGVyoJBbyNCT8zVw0PvM1xXqFMlh. Done; pizza = #14 paused.
- WHAT IF (GTA 6, 6 videos, ONE AT A TIME), Drive "What if" 1C3YDZzPqlFhBQM_7rurN7XRCnhhyqT_o. #1 in review, #2
  wi-gta-leonida remake next (same Stick3D + Blender + lighting), #3 wi-gta-physics script ready, #4-6 queued.

## Owner decisions (details: brain/channel-rules.md bottom)
- Free only, never publish, never spend Higgsfield credits (balance 0, free plan), no owner computer (no Blender MCP /
  Higgsfield Bridge). VoiceStudio/OmniVoice = non-commercial licence -> not used.
- Every scene: decent lighting (key + fill + rim, motivated practicals). Main props = Blender .glb, saved for reuse.
- Cheap mode: read brain first, mybrain query before code, write+fact-check script yourself, ONE builder agent per
  video, max 1-2 fix rounds, stop after each video. Agent World paused.
- Commits with [skip ci] skip ALL push workflows; pushing episodes/** (without it) triggers render-stills (-> Drive stills).
  GO_FINAL commit must NOT have [skip ci]. Bot commits (stills/health/log) land on the branch: git pull before push.

>>> 2026-12-04: Episode 03 "He Kept The Light On For 20 Years" (lighthouse, ORIGINAL story, owner picked pitch #2).
>>> LittleEpicShorts episodes/03-lighthouse: script.txt = 45 s TEST (owner asked half length first), script-90.txt = full.
>>> New pipeline: character sheets -> every shot drawn from them (Qwen-Image-Edit multi-image, 4 steps, 640x1136),
>>> Wan 2.2 I2V-A14B Q4 GGUF + Lightning for 5 hero clips, Real-ESRGAN animevideov3 upscale. make-episode run 47320870105.
>>> After the test: owner reviews, then the 90 s version.

## 2026-12-04 16:31 UTC - lighthouse v2 full video started
- Owner asked: re-analyse the 3 Zelva videos (tools + web), then make a complete video.
- Measured: 25-31 shots per 90 s, ~3 s each, nearly all with in-frame motion, big 2-12x camera moves (details in LittleEpicShorts docs/zelva-style-breakdown.md section 10).
- New plan in episodes/03-lighthouse/shots.json: 17 shots, every one a Wan 2.2 I2V clip with the camera move first in the prompt, new style text, redesigned characters (no ball nose). Old plan kept as shots-v1.json.
- Code-drawn test (pipeline/celink) shown to owner: consistent but not the Zelva look.
- Run 47376907487 in progress.

## 2026-12-04 20:40 UTC
Lighthouse v2 done (release episode-03-lighthouse-3), sent to owner. Faults and prepared fix in render-log. Next: owner verdict, then re-run with the fix (dispatch make-episode.yml, episode 03-lighthouse).

## 2026-12-05 00:31 UTC
Owner: "Make the cat that rode bus 42, script and video at once". Episode 04-cat-bus-42 (LittleEpicShorts) written: 13-line
script with a guess-in-the-comments ending, 17 moving shots, sheets cat/nadia/henri/henri2. Run 47454931560 started (~4 h).
Includes the v2 fixes (empty-scene prompt, named characters, four-legged cat sheet). Next: download release, check, send.

## 2026-12-05 04:35 UTC
Cat video v1 done and sent (build/share/cat-bus-42-v1.mp4). Nadia drawn as a man -> sheet fixed, not re-run. 05-baker script written, waiting for OK.

## 2026-12-05 owner picked "Unbelievable Luck" (31 videos, brain/series-unbelievable-luck.md). Waiting for his Zelva-look improvement list before episode 1 (Yamaguchi). Cat re-render + 05-baker parked.

## 2026-12-14 remake queue (owner: "remake all of them; continue when the limit hits and my computer is off")
- Hourly scheduled task "Shorts remake: hourly resume" fires into this session (resumes stopped agents, runs the queue).
- Queue: character bodies (before/after to owner) -> camera presets Days 1-8 + Day 9 build -> full re-render Days 1-9
  one at a time (ink B) -> mix with build/three/epN/audio_real stems -> checks -> replace on Drive -> build Days 10-14.
- 2026-12-15 03:30: Days 1-11 built (camera presets, bodies, ink B, real sound stems). Day 1 rendered in ink:
  build/share/luck-01-day1-ink.mp4 (93.2 s, -14.0 LUFS, sheet OK). Render manager v2 renders Days 2-14 (no uploads);
  builder makes Days 12-14. Drive uploads need the owner's approval prompt -> do all uploads together when the owner
  is back. Current Drive ids: 1 1fCOoEnIjAioe3_qrnN8aaDek8QIGxTnV, 2 1juSzJdVlC0mztUbu9J2PHGgx_aQcOgsT,
  3 1NLIYCP40ut3JjpN31bHvOxhrlzTSY_bg, 4 1woJwCqczbaMTeEsaTWVtAZM91XBhU7wl, 5 1bP8pODwyCHZUYcYunzQiNia0BRyo2wyY,
  6 1Ns6aOJA8iXfJDykBkHExu4qooIzF8Uki (folder 1YEB0M-8xNapliuDjuRkxJrXCiY1bOWiw, staging 1Jt8dk9P8FMI9Q_R5WIdbOYrrOvdQKl_X).
- 2026-12-15 09:15 owner: "Make them al to 31 show them at the end before upload". Days 1-12 ink mp4 done, 13-14 rendering.
  Days 15-31: builder A (15,18,21,24,27,30), builder B (16,19,22,25,28,31 recap), builder C (17,20,23,26,29); story list
  in series-unbelievable-luck.md. Render manager v2 renders up to Day 31 and deletes each day's frames once it passes.
  At the end: send all 31 videos to the owner, and upload NOTHING until they approve.
- 2026-12-15 ~22:00: ALL 31 DONE. build/share/luck-NN-dayN-ink.mp4 for Days 1-31, all "QA passed" (qa-log.md),
  1080x1920/30 fps, -14.0 to -14.4 LUFS. All 31 sent to the owner to watch. Day 22 = Shackleton's Endurance (swapped,
  Prosperi's story is contested). Hourly scheduled task disabled. WAITING: the owner's verdict on the 31 videos, and which
  to upload to Drive (replace 1-6, add 7-31 with post txt; brain/drive.md flow). Then after-31-plan.md (channel name, Zapier, analytics).

### 22 Dec ~11:25 UTC: Day 2 v3 sent to owner
- File: LittleEpicShorts/build/share/day02-alkemade-v3.mp4 (93.36 s, 84.6 MB, -14.0 LUFS, TP -2.0). Code: pipeline/kit/alkemade_zelva (commits 9349b8f, 0c26b72, 1582c44).
- beomap grammar: flow moving 46.1 %, fast 17.4 %, 34 cuts; centercheck 0 fails.
- Known weak: "The plane" caption hard to read in the fighter shot; he is tiny in dark/forest; certificate caption low contrast.
- Waiting on owner corrections + OK. Day 3 still paused. Nothing posted.

### 22 Dec: owner dropped Alkemade as Day 2, GO on Ann Hodges as the new Day 2
- Owner: did not like the Qwen voice, captions too small, disliked the Alkemade story; "Make the whole video ... new voice ... viral ... look at the length ... start making it".
- New Day 2 = episodes/day02-hodges (LittleEpicShorts): ~50 s, landlady/lawsuit angle, title "Her Landlady Sued Her Over A Space Rock".
- Voice: Chatterbox (MIT) via qwen_voice.yml ("engine": "chatterbox" in qwen.json), run 14 -> release qwen-day02-hodges-14.
- Builder a4c71532014bce8e5 makes build/share/day02-hodges-v1.mp4 (captions ~104 px). Alkemade v3 stays saved. Day 3 next = Laura Buxton.
- Send to owner, wait for OK. Nothing posted.
- 22 Dec: owner picked the VOICE = Kokoro am_michael ("1 is good and let it talk a little bit faster and make the video"): speed 1.12, gap 0.22, via pipeline/voice/kokoro_voice.py + episode kokoro.json. Use it for the new videos. Word timing: release qwen-day02-hodges-15. Full render started.
- 22 Dec: Day 2 Hodges v1 SENT to owner: LittleEpicShorts/build/share/day02-hodges-v1.mp4 (45.3 s, 41.5 MB, -14.1 LUFS, flow 49.3/21.0 %, centercheck 0 fails; code pipeline/kit/day02_hodges, 6e81041). Waiting for corrections/OK. Not posted.
  My notes: ~5 s without a person (bang, ceiling/radio, scale); rock hangs in the air ~1.5 s in the hook; reporter shown on the word "Police."; tug + "whose rock" shots have small faces.
- 22 Dec: owner "fix the weak spots and send it again" -> v2 in progress (builder a4c71532014bce8e5): faster hook, person in every shot, policeman on "Police.", bigger faces in pair shots, captions ~118 px. Output build/share/day02-hodges-v2.mp4.
- 22 Dec: owner "start making day 3 but dont upload" -> Day 3 = Laura Buxton, ~45 s, title "Her Balloon Flew 140 Miles To Find Her", Michael 1.12. Worktree /home/user/wt-buxton (branch day03-buxton). Never post without OK.
- 22 Dec: long-form research done (brain/longform-research-2026-12-22.md), 6 ideas given, WAITING for the owner's pick. Build nothing long until then.
- 22 Dec: caption lesson: ASS Fontsize is NOT the drawn size (Poppins 118 draws ~70 px). Set Fontsize so the DRAWN em is ~118. Sent to the Day 2 and Day 3 builders.
- 22 Dec: Day 2 v2 (day02-hodges-v2.mp4, 45 s, 41 MB, captions drawn ~118 px) checked and SENT to the owner. WAITING for OK; not posted. Code merged (1366887).
- 22 Dec 14:3x UTC: owner "Approve and post Day 2". Drive main folder "Day 2 - Her Landlady Sued Her Over A Space Rock.mp4" id 1GsfWCXUDKcYJmY7I71kOKkVonQrmq6PE
  (41 MB, anyone with link; staging 1oxcb-TJqPGA7t2IBTveIapWh8Gt7ZZF6). Buffer 22 Dec 19:00 UTC: YouTube 6b2a88cda05ddb036b0537a4,
  Instagram 6b2a88e199814e920f03f6a2, TikTok 6b2a88e9bd45b4f5e10c4566. buffer_count after adding: YT 3, IG 2, TikTok 2 -> OTHER scheduled
  posts exist (2 YT, 1 IG, 1 TikTok), contents unknown, asked the owner to look. Check YouTube ~19:12 UTC.
- Buffer needs https://drive.google.com/uc?export=download&id=<id>; the normal /view link is refused.
- RULE owner 22 Dec: TikTok always exactly 5 hashtags.
- 22 Dec: owner says the other waiting Buffer posts are deleted; only Day 2 should go out at 19:00 UTC (not checkable from here).
- 22 Dec: owner "Joe Simpson, start making it but dont upload" -> LONG VIDEO 1. New script LittleEpicShorts episodes/lf01-joe-v2 (10 chapters, 1647 words, cold open = the knife), Michael 1.06, 16:9,
  kit look, worktree /home/user/wt-joe (branch lf01-joe-v2), builder makes sets/cast first, full render AFTER Day 3 is done. Old ink version (episodes/lf01-joe-simpson, pipeline/three/src/lf01.js) kept.
  Fact fixes: "without a doubt" = Red Bull interview; "they thought it was a dog" = Red Bull; nothing invented. NEVER upload without OK.
- 22 Dec ~15:07 UTC: owner deleted ALL Buffer posts (3 old Day 1 copies were still queued for 19:00) and asked for a repost. Day 2 re-added for 22 Dec 19:00 UTC: TikTok 6b2a9219b6a1880cd90a95d3, YouTube 6b2a922bfc2f9a9ee205b11a, Instagram 6b2a9233ce13de4a3f054592; buffer_count 1 on each = clean. Earlier 6b2a88... ids are gone.
- 22 Dec 17:05 UTC: Day 3 Buxton v1 finished, checked (52.5 s, 1080x1920, -14.1 LUFS, 54.6 MB, flow 53.4/16.5) and SENT to the owner. Not uploaded; waiting for approval. File LittleEpicShorts/build/share/day03-buxton-v1.mp4 (gitignored). Joe Simpson: all 10 chapters laid out (252 shots), full render running in /home/user/wt-joe/build/lf01.
- 22 Dec ~17:10 UTC: owner APPROVED Day 3. Queued for 23 Dec 19:00 UTC: YouTube 6b2aae5857110e8fbb066b3f, Instagram 6b2aae636f784b8c7b082dcc, TikTok 6b2aae6ee5ff4172ab038f0d (buffer_count 2 each = Day 2 + Day 3). Drive main file 1nuc2BhGm4SV4-m2D-RrmBjpP0w2v5yoM, staging 1u9VUYzGp0eo0UuQwByzG6up16aqfHxyz.
- 22 Dec: owner "start making day 4 but dont upload" -> Day 4 = Flight 1549 / Sully (episodes/day04-hudson, worktree /home/user/wt-hudson, branch day04-hudson). Voice Michael 1.12. NOT to be uploaded without OK. Owner on Joe Simpson chapter 1: "the scenes look very good for me".
- 22 Dec: owner "start making day 5 but dont upload" -> Day 5 = Michael Packard, whale (episodes/day05-whale, worktree /home/user/wt-whale, branch day05-whale); Apollo 13 moved to Day 6 (too close to Flight 1549). The owner now asks for days in parallel; still NO upload without OK.
- 22 Dec ~19:05 UTC: LONG VIDEO 1 (Joe Simpson) v1 FINISHED: build/share/lf01-joe-v1.mp4 (9:27, 1920x1080, 659 MB, -14.4 LUFS), .srt, chapters.txt; my grids of the whole film looked good. Sent to the owner as lf01-joe-v1-review.mp4 (small copy). NOT uploaded, waiting for the owner. Note: YouTube long upload needs its own route (file is over 100 MB). Voice is only ~3 dB over the storm in the quietest parts of chapter 5: ask the owner to listen to 3:40-4:50.
- 22 Dec 19:12 UTC: Day 4 v1 finished and sent (build/share/day04-hudson-v1.mp4, 53 s). v2 being made: whole plane landing, smoke, runways, birds, clock. Not uploaded. Day 2 was NOT yet on YouTube at 19:11 UTC (scheduled 19:00).
- 22 Dec 19:12 UTC check: Day 2 still NOT on YouTube, no duplicates posted. Re-check at ~19:25 UTC. Nothing re-queued.
- 22 Dec 19:25 UTC: Day 2 STILL not on YouTube (25 min late). Asked the owner what Buffer shows. Nothing re-queued.
- 22 Dec ~19:27 UTC: owner APPROVED scheduling the IMPROVED Day 4 (v2) for 24 Dec 19:00 UTC on YT/IG/TikTok, once v2 is finished and checked by me (post text: LittleEpicShorts episodes/day04-hudson/post.txt). Day 5 and Joe Simpson: no upload OK yet.
- 22 Dec ~19:34 UTC: owner on Joe Simpson: "the long form is also good for me i like it" (look approved, upload date NOT agreed yet). Thumbnail made: build/share/lf01-joe-thumbnail.jpg. Thumbnail via API is 403, so the owner sets it in YouTube Studio.
- 22 Dec ~19:41 UTC: Day 4 v2 checked, sent and QUEUED for 24 Dec 19:00 UTC: YouTube 6b2ad21ec27e617a0e0b0957, Instagram 6b2ad22c38391e18210cb882, TikTok 6b2ad236927b26ce80027874. Drive 1tC3ro12weXzVcXV-45N2_ReAXmRdtlbi (staging 14xuqUR5FcvYwyM29RxnMidyQYATf51q2). buffer_count: YouTube 3, IG 2, TikTok 2 -> Day 2 is apparently STILL WAITING in the YouTube queue but left the IG/TikTok queues. 4 Joe thumbnails: build/share/lf01-joe-thumb-1..4.jpg.
- 22 Dec 19:43 UTC: owner picked thumbnail 1. Joe Simpson upload package in Drive folder 1xV97xlkSyOBoT7eJTsreOHc-kxRrAeJh (video, thumbnail, srt, text + Studio steps; suggested Sat 26 Dec 18:00 Brussels). The OWNER uploads it in YouTube Studio. Day 2 still not on YouTube at 19:43; owner also does not see it; waiting for a Buffer screenshot.
- 22 Dec ~19:50 UTC: Buffer screenshot: Day 2 on YouTube FAILED = "over this channel's daily posting limit". Buffer help: free plan 1 (or 2, pages differ) YouTube posts per rolling 24 h; Day 1 went out 21 Dec 20:35 UTC, so 19:00 the next day was < 24 h. Posts made outside Buffer do not count. RULE: leave > 24 h between Buffer YouTube posts (Day 3 23 Dec 19:00 -> Day 4 should be a bit later than 19:00 on 24 Dec).
- 22 Dec ~19:47 UTC: owner OK "Upload Day 2 now" -> uploaded DIRECTLY to YouTube via Zapier youtube_upload_video (outside Buffer, does not count for the Buffer limit): https://youtube.com/shorts/UqyPh6C7VTc , public. This route WORKS (Drive uc?export=download link, file < 100 MB). The failed red Buffer post must be deleted by the owner, never retried.
- 22 Dec 20:09 UTC: owner deleted all 3 Day 4 posts and asked me to redo them. Day 4 re-queued for 24 Dec 19:30 UTC (20:30 Brussels): YouTube 6b2ad8bf338184b28207d158, Instagram 6b2ad8d3cb8a0d9216026169, TikTok 6b2ad8dd68a204c739003299 (buffer_count 2 each = clean). Owner then asked: upload the Joe Simpson long video TODAY.
- 22 Dec 20:11 UTC: Joe Simpson long video uploaded DIRECTLY to YouTube as PRIVATE (owner asked to upload today): video id VWyySzvbAKo. Do NOT upload it again. Method: Zapier YouTube mutating POST upload/youtube/v3/videos?uploadType=resumable -> curl PUT to the location (659 MB in 8 s, works for big files). Owner must set thumbnail 1 in Studio, then it goes public (owner in Studio, or me with OK).
- 22 Dec ~20:15 UTC: owner "Thumbnail on, go public" -> Joe Simpson long video is PUBLIC: https://youtu.be/VWyySzvbAKo (subtitles added via API). Never upload it again.
- 22 Dec ~20:18 UTC: Day 5 whale v1 finished, checked (54.2 s, -14.2 LUFS, centred 37/37, flow 46.0/21.5), SENT to owner, waiting for approval. File build/share/day05-whale-v1.mp4 (code 4a0e29d, merged). NOT uploaded. Next slot 25 Dec, keep > 24 h after Day 4 (19:30 UTC). Joe Simpson: public, but YouTube reports hasCustomThumbnail=false -> owner asked to check the thumbnail was SAVED in Studio.
- 22 Dec evening: owner PARKED long video 2 (6 Tongan island boys, 1965) until 23 Dec: "park the longform for tomorrow ... just dont make it yet". Start NOTHING until the owner says go. Then: facts (2+ sources) -> script + voice for approval -> thumbnail -> build. Owner wants to upload it on 23 Dec when done. Same upload route as Joe Simpson (private first, owner sets the thumbnail, then public with OK). Day 2 confirmed live on YouTube, Instagram and TikTok by owner. Day 5 waits for OK.
- 22 Dec 20:23 UTC: owner "Schedule Day 5" -> QUEUED for 25 Dec 20:00 UTC (21:00 Brussels): YouTube 6b2adc10ee5bd4348f0f3112, Instagram 6b2adc1c4e50e9a367046d66, TikTok 6b2adc2589221c7f6900790d (buffer_count 3 each = Day 3+4+5). Drive main 1GzSjhLnm9YxeO_bUN1HVm7s8ozVHPnv3 (shared), staging 1XFqWwGP_6cqAVnG9cTMR5ayUls34iB3_. Live check 25 Dec 20:12 UTC.
- 22 Dec ~20:30 UTC: owner: "make videos till sunday this week plus 2 long form videos" + "Also make 2 long forms" (replaces the park until tomorrow). Plan: Day 6 = Apollo 13 (Sat 26 Dec), Day 7 = Roy Sullivan, lightning 7x (Sun 27 Dec), long 2 = six Tongan boys (branch lf02-boys, wt-boys), long 3 = East German balloon escape (branch lf03-balloon, wt-balloon). Neither long story was ever one of our Shorts. NOTHING gets uploaded/scheduled without the owner's OK. Scripts Day 6/7 in LittleEpicShorts episodes/day06-apollo13, day07-roy.
- 22 Dec ~20:40 UTC: owner "Just make all of them when i sleep tonight" -> build Day 6, Day 7, long 2 and long 3 overnight WITHOUT waiting for voice approval. Still NO upload/scheduling. Builders: Day 6 wt-apollo, Day 7 wt-roy; script/voice: wt-boys, wt-balloon, then build those one after the other.
- 22 Dec 22:20 UTC: long 3 balloon script+voice done (11:07, wt-balloon 41e91b9), reviewed OK, build started in the same worktree. Facts come from search extracts only (pages blocked) -> spot-check before publishing. All builders render through /home/user/ext/renderslot.sh (3 slots).
- 22 Dec ~22:25 UTC: long 2 island boys script+voice done (11:10, wt-boys b98c07b), reviewed OK, build started. Facts from search extracts only -> spot-check before publishing (weakest: wet wood, 3 months fire, prayer = one survivor each). Balloon files verified intact after a scratch file mix-up.
- 22 Dec 23:03 UTC: Day 7 Roy v1 finished, checked (54.0 s, -14.1 LUFS, centred, flow 44.7/21.4), SENT, waits for OK. build/share/day07-roy-v1.mp4 (code 866eae1, merged; final frames wt-roy/build/day07/frames_v1). Proposed slot 27 Dec.
- 22 Dec 23:22 UTC: Day 6 Apollo 13 v1 finished, checked (62.9 s, -14.1 LUFS, centred, flow 48.3/22.1), SENT, waits for OK. build/share/day06-apollo13-v1.mp4 (code 1cb3cc4, merged). Proposed slot 26 Dec. Told owner: one astronaut is drawn with darker skin while the real crew (Lovell, Swigert, Haise) were three white men; can be changed on request.
- 23 Dec 00:30 UTC night check 1: Day 6 + 7 done and sent. Both long builders alive, drafts reviewed, full-res frames rendering. Nothing uploaded.
- 23 Dec 04:00 UTC: LONG 3 balloon v1 finished, checked (11:09, 1080p, -14.1 LUFS, grids good), review copy + 3 thumbs SENT, waits for OK. Full file build/share/lf03-balloon-v1.mp4 (778 MB), code 5e7d18c merged. BEFORE PUBLISHING: spot-check key facts, owner must listen (German names). Thumb 1 shows 7 of 8 people; thumb 2 shows a basket, real one was an open metal plate. Long 2 boys ~64 % of frames.
- 23 Dec 04:41 UTC OWNER: "add text to both or just every video" -> STANDING RULE: every video, long films too, gets burned-in captions (yellow, one line, low; pipeline/longcaps/longcaps.py + encode.sh in the code repo; the .srt still goes along). Balloon v2 with captions encoding (build/share/lf03-balloon-v2.mp4, log build/enc-balloon.log). Boys builder told to skip its encode; I encode from its frames with captions. Joe Simpson is already public without burned-in text (has YouTube subtitles), leave it.
- 23 Dec 04:46 UTC: owner "Schedule Day 6 and Day 7" -> QUEUED in Buffer. Day 6 Sat 26 Dec 20:30 UTC (21:30 Brussels): YT 6b2b51f35d526ec49b092285, IG 6b2b51fde5cefef8800d6813, TT 6b2b5207acdaa543f5063986 (Drive 1a24f7abZGQgDWvPEL6Msw5hLRLU5zsgD). Day 7 Sun 27 Dec 21:00 UTC (22:00 Brussels): YT 6b2b52123a659c8c4004ffc5, IG 6b2b521c788f3d3fe00a65d2, TT 6b2b5224268066019f0acafb (Drive 1bgk8Sq6MoCRPVlQPUKXby4SHqTmgS4de). buffer_count 5 each = Day 3-7.
- 23 Dec: owner "schedule long form today in the evening or upload it by yourself without buffer" -> PLAN: balloon v2 (WITH captions) direct to YouTube, private + publishAt 23 Dec 17:00 UTC (18:00 Brussels), title 1, .srt as subtitles, chapter times from lf03-balloon-v1-chapters.txt. Owner sets the thumbnail in Studio. Boys film: separate OK/day needed (suggest 24 Dec). Fact spot-check done: core facts confirmed (Bundesarchiv: hunter, Volkswacht notice with barometer/knife/pliers; Wikipedia: relatives 2.5 years, Amnesty). Wikipedia infobox says 25 min, film says 28 (WaPo, Wall Museum, Bundesarchiv).
- 23 Dec 05:01 UTC: owner "Make the island video for friday" -> boys film goes direct to YouTube (no Buffer), private + publishAt Fri 25 Dec 17:00 UTC (18:00 Brussels), 3 h before Day 5 (20:00 UTC). With captions; owner sets thumbnail. Spot-check key facts first (wet wood, 3 months for fire, prayer).
- 23 Dec 05:12 UTC: balloon v2 (captions) done, checked, SENT. YouTube upload start got 429 Too Many Requests twice (nothing uploaded yet). Retry ~05:35 UTC, then after 08:05 UTC (YouTube daily quota resets at midnight Pacific). Needs: private + publishAt 2026-12-23T17:00:00Z, then .srt captions. Fallback if still 429: ask the owner to upload the Drive file by hand in Studio.
- 23 Dec 05:39 UTC: third 429 on the balloon upload; next try 08:10 UTC (trigger set), fallback = Drive file + owner uploads in Studio. Boys frames all present (16124), builder finishing fixes.
- 23 Dec 05:42 UTC: boys film: builder done (16124 frames, mix -14.1 LUFS, trim 0), captions placed, export running to build/share/lf02-boys-v2.mp4 (log build/enc-boys.log). Next: check, send film + 3 thumbs, upload private publishAt 2026-12-25T17:00Z (chapters from lf02-boys-v1-chapters.txt), after the balloon upload works.
- 23 Dec 05:45 UTC OWNER: "Remake again from today video that is scheduled and improve it or make another story that attract more viewers i will cancel them on buffer now" -> Day 3 (Buxton balloon) is REPLACED by a new Short: the cut rope (Joe Simpson), episodes/day03-rope, worktree /home/user/wt-rope (branch day03-rope), voice 56.3 s, reuses the lf01_joe sets in 9:16. Builder running. Send to owner, upload ONLY after OK. I advised: cancel only the 3 Day 3 posts for now, keep Day 4-7 until replacements exist. UNCLEAR if "them" = only today or Day 3-7: ask. Old Day 3 live check deleted.
- 23 Dec ~05:50 UTC OWNER: "I canceled all of them so remake the video for today with a better story" -> ALL Buffer posts Day 3-7 are cancelled by the owner (old post ids are dead). Their live checks are deleted. Today = cut-rope Short (building). Day 4-7 videos still exist as files (build/share); NOT to be re-queued without a new OK. Long films (balloon 23 Dec 18:00, boys 25 Dec 18:00 Brussels) go direct to YouTube, not via Buffer, unchanged. Proposed for tomorrow: 33 Chile miners (facts: ep12).
- 23 Dec ~05:55 UTC OWNER changed today's Short twice: not the cut rope ("something else from a viral video") -> 33 miners drafted -> "Make a story that doesn't exist yet" -> picked from my options: "CALL FROM TOMORROW", an INVENTED story (labelled as fiction in the post text; never call it a true story). Now "The call": episodes/day03-call, worktree /home/user/wt-call (branch day03-call), 48.8 s, narrator Michael + second Kokoro voice (am_puck). Twist: the bad-line call "Don't... open the door" is really "Don't wait! Open the door!"; caller = man at the door = himself one minute later. Builder running. PARKED with script + voice: cut rope (wt-rope, day03-rope), miners (wt-miners, script draft only). Upload only after OK. Checked on YouTube: dolphins/Rob Howes, pig Lulu, elephant Ning Nong each already have 20+ videos.
- 23 Dec 06:00 UTC: boys film v2 (captions) FINISHED, checked (671.8 s, 1080p, -14.1 LUFS, peak -2.2, grid good; at ~3:15 the caption briefly crosses two faces low in frame), SENT with 3 thumbs. File build/share/lf02-boys-v2.mp4 (788938397 bytes). Next: owner listens + picks thumbnail; direct upload private publishAt 2026-12-25T17:00Z once YouTube accepts uploads again (balloon first, 08:10 UTC).
- 23 Dec 06:13 UTC OWNER: boys film thumbnail = number 2 (THEN: ARRESTED), build/share/lf02-boys-thumb-2.jpg. Owner sets it in Studio after the upload (API gives 403).
- 23 Dec 06:34 UTC: The call v1 FINISHED, checked (49.0 s, 51 MB, -14.1 LUFS, 37 shots, loop good), SENT, waits for OK. build/share/day03-call-v1.mp4 (merged). Proposed slot tonight 19:30 UTC (20:30 Brussels) on YT/IG/TikTok via Buffer; post text episodes/day03-call/post.txt (says it is a made-up story). Small flaw: his phone is in hand at 34 s, gone, then he grabs it at 39 s.
- 23 Dec 06:47 UTC OWNER: "Schedule it for tonight at 20:30" -> The call QUEUED in Buffer 23 Dec 19:30 UTC: YT 6b2b6dec5c7384d91e0966c4, IG 6b2b6dfab479b90d97021ce4, TT 6b2b6e0461463173ec07d6aa (Drive 1IW8CUTe5EjhXsJxxl9ktxgOhkumQ-0WZ, staging 13vMa5c2VkMLA-a2Dzd5EIrSuia0ysy47). buffer_count: YT 6, IG 6, TikTok 1 -> the owner's cancel only worked on TikTok; Day 3-7 are apparently STILL queued on YouTube + Instagram (Day 3 at 19:00 UTC tonight would also use up the YouTube daily limit). Asked the owner to delete those 5+5. Live check 19:42 UTC.
- 23 Dec 06:49 UTC: owner deleted everything in Buffer; The call RE-QUEUED for 23 Dec 19:30 UTC: YT 6b2b6ec968b51e406c037205, IG 6b2b6ed6c8f90a11180d44d2, TT 6b2b6edf6a66622334030452, buffer_count 1 on each = clean. The earlier 6b2b6de.../6b2b6df.../6b2b6e0... ids are gone. Days 3-7 are no longer queued anywhere.
- 23 Dec ~07:00 UTC OWNER: "For tomorrow check again for viral videos and make a story that doesn't exist yet". Research (YouTube API, last 3 months): time loops / message-from-future-self Shorts only get 1-3K views (so "The call" is in a weak niche). Winners: Stickman Extinction "Day 1 of the Outbreak: What Nobody Tells You" 2.0M / 30.5K likes, 81 s ("you" are in the room, short rules, ends on a choice, top comments argue about it); The If Files "Skinwalker At Dinner" 154K (who is fake? vote A/B); "Would You Press It? 1 person forgets you" 17.5K in 1 day. NEW STORY = "The elevator" (invented): 5 people, screen says 4, who isn't real -> it is YOU. No copy found in 2 YouTube searches + web search. Branch day04-elevator, worktree /home/user/wt-elev. NOT to be posted without OK.
- 23 Dec ~07:30 UTC OWNER: "Make nr 1 long form but not more than 15 min and one short take the best one" -> lf04-cablecar (invented; max 15 min, script ~1900 words = ~11-12 min) + Short day05-snow "The Snow Never Stopped: Day 1" (same set, leads to the film). Branch lf04-cablecar, worktree /home/user/wt-cable, one builder: Short first, then film. NOT to be posted without OK. Deleted the re-renderable frames of the Joe film (already live; mp4 kept).
- 23 Dec 07:52 UTC: elevator v1 FINISHED, checked (48.4 s, 50 MB, -14.0 LUFS, loop good), merged, SENT, waits for OK. Proposed slot Thu 24 Dec 19:45 UTC (20:45 Brussels; >24 h after the 23 Dec 19:30 Buffer post). Post text episodes/day04-elevator/post.txt. Weak: gentle opening, his button is half outside the frame at 0:17, last 2 s are busy.
- 23 Dec 07:58 UTC: snow Short v1 checked (43.4 s), sent back for v2: white first frame, floating trees at 0:35, labels touching lines. Not sent to the owner yet. Film voice (11:35) sent to the owner.
- 23 Dec 08:17 UTC: UPLOAD WORKED (429 gone). BALLOON film = UJMFEUr7AfQ, private, publishAt 23 Dec 17:00 UTC, srt on. ISLAND film = 8omRpKdQ5Y8, private, publishAt 25 Dec 17:00 UTC, srt on. NEVER upload these again. Owner still has to set thumbnails in Studio: balloon = thumb-1 (recommended, not confirmed), island = thumb-2 "THEN: ARRESTED" (chosen). Live checks set 17:08 UTC on 23 and 25 Dec.
- 23 Dec 08:20 UTC: snow Short v2 fixed, checked and SENT (build/share/day05-snow-v2.mp4, 43.4 s), waits for OK. Elevator also waits for OK (Thu 19:45 UTC). Cable car film is rendering.
- 23 Dec ~08:27 UTC OWNER: "Schedule both Shorts" -> QUEUED in Buffer. ELEVATOR Thu 24 Dec 19:45 UTC: YT 6b2b859544a1a096890ace79, IG 6b2b85a0001ee284ae079d99, TT 6b2b85a92e832d5ef3009ac3 (Drive 1xf-jug-Ssxsr-uv9v-LC8k2MrjTlKYF4). SNOW Fri 25 Dec 20:00 UTC: YT 6b2b85b21f52d7d9360a2e8a, IG 6b2b85ba656fd3d44103deaa, TT 6b2b85c2941cd453440a38ec (Drive 16cOwU2LU7xIsy-RPZj_QddQqWb7rJaoE). Count 3 per channel (call, elevator, snow) = right. Live checks set. Sat + Sun Shorts still empty.
- 23 Dec 09:25 UTC: cable car film render at 6127/16730 frames. Deleted the re-renderable frames of balloon, boys and elevator (mp4s kept) for disk space.
- 23 Dec 11:55 UTC OWNER: "Make the shorts like 7 more but dont upload yet", better stories than viral small channels, not existing ones. Plan + final scripts: brain/the-five-series.md (recurring cast from the elevator). Worktrees /home/user/wt-five1..7, branches five-0N-*. No upload before OK.
- 23 Dec ~12:10 UTC: cable car film v1 (11:37, 812 MB master, review copy) checked with 48 stills and SENT to owner. Small fixes (fog outlines 2:01, tree tip 7:57, bowls 11:19) running as v2. Needs from owner: OK, thumbnail choice, day/time. NOT uploaded. Captions are burned in; srt upload as with the other films.
- 23 Dec ~12:15 UTC OWNER: "Make video 1 to 7" (confirmed all seven) + asked if the stories are good. Order now 1,2,3,6,4,7,5. No upload before OK.
- 23 Dec ~12:55 UTC: five-02-sea v1 (42.8 s) checked and SENT to owner; v2 running (closed bags, bigger wave). five-06-ice started. Bags closed in the whole series.
- 23 Dec ~13:05 UTC: cable car film v2 checked (fog, tree, bowls fixed), code merged + pushed. Use lf04-cablecar-v2.mp4 for upload AFTER owner OK (+ v1 srt, v1 chapters). Render frames in wt-cable/build/lf04/frames can go once approved.
- 23 Dec ~13:25 UTC: five-03-prints v1 (41.1 s) checked + SENT to owner (asked: too scary?). five-04-balloon started. Waiting: bus, sea v2, ice.
- 23 Dec ~13:35 UTC: five-01-bus v1 (44.6 s) checked + SENT to owner. five-07-button started. Running: sea v2, ice, balloon, button. Left: raft.
- 23 Dec ~13:40 UTC: five-02-sea v2 checked + SENT (use v2; bags closed, cream string). five-05-raft started = all seven are now built or in progress. Running: ice, balloon, button, raft.
- 23 Dec ~14:15 UTC: five-06-ice v1 (40.4 s) checked + SENT. Cleared re-renderable frames of buxton, hodges v2, hudson, roy, whale, apollo (mp4s kept). Running: balloon, button, raft.
- 23 Dec ~14:20 UTC: five-04-balloon v1 (40.4 s) checked + SENT. Left: button (video exists, builder checking), raft.
- 23 Dec ~14:25 UTC: five-07-button v1 (44.5 s) checked + SENT. Only the raft is left (mp4 exists, builder checking).
- 23 Dec ~14:30 UTC: five-05-raft v1 (39.1 s) SENT; v2 running (no red on lips, arm, rain drops). ALL SEVEN sent. Code of all seven merged + pushed on claude/gallant-keller-9v6twk.
  PROPOSED plan (NO OK YET), Buffer, 24 h + 5 min apart, Brussels: Sat 26 21:05 ice | Sun 27 21:10 sea v2 | Mon 28 21:15 button | Tue 29 21:20 prints | Wed 30 21:25 bus | Thu 31 21:30 balloon | Fri 1 Jan 21:35 raft v2. Post texts in episodes/five-0N-*/post.txt. Cable car film Sun 27 18:00 also waits for OK + thumbnail.
- 23 Dec ~14:35 UTC: five-05-raft v2 checked + SENT (use v2), code merged + pushed. All seven final; waiting for the owner OK on the plan above.
- 23 Dec ~15:40 UTC: owner said "Schedule all seven", then STOPPED it midway. Do NOT continue without a new OK. All 7 files are in Drive posting folder, shared: ice 1KdDrPS8Jg2OESOEzSydy4ed1T5IqwAVP, sea 1rnLX5c01n8hIz0-4g7EdpacsF_CqLPVG, button 192HXIDsKcVeV6OZhlVG77DFNKEDdeWd6, prints 1WU9KxZl9jwn7-75U1TWzyLefm5EENKYt, bus 1MGzwpl0tMmoAXS8PxBUJhw1Pjr3gS1im, balloon 1R2hnyJcZn-yPtsuGuzOTVqviHGf0EFma, raft 1dGmu3gNHeUhDjL3ItBjXN0WdqoTO7As0.
  IN Buffer: ice 26 Dec 20:05Z YT 6b2beb41dfda1685af095e34, IG 6b2beb4ca2c14e916b0b6513, TT 6b2beb549256aa732c084102; sea 27 Dec 20:10Z YT 6b2beb78bd5c43088c09ca3a, IG 6b2beb807db1dd941205c718, TT UNKNOWN (call was cut off: check before re-adding, else double post). NOT in Buffer: button, prints, bus, balloon, raft.
- Side job, not for the channel: greeting card video, source /home/user/greeting (local only), output build/share/greeting-card-v1.mp4, sent.
- 23 Dec ~15:55 UTC: owner said "Continue scheduling". ALL SEVEN NOW IN BUFFER, 10 per channel, no errors (sea TikTok confirmed by the count 6; id unknown, zapier run_f6642c80). Never add again.
  button 28 Dec 20:15Z YT 6b2bee462276608e9d0ca5e2 IG 6b2bee4f39825516470776a0 TT 6b2bee3d258a4b5bcc0ce009 | prints 29 Dec 20:20Z YT 6b2bee7c4c8e4d88d00e8355 IG 6b2bee85aaec3f3fd9063bc2 TT 6b2bee8e2a814dfde00bd862 | bus 30 Dec 20:25Z YT 6b2bee975d4bc9ccb7019839 IG 6b2beea2f9995335e0030e18 TT 6b2beeabcb39b25cbf0dbe8e | balloon 31 Dec 20:30Z YT 6b2beeb9cfdfaeaad80ce1c4 IG 6b2beec1afd2cb7f2e028402 TT 6b2beec99b6959465f04cc22 | raft 1 Jan 20:35Z YT 6b2beed32276608e9d0ca5e5 IG 6b2beedc56a6ed16ed0b94c2 TT 6b2beefaaaec3f3fd9063bc5
- 23 Dec ~16:18 UTC: cable car film UPLOADED (owner OK): LzRWlkNYLSc, private, publishAt 2026-12-27T17:00Z (Sun 18:00 Brussels), English subtitles sent. Never upload again. Thumbnail: owner sets it in Studio (pick 3 suggested). Check reminder 27 Dec 17:08 UTC.
- 23 Dec 17:08 UTC: balloon film UJMFEUr7AfQ is PUBLIC since 17:00:16, processed, HD, subtitles on, 0 views so far. Cable car film processed too. Thumbnail of the balloon film: not checkable from here.
- 23 Dec 19:42 UTC: call Short LIVE on YouTube lcyD8rrqzRo (19:31:46), once; old balloon Day 3 did not go out. IG/TikTok not checkable from here.
- 23 Dec evening, OWNER asked why Shorts stop at ~1.2K and whether to find a new idea. Advice given: keep the new style, judge around 2 Jan. Idea parked: "You decide" (Short stops at a hard choice, viewers vote in comments, next Short opens "You chose the boy"). Owner: "Wait for the numbers" = do NOT write or build it yet. Marks: >3,000 views or clearly >60 % left at second 20. Call Short had 848 views / 23 likes after ~1 h.
- 23 Dec, OWNER RULE: if views are not better after 1 January, find a NEW IDEA. On 2 Jan bring numbers + (if not better) 3 new ideas with proof. Better = at least one new Short over 3,000 views.
- 24 Dec: call Short 1,853 views / 46 likes after 11 h = best ever. Owner sent a tutorial video, research for 2 Jan saved in brain/new-idea-research-2027-01-02.md (3 ideas, build nothing yet).
- 24 Dec: owner allowed www.youtube.com + i.ytimg.com. Balloon film thumbnail seen live ("IT WENT OUT").
- 24 Dec: free transcription works: cd /home/user/ext/asr && <scratchpad>/ytv/bin/python tr.py <video> <out.txt> (pip sherpa-onnx + Whisper base.en from GitHub releases k2-fsa/sherpa-onnx; 48 s video in 11 s; few small word errors). Tutorial -eaD_cDF6xs: YouTube bot check, tried twice, do not retry; waiting for transcript/screenshots/recording from the owner.
- 24 Dec: owner wants same style, NEW TOPIC, Shorts + a long film every 2-3 days. Proposal in brain/new-idea-research-2027-01-02.md, waiting for go.
- 24 Dec: rule-01-train v1 (45.6 s, 47.6 MB, -14 LUFS) = EXAMPLE of the new topic "one place, one strange rule". Made, checked, SENT to owner, NO OK to upload yet. File build/share/rule-01-train-v1.mp4, code branch rule-01-train 8f5f84e (local, not pushed), post text episodes/rule-01-train/post.txt. Weak: outer rail blocky with gaps in first frame, hero small there, only 2-3 lost wagons visible at once, no river under bridge.
- 24 Dec OWNER RULES for ALL next videos: (1) always DIFFERENT CHARACTERS, unless the story is about a family; (2) voice needs HUMAN PAUSES, chosen by meaning, never one fixed gap (tool: pipeline/kit/voice_pauses/pauses.py + marks.txt, branch rule-01-train).
- 24 Dec OWNER: keep making videos in the CURRENT theme; the new topic (strange rule, train) is PARKED, do not build more of it. Train v1 stays unposted. Next: win-01-lamp (brain/win-01-lamp-brief.md) being built, one at a time, send for review, no upload.
- 24 Dec: owner says island + cable car thumbnails are SET (not verified by picture: private films' images are not reachable; check when public). Both still private with publishAt 25 Dec 17:00Z / 27 Dec 17:00Z.
- 24 Dec ~14:05 UTC OWNER: "Also make a long form video for tonight i wanna make one in between" -> lf05-bridge (brain/lf05-bridge-brief.md), worktree wt-bridge, builder running, goal v1 18:45 UTC. Send, then upload only after OK (needs thumbnail by owner). Cable car render frames deleted (mp4 kept).
- 24 Dec 16:30 UTC: win-01-lamp v1 (52.3 s, 54.4 MB, -14.1 LUFS) checked + SENT, waits for OK. Proposed slot Sat 2 Jan 20:40 UTC (21:40 Brussels). Code 43a114f local on win-01-lamp. Bridge film: 11,841 frames rendered so far, thumbs ready (1 TRAPPED, 2 HOLD ON!, 3 NO WAY OUT).
- 24 Dec 16:53 UTC: owner said "Schedule" -> lamp Short in Buffer for Sat 2 Jan 20:40Z (21:40 Brussels): YT 6b2d4d985c59223e55034166, IG 6b2d4da5e0cf86b2000fc385 (count 10 each). TIKTOK UNKNOWN: the call timed out, Buffer cannot be read from here -> owner was asked to look; do NOT add again before they answer (double post). Drive copy 1MqZH-_ukX3AyV_s_5_M74kHqtpvholdO.
  Drive route: Zapier resumable PUT into Review -> Google_Drive copy_file into 1YEB0M-8xNapliuDjuRkxJrXCiY1bOWiw -> share the COPY (the first file cannot be shared by the connector).
- Bridge film 16:52 UTC: all frames rendered, sound mixed, final encode running.
- 24 Dec 17:10 UTC: bridge film v1 (8:53, 617 MB, -14.1 LUFS) checked + SENT with 3 thumbs (pick 1 TRAPPED suggested). WAITS FOR OK. Then: direct YouTube upload PRIVATE (lf05-bridge-v1.mp4 + srt, title/description in wt-bridge/episodes/lf05-bridge/post.txt), owner sets thumbnail, then public tonight. Code d322653 local on lf05-bridge.
- 24 Dec 18:38 UTC: bridge film UPLOADED (owner OK 'upload the long form for tonight'): KUSbts_2bYY, private, publishAt 2026-12-24T19:15Z (20:15 Brussels). Never upload again. Owner sets thumbnail (1 TRAPPED suggested). Live check 19:19Z.
- 24 Dec evening: owner says bridge thumbnail is set and 'i see everything for now' (answer to: is the lamp Short on TikTok in Buffer 2 Jan 21:40) -> treat TikTok lamp as scheduled, do NOT add again.
- 24 Dec 19:20 UTC: bridge film KUSbts_2bYY LIVE since 19:15:17Z, HD, subtitles on, custom thumbnail served. Link sent to owner.
- 24 Dec 19:58 UTC: elevator Short LIVE on YouTube 0qz0G5578WY (19:46:02Z), once. Call Short now 2,171 views / 48 likes (best ever, past the old ~1.2K ceiling). Bridge film 0 views after 40 min, balloon film 7.
- 25 Dec 06:38 UTC: ELEVATOR SHORT BREAKTHROUGH 0qz0G5578WY: 9,124 views / 170 likes / 4 comments (all '4' = woman in red, wrong pick) in ~11 h. Passes the owner's 3,000 mark for the current theme. What it did: numbered 1-4 pick grid at the start + twist it was YOU. Call Short 2,276. Reuse the numbered vote.
- 25 Dec ~06:50 UTC OWNER: 'make the next short with a numbered vote like the elevator' -> vote-01-plane (brain/vote-01-plane-brief.md), builder running. Snow Short tonight stays; no cancels. Free slot: Sun 3 Jan. Bridge render frames deleted (film live, mp4 kept).
- 25 Dec 07:38 UTC: vote-01-plane v1 (58.3 s, 60.5 MB, voice 1.24 to keep pauses under 60 s) checked + SENT, waits for OK. Proposed: Sat 26 Dec 20:05Z INSTEAD of ice (owner deletes ice in Buffer x3, ice re-added Sun 3 Jan 20:45Z). Replaces the earlier raft/ice swap idea. Code a90105c local.
- 25 Dec ~08:10 UTC OWNER: "deleted, schedule the plane and the ice short" -> Buffer: PLANE Sat 26 Dec 20:05Z (YT 6b2e239579df8e88180d58f5, IG 6b2e23a1707726b978039373, TT 6b2e23aa9a262b2a440f62f7); ICE Sun 3 Jan 20:45Z (YT 6b2e23b5685b1206d20766c3, IG 6b2e23bda1cf41cbb40a1f24, TT 6b2e23c549e9e5b08c00ff37). Buffer now 10 per channel = full. Never re-add. Drive copy plane 1Vzq9UpKfgrodrIpdbsndXTZGP7Pgjbw5.
- Long films checked: Joe 5 views (2.5 days), balloon 8, bridge 11; Analytics has only 3 Joe views (22% watched), none from search/suggested/home. Too few to judge the films themselves. Elevator Short 9,812 / 226 likes. Advice: related-video link from elevator Short, no more invented long films until 2 Jan, next long film = long elevator-type story with numbered vote.
- 25 Dec ~08:20 UTC OWNER: "Make one more long form video complete" -> lf06-floor40 (brain/lf06-floor40-brief.md, own script), builder running, NOT to upload without OK. No same story found by search (nearest: elevator takes a memory on every floor).
- 25 Dec 09:00 UTC OWNER: 'Make a comment on the last short' -> posted ONCE as the channel on elevator Short 0qz0G5578WY: 'Almost everyone is picking 4 (eyes) Look in the mirror at the start. Who is missing?' (UgznQWW6AgRPPx8Izfp4AaABAg). Not pinned (API can't). A viewer solved it ('he doesn't have a shadow'); reply suggested, not posted. Owner will send example texts for the NEXT long film; don't start that one before reading them.
- 25 Dec ~09:03 UTC OWNER: 'Post the reply' -> posted ONCE under thread UgweJnlIPTic6I9bIb94AaABAg (the viewer who solved the elevator).
- 25 Dec OWNER pasted example text for next long film -> lessons + own idea in brain/long-film-lessons-2026-12-25.md. Waiting: link of that video, owner's go for the idea.
- 25 Dec ~09:20 UTC OWNER: 'Make the next long form video for tommorow' -> lf07-afraid (brain/lf07-afraid-brief.md, own script; 2 searches found no same film), builder running next to lf06-floor40. Neither may be uploaded without OK. Proposed: floor 40 Sat 26 Dec 17:00Z if ready and approved; afraid film next free day.

- 2026-12-25T12:19Z: lf06-floor40 v1 done (8:53, commit c495b03 local), looked at sheet/thumbs/first frame, review + 3 thumbs sent to owner. One voice line being changed ("His face is black" -> "There is soot all over his face", same agent). NOT uploaded, waiting for owner OK (proposal 26 Dec 17:00Z). lf07 still rendering.

- 2026-12-25T12:52Z: lf06 voice line fixed (commit ee6b3ad local), new review sent. Master in build/share is FINAL. Waiting for owner OK.

- 2026-12-25T13:46Z: lf07-afraid v1 done (10:17, commit feb52ca local), looked at sheet/thumbs/first frame, review + 3 thumbs sent. NOT uploaded. Proposed: lf06 26 Dec 17:00Z, lf07 28 Dec 17:00Z; both wait for owner OK. Frames in wt-floor40/build/lf06 and wt-afraid/build/lf07 (~8 GB) can go after approval.

- 2026-12-25T13:57Z: owner OK. UPLOADED + SCHEDULED on YouTube (NEVER upload again): lf06 elevator film 1TlhPyClKlg public 26 Dec 17:00Z; lf07 seven rooms film Mk2Twt_YqIo public 28 Dec 17:00Z. Captions uploaded (serving). Thumbnails: owner sets in Studio (picks: lf06 no.1, lf07 no.2). Reminders 26 + 28 Dec 17:08Z. Render frames of both deleted, masters kept.

- 2026-12-25T14:01Z: owner: "If there is any short from now till sunday change them with a new one". Elevator Short now 22,530 views. Plan: vote-02-moms replaces SNOW (tonight 20:00Z), PLANE 26 Dec stays (it is already new), vote-03-moon replaces SEA (27 Dec 20:10Z). Builders started, wt-moms + wt-moon. Buffer items must be deleted by the owner AFTER approving, then new ones added. Not uploaded.

- 2026-12-25T14:53Z: vote-02-moms v1 (56.2 s, 58 MB) checked + SENT, waits for OK. Slot tonight 20:00Z instead of snow; owner must delete snow x3 in Buffer first, then add moms. Truth: 4 is real (beauty spot side, breath).

- 2026-12-25T14:57Z: vote-03-moon v1 (55.2 s, 57 MB) checked + SENT, waits for OK. Slot Sun 27 Dec 20:10Z instead of sea; owner deletes sea x3 first.

- 2026-12-25T15:28Z: owner deleted snow + sea in Buffer and OKed both new Shorts. QUEUED (never re-add): MOMS 25 Dec 20:00Z YT 6b2e8b45dece8bcbea01bf69, IG 6b2e8b523368085d82052f53, TT 6b2e8b5db7dfc41d930fee04 (Drive 1ges6OK1dzDjIwaFjipmNEYZig4wnWsrd). MOON 27 Dec 20:10Z YT 6b2e8b8f18c8f576a30db3b7, IG 6b2e8b99a3a579f4fb031b94, TT 6b2e8ba25fe6b0f2710f5406 (Drive 1Dhv1vuIWAt7BARmhq7uUczFRtpKufisE). Snow and sea are now unposted, files kept. Next free Short slot 4 Jan.

- 25 Dec 17:09Z: ISLAND film 8omRpKdQ5Y8 LIVE (17:00:26Z), HD, captions, custom thumbnail. Elevator Short 26,240 views / 394 likes / 12 comments.

- 25 Dec 20:13Z: MOMS Short LIVE dGbCpjbdj8I (20:00:57Z), once, snow did not go out on YouTube. Elevator Short 28,042 / 393 likes. Island film 3 views after 3 h.

- 26 Dec 05:35Z OWNER: "Start making the new topics as new shorts from sunday not yet the videos" -> wrote 7 topics + scripts (brain/new-topic-shorts.md: camping dog, babysitter 5th kid, hotel, zoo, four doors, shop, grandpa boxes), sent. NO VIDEOS before OK. Sunday = moon (queued). Proposed Mon 28 Dec - Sun 3 Jan instead of button, prints, bus, balloon, raft, lamp, ice. Numbers 05:31Z: elevator 29,497 / 396 likes / 13 comments; MOMS only 1,163 / 14 likes / 1 comment after 9.5 h (elevator had 9,124 after 11 h); island film 4.

- 26 Dec 10:47Z OWNER: "Can you make the video of the 28th" -> vote-04-camp (brain/vote-04-camp-brief.md), builder running in wt-camp. Hook line changed: five at the fire, only four came. Slot Mon 28 Dec 20:15Z instead of BUTTON (owner deletes button x3 AFTER approving). Lesson used: elevator hit has 32 cuts/48 s, moms 42/56 s, plane 52/58 s. Frames of moms + moon deleted (mp4 kept).

- 26 Dec 11:43Z: vote-04-camp v1 built (51.7 s, 54 MB), looked at sheet + first frame: good. ONE change asked before sending: dog in the arrival shot was too obvious -> small in the car window. Elevator 29,596, moms 1,193 (16 h). Encoder note: use -b:a 256k -aac_pns 0 -aac_tns 0 (192k added peaks).

- 26 Dec 11:48Z: vote-04-camp v1 (dog hidden in car window, commit 89f5a9c local) checked + SENT, waits for OK. Slot Mon 28 Dec 20:15Z; owner deletes BUTTON x3 first. Frames ~1 GB in wt-camp/build/camp, delete after OK.

- 26 Dec 13:45Z: owner deleted BUTTON and OKed. QUEUED (never re-add): CAMP 28 Dec 20:15Z YT 6b2fc4a2543d6f48820874fe, IG 6b2fc4ad386afe16fe0d6453, TT 6b2fc4b69df7da25bb0fb60c (Drive 1VQTYlV-BBqWJZsPwyyLZls70XTpYsPuz). Button unposted, file kept. Frames deleted. Next script in line: babysitter (29 Dec, now PRINTS in Buffer), only when the owner asks.

- 26 Dec: owner: "Wait for the numbers" -> babysitter Short NOT started. Check planned 27 Dec 08:00Z (plane vs elevator vs moms), then recommend.

- 26 Dec 17:09Z: ELEVATOR FILM 1TlhPyClKlg LIVE (17:00:25Z), HD, captions, custom thumbnail. Elevator Short 29,558 (stopped growing), moms 1,188, island film 4 after 24 h.

- 26 Dec 20:09Z: PLANE Short LIVE on YouTube TTulGf3Z1V0 (20:05:39Z). Owner reports Buffer posting ERRORS (platform + text unknown, asked for screenshot). YouTube is fine, so probably IG and/or TikTok. File format same as the elevator Short, which posted fine. Do not re-queue before the owner shows the error.

- 27 Dec 04:12Z: owner linked itsmarinasid.pages.dev -> look test done, see brain/look-ink/README.md; before/after picture SENT, waits for OK to use it on the babysitter Short (still on hold for the numbers).

- 27 Dec 04:50Z: owner: keep MY style, improve MOVEMENT, make every video better from his own YouTube numbers. Detailed analysis done -> brain/acting-rules.md (rules for every new video). Ink look NOT used. Building vote-05-sitter (Tue 29 Dec) with the new acting: brain/vote-05-sitter-brief.md, worktree /home/user/wt-sitter.

- 27 Dec 04:50Z: owner screenshot: INSTAGRAM (livedanyway) in Buffer "lost authorization to post on your behalf, refresh your channel". Moms reel 25 Dec 20:00Z NOT posted on Instagram; plane probably the same. Fix = owner refreshes the channel in Buffer (cannot be done from here), then reschedules the red posts. YouTube fine; TikTok unknown. Never re-add from here (would double). Owner: "make the other video after" -> babysitter build goes on.

- 27 Dec 05:15Z: vote-05-sitter v1 built (49.0 s, 51 MB, longest hold 0.40 s vs 2.0 s in camp). Looked at the whole video at 2.5 fps: very good. ONE fix before sending: raincoat girl was the only pale kid next to a dark-skinned family -> same skin range. Owner says Instagram is reconnected in Buffer.

- 27 Dec 05:38Z: vote-05-sitter v1 (final colours, commit f2b2213 local, 49.0 s, 51360261 bytes) checked + SENT, waits for OK. Slot Tue 29 Dec 20:20Z; owner deletes PRINTS x3 in Buffer first. Reusable acting helper: wt-sitter/pipeline/kit/acting/act.js + actcheck.mjs = use for every new video.

- 27 Dec 08:01Z numbers: plane 1,257 / 15 / 0 (12 h), moms 1,199 / 14 / 1, elevator 29,587 / 392 / 13 (stopped growing, +1 since 04:20Z), elevator film 3 views, call 2,332 / 57. Plane + moms stopped at the usual first test of ~1.2K. No Analytics rows for moms/plane yet, so WHY is unknown = no new lesson. Cable car film still private, publishAt 17:00Z. Sitter waits for: owner deletes footprints (PRINTS) x3.

- 27 Dec 08:49Z: owner deleted PRINTS x3 and OKd the babysitter Short. SCHEDULED Tue 29 Dec 20:20Z (21:20 Brussels) on all 3, NEVER re-add: YT 6b30d0b6625c2c7297064142, IG 6b30d0c02a6bdd7ab2010797, TT 6b30d0c9eb45c326b80341c2. Drive copy 1TwDf1iZhiox6DbaLJxMgOu90WZOg_ThX. Next planned topic: hotel, Wed 30 Dec 21:25 (bus Short is there now), not approved yet.

- 27 Dec 17:09Z: cable car film LzRWlkNYLSc PUBLIC since 17:00:27Z, once, HD, 11:38, English captions serving. NEVER upload again. Hotel Short: asked, no answer yet.

- 27 Dec 20:23Z: moon Short LIVE on YouTube rZUgsQtrJUY since 20:10:31Z, once; sea did not go out. IG/TikTok must be checked by the owner. Numbers: plane 1,265, moms 1,203, elevator 29,587, cable car film 0. Hotel Short: no answer yet.

- 28 Dec 06:40Z: owner sent x.com/Nik7517 post (16 free repos in 4 groups of 4) + itsmarinasid.pages.dev and asks: test 1 Short per group of 4, plus one with the marina link = FIVE test Shorts. Same story (hotel, short 33 s version), same voice. Folder /home/user/x4test (BRIEF.md, shared/, g1..g5, out/). Five builders running. Only tests, nothing to post without OK. x.com + api.fxtwitter.com + cdn.syndication.twimg.com were allowed by the owner. Clones: doorlessai, i-amraj, atharv01h, krishnagoswami52 in /home/user (delete later to free disk).

- 28 Dec 07:01Z: test 1 (cartoons) checked + SENT. Very good, close to the owner style, lively, whole build only ~3 min (own 2D canvas puppet on the stickman-skill engine; g1/film/cast.js reusable). Tests 2-5 still running.

- 28 Dec 07:02Z: test 5 (marina playbooks, own Canvas 2D engine in x4test/g5) checked + SENT. Strongest faces/hands so far, whip pans, clean loop. Weak: YOU at the left edge next to the clerk, no lip sync. Tests 2-4 still running.

- 28 Dec 07:09Z: test 2 (2D: konva, two.js, gsap, anime.js; x4test/g2) checked + SENT. Rubber arms, spring pass for hair/props (reusable), clearest twist (slippers + suitcase 1). Weak: YOU small at the edge at the key grab, guests flee in 1 s. Test 3 file exists (checking), 4 running.

- 28 Dec 07:15Z: test 3 (2.5D: zdog people, three.js room, own lottie effects, motion canvas sign + grid; x4test/g3) checked + SENT. Heads really turn (side/back views), depth, light. Weak: clerk side hair looks like headphones, not a perfect loop. Only test 4 left.

- 28 Dec 07:25Z: owner about the 5 tests: "They look all the same all 5 of them so remake them exactly with those prompt that i gave before just remember the old style". My mistake: BRIEF.md forced the channel look. ROUND 2 (x4test/BRIEF2.md): 1 real stickmen at dusk, 2 flat motion graphics in one take, 3 isometric toy house, 4 living notebook with ragdolls, 5 glossy monsters. OLD STYLE = REMEMBER: the channel look (kit + acting helper as in vote-05-sitter) stays the default for normal videos; round 1 files stay in x4test/out.

- 28 Dec 07:53Z: round 2 test 2 (motion graphics, x4test/g2/v2) checked + SENT. Really different, poster look, one take, renders in ~75 s. Files of 1 and 3 v2 exist, waiting for their builders to finish.

- 28 Dec 07:57Z: round 2 test 1 (stickmen at dusk, x4test/g1/v2) checked + SENT. Cinema mood, reflections, vote under 4 lamps, very good loop (clerk now behind the glass). Weak: small people, dark, small captions. Tests 3, 4, 5 v2 still running.

- 28 Dec 08:02Z: round 2 test 3 (pastel toy house, x4test/g3/v2) checked + SENT. Whole-house vote with 4 lit rooms is very clear, camera dives in. Weak: tiny people = soft hook, empty upper half in desk scene. Tests 4 + 5 v2 still running.

- 28 Dec 08:10Z: round 2 test 4 (living notebook, x4test/g4/v2) checked + SENT. Funniest one: ragdolls, tipping page, ballot vote, pages flip back to NIGHT 1. Weak: chaotic 5-7 s, thin lines, much empty paper. Remotion is free only up to 3 employees (fine for the owner alone). Test 5 v2 file exists, builder still running.

- 28 Dec 08:12Z: round 2 test 5 (glossy monsters, x4test/g5/v2, own C++ CPU renderer, ~22 min render) checked + SENT. ALL FIVE v2 SENT. My ranking: 5 monsters (strongest first second, faces, vote with tongues), 4 notebook (funniest), 2 shapes (cheapest, clear vote), 1 stickmen (most beautiful, dark/small), 3 toy house (tiny people). Risk of 5: looks like kids content (made-for-kids = no comments = no votes). Waiting for the owner to pick; old style stays default.

- 28 Dec 08:45Z: owner: "Make one using this prompt https://itsmarinasid.pages.dev/". Page = 12 playbooks; chosen: Animated History Shorts, prompt 02 new episode (package in scratchpad/hs, MIT). Topic LAWNCHAIR LARRY 1982 (true, new for us; Hodges was already used). Builder a87baeb43b0e29e4b, folder x4test/larry, output x4test/out/larry-history.mp4. Not to post without OK.

- 28 Dec 08:45Z: owner: "Try also one with stickman-video-director, still use my topics or something you can improve from my videos". Story: "Your phone counts six faces, there are only five of you" (x4test/BRIEF3-stickman-director.md), style B4, drawn in own code (their image service is paid). Builder a68fe65ac16488424, output x4test/out/selfie-stickman.mp4. Numbers read: see acting-rules lesson 28 Dec.

- 28 Dec 09:06Z: SELFIE short (x4test/out/selfie-stickman.mp4, 49.8 s, B4 look in own code) checked by eye + SENT. Strong: impossible phone screen in frame 1, snowman clicks, sweet turn, mouse clue. Weak: mouse tail small, vote people small. Best candidate so far to replace a scheduled Short, waiting for OK. Larry still being built.

- 28 Dec 09:08Z: LARRY short (x4test/out/larry-history.mp4, 19.97 s, real history-shorts template) checked by eye + SENT. Funny, bright, faces big, one gag per line. Before posting: open the source pages (Smithsonian/Wikipedia blocked here, facts only from search extracts), listen to "want to fly" + "float a little" (speech check misheard both). Remotion video render is faulty on this machine: use larry/frames.mjs. Not posted. Open question to owner: selfie short instead of bus on Wed 30 Dec 21:25.

- 28 Dec 10:05Z: owner: "Try one with this skill https://2-5d-skill.pages.dev/" (approved the site on the card). Skill = Blender + paullabs engine (free, also monetized; credit stays with the files). Page asks for a follow of @treyscalez on X in return: told the owner. Blender via PyPI bpy 5.3.1 (python3.13). Story: TAMWORTH TWO pigs 1998 (new for us), x4test/BRIEF4-25d.md, builder a539e8704dbca3e08, output x4test/out/pigs-25d.mp4, render about 3 h max. Deleted the doorlessai + i-amraj clones (public, re-clone if needed). Still open: selfie instead of bus Wed 30 Dec 21:25.

- 28 Dec 10:16Z: owner: "Replace the video of today with a new story and something you can improve from my videos". New: vote-06-steps ("Your watch says 10,000 steps. You were asleep."), own look, builder ae219361ea94faa43, wt-steps, needed 16:30Z. CAMP (28 Dec 20:15Z, YT 6b2fc4a2543d6f48820874fe, IG 6b2fc4ad386afe16fe0d6453, TT 6b2fc4b69df7da25bb0fb60c) stays until he approves the new one AND deletes camp himself in Buffer; then schedule the new one 28 Dec 20:15Z. Fallback if late: selfie short. Pigs film (a539e8704dbca3e08) waits with its long render.

- 28 Dec 11:06Z: vote-06-steps v1 finished (51.8 s, 54.4 MB, -14.1 LUFS, wt-steps c4405f2, local only), sheets viewed, SENT to owner. Post text wt-steps/episodes/vote-06-steps/post.txt. Waiting for: his OK + camp deleted in Buffer (3 posts), then schedule 28 Dec 20:15Z on 3 platforms. Move the camp reminder text to the new Short after that. Weak: in-time dance only 1.5 s, movement 33.5 percent.

- 28 Dec 12:00Z: owner about steps v1 (kit look): "It is not really in the style of this skill remake this https://2-5d-skill.pages.dev/". Remake of the SAME story in the 2.5D skill look: x4test/BRIEF5-steps-25d.md, builder a539e8704dbca3e08, output x4test/out/steps-25d.mp4, needed by 18:00Z. Pigs final renders until about 14:00Z (draft sent to owner as look sample). Camp stays for 20:15Z until OK + deleted. steps-v1 in kit look is the fallback.

- 28 Dec 12:40Z: owner: "Keep the text like my youtube videos and remake the new story for today and make it smooth". RULE for all looks: captions always his yellow Poppins style (caps.py), final always 30 real pictures per second. When sending a draft, warn first that it jumps (he asked "Why is it lagging like this?"). Steps 2.5D film has priority over the pigs final.

- 28 Dec 14:20Z: owner pasted the @fuckscales article (2.5D cartoon prompt): "Can you make one video with this prompt but dont look at the 30 to 60 Seconds" = length free. Story: 1904 St. Louis marathon (Fred by car, Felix with peaches, Len + dogs, Thomas), TRUE, new for us. x4test/marathon (BRIEF.md, plan, SOURCES with open rechecks: waved, for life, 32, feet). Voice done 78.6 s. Build by a539e8704dbca3e08 AFTER the steps film, before the pigs final; stills to owner first, final overnight. Do not post without OK.

- 28 Dec: owner: "Story and voice are good" (marathon film). Next: 12 stills after the steps film, send them to him, then draft + overnight final.

- 28 Dec 16:40Z: STEPS 2.5D film ready (x4test/out/steps-25d.mp4 = build/share/steps-25d.mp4, 47.8 s, 54.6 MB, -14.2 LUFS, -1.7 dBTP, 0 duplicate frames), sheets viewed, SENT to owner. If he approves AND deleted the 3 camp posts: schedule 28 Dec 20:15Z on YT/IG/TT with wt-steps post.txt, change camp reminder trig_01MDtLJYG2kqCmPC3kmFUvt5. Weak: very fast swing between vote boxes, WOOF cut off. Marathon stills started.

- 28 Dec 17:05Z: owner: "Deleted, schedule it". STEPS 2.5D scheduled 28 Dec 20:15Z (21:15 Brussels) on all 3: YT 6b3295f14df59f261e0e54fa, IG 6b3295fcd858275fad0b5f1d, TT 6b32960901e2f607ea07e4e6. Drive copy 163o-dvAjrIoE41FU91AFIrKKYTEOk8ty (original 16Ujt51i1obdw8HNLJtibXp3GXax47vo-). CAMP was deleted by him in Buffer: free again, film wt-camp, do not post without OK. Never add steps again.

- 28 Dec: MARATHON 12 stills ready (x4test/out/marathon-stills.jpg), viewed, SENT to owner. Builder does fixes + draft; FINAL waits for his answer. Steps plates may be deleted.

- 28 Dec 17:10Z: SEVEN ROOMS film Mk2Twt_YqIo is PUBLIC since 17:00Z (10:18, processed, English captions + custom thumbnail). Owner told.

- 28 Dec evening: owner: "Scenes good, render it" (marathon). Builder a539e8704dbca3e08: fixes -> draft -> final overnight without waiting. Not scheduled; day to be chosen by him. Cover for steps Short sent (build/share/steps-cover.jpg).

- 28 Dec evening: owner wants a NEW STYLE if videos do not get views; then: "Lets do after 3 January". Research + 4 ideas in brain/new-style-after-3-jan.md. Nothing to build. Numbers check moved from 2 Jan to 4 Jan (trig_01X58g7Am7ViFEMboaZFPvHo).

- 28 Dec 18:25Z: owner asks about Toi-style films in English: advice + fresh numbers in brain/new-style-after-3-jan.md. Test film after 3 Jan, waiting for his go to write the script.

- 28 Dec 18:30Z: owner meant a funny "what to do if" guide script (not Toi). Strongest idea so far, numbers + own script "The wrong car" in brain/new-style-after-3-jan.md. Waiting: test after the marathon, or after 3 Jan.

- 28 Dec 18:50Z: owner: "Make the wrong car for after 3 jan". Voice done (40.0 s, x4test/wrongcar), plan + BRIEF.md written, builder a539e8704dbca3e08 after the marathon, stills to owner first. Planned for Mon 4 Jan evening, schedule ONLY after his OK on the finished film.

- 28 Dec 18:55Z: marathon draft sheet checked by me: OK, no stop needed. Final rendering since 18:02Z, 1 of 15 scenes finished, builder estimates render end 01:30-03:00Z, then sound/captions/cover/qa. Small weak spot: shoes touch the caption area at the start line. 2.8 GB disk free.

- 28 Dec 20:30Z: steps Short FAILED on YouTube in Buffer ("over daily posting limit", owner screenshot, item shows 21:25), although the last Buffer Short (moon) was 27 Dec 20:10:31Z = just over 24 h. Cause not proven; the 5 min margin is NOT safe. NOT on YouTube (playlist checked). Asked owner to delete the red YouTube post, then direct upload by API on his OK (same way as Day 2 on 22 Dec). IG/TikTok not confirmed yet.

## 29 Dec 00:45Z: marathon film (1904) final is ready
- /home/user/x4test/out/marathon-25d.mp4 (78.6 s, 82.7 MB, 30 different pictures per second, -14.1 LUFS, every line heard in the transcription) + marathon-25d-cover.png. Post text: /home/user/x4test/marathon/post.txt. Sent to the owner, NOT scheduled, he picks the day.
- Nobody has watched it moving with sound yet. Facts read from search extracts only; "ban lifted" stands in the post text.
- Steps Short still not on YouTube: waiting for the owner (delete the red Buffer post, then OK for one direct upload).
- Builder goes on with the wrong car stills, then pigs. Marathon frames (1.5 GB) stay until the owner approves the film.

## 29 Dec 01:05Z: wrong car stills sent to the owner
- /home/user/x4test/out/wrongcar-stills.jpg (11 shots, 7 and 8 fixed: driver visible, grandma clear). Waiting for the owner's OK before the draft. Builder a539e8704dbca3e08 renders the pigs final meanwhile (stoppable, makes way for the wrong car; keep >= 1 GB disk free).
- Marathon frames (/home/user/x4test/marathon/_final, 1.5 GB) may go only after the owner approves the marathon film.

## 29 Dec: owner: "Make the next video complete" = GO for The Wrong Car
- Builder a539e8704dbca3e08 pauses pigs, makes own draft check, then the final /home/user/x4test/out/wrongcar-25d.mp4 + sheet + cover. Afterwards pigs resumes. Scheduling only after the owner has seen the finished film (proposed Mon 4 Jan evening).

## 29 Dec 06:55Z: The Wrong Car is finished and sent
- /home/user/x4test/out/wrongcar-25d.mp4 (40.0 s, 36.6 MB, 1200 different pictures, -14.2 LUFS, every line heard, loop closes) + wrongcar-25d-cover.png. Post text: /home/user/x4test/wrongcar/post.txt. NOT scheduled, needs the owner's OK (proposed Mon 4 Jan evening).
- Weak spots: yellow text on a yellow car (readable by its outline), hand-holding is a small gesture, seasons go by fast.
- Pigs: all scenes rendered, being joined.

## 29 Dec 07:20Z: pigs film finished and sent
- /home/user/x4test/out/pigs-25d.mp4 (33.9 s, 42.8 MB, -14.1 LUFS). Post text /home/user/x4test/pigs/post.txt, no cover yet. NOT scheduled. "A million visitors" = one paper only.
- Waiting for the owner: marathon (OK + day), wrong car (OK for 4 Jan), pigs (OK + day), steps on YouTube (delete the red post + OK). After an approval the builder may delete that film's frames (1.6 GB free now).

## 29 Dec 11:45Z: owner screenshot (12:43): steps Short still red on YouTube in Buffer, item now shows 06:24 today
- So it was tried again at 06:24 Brussels (about 33 h after the last Buffer Short) and failed again; the exact error text of this try is not known. The simple "24 h + 5 min" explanation is therefore doubtful. Playlist checked: NOT on YouTube. Babysitter tonight 21:20 may fail too -> check at 20:32Z, backup = direct upload on the owner's OK.
- Red post not deleted yet; asked again for delete + OK.

## 29 Dec 11:46Z: steps Short UPLOADED directly to YouTube (owner deleted the red post)
- video id zWFGapl2g5I, public, https://youtube.com/shorts/zWFGapl2g5I . NEVER upload it again. IG/TikTok of this Short not confirmed by the owner yet.

- 29 Dec ~11:50Z owner: "Replace the video for 30 december with a new one you made here" (= the BUS Short, Wed 30 Dec 21:25). I proposed the MARATHON; waiting: he deletes the 3 bus posts + confirms. Then YouTube directly (private + publishAt 2026-12-30T20:25:00Z, not via Buffer), IG + TikTok via Buffer.

## 29 Dec 12:05Z
- MARATHON replaces the bus Short, Wed 30 Dec 20:25Z (21:25 Brussels). Owner deleted the 3 bus posts. NEVER re-add: YouTube cYYl-V0wzBQ (direct upload, private + publishAt, not via Buffer), IG 6b339eb61f0b823c0206f2cb, TT 6b339ec35e1ebdebd3052f87, Drive copy 1sp-VkhM6zSjHW1CKF_m3UCCRtLkZg99r. Its render frames deleted (master kept).
- Owner: "Make also a new long form video for today with the new type of story" -> lf08-dog "There's a Dog in Your Kitchen. You Don't Have a Dog." (guide type). Script brain/lf08-dog-script.txt, brief brain/lf08-dog-brief.md, worktree wt-dog. First idea ("said yes to a question you didn't hear") was taken (3 Shorts this week). NOT to be uploaded before the owner's OK. Target 17:00Z.
- Numbers 12:00Z: cable car film jumped to 165 views (others 5-28); elevator Short 29.6K.

- 29 Dec 12:10Z owner: "Are you sure its like the last script i sended to you? In this style?" -> NOT close enough (too sweet, things happened to YOU). SCRIPT v2 written: calm insane orders, YOU obey seriously, roles swap, ends on "Because..." into the first line. LESSON: guide type = orders, YOU are the crazy one, max one warm line, loop word at the end.

- 29 Dec 12:20Z owner: "And the shorts also from now in this style" = RULE: all new Shorts are GUIDE Shorts, see brain/guide-shorts.md (4 new scripts written: new year too early 31 Dec, you have arrived 1 Jan, sock 2 Jan, pigeon 3 Jan; wrong car 4 Jan). Queued old-type Shorts 31 Dec balloon, 1 Jan raft, 2 Jan lamp, 3 Jan ice would have to be deleted by him. Waiting for OK on the scripts.

- 29 Dec ~12:15Z owner: "Replace the one of today with the new style" (= babysitter, tonight 20:20Z). Proposed THE WRONG CAR (finished, only one ready in the new style). Waiting: he deletes the 3 babysitter posts + confirms. Then YouTube direct (private + publishAt 2026-12-29T20:20:00Z), IG + TT via Buffer. Mon 4 Jan then needs a new guide Short. Reminder trig_01DwGbG4eLm2NAFHJibxWixT must then be changed.

- 29 Dec 12:35Z guide Shorts builder started (one by one: new year, sock, pigeon, stranger photo; brief brain/guide-shorts-brief.md, worktree wt-guides, first one due 30 Dec 16:00Z). Dog film goes first on the machine. Tonight: waiting for "deleted" (babysitter x3) to schedule the wrong car.

- 29 Dec 12:37Z owner: "Babysitter is deleted" -> THE WRONG CAR SCHEDULED tonight 20:20Z (21:20 Brussels), NEVER re-add: YouTube KirkgvfqR6M (direct, private + publishAt, processed OK), IG 6b33a94f33217fe9ba060449, TT 6b33a958b3ac606d510176ed, Drive copy 1hyeaZP4iFpilbTgBAfbdxfbt6lzVcwgh. Babysitter unposted, file kept (wt-sitter/build/share). Reminder trig_01DwGbG4eLm2NAFHJibxWixT now checks the wrong car. Mon 4 Jan is open again.

- 29 Dec 12:55Z owner sent TubeLabHQ/youtube-research-skills: read, useful METHOD without the paid data, see brain/tubelab-method.md. Use it for the January plan (4 Jan). Vary titles of the guide Shorts.

- 29 Dec 13:00Z owner sent a 2nd example (salesperson) "i want a video" in this style -> own script WATCH MY BAG (guide-shorts.md 5b), given to the guide builder as number 2 (Fri 1 Jan); sock moves to Mon 4 Jan.

- 29 Dec ~13:10Z owner: "Replace also the video for 30 decemeber then in the same topic" -> WATCH MY BAG planned for Wed 30 Dec 20:25Z instead of the marathon. NEW PLAN: 30 bag, 31 new year, 1 Jan pigeon, 2 Jan photo, 3 Jan sock, 4 Jan open. Marathon stays scheduled as the safety net until the bag is finished AND approved. Then: YouTube cYYl-V0wzBQ take the publishAt off (stay private, do not delete), owner deletes IG + TT marathon in Buffer, then schedule the bag. Reminder trig_01SrWT2cNEoJdYZZ92Msa129 (30 Dec 20:32Z) then checks the bag.

- 29 Dec 14:48Z guide-1-newyear-v1 (45.2 s, 47.5 MB, -14.2 LUFS, checked) SENT to owner, no verdict yet. For 31 Dec: owner must delete BALLOON x3 in Buffer. Bag: told builder to keep marked pauses and normal voice speed (up to 60 s). OpenBMB/VoxCPM asked: voice only, Apache-2.0, needs CUDA; huggingface.co not allowed here; offered a voice test via the public demo, no answer yet.

- 29 Dec 15:20Z DOG FILM lf08 finished (6:28, 450 MB, build/share/lf08-dog-v1.mp4, thumbs A/B/C), checked + SENT; waits for OK + thumbnail choice; upload directly to YouTube. Bag Short v1 finished (59.3 s), v2 coming (knees cut off in the first frame), then send. VoxCPM test via a public community page: owner REJECTED the tool call; sent 6 local Kokoro examples instead (build/share/voices: 1 bm_george, 2 am_onyx, 3 am_fenrir, 4 bm_fable, 5 af_heart, 6 bf_emma; 0 = am_michael now), waits for his choice. Photo + sock full renders wait for the voice.

- 29 Dec 15:30Z OWNER RULE: next videos ALWAYS with voice 1 = Kokoro bm_george (calm British man), SAME PACE as before: speed 1.28, lang en-gb (= am_michael 1.12, measured), pauses as marked. From the pigeon (1 Jan) on, also long films. New Year + bag were already made with am_michael.

- 29 Dec: owner "Dog film is good for today" (OK; thumbnail A recommended, he did not name one). YouTube upload START refused 3x with 429 (15:37-15:42Z), reads work; nothing uploaded. Retry about 16:00Z; backup: full film to his Drive (folder 1Jt8...), he can upload by hand in Studio. Bag v2 (knees fixed, 59.3 s) checked + SENT, waits for OK + marathon deleted on IG + TT in Buffer; YouTube marathon cYYl-V0wzBQ: I take publishAt off.

- 29 Dec ~16:00Z OWNER: remake New Year AND the dog film in the look of The Wrong Car + new script type. Dog upload CANCELLED, nothing on YouTube (do not upload lf08-dog-v1; copy in his Drive). Guide builder stopped (pigeon flat render), voices of pigeon/photo/sock reusable. New scripts: brain/style25-scripts.md. Owner then: "Just make remake the dog video and the other shorts that you made" = remake ALL. Order by date: bag (30 Dec), New Year (31 Dec), dog film, pigeon, photo, sock. Marathon stays scheduled 30 Dec as backup. Builder a539e8704dbca3e08 (2.5D).

- 29 Dec ~16:30Z OWNER APPROVED THE STYLE ("Yes") on x4test/bag25/stills/bag25-stills.jpg: this is the look for ALL new Shorts + the dog film. Finished films still need his OK before scheduling.

- 29 Dec ~17:00Z 2.5D plan (builder measured 4.0 s/frame, plans 5-6): bag final due ~20:30Z tonight; New Year ~30 Dec 05Z; pigeon ~13Z; dog (~3:15) ~31 Dec early morning; photo, sock 31 Dec evening. New Year script cut by 3 lines to keep voice speed 1.28.

- 29 Dec 20:32Z THE WRONG CAR LIVE on YouTube KirkgvfqR6M (20:20:24Z), once; 196 views / 4 likes after 12 min. Steps zWFGapl2g5I 1,127 / 6 after 8 h 46 min. IG/TT: owner checks under Sent. Bag 2.5D final still rendering.

- 29 Dec ~21:20Z BAG 2.5D finished: build/share/bag-25d.mp4 (59.4 s, 1782 frames, 64 MB, -14.3 LUFS, -3.0 dBTP, words + pictures checked), cover bag-25d-cover.png, text x4test/bag25/post.txt. SENT to owner. After OK + marathon deleted on IG + TT in Buffer: take publishAt off YouTube cYYl-V0wzBQ, schedule bag 30 Dec 20:25Z (YouTube direct, IG + TT Buffer), update trig_01SrWT2cNEoJdYZZ92Msa129. New Year final running (~00:15Z).

- 29 Dec 21:38Z owner: "Deleted, schedule bag". BAG SCHEDULED Wed 30 Dec 20:25Z (21:25 Brussels), NEVER re-add: YouTube pUD_hSE5POw (direct, private + publishAt, processed OK), IG 6b34285c073e33162c06f4dc, TT 6b342867c41d81191e09f569, Drive copy 1hdOpEdnmAkYcy-nPe75mJgG-TWuB3ct6. MARATHON cYYl-V0wzBQ: publishAt removed (checked), stays private, unposted; never upload again. Reminder trig_01SrWT2cNEoJdYZZ92Msa129 now checks the bag. Still in Buffer: balloon x3 (31 Dec), raft x3, lamp x3, ice x3.

- 30 Dec 01:25Z NEW YEAR 2.5D finished, checked (59.5 s, -14.1 LUFS, peak -3.2 dB, words + pictures OK, sound not heard) and SENT: build/share/newyear-25d.mp4 + cover, texts x4test/newyear25/post.txt. Waiting for owner OK + balloon x3 deleted in Buffer (YouTube, IG, TikTok), then schedule 31 Dec 20:30Z (21:30 Brussels): YouTube direct, IG/TT Buffer. Builder order: pigeon (~05:00Z), dog (~21:00Z), photo, sock. Dog scenes are packed near-lossless and own checked frames deleted (allowed). 0.5 GB freed with hard links, nothing deleted.

- 30 Dec 04:30Z PIGEON 2.5D finished, checked (51.1 s, -14.1 LUFS, peak -3.1 dB, words + pictures OK, sound not heard) and SENT: build/share/pigeon-25d.mp4 + cover, texts x4test/pigeon25/post.txt. Waiting for owner OK + raft x3 deleted in Buffer, then schedule 1 Jan 20:35Z (21:35 Brussels). Dog final running since 04:27Z, expected 11:00-14:00Z; photo and sock drafts OK, finals after the dog.

- 30 Dec 12:35Z owner: "I deleted the video of 1st jan and 31th December" = OK. SCHEDULED, NEVER re-add. NEW YEAR Thu 31 Dec 20:30Z (21:30 Brussels): YouTube Cg8wYmJvKN8 (private + publishAt, processed), IG 6b34f9dd678fa4d91704fe23, TT 6b34f9eae1f35234ac0fb2e6, Drive copy 192RiEbbUTTavxqRg8XG3P-hhkq2cDHvf. PIGEON Fri 1 Jan 20:35Z (21:35 Brussels): YouTube bvt9YS5D5tE (same), IG 6b34f9f4ce51654c47004988, TT 6b34f9ff3a46ad204702c4d4, Drive copy 1sQn97W8JAAbGyQOAccXyhpxGl9eYW_1T. Still in Buffer (old style): lamp x3 (2 Jan), ice x3 (3 Jan).
- 30 Dec 12:31Z numbers: WRONG CAR 4,510 views / 28 likes after 16 h = best Short so far, first one far above the 1.2K ceiling (2.5D look + new script type works). Steps 1,164 / 6. MARATHON cYYl-V0wzBQ is PUBLIC since 29 Dec 23:18Z, not by us (publishAt was removed and checked at 21:3xZ), probably the owner in Studio: 75 views; asked owner, change nothing without OK.

- 30 Dec owner confirmed: he put the marathon Short (cYYl-V0wzBQ) public himself. Leave it public.

- 30 Dec 12:38Z DOG FILM 2.5D finished, checked (183.5 s, 1920x1080, 24 fps, 266 MB, -14.1 LUFS, peak -3.1 dB, words + pictures OK, nothing black or frozen, sound not heard) and SENT as dog-25d-review.mp4 (81 MB) + thumbs A/B/C. Upload build/share/dog-25d.mp4 directly to YouTube after owner picks thumbnail + day (suggested A, today 18:00Z = 19:00 Brussels). Texts x4test/dog25/post.txt.

- 30 Dec 12:41Z owner: "Upload it for 19:00". DOG FILM 2.5D UPLOADED directly to YouTube, NEVER upload again: oR0dSHWE_js, private + publishAt 2026-12-30T18:00:00Z (19:00 Brussels). Owner adds thumbnail A in Studio (API = 403). Chapters: "0:11 Say it to the dog" left out (YouTube needs 10 s per chapter).

- 30 Dec 12:44Z owner: "dont start making them yet start making them on thursday 18:30". PHOTO + SOCK finals STOPPED; start Thu 31 Dec 17:30Z (18:30 Brussels), task trig_014pXhebXNquPcXxnHRZCrNZ wakes this session, then wake builder a539e8704dbca3e08. Everything prepared in x4test/photo25 + sock25, about 3.5 h each. Not earlier.

- 30 Dec owner SAVED for Thu 31 Dec 17:30Z (18:30 Brussels), nothing before: make ONE example video with this link: https://kyscaling-ai-playbook.lovable.app/ (not opened yet; host not on the allowed list, may need his OK in the environment). In the same reminder trig_014pXhebXNquPcXxnHRZCrNZ as photo + sock. Dog film chapter fixed to 2:42 on YouTube.

- 30 Dec 20:33Z live check: DOG FILM oR0dSHWE_js LIVE 18:00:22Z, thumbnail A on, 1 view after 2.5 h (long films start slowly: others 5-35, cable car 275). BAG pUD_hSE5POw LIVE 20:25:01Z, 131 views / 4 likes after 8 min. WRONG CAR 4,582 / 29 at 24 h (+72 since 12:31Z = nearly stopped). CORRECTION: it is the SECOND best Short, the elevator has 29.6K. Marathon 87 / 2. IG + TikTok of the bag: asked owner to look under Sent. Advice given: Studio, bag Short, Related video = dog film (API cannot).

- 30 Dec 20:49Z owner: BAG NOT online on Instagram + TikTok (24 min after its time). Checked: Drive copy exists, shared by link, 66.8 MB, format same as the steps Short. Cause unknown, Buffer cannot be read from here; asked owner for a Buffer screenshot. Do NOT re-add before that (would double). If a channel lost its connection: he presses Refresh, else New Year + pigeon fail too.

- 30 Dec 20:56Z owner: "Post the bag again" (he saw no error and no bag in Buffer). BAG RE-ADDED once for IG + TT, 21:07Z (22:07 Brussels): IG 6b356fb419ef86cf31096b6c, TT 6b356fbf2d467d151d0d661d. buffer_count 5 on both = this bag + New Year + pigeon + lamp + ice, so New Year and pigeon ARE in the queue and the first bag posts were gone (sent, failed or deleted, unknown). If it is missing again: no third add, owner posts by hand + checks the channel connection before New Year (31 Dec 20:30Z).

- 30 Dec evening, owner: "both are online its fine now" = BAG is live on Instagram + TikTok (second add), YouTube since 21:25. Buffer connections work, so New Year (31 Dec 21:30) and pigeon (1 Jan 21:35) should go out. NEVER re-add the bag.

- 31 Dec 17:29Z owner: "start". PHOTO final started 17:29:11Z (builder a539e8704dbca3e08), sock follows. Reminder trig_014pXhebXNquPcXxnHRZCrNZ switched off (done by hand). PLAYBOOK page read (host allowed by owner): no video and no style on it, only a 30-day task list; the 18 prompts are LOCKED behind 4 steps (follow @ky_scaling on X, sign up at an affiliate network via a referral link app.glitchy.com/?ref=3221, Discord, Telegram). Not signed up, not ticked, not bypassed. Asked owner for the X post/video he means (readable via api.fxtwitter.com). No example video started.

- 31 Dec 17:32Z owner: "3 january is deleted for now on buffer" = ICE x3 gone from Buffer. 3 Jan 20:45Z (21:45 Brussels) is free for the SOCK, schedule only after he has seen it and said yes. Lamp x3 (2 Jan) still in Buffer until he has seen the photo Short.

- 31 Dec evening: DINNER stills sheet (build/share/dinner-25d-stills.jpg) checked by me and SENT to owner: look, cast, clue photos, ten feet, numbers 1-5 all as in the brief. 57.2 s. Movement only seen in 2D preview so far. Final starts after photo + sock; owner asked for changes before then. Pace now: photo about 20:35Z, sock about 23:15Z.

- 31 Dec ~18:30Z owner on the dinner stills: "Yes finish the video" = DINNER final approved as shown, no changes. Order stays photo, sock, dinner. Posting still needs its own OK.

- 31 Dec 19:10Z numbers (YouTube): elevator 29,594/392, wrong car 4,609/29 (flat since 24 h), call 2,333/57, bag 1,289/13 after 23 h (flat since at least 17:30Z), plane 1,272, moms 1,205, steps 1,159, moon 298, marathon 105, dog film 33/0. 48 subscribers. Watched % for 29-31 Dec not available yet. LESSON: the new style alone does not lift views (bag = old level); wrong car did 3.5x. Photo render 1074/1795.

- 31 Dec 20:30Z PHOTO FINISHED: build/share/photo-25d.mp4 (59.83 s, 1795 frames, 73,509,505 bytes, -14.2 LUFS, -3.2 dB) + cover + photo-25d-post.txt. Checked by me: words = script, grid good, no black/freeze. SENT to owner. Not scheduled: waits for his OK AND lamp x3 (2 Jan 21:40) deleted in Buffer. Then: YouTube direct private + publishAt 2027-01-02T20:40Z, IG + TT via Buffer same time. SOCK final started 20:26Z (about 23:15-23:45Z), DINNER after it (about 02:30-03:00Z).

- 31 Dec 20:42Z NEW YEAR LIVE on YouTube (public 20:30:29Z), 146 views / 4 likes after 12 min. IG + TT: owner asked to look. Bag 1,292/13 at 24 h, dog film 34/0. Pigeon still private, publishAt 1 Jan 20:35Z. Sock: first scene done.

- 31 Dec 23:44Z: SOCK 2.5D finished and checked (56.2 s, 1686 frames, -14.3 LUFS, peak -3.2, no black/freeze, voice = script, sheet + cover looked at; sound measured, not heard). File build/share/sock-25d.mp4, post text sock-25d-post.txt. Sent to owner. NOT scheduled: needs OK, slot Sun 3 Jan 21:45 Brussels (20:45Z). Dinner final running since 23:43Z, expected 03:00-03:30Z.

- 01 Jan 02:51Z: DINNER 2.5D finished and checked (57.2 s, 1716 frames, -14.3 LUFS, peak -3.1, no black/freeze, voice = script, sheet + cover + two repaired spots looked at; sound measured, not heard). File build/share/dinner-25d.mp4; dinner-25d-post.txt starts with a warning line: drop it before posting. Cover shows the photos = small spoiler. Sent to owner. NOT scheduled: needs OK, slot Mon 4 Jan is free. No renders running; builder agent finished.

- 01 Jan 16:23Z: owner: "Make a new long form video" -> lf09-shop "You Don't Work Here. It's Day 100." (brain/lf09-shop-brief.md + lf09-shop-script.txt), voice recorded 238.6 s, folder x4test/shop25, about 5,730 frames at 24 fps. NOT to be uploaded without OK. Owner also asked when the 2 other Shorts go up: told him photo Sat 21:40 (lamp x3 to delete first), sock Sun 21:45, dinner Mon 21:45, only after his OK.

- 01 Jan 16:56Z OWNER: "Lamp is deleted, schedule all three". SCHEDULED, NEVER ADD OR UPLOAD AGAIN (lamp confirmed gone: queue was pigeon only, 4 posts per channel now = pigeon, photo, sock, dinner):
  - PHOTO Sat 2 Jan 21:40 (20:40Z): YT Z2Spuken_wU, IG 6b37da7b105e639c51075f26, TT 6b37da873019dc3e32094548, Drive copy 1LvGXQmVAixZ3mAq4XGNbSMDy6RzOJ73y
  - SOCK Sun 3 Jan 21:45 (20:45Z): YT MfRseVRc3xA, IG 6b37da9323e7e2ad6f08cbc5, TT 6b37da9e3d2b3616070d3d58, Drive copy 1RRb8_As8vjHN6o-3a-f8UMRz0KHzshSa
  - DINNER Mon 4 Jan 21:45 (20:45Z): YT glvgFQTsamw, IG 6b37daa911993e1ffd047d43, TT 6b37dab5a43a65054a0e05e5, Drive copy 1LcLbIc-gBzMFlf94OsJFl3fuyBNNFvq_
  New Year is no longer waiting in Buffer (IG/TT went out or failed: owner has not confirmed). Photo check set for 2 Jan 21:52 Brussels.

- 01 Jan 17:14Z: lf09 shop film: 16 stills checked (very good, same look as The Wrong Car, secret works) and SENT to owner, no verdict yet. Builder goes on with draft, then final. Notes to builder: BRENDA label whole, same skin tone for the screw man.

- 01 Jan 17:16Z OWNER: "Yes, finish the film" (lf09 shop, on the 16 stills). Finish only: upload still needs his OK on the finished film + thumbnail + day.

- 1 Jan: shop film (lf09) draft checked as picture sheets by the builder and clean; FINAL render running since 18:17Z, measured 4.8 s/picture, pictures ready about 02:00-04:00Z on 2 Jan + about 30 min encoding/checks. Render pauses itself at 740 MB free and can resume. Nothing uploaded.

- 1 Jan 20:47Z check: PIGEON public on YouTube since 20:35Z, 202 views / 2 likes after 12 min. NEW YEAR 24 h = 1,019 views / 10 likes (1,015 after 20 h, so it has stopped). Bag 1,294/13, Wrong Car 4,614/29 (same as at 16:15Z). Photo still private with publishAt 2 Jan 20:40Z. Owner asked to look at pigeon on IG + TikTok. Owner also asked: send film + 3 thumbnails when ready.

- 2 Jan 03:05Z: SHOP FILM (lf09) FINISHED and checked: build/share/shop-25d.mp4 (291 MB master, 1920x1080, 24 fps, 3:58.6, 5726 frames), review copy 93 MB, thumbs A DAY 100 / B NOT MY JOB (my pick) / C NOT BRENDA, post text with 10 chapters. -14.1 LUFS, peak -3.1, no black or frozen parts, voice = script, loop ok. Sent to owner with the 3 thumbnails. Proposed: thumbnail B, Sunday 3 Jan 19:00 Brussels (18:00Z). NOT uploaded: wait for his OK on thumbnail + day. Packed scenes are deleted: a picture change = full new render (8+ h). Render took 8 h 22 (5.3 s/picture).

- 2 Jan 07:19Z: owner OK: SHOP FILM on YouTube SATURDAY 2 Jan (19:00 Brussels = 18:00Z), thumbnail B NOT MY JOB. Upload start refused 3x with 429 (too many requests), nothing created. Next try 08:04Z (daily limit probably resets 08:00Z); check the playlist first, never upload twice.

- 2 Jan 09:05 Brussels: owner asked for the film file + text for YouTube Studio; master, thumbnail B and text sent. My own upload retry is CANCELLED so the film is not uploaded twice. Upload myself only if he says so. Check at 12:00 whether it is on YouTube.

- 2 Jan 10:15 Brussels: owner said "Retry". SHOP FILM UPLOADED by me: YouTube dsZkBvhmkcA, private, publishAt 2 Jan 18:00Z (19:00 Brussels). NEVER upload again. Owner sets thumbnail B (NOT MY JOB) in Studio. The 429 was gone after 08:00Z, so the daily limit resets at 09:00 Brussels. Live check set for 19:12.

- 2 Jan: owner: "Can you make another video using this link for better voices" https://free-ai-voice.vercel.app/ = follow-me page on X that leads to https://speechma.com (both hosts allowed by him). Speechma: free, no account, outputs may be monetized on YouTube, max 2,000 characters (1,000 styled). Its terms (29 Dec 2026) FORBID scripts/bots + every generation needs a human security code: WE NEVER GENERATE THERE OURSELVES. Official robot access = paid API from 9 dollar/month = no. Owner must generate and send the MP3. British men there: Edward High, Alistair High (basic list); Spencer (narration), Cole (explainer); George/Ambrose(fable)/Percival(lewis)/Crispin Hughes(daniel) look like the same Kokoro voices we already have.
  New Short idea: WRONG CLASS, BALLET (brain/ballet-script.txt, 152 words, 55.5 s with bm_george, folder x4test/ballet25), free in one YouTube search; pull door, shopping cart, asleep on the bus = taken. Lesson used: Wrong Car (YOU in the wrong place, 126% watched) beat bag (61% watched). Waiting: his verdict on story + voice, then build 2.5D stills. NOT scheduled.

- 2 Jan 11:25Z OWNER: "Take a voice for me choose a good one and can you also make one video complete with that" -> I choose the voice, make the ballet Short complete (2.5D look), then send for review. Speechma stays off limits for us (bots forbidden), so a new narrator is made with VoxCPM2 (Apache-2.0) on free GitHub runners: workflow voxcpm_voice, pipeline/voice/voxcpm/, 4 narrators, results in draft releases voxcpm-<run>-<name>.
- 2 Jan 11:25Z OWNER: "remember now after next week to use this new skill for videos because those type of videos arent getting so much views" -> https://skill.azurgrwth.com/ = free skill "Dark Parable Shorts" by @azurgrwth (X). See brain/new-skill-dark-parable.md. USE IT FOR NEW VIDEOS FROM MON 11 JAN (after next week), not before.

- 2 Jan 2027 ~11:57Z: owner unlocked skill.azurgrwth.com himself (screenshot), ZIP fetched: brain only keeps notes, skill copy in x4test/parable (engine) . Example Short "The red line" (normalization of deviance, own invented story; George voice 1.22; skill look: thin lines at night, red = the line) rendering in x4test/parable -> build/share/parable-red-line.mp4 + -post.txt. Renders ~5 min next to other work (far lighter than 2.5D). NOT posted, needs OK.

- 2 Jan ~12:00Z: parable-red-line.mp4 DONE + sent for review (69 s, 74 MB, -14 LUFS, no freeze). Render took ~4 min. Waiting: owner verdict on style, white serif vs yellow captions. Nothing scheduled. Ballet: voices teacher+radio done, narrator+butler running.

- 2 Jan 12:05Z: ballet stills OK by me, sent to owner; 3 fixes given to builder (leg in front of tutu, heel on bar, arm). VoxCPM voices teacher + radio in x4test/voxnew: both 100% text match; teacher too fast (4 w/s), radio 2.8-3.5 w/s = best so far. Waiting for narrator + butler (run 53290678822), then choose + join into ballet25/audio/voice-new.wav.
- 2 Jan 12:35Z: RESEARCH new channels done -> brain/new-channels-2027-01-02.md. Best match: Absurd Brian. Ideas ranked: shirt, toilet light, two kinds of grandpas, tour group, hotel film. Waiting for the owner to choose. Nothing made or posted yet.
- 2 Jan 13:10Z: BALLET voice chosen: VoxCPM2 "narrator" take 1 (deep calm, ~105 Hz, 51.0 s with marked pauses, script x4test/voxnew/join.py), handed to the builder a539e8704dbca3e08, MP3 sent to owner. Deleted only build/alk/frames (working pictures of the finished day02 v1) for disk space. Final render next, no posting without OK.
- 2 Jan 13:50Z: BALLET final stopped 15 min after start: torn shoulder joints (arm strip cut under the cap), seen on the cover. Same seam tiny in photo/dinner. Builder fixes the ballet copy, then restarts (final takes about 3 h 45 min + 20 min). LESSON: zoom 2x on shoulders/hips before every final.
- 2 Jan 14:10Z: BALLET shoulders/hips fixed (ballet copy only), cover remade, looked at, good. Final running since 14:04Z, checked film expected about 17:15Z (18:15 Brussels). Use this fixed limb drawing for every new 2.5D Short.
- 2 Jan 14:25Z: SHIRT video made in the Dark Parable style (x4test/parable-shirt, yellow Poppins captions, George voice, 69.9 s, -14 LUFS). File build/share/parable-shirt.mp4 + -post.txt, sent to owner, waiting for opinion. Not posted. shirt() + guy() in brain/shirt-parable-story.js can be reused. If he meant the 2.5D article instead: make it in the ballet25 copy.
- 2 Jan 14:36Z: owner: arms wrong in shirt video. Fixed (elbows, straight hanging arms, hands on red sleeves) -> build/share/parable-shirt-v2.mp4, sent. Rule saved in OWNER-STYLE.md section 5 + mistakes.md. Red line video still has the old elbows (re-render ~4 min if he wants it). Ballet: new expected time checked film 18:10Z = 19:10 Brussels.
