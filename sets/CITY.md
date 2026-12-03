# City places: the neon street, rooftops at dusk, a safehouse

Three sets, one costume and one prop for city stories, each a plug-in file, with a staging shot each.
Sheet: `catalog/city-sheet.png` (best stills, plus the costume lineup and the umbrella). Clips:
`clips/city-street.mp4`, `clips/city-roofs.mp4`, `clips/city-safehouse.mp4`. Stills: `stills/city-*.png`
(each with a `-475` phone-width copy). The best: `city-street-f0110` (down the street),
`city-roofs-f0084` (the leap), `city-safehouse-f0010` (the room), `city-street-f0062` (across the street).
Catalog: `catalog/sets/neon-street.png`, `roof-dusk.png`, `safehouse.png`, `catalog/costumes/street.png`,
`catalog/props/umbrella.png`, and the overview. All four places beside the beach at 475 px:
`review/city-final-vs-beach-475.png`.
Review rounds (three per place): `review/city-street/r1`-`r3`, `review/city-roofs/r1`-`r3`,
`review/city-safehouse/r1`-`r3`; the determinism and timing fixes after them are in `review/*/final`.
Core changes and port notes: `PORT-NOTES.md`.

## Checks

- **Beach unchanged:** the 17 reference frames re-rendered after the core change are bit-identical
  (`review/city-beach-check/compare.txt`).
- **Determinism:** `check_determinism.py` reports 0 pixels differing for `city-street 62` and `120`,
  `city-roofs 30`, `84` and `96`, and `city-safehouse 80` (`review/city-determinism.txt`). On the way the
  street showed 1 pixel at 1 level on a fresh browser's first frame; it came from the library's soft
  smoke blur and is fixed here (see PORT-NOTES).
- **Feet** (`render.py probe`, over the shown scene time): street slide 0.1 mm, no IK miss; rooftops
  0.7 mm, no IK miss; safehouse 1.1 mm, no IK miss. The rooftop runner starts at speed from a standing
  pose and folds for the first 0.5 s of simulation (IK miss 0.67 m), so the shot starts at scene 0.6 s.
