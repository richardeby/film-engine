# Places: editable stages for flat people

Ten original 1280×720 places, each with day, dusk and night palettes, deterministic ambient movement, an open performance floor, and independently selectable furnishings. No text, logos or faces are drawn by the places. The classroom board is blank. Shop signs are shapes and screens are glows. `labels` is accepted and has no drawing effect.

The current manifest includes this pack. Job46 leaves the manifest, library index and FIGURE source unchanged. Browser rendering and artistic approval are pending; the Node proof checks drawing commands and geometry, not pixels.

## Call and composition

```js
const place = EXPLAIN.placeScrapyard; // also EXPLAIN.pieces.placeScrapyard
const V = {ox: 0, oy: 0, s: 1}; // identity: marks below are already screen coordinates
const o = {p: 1, t: 2, time: 'day', seed: 42};

place.draw(ctx, V, {...o, layer: 'back'});
const m = place.marks(V, o).sorting;
if (window.FIGURE && EXPLAIN.mover) {
  EXPLAIN.mover.draw(ctx, V, {
    x: m.x, y: m.y, height: m.height, view: 'front', facing: m.facing,
    cast: 'builder', move: 'sortline', t: o.t, labels: false
  });
}
place.draw(ctx, V, {...o, layer: 'front'});
```

`layer:'all'` is the default and is exactly back followed by front, with no people between. Use the same view, time, build, seed, colours and layout on both passes. The place supplies its own floor and colour world; `FLAT.ground` may sit underneath it, especially during assembly. The showcase uses the kit ground with each place's palette, then paints the place over it.

| Option | Behaviour |
| --- | --- |
| `p=1` | Clamped build; parts fade and settle in painter order, far to foreground. No paint at zero. |
| `t=0` | Seconds; stateless ambient motion. Negative and nonmonotonic times work. |
| `time='day'` | `day`, `dusk` or `night`. Unknown values use day. |
| `alpha=1` | Clamped multiplier; preserves the caller's canvas state. |
| `labels` | Accepted; no text in either state. |
| `highlight` | Top-level part ID, array of IDs, `true`, or positive number. Lightens the selected base material. For nested selection and the kit outline use `parts[id].highlight`. |
| `colors={}` | Exact part ID → CSS colour. Six-digit hex preserves the material's light/dark variations. Other CSS colours render without derived variations. Recolours the part's primary material; explicitly coloured children retain their own materials. |
| `layout={}` | Exact part ID → `false` omits the part and descendants. `true` or an absent key shows it. All parts are enabled by default. |
| `seed=42` | Seeded dust/gravel layout and distant traffic phase. No frame history, clocks or unseeded randomness. |
| `layer='all'` | `back`, `front`, `all`. The floor is in back. Foreground parts are listed below. |
| `parts`, `only`, `except` | Native EXPLAIN.parts controls, including independent build, hide, fade, translation, scale, rotation and screen-space pivots. |

All theme colours live in the `PALETTES` table at the top of each place file; outdoor `keySide:-1` also aligns material rims and contact shadows with the upper-right sun. `piece.palettes` exposes that same table for surrounding scene colours. `_helpers.js` contains geometry, shaded material helpers and the shared floor convention. No images, fonts, network assets or extra dependencies are required.

## Floor, scale and marks

The back wall meets the floor at design y=430. The floor extends to y=720. This is a shallow stage view, not a metric camera or a collision simulator.

Every `marks(V,o)` result is a map of `{x,y,height,depth,facing}`:

- `x,y` are screen-pixel **floor contacts**, including named furnishing locations. `counter` and `desk` do not mean tabletop coordinates.
- `height` is the nominal screen height of a 1.75 m standing person: `(180 + .38 * (designY - 430)) * V.s`.
- `depth` is `(720 - designY) * V.s`; larger is farther. Paint people in descending depth order.
- `facing` is `1` (right) or `-1` (left), ready for FIGURE's `dir`.
- Every place includes `center` (640,610), `left` (300,590), `right` (980,590), and `back` (640,475), in design units before mapping through V.

Marks are identical at every `t`, build, time of day, seed and layout. They identify authored staging positions; arbitrary `parts` transforms do **not** move the marks. When rearranging furniture, choose new actor floor coordinates deliberately. Furniture is not collision geometry. `meta.marks` lists all mark names; `meta.floor`, `meta.design`, `meta.parts` and `meta.front` expose the common floor, size, top-level IDs and foreground IDs.

## Places and parts

