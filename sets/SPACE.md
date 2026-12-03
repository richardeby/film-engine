# Space places (space-lab, 2026-11-25)

Four places and two costumes for space stories, made as plug-in modules on the engine-v3 copy. The style pass on the
morning's moon set and space suit comes first. `catalog/space-sheet.png` shows each place as one still;
`review/space/beach-vs-space-475.png` puts each one beside a beach still at phone width (475 px).

| place | set | staging shot | clip | best stills |
| --- | --- | --- | --- | --- |
| Moon surface (style pass) | `moon-surface` | `scenes/moon-walk.js` | `clips/moon-walk.mp4` | `stills/moon-walk-f0160.png`, `f0084` |
| Station corridor | `station-corridor` | `scenes/space-corridor.js` | `clips/space-corridor.mp4` | `stills/space-corridor-f0060.png`, `f0095` |
| Spacewalk on a hull | `hull-orbit` | `scenes/space-hull.js` | `clips/space-hull.mp4` | `stills/space-hull-f0040.png`, `f0110` |
| Alien world with ruins | `alien-ruins` | `scenes/space-ruins.js` | `clips/space-ruins.mp4` | `stills/space-ruins-f0020.png`, `f0110` |

The verdicts below are judged at 475 px wide beside the beach, as the brief asks.

## Sets

### `moon-surface` (style pass)

```js
set: { name: 'moon-surface', sunAz: -0.16, sunElev: 0.13, planetAz: 0.36, planetEl: 0.2, planetR: 0.085, planetPhase: 0.35,
       craters: [[x, z, r, depth], ...], rocks: 34, rockSeed: 9, extraRocks: [[x, z, size]], stars: 0.05,
       clearZ0: 6.6, clearZ1: 11.6, clearX0: -12, clearX1: 12, variant: 'low-sun' | 'high-sun' }
```

- **The ground** is laid in value planes, not gradients: the key from the low sun falls into four flat values plus the
  cast-shadow value, and the seams between them break along brush strokes that run across the view. Two regolith tones
  sit in broad patches with brushy edges, with ejecta round the craters and dry-brush scumbles of light. Crater crests
  catch the sun as a painted line about 2 px wide at any distance. The far crater walls are three layers, and only the
  nearest one gets a hard lit crest.
- **The rocks** are faceted, chipped blocks: a base ring, a leaning shoulder ring (some shoulders knocked down) and an
  apex. Each front face is painted in its own value (shade, sky-lit top, two lit values for faces toward the sun)
  inside a rim-lit silhouette, with dry-brush strokes and a crack on the big ones.
- **The sky** is black, with a few stars as dabs and a tight sun glare. The planet is painted in flat shapes: sea,
  two land tones, cloud swirls and ice caps, with a half-tone band at the terminator and a lit air line on the
  sun-side limb. `planetPhase` runs from 0 (full) to 1 (half).
- **Grade and effects.** The palette goes through `info.grade`, and the ground shades effect light itself, so flares,
  flashlights, dust and explosions light it (`scenes/space-moon-fx.js`).
- **Holds up:** the planet, the sky, the rocks and the crater crests read as painted, and the whole frame reads as the
  same film as the beach at phone size (`review/space/moon-before-after.png`).
- **Falls short:**
  - At medium distance the plain is quieter than the beach sand. The gentle swells show as value planes, but the
    strokes are subtle at 475 px.
  - The sun's halo (bloom) is still large for an airless sky.

### `station-corridor` (new: an interior)

```js
set: { name: 'station-corridor', hw: 1.6, hc: 2.7, zBack: -6, zEnd: 17, ribP: 3.0, ribZ0: -4.5, lamps: [-1.5, 4.5, 10.5],
       sunX: 0.12, sunElev: 0.15, planetAz: -0.28, planetEl: -0.06, planetR: 0.34, portholes: [[4.25, 4.95], [10.25, 10.95]], lampK: 1.0 }
```

- **What it is:** a ray-traced box. The deck has plates and a central grating, and it is satin, so the bay window
  and the lamp strips mirror in it as soft streaks. The walls carry panels, a kick plate, a handrail, pipes (right)
  or a cable tray (left), round portholes, a hatch with a hazard label and a console with lights. The ceiling has
  lamp strips. Frames (ribs) stand every 3 m, with hazard paint at their feet. A bay window at the far end shows the
  planet and the sun, and a door closes the near end.
