# After all 31 videos are done (owner, 2026-12-15)
Owner: "After everything is done i have to find another name to change my channel to goes together with those shorts
and also find a way to automate from zapier to upload all videos at a good time and also anaylze where people stop
watching and all those things together"
Order: only AFTER the owner has seen and approved the 31 videos. Every upload / schedule needs the owner's explicit OK.

## 1. Channel name (ideas, owner picks; check that the name and @handle are free on YouTube, TikTok, Instagram)
Odds Defied / The Lucky Ones / One in a Million Stories / Against All Odds Daily / Still Here Stories /
Survived Somehow / Inked Odds / Luck Ink / Born Lucky Stories / Unbelievable Luck
(keep "Unbelievable Luck" as the series and playlist name, whatever the channel is called)

## 2. Upload automation (free)
- Zapier free plan = 100 tasks/month, which is enough for 1 upload a day plus a weekly report.
- Flow idea: the video mp4 + post txt in the Drive folder -> Zap uploads it to YouTube as PRIVATE with a scheduled
  publish time (or a Zapier schedule trigger once a day) -> title/description/tags from the post txt.
- First post time: a test window of 1-3 pm and 7-9 pm viewer time (US East as default) for 2 weeks,
  then switch to the best hour from our own analytics.
- Check which fields Zapier's YouTube upload action supports (privacy, publishAt, tags, made-for-kids = no,
  altered/synthetic content). If publishAt is missing, upload private and publish with a second scheduled step.

## 3. Analytics loop (where people stop watching)
- YouTube Analytics API audience retention per video (elapsedVideoTimeRatio -> audienceWatchRatio,
  relativeRetentionPerformance) + views, "viewed vs swiped away", average view %, subs gained.
- Weekly Zap (or a GitHub Actions cron) -> a Google Sheet -> I read it and write the lessons into
  brain/feedback.md + performance.md: the second where viewers drop, which hooks hold, best post hour, best topics.
- Use the lessons in the next scripts (hook, first 3 s, length, pacing).

