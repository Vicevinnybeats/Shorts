# lf08-dog "There's a Dog in Your Kitchen. You Don't Have a Dog." (invented, funny, warm; owner 29 Dec: "Make also a new long form video for today with the new type of story")
NEW TYPE = the dead-serious guide to a silly everyday problem: calm voice, "most people do X. That's a mistake.", numbered steps, each more absurd; pictures play it 100 % straight. Never copy other channels.
Film 1920x1080, 24 fps, about 7-8 min. Script + pauses: /home/user/x4test/dogfilm/marks.txt ("# n NAME" = chapter, "[0.8]" = seconds of silence, "BELL:" = other voice, label not spoken). Text is final; change a word only if the voice cannot say it.
Look = OWNER'S OLD STYLE (kit toon look, big heads, thick outlines, warm rooms), same family as lf07-afraid and vote-05-sitter. NOT Blender.
Read first: /home/user/shorts/brain/acting-rules.md, long-film-lessons-2026-12-25.md, mistakes.md, motion-design.md; kit README of /home/user/wt-afraid/pipeline/kit/lf07_afraid (voice.sh, story.js/chNN.js, state.js, render_q.sh, sfx, finish, thumbs = the pipeline to copy) and /home/user/wt-sitter/pipeline/kit/acting (act.js, actcheck.mjs = the acting helper, use it: movement must be better than lf07).
Worktree: new /home/user/wt-dog, branch lf08-dog, from branch lf07-afraid. Keep it LOCAL, push nothing, upload nothing.

## Truth behind the story
Mister Bell must move to a fifth-floor flat without dogs. Each morning he himself opens the gate and buttons Gerald up. He tests the street in his red book. Everybody wants to KEEP Gerald; you always bring him back, and that means somebody rings his bell every day. You take the fence away: one garden, he can stay.
Clues, never pointed at: red book in every Bell scene; first moving box visible in the hall already at the 2nd handover, more each time; slipper prints next to paw prints in the morning; Gerald's coat always buttoned properly (a dog cannot do that); the fence visible outside your kitchen window in every kitchen shot, and gone in ch. 8; Bell never smiles until the last toast shot.

## Cast (ALL NEW, compare with every earlier cast; adults)
YOU: man, about 28, long and thin, brown skin, big soft black curls, moss-green dressing gown over mustard striped pyjamas, odd socks. In ch. 3 a much too big hat.
GERALD: enormous shaggy cream dog, grey ears, long fringe over ONE eye, red tag, face never changes (that is the joke), sits like a person when he wants to. Weighs like a washing machine. NOT the brown sausage dog from vote-06-steps. He must be the best drawn thing in the film: fur outline, heavy walk, head tilt, slow blink, tail thump. Wears tiny yellow raincoat later; snow coat in ch. 5.
MISTER BELL: 81, small, bald, enormous white eyebrows that move on their own, wine-red cardigan, tartan slippers.
STREET: twins (two identical young men in tracksuits, no. 2), lady at no. 4 (70s, pearls, huge knitted scarf), dancer at no. 9 (big man, leg warmers), kind woman with a furious cat at no. 6; bus driver. Mixed skin tones.
Voices: free Kokoro only. Narrator am_michael about 1.08-1.12, dry and calm. BELL: clearly old, dry, slow (try bm_george / bm_lewis or lower pitch).

## Always on screen
Small sign top left like a workplace safety board: "GIVEN BACK: 0" -> 1, 2, 3, 4, 5, 11, 19, 31, ch. 8: "0 DAYS WITHOUT TOAST". Step number stamps on at each "Step n".
Burned-in captions like lf07 (small, readable). Vote grid 1/2/3 in ch. 7 held through the pause.

## Best pictures, spend the time here
1. FIRST FRAME: Gerald sitting on YOUR chair at the breakfast table, napkin, looking straight at us; you in the door with toast halfway to your mouth. Movement from frame 1.
2. The long look into his eyes: huge close-up, slow push, tiny pink heart in the reflection, cut to you rocking him like a baby.
3. Handover montage 1-5: same door, same framing, only rain/night/clothes/boxes change; the 5th: you carry him, legs everywhere.
4. Café: the newspaper sinks: Gerald, with a cup. Bus: Gerald in a seat, ticket in mouth.
5. "What you can see from the end of the street, he could see from another continent": one clear funny picture (Gerald on one side of a globe looking at your sandwich on the other).
6. Street reveal: windows with bowl, pillow, toothbrush, then his day route as a little map.
7. Snow night: warm lamp, Bell in slippers buttoning the coat. Quiet, beautiful, no jokes.
8. Packed room, one chair, the red book; list lines written in pictures. "This one."
9. The saw, the whole street in pyjamas. Fence falls.
10. LAST PICTURE = FIRST PICTURE with Mister Bell in the chair, napkin, same look; Gerald and you at the table; Bell's first smile on the last word.
Tone: funny until ch. 5, then true. Nothing cruel, no animal in danger, nobody dies. Chocolate line: only the crossed-out bowl, Gerald never eats it.
Facts (say only what the script says): owner-dog long gaze raises oxytocin (Nagasawa 2015, Science); nose compared with an eye (James Walker, via PBS NOVA; estimate); hunting dogs' short north-south "compass run" (Benediktova 2020, eLife); chocolate is toxic to dogs.

## Motion / picture rules
New shot every 2-4 s (ch. 5-6 calmer). Main person never holds one pose + face over 0.6 s, except Gerald, whose stillness is the joke (tail, ear or eye always moves). Main person or Gerald always in shot and centred. Captions never on faces or signs. No logos, brands, flags. No light flicker.

## Sound
Own free effects as in lf07; light dry comedy music low under the voice (plucked strings/clarinet feel), soft piano from the gate on. -14 LUFS, peak < -1.5 dB, AAC 256k, -aac_pns 0 -aac_tns 0.

## Order and times (owner wants it TODAY; target: finished film by 17:00 UTC)
1. Voice first (mp3 to /home/user/LittleEpicShorts/build/share/lf08-dog-voice.mp3, check every line with /home/user/ext/asr/tr.py as in the lf07 way), then tell me in one line and go on without waiting.
2. Cast sheet + first frame + 12 key stills on one sheet (build/share/lf08-dog-stills.jpg): one line to me, go on without waiting.
3. Chapters, draft sheet, fix, freeze, render. Other films are not rendering: use all slots.
DISK: only about 3.0 GB free. Do NOT keep all frames: as soon as a chapter is complete and checked, encode it to a high quality intermediate (x264 crf 14, same settings for all), verify the frame count, delete that chapter's frames. Lower the 2.6 GB guard in your copy of render_q.sh to 1.0 GB. Never delete anything of other videos or worktrees.
4. Final: /home/user/LittleEpicShorts/build/share/lf08-dog-v1.mp4 (master for upload) + -v1-review.mp4 (< 95 MB) + .srt + -sheet.jpg + chapters + 3 thumbnails 1280x720 < 2 MB (A: Gerald at the table, "NOT MY DOG"; B: you carrying him in the rain, "31 TIMES"; C: old man in the chair is a SPOILER, never use; instead newspaper café picture, no words). post.txt: title, description (invented story, real facts named with sources, "write your number"), chapters without spoilers.
Do not run /mybrain updates on the big repo; ask it only if you are lost.