Every place has `far`, `wall`, `floor`, and `air`. `air` is low-opacity drifting dust. Outdoor `far` also contains `far/horizon`. All remaining top-level parts and additional marks are listed below. The full nested inventory, floor coordinates, paint counts and source hashes are in the successful proof receipt.

| Piece | Additional top-level parts | Additional floor marks | Front layer |
| --- | --- | --- | --- |
| `placeScrapyard` | `shed`, `fence`, `copper`, `aluminium`, `steel`, `bins`, `table`, `crane`, `forklift`, `scale`, `lamps`, `foreground`, `mixedScrap`, `scaleHouse`, `copperGaylord`, `brassGaylord`, `rollOff`, `oilStains` | `sorting`, `scale`, `forklift`, `copper` | `foreground` |
| `placeStreet` | `traffic`, `shopLeft`, `shopRight`, `door`, `awning`, `lamps`, `bench`, `planters`, `curb`, `drain`, `cycleStand`, `deliveryCrates` | `shop`, `door`, `bench` | `curb` |
| `placeKitchen` | `window`, `cabinets`, `counter`, `sink`, `fridge`, `stove`, `shelves`, `kettle`, `pendants`, `plants`, `island`, `prepBoard`, `utensilCrock`, `teaTowel` | `counter`, `sink`, `stove` | `island` |
| `placeClassroom` | `windows`, `board`, `door`, `shelves`, `desk`, `chairs`, `fan`, `lights`, `frontDesks`, `pencilPot`, `coatHooks`, `clock` | `board`, `teacher`, `desk` | `frontDesks` |
| `placeGym` | `windows`, `mirror`, `rack`, `weights`, `cable`, `treadmill`, `bench`, `fan`, `lights`, `foreground`, `chalkBucket`, `benchTowel`, `waterBottle` | `rack`, `machine`, `bench` | `foreground` |
| `placeStage` | `curtains`, `truss`, `lights`, `speakers`, `drums`, `microphone`, `monitors`, `pit`, `cableRuns`, `spikeTape`, `roadCase` | `microphone`, `drums`, `wing`, `pit` | `monitors`, `pit` |
| `placeOffice` | `windows`, `partitions`, `desks`, `screens`, `chairs`, `shelves`, `plants`, `lamps`, `frontDesk`, `keyboards`, `cableTrays`, `folders` | `desk`, `meeting`, `window` | `frontDesk` |
| `placeLab` | `windows`, `shelves`, `hood`, `benches`, `glassware`, `microscope`, `sink`, `lights`, `frontBench`, `pipetteRack`, `washBottle`, `hoodStatus` | `bench`, `hood`, `sink` | `frontBench` |
| `placeLivingroom` | `window`, `curtains`, `art`, `rug`, `sofa`, `shelves`, `plants`, `lamp`, `table`, `throw`, `slippers`, `recordPlayer` | `sofa`, `window`, `table` | `table` |
| `placeWarehouse` | `yard`, `door`, `racks`, `boxes`, `jack`, `lights`, `fan`, `foreground`, `strapping`, `dockChain`, `safetyCylinder` | `rack`, `loading`, `pallet`, `jack` | `foreground` |

The scrapyard now centres on a large mixed scrap mound with offcuts, a wheel, radiator and bent pipe. Separate copper coils/pipes, aluminium sheets/extrusions and steel beams/gears remain. Copper and brass gaylords, a ribbed roll-off container, truck-scale deck and scale house, and coloured oil stains establish the working yard. The small shed, mesh fence, wheeled bins, sorting tools and forklift remain. `crane/hook` retains its original ID but now draws the material handler's rotator and four-tine grapple, with calm sway, lift and opening motion; the cab is raised. Nested examples include `copper/coils`, `table/tools`, `forklift/body`, `forklift/cage`, `forklift/forks`, `forklift/wheels`, `crane/hook` and `scale/display`.

Other nested examples: `board/surface`, `awning/stripe-0`, `kettle/steam`, `rack/barbell`, `weights/dumbbell-0`, `lights/spot-0`, `screens/monitor-0`, `hood/chamber`, `sofa/cushions`, and `racks/bay-0/level-0/box-0`. IDs identify semantic objects and stay stable across all tested times, views and builds. Layout exclusions intentionally omit their IDs from capture.

