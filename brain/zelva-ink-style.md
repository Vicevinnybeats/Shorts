# Zelva ink characters, measured 2026-12-14 (5 private study shorts; numbers from full-res close-up frames, text only)
Owner: "i prefer ink painted characters". This is the look of Zelva's characters: 2D ink drawing over soft 3D-looking
painted sets. Spec for our three.js shaders (1080x1920 output).

## Lines
- Colour: warm near-black, never pure black: #1e1216 (measured #0a0002 .. #2e161b); in blue night scenes cool #131718.
- Width (skeleton x2, close-up heads): inner detail lines median 3-4 px, outer contour 5-7.5 px (p75-p90). Medium and
  full-body shots: contour 3-4 px, details 2-3 px. Width stays roughly constant on screen (only ~0.5x for tiny figures).
- Brush feel: ends taper to ~1 px over the last 15-25 % of a stroke; slight width wobble (+-20 %), not mechanical.
- Lines cover ~6-9 % of the pixels of a close-up face, ~2-4 % of a medium shot.

## Hatching and texture (as texture, not as shading)
- Short parallel or curved dashes 8-25 px long, spacing 7-14 px, following the form: hair, beards, stubble, eyebrows,
  wrinkles (forehead 3-5 lines), fabric (vests, jackets), wood grain. Line colour or a dark tint of the base colour.
- Skin hatching (strongest in "killers"/"cheer"): short red-brown strokes on the shadow side of faces, necks and arms,
  colour = skin x 0.6 shifted red (#e46e80 -> ~#a3384f), spacing 6-9 px, diagonal 60-75 deg, groups of 3-5 strokes.
- Stipple: blush on cheeks/nose as grainy dot discs (2-3 px dots fading to the edge); pores/freckles as sparse 2-4 px
  dots or ticks in a darker skin tone.
- Film grain is very light: high-pass std 0.4-1.4 of 255 on flat areas.

## Fill and light
- Flat colours; at most one hard-edged shadow tone (under chin, hat brim, inside clothes). No smooth gradients on skin.
- Skin: salmon/coral #e7987f, #ee867c, #fa9173 by day; pinker #cf7581 / #e46e80 in blue/night scenes; the nose is the
  most saturated (orange-red ~#e8603c). Skin is the brightest warm thing in the frame (base palette cool navy).
- Rim light: a 3-8 px warm bright edge (#ffb36b .. #ffe08a) on the side facing the key light (sun, lantern, window),
  strong in back-lit shots. Characters take the scene tint (night: blue-purple on clothes, skin stays warm pink).
- Soft cast shadow on the ground under feet; heavy depth of field: foreground heads/objects blurred.

## Faces, hands, proportions
- Eyes: off-white sclera (#f4ecdf) outlined ~3 px, small iris dot 10-14 px (at close-up) with a dark pupil and a white
  highlight; heavy lids; shock = eyes become full circles with tiny pupils. Brows thick, hatched.
- Mouth: one line; open mouth = dark red/black shape with a block of teeth. Big noses, wrinkles as short lines.
- Hands: big and chunky, outlined, knuckle lines; gestures are big (fist up, finger up, hands on face, arms wide).
- Heads big (1:4.5-1:6 of body height), kids rounder; strong expressions.

## Characters vs sets
- Sets: soft painterly or toon-3D, thin or no outlines, haze, sun flares, light shafts, lanterns, DOF blur.
- Characters pop by outline + flat colour + rim light. Same palette rule: one cool dark base + warm skin + one orange and
  one yellow accent.

## How to build it in our pipeline (hint for the ink-style work)
- Outline: inverted hull or screen-space edge pass, width in pixels (not world units) with per-vertex noise for brush
  taper/wobble; colour #1e1216.
- Toon ramp with 2 steps (base + hard shadow), hatch shader masked by the shadow side and by a per-material flag
  (hair, beard, fabric, skin-shadow), screen-space dash pattern 7-14 px spacing at 60-75 deg.
- Stipple decals for blush; fresnel * light-facing rim in warm yellow-orange; keep sets un-inked so characters pop.
