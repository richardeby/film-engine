# Transit lab: night-city and transit places (2026-11-25, 1:49 to 2:29 PM by the clock)

Built on the 1:48 PM copy of engine-v3 (`brief.md`). Four places, one costume and one prop, each a
plug-in file; **no core file changed** (`engine/`, `index.html`, `scripts/catalog.py`, `vehicles/`,
`moves/`, `effects/` are identical to engine-v3's). Port steps: `PORT-NOTES.md`.

| piece | file | staging scene | clip |
| --- | --- | --- | --- |
| set `docks-night` | `sets/docks-night/set.js` | `scenes/docks-sneak.js` (5.0 s) | `clips/docks-sneak.mp4` |
| prop `container` | `props/container.js` | (the docks' yard; catalog view) | |
| set `subway-station` | `sets/subway-station/set.js` | `scenes/subway-arrival.js` (5.5 s) | `clips/subway-arrival.mp4` |
| set `train-roof` | `sets/train-roof/set.js` | `scenes/train-roof-run.js` (5.0 s) | `clips/train-roof-run.mp4` |
| set `casino-hall` | `sets/casino-hall/set.js` | `scenes/casino-night.js` (5.0 s) | `clips/casino-night.mp4` |
| costume `evening` | `costumes/evening.js` | (the casino's crowd) | |

- **Transit sheet:** `catalog/transit-sheet.png` (each place's two best stills, labelled, under the neon
  street as reference) and `catalog/transit-sheet-475.png` (the same at phone width). Made by
  `scripts/transit_sheet.py` from `stills/`.
- **Best stills** (each with a `-475` copy): `stills/docks-sneak-f0036`, `docks-sneak-f0119`,
  `subway-arrival-f0050`, `subway-arrival-f0125`, `train-roof-run-f0030`, `train-roof-run-f0100`,
  `casino-night-f0030`, `casino-night-f0110`.
- **Catalog:** `catalog/sets/docks-night.png`, `subway-station.png`, `train-roof.png`, `casino-hall.png`,
  `catalog/props/container.png`, `catalog/costumes/evening.png`; `catalog/overview.png` includes them
  (`python -I scripts/catalog.py --only docks-night,container,subway-station,train-roof,casino-hall,evening`).
- **Checks:** `check_determinism.py` 0 pixels in both orders for `docks-sneak 40`, `subway-arrival 70`,
  `train-roof-run 40`, `casino-night 60`. Each clip's only frame-difference spike is its cut (frame 63).
  JS draw: docks 18 ms a frame (90 ms on the first, wide frame), subway 5-50 ms, train roof 2-11 ms,
  casino 4-26 ms.
- **Review rounds:** `review/docks/r1` to `r3`, `review/subway/r1`, `r2`, `review/train/r1`,
  `review/casino/r1`.
- **Ranking against the neon street at 475 px:** the train roof's profile still and the docks' aisle
  shot are the closest to the same film; the docks' wide shot is next; the casino and the subway read at
  once but are the "rendered, not painted" trap (clean grids of panels, coffers and tiles).

## 1. Docks at night: `docks-night` (the strongest of the three)

```js
set: { name: 'docks-night' }   // defaults: 4 masts, 4 cranes, a 28-stack yard
set: { name: 'docks-night', zq: 30, wd: 1.9, zFar: 520, rails: [28.4, 16.4], yardEdge: 12.2, wet: 0.75,
       haze: 0.0085, scatter: 0.014, seed: 2, bollards: 9,
       masts: [{ x, z, h: 24, col: '#ffa04a', k: 1.5, r: 17, cone: true, coneK: 0.7, spread: 0.3 }],
       cranes: [{ x, col, boom: 0 (lowered) .. 1 (raised), lights: true, floodK: 1.1, floodR: 15, house, trolley, drop }],
       yard: [{ x, z, yaw, tiers, len, cols, marks, doors, wear, sort, seed }] }   // [] for an empty quay
```

- The quay edge runs along x at `zq`; black water beyond it `wd` m down; the far shore at `zFar`. The
  apron: 5 m concrete slabs with soft joints, oil stains, patched slabs, tyre polish along the lanes,
  worn yellow paint, white slot ticks, two crane rails (steel strips that glint), the coping with its
  yellow edge, puddles that mirror everything (the containers and figures through the mirror layer).
- The masts are effects the set brings: each lights figures, the car, the stacks, the ground and the
  water, and paints its pole, its four-lamp head, a halo, and a **cone of lit fog** (nested soft shapes
  with drifting wisps) in the emit layer, so figures in front erase it and stand out as silhouettes.
- The cranes are painted in the mid layer (mirrored in the water, faded by distance): legs, portal and
  sill beams, braces, a lattice boom (lowered or raised), the A-frame and stays, the machinery house, the
  trolley with hoist ropes and spreader, a blinking red light and boom floodlights. Each crane also adds
  a floodlight effect light over the quay edge.
- The water: rippled along the swell, mirroring the sky, the far shore and the mirror layer; the far
  shore's lamps smeared into broken vertical streaks; effect lights streak in it.
- The default yard (`build()` pushes `container` props into `W.props`, so the stacks sort with the
  figures, throw shadows and mirror in the puddles): two rows of seven blocks, each two stacks of
  40 ft containers (1 to 4 tiers) with 3.26 m aisles at x = -12.3, -4.1, 4.1, 12.3, 20.5, 28.7.

**Holds up** (judged at 475 px beside the neon street, `catalog/transit-sheet-475.png`):
- Reads at once as a container port at night: stacks, cranes against the cloud, the masts' cones.
- The cones of lit fog read as shapes, not a general glow, and the sneaking pair walking out of one
  is the best moment (shot B, `stills/docks-sneak-f0119`): backlit silhouettes with sodium rims.
- The containers: colour, corrugation, rust streaks and the stencilled names read; the stacks mirror
  in the puddles; the sedan waits with its lamps on, which pool and streak on the wet concrete.

**Falls short:**
- The values are muddier than the neon street's: the fog and the sodium light pull everything to a
  brown mid-tone; fewer saturated accents and deep darks. Wide shot A is the weaker of the two.
- The water is only a thin dark band in these shots (the action is on the apron); its streaks are faint.
  The mast lights are on the land side, so they don't streak in the water from the apron; the cranes'
  floodlights do, but only from a camera near the edge.
- The near mast's pole cuts through the middle of shot A (it is placed to backlight the aisle in shot B).
- Container faces are graded washes with ribs, so up close they're cleaner than the beach's hand.
- Shot A's figures are small (about 45 px tall at 475 px).

### The `container` prop

```js
props: [{ prop: 'container', x, z, yaw: Math.PI / 2, tiers: 3, len: 12.19 /* 6.06 = 20 ft */, w: 2.44, h: 2.59,
          cols: ['#8a3424', '#2c4a6e', ...] /* or one colour; default: the yard palette by seed */,
          marks: ['HALVOR', null, 'ORIEL'] /* per tier */, markCol, wear: 0.5, doors: 1 /* -1, 0 */,
          sort: 'center' | 'far' | 'near', reflect: true, shadowH: 1.4, ambK: 0.66, seed }]
```

- A stack painted per face: a wash graded along the face by the real light at its ends (the set's
  ambient plus every effect light, a mast or a car's lamps), paler at the top, dark at the foot; then
  uneven corrugation strokes with a lit edge, corner posts and rails, rust streaks from the top rail and
  rust creeping up from the bottom, faded patches, doors (two leaves, four locking bars, handles,
  hinges), the stencilled name letter by letter (it reads left to right on both sides), the top rail
  catching the glow, and a rim on the silhouette edge toward the key light.
- Faces are clipped at the lens, so the camera can stand inside an aisle (`docks-sneak` shot B).
- `sort: 'far'` sorts a stack at its far end: right for stacks lining an aisle the camera looks down
  (figures in the aisle draw over them). A figure hidden **behind** a stack needs `'center'` or
  `'near'`; there is no per-pixel depth, so one stack can't be both.
- `bounds` gives `{x, z, w, d, h}` for `STAGE.box` cover.
- **Holds up:** colour, wear and the names read at 475 px; the corrugation reads in medium shots.
- **Falls short:** the face is one gradient plus strokes, so a stack beside the lens is cleaner than
  painted; no dents; the roof is a flat fill.

## 2. Subway station: `subway-station` (reads at once; the least painted)

```js
set: { name: 'subway-station', station: 'HALVERN STREET', band: '#2e6a54',
       zNear: -4.6, zEdge: 2.8, zFar: 8.6, bed: 1.15, ceil: 4.2, pz: 0.6, pstep: 7, xEnd: 74, seed: 1,
       benches: [-7, 7, 21], signs: [{ x, z, text, w, arrow: -1 | 1, col }],
       train: { stop: 10, tStop: 4.6, a: 4.0, cars: 3, carL: 16, doorsAt: 4.75, col, stripe } /* or false */ }
```

- Everything solid is in the world shader so the pillars hide the train correctly: glazed tiles with a
  coloured band and dado, grout that melts away with distance, grime rising from the floor and in
  streaks, posters between the pillars, name panels on the far wall, the tubes' reflections in the
  glaze and the floor, the yellow safety strip and white edge, the track bed with gleaming rails,
  ceiling beams, the tunnel mouths, and the train (fluted stainless sides, a red stripe, lit windows
  with riders, doors that slide open, the cab end with a destination board and headlights).
- The train brakes to a stop (`stop`, `tStop`, `a`); its headlamp and window light are effect lights
  that light the people, floor and walls; its push of air is the set's `wind(t)` (hair and coats).
- The station name is painted letter by letter and hidden where the train covers it; hanging signs are
  depth-sorted with the figures; benches against the back wall.
- `scenes/subway-arrival.js`: shot A down the platform (the train comes in from the far end in its own
  light); shot B across to the track: it slides in, stops, opens its doors, two people step up.

**Holds up:** reads as a subway station at once; the arrival in its own light; lit windows and the doors
opening; the name hidden behind the train; people waiting read; deterministic.
**Falls short (below the bar):** this is the "rendered" trap: the tiles are a clean grid, the walls and
pillars flat, the ceiling a black void with hard tube lines, the posters flat colour blocks. Nobody
boards: they step up to the open doors, and the shot ends (a figure can't go through the doors: the
train is in the world shader behind every figure). The headlight glare is a plain glow.

## 3. Train roof at dusk: `train-roof` (one strong still, one weak)

```js
set: { name: 'train-roof', speed: 26, rail: 4.2, carL: 20, gap: 1.1, sunAz: 1.25, sunElev: 0.07, seed: 3,
       wind: null /* headwind m/s, default speed * 0.35 */, roofCol: '#4a2e2a', sideCol: '#6a2a24' }
```

- The train is the frame of reference: it stands still along x and the world scrolls past at `speed`
  (the shader offsets the land, the hills and the poles by `sceneT * speed`). Roof `y = 0`; cars with
  gaps; the sides with lit windows. Dusk sky with the low sun and a lit cloud band; three hill ranges
  on each side sliding at their own parallax; fields (strips with crop rows at their own angles,
  hedgerows along and across, woods); the ballast and sleepers; a lineside fence and telegraph poles
  with sagging wires flicking past. The moving world is sampled along the motion over a 1/48 s shutter.
- The headwind is the set's `wind(t)`, gusting.
- `scenes/train-roof-run.js`: one figure crouch-walks forward against the wind toward the other, who
  kneels braced; shot B alongside at roof height.

**Holds up:** shot B (`stills/train-roof-run-f0100`), the two in profile against the dusk hills and
wires, is the most "same film" still of the batch: rims, sky, silhouettes.
**Falls short:** the fields read as a flat plain from the wide shot, and the speed hardly shows: the
streaking is too faint (a second round added the lineside fence; it barely shows). The wind barely
moves the coat. The sun in the sky is fixed to the world but the
rim light follows the camera, so they can disagree. No landscape objects (trees, buildings, bridges)
rush past close.

## 4. Casino: `casino-hall` and the `evening` costume (first pass)

```js
set: { name: 'casino-hall', hw: 9.5, zBack: 15, ceil: 6.0, seed: 1, wall: '#6a1a1e', trim: '#b8903a', carpet: '#5a1414',
       chandeliers: [{ x, z, y: 4.6, k: 1.6, r: 7.5 }], tables: [{ x, z, w: 2.4, d: 1.3, yaw }] }
cast: [{ costume: 'evening', look: { garment: 'tux', top: '#16161c', shirt, tie, lapel, legs, feet } }]
cast: [{ costume: 'evening', look: { garment: 'gown', top: '#9a1a2a', skirt: 'robe', skirtCol: '#9a1a2a', sleeves: 'none', hairStyle: 'bun', sash: '#e8c870' } }]
```

- The room is a world shader: a medallion-pattern carpet, silk-damask panels in gilt frames between
  dark wood pilasters, a dado rail, a cornice, a coffered ceiling, wall sconces, and a warm haze that
  catches the chandeliers' light. The chandeliers are effects the set brings (a light each, a dark
  frame, rings of twinkling crystal glints and a halo in the emit layer). The tables are painted in
  the near layer: a dark skirt and pedestal, a padded wood rim, green baize with the lamp's pool and a
  gilt line, chip stacks.
- **The costume `evening`** (`costumes/evening.js`): `garment: 'tux'` (jacket, shirt front, satin lapels,
  bow tie) or `'gown'` (the core's long robe skirt, sleeveless, an optional necklace `sash`). Colours:
  `top`, `shirt`, `tie`, `lapel`, `legs`, `feet`, `skirtCol`, `sash`. `catalog/costumes/evening.png`
  shows four looks in the hall: a black tux, a red gown, a white dinner jacket and a blue gown.
- `scenes/casino-night.js`: shot A, wide from the doors, a man in a white dinner jacket walks in down the
  middle past eleven guests in evening wear standing round the tables; shot B, a new angle, medium on
  the left table: he stops by the woman in the red gown and she turns to him.

**Holds up:** reads at once as a grand casino at night: the chandeliers, the gold light, the red and
gilt walls, the tables, the crowd in evening wear; the tux and the gown read at a glance, front and
side; shot B (`stills/casino-night-f0110`) frames the pair well.
**Falls short (below the bar):** the "rendered, not painted" trap again: a symmetrical room of clean
grids (coffers, panels, carpet medallions), the tables are flat ovals, the crowd only stands
(no talk, drinks or play), the guests stand apart rather than in groups, and there's no foreground
dressing in the wide shot. The gown is a straight robe (no train, drape or sheen); the lapels are small;
faces are the engine's plain heads.

## Time

From 1:49 PM (the brief) to 2:29 PM by the clock: docks about 20 minutes, the subway 6, the train
roof 6, the costume 3, the casino 5, catalog, sheet and notes the rest. My own sense of time ran
ahead of the clock (I first wrote 2:41 PM here at 2:23 PM).
