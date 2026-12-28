# Earth science asset pack

Eight reusable Canvas2D pieces, built for the existing flat explainer kit. This
is an asset pack and a still-review page, **not a narrated film**. All work is
inside `earth-lab`. No network, installs, browser, app control or raster renders
were used. Facts and limitations are recorded in [FACTS-EARTH.md](FACTS-EARTH.md).

## Loading and common call

The nine new entries in `explain/_manifest.js` follow every existing entry:
`explain/pieces/earth/_helpers.js` first, then the eight pieces below. Each piece
registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.

```js
EXPLAIN.earthLayers.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1, t: 2.5, labels: true, highlight: 'mantle', mode: 'structure'
});
```

`V` maps design pixels to screen: `screen = origin + design * s`. The design
space is 1280 × 720; `V` may be omitted for identity. A compatible kit view is
`FLAT.view(640, 360, 1)`. To compose a smaller asset, change `V`; labels scale
with the piece, so keep a readable display size or provide your own full-size
callouts with `labels:false`. Pieces draw no background and preserve the
caller's Canvas state. The showcase supplies `FLAT.ground`.

| Option | Default | Meaning |
|---|---|---|
| `p` | `1` | Build progress, clamped 0–1. At 0 nothing draws; staggered opacity and a small eased overshoot build structures, routes and text. Build is presentation, not geological evolution. |
| `t` | `0` | Seconds; controls deterministic material/energy markers, wave displacement and secondary motion. Scrubbing does not depend on earlier frames. |
| `labels` | `true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list selects helper label IDs. |
| `highlight` | none | One semantic ID, or an object such as `{mantle:0.7, crust:1}`. Values 0–1 blend the selected part/path toward coral. Highlights are emphasis, not physical changes. |
| `alpha` | `1` | Whole-piece opacity, clamped 0–1. |
| `mode` | first mode listed below | Selects a complete view. Unknown modes fall back to the default; invalid numeric common options use defaults. |

At native size all labels and explanatory notes are 36 px; titles are 44 px.
No narration, fonts, images, fetches, timers or other new dependencies are used.
No modification of `flat.js`, `film.js` or pre-existing pieces is needed.

## Pieces and states

| File / call | Modes and showcase frames | States, scope and limits |
|---|---|---|
| `explain/pieces/earth/layers.js` — `EXPLAIN.earthLayers.draw(ctx,V,o)` | `structure` (0), `temperature` (1) | Four concentric layers with depth or temperature callouts. IDs: `crust`, `mantle`, `outerCore`, `innerCore`. `anchor(name,V)` returns the same leader anchor; unknown names return the centre. `depthsKm` exposes the three documented depth references. Core radii are proportional; crust is enlarged. No continuous temperature profile, chemistry or mechanical-layer model. |
| `explain/pieces/earth/tectonics.js` — `EXPLAIN.plateTectonics.draw(ctx,V,o)` | `creation` = divergent/subduction (2); `collision` = mountains/transform (3). Also `divergent`, `subduction`, `mountains`, `transform` as single left-panel views. | IDs: the four boundary names, `convection`, `magma`, `melt`; label IDs also `newCrust`, `slab`, `thickening`, `fault`. Material arrows indicate direction; they do not accumulate displaced geometry. Single views leave the right panel clear for composition. Transform is explicitly map view; the others are vertical sections. No geodynamic solver, real plate rates or actual world plate map. |
| `explain/pieces/earth/volcano.js` — `EXPLAIN.volcano.draw(ctx,V,o)` | `section` (4), `types` (5) | IDs: `chamber`, `conduit`, `vent`, `crater`, `layers`, `shield`, `stratovolcano`, `cinderCone`. Type-description labels append `Shape` to each type ID. `anchor(name,V)` exposes section anchors. Magma markers rise through a stationary conduit. Schematic storage and exaggerated profiles; no eruption or hazard simulation, actual chemistry, or scale comparison. |
| `explain/pieces/earth/earthquake.js` — `EXPLAIN.earthquake.draw(ctx,V,o)` | `fault` (6), `shadow` (7) | Adds `waveAge:0..1`; default is `mod(t/4,1)`. Controls the local expanding wavefront snapshot independently of `t`. IDs: `fault`, `focus`, `epicentre`, `pWave`, `sWave`, `outerCore`, `shadow`, `source`; strip captions use `pWaveDirection`, `sWaveDirection`. P particles oscillate parallel to propagation, S particles transverse. Direct S rays stay outside the outer core. No ray tracing, travel times, P shadow zone, converted phases or quantitative wave speeds. |
| `explain/pieces/earth/rock-cycle.js` — `EXPLAIN.rockCycle.draw(ctx,V,o)` | `cycle` (8), `pathways` (9) | IDs: `magma`, `igneous`, `sediments`, `sedimentary`, `metamorphic`, `cooling`, `weathering`, `burial`, `metamorphism`, `melting`. Alternate inputs: `exposure`, `anyRock`, `preExisting`. One example route plus three alternative-process lanes; no required sequence, rock classification catalogue or timescale. |
| `explain/pieces/earth/water-cycle.js` — `EXPLAIN.waterCycle.draw(ctx,V,o)` | `surface` (10), `groundwater` (11) | IDs: `evaporation`, `transpiration`, `condensation`, `precipitation`, `runoff`, `infiltration`, `percolation`, `waterTable`, `groundwater`, `discharge`. Surface and pore-water cross-sections with moving directional markers. No catchment budget, numerical hydrology, real aquifer, glaciers or ocean currents. |
| `explain/pieces/earth/carbon-cycle.js` — `EXPLAIN.carbonCycle.draw(ctx,V,o)` | `stocks` (12), `flows` (13) | Reservoir IDs: `atmosphere`, `land`, `soils`, `ocean`, `fossil`, `unit`; flows: `photosynthesis`, `respiration`, `exchange`, `combustion`, `burial`. Approximate preindustrial stocks and broad gross natural-flow ranges use explicit units. Fossil burning is an added human pathway, with no purported current rate. Not a balanced budget, a current inventory, proportional chart or future projection. |
| `explain/pieces/earth/weather-climate.js` — `EXPLAIN.weatherClimate.draw(ctx,V,o)` | `weather` (14), `greenhouse` (15) | Weather IDs: `coldFront`, `warmFront`, `high`, `low`, `warmLift`; callout IDs append `Lift` to each front and `Air` to pressure. Energy IDs: `sunlight`, `surface`, `infrared`, `gases`, `downward`, `escape`. Weather panels use vertical sections without rotation. Greenhouse arrows distinguish incoming sunlight, surface infrared, absorption, upward/downward re-emission and direct escape. No forecast, climate time-series, scattering budget or radiative transfer calculation. |

All pieces can be used in different scenes, cropped or transformed with `V`,
highlighted part by part and driven from any timeline. Numerical facts are not
arbitrary decoration: replacing them requires updating the facts record.

## Shared helpers for composition

`EXPLAIN.earthKit` belongs only to this pack. `part` supplies staged build-on;
`label`/`call` delegate to FLAT; `flow` supplies arrows and traveling dots;
`box`, `disk`, `ellipse`, `poly`, `line`, `tree` and `cloud` are simple shapes.
`flow` uses ordinary dots for matter; only `energy:true` adds a soft glow.

`earthKit.graph(ctx,o,nodes,edges)` is a domain-independent node/flow primitive
used for rocks and carbon. A node is
`{id,x,y,w,h,lines:[...],color}`. An edge is
`{id,pts:[[x,y],...],color,text,lx,ly,align}`; with `at:[x,y]` it uses a FLAT
callout, optionally `side` and `sub`. It also accepts flow options `smooth`,
`count`, `speed` and `energy`. Coordinates and text are supplied by callers;
automatic graph layout, text wrapping and quantitative flow-width scaling are
not provided. `H.options(o)` normalizes the common option defaults before using
these lower-level helpers.

## Review handoff

- Scene: `scenes/_assets-earth.js`. `explain:true`, 24 fps, duration `16/24`.
- Frame list: `assets/earth/showcase.json`, exactly frames 0–15 in scene order.
- Render these as **stills**, not as a 0.67-second movie. Each frame fixes its
  own `t` and shows fully built geometry, labels and a useful animation phase.
- Claude still needs to review all 16 rendered frames for appearance, text
  spacing, leader routing, occlusion, color contrast and factual presentation.
  Build animations and moving paths also need visual review outside this
  deliberately static-frame scene.

## Verification and preservation

`scripts/check_earth_assets.js` loads the actual manifest, all registered pieces
and the showcase in Node's VM, using a strict Canvas2D recording double. It
checks supported calls, finite coordinates, nonnegative radii, state balance,
all modes over build/time samples, option fallbacks, label-off and alpha-zero
states, frame indexing and order-independent commands. This is execution
coverage, not browser rendering or watched playback.

`scripts/measure_earth_text.py` obtains numeric Bahnschrift widths via Windows
GDI with no bitmap or UI. Measured widths plus estimated glyph heights support
text-bounds/overlap checks. Browser shaping, anti-aliasing and leader/shape
occlusion are outside this proof. Run with `python -B` to avoid bytecode caches.

```powershell
node scripts/check_earth_assets.js --report assets/earth/check-initial.json
python -B scripts/measure_earth_text.py assets/earth/check-initial.json assets/earth/text-metrics.json
node scripts/check_earth_assets.js --metrics assets/earth/text-metrics.json --report assets/earth/check-measured-r1.json
```

Use new report and metric names for subsequent reviews; both tools refuse to
overwrite existing evidence. The example names above already exist. Initial
runtime checks passed 488 cases. The heuristic text pass flagged two spacing
risks; measured-width checks passed, and additional spacing was still added.
Final check details are in `assets/earth/verification.json`.

Storage was bounded at 10 MiB additional before writing (source, JSON reports
and temporary overhead; no copies, installs or renders). C: had
308,805,607,424 bytes free; projected free was 308,795,121,664 bytes, above the
53,687,091,200-byte reserve. The external Workflow space helper was not read
or invoked because the current task restricts work to this folder. The local
bound was checked with Python's `shutil.disk_usage`. No source deletions,
workspace copies or edits outside this folder occurred.


<!-- PARTS_B -->
## Parts

All 8 pieces support the existing [parts API](../../PARTS.md). Graph nodes contain their text rows, and graph edges own their captions. Layer callouts follow the named shell; tectonic panels and volcano types contain their geometry and captions.

```js
const parts = EXPLAIN.parts.list('rockCycle', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.rockCycle.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['graph/igneous'], parts:{'graph/igneous':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-earth.js) and [frame list](../../assets/earth/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).


## What is the polar vortex? earthPolarVortex

Transformation using EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. A calm polar map holds from 0 to 2.6 seconds. Two 48-pixel bulges in the upper ring itself show waves pressing from below, from 2.6 to 4. After a pause, the upper warming patch grows from 4.2 to 6. The ring and its retained patch move off the pole and stretch from 6.4 to 9.6; shorter counterclockwise chevrons indicate slowing without reversing direction. From 10 to 13.2 the separate lower jet stream and the enclosed Arctic air develop one southward dip. The finished picture holds to 16. These are compressed teaching beats, not a weather simulation.

Parts: title, stage, hemisphere, arctic-air, jet-stream, polar-vortex, stratospheric-warming, north-pole, vortex-leader, jet-leader, cold-leader, vortex-name, waves-name, warming-name, jet-name, cold-name, asia, europe, north-america, note. The hemisphere has a 260-pixel design radius. Captions sit beside their objects, with four short attachments of about 32-100 design pixels; the wave caption is beside the ring's two bulges. The geographic rim leaves measured gaps around captions. The warming patch starts at zero size inside an already drawn system; its short attachment ends at the growing patch and gives that part a measurable opening box. A dot locates the pole, named in the bottom note. The two atmospheric layers share a schematic map; their labels state different heights. The North American dip is one possible outcome, labelled can. No measured wind speed is implied.

A film scene can seek the shared build progress, select either atmospheric band, or highlight the delayed lower dip. labels:false hides only title, stage and bottom note. Showcase frames 16, 17 and 18 append the finished, opening and halfway states at p=1, p=0 and p=.5. Factual basis: V001-V014.


## How do snowflakes form? earthSnowflake

Transformation through EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. One 65-pixel supercooled cloud droplet stays centered while freezing into a 130-pixel thin hexagonal plate, taking up vapor, extending six corners into equal arms and sprouting matched side branches. The molecular inset, six liquid droplets, temperature, humidity, vapor arrows and bottom note are all present at the opening. The plate and its zero-length corner arms have persistent named parts. Side branches share one clock, with small fixed differences in position and length. The neighboring caption follows the crystal's left boundary; after freezing it names one ice crystal.

Timing: calm 0-0.6 seconds; droplet-to-plate 0.6-3.6; vapor uptake and shrinking liquid droplets 3.8-6.6; corner arms and further droplet shrinkage 6.8-10; shared branching 10.2-13; finished hold 13-16. Six fixed liquid sources shrink from 48-56 to 20-24 design pixels across, losing 65 percent of their radius change during vapor uptake and the remainder during arm growth. Each has a 60-80-pixel vapor arrow, 4.5 pixels wide, starting 8 pixels outside its liquid edge and aimed at the nearest growing corner; arrows stay dim except for amber during vapor uptake and arm growth. No token or liquid drop travels to the crystal. The cloud temperature stays about −15 °C (5 °F). Stage text sits at y=112 and cloud text at y=148 so both remain separate at wide fonts while leaving over 20 pixels below the temperature box before the top arms; their wording is retained. A face-on translucent star keeps its center (915,418) and 550-pixel span; the enlarged molecule symbol and droplets have independent schematic scales.

Parts: title, stage, cloud-temperature, humidity, six-sided-lattice, lattice-name, droplet-1 through droplet-6, droplets-name, droplets-leader, vapor-arrow-1 through vapor-arrow-6, vapor-name, crystal, arm-1 through arm-6, dust-speck, crystal-name, crystal-leader, note. The crystal owns the plate; each arm owns its side branches and retains a measurable plate-corner box at the opening, even before extending. Every painted command has a named owner. labels:false hides title, current stage and bottom note only. A film can seek the growth clock, highlight the crystal or vapor directions, or isolate the molecular structure to explain sixfold symmetry. This is a schematic of one ideal star; irregular crystals are most common. Showcase frames 19-21 append p=1, p=0 and p=.5. Factual basis: C001-C014.


## What is the difference between sleet and freezing rain? earthSleetFreezingRain

Comparison through EXPLAIN.pageKit and EXPLAIN.motion.comparison directly, with one setting: the depth of below-freezing air near the ground. Both columns share their starting flakes, upper freezing crossing, warm peak and melting onset on one height scale. Moving the lower crossing necessarily changes the base of the warm region; it never reaches the ground. Two dashed freezing references and two adjacent temperature traces remain visible throughout.

Timing: calm 0-0.6 seconds; matched snowfall 0.6-3; melting while descending 3-5.4; deep-layer refreezing 5.4-8.6 while the shallow case remains liquid; contact at 9.8, then a 1.2-second pellet bounce and glaze spread through 11; the already-visible second flakes repeat deposition 11.2-13.6; finished hold 13.6-16. Both columns have the same elevated branch from the opening. The first 50-pixel pellet rebounds from the branch along a 56-pixel upward arc and settles on the ground; the second rebounds 50 pixels beside it. The second left particle descends farther left to stay clear of the attached result tag. The right drop wraps the branch in a translucent cyan coat with a small underside bulge. A second coat adds an outer rim, leaving the branch visible through both layers. Only the first glaze outline receives coral during contact and spreading. Single-line tags use full 36-pixel type without horizontal compression on dark backings. Their short links touch the actual retained contours through descent, rebound and spreading. At contact the same tags become ice pellet and glaze. B's supercooled tag moves below the liquid drop, entirely inside the shallow cold band, with liquid <0°C wording when it fits, otherwise below 0 °C; stage 3 explicitly states that B stays liquid. Dim cold and warm band captions have no backings and stay at least 20 design pixels from tag backings. Soundings occupy a separate lane on the left of each column.

Parts: title, stage, note; each a/b column has setting, air, upper-name, warm-name, lower-name, zero-name, zero, sounding, surface, branch, water-1, water-2, temperature, tag-link; plus a-bounce-mark, a-result and b-result. The 34 parts persist throughout. Each water shape is retained as a pellet or continuous glaze at the end; none is a vanishing interactive token. All paint belongs to named parts. labels:false hides title, stage and note only. A film scene can seek either profile, select a sounding or ice deposit, and highlight the contrast between refreezing aloft and freezing on contact. Showcase frames 22-24 show ground pellets and branch coats with attached result tags, the matched opening with attached temperatures, and refreezing versus liquid descent (p=1, 0, .5). Factual basis: I001-I014.


## What is lake-effect snow? earthLakeEffectSnow

Flow through EXPLAIN.pageKit and EXPLAIN.motion.mover and moverPoint directly. One large air batch travels right, low over open dark water, gains moisture and a muted relative-warm tint, rises and cools, and then grows into the cloud itself, thickest downwind. No cloud is drawn before that. Three bare-roof houses receive snow after the first falling crystal reaches the town. The left shore and its bare tree never receive cloud or snow. Fourteen separated crystals begin as tiny dim marks inside the finished cloud. Vapor is drawn as wavy strokes, never crystals: five rest at the water, and a copy of each rises into the passing batch, which covers it.

Timing: calm 0-0.6 seconds; cold dry travel 0.6-2.4; warming and moisture pickup while crossing low 2.4-6; rising and cooling 6-8.2; the batch growing into cloud 8.2-10.2; snow drifts right 10.2-13.2, with ground and roof accumulation 11.8-13.2; final hold 13.2-16. Each physical dependency shares one beat with its stage label. Schematic time, dimensions, colors and snow depth encode no measured quantity. The water stays open and dark. No bands or second view are drawn.

Parts: title, stage, note, bare-shore, bare-tree, open-lake, town-ground, house-1 through house-3, roof-snow-1 through roof-snow-3, ground-snow, lake-vapour, cloud, snowflake-1 through snowflake-14, shore-name, lake-name, town-name. The cloud part is the air batch until 8.2 seconds and the cloud after that. Snowflakes are drawn from 10.2 seconds. Snow covers retain the initial roof and ground edges before thickening. labels:false hides the title, stage and note only, leaving depicted place names and air words. A scene can seek the sixteen-second clock, isolate the cloud or open lake, or highlight the vapor transfer and downwind deposits. Showcase frames 25-27 append finished, opening and halfway states at p=1, 0 and .5. Factual basis: L001-L012.

## How is an oxbow lake formed? earthOxbowLake

Transformation through EXPLAIN.pageKit and EXPLAIN.motion.transformation. A single overhead map keeps both banks of the bend fixed. Seven light chevrons trace the long route by arc length. As marks return from the right edge they take the widening chute. The last mark in the loop slows and contracts to rest. The set resumes even spacing along the shorter course. EXPLAIN.motion.moverPoint advances the flood and the cut. FLAT.at locates the marks on the two sampled cubic splines. Both routes share their outer reaches. The lake uses the original central arc, including its two endpoints, at every time and font width.

The picture rests through 0.6 seconds. Flow follows the bend until the spill starts at 3.6. Floodwater and a narrow cut advance together until 5.0. The sheet recedes through 6.8, leaving both mouths open. The chute widens through 9.6. Sand reaches across the upstream mouth by 11.3 and the downstream mouth by 13.0. The name changes with that second closure. Flow continues along the clear river until 13.8 and the finished picture holds through 16. Timing and bar order serve the explanation.

Parts include title, stage, note, land, river, bend, upstream-bar, downstream-bar and bend-name. The river owns its changing reach and floodwater. The fixed tree clusters belong to the land. Flow marks are transient. With labels:false only the three annotations are hidden. A film scene can seek the split flow, select either deposit or highlight the same bend before and after closure. Showcase frames 28-30 show the lake, opening bend and widening chute at p=1, 0 and .5. Factual basis O001-O010.
