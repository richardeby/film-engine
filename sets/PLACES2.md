# Four new places, painted with the kit (places2-lab, 2026-11-25, evening)

The brief is `brief.md`. Everything for this pass is in `review/places2/` (the working rounds are
`review/places2/<place>-r<n>/`, the final stills `review/places2/final/`). The sheet is `catalog/places2-sheet.png`
(half size `catalog/places2-sheet-small.png`): each new place in two stills under the beach and the neon street, at
475 px. Porting notes: `PORT-NOTES.md` (section "Places2-lab"). Checks: `sh review/places2/checks.sh`, log
`review/places2/checks-log.txt`.

| place | set | staging scene | rounds | verdict |
| --- | --- | --- | --- | --- |
| Medieval village at dusk | `sets/village-dusk` | `scenes/village-lane.js` (5 s) | 4 (one over the brief's 3) | holds up in the wide; the best of the four |
| Space battle | `sets/space-battle` | `scenes/space-battle.js` (5.5 s) | 3 | reads at once; graphic rather than painted |
| Sea storm with the sailing ship | `sets/sea-storm` + `vehicles/sailship.js` storm options | `scenes/sea-storm.js` (5.5 s) | 3 | holds up as a night wide; no crew on deck |
| First World War trench | `sets/trench-ww1` | `scenes/trench-dawn.js` (6.5 s) | 4 (one over the brief's 3) | reads; the climb stops at the top of the ladder |

## Medieval village at dusk: `village-dusk`

```js
set: { name: 'village-dusk' }      // all parameters have defaults
crowd: { n: 9, seed: 31, x0: -11, x1: -2, z0: 22, z1: 25.2, stagger: 1.4, duration: 6,
         costume: [{ costume: 'peasant-tunic', w: 3 }, { costume: 'headscarf-dress', w: 3 }, 'hooded-cloak', 'merchant-robe'] },
cast: [{ animal: 'horse', name: 'horse', coat: 'grey', x: 0.45, z: 21, th: -Math.PI / 2,
         rider: { name: 'rider', costume: 'hooded-cloak', body: { height: 1.76 } },
         perf: [{ type: 'move', path: [[0.35, 14], [0.2, 9.5]], speed: 1.7, v0: 1.7, stop: false }] }, ...]
```

Parameters: `sunS` (0.33), `sunElev` (0.075), `cottages` (`[{x, z, w, d, h, rise, yaw, kind: 0 timber-framed | 1 stone |
2 tower, chim: local z of the chimney or null, lit: share of lit windows}]`, at most 12), `lane` (`{hw, amp, freq, rut}`),
`well` (`{x, z, r, h}` or false), `smoke` (true), `carts`, `stacks`, `fences` (`[[x0, z0, x1, z1]]`), `trees` (`[]`),
`tufts` (26).

- **What it is.** The camera looks down a muddy lane toward the low sun. The cottages, the well and the treeline are
  ray-cast in the world shader as convex solids (walls with gables, two thatch slabs with thick cut eaves, a stone
  chimney); timber frames (posts, sill, mid rail, wall plate, braces, king post) on limewashed daub over a stone
  plinth, or all stone; thatch in straw strokes with a cut, scalloped ridge and liggers, old thatch darker and mossy;
  windows lit warm at random. The right-hand cottages throw long shadows across the lane (a shadow ray against the
  cottages), so the sun reaches it only through the gaps, laid on in uneven strokes with brushed edges. Ruts and
  puddles mirror the sky and the cottages. Fences, a hay cart, hay ricks, the well's frame and the tufts are canvas
  and sort with the figures; chimney smoke is billowed shapes lit on the sun side.
- **pkStone, proven.** Every stone face uses it through the new `pkStoneK(q, id, detail, dk, lt, k)` (the kit's
  `pkStone` with its joints and tones scaled by `k`; here 2.4): at k = 1 the courses vanished on a wall in shade
  (`review/places2/village-r3/crop-stone.png` was taken after the change: courses, broken joints and toned stones
  read on the near stone cottage's gable). Also the plinths, chimneys, the well drum and the flagstones round it.
- **People behind the cottages are hidden.** The cottages are in the shader, so every canvas item would be drawn
  over them. Each cottage adds occluders to the near list (`PK.occlude`): the cottage cut into slices of camera
  depth (columns sampled every 0.4 m), each slice's screen hull added at its depth. The villagers come out from
  behind the left-hand cottage into the lane. Chimney smoke is erased by the silhouettes of nearer cottages.
- **Holds up:** at 475 px it is the same film as the beach: warm dusk sky in streaks, smoke as shapes, the lane
  leading to the sun, cottages that read as thatch and timber, the rider and the crowd. The low angle (shot 2)
  with the rider against the sun and the light bands on the lane is the best still.
- **Falls short:** the cottages' silhouettes are hard straight edges (stepped at full size); the daub walls are clean
  light areas at full size; in the second shot the light through the gaps is still a set of regular bands; the
  thatch is one brown mass at phone size; carts and ricks are simple. Trees in the middle distance were dropped:
  once the cottages hid their lower parts, the crowns above the roofs read as dark blobs. The JS draw is 34-49 ms
  a frame (the occluder hulls and fences), around the 40 ms guide.
- **Costumes:** the crowd in four period costumes (`CROWD.dress` picks their variants) reads in the wide; the rider in
  `hooded-cloak` on the grey reads. **Found:** a rider's `look` is the horse's head-aim function (`ro.look(R, horse)`),
  so `rider: { look: {...colours} }` throws; recolour a rider with the costume's default or a costume variant only.

## Space battle: `space-battle`

```js
set: { name: 'space-battle', battle: { ships: 7, fighters: 7, beams: 4, flak: 26, tracers: 8, debris: 40, wreck: true } }
```

Parameters: the hull's `R`, `zc`, `x0`, `x1`, `rails`, `anchor` (as `hull-orbit`), `sunX` (-0.42), `sunElev` (0.2),
`planetDown`, `planetR`, `battle` (counts and switches above).

- **What it is.** The `hull-orbit` layout (a capital ship's dorsal hull, the planet's curve, the sun on its limb), the
  hull plates painted with the kit (`pkGridK` keeping a quarter of the seams, `pkPasses`, soot streaks with `pkGrime`,
  scorch patches, `pkStepsC`). Above the crest the battle is painted on canvas, placed in world space far away
  (km) and clipped to the sky over the hull's silhouette: capital ships as side profiles (battleship, carrier,
  frigate) with a lit edge toward the sun, a lighter upper plane, panel bands and rows of lit ports; a carrier
  looming overhead; beams between the two lines with a hit flash; point-defence tracers; flak (a flash, then a dark
  puff); fighters on curved runs with trails; a broken frigate turning, fire along the break and venting debris;
  debris glinting. Glows go into the emit layer (they bloom). Everything is a pure function of time and seeds.
- **Holds up:** a wide that reads at once at 475 px: the fleet over the planet, the beams, the crew on the hull (a
  walk and a point, `space-suit`). The second shot (low, from the side) keeps the battle over their heads.
- **Round 3:** the hull outlines broken with the kit's `PK.rough` (seeded per ship), the beams laid as three brushed
  passes that wander a little across the line (the core broken in places), the wreck venting more and bigger dark
  billows (`review/places2/space-r3/`). The change is small at phone size.
- **Falls short:** the ships are flat 2D profiles turned in screen space: they don't change with the camera angle, and
  they look graphic (clean shapes and ruled beams), closer to a vector illustration than to the beach's gouache. The
  battle is far, so it is a backdrop only (nothing passes close). Suits are flat fills up close (as before).
- **Other space sets:** the painter is exported (`LIB.set('space-battle').paint(ctx, cam, st, t, o)`, `.emit(...)`,
  `.hullClip(cam, R, zc)`). `hull-orbit` gained an option `battle` (off by default; `true` or the battle's options),
  which adds one near item far away with the emit argument, as `space-battle`'s `near()` does; the scene names
  `uses: { sets: ['space-battle'] }` (check scene `scenes/_hull-battle.js`, still `review/places2/hull-battle/`).
  `moon-surface` and `alien-ruins` are not wired (their horizons are terrain, so the clip would need their own
  silhouette); the same few lines would do it with a clip of the sky above their ground.

## Sea storm with the sailing ship: `sea-storm` and the sailship's storm options

```js
let WV = null;
const waves = (x, z, t) => (WV || (WV = LIB.set('sea-storm').waves(1)))(x, z, t);   // the set's sea, for the ship
const ship = VEH.sailship({ x: -14, z: 62, th: 0.12, v0: 4.2, duration: 7, legs: [{ path: [[30, 67]], speed: 4.2, stop: false }],
  sails: 'storm', wind: 1.4, wake: 0, reflect: false, waves, pitchK: 1.15, rollK: 0.55, rollSpan: 6, spring: 0.2,
  grid: [8, 9], lantern: true, spray: 1, windDir: [0.98, 0.15], canvas: '#c8c0a8' });
set: { name: 'sea-storm', occludeTo: (cam) => cam.toCam(ship.x, 0, ship.z)[2] - 12 },
effects: [FX.make('rain', { intensity: 1, wind: 2.6, ... }), FX.make('lightning', { at: [150, 0, 520], strikes: [1.25, 3.9] })],
```

Set parameters: `moonS` (0.25), `moonElev` (0.17), `sea` (wave scale, 1), `wind` (`[x, z]`), `occludeTo` (a depth, or
`(cam) => depth`: things on the water deeper than the near swells are erased below their silhouette).

- **What it is.** Four long-crested swell trains (72, 41, 21 and 9.5 m, sharp crests and broad troughs, about 7 m from
  trough to crest) ray-marched in the shader; the same function in JS (`LIB.set('sea-storm').waves(scale)`, and the
  instance's `waves`). Dark water in stepped values, the swell faces a step lighter, the thin crests glowing green
  where the moon's gap is behind them, foam caps broken by the brush and faint streaks along the wind, the moon's
  glare in broken steps, spray filling the distance. Storm cloud in billowed banks that thin round the moon and
  silver at the edge; lightning lights cloud and sea (`uWx.w`). The camera rides the sea in the scene.
- **The sailship, brought up for this shot** (all options off by default; without them the ship is unchanged, checked
  pixel for pixel on `v7-boats`): it rides the set's waves (`waves`, with `pitchK`, `rollK`, `rollSpan`, `spring`),
  its waterline clip follows the sea at the hull's centre, `sails: 'storm'` sets close-reefed topsails and the storm
  jib and furls the rest as bundles on the yards, `grid` smooths the cloth (8 x 9), a foam collar breaks the clip's
  straight edge, spray is thrown off the bow when it buries itself (`spray`, blown along `windDir`), and `lantern`
  lights the stern lantern and cabin windows. The near swells hide the hull in the troughs (the set's occluder).
- **Holds up:** at 475 px a brig labouring in a night gale: huge swells, the ship pitching and heeling, rain and
  lightning. The low shot off the quarter (the ship heeled over, the lanterns lit, the near swell cutting the hull) is
  the stronger still; the spray only shows on the frames where the bow buries itself (round 1, frame 125).
- **Round 3:** the rain's overcast grade had turned the whole picture a cold, even grey; the rain now runs with
  `grade: false` (as on the neon street, gotcha 8), so the set's own night palette shows (a teal sea, moonlit sails,
  the moon through a torn gap), and the clouds' silver edges are wider and softer (they had read as thin white
  swirls). `review/places2/storm-r3/`.
- **Falls short:** the foam streaks still read a little as drawn lines at full size; the cloud is warped noise and
  still reads a little as swirls;
  the waterline clip is a flat plane at the hull's centre, so a pitched bow or stern can show a straight cut (the
  foam collar hides most of it); the sails are dull grey at night (no backlight to glow); the rigging is still
  hairlines up close. A flash frame (the strike's first frames) washes the whole picture pale. **No figures**: the
  storm shot has the ship only. A crew on deck needs either posed riders drawn by the sailship (as the motorbike's
  rider is) or a `ride` segment for cast actors; neither exists yet, so the brief's "figures doing a move" is not met
  for this place.

## First World War trench: `trench-ww1`

```js
set: { name: 'trench-ww1' }
const ladder = MOVES.places.ladder({ x: 0.6, z: 6 + 1.15 - 0.62, h: 2.95, lean: 0.55 });
cast: [{ name: 'climber', costume: 'tactical', look: khaki, items: [FILM.hold('rifle')],
         perf: M.seq(M.idle({ dur: 0.3 }), M.climbLadder({ ladder, rungs: 7 }), M.idle({ dur: 3, keep: true, sway: 0 })) }, ...]
// khaki = { camo: 'black', headgear: 'helmet', top: '#6b5f42', legs: '#62573c', vest: '#584e36', pouch: '#544a34', helmet: '#4e5040', ... }
effects: [FX.make('flare', { kind: 'para', at: [9, 34, 46], start: -3, dur: 14, intensity: 0.6 }), ...]
```

Parameters: `zc` (6, the trench's centre line), `hw` (1.15), `H` (2.3, the walls), `pp` (0.55, the parapet), `x0`, `x1`
(-12, 12: the traverses), `sunS`, `sunElev` (the dawn, behind the enemy lines, +z), `step`, `stepD` (the fire step),
`wire` (7), `stumps` (6). `ground(x, z)` is 0 in the bay and `H` outside.

- **What it is.** The earth is eight boxes ray-cast in the shader (floor, front and back earth, two traverses, fire
  step, parapet, parados): mud and puddles on the floor with a line of duckboards, timber revetment (planks between
  posts, `pkGridK`) below and sandbags above on the front wall, sandbags elsewhere: each bag a sack seen side on (its
  top arching down to the tied ends, its top catching the sky, its belly in shade, mud caked on, crevices broken by
  the brush). The parapet's shadow keeps the trench in shade; the low dawn reaches only the top edge. No-man's-land:
  churned mud, water-filled shell holes mirroring the dawn with a lit lip, mist lying in strokes (`pkHazeLayer`),
  wire on pickets and shattered stumps (canvas, clipped to the sky above the parapet's silhouette, so the parapet
  hides them from the trench). Parachute flares are the effects library's.
- **Holds up:** down the bay (shot 1) the trench reads at once: sandbag walls, revetment, duckboards, the men waiting
  with rifles. Over the parados (shot 2) the shell holes, wire and stumps under the flares, and the man on the ladder.
- **Last round:** the parachute flares' light washed the soldiers pale (they read as grey ghosts against the walls):
  the flares now give no light (`light: false`) and the trench has its own bounced sky light, so the men are dark
  shapes with warm rims, as on the beach.
- **Falls short:** the climb is slow: in 6.5 s he reaches the top rungs but does not go over (there is no move from
  a ladder onto the ground above; `climbLedge` was not chained). The soldiers are the tactical gear recoloured khaki
  (no period uniform: no time). The bay is a straight box with hard edges and a ruler-straight parapet top; the dawn
  is a flat beige-grey; seen down the bay, the ladder is edge-on (one pole).
- **Bug found and fixed on the way:** `pow(sin(x * 3.1416), k)` went NaN at the end of each bag (3.1416 > pi), and the
  bloom spread it into black squares (gotcha 5).

## Checks

See `PORT-NOTES.md`, "Places2-lab": the beach's 17 reference frames, `lab_stills_check.py all`, the sailship without
its new options (`v7-boats`), and determinism on the four new scenes.

## Time

By the clock: 17:30 start, reading to 17:34; the village 17:34-17:48 (4 rounds); the space battle 17:50-17:53
(2 rounds, a third at 18:24); the sea storm and the sailship 17:54-18:01 (2 rounds, a third at 18:21-18:23); the trench 18:01-18:09 (4 rounds); the checks
18:09-18:15; the catalog, the sheet, the `hull-orbit` battle option and the clips 18:15-18:19; a last trench round
(the flares' light off the figures, the trench's own bounce light) and its re-checks 18:19-18:21; the storm's and the
battle's third rounds with their re-checks 18:21-18:25; these notes.
