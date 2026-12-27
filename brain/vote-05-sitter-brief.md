# vote-05-sitter: "You Put 3 Kids to Bed. At Midnight There Are 4." (invented story, 42-50 s)
Read first: acting-rules.md (the point of this video), vote-04-camp-brief.md, and the code of vote-04-camp (/home/user/wt-camp/pipeline/kit/vote_04_camp). Same pipeline, same look, NEW people, new place.

## Script (marks.txt; [x] = seconds of silence; small wording changes only if the voice needs it)
You put three kids to bed. [0.3] But at midnight... you count four. [0.4]
So one of them... doesn't live here. [0.35]
The boy with the teddy. [0.2] The girl with the lamp. [0.2] The little one. [0.25] Or the girl in the raincoat. [0.4]
Pick one. [0.35] Now! [1.0]
You ask the first one. [0.2] What's my name? [0.35] No idea. [0.4]
The second one? [0.3] No idea. [0.35]
The third one... [0.3] is asleep. [0.25] Standing up. [0.55]
So it has to be her! [0.45]
But she looks at you. [0.3] And she says... [0.35] You're Sam. [0.3] You're MY babysitter. [0.7]
What? [0.5]
I waited all night, she says. [0.25] So I came to look for you. [0.6]
And then the front door opens. [0.35] Mom and Dad are home. [0.3] And they look at you. [0.5]
Who... are you? [0.7]
You run outside. [0.2] You look at the number on the door. [0.3] Nine. [0.3] That's right! [0.4]
You touch it. [0.35] And it turns around. [0.5]
Six. [0.8]
So two people don't live here. [0.35] Her. [0.4] And...            (loops into: "You put three kids to bed.")

## The truth
Sam should sit at number 9. The metal 6 on this door lost its top nail and hangs upside down as a 9. Raincoat girl lives at number 9 next door. Both picks "4" and "you" are right: 4 is the obvious suspect, YOU is the twist.
Clues, never pointed at: the family photo on the wall has three kids and none is her; she drips, small wet footprints from the front door; the number hangs crooked on ONE nail; Sam's note says "No. 9".
Never write or say the answer in title/post text.

## People (all new, clearly different from vote-01..04, lf06, lf07; Sam and the parents are adults, tone funny-spooky, never cruel, nobody in danger)
YOU = Sam, young adult babysitter: hoodie, messy bun or cap, dish towel on the shoulder. 1 boy, dinosaur pyjamas, teddy. 2 girl, big round lamp in her arms, wild hair. 3 the little one, sleeping bag suit, sleeps standing up and slowly tips over. 4 girl in a yellow raincoat, hood up, stares, drips = the obvious suspect. Mom + Dad in party clothes. The family 1, 2, 3, Mom, Dad look related.
## Place
One hallway/bedroom at midnight, warm lamp light and blue window, stairs and front door; then the front step outside with the number. Bright enough for a phone.
Counter: a chalkboard on the wall: IN BED 3 / HERE 4, small version at the top in the other shots.
First picture: Sam pointing and counting, all four kids in a row, raincoat girl a bit apart, board big. Movement from frame 1.
Pick grid like the elevator: 1 2 3 4, each cell doing its own little gag.
Ending: 6 swings round with a metal squeak and wobble; big "6"; then raincoat girl next to Sam, both look at each other; last frame turns into the first picture.

## Must be measured
- new check `actcheck`: longest hold of pose + face of the main person per shot (limit 0.5 s, listening 0.8 s, one freeze allowed), printed as a table; at least 2 beats per shot.
- 6 pictures per second sheets of ALL shots looked at: does somebody act, are poses clean, no arms through heads, feet planted.
- side by side with camp at the same sampling.
- everything vote-04-camp checked (centre, captions, sync, loudness -14, transcript, no black frames, encoder -b:a 256k -aac_pns 0 -aac_tns 0).
Reusable: put the acting helper in its own small file so next videos can use it.
Outputs: LittleEpicShorts/build/share/vote-05-sitter-v1.mp4, -v1-sheet.jpg; episodes/vote-05-sitter/post.txt (title, YouTube text, one IG+TikTok line with exactly 5 hashtags, says it is a made-up story). Nothing uploaded, nothing pushed. Slot if approved: Tue 29 Dec 20:20Z (PRINTS is there now).
