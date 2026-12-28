# vote-06-steps: "Your Watch Says 10,000 Steps. You Were Asleep." (invented story, 46-52 s) FOR TONIGHT
Owner 28 Dec 11:05 Brussels: "Replace the video of today with a new story and something you can improve from my videos". Slot: today 28 Dec 20:15Z (camp stands there now; it is only replaced after his OK). FINAL FILE NEEDED BY ABOUT 16:30Z.
Read first: acting-rules.md (all, also the two lessons of 28 Dec), and the code of vote-05-sitter (/home/user/wt-sitter, commit f2b2213). OWNER'S OWN LOOK (the "old style"): kit toon look, big heads, thick outlines, warm rooms, yellow Poppins captions, voice am_michael. Same pipeline and acting helper, NEW people, new places.

## What is improved, from his own numbers
1. Impossible number on an everyday screen, seen AND heard in the first 2 s (elevator 29.6K and call 2.3K both start like that; all others 0.3-1.3K).
2. Every line in the first 10 s brings something new (moms lost most people at "Same coat. Same smile.").
3. Suspects introduced in one quick picture, no slow parade; vote by second 14.
4. Real evidence that viewers can check (elevator comments: "he doesn't have a shadow").
5. It is not again "one person too many" (camp, sitter are that).

## Script (marks.txt; [x] = seconds of silence; small changes only if the voice needs it)
Ten thousand steps. [0.3] That's what your watch says. [0.35] But you... were asleep. [0.6]
So who wore it last night? [0.35]
One, your sister. [0.2] Two, the dog. [0.2] Three, grandpa. [0.2] Or four... you. Sleepwalking! [0.35] Pick one. [0.3] Now! [1.0]
You open the map. [0.3] One o'clock. The fridge. [0.35] Two o'clock. The park. [0.35] Three o'clock... heartbeat, one hundred and eighty! [0.6]
So tonight, you stay awake. [0.5]
Midnight. [0.35] Click. [0.35] The watch is gone. [0.55]
You follow it. Down the stairs. [0.2] Down the street. [0.2] Into the park. [0.4] And you hear... music? [0.6]
It's grandpa. [0.3] And he's dancing. [0.3] Very badly. [0.7]
Don't tell grandma, he says. [0.3] Sunday, we're married for fifty years. [0.35] And I can't dance. [0.7]
So you teach him. [0.8]
Next morning, your watch says... [0.35] twenty thousand. [0.5]
Twenty? [0.3] Grandpa only did ten. [0.6]
So... who did the other ten?     (loops into: "Ten thousand steps.")

## The truth (never said or written in title/post)
Grandma secretly practises too. Clues from frame 1, never pointed at: her shiny red dancing shoes under the coat rack / kitchen table with mud and a leaf on them; grandpa has one bit of glitter on his cheek and a leaf on his slipper; in the last picture grandma pours tea, hums, red shoes on, mud on them, and looks away when you look at her.
So "3" is right and not complete. Warm, funny, nobody in danger.

## People: this IS a family story, so they look related (own new family, different from sitter/moms families)
YOU ~14 (new clear silhouette, own colour that is nowhere in the background, watch with a big square screen), little sister ~7 (tutu over pyjamas, scared of the dark: night lamp), dog (long low one, ears, guilty eyes), grandpa ~75 (cardigan over striped pyjamas, moustache, hat), grandma ~75 (curly hair, round glasses, apron). Skin colour the same for the family.
## Places
Bedroom in the morning (warm sun), kitchen, stairs, street at night with lamps, park pavilion with coloured light bulbs, little radio, snow on the ground and breath in the cold (it is December, coats on), kitchen again.
First picture: the watch HUGE in front, 10,000 steps counting up the last hundred, YOU behind it with hair on end. Movement from frame 1.
Vote: 1 2 3 4 as the elevator grid, each cell its own little gag (sister hides the lamp, dog with a watch strap in his mouth, grandpa whistles, you asleep with stretched arms).
Map part: the screen is the star, route line draws itself to the fridge / park, heart jumps at 180.
Dance: real choreography, funny bad moves (knee, hip, hat falls), then teaching: mirror moves, both in time. This is the heart of the film: at least 5 s of really good movement with the music.
Ending: 20,000 on the screen, everybody at breakfast looks at grandpa, he shows ten fingers, nobody looks at grandma. Last frame turns into the first picture.

## Must be measured (as vote-05): actcheck, centre, captions, sync, -14 LUFS, transcript, no black or frozen frames, 6 pictures per second sheets of all shots looked at, encoder -b:a 256k -aac_pns 0 -aac_tns 0, under 95 MB. Main person always in shot and centred.
## Way of working
New worktree /home/user/wt-steps (branch vote-06-steps from vote-05-sitter's commit), only ~6 GB disk free: delete frames after use, no copies of node_modules (symlink). Another agent uses Blender on the same 4 cores; this film has priority, use renderslot. Commit locally only, push nothing, upload nothing.
Outputs: /home/user/LittleEpicShorts/build/share/vote-06-steps-v1.mp4, -v1-sheet.jpg; episodes/vote-06-steps/post.txt (title, YouTube text, one IG+TikTok line with exactly 5 hashtags, says it is a made-up story).