- **The light:**
  - The lamp light falls in value planes with brushy seams, and corners are darkened by hand.
  - The sun through the bay window is a hard patch on the deck and walls, and the mullions cast bars in it.
  - The frames' inner edges catch the window light.
  - Figures are rimmed from the sun in the window (backlight). When the camera turns away from the window, the rim
    drops to the lamps.
  - Shadows are short and soft, as from the lamps.
- **Shot:** two crew walk up out of the window's light, stop, turn and talk (`MOVES.talk`, `MOVES.listen`), and a
  third walks away to the window. The camera trucks right and pans 0.25 rad left with them, then cuts to the
  reverse, looking back down the corridor at the pair with the window behind the camera.
- **The painting:**
  - painted lamp pools on the deck;
  - warm air glowing toward the window, which makes the frames silhouettes and sets the warm-far, cool-near
    harmony the beach has;
  - the foreground falling into the dark;
  - per-panel tones and dry-brush strokes on the walls.
- **Holds up:** it reads at once at phone size as a station corridor. The backlit composition is the film's, with
  the crew coming out of the warm light. The pan and the reverse cut work, and the reverse has the sun patch across
  the wall and a porthole of stars.
- **Falls short:**
  - It is the least painted of the four. The walls and frames are still clean, flat-shaded panels, nearer to a
    stylised game render than to gouache.
  - Every figure throws the same short lamp shadow, even inside the sun patch (see PORT-NOTES: per-figure shadow
    direction).

### `hull-orbit` (new: a spacewalk)

```js
set: { name: 'hull-orbit', R: 10, zc: 9, x0: -40, x1: 40, sunX: -0.1, sunElev: 0.11, planetDown: 1.05 (the scene uses 1.25),
       planetR: 1.2, rails: [{z, x0, x1, h}], anchor: [x, z] }
// helpers: the set instance has railPt(i, x) -> a point on rail i; ground(x, z) is the hull
```

- **What it is:**
  - The hull is a big cylinder lying across the view (its crest along x), ray-traced. Staggered plates are painted in
    their own tones with soft seams and a few rivets. The plate edges that face the sun catch it, and the sun's glare
    crosses the metal in bands. The planet below lights the plates blue (earthshine).
  - Beyond the crest is the curve of the planet: a ray-traced sphere painted in flat shapes, with haze in bands
    toward the limb, a lit air line on the limb, and the hard sun just above it.
  - Handrails on posts and a tether anchor are rim-lit 2D props. `gravity: 0`.
- **Shot:** A crouches at the rail, pushes off, drifts 2.3 m with his arms out and his tether paying out, catches the
  rail and swings in. B, clipped in, holds the rail, turns to watch and reaches out. A wide from behind the crest,
  then a lower angle on the catch.
- **Holds up:** the strongest of the new places at phone size. The figures stand silhouetted against the planet's
  limb with the sun over it, and the drift reads as zero-g: a slow push, a long float with the legs trailing, a hand
  catching the rail.
- **The planet's surface** has two-tone clouds (lit toward the sun, as the beach paints its clouds) and the sun's
  glint on the sea laid as a painted smear.
- **Falls short:**
  - The haze bands toward the planet's limb are still the smoothest, most rendered part of the frame.
  - The drift is a dive: the body pitches about 60 degrees with the legs trailing, not fully flat.
  - The tether is a line with a slow wobble (no slack physics).
  - The zero-g motion is a hand-keyed `keys` segment, not a reusable move.

### `alien-ruins` (new)

```js
set: { name: 'alien-ruins', sunAz: -0.12, sunElev: 0.07, planetAz: 0.36, planetEl: 0.22, planetR: 0.15, ringTilt: 0.38,
       gate: { x, z, yaw, w, h } | null, stones: [[x, z, h, yaw, lean]], blocks: [[x, z, size, yaw, tilt]],
       spires: 9, spireSeed: 4, plants: 16, plantSeed: 3, clearZ0: 6.5, clearZ1: 12.5, clearX0: -6, clearX1: 6 }
```