Ambient movement now reads over a few seconds: a swaying/opening scrapyard grapple; distant street traffic; kettle steam; classroom/gym/warehouse fans; wider, slow stage-light drift; office screen brightness and coffee steam; a breathing lab hood indicator; living-room cup steam. Window panes contain a hazy roofline and gently moving leaf silhouettes. Dust has a larger drift and brighter warm flecks. `air:false` removes dust. Disable the relevant part, or hold `t` fixed, to freeze/remove other movement.

## Rearrange, recolour and select

```js
const yard = EXPLAIN.placeScrapyard;
yard.draw(ctx, V, {
  p: 1, t: 2, time: 'dusk',
  colors: {forklift: '#e5a83c', 'forklift/cage': '#5f8081'},
  layout: {crane: false, air: false},
  parts: {forklift: {dx: -80, dy: 8, scale: .9}}
});

// Build just the forks even with the whole place at zero.
yard.draw(ctx, V, {
  p: 0, only: ['forklift/forks'],
  parts: {'forklift/forks': {p: 1, dx: 40, rotate: .08}}
});

const inventory = EXPLAIN.parts.list('placeWarehouse', V, {p: 1});
// Or capture with EXPLAIN.parts.capture(c => yard.draw(c,V,{p:1})).
```

Use identity outer transforms for native screen-pixel part editing; put the scene's placement in V. As in PARTS.md, capture describes available drawing geometry rather than visible-pixel segmentation. Bounds include light pools and other owned decoration. No `parts.clip` fallback is used.

## Load order and showcase

Prerequisites already in the engine: `explain/flat.js`, `explain/film.js`, `explain/parts.js`.

Add these scripts in this order:

```text
explain/pieces/places/_helpers.js
explain/pieces/places/scrapyard.js
explain/pieces/places/street.js
explain/pieces/places/kitchen.js
explain/pieces/places/classroom.js
explain/pieces/places/gym.js
explain/pieces/places/stage.js
explain/pieces/places/office.js
explain/pieces/places/lab.js
explain/pieces/places/livingroom.js
explain/pieces/places/warehouse.js
```

Then load `scenes/_assets-places.js` as the review scene. `assets/places/showcase.json` enumerates 20 stills at 24 fps: day/night pairs in the above order. Every frame uses `t=1.25`, `seed=42`, `p=1`. The showcase writes no captions into the artwork; names are in its frame catalogue. When both `window.FIGURE` and `EXPLAIN.mover` are loaded, it draws two or three varied people from `FIGURE.CAST`, sorted far to near, between the back/front passes. It uses the mover's default FLAT look, exact authored floor marks, and no captions. Missing FIGURE or mover draws the places alone. Missing optional activity moves fall back to `idle`; `idle` must be loaded. The scene never loads dependencies itself.

For a standalone proof, load `scenes/musicvideo/figure.js`, the five moves `idle`, `sortline`, `stirpot`, `squat`, `talkhands` from `scenes/musicvideo/moves/`, then `explain/pieces/movers/_helpers.js` and `explain/pieces/movers/mover.js`. The normal manifest already supplies movers; do not duplicate it.

The scrapyard uses builder/sorting and grandpa/idle; street uses student, grandpa and runner/idle; kitchen uses cook/stirring and grandpa/idle; classroom uses scientist/talking, student and kid1/idle; gym uses runner/squat and builder/idle; stage uses dj/talking and student/idle; office uses student/idle and grandpa/talking; lab uses scientist and nurse/idle; living room uses grandpa and kid2/idle; warehouse uses builder and cook/idle. Sorting and stirring bring their own authored move props. Their placement and overlap still need the browser review. The squat still samples beat .56 so the lowered pose is visible.

## Lighting and detail
Every file retains its `PALETTES` table as the retuning surface. Added `rim`, `shade`,
`shadow` and `haze` entries control warm highlights, cool material shading, coloured
contact shadows and atmospheric distance. New objects also have explicit palette keys.
Day palettes have stronger saturation and cooler backgrounds. Big panels use a three-stop
warm-to-cool gradient and a thin lit-edge highlight. Floor light pools and projected window
light are authored in the `H.base(...)` call in each place; stronger dusk/night glows and
soft floor reflections follow the fixture locations. Window views now have hazy rooflines
and moving leaf silhouettes. Existing front furniture is darker and uses a subtle 0.65 px
canvas blur; this remains confined to its saved canvas state and the `front` pass.
The Node command recorder does not establish the appearance of that blur.

