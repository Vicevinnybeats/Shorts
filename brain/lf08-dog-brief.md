# lf08-dog "There's a Dog in Your Kitchen. You Don't Have a Dog." (invented, funny, warm; owner 29 Dec: "Make also a new long form video for today with the new type of story")
NEW TYPE = the dead-serious guide to a silly everyday problem: calm voice, "most people do X. That's a mistake.", numbered steps, each more absurd; pictures play it 100 % straight. Never copy other channels.
Film 1920x1080, 24 fps, about 6.5-7 min. Script + pauses: /home/user/x4test/dogfilm/marks.txt ("# n NAME" = chapter, "[0.8]" = seconds of silence, "BELL:" = other voice, label not spoken). Text is final; change a word only if the voice cannot say it.
Look = OWNER'S OLD STYLE (kit toon look, big heads, thick outlines, warm rooms), same family as lf07-afraid and vote-05-sitter. NOT Blender.
Read first: /home/user/shorts/brain/acting-rules.md, long-film-lessons-2026-12-25.md, mistakes.md, motion-design.md; kit README of /home/user/wt-afraid/pipeline/kit/lf07_afraid (voice.sh, story.js/chNN.js, state.js, render_q.sh, sfx, finish, thumbs = the pipeline to copy) and /home/user/wt-sitter/pipeline/kit/acting (act.js, actcheck.mjs = the acting helper, use it: movement must be better than lf07).
Worktree: new /home/user/wt-dog, branch lf08-dog, from branch lf07-afraid. Keep it LOCAL, push nothing, upload nothing.

## SCRIPT v2 (29 Dec 12:10Z, replaces the first one; the owner asked if it is really in the style of his example)
His example (never copy its story): calm orders, YOU are the crazy one, every order is a bit more insane, last word "because..." runs into the first sentence. So: every picture shows YOU obeying the order with total seriousness. Nobody ever laughs or winks in the film.
Quiet secret, one line only: Gerald is never lost, Mister Bell sends him out every morning to find somebody for the second chair. In the end YOU live with Mister Bell and Gerald lives in your house. Last scene = first scene with the roles swapped.
Clues, never pointed at: two chairs, one always empty, in every look into Mister Bell's hall; Gerald rings the bell exactly once like an employee; Mister Bell ticks a small paper each time.

## Cast (ALL NEW, compare with every earlier cast; adults)
YOU: man, about 28, long and thin, brown skin, big soft black curls, moss-green dressing gown over mustard striped pyjamas, odd socks. Later: false moustache and flat cap as Klaus; a tiny yellow raincoat, much too short.
GERALD: enormous shaggy cream dog, grey ears, long fringe over ONE eye, red tag. Walks on two legs when he does business, sits like a person. His face never changes (that is the joke). NOT the brown sausage dog of vote-06-steps. He must be the best drawn thing in the film. Later: moustache; at the end YOUR dressing gown and a coffee cup, tired.
MISTER BELL: 81, small, bald, enormous white eyebrows that move on their own, wine-red cardigan, tartan slippers.
SMALL PARTS: man with carrots, lady at the till, 2 neighbours at the window (they back away slowly), bus driver. Mixed skin tones.
Voices: free Kokoro only. Narrator am_michael about 1.05-1.10, dry, calm, like a safety instruction on a plane. BELL: clearly old, dry, slow (bm_george / bm_lewis, lower).

## Always on screen
Small sign top left like a workplace safety board: "GIVEN BACK: 0" -> 1, 2, 3, 4, 5, 11, 19, 30, 31 (31 = you). Last scene: a second sign on Gerald's side: "GIVEN BACK: 0". Step number stamps on at each "Step n". Small dead-serious safety-card drawings now and then (hands on the table: tick; hands under the table: cross).
Burned-in captions like lf07.

## Best pictures, spend the time here
1. FIRST FRAME: Gerald on YOUR chair at the breakfast table with a napkin, looking straight at us; you in the door, toast halfway to your mouth. Movement from frame 1.
2. The blink duel: cross-cutting, closer and closer, a sweat drop, you blink.
3. The two businessmen walking hand in paw, same step, same serious face, early sun, long shadows.
4. Mister Bell signing; handshake with the dog; walking backwards all the way home.
5. "He brought the chair." 6. Montage 1-5, same door, same framing; the 5th: you carry him, legs everywhere.
7. Standing dinner in the dark; trumpet at six; Klaus reads the meter; turn: Gerald with a moustache. Long hold.
8. You on the kitchen floor eating from the bowl in the tiny raincoat, turning three times on the pillow, neighbours at the window, you look back chewing.
9. River both ways; café newspaper sinks; the bus.
10. You take your own hand at the door of number eleven. Then the warm room with two chairs and soup: quiet, golden, beautiful.
11. Gerald's life at number twelve: gas bill, plants, tired.
12. LAST SCENE = FIRST SCENE mirrored, same framing: you on the chair with toast and napkin, Gerald in the door in the dressing gown, a biscuit slides slowly over the table on "Because..." and the cut fits the first frame.
Tone: 100 % straight face. Nothing cruel, no animal in danger, nobody dies. A dog biscuit is the only thing given to Gerald, no chocolate.
Fact used: a dog can follow a smell trail that is hours old. No other science.

## Motion / picture rules
New shot every 2-4 s (ch. 6 calmer). Main person never holds one pose + face over 0.6 s, except Gerald, whose stillness is the joke (tail, ear or eye always moves). Main person or Gerald always in shot and centred. Captions never on faces or signs. No logos, brands, flags. No light flicker.

## Sound
Own free effects as in lf07; light dry comedy music low under the voice (plucked strings/clarinet feel), soft warm piano only in the soup scene. -14 LUFS, peak < -1.5 dB, AAC 256k, -aac_pns 0 -aac_tns 0.

## Order and times (owner wants it TODAY; target: finished film by 17:00 UTC)
1. Voice first (mp3 to /home/user/LittleEpicShorts/build/share/lf08-dog-voice.mp3, check every line with /home/user/ext/asr/tr.py as in the lf07 way), then tell me in one line and go on without waiting.
2. Cast sheet + first frame + 12 key stills on one sheet (build/share/lf08-dog-stills.jpg): one line to me, go on without waiting.
3. Chapters, draft sheet, fix, freeze, render. Other films are not rendering: use all slots.
DISK: only about 3.0 GB free. Do NOT keep all frames: as soon as a chapter is complete and checked, encode it to a high quality intermediate (x264 crf 14, same settings for all), verify the frame count, delete that chapter's frames. Lower the 2.6 GB guard in your copy of render_q.sh to 1.0 GB. Never delete anything of other videos or worktrees.
4. Final: /home/user/LittleEpicShorts/build/share/lf08-dog-v1.mp4 (master for upload) + -v1-review.mp4 (< 95 MB) + .srt + -sheet.jpg + chapters + 3 thumbnails 1280x720 < 2 MB (A: Gerald at the table, "NOT MY DOG"; B: you carrying him like a washing machine, "31 TIMES"; C: both with moustaches shaking hands, no words; never show the last scene). post.txt: title, description (invented story, "write your number"), chapters without spoilers.
Do not run /mybrain updates on the big repo; ask it only if you are lost.