- **What it is:**
  - A rust plain in painted dune bands under a dusk sky built like the beach's (gradient, sun glow, two painted
    cloud decks), in teal, violet and pink.
  - A ringed gas giant: banded, lit gibbous toward the sun, its rings crossing in front and throwing a shadow band on
    it.
  - Two small moons, and three layers of flat-topped mesas with lit rims.
  - 2D dressing:
    - faceted stone (painted planes and a rim): the ruined gate (two pillars, one broken, a slipped lintel and a
      fallen block), standing stones and blocks with carved glyph bands, and rust hoodoo spires (a lumpy foot, a
      wandering column, a waist and an overhanging cap);
    - lantern plants: stalks with glowing pods that sway and bloom (they use the emit argument in PORT-NOTES);
    - long soft shadows.
- **Shot:** two explorers in suits walk up toward the gate. The leader stops and points at the glyphs on a standing
  stone (`MOVES.point`), and the other looks up at the gate. A low wide from behind them, with the sun behind the
  gate, then a cut to the side with the ringed planet over them.
- **Holds up:** the closest to the beach. The same dusk palette logic, painted clouds and backlight make it look like
  the same film, and the gas giant, the glowing plants and the glyph stones make it read as another world.
- **Falls short:**
  - The hoodoos are lumpy, wind-cut rock with overhanging caps, but in silhouette some read a little like carved
    heads.
  - The stones' lit faces are flat cream planes.
  - The pods bloom only through the one-line core hook (PORT-NOTES). Without it they are flat glowing dabs.

## Costumes

### `space-suit` (style pass)

```js
cast: [{ costume: 'space-suit', look: { top, legs, feet, skin /* gloves */, stripe /* or null */, visor, pack }, body: { height } }]
```

- **What it is:**
  - Every limb and the torso carry a backlit form in three values: a shadow plane just inside the rim, the suit
    colour, and a lighter fill plane on the far side. The plane edges wobble like a brush edge, with dry-brush
    streaks.
  - Bellows folds at the knees and elbows, and folds at the hips and the waist.
  - Painted bearings at the shoulders, cuffs, boot tops and ID stripes.
  - A faceted backpack with vents, and a chest unit with dials.
  - The helmet shell has a shadow plane and a sky-lit cap. The gold visor holds a painted reflection: black sky over
    the sunlit ground behind the camera, a bright horizon line, two dark dabs, and a hard highlight on the edge
    toward the light.
- **Holds up:** at phone size it reads as a painted suit, no longer a flat cartoon. The folds, the backpack and the
  visor reflection carry in medium shots.
- **Falls short:**
  - Close up, the planes are clean shapes: illustrated rather than gouache.
  - In full backlight the engine's rim reads as a cream line round the whole figure, as it does on the beach.

### `flight-suit` (new: crew jumpsuit)

```js
cast: [{ costume: 'flight-suit', look: { top, legs, patch, name, collar, belt, feet, hair, hairStyle, skin }, body: { height, bulk } }]
```

- **What it is:** a one-piece suit with a collar, a zip, a chest name tape, a mission patch on the upper arm, a belt,
  cuffs and boots. It is painted like the space suit, with folds at the elbows, the knees and the belted waist. It
  sits on the engine's head, hair and face.
- **Holds up:** the silhouette and the patch colours read at phone size. Crews can be told apart by suit and patch
  colour.
- **Falls short:**
  - In backlight the folds mostly go into the dark side.
  - Talking is the library's `talk` (mitten hands; below the bar for a lead, per MOVES.md).

### `_cloth` (helper, not an outfit)

`LIB.costumes._cloth.kit(F)` inside a costume's `parts(F)`, with `deps: { costumes: ['_cloth'] }`. It provides:
- `limb('leg' | 'arm', i)` and `torso()`: the core's own shapes;
- `part(shape, d, fn)`: paints inside a shape, rim kept clear;
- `form(ctx, shape, colour, {dark, darkA, light, lightA, streaks})`;
- `creases(ctx, shape, j, n, colour, {spacing, shift, len, sag, darkA, litA})`;
- `ring(ctx, shape, u0, u1, colour, {k, rim, wk})`;
- `box(centre, R, U, F, hx, hy, hz, colour, {detail, rim, round, dBias})`.

## Checks

- Determinism, feet and the beach reference frames: see `PORT-NOTES.md` "Checks run here".
- JS draw per frame: 2 to 10 ms for every space scene (the clips render 144 to 180 frames in 25 to 35 s).
