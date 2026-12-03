# The painter kit, and six weak places redone with it (painter-lab, 2026-11-25)

The brief is `brief.md`. Everything for this pass is in `review/painter/`. The sheet is `catalog/painter-sheet.png`
(half size: `catalog/painter-sheet-small.png`): each redone place before (the lab's still) and after, beside the beach
and the neon street. Porting notes: `PORT-NOTES.md`.

## The kit: `sets/_paint/set.js`

A plug-in like `costumes/_cloth.js`: it registers itself as the set `_paint` (the catalog skips names starting with
`_`), and a set loads it by naming it in `deps`. No core file changed.

```js
LIB.registerSet('my-place', {
  deps: { sets: ['_paint'] },
  create(set) {
    const PK = LIB.set('_paint');
    return {
      glsl: PK.glsl + MY_GLSL,               // the pk* GLSL helpers below, then the set's own shader
      near(add, st, cam) { ... PK.foliage(ctx, {...}) ... },   // the canvas helpers in any layer
      ...
    };
  },
});
```

Each piece went in when a real set needed it, in the order of the brief: the subway brought the surface calls and
the occluder, the jungle the foliage and the canvas shafts, the corridor the GLSL shaft, the pass the rock calls,
the casino the smoke layer. The one exception is `pkStone`: none of the six has masonry, so it is the walled
market's proven stone with the colours made arguments, put in for the next builders' medieval village. It compiles
in all six shaders (they all include the whole kit) but no still shows it yet: check one when it is first used.
All calls are pure functions of their inputs (no time sources), so frames stay deterministic.

### GLSL calls (in `PK.glsl`)

| call | what it paints | taken from |
| --- | --- | --- |
| `float pkStroke(vec2 q, vec2 len, float seed)` | a brush-stroke field 0..1: value noise stretched to strokes `len.x` by `len.y` metres | (new) |
| `vec3 pkPasses(vec3 alb, vec2 q, float amt, float seed)` | broad brush passes over an albedo: value +-`amt`, and warm and cool passes. Scale `q` to lay the strokes along the surface (long along a floor or a wall, short across) | walled-market `stoneAlb` |
| `float pkSteps(float x, float n, float wob, float soft)` | a value pushed into `n` painted steps; `wob` moves the edges (feed it `(pkStroke(...) - 0.5) * k`) | the beach's value grouping |
| `vec3 pkStepsC(vec3 L, float n, float wob, float soft, float k)` | the same for a light colour (hue kept, value stepped in a square-root scale); `k` blends smooth to stepped | (new) |
| `float pkPool(vec2 p, vec2 c, vec2 r, float brk, float seed)` | a pool of light with a brushed edge (0..1) | walled-market's brushed shadow edge |
| `float pkGrid(uv, cell, stag, w, aa, seed, out vec2 id)`, `pkGridK(..., keep, out id)` | a grid painted, not drawn: the joint mask is lost where the brush passed (`keep` = how much keeps its joints) and melts away below a pixel; `id` for per-cell tone | walled-market's broken joints |
| `float pkGrime(vec2 q, float foot, float streaks, float seed)` | a damp foot up to `foot` metres and streaks running down (0..1 darkening) | neon-street facade, walled-market |
| `vec3 pkStone(vec2 q, float id, float detail, vec3 dk, vec3 lt)` | painted stone in courses (walled-market's stone with the colours as arguments) | walled-market `stoneAlb` |
| `float pkShaft(ro, rd, tEnd, o, dir, r, len, seed)` | a light shaft as a shape: a beam with hard-ish brushed edges and streaks along it, fading from its source (0..1). Add `lightColour * k * pkShaft(...)`. `rd` and `tEnd` must match: `d` with the set's `depth`, or `dn` with a distance along `dn` | (new) |
| `float pkHazeLayer(ro, rd, tEnd, y, scale, seed)` | a layer of smoke or mist at height `y`, painted as long drifting strokes (0..1 density); light it yourself | (new) |
| `vec3 pkFg(vec3 col, float D, float near, float far, vec3 cool, float k)` | the foreground falls into cool shade | shore-dawn, walled-market `groundM` |

### Canvas calls (on `LIB.set('_paint')`)

| call | what it paints |
| --- | --- |
| `PK.foliage(ctx, { cx, cy, rx, ry, seed, clumps, lobes, flecks, dark, mid, lit, rim, rimA, lx, ly, alpha })` | a foliage mass: a soft halo, a dark body of lobed clumps, a mid value pushed toward the light, leaf flecks breaking the outline, and a rim crescent only on the clumps on the light side. `lx, ly` = the direction to the light as `st.lightAt(x, y, z)` gives it (`lx`, and `ly` up-positive); the call works in screen axes (y down), so inside a `cam.cardAt` card (y up) pass `ly: -Lt.ly` (`sets/jungle-river`, `drawCrown`) |
| `PK.shaftC(ctx, { x0, y0, x1, y1, w0, w1, rgb: 'r,g,b', alpha, streaks, seed })` | a light shaft on canvas: a tapered beam broken into streaks, fading from its top |
| `PK.rough(poly, seed, amp, levels)` | a broken outline: every edge split at a jittered point pushed in or out (a convex hull stops looking low-poly) |
| `PK.rockFace(ctx, { x0, y0, x1, y1, lx, cols: [dark, mid, lit], n, lean, seed, alpha, fissure, fw })` | painted rock inside the current clip: slanted slabs (a flat brush's planes) in three values, the light side lighter, stacked breaks and dark fissures |
| `PK.occlude(ctx, poly, holes)` | erases what the near layer already holds inside `poly` minus `holes`, so the world shader shows through. Added with `add.at(depth, ...)` it hides every near item deeper than that depth: a figure stepping through a doorway painted in the shader |
| `PK.massPath(cx, cy, rx, ry, n, seed, lobe)`, `PK.rng(seed)` | a lobed blob as a `Path2D`; a seeded random stream |

### How a set paints its surfaces with it

- **A wall, floor or ceiling** (GLSL): albedo, then `pkPasses` (strokes along the surface), `pkGridK` for any tiles,
  panels or flags (keep 0.1-0.3: a hint of the grid, never the whole grid), `pkGrime` for the foot and the streaks.
  Light it, then push the light through `pkStepsC(light, 5.0, (pkStroke(q, vec2(2.6, 0.22), s) - 0.5) * 0.3, 0.2,
  0.6)`: a few painted values with brushed edges instead of a smooth falloff. Keep the wobble small (0.3 steps);
  0.9 made camouflage blotches (subway round 3). Add pools under the lights with `pkPool` (stepped with `pkSteps(pool,
  2.0, 0.0, 0.4)`), and `pkFg` for the near floor.
- **Stone** (GLSL): `pkStone(q, faceSeed, detail, darkStone, lightStone)` with `detail` faded by distance.
- **Rock** (canvas): build the outline, `PK.rough(hull, seed, 0.2, 3)`, fill it with the rim (`SE.Paint.rim`), clip,
  then `PK.rockFace(...)` with the set's rock dark, mid and lit colours (`sets/pass-night`, `drawCrag`).
- **Foliage** (canvas): one `PK.foliage` per crown lump, coloured from the set's leaf palette mixed with its haze
  colour for distance; a canopy of big masses in the near layer frames the top of the shot (`sets/jungle-river`).
- **Light in the air**: in GLSL `pkShaft` from the window or gap along the light's direction, faded when the camera
  stands inside the beam (`sets/station-corridor`); on canvas `PK.shaftC` drawn in front of a dark mass, so it reads
  as a shape; smoke and mist as `pkHazeLayer` lit by the effect lights (`sets/casino-hall`).
- **People entering a thing painted in the shader** (a train, a doorway, a vehicle hold): `PK.occlude` the thing's
  face minus its opening at the face's depth (`sets/subway-station`, `near`).

## The six places

Rounds are counted as renders judged. Before and after stills: `review/painter/final/` (after) and the labs'
`stills/` (before); the working rounds are `review/painter/<place>-r<n>/`. After the first pass over all six
(`review/painter/final-round1/`, the sets as they were then in `review/painter/round1-sets/`), one more round went
over five of them, and last ones over the subway, the corridor and the moon (`review/painter/round2-sets/` holds
those three sets as they were before their last round); the side-by-sides are `review/painter/ab-subway-casino.png` and `ab-jungle-corr-moon.png` (left
round 1, right round 2). All six are kept: each is better than the old set (the old ones are in
`review/painter/orig/`).

### Subway (`subway-station`, `scenes/subway-arrival.js`): redone, kept (10 rounds)

- **Changed.** Tiles through `pkGridK` (joints kept on about a quarter of the walls and an eighth of the pillars),
  `pkPasses`, a band and a dado with brushed edges, `pkGrime`; the strips' light in painted steps (`pkStepsC`), the
  upper walls sinking into the dark; each tube fitting throws a scallop of light down the walls (a rhythm of pools,
  not an even wash); soft oval pools under each tube on the floor; the pillars' rounded corners catch the
  strips as a broken bright stroke, with a dark foot; cross beams over the pillar lines; brushed steel on the train;
  the train's windows throw patches of light on the platform and mirror in the polished floor as soft strokes;
  lit dust in the air; soot from the trains streaking the upper wall over the track; the wall across the track a
  value step darker than the platform side, so it recedes and the train's windows lead.
- **Boarding.** The train now runs `gap` (new parameter, 0.1 m) off the platform edge instead of mid-track 1.45 m out
  (`gap: null` restores the old line); its door sills are at platform height; around each open door the train's side
  is a `PK.occlude` at its own depth, so a figure that steps in past the side is hidden by the car's wall and seen
  only through the doorway. The scene is 8 s: the man in the coat steps in and turns into the car, the woman in the
  red jacket (moved from the far door, which is off frame, to the same door) follows him on. Frames 178 and 186
  (`review/painter/subway-door-crop.png`: at 186 the car's door leaf covers the side of the man inside).
- **Holds up:** the boarding reads at 475 px; the pillar is a shape, not a tile grid; the warm spill from the train
  leads the eye.
- **Falls short:** the station band and the lower cream wall still read clean; the strips are hard ruled lines. The occluder works per item: a whole figure switches to "inside" when its root crosses the side's plane
  (fine through a doorway; a figure straddling the wall would cut).
- Round 3 regressed (the stepped light's wobble at 0.9 steps made camouflage blotches on walls and floor), fixed in
  round 4; round 5's floor pools were lobed blotches, softened to ovals in round 8; round 9 added the soot
  (`review/painter/ab-round3.png`, left before, right after); round 10 pushed the far wall back
  (`review/painter/ab-subway-r10.png`: top left round 9, top right round 10, under them the beach and the neon
  street).

### Jungle (`jungle-river`, `scenes/jungle-dawn.js`): redone, kept (5 rounds)

- **Changed.** Every crown lump is a `PK.foliage` mass (six clumps, a mid value, flecks, a rim only on the light
  side) instead of one smooth blob; 22 more trees and 34 undergrowth masses fill the far bank (their own rng, so
  the original dressing is unchanged; the sun's gap kept open); a canopy over the near bank (two trunks with
  branches and 13 hanging leaf masses, near layer) frames the top of the shot; the shafts are `PK.shaftC` at five
  times the old strength, drawn in front of the bank's trees. New parameters: `dense` (true) and `canopy` (a list,
  or false).
- **Holds up:** it reads as dense jungle seen from under the canopy; the crowns are painted masses with broken edges;
  the shafts show as slanted streaks against the dark trees.
- **Falls short:** the palette is a muddy green-grey next to the beach's warm dawn; at full size the near canopy's
  rims still read a little as curly outlines; the JS draw is 57-95 ms a frame (over the 40 ms guide: about 80
  foliage masses).
- Round 1 was a kit bug (the rim's `destination-out` erased the mass under it: pale see-through crowns); round 2
  rimmed every lump (cabbage scribbles); round 3 kept only the light side; round 5 gave the masses a warm side (the
  sun through the leaves) and washed them to a pale mid-grey: reverted to round 4.

### Station corridor (`station-corridor`, `scenes/space-corridor.js`): redone, kept, modest (6 rounds)

- **Changed.** `pkPasses` on deck, ceiling, walls and frames; a worn bright lane down the deck; grime rising and
  streaks running down the walls; paint rubbed bright along the handrail and the seams; the sun's beam through the
  bay window as a shape in the air (`pkShaft`), faded when the camera stands inside it (the reverse shot); dry-brush
  scumbles of the window's light on the deck and walls near the window; the deck's and walls' panel seams lost in
  places instead of ruled.
- **Holds up:** the beam gives the shot down the corridor a painted light shape; the walls are no longer one flat
  tone.
- **Falls short:** at phone size it still reads as clean panels and clean frames: the change is real but small. The
  frames' straight silhouettes are what reads as a game render, and the kit doesn't touch silhouettes in GLSL.
- Round 2's beam washed the whole reverse shot beige (the camera was inside it); round 3 fades it. Round 6 darkened
  the frames' faces toward the camera (backlit shapes): no visible gain, reverted.

### Snowy pass rocks (`pass-night`, `scenes/pass-blizzard.js`): redone, kept (1 round)

- **Changed.** The crags' outline is the hull broken by `PK.rough` (three levels), so it no longer reads low-poly;
  the face is `PK.rockFace` (slanted slabs in three values with fissures) instead of five random facets; the snow
  cap has a broken lower edge.
- **Holds up:** the walls read as cliff faces with vertical planes and jagged tops, at 475 px and full size.
- **Falls short:** one recipe on every crag (they look alike); the near boulders still read faceted.

### Casino (`casino-hall`, `scenes/casino-night.js`): redone, kept (3 rounds)

- **Changed.** The gilt catches the light only in strokes; `pkPasses` and smoke-darkened upper walls; heavy drapes
  (folds in three values) over every other bay of the left wall break the symmetric grid; the carpet's lattice only
  hinted; the coffered ceiling a dark mass (beams the colour of the coffers, a gilt lip catching the light only in
  strokes); the light in painted steps; the sconces throw stepped pools
  on the wall; cigar smoke hangs in two layers under the chandeliers (`pkHazeLayer`, lit by them).
- **The crowd moves:** five guests stroll (`g2`, `g4`, `g5`, `g9`, `g10`), one turns to watch the hero pass (`g1`),
  two pairs talk and listen (`g7`/`g8`, `g3`/`g6`).
- **Holds up:** the smoke and the drapes give the room depth and break its symmetry; the crowd is alive in the wide.
- **Falls short:** the right wall's panels are still clean rectangles; the tables are the lab's flat ellipses;
  `talk` is below the bar for a lead (fine in the background, as here).

### Moon (`moon-surface`, `scenes/moon-walk.js`): redone, kept, modest (4 rounds)

- **Changed.** Ground: stronger strokes, warm and cool passes laid across the view, a glare path toward the low sun
  in broken horizontal strokes, the lit sides of swells warm and their shadow sides cool, long lighter and darker
  bands across the mid plain (made bolder in round 4, `review/painter/ab-moon-r4.png`). Planet: soft coasts and
  cloud bands drawn along the winds, the land muted under the air, the light turning round the globe in stepped
  planes with a brushed terminator, an ocean glint, the air thickening toward the lit limb.
- **Holds up:** the planet reads as a globe, not a sticker (`review/painter/moon-r1/earth-ab.png`); the ground's
  strokes show in the near plain.
- **Falls short:** the far plain is still one flat band; up close the planet's clouds are a little smeary.

## Clips

`clips/subway-arrival.mp4` (8 s: the train comes in, the doors open, the two board) and `clips/casino-night.mp4`
(5 s: the guests stroll, turn and talk), and `clips/moon-walk.mp4` re-made with the new ground and planet (the
space lab's is kept as `review/painter/orig/moon-walk-before.mp4`). `make_clip.py`'s frame-difference check finds
one spike in each, at the cut (frame 63; the moon's at 96); no pops at the doors.

## Checks

`sh review/painter/checks.sh` (log `review/painter/checks-log.txt`; details in `PORT-NOTES.md`):
- the beach's 17 reference frames are bit-identical to `review/beach-port/before`;
- `lab_stills_check.py all`: the 13 stills of places not redone are bit-identical; the five redone places' own stills
  differ, on purpose (`moon-walk-f0160`, `jungle-dawn-f0100`, `pass-blizzard-f0100`, `subway-arrival-f0125`,
  `casino-night-f0110`);
- determinism, 0 pixels in both orders: `subway-arrival 160`, `jungle-dawn 60`, `space-corridor 60`,
  `pass-blizzard 60`, `casino-night 60`, `moon-walk 100`.

## Time

By the clock: 16:31 to 16:52 for the kit and the first pass over all six (subway 16:33-16:40, jungle 16:40-16:45,
corridor 16:45-16:47, pass 16:47-16:49, casino 16:49-16:50, moon 16:50-16:52); the checks 16:55-17:00; a second
round 17:00-17:03; the final checks 17:03-17:09; the catalog, the sheet and the clips to 17:12; a third round on
the subway and the corridor 17:12-17:17, the moon's plain 17:19-17:21 and the subway's far wall 17:22-17:23 (each
re-checked); these notes.
