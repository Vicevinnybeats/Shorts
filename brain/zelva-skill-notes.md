# Notes from the owner's "zelva-story-video" skill zip (Warden AI), read 2026-12-06
> 2026-12-07: owner rejected this style and stopped using the skill. Not used for new videos; no Warden credit on them.

Source: Google Doc "How to make Videos like Zelva Studio" -> Drive zip "zelva-story-video New Skill.zip" (56 MB).
Kept ONLY in the session scratchpad. Do NOT commit the zip, its texts, frames or the 3 Zelva videos (Zelva's work,
private study material). Licence: the skill is "free to use with credit": every video made WITH it must burn in
"Skill provided by Warden AI" (small, top center, whole video) and put it in the description. Owner must decide.
Their workflow assumes a paid 8 s multi-shot video generator with sound. We stay free (Qwen-Edit + Wan 2.2 on Kaggle).

## Gaps between our luck-01 and the Zelva look
- Style: ours = clean smooth cartoon, beige skin, thin lines. Zelva = thick wobbly black ink lines, grainy gouache /
  risograph texture, PINK / SALMON / RED skin (faces warmest thing in frame), big noses + ears, extreme faces
  (huge eyes, open mouths), one bold palette per scene (e.g. cobalt night + pink accents), rim light, god rays,
  big graphic cast shadows, haze.
- Cut rhythm: Zelva avg shot 1.85-2.24 s (45-65 shots per 90-105 s video). Ours ~4.4 s (22 shots / 96 s).
- Many repeated close ups of the hero's face for emotion; extreme close ups on key objects; low angle for power,
  top down for helplessness, over-the-shoulder, silhouettes.
- Length 90-105 s, 250-290 words, ~2.75 words/s.
- Subtitles: 2-4 words, mustard yellow, heavy rounded sans (Montserrat ExtraBold), ~70-78 % down. (Ours already close.)
- Audio: timed SFX under voice + quiet music swelling at the twist. (We have music only.)

## Script craft rules worth adopting
Hook 10 % (inside the most extreme moment, present tense) / setup 15 % (one hard fact) / escalation 50 % (4-7 steps
with numbers, days, a clock) / turn 15 % (irony, not guessable from title) / final line 10 % (quotable, < 20 words).
Open loop question in first 15 s, answered at the turn. 2-4 short quoted dialogue lines. No names until needed.
Title: hook sentence with He/She, no name, one emoji, < 55 chars. Avoid stories Zelva already told
(Pistol Pete, dog pit advisor, Sam Brannan shovels, 22 orphans vaccine, double Medal of Honor, flowers for blind wife,
desert mine divers, killed by own creation, toothpaste 39 days, town got away with murder, Chinese spy, smartest
man's dumbest mistake, burned alive for 400, youngest WWII soldier, scammed the wrong cowboy).
Top performers: revenge/justice, dark irony, big money tricks, impossible survival. Plain heroism without twist flops.

## Plan to apply (free pipeline)
1. New style string in shots.json (ink + grain + salmon skin + exaggerated + one palette per scene) and character
   locks; test on 3-4 stills first (~15 GPU min) before a full episode.
2. Faster cuts without more GPU: render.py "punch-in" recut, every 3 s clip becomes 2 shots (wide then a cropped
   closer framing) -> ~44 shots, avg ~2.2 s.
3. More face close ups and object close ups in shot lists; low/high angles named in every still prompt.
4. Script: 250-280 words using the beat sheet + my hook/loop/question format.
5. Later: free SFX layer (needs a CC0 source) - not yet.