- **Render time:** the street draws in 20-45 ms a frame (the signs' text and glow, the mirror pass), the
  rooftops and the safehouse in 2-20 ms. Clips render in about 70 s, 20 s and 20 s.
- **Clips:** the only frame-difference spike in each clip is its cut.

## The street clothes: `costumes/street.js`

```js
cast: [{ name: 'A', costume: 'street', look: { garment: 'coat', top: '#5a4a3a', belt: '#2e261e', hat: 'fedora' }, ... }]
```

| look option | values |
| --- | --- |
| `garment` | `'jacket'` (default), `'hoodie'`, `'coat'` (long coat with swinging tails and a stand-up collar), `'tee'` |
| `top` | the garment colour (torso and sleeves); `coat`: the coat's tails (defaults to `top`) |
| `shirt` | what shows at the open front and the collar (jacket, coat) |
| `legs`, `feet` | jeans or trousers; shoes or sneakers |
| `belt` | a coat belt, or null |
| `hood` | hood up: the head is painted in this colour with the face showing (hoodie); without it the hood lies down at the nape |
| `hat`, `hatCol`, `band` | `'fedora'` or `'beanie'`, its colour, the fedora's band |

Variants used in the scenes: the detective (coat, fedora), the courier (hoodie, hood up), the contact
(red jacket, long hair), the runner (hoodie, hood down, white sneakers).

**Holds up** in wide and medium-wide shots, judged at 475 px: the silhouettes read at once (the long
coat and the fedora are the strongest; the hood up reads as a hood), the coat tails swing with the walk,
and every garment takes the set's rims and the neon's coloured washes like the beach's robes.
**Falls short:** flat fills with one or two fold strokes; up close it is a clean cartoon, not cloth. The
hood is a hull round the head (no opening shape). There is no jacket hem or pocket detail at a distance.

## The umbrella: `props/umbrella.js`

```js
items: [FILM.hold('umbrella', { hand: 1, col: '#8a2630' })],
perf: MOVES.seq(MOVES.walk({ to: [x, z], speed: 1.2, post: (c) => { c.rFlex = 0.42; c.rElb = 1.95; c.rAbd = 0.2; c.rTw = 0.25; } }))
```

Options: `col`, `r` (canopy radius, 0.5), `shaft` (0.84), `dome` (0.2), `wet` (sheen). **Holds up:** a dark
dome with a rim and a wet sheen, the ribs underneath when the lens is below it. **Falls short:** the arm
pose is a fixed post hook (the hand does not swing); the canopy does not tilt into the wind.

## The neon street: `sets/neon-street/set.js`

```js
set: { name: 'neon-street' },   // zf, zn, curbF, curbN, bw, seed, lit, shop, haze, hole, signs, lamps, steam
effects: [FX.make('rain', { intensity: 0.7, density: 0.75, grade: false, wind: 1.2 })],
props: [VEH.sedan({ x: -30, z: 6.7, v0: 10, legs: [{ path: [[-12, 6.7], [3.6, 6.7]], speed: 10, decel: 3.1, stop: true }], lights: true, wet: 1 })],
```

| parameter | default | what it is |
| --- | --- | --- |
| `zf`, `zn` | 12.5, -3.6 | the far and near building fronts (z) |
| `curbF`, `curbN` | 9.0, 0.0 | the curbs: the road runs between them, sidewalks outside |
| `bw`, `seed` | 6.8, 3 | building width, the street's variation (heights, layouts, shops, fire escapes) |
| `lit`, `shop` | 0.2, 1.25 | lit fraction of the upper windows; shop window brightness |
| `haze` | 0.02 | rain haze density (1/m) |
| `hole`, `steam` | [0.9, 2.6], on | a manhole and the steam rising from it (`steam: false` or `{col, alpha, rate, life, rise, wind}`) |
| `signs` | 13 signs | `{side: 'far'/'near', kind: 'flat'/'blade', x, y, w, h, text, col, k, r, flick, font, weight, fs, panel, border, rain}` |
| `lamps` | 3 lamps | `{side, x, h, arm, col, k, r}` |

What it draws: a cloud deck lit from below, a ring of far towers with lit windows and a red beacon, the
building fronts (walls with brush streaks and grime, pilasters between buildings, floors of windows in
each building's own layout, most dark, lit ones warm with blinds or curtains, fire escapes, cornices,
shop windows with shelves and goods, doors, fascias, shutters), the wet road and sidewalks (lane marks,
curb stones, gutters, slabs, the manhole, puddles with rain rings) mirroring the fronts, the sky, the
signs and the car, long vertical streaks of every light in the wet road, and rain haze with the signs'
light in it. Each sign is painted (panel, tubes) and glows (tubes, halo); it lights the figures, the car,
the walls and the street, is mirrored in the puddles, and lights the rain falling near it.

**Holds up (the strongest place).** The shot down the street is a polished neon-noir frame at 475 px:
the blade signs recede with readable letters, the wet road carries their colours in long streaks, the
sedan's tail lamps flare and mirror, the lamp and the far towers sit in the rain haze, and the
foreground walker with the umbrella and the man in the fedora take pink and cyan washes from the signs.
The neon glows like light (bloom, halo, lit rain), not like particles, and the sedan holds up at night.
Beside a beach still it reads as the same film at night: the same rim-lit figures, grain and grade.
**Falls short.** Across the street (shot A) the upper floors are a grid of rectangles: more graphic
than painted, and the fronts are flat planes (no recessed windows, balconies or depth; the fire escapes
are painted on). The foreground road is a large dark area. The sign letters are clean system fonts, a
little too crisp for the gouache. The rain streaks nearest the lens still look like code-drawn lines. The
steam reads as a soft lit veil rather than a plume.

## Rooftops at dusk: `sets/roof-dusk/set.js`

```js
set: { name: 'roof-dusk' },   // gapX0, gapX1, roofB, backZ, sunAz, sunElev, windows, dress, extra
cast: [{ ..., perf: MOVES.seq(MOVES.walk({ to: [-0.45, z], speed: 4.6, v0: 4.6, decel: 7, stop: true }), MOVES.jump({ dist: 2.15, height: 0.5 }), MOVES.walk({ to: [10, z], speed: 3.8 })) }]
```

| parameter | default | what it is |
| --- | --- | --- |
| `gapX0`, `gapX1` | 0, 1.35 | the canyon between roof A (x < gapX0, y = 0) and roof B (x > gapX1) |
| `roofB` | -0.8 | roof B's height (a step down; `ground(x, z)` matches it, so the jump lands on it) |
| `backZ` | 19 | the back parapets |
| `sunAz`, `sunElev` | -0.22, 0.05 | the low sun behind the action (the skyline dips there so it shows) |
| `windows` | 0.22 | lit windows in the skyline |
| `dress`, `extra` | true, [] | the roof furniture: a water tower, a stair bulkhead, AC boxes, vents, masts (`{kind: 'tower'/'box'/'vent'/'mast', ...}`) |

**Holds up.** The dusk sky with painted, lit cloud bands, three layers of skyline in silhouette (stepped
tops, set-back storeys, water towers on legs, antennas, warm lit windows on the shadow side, a rim of the
low sun on every roofline), the sun glowing in a gap of the skyline with light shafts, long shadows toward
the lens, and the runner rim-lit against the sky. The leap seen from low on roof B is the best still of
the lab. At 475 px it sits right beside the beach: the same dusk, the same backlight.
**Falls short.** The gap only reads as a canyon from the side; from the low angle it reads as a step down
to a lower roof. The far towers are flat rectangles. The roof surfaces are a plain tar texture. The leap
is MOVES.jump (a two-footed precision jump after the run brakes at the edge), not a running leap in
stride: it holds up as parkour, but a running long jump would need a new move.

## The safehouse: `sets/safehouse/set.js`

```js
set: { name: 'safehouse', table: { x: -0.35, z: 2.55, w: 1.1, d: 0.76, h: 0.74 }, chairs: [{ x: -1.46, z: 2.55, th: 0 }, { x: 0.76, z: 2.55, th: Math.PI }] },
cast: [{ ..., perf: MOVES.seq(MOVES.sit({ on: 'chair', seat: { x, z, h: 0.455, th } }), MOVES.sitTalk({ table, dur: 3, to: [x, y, z] })) }]
```

| parameter | default | what it is |
| --- | --- | --- |
| `room` | {x0: -3, x1: 3, zb: 4.4, h: 2.7} | the walls (x), the back wall (z), the ceiling |
| `win`, `blind` | {x: 1.25, w: 1.6, y0: 0.95, y1: 2.25}, 0.42 | the window in the back wall; how open the blinds are |
| `board` | {x: -1.45, w: 2.3, y0: 1.0, y1: 2.15, seed: 7} | the board of maps, photos, cards and red string |
| `table`, `chairs`, `lamp`, `cabinet`, `rug` | see the file | the furniture (pass the same numbers to the moves) |
| `outside` | '#3a2a6a' | the city glow through the window |

**Holds up.** The window with its venetian blinds and the neon city behind them (it blooms and the
light-shaft pass radiates from it), the board of maps and photos tied with red string, the green
banker's lamp with its warm pool on the table, and the noir split of warm lamp against cool window. The
room reads at once at 475 px, and the interior needed no core change.
**Falls short.** The two people look rubbery under the lamp: the lamp's wash flattens them and the cool
rims read as outlines. The blind stripes on the floor and the table are faint, and they do not fall
across the people. The furniture is simple boxes. sitTalk is below the bar (small gestures in a wide
shot), and the knees show through the table top (the figure is one layer, drawn over the table so the
forearms can rest on it).

## Porting

See `PORT-NOTES.md`: copy the plug-in files; two optional core changes (`film.js`: a set may bring its
own effects; `_catalog.js`: costume looks in the lineup); one library finding (soft smoke breaks
determinism by one level on the first frame).
