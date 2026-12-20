# Zelva backgrounds + camera-vs-background (20 Dec 2026, owner: "make sure the environment is better in the background,
# look at zelva studio again, study the camera movements and the backgrounds")
Private study material: text notes only, no frames or videos committed. 5 study shorts (divers, orphans, flowers,
cheer, killers), 24 evenly spaced frames each, looked at by eye.

## What a Zelva background always has
1. A REAL PLACE, never a void: stone blocks, planks, plate seams, tiles, a window, a gate, a map on a table, a lantern,
   a ship's rigging. Even close-ups keep a few readable shapes behind the head (door frame, shelf, wall seam).
2. SURFACE TEXTURE drawn in: ink hatching in the shadows, plank lines, stone joints, paper grain. Flat colour only on skies.
3. ONE MOTIVATED LIGHT per place: a low sun, a lit window, a lantern pool, a moon. Long cast shadows, light shafts through
   windows/gates, a warm rim on the hero. Cool blue/teal shadows against peach/orange light (complementary pairs).
4. DEPTH LAYERS: something in the foreground (post, rope, rail, shoulder, water edge, doorway) in about 1 in 3 views,
   the subject sharp in the middle, the far layer lighter and hazier (mist, dust, depth blur in close-ups).
5. BIG SKY MOMENTS: gradient skies with soft cumulus, a huge pale moon on navy, a low sun with glare on the water,
   islands on the horizon. Establishing wides about every 5-6 views, packed with detail (farm, ship, mine tower, city wall).
6. LIFE IN THE BACKGROUND: dust, bubbles, birds, a crowd, steam, falling leaves. Something small always moves.
7. Underwater/dark places: deep navy with a light gradient from above, particles, and one bright accent.

## Camera vs background (adds to zelva-camera-v3.md, which still holds)
- The camera mostly zooms (2D), so depth comes from the LAYERS, not from parallax. Real parallax only in 3D-looking shots.
- Close-ups: background is soft (depth blur) but still readable as a place.
- Low angles looking up at big structures (tower, ship, wall + moon) and overhead views for patterns (fields, a table).
- A foreground element passing the lens is one of the arrival tricks (with smears and snap zooms).

## What we built for Day 5 (scene.py, "Environment v2")
- Shader paint(): steel plates + rivets + rust streaks, red hull plates, plank floors with staggered joints and grain,
  tiles only in galley/bathroom (uniform tl), sand ripples, soft ink hatching in deep shadow, sun caustics on the sea bed
  and the wreck (uniform uw=1), water light dancing on the walls above the air pocket (uw=2, wl = water level).
- Sets: wheelhouse, funnel, A-frame, winch, railing, tyre fenders, life ring, masthead light on the tug (dark when capsized);
  upside-down table and chair hanging from the old floor, locker, porthole with sea behind it, door, ribs, hanging cables,
  floating crate/pillow/papers/bottle, drips and dust in the cabin; shelves, pots, pans, a warm lamp, fridge and porthole in
  the galley; bulb, porthole, towel and pipes in the bathroom; container, crane, gas bottles, hose coil, railing on the
  support ship; pipes, gauges, bulb and blanket in the chamber.
- Outside: palm coast, two far ships, birds, a big pale moon on night shots, rain in the storm, an open sea plane to the
  horizon. Under water: dark rocks, swaying sea grass, crates, rope coil, a fish school, light shafts, and a gradient
  backdrop (light from above) instead of the sky.
- Engine patch (pipeline/ae/engine_sky_horizon.patch): the stock sky streaked vertically at the horizon in storm light;
  clamp the cloud projection and fade the storm noise near the horizon.