## Instagram handles (owner 2026-12-15: "find some names for instagram because i cant use spaces there")
Rules: letters, numbers, . and _ only, max 30 chars, no space, can't start or end with a dot, no ".." in a row.
Ideas: unbelievable.luck / unbelievableluck.daily / oddsdefied / odds.defied / the.lucky.ones / theluckyones.daily /
survivedsomehow / still.here.stories / inked.odds / bornlucky.stories / oneinamillion.stories / dailyluckstories
Availability not checked yet (instagram.com is outside this container's network). The owner types the name into the app.

## Channel name round 2 (owner 2026-12-16: now "The Little Epic" on YouTube, Instagram, TikTok; wants a new name FIRST)
One handle for all 3 apps: letters/numbers/_/. only, max 24 chars (TikTok limit), no spaces.
Shortlist sent: Epic Odds @epicodds (keeps "Epic" for current followers) / Odds Defied @oddsdefied /
Million to One @milliontoone / Survived Somehow @survivedsomehow / Close Call Stories @closecallstories /
Inked Odds @inkedodds / Fate Flipped @fateflipped / True Odds @trueodds / Still Here Stories @stillherestories.
Recommended: Epic Odds, then Odds Defied. Availability NOT checked (the 3 apps are outside this container's network).

## Channel name round 3 (owner 2026-12-16: "those all exist on instagram")
Lesson: plain English phrases are always taken on Instagram -> use made-up / blended words.
Sent: Lucklore @lucklore / Fluke Files @flukefiles / Survivink @survivink / Odds & Ink @oddsandink /
Oddslore @oddslore / The Fluke Club @theflukeclub / Lived Anyway @livedanyway / Saved by Fluke @savedbyfluke /
Inklucky @inklucky / Lucky Ledger @luckyledger. Fallback if one is taken somewhere: same name + .tv or .stories on ALL 3 apps.
Deep research can't tell if a handle is free (only the app can); owner checks in the Instagram app and reports back.

## NEW NAME (owner 2026-12-16): "Survived Anyway", Instagram handle changed (owner typed "surivedanyway" - check spelling)
Instagram name field (max 30): Survived Anyway | True Stories
Instagram bio (130/150):
They should not have survived... but they did.
🎨 True stories, painted in ink
📅 A new story every day
👇 Which one is the luckiest?
TikTok bio (77/80): They should not have survived. They did. 🎨 True stories, a new one every day.
YouTube description: see the owner reply of 2026-12-16 (same text, longer version with the series + "every story checked in 2+ sources").

## Channel art (2026-12-16)
- Made in code repo pipeline/brand (README there). Outputs: LittleEpicShorts/build/share/brand/
  - survived-anyway-youtube-banner-2560x1440.png (petrol bg, butter title with ink stroke, 4 photo cards, dim character grid for TV view)
  - profile options A (airman hands up), B (smiling Petrov), C (shocked diver), 800x800, butter ring.
- Lesson: video frames have captions burned in; render clean frames with record.mjs + empty words file (`[]`).
- Title at 138px Poppins Black fits the 1546 px safe width; 178px was too wide.
- Owner picked profile A (airman, hands up) on 2026-12-16. The owner sets the art on the channels themselves; nothing was uploaded by us.

## Connecting the platforms (checked 2026-12-16)
- YouTube: already connected in Zapier ("Upload Video" action available). Not used yet; owner approval needed.
- Instagram: Zapier app "Instagram for Business" exists but is NOT connected. Needs an Instagram Professional
  (Business) account linked to a Facebook Page, then connect it in Zapier. Check that its video action can post Reels.
- TikTok: Zapier has NO TikTok posting action (only ads/leads apps). Free options: TikTok's own scheduler
  (TikTok Studio on the web), or a free scheduler such as Buffer that covers TikTok + Instagram + YouTube.

## Own upload app? (owner asked 2026-12-16, "dont start making it")
- Possible and free: a script in the code repo + a GitHub Actions daily cron, keys in GitHub Secrets (never committed).
- YouTube Data API: easy; ~6 uploads/day on the free quota; supports scheduled publish. Unaudited Google projects
  upload as PRIVATE only until a free API audit passes.
- Instagram Graph API: Reels publishing works for our own Business account with a Meta developer app; the video must
  sit at a public URL for Meta to fetch; no scheduling in the API, so the cron posts at the right time.
- TikTok Content Posting API: hardest; unaudited apps can only post PRIVATE; audit has strict UI rules.
  Draft upload to the TikTok inbox (finish in the app) is the realistic start.
- Status: explained only, NOT started.
- Owner asked about a login bot (browser automation) instead of APIs: advised AGAINST. It breaks the YouTube,
  Instagram and TikTok terms, triggers login checks, and can get a new channel limited or banned. It also breaks when
  the sites change. OAuth API = log in once and click Allow, then automatic. Safe manual option: each platform's own
  scheduler, about 10 min a week.
- Zapier for all 3? NO for TikTok, even with all settings right: Zapier has no TikTok posting action (checked).
  YouTube is connected; Instagram is possible once connected. Buffer has a Zapier app (3 write actions); check
  whether it can queue a TikTok video before relying on that route. Owner is now trying the connect steps.
- 2026-12-16 Buffer connected to Zapier (connection 02edc953..., org "My Organization" 64774eb6a3ca1109be2f529b).
  Checked "Add to Queue": TikTok channel supports a VIDEO with method "schedule", scheduling_type "direct"
  (auto post) or "reminder", and scheduled_at. So TikTok via Zapier -> Buffer works.
  BUT Buffer only has OLD channels: "globalwhisperer TikTok Account" and "GlobalWhisperer YouTube Channel".
  Owner must connect the Survived Anyway TikTok, Instagram and YouTube in Buffer (and remove the old ones if the
  free plan's channel limit is hit). Nothing posted.
- 2026-12-16 Buffer channels now (checked via Zapier, read only):
  TikTok "surivedanyway" 6b22b753b77058c040e853ac | Instagram "livedanyway" 6b22b5b2b77058c040e80a18 |
  YouTube "Survived Anyway" 6b22b3b2b77058c040e7e9e4. Old GlobalWhisperer channels are gone.
  Video posts: method "schedule", scheduling_type "direct", scheduled_at; IG needs ig_post_type "reels";
  YT needs yt_title, yt_category (1 Film & Animation), yt_visibility, yt_license, made_for_kids false.
  Open: handle spellings (TikTok missing "v", IG is "livedanyway"); start date/time/time zone; Buffer needs a
  download link per video (Drive files are private -> "anyone with link" needs owner OK); Buffer free plan
  holds ~10 scheduled posts per channel -> batches of 7; Zapier free 100 tasks/month vs 3 posts a day = ~90.

## FIRST POST (owner 2026-12-16: "Start video for today including description for all 3 platforms and use the best post time")
- Day 1 "He Survived BOTH Atomic Bombs" scheduled via Zapier -> Buffer, direct posting, 2026-12-16 19:00 UTC
  = 20:00 Brussels (owner's Buffer time zone) = 14:00 US East (US afternoon + Europe evening).
  Buffer posts: YouTube 6b22b82c73752968b50e157a (Short, public, Education, not for kids),
  Instagram 6b22b84101e412298b0ede1b (Reel, shared to feed), TikTok 6b22b84bca0eed78d60bf589.
- Captions: IG/TikTok = the Drive post.txt CAPTION word for word (owner: "captions are into the drive already made").
  YouTube = Drive TITLE + DESCRIPTION + one channel line + hashtags.
- Video link: Day 1 mp4 on Drive set to "anyone with the link" (reader); Buffer copied it to its own storage.
- Zapier tasks used: 3. Owner's time zone is Europe/Brussels.
- Next: after it posts, check all 3 went live; then decide the daily routine (one Zap workflow per day, or weekly batches).
- Check scheduled for 19:20 UTC (20:20 Brussels), scheduled task trig_01MX2oc68HsqXQDAkbYzcBeG; read only, no reposting.

## WEEK 1 SCHEDULED (owner 2026-12-16: "plan this whole week already to schedule")
- Days 1-7 on YouTube + Instagram (Reel) + TikTok, every day 20:00 Brussels (19:00 UTC), via Zapier -> Buffer, direct.
  Day1 Wed 16 Atomic Bombs | Day2 Thu 17 Fell 10 km | Day3 Fri 18 Titanic sisters | Day4 Sat 19 Lightning 7x |
  Day5 Sun 20 Bottom of the sea | Day6 Mon 21 Burning bomber | Day7 Tue 22 Rock from space.
- Captions from local episodes/luck-0N-full/post.txt (same text as Drive, real emojis). YouTube: post_type "short"
  confirmed by Buffer for every post (vertical 1080x1920, 78-102 s, #shorts in title).
- Days 1-7 mp4s on Drive set to "anyone with the link". Buffer queue = 7/10 per channel (free limit 10).
- Zapier tasks used today: 21 (3 + 18).
- Daily analytics scheduled task trig_01DAKCNa7MD8BfxuNWAu6srm, 20:43 Brussels, read only: stats for posts >= 24 h old,
  results to brain/performance.md + feedback.md. YouTube via Zapier Get Report; IG/TikTok stats may need screenshots.
- Next: schedule Days 8-14 around Tue 22 Dec (Buffer limit).

## THUMBNAILS (16 Dec)
- Made 7 thumbnails (1080x1920 JPEG, 250-380 KB): clean render frame (no captions/labels) + dark petrol gradient,
  2-line hook text (cream + butter, Poppins Black, ink stroke), butter chip "SURVIVED ANYWAY · DAY N".
- Rules learned: no text over mouths/faces (shift bg up with translateY), never use frames with top label banners,
  check contact sheets carefully (xstack columns = times, not days).
- Local: LittleEpicShorts/build/share/thumbs/dayN-thumb.jpg (gitignored). Recipe html: build/three/brand/thumbN.html.
- Drive (main folder, shared anyone-with-link, reader):
  1 1Ifkx_EZ2LoZSrpDnlZ7YFcggxnAdaXXJ | 2 1fvpm_yfZNdoknPIoOnqPF4r_7lZZjXmq | 3 1nYgPI0mOcs7yiH9WV9w_PhNpgkNrW5Tt
  4 1kHS6eRPLvy0y_h2Fa5w04-3ao1GQVZeC | 5 1F2DTcZi4J0p1_zqUaPFksEiOF6zC28Os | 6 15Q73fCN2A0enVxIF7hQnUQES5mVLq6vR
  7 1yI0aXIIzTY6f8IJVG3SlsKpKmY-rDUV0
- Per platform:
  - Buffer's Zapier action has NO thumbnail/cover field.
  - YouTube: Zapier YouTubeV4CLIAPI `youtube_update_video_thumbnail` (video_id + jpg <=2MB) after the Short is live.
    Needs phone-verified channel (youtube.com/verify). Shorts feed mostly shows a frame, the custom thumb shows on
    channel page/search/suggested. NOT applied yet - waiting for owner's OK.
  - Instagram: owner can change the Reel cover in the app after posting (Edit > Edit cover), uploading the jpg.
  - TikTok: cover can't be changed after posting; only choosable in the TikTok app before posting.
- OWNER APPROVED (16 Dec, "Set YouTube thumbnails"): set each Week 1 YouTube thumbnail automatically once the Short is live.
  Wired into: Day 1 check task (19:20 UTC tonight) + daily analytics task step 0 (20:43 Brussels). Each set once.
  Status per day (update when done): D1 + D2 set BY THE OWNER by hand (17 Dec) | D3 - | D4 - | D5 - | D6 - | D7 -
  Owner verifies the channel at youtube.com/verify on 18 Dec (reminder set 10:00 Brussels). Until then the owner sets thumbnails by hand.
  Blocker to watch: channel must be phone-verified (youtube.com/verify).

## GROWTH + MONEY PLAN (16 Dec, owner asked)
- After each post: pinned question comment, reply to early comments, IG Story share, auto-share Reels to Facebook,
  YouTube playlist + "Related video" link pointing to a long video later.
- Money: Shorts RPM is low; long-form compilations, sponsors (~10k+), affiliate books, and a Gumroad guide.
- Watch YouTube "inauthentic/mass-produced" policy: keep each video clearly different.
- Owner: "Do both but dont make them now make them like 3 days later remember me for this and maybe i could add
  a gumroad link with a guide or prompt how i make those videos".
  Reminder task trig_01PVu24VUfCTqLYD68JbDFrn fires Sat 19 Dec 13:00 Brussels: pinned comments Days 1-7,
  draft 7-story long video (no upload), Gumroad guide outline (no Zelva material, no secrets; owner publishes).
- 16 Dec update: owner said "park the gumroad part for the end after a week when i get better results".
  19 Dec task now = pinned comments + long video only. Gumroad check: trig_01HsMMr28dHhbkLRkgGTsiMg, Wed 23 Dec 13:00 Brussels
  (summarize week 1 results, ask before starting).
- 16 Dec: owner chose "Wait for week 1 data" for re-hook rewrites. Days 8-14 post as already made;
  fixes go into Days 15+ after the week 1 review (trig_01HsMMr28dHhbkLRkgGTsiMg, renamed "Week 1 review: re-hooks + Gumroad", 23 Dec).
- 16 Dec, owner: "just park them so remake it later". Days 8-14 (and later) are PARKED: do NOT schedule or post the old
  versions. After the 23 Dec week 1 review: rewrite with true re-hooks, re-render, show owner, schedule only on explicit OK.
  Supersedes "Next: schedule Days 8-14 around Tue 22 Dec". Expect a posting gap after Day 7 (22 Dec) until remakes are ready.

## DAY 1 CHECK (16 Dec 19:20 UTC, scheduled task)
- YouTube: LIVE. https://youtube.com/shorts/mOYTwTCtKaM published 19:01:27 UTC, public, processed, HD, 1:34,
  28 views / 2 likes after 19 min. "#shorts" in title; vertical 1080x1920, under 3 min -> Short.
- Thumbnail: FAILED "The authenticated user doesn't have permissions to upload and set custom video thumbnails."
  = channel not eligible yet (phone verification at youtube.com/verify, may also need intermediate features).
  Owner told; daily task retries next run (once per run, no loop). Status D1 failed-not-verified.
- Instagram + TikTok: no Buffer read action in Zapier and no IG/TikTok API here, so can't confirm by API.
  Asked the owner to check the apps / Buffer "Sent" tab.
- 16 Dec, owner: Instagram softness was just Instagram still processing, "everything is right". Days 2-7 Instagram swap: NOT needed.
- Owner asks to remake Days 2-31 with re-hooks and whether cancelling Buffer posts counts. Answered: a cancelled/deleted
  scheduled post never published, so it doesn't count; it frees the queue slot. Re-adding costs 1 Zapier task each.
  Zapier has no Buffer delete action -> owner deletes old posts in the Buffer app. Advice: don't cancel now; swap each day
  only when its remake is ready + approved (no posting gap). Waiting for owner's go to start with Day 2.

## DAY 2 RE-HOOK REMAKE (16 Dec, owner: "Start with Day 2")
- Edit list episodes/luck-02-full/edl.json (LittleEpicShorts): cut "She dreams of seeing the world." (old 16.58-19.10);
  inserts (same Gemini voice Rasalgethi via voice.yml run voice-luck-02-rehook-37, +2.6 dB to match):
  A after the mix-up (old 25.30): "A tiny mix-up. And it puts her on a plane that will never land." (DC-9 on the apron)
  B after "Twenty-eight people on board." (35.90): "Only one of them will survive." (cabin, passengers, Vesna at the end)
  D after "She remembers nothing of the fall." (76.40): "And the hardest part... is still ahead." (she lies, worried)
  New length 110.4 s (was 102.4). Facts all true (plane never landed; 1 of 28 survived; paralysis + recovery ahead).
- Tool: pipeline/three/edl.py (js / voice / words) + ep2r.js wraps renderAt with n2o; sfx_real_ep2r.py maps events o2n.
  Reusable for Days 3+: write edl.json, voice the new lines with voice.yml, add insert shots at vs 300+.
- Swap plan: render -> checks -> Drive -> owner approves -> owner deletes the 3 old Day 2 posts in Buffer -> I add the new ones.

## 16 Dec 19:44 UTC daily analytics run (first run)
- Thumbnail retry Day 1: same error (no permission for custom thumbnails = channel not verified). Retry next run.
- Nothing 24 h old yet. Day 1 YouTube at 19:52 UTC: 55 views, 3 likes, 0 comments (51 min after posting).
## Pinned comments (owner, 16 Dec: "can you also post the pin comments for day 1 on 3 platforms?")
- YouTube Day 1: POSTED from the channel via the YouTube API (commentThreads.insert): comment Ugzym1Xpk4FZ86Ja6VV4AaABAg
  "He forgot a tiny name stamp... and it put him under TWO atomic bombs 🤯 Luckiest man alive, or the unluckiest? 👇"
  The API has no pin call: owner pins it in the YouTube app (comment ... > Pin).
- Instagram + TikTok: no API connection here, owner posts + pins the same text in the apps.
- The 19 Dec task's pinned comments: Day 1 YouTube already done.
- 16 Dec, owner: "can you add the content-skills repo to check the rentention and upgrade afterwards on the videos based on
  it but dont use it now just remember this to me after a week". Parked in the 23 Dec review task (trig_01HsMMr28dHhbkLRkgGTsiMg).
  Candidates: vyralcontent/content-skills (short-form hooks/scripts), Ootto-AI/claude-content-skills, artemnovitckii/content-skills.
  Confirm which with the owner, then add read-only.

## LONG-FORM 16:9 (PARKED, owner 16 Dec: "For tommorow park also to make long form stories ... dont start making it yet")
- Plan: 2-3 long videos a week, 16:9, true survival stories, same ink style. Reusable rules: PLAYBOOK-story-videos.md.
- Length: 8-14 min (8:00+ unlocks mid-roll ads; long-form RPM far above Shorts; long watch hours count for YPP).
- ONE idea (not started): Joe Simpson, Siula Grande, Peru 1985 ("Touching the Void"). Not in topics.md yet.
  Natural true re-hooks: summit reached -> leg breaks -> lowering in the storm -> partner Simon cuts the rope ->
  falls into a crevasse -> crawls out the wrong way, down into the dark -> 3-4 days crawling over the glacier with no food ->
  reaches camp the night Simon and Richard plan to leave. Target ~10-12 min. Facts need 2+ sources first (book + interviews).
  Careful: the 2003 film/book are copyrighted - tell it in our own words and pictures, no clips or film look.
- Reminder set for 17 Dec to bring this up again. Nothing built yet.
- 16 Dec 20:30 UTC: Day 2 re-hook DONE + checked: 110.391 s, 1080x1920, 16.1 Mbps video, -14.1 LUFS, cut at 16.58 clean,
  inserts A (plane + "A tiny mix-up"), B (cabin + "Only one of them will survive"), D (hospital worried face + "the hardest part")
  all in sync. Drive main folder: "2 - She Fell 10 km Without a Parachute (re-hook).mp4" id 1BHLCtp_f5liEVDfhfR697OXZcDqn5QDD
  (shared by link, size matches). Staging copy trashed. WAITING for owner approval of the Buffer swap (owner deletes the 3 old
  Day 2 Buffer posts, then I queue the new file for 17 Dec 19:00 UTC with the same captions).
- 16 Dec ~20:40 UTC: owner said "Swap Day 2". Buffer add x3 with the 225 MB file (Drive 1BHLCtp_...): Zapier gave
  "Process exited" (YouTube, Instagram) and a 60 s timeout (TikTok). Outcome UNKNOWN (no Buffer read action).
  Asked the owner to look in Buffer. Backup: smaller posting copy (CRF 18, max 7 Mbps) build/share/luck-02-day2-rehook-post.mp4.
  Lesson: keep Buffer/Zapier posting files under ~100 MB (80 MB worked); Buffer limit for IG Reels is 300 MB.
- 16 Dec 21:01 UTC: posting copy ready in Drive main folder: "2 - She Fell 10 km Without a Parachute (re-hook, post).mp4"
  id 1i6nRFe_Oie-QJ5F6MA_mYiEWWdXNE2te (99.9 MB, 7.2 Mbps, shared by link). Use THIS id for the Buffer retry, only for the
  channels the owner says have no new Day 2 post. Staging copy trashed.
- 16 Dec ~21:07 UTC: owner "No new Day 2 posts" -> NEW Day 2 queued with the 100 MB file (1i6nRFe_...) for 17 Dec 19:00 UTC:
  YouTube 6b23006a74a7724bb3050bbc (Short), Instagram 6b23007d9324dabc7f0918fc (Reel), TikTok 6b23008da49d73d4cd08ef3d.
  Each channel reports buffer_count 7 (Days 2-7 = 6 + new) -> the OLD Day 2 posts (6b22b907..., 6b22b912..., 6b22b91c...)
  are probably still queued. Owner must delete them before 17 Dec 20:00 Brussels, or Day 2 posts twice.

## DAILY IMPROVE LOOP (owner 16 Dec: "do the same for all the next videos after day 2 is posted and take already a look at
## day 1 about the analytics ... always try to improve it day by day videos and save everything to mybrain too")
- Every video from Day 3 on gets the re-hook remake (edl.py: cut flat setup lines, 2-3 TRUE re-hook lines with own shots),
  plus the newest lessons from the analytics (performance.md / feedback.md).
- Days 3-7 are already in Buffer: remake -> checks -> Drive -> ask owner to delete the OLD post -> after the OK, queue the new
  file at 19:00 UTC on its day (same captions from the Drive post.txt). Days 8+ (not in Buffer yet): remake and queue directly
  (owner approved "do the same for all the next videos"); keep <= 10 queued per channel (Buffer free).
- Posting file: CRF 18, max 7 Mbps (~100 MB for 110 s). 225 MB timed out in Zapier.
- Daily task (20:43 Brussels) runs analytics -> lessons -> next remake.
- Day 3 remake started 16 Dec 21:30 UTC: cut "Born in Argentina, to Irish parents." Inserts (voice run voice-luck-03-rehook-38,
  -1.1 dB): A after "Violet isn't hurt": "But that was the lucky ship." (Olympic sails on; true, served until 1935);
  B after the baby is taken: "But the sea isn't done with her." (Violet alone at the rail at dawn);
  D after "sinks in under an hour": "And this time... even the lifeboat isn't safe." (stern + propellers, lifeboats drift in;
  true: Britannic lifeboats were drawn into the propellers). 84.6 s -> 89.94 s. Files: episodes/luck-03-full/edl.json,
  src/ep3r.js, sfx_real_ep3r.py, build/three/ep3r/.
- 16 Dec 21:35 UTC: daily task trig_01DAKCNa7MD8BfxuNWAu6srm rewritten (owner granted) to 'Survived Anyway daily analytics + improve': thumbnails, analytics incl. retention API, one lesson/day, one re-hook remake per run, Buffer rules (3-7 ask owner to delete old first; 8+ queue directly).
- 16 Dec 22:05 UTC: Day 3 re-hook DONE + checked: 89.93 s, -14.2 LUFS, posting copy 81.6 MB (7.3 Mbps). Drive main folder:
  "3 - She Survived the Titanic AND Its Sister Ships (re-hook).mp4" id 1nSk91ch9nlJTRDjEbs_E5nVdlcveeWMM (shared by link).
  Master (16 Mbps) local only: build/share/luck-03-day3-rehook.mp4. Old Day 3 Drive mp4 1nW-oNd5SeGHRm0gaOe3eevfbucSksI0C.
  WAITING: owner deletes the OLD Day 3 posts in Buffer (18 Dec 20:00 Brussels, 3 channels), then I queue the new file with the
  same texts (scratchpad day3_buffer.json; YT text starts "She was on the Titanic. And that wasn't even her only shipwreck.",
  IG/TT "Titanic, Olympic AND Britannic... she survived all three").
- 16 Dec 22:12 UTC: owner "Old Day 3 deleted" -> NEW Day 3 queued for 18 Dec 19:00 UTC (Drive 1nSk91ch9nlJTRDjEbs_E5nVdlcveeWMM):
  YouTube 6b230c91b91c34589b03449d (Short), Instagram 6b230caedd2b8e3ed703d735 (Reel), TikTok 6b230cba5c6d92854f0b4a15.
  BUT every channel reports buffer_count 8 (was 7 after the Day 2 add) -> the counter suggests old Day 2 / old Day 3 may still
  be queued (or Buffer's counter lags). Asked the owner to check each channel for exactly one Day 2 (1:50) and one Day 3 (1:30).
- 17 Dec (owner): "So we do it day per day instead of bulk upload and always improve the video per day and make better then
  upload so now we wait for day 2 tommorow and see what it gives" -> CONFIRMED way of working: one video per day, each one
  remade with the newest lesson before it is queued; no bulk uploads. Next: Day 2 posts 17 Dec 20:00 Brussels; the daily task
  (20:43) reads Day 1 data (24 h), writes lesson 2, starts the Day 4 remake. Owner sends the TikTok screenshot for Day 2 on 18 Dec.
- 17 Dec (owner): "Wait for the next videos after 8pm today when its posted to analyze again the videos and see whats wrong
  or where they stop scroll again" -> 20:43 daily run (Day 1 at 24 h + retention) and an extra one-shot check at 23:07
  Brussels (Day 2 at 3 h: YouTube stats, retention if available, ask owner for TikTok/IG screenshots, compare Day 1 vs Day 2).

## DAY 2 v2 (17 Dec, owner: remake with the 4 steps + better lighting/colours/light spots, post today 20:00)
- Scorecard fixes: cut "January 1972. Vesna Vulovic, 22. A flight attendant from Belgrade. She dreams of seeing the world."
  (name card moved onto the mix-up line; "26 JAN 1972" card keeps the year), cut "Copenhagen / thrilled / never seen Denmark".
- New head-fake insert C after "Pinned inside by a food cart.": "It sounds like a trap. But investigators think that cart is
  what saved her." (Guinness news 2022 + Wikipedia: investigators credited the trolley). Voice run voice-luck-02-rehook2.
  Shot: top view, she is wedged by the cart (front/side views were blocked by the cart; camera max 1.45 m above face = no ceiling).
- edl2.json (episodes/luck-02-full), ep2r2.js, sfx_real_ep2r2.py, build/three/ep2r2. New length 103.7 s (was 110.4).
- LOOK v2 knobs (toon.js uRimAmt/uGloss, post.js uExpo/uSat/uVig; defaults = old look): Day 2 uses expo 1.07, sat 1.15,
  vignette 0.84, rim 0.34, gloss 0.16, shadows lifted 14% to warm white, key x1.04. Apply to every remake from now on.
- "Higher quality objects" (more detailed models) = bigger job, planned from Day 4 on, not done for Day 2.
- Timing truth: a re-hook remake takes ~1-1.5 h (render ~25-30 min), not 3 h. Don't overestimate again.
- 17 Dec 18:06 UTC: Day 2 v2 DONE. build/share/luck-02-day2-v2.mp4 (master 211 MB) + -post.mp4 (93.8 MB, 7.2 Mbps, 103.7 s, -14.1 LUFS).
  Drive (main folder): 1Elpv3GNCe_DhDo_IZewNmUI0JHJYrhim "2 - She Fell 10 km Without a Parachute (v2).mp4" (staging trashed).
  Buffer queued 17 Dec 19:00 UTC: YouTube 6b24248d82997ce3250be67b, Instagram 6b24249a6e6a83cc8007f492, TikTok 6b2424a61bf16ff0290446d4.
  buffer_count 1 on each channel: owner DELETED EVERY scheduled post (Days 2-7 old versions) to avoid confusion.
  => NEW RULE (owner 17 Dec: "upload day 2 for today and remake all the videos from day 3 to 31"): remake each day
  (4-step scorecard + look v2), check, Drive, then queue directly at 19:00 UTC on its day. No old posts left to delete.
  Day 3 posts 18 Dec: if the v2 remake isn't ready, the Day 3 re-hook v1 on Drive (1nSk91ch9nlJTRDjEbs_E5nVdlcveeWMM) is the backup.
- Disk: ran out of space at the posting-copy encode; deleted build/three/ep2rx + ep3rx (old frames, videos on Drive).
  Delete each day's frame folder once its video is on Drive.

## Remake progress (17 Dec, evening)
- Day 3 v2: rendering (ep3r2), queue 18 Dec 19:00 UTC once checked.
- Day 4 remake (ep4r): code + voice + sound + stills done, renders after Day 3. Queue 19 Dec.
- Day 5 remake (ep5r): cut "Harrison Okene. A cook on a tugboat, off the coast of Nigeria." (name card moved onto the bathroom shot, place kept in its subtitle); inserts B "And nobody up there knows he's alive." (empty night sea) and D "But just bringing him up could kill him." (from the wreck up the line to the light). New duration 96.49 s. Stills checked. Queue 20 Dec.
- Tooling: pipeline/three/split_inserts.py now cuts a re-hook voice run into insert clips (was done by hand). gemini_tts.py now retries when Gemini answers with no audio (happened twice on Day 5; a simpler voice style + retry fixed it).
- DAY 3 v2 DONE (17 Dec 19:04 UTC): 2542 frames, QA sheet clean, 84.7 s. Drive main 1bZsBo0X6L5605yoZMTsDYyB3uFFNpV5q
  (anyone with link; staging 1OFk4lBx0274XCODA8bcL9oAQsXVy6PNp trashed). Queued 18 Dec 19:00 UTC: YouTube 6b24323515a7a15c5c0e922a,
  Instagram 6b24323f6318798eea0e7ba9, TikTok 6b24324be7f42b9e3700f339. Frames deleted.
- At 19:04 UTC the YouTube queue still held 2 posts (Day 2 + Day 3) while Instagram/TikTok held 1: Day 2 YouTube was
  probably still publishing. Check at the 20:43 analytics run that Day 2 is live on YouTube.
- Owner 17 Dec: stop after Day 10. Days 4-10 remakes are built; each renders in turn and is queued for its own day (19-25 Dec).

- 17 Dec 19:10 UTC: Day 2 live on Instagram + TikTok (owner saw it). NOT on YouTube: forMine search (incl. private/processing) shows only Day 1. Buffer YouTube post for Day 2 seems stuck/failed. Owner to check Buffer YouTube channel for the error; re-queue only after owner OK (avoid duplicate).
- 19:11 UTC: owner OK -> Day 2 re-queued on YouTube only for 19:15 UTC (Buffer 6b2433f718ee77a8de019a83). Old stuck YouTube post still in queue (count 3): owner must delete it to avoid a duplicate.
- 19:15:50 UTC: Day 2 LIVE on YouTube: https://youtube.com/shorts/h3127B4Ri-M (public, processed, HD, 1:44). Lesson: check YouTube ~10 min after each 19:00 post; if missing, re-queue YouTube only (Drive link + same texts) after owner OK, and have owner delete the stuck post in Buffer.
- 17 Dec ~19:25 UTC: OWNER: "stop after day 3". Day 3 stays queued (18 Dec). Day 4: render done, local encode allowed to finish (kept in build/share), NOT uploaded/queued. Days 5-10 NOT rendered. Wait for owner before continuing.

## NEW RULE 17 Dec ~19:30 UTC (owner): "stop after day 3" + "After the analysis from day 1 to day 3 start improving always
## day by day thats better and save the mistakes and what you can improve into mybrain"
- PAUSE: nothing new is queued after Day 3 (18 Dec) until the Day 1-3 analysis is done.
- ANALYSIS GATE (earliest 18 Dec ~22:15 UTC = Day 3 + 3 h): YouTube stats + Analytics retention for Day 1 (48 h+), Day 2
  (24 h+), Day 3 (3 h); owner screenshots for TikTok/Instagram (avg watch time, watched full %, retention graph).
  Map every drop to the second + script line. Write: performance.md (numbers), feedback.md (lessons), mistakes.md (what
  went wrong), and a "DAY N PLAN" list of concrete changes for the next video.
- THEN ONE DAY AT A TIME: Day 4 (render done, master build/share/luck-04-day4-v2.mp4, NOT uploaded) gets the Day 1-3
  lessons applied (re-render if the picture/script changes, else remix/recut), checks, Drive, queue for its new day.
  Day N+1 is only built after Day N's 3 h data is read and its lesson is written down. Never batch-queue again.
- Schedule shift: Day 4 now posts no earlier than 19 Dec 19:00 UTC (if the analysis + fixes are done in time), else 20 Dec.
- Every post: verify YouTube ~10 min after 19:00 UTC (forMine search). If missing: tell owner, re-queue YouTube only after OK.
- Scheduled: daily task trig_01DAKCNa7MD8BfxuNWAu6srm rewritten for the new rule (YouTube live check, lesson/day, one day ahead max); one-shot trig_014xaMSykGeucGZGrC24sQpU at 18 Dec 22:15 UTC = Days 1-3 analysis + Day 4 improve.
- 17 Dec ~19:40 UTC: owner cancelled the Day 3 posts in Buffer ("i canceled drafts on day 3 so remake day 3 again") and wants
  every video shown to them before queueing. Day 3 v3 = ep3r3.js (copy of ep3r2 + grip/motion fixes, same voice/words/sfx
  from build/three/ep3r2). Render build/three/ep3r3x started 19:55 UTC. After it: encode with ep3r2 audio -> check_motion,
  check_text_fit, QA sheet -> send to owner -> on OK: Drive + queue 18 Dec 19:00 UTC (texts build/three/ep3r2/buffer_texts.json).
- Day 2 (live) has 12 captions running out of frame (owner: keep it as it is now).
- 18 Dec 15:15 UTC: owner "Queue day 3 v5 for 19:00" -> Day 3 v5 (boat fixes, jump fix, music -26 LUFS) in Drive main folder:
  "3 - She Survived the Titanic AND Its Sister Ships (v5).mp4" id 1XLdezkcJ7jEg8HXu_xZ4c1mx005b3V0X (75.6 MB, size matches,
  shared by link); staging copy 1HJUeLBz... trashed. Buffer 18 Dec 19:00 UTC: YouTube 6b254df938fbc0edd605fa06,
  Instagram 6b254e076a95a719400efa16, TikTok 6b254e1292dd488de80b4f73. buffer_count 1 on each channel (no old copies left).
- 18 Dec: owner asked for the long-form 16:9 ideas. Shortlist given: Joe Simpson (Siula Grande), Shackleton/Endurance,
  Juliane Koepcke, Thai cave rescue, Alvarenga 438 days, Apollo 13, plus a "5 survivors" compilation built from our shorts.
  Our scenes are code, so 16:9 = new camera framing + re-render, not new art. Waiting for the owner to pick one.
- 18 Dec: owner asked "use topics I didn't use in shorts? or what's the best plan". Recommended: YES, mostly NEW topics (long
  stories with many true turns; each long video then gives 2-3 new shorts that link to it). Exception: a short that clearly
  beats the channel average can later get a "full story" long version. Start with 1 long video a week (not 2-3) until the
  numbers show what works; 10-12 min, chapters that each end on a true re-hook, custom thumbnail (needs the channel verified).
  Unused candidates (facts still need 2+ sources each): Joe Simpson (Siula Grande 1985), Douglas Mawson (Antarctica 1912-13),
  Louis Zamperini (47 days on a raft, then POW camp), Ada Blackjack (Wrangel Island 1921-23), Yossi Ghinsberg (Bolivian jungle
  1981), Mauro Prosperi (lost in the Sahara 1994), Lincoln Hall (Everest 2006). Waiting for the owner's pick.
- 18 Dec 17:03 UTC: owner "push day 3 to buffer" (v6 = voice 4 Fenrir, emotional) -> Drive main folder
  "3 - She Survived the Titanic AND Its Sister Ships (v6).mp4" id 1dBJXajBysazpzWHhwGwidVhGkbEXwKXf (74.6 MB, shared by link,
  staging 15VCDl6u... trashed). Buffer 18 Dec 19:00 UTC: YouTube 6b25677bb4c14fc2520f30f8, Instagram 6b256787e39d08e4d800b175,
  TikTok 6b2567913cdcb2c765041ef8; buffer_count 1 each (owner had removed the v5 posts). 82.25 s, -14.1 LUFS, 0 still shots, text OK.
- 18 Dec 19:56 UTC: Day 3 v6 missing on YouTube at 19:44. Owner: "REqueue for all platforms". Re-queued Drive v6
  (1dBJXajBysazpzWHhwGwidVhGkbEXwKXf) for 20:07 UTC, same texts: YouTube 6b258fc72c3e427728014645, Instagram
  6b258fd29acbd4cc3b01d592, TikTok 6b258fde86dfc9780c065798. buffer_count 1 each (the 19:00 posts were no longer queued).
- 18 Dec 20:07:37 UTC: Day 3 v6 LIVE on YouTube: https://youtube.com/shorts/DG5k1r5Rjxs (public, processed, 1:23). IG/TikTok: owner to confirm.
- 18 Dec ~20:15 UTC: owner confirmed Day 3 is on Instagram and TikTok, once each (no duplicates). Day 3 done on all 3 platforms.

## DAY 4 PLAN (18 Dec 22:20 UTC, after the Day 1-3 analysis)
1. Re-voice in ONE take with the long-form approach (episodes/luck-04-v3, Fenrir, 2.6 w/s, pause cap 0.7, voice_qa),
   re-hook lines inside the script instead of spliced inserts (v2 had 3 inserts from another run: tone jumps).
2. Keep the v2 picture (ep4r) and warp its timeline onto the new voice (ep4r2.js + word-anchored map), same for sound.
3. Keep: hook -> stake line -> action by 12 s; name only on the lower-third card (lesson 6). Question + loop at the end.
4. Checks: check_text_fit, check_motion, start/mid/end pose sheet, IK hands. Send to owner; queue only after OK,
   19 Dec 19:00 UTC at the earliest. Day 5 waits for Day 4's first 3 h of data.
- 18 Dec 22:19 UTC: Day 4 v3 voice run 57 failed: Gemini free TTS DAILY quota used up (the lf01 re-voices took it).
  Resets 08:00 UTC. Follow-up trig_016vkC7dDvQr65oyByiZKWiS at 19 Dec 08:05 UTC: voice -> warp map -> render -> send
  to owner. Code ready: ep4r2.js + ep4r2_map.js (identity for now, test frames OK) + warp_map.py + sfx_real_ep4r2.py.
  Deleted the stale 08:10 lf01 voice reminder (trig_01ARAnyojkxTz1H1L2JQeZRt): the lf01 voice is already final.
- Still asking the owner: IG/TikTok insight screenshots for Days 1-3; lf01 full render go-ahead; Shorts pace 2.6 vs 2.3.

## 19 Dec 08:35 UTC: DAY 4 REPLACED (owner: Roy is boring, make a brand-new topic)
- Roy Sullivan Day 4 (v2/v3) dropped; v3 voice/map stay in the repo unused. Days 5-31 keep their numbers.
- New Day 4: Anna Bågenholm (Norway 1999, under the ice 80 min, 13.7 °C, works at the hospital that saved her).
  Facts: ep04b-anna-facts.md. Script: LittleEpicShorts episodes/luck-04-anna (233 words, Fenrir, 2.6 w/s, pause_cap 0.7).
  Title idea: "Her Heart Stopped Under the Ice. She Came Back 🧊". Phase 1 (facts + script) -> STOP for owner OK, then
  voice, sets (snowy gully, frozen stream seen from under the ice, helicopter without logos, hospital), cast, shots.

## 19 Dec 12:00 UTC: 3-day reminder (pinned comments + Days 1-7 compilation)
Pinned comments (paste + pin by hand, same text on YouTube / Instagram / TikTok; facts from post.txt):
- Day 1 (already has our comment): He forgot a tiny name stamp... and it put him under TWO atomic bombs 🤯 Luckiest man alive, or the unluckiest? 👇
- Day 2: She was only on that flight because the airline mixed her up with another Vesna 😳 Fate or pure chance?
- Day 3: One woman, three sister ships, three disasters 🚢 Luckiest or unluckiest person at sea?
- Day 4: Roy dropped (owner: boring); new Day 4 (Anna) comment when it's approved
- Day 5: 60 hours in the dark, in a 4-foot air pocket at the bottom of the sea 🌊 How long would you last?
- Day 6: No parachute, 18,000 feet, and pine trees and deep snow broke his fall 🔥 Would you have jumped?
- Day 7: She was asleep on her couch when a rock from space came through the roof ☄️ What are the odds?
Compilation "7 People Who Should Not Have Survived": NOT started. Changed since 16 Dec: Day 4 replaced, Days 4-7 not live
yet (a compilation would spoil them), and the weekly long-form slot went to Joe Simpson (lf01 done). Recommended to the
owner: wait until Days 1-7 are live (~22-23 Dec), then build it in 16:9 from the renders. Waiting for the owner.
- 19 Dec 14:20 UTC: owner "Make day 4 only" -> Anna Day 4 approved. Voice voice-luck-04-anna-59 (233/233 words, 96.5 s,
  longest pause 0.70 s) in build/three/ep4a/. Builder agent started (ep4a.js on luck_base, reused sets, sound, checks,
  final build/share/luck-04-day4-anna.mp4). Compilation of Days 1-7 PARKED (owner questioned its value; my view: low
  value now, maybe later as a "best of" once Days 1-7 are live).
- 19 Dec ~14:45 UTC: owner "cancel day 4" -> Day 4 (Anna) CANCELLED. Builder agent stopped, render killed, nothing
  queued or uploaded. Unfinished ep4a.js / sets_ep4a.js moved out of the code repo (not committed); voice and test
  sheets stay in build/three/ep4a/ in case the story comes back. Days 5-31 unchanged. Next: owner decides what fills
  the Day 4 slot. Work focus now: fix tools first (geometry checker, foot locking, Qwen3-TTS voice test).
- 19 Dec ~18:05 UTC: owner "Day 4 is good" -> "Queue Day 4 tonight" (19:00 UTC, all 3). Drive main folder:
  "4 - She Was Trapped Under Ice for 80 Minutes and Survived.mp4" id 1qI6BT4N_Thp8OPwG8t2VIF5mRkmBPw-0 (180 MB, shared).
  Buffer add x3 at 18:27 with that file: all 3 "Process exited" -> outcome UNKNOWN (no Buffer read action). Mistake: over 100 MB.
  Posting copy ready 18:54: "... (post).mp4" id 1fKl7RXA1SjnRaLMVDJ5OKnu8DzDXzeAD (91.7 MB, 7 Mbps, shared by link),
  staging copies trashed. Asked the owner to look in Buffer; retry ONLY the channels with no Day 4 post, with the post id.
  Texts: YT title "She Was Trapped Under Ice for 80 Minutes and Survived 😳 #shorts", description = fact list + question +
  footer; IG/TikTok caption "Trapped under the ice for 80 minutes, her body at 13.7 °C... and she came back 😳 ..."
- 19 Dec 19:11 UTC: Day 4 NOT on YouTube (Day 1 showed at 19:01), so the YouTube Buffer post failed or was never made. IG/TikTok unknown.
  Waiting for the owner to check Buffer; retry only with the 92 MB post copy (1fKl7RXA... staging trashed; main 1fKl7RXA1Sj...).
- 19 Dec 19:25 UTC: owner "Upload and post Day 4". Scheduled 19:31 UTC with the 92 MB post copy (1fKl7RXA1SjnRaLMVDJ5OKnu8DzDXzeAD):
  YouTube 6b26da29679b841371005362, Instagram 6b26da3f585bde46530e7d92, TikTok 6b26da4c14598337940bd902.
  IG + TikTok buffer_count 1 -> the 18:27 attempts (180 MB, "Process exited") created nothing; no duplicates. Check YouTube ~19:40.
- 19 Dec 19:57 UTC: Day 4 (Anna) still NOT on YouTube at +26 min (forMine search + uploads playlist show Days 1-3 only).
  Third Buffer -> YouTube stall in a row (Day 2, Day 3, Day 4). Asked the owner: re-queue YouTube only (92 MB Drive
  1fKl7RXA1SjnRaLMVDJ5OKnu8DzDXzeAD, same texts) and delete the stuck YouTube post in Buffer (old post id 6b26da29679b841371005362).
- 19 Dec 21:01 UTC: owner "Requeue YouTube now". Still missing at 21:01, so re-queued YouTube only for 21:08 UTC
  (Buffer post 6b26f0b2022ec347b207b6a2, same 92 MB Drive file + same title/text). Owner to delete the stuck 19:31 YouTube
  post (6b26da29679b841371005362) in Buffer to avoid a duplicate. Live check scheduled ~21:13.
- 19 Dec 21:08:33 UTC: Day 4 LIVE on YouTube after the YouTube-only re-queue: https://youtube.com/shorts/uli5Lht1qg0 . Owner still has to delete the stuck 19:31 YouTube post in Buffer (duplicate risk). Pattern: Buffer -> YouTube fails on the first try 3 days running; the re-queue works.
- 21 Dec ~20:30 UTC: owner picked the ZELVA version of Day 5 (of emo / kit / zelva). Drive main folder
  "5 - Trapped at the Bottom of the Sea for 3 Days (post).mp4" id 1GfI7f8ENTdl1PAmpsAsk_0Tgxmw-iKB7 (85.65 MB, shared by link;
  staging 169Lkh2P... trashed). Buffer 22 Dec 19:00 UTC: YouTube 6b2989e937af2ee42f097d34, Instagram 6b2989f642c678e3890066f9.
  TikTok add TIMED OUT (60 s) -> unknown; not retried (duplicate risk); owner to check Buffer TikTok. Texts: episodes/luck-05-full/post.txt.
- 21 Dec 20:23 UTC: owner "upload already the first video today and it count again as day 1" -> confirmed: post the Zelva
  Okene video NOW, counted as DAY 1 OF A NEW COUNT (Zelva look). Buffer 21 Dec 20:35 UTC: YouTube 6b298ad41eefaf90420d9e0f,
  Instagram 6b298ae11d2449b04f09e099, TikTok 6b298aed952d1c46e703372e (same Drive file 1GfI7f8E..., same texts).
  Owner must DELETE the 22 Dec 19:00 posts (YT 6b2989e9..., IG 6b2989f6..., and the TikTok one: the timed-out call
  probably did go through, Zapier showed an earlier run run_e803158e) to avoid duplicates. Check YouTube ~20:46 UTC.
  New numbering: Okene = Day 1 (new count). Next video = Day 2 (new count).
- 21 Dec ~20:27 UTC: owner deleted the 22 Dec 19:00 duplicate posts in Buffer (YT, IG, TikTok). Only the 20:35 UTC Day 1 posts remain.
