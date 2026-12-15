# Zelva characters: hands, limbs, feet, clothing (studied 2026-12-14, text notes only)
Source: 5 private study shorts (flowers/farmer, orphans/smallpox, divers, cheer, killers), frames looked at in the
session scratchpad only. Never upload, commit or feed these frames to a model. Ratios are to HEAD HEIGHT (chin to crown).

## Hands (the most recognisable part)
- Real hands, never mittens: 4 fingers + a separate thumb (at times only 3 fingers show in a fist side view).
- BIG: adult hand length 0.55-0.7 head, width about 0.4 head; a fist is about 0.5 head wide. Kids a bit smaller,
  still big for the body.
- Fingers are chunky "sausages" with round tips, all about the same thickness, slightly separated by an ink line.
  Knuckles = short curved ink strokes across the back of the fingers; fingernails = small rounded rectangles drawn
  with an ink outline (always on close-ups).
- Grips WRAP the object: fingers curl fully round a stick, the thumb comes over the top; nothing floats.
  Pointing = index straight up, the other fingers curled, the thumb over them ("Don't touch it").
- Same thick warm-black outline as the body; inner lines thinner. Skin flat colour + speckle/grain, small red blush
  on knuckles at times; adult men get short hatch strokes for arm hair.

## Arms and legs
- Shaped, not tubes: upper arm a little wider than the forearm, forearm tapers to a thin wrist (wrist about 0.12
  head wide, upper arm about 0.2). Elbows and knees are soft bends, no ball joints.
- Arms reach mid-thigh when hanging. Legs: kids thin straight legs with a slight calf; adults hidden in wide trousers.
- Bare skin gets short ink hair strokes (kids' shins, men's forearms) and freckle dots.

## Feet and shoes
- Simple rounded shoes on a flat sole, toe rounded, about 0.6-0.7 head long; a line where the toe cap or sole
  meets. White rubber boots for the farmer (shaft to mid-shin). Kids often barefoot with toes drawn.

## Clothing
- Flat colour per garment + riso grain; shading by hatching in the folds.
- Folds as FEW confident ink lines: elbow creases (2-3 short arcs on the inside of the elbow), shoulder seam, a
  crease or two from the waist, knee creases and bunching at the ankle/hem of trousers.
- Shirts: pointed collar, a placket line with small round buttons, short sleeves wide and boxy ending above the
  elbow with the dark inside of the sleeve showing. Jackets: boxy, wide shoulders, a visible opening line, chest
  pockets with flaps and a button, hip pockets, cuffs a little wider than the sleeve.
- Trousers wide and straight, a hem at the ankle; shorts wide and boxy. Belts thin.
- Layering is shown with outlines: the jacket over a shirt collar, an apron over a blouse.

## Body and proportions
- Adults about 5-5.5 heads tall, kids about 3.5-4. Torso boxy (a rounded rectangle), shoulders broad and round,
  short neck or none. Heads big with small features.
- Poses are strong and simple: hands to the face, a finger raised, arms wide, fists raised.

## What we built from it (pipeline/three/src/person.js, 2026-12-14)
- 5-finger hands (palm + 4 two-segment fingers + a thumb, nails, a knuckle line), ~0.54 head long (scaled 1.15), poses
  relax/open/flat/grip/fist/point via set({ handR, handL }); reach() and holding a briefcase grip automatically.
- Lathe-shaped tapered limbs, sleeve hems and folds, jacket cuffs, elbow creases, trouser knee/ankle creases + hem.
- Shoes: rounded upper on a flat dark sole with a toe-cap line; boots: option `boots: true`.
- Shirt placket + waist folds, jacket opening line, lapel lines, hip pocket flaps, side creases.
- Kept OUR faces, heads, hair, colours and every preset; the skeleton (and so reach/sitOn) is unchanged.
