# Wild places (wild-lab, 2026-11-25)

Three sets, two costumes and three staging shots, built on the engine-v3 copy taken at 12:28. Every piece is a
plug-in file; no core file was changed (see `PORT-NOTES.md`).

- Sheet: `catalog/wild-sheet.png` (each place as one still, labelled).
- Catalog: `catalog/sets/desert-dusk.png`, `pass-night.png`, `jungle-river.png`; `catalog/costumes/tactical.png`,
  `winter.png`; `catalog/overview.png` (re-rendered with `scripts/catalog.py --only ...`).
- Stills: `stills/desert-outpost-f0030/-f0084/-f0110`, `stills/pass-blizzard-f0030/-f0100`,
  `stills/jungle-dawn-f0030/-f0100` (each with a `-475` phone-size copy).
- Clips: `clips/desert-outpost.mp4`, `clips/pass-blizzard.mp4`, `clips/jungle-dawn.mp4` (5 s each).
- Review rounds: `review/desert/r1`-`r3`, `review/pass/r1`-`r2`, `review/jungle/r1`-`r3`.
- Determinism: `check_determinism.py` on desert-outpost f100, pass-blizzard f60 and jungle-dawn f60: 0 pixels differ.
- Render time: the JS draw is 10 to 70 ms per frame (the desert's first frame is the slowest).

## The places

### Desert outpost at dusk: `sets/desert-dusk`

```js
set: { name: 'desert-dusk', palU: 0.18, cover: [[x0, z0, x1, z1, h]], scrubAvoid: (x, z) => ... }
```

| parameter | default | what it is |
| --- | --- | --- |
| `palU` | 0.25 | 0 the sun on the ridge, 1 the sun gone (afterglow) |
| `sunS`, `sunElev`, `shadowElev` | -0.06, 0.034, 0.30 | sun azimuth (x/z slope), elevation; elevation used for cast shadows |
| `ridgeAtSun` | 50 | height (m) of the far ridge where the sun sets: it hides the lower half of the disc |
| `wallZ`, `wallX0`, `wallX1`, `gateX0`, `gateX1` | 22, -27, 30, 1.4, 7.2 | the compound's front wall of blast barriers and its gate (posts, a striped drop bar) |
| `tower` | `{x: -8.6, z: 25.2}` | the watchtower; put an FX beam at its lamp, `[tower.x + 0.6, 7.45, tower.z - 1.5]` (the scene's `[-8.0, 7.45, 23.75]`) |
| `mast` | `{x: 15.5, z: 36, h: 15}` | the radio mast with guy wires and a blinking red light |
| `track` | 4 points | the dirt track (tyre ruts in the ground shader); drive a jeep along the same points |
| `post` | `[10.8, 13.6, 0.1]` | a U of sandbags (guard post) at x, z, yaw |
| `cover` | one line | extra sandbag walls `[x0, z0, x1, z1, h]` (low cover for `takeCover`; match a `STAGE.boxOf`) |
| `tents`, `huts`, `drums`, `rocks`, `scrub`, `sand`, `prints` | true | dressing switches (tents, prefab huts with lit windows, fuel drums, sandstone rocks, scrub, blowing sand, footprints) |
| `scrubN`, `dustHaze`, `seed`, `extraRocks`, `scrubAvoid` | 46, 520, 7 | scrub count, distance (m) at which the floor melts into the horizon, seeds |

Staging shot: `scenes/desert-outpost.js` (5 s). Wide: the jeep comes in along the wall in its dust, a soldier
crouch-walks to the forward sandbags, a sentry in the guard post looks round, another sneaks along the wall, the
searchlight sweeps, a burn barrel burns by the gate. Cut to a low medium-wide: the soldier drops behind the
sandbags and peeks over toward the gate as the jeep pulls up.

**Holds up** (judged at 475 px beside a beach still): it reads as the same film. The sky, cloud decks, glow and
grain are the beach's; the sun sits on the ridge with the ridge's crest burning; the compound reads at once as a
silhouette (tower and searchlight, mast and red light, tent and hut roofs, the barrier wall); the sandbags read as
sandbags (pillow shapes, dark gaps, sky on their tops) in the medium shot; the jeep with its driver and dust;
the burn barrel's fire lights the gate; long faint shadows toward the camera; footprints.

**Falls short:**
- The huts and the barrier wall are still clean rectangular faces with light weathering strokes: closer to a game
  render than the beach's plank-stroked houses. The tents read as low huts (the camera height flattens the roof).
- The near ground is flat painted sand; the dunes are only the far silhouette layers.
- The blowing sand is weak: thin pale wisps that can read as cracks in a still.
- The searchlight beam hardly shows against the dusk sky (it would at palU 1 or with a night grade).
- The second shot is lower and closer but looks the same way: the backlight rule keeps both shots toward the sun.

### Mountain pass at night: `sets/pass-night`

```js
set: { name: 'pass-night', palU: 0.25 },
effects: [FX.make('snow', { intensity: 0.75, blizzard: 0.55, wind: 1.2, cover: 0 }), NIGHT_FOG, FX.make('beam', {...})]
```

| parameter | default | what it is |
| --- | --- | --- |
| `palU` | 0.2 | 0 clear moonlight, 1 darker and stormier |
| `moonS`, `moonElev`, `shadowElev` | 0.05, 0.085, 0.32 | the moon plays the sun: low in the notch ahead, a cold rim on everything |
| `stars` | 0.12 | star density where the sky shows |
| `trail` | 4 points | the trodden trail through the drifts (ground shader) |
| `walls`, `pines`, `prints` | true | the rock walls (faceted crags with snow caps and ledges), pines with snow on each tier, footprints |
| `cabin` | `{x: 2.2, z: 46, yaw: -0.25}` | the checkpoint cabin: log walls, a snow-loaded roof, a lit window, a lamp, a striped barrier |
| `seed`, `extraPines` | 11 | |

The blizzard needs an inline grade after the snow effect (the snow effect's fog is a daylight white-out and it
dims the moon and the rims to nothing): see `scenes/pass-blizzard.js`,
`{ kind: 'night-fog', grade(t, C) { C.U.uFogCol = FX.lin('#2a3252', 1); C.U.uSunVis = max(.., 0.35); ... } }`.

Staging shot: `scenes/pass-blizzard.js` (5 s). Two figures in winter gear trudge up the trail into the driven
snow, the leader's flashlight ahead; cut lower and closer as the second stops and looks round.

**Holds up:** it reads as night in a blizzard at phone size: the trail between rock walls, snow caps and ledges,
pines carrying snow, the warm cabin window far up the pass, driven snow streaks, the flashlight glare and the
figures as dark silhouettes against the snow with cold rims.

**Falls short:**
- The rock walls are faceted convex masses: angular and clean, nearer low-poly than painted. The snow caps are
  soft blobs.
- The moon is mostly lost behind the pines and the snow grade; the light is the cold fill and the rims.
- The blizzard's white-out veils (from the effect) are faint; the flashlight cone is faint (its glare reads).
- One review round after the fix (two in all).

### Jungle river at dawn: `sets/jungle-river`

```js
set: { name: 'jungle-river', palU: 0.3 }    // deps: shore-dawn (its world shader)
```

| parameter | default | what it is |
| --- | --- | --- |
| `palU` | 0.3 | 0 first light .. 1 brighter |
| `sunS`, `sunElev`, `shadowElev` | -0.06, 0.05, 0.36 | the low sun in the gap of the far canopy |
| `zNear`, `zFar` | 8.5, 30 | the near bank's and the far bank's water lines |
| `jetty`, `wreck`, `vines`, `shafts`, `fronds` | true | a plank jetty on posts (mirrored), a half-sunk wreck (mirrored), hanging vines in the blurred foreground, painted light shafts, big leaves on the near bank |
| `frondSpots`, `seed` | 12 spots, 5 | `[x, z, size]` of the near-bank leaf clumps |

The sky, the water (reflections, glitter, ripple rings), the mud and the mist band are the beach's own shader:
the set passes a river-shaped land hook to `LIB.set('shore-dawn').legacyWorld(hook)`.

Staging shot: `scenes/jungle-dawn.js` (5 s). Two figures in woodland gear crouch-walk along the near bank; cut
low from the right as they come on toward the jetty and the leader looks round.

**Holds up:** the river mirrors the far jungle and the sun in the gap; the misty dawn; layered jungle silhouettes
receding into mist; the jetty and the wreck mirrored; big leaves and vines framing; the crouch-walk reads.

**Falls short (below the bar):**
- The broadleaf crowns are big cloud-like masses (broccoli at phone size); the palms are thin.
- It is an open riverside with trees, not dense layered jungle; the near bank is a flat dark band.
- The light shafts hardly read; the mist is only the horizon band (the fog effect was not used).
- Three quick rounds only.

## The costumes

### Tactical gear: `costumes/tactical.js`

```js
cast: [{ costume: 'tactical', look: { camo: 'desert' | 'woodland' | 'black', headgear: 'helmet' | 'cap' | 'none' }, items: [FILM.hold('rifle')] }]
```

look options: `camo` (scheme), `headgear`, and any colour over the scheme: `top`, `legs` (fatigues), `vest`
(carrier), `pouch`, `helmet` (helmet or cap), `feet` (boots), `skin` (gloves), `face`, `hair`, `patches`
(three camo colours or null). Uses `_cloth.js` (deps).

- **Holds up:** the silhouette: helmet with its cut-away rim and chin strap, or a cap with a bill; the carrier as
  a band round the chest with three magazine pouches, a radio pouch and shoulder straps; belt pouches; knee pads;
  boot tops; glove cuffs; backlit forms in three values and folds at the knees and elbows. The three schemes
  read as three colours. It works with the rifle and every move used here.
- **Falls short:** the camouflage patches do not read at phone size (they sit under the shading); under the
  desert's lavender sky light the desert khaki reads as mauve-grey; from behind, the folds plus the knee pads make
  horizontal bands that look a little armoured; the pouches are small boxes. Not judged in close-up.

### Winter gear: `costumes/winter.js`

```js
cast: [{ costume: 'winter', look: { parka: '#5a3a34' } }]
```

look options: `parka` (also the parka skirt), `legs` (snow trousers), `feet` (boots), `skin` (mittens), `fur`
(the ruff), `goggles` (lens tint), `face`, `hood` (false: a knit cap). Uses `_cloth.js` and the core's tunic for
the parka's skirt.

- **Holds up:** hood, fur ruff, orange goggles and a long quilted parka read at once as cold-weather gear; big
  boots and mittens; heavy, damped motion.
- **Falls short:** the ruff's tufts look like spikes (a sun-ray halo) at catalog size; the quilting is light;
  from behind the hood is a smooth dome.

## Effects checked on these sets

- `beam`: the tower searchlight on the desert (faint against the dusk sky, its glare reads); a flashlight that
  follows an actor's hand in the blizzard (the glare reads, the cone is faint).
- `fire`: a burn barrel (on `FXP.drum`) at the desert gate: holds up, lights the drum and the ground.
- `snow` with `blizzard`: holds up as driven snow, but it greys the night; needs the inline night-fog grade.
- The jeep's dust on the desert sand: holds up. `duststorm` and `fog` were not used, so not checked here.