| Place | Light, floor and new detail parts |
| --- | --- |
| Scrapyard | Amber upper-right sunlight / mast light against cool blue distance; jointed, gritty concrete. Added `mixedScrap` (`offcuts`, `recognisable`), `scaleHouse`, `copperGaylord`, `brassGaylord` (`fittings`), `rollOff`, `oilStains`. Raised handler cab and four-tine grapple within existing crane IDs; expanded truck-scale geometry within `scale`. |
| Street | Warm shop/lantern light against a cool skyline; textured paving and night reflections. Added `drain`, `cycleStand` (with bicycle), `deliveryCrates`. |
| Kitchen | Window sun from left plus amber pendant pools, richer green cabinetry and tiled floor. Added `prepBoard`, `utensilCrock`, `teaTowel`. |
| Classroom | Left window sun plus ceiling-strip pools; ochre tile and teal furnishings. Added `pencilPot`, `coatHooks` (with school bag), `clock` (ticks only). |
| Gym | Cool teal room, warm rack highlights, ceiling pools and rubber tile texture. Added `chalkBucket`, `benchTowel`, `waterBottle`. |
| Stage | Stronger amber/magenta moving rig beams and source halos, wood deck with grazing light. Added `cableRuns`, `spikeTape`, `roadCase`. |
| Office | Cool window bays, warm pendant pools and coral partitions; carpet flecks/seams. Added `keyboards`, `cableTrays`, `folders`. |
| Lab | Cyan window depth, warm ceiling pools and hood glow; tiled floor. Added `pipetteRack`, `washBottle`, `hoodStatus` (animated indicator). |
| Living room | Left window light and amber standing lamp; richer rose upholstery, shaded rug and wood grain. Added `throw`, `slippers`, `recordPlayer`. |
| Warehouse | Cool loading-door distance, warm hanging-fixture pools, concrete joints and wear. Added `strapping`, `dockChain`, `safetyCylinder`. |

Added IDs are optional using the existing `layout`, `only`, `except` and `parts` controls.
No raster assets or dependencies were added. The per-place API, determinism and
`all = back + front` composition contract are unchanged. For arbitrary V, use design
coordinates for mover options or map screen marks back through V first.

## Floor adapter and additive marks

Every place now exposes `floor(V,o)`, derived from exactly the height law used by
`marks(V,o)`. It returns:

- `toFloor([screenX,screenY]) -> [xMetres,depthMetres]`.
- `fromFloor([xMetres,depthMetres]) -> [screenX,screenY]`.
- `height(depthMetres) -> nominal screen height` for a 1.75 m person.
- `metres:1.75`, the nominal person height.

Metric x is zero at design x=640. Metric depth is zero on the front floor line
(y=720), increasing away from the viewer. Let `h0=290.2` and `camera=1.75/.38`.
At design y, `h=180+.38*(y-430)`, x metres is `(x-640)*1.75/h`, and depth metres
is `camera*(h0/h-1)`. Inverse height is `h0/(1+depth/camera)` before view scaling.
These mappings round-trip continuously. The map rejects points beyond the perspective
horizon. It is a consistent shallow-stage metric convention, not surveyed room dimensions.
Existing mark `depth` remains its original screen-pixel depth; floor `depthMetres` is distinct.

All original marks and part IDs are unchanged. Additions are:

| Place | New design contacts `[x,y,facing]` |
| --- | --- |
| Classroom | `entrance`, `door`: `[1143,465,-1]`; `studentLeft`: `[239,700,1]`; `studentRight`: `[1011,700,-1]` |
| Warehouse | `entrance`, `door`: `[641,482,1]` (loading doorway) |
| Street | `entrance`, `doorLeft`: `[417,477,1]`; `doorRight`: `[866,481,-1]`; the original `door` is retained exactly |
| Office | `entrance`, `door`: `[1230,580,-1]` |
| Scrapyard, kitchen, gym, stage, lab, living room | `entrance`: `[80,660,1]` |

The office drawing has no explicit room-door geometry: its door mark names the right-side
entry lane. The kitchen has cabinet/fridge doors but no room doorway, so only entrance is
added. Classroom student marks place the two sitters behind the existing front desks;
artistic placement is pending visual review. No drawing commands or furniture changed.

Use `mover.draw(ctx,V,{place:{piece:'placeClassroom',V:roomV,o},at:{mark:'entrance'},
track:[{move:'walk',to:{mark:'board'},beats:8},{hold:20}],t})`. Place mode maps array
clip destinations in the place's design coordinates, and owns nominal height continuously.
Use `props:'held'` to omit move-provided floor/body furniture.

