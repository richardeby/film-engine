# Ocean explainer assets

Built from `brief.md` on 26 November 2026. All eight requested topics are implemented as **nine topic pieces**, plus a reusable molecule library and a reusable dot chart. Vents and the pelagic food web are separate pieces. This is an asset pack and still-review scene; no narration, film, audio, or video was created.

## Loading and shared contract

`explain/_manifest.js` retains its existing entries, then loads the pack's `_helpers.js`, molecule, chart, and topic pieces. Every drawable registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. The helpers register `EXPLAIN.oceanHelpers` only.

```js
const V = { ox: 0, oy: 0, s: 1 }; // equivalently FLAT.view(640,360,1)
EXPLAIN.oceanZones.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.4), t,
  labels: true, highlight: { twilight: 0.8 }, alpha: 1
});
```

- Topic pieces use a local **1280 × 720 board**, including their title, callouts, and notes. `V` translates/scales the whole board. They do not paint a full-screen ground: the host calls `FLAT.ground`.
- Common options: `p` (default 1, build 0–1), `t` (default 0, seconds), `labels` (default true; false keeps content, names, card bodies, values, axes and colour keys while hiding annotations and callout decoration), `alpha` (default 1), and `highlight` (a key string or `{key: intensity}` map). Values are clamped; nonfinite common numeric options use defaults. `p:0` and `alpha:0` draw nothing.
- Builds use `FLAT.stagger`, easing and slight overshoot. `t` controls deterministic secondary motion, water/energy markers, orbital motion, or a selected chart-point ring. Animation is a pure function of inputs, with no previous-frame state.
- Structures use kit teals/blues, direction/energy amber, highlighting coral, navy ground. Water-current markers do not glow. Glows are reserved for sunlight, heat and represented chemical/food energy.
- Text is 36 px or larger at scale 1. Below scale 1, text scales too; hide built-in labels and author larger screen-space `FLAT.callout`s for small insets. `anchor(name,V)` returns screen coordinates where supported; unrecognized named anchors fall back to the board centre.
- An animation's build phase is a diagram transition, not physical dynamics. Symbol counts, travel speeds, radii, and spatial separations are not measurements unless a label explicitly says otherwise. Scientific details are in `FACTS-OCEAN.md`.

## Topic pieces

| File in `explain/pieces/ocean/` | Call / states | What it can show; limits | Review frames |
|---|---|---|---|
| `zones.js` | `EXPLAIN.oceanZones.draw(ctx,V,o)`; `mode:'zones'` (default) or `'conditions'`; highlights `sunlight, twilight, midnight, abyssal, hadal, challenger, light, pressure` | All five depth ranges, a localized trench and Challenger Deep; qualitative light loss and approximate **total** pressure. Equal-height zone bands are explicitly **not depth-proportional**. No species distributions or calibrated underwater light model. | 0–1 |
| `seafloor.js` | `EXPLAIN.seafloor.draw(ctx,V,o)`; highlights `shelf, slope, rise, plain, ridge, trench` | Six labeled features in a composite transect, layered sediment/rock motifs. Static geometry with build/highlight states and breathing callouts. No real geography, bathymetric scale, subduction mechanics, or plate velocities. | 2 |
| `thermohaline.js` | `EXPLAIN.thermohaline.draw(ctx,V,o)`; highlights `sinking, deep, return, upwelling, southern` | Basin connections, temperature/salinity-associated sinking, colder deep flow, warmer upper return, Antarctic sinking, and mixing/upwelling. **Topology, not a map**; no unique parcel circuit, rates, residence times or climate forecast. Winds/mixing explicitly acknowledged. | 3 |
| `gyres.js` | `EXPLAIN.gyres.draw(ctx,V,o)`; `hemisphere:'both'` (default), `'north'`, `'south'`; highlights `north, south, wind` | Ideal subtropical gyres, opposite hemispheric rotation, dashed prevailing winds and solid currents. A single selected hemisphere is centred. No named current map, equatorial dynamics, subpolar gyres, Ekman spiral or quantitative force balance. | 4 |
| `tides.js` | `EXPLAIN.tides.draw(ctx,V,o)`; `kind:'spring'` (default, full-Moon illustration) or `'neap'`; highlights `moon, sun, high, earth` | Two equilibrium bulges; aligned vs right-angle lunar/solar forcing; rotating Earth marker; two highs in most coastal regimes per lunar day. Fixed orbital alignments with exaggerated bulges. Amber arrows denote **tidal forces relative to Earth's centre**, not water jets. No coastlines, real tidal height, tide timetable, eclipse or orbital-size scale. | 5–6 |
| `waves.js` | `EXPLAIN.oceanWaves.draw(ctx,V,o)`; `mode:'deep'` (default) or `'breaking'`; highlights `energy, particle, depth, crest, bottom` | Deep-water closed orbits shrinking with depth, energy moving right; separate shallow-water schematic with flatter orbits and breaking curl. The breaker is a **frozen conceptual profile with animated foam**, not a simulated developing break. Omits net drift in deep mode. | 7–8 |
| `acidification.js` | `EXPLAIN.acidification.draw(ctx,V,o)`; `mode:'chemistry'` (default) or `'shells'`; highlights `CO2, acid, hydrogen, carbonate, shell` | Molecules and reversible carbonate reactions; rounded historical pH endpoints on an explicit truncated axis, logarithmic H⁺ change and shell-building constraint. Keeps the shell intact: does not claim instant/universal dissolution. No equilibrium solver, local pH measurements, organism mortality model or forecast. | 9–10 |
| `vents.js` | `EXPLAIN.hydrothermalVents.draw(ctx,V,o)`; highlights `chimney, chemicals, microbes, worms, oxygen` | Hot-fluid chimney/plume, reduced chemicals, seawater oxygen, microbial chemosynthesis and tubeworm symbiosis. A selected sulfide-based vent ecosystem, not all vent types; no species-level anatomy or full reaction/flux budget. | 11 |
| `food-web.js` | `EXPLAIN.marineFoodWeb.draw(ctx,V,o)`; highlights node IDs, defaults `phyto, zoo, fish, predator`; `nodes`, `edges`, `sunlight`, `title` optional | Branching selected food links, phytoplankton, zooplankton, anchovy-like fish and tuna-like predators. Custom networks support other topics. No exhaustive ecosystem, biomass pyramid or energy-transfer percentages. | 12 |

Supporting geometry/numeric APIs:

- Zones: `bands`, `depthY(depthMetres)` (piecewise display mapping, clamped 0–11,000), `pressureAt(depthMetres)` (approximate atm, `1 + depth/10`), `anchor(name,V)`. Pressure formula is an educational approximation, not an operational instrument.
- Seafloor: `profile`, `anchor(name,V)`. Thermohaline: `routes`, `anchor(name,V)`. Vents: `anchor(name,V)`.
- Gyres: `orbit('north'|'south',u,cx,cy)` is a point on the schematic loop; north is up and `u` increases in the current's direction.
- Tides: `radius(theta,kind)` uses `145 + 26*cos(2*(theta-moonAngle)) + 12*cos(2*(theta-PI))`; arbitrary display units. This represents the quadrupolar forcing pattern, not a calibrated ocean level.
- Waves: `particle(q,depth,t)`, `period`, `wavelength`. Units are diagram pixels and animation seconds; `wavelength:600` is **not 600 metres**.
- Acidification: `hydrogenRatio(beforePH,afterPH) = 10**(beforePH-afterPH)`.
- Food web: `defaults`, `anchor(id,V,nodes?)`, `icon(ctx,kind,x,y,t,color)`. `icon` is a low-level drawing helper with no labels or entrance envelope; the full piece supplies those. Node IDs must be unique. Nodes require finite `x,y`, and may specify `icon`, `label`, `sub`, `lx`, `ly`. Edges are `[foodId,consumerId]`. Invalid edges/nodes are ignored. Icons: `phyto,zoo,fish,predator,microbe`; unknown icons use a microbe. Layout and scientific correctness of custom data belong to the caller. Links between centres less than 150 units apart are omitted to avoid inverted arrows.

## General-purpose pieces

**Molecule** — `EXPLAIN.oceanMolecule.draw(ctx,V,{kind,p,t,labels,highlight,alpha,formula:true})`.

`V` locates the molecule's **centre**, not a board corner. At scale 1, the largest molecule spans roughly 285 × 230 units including its formula at local y=120. `kind` is one of `CO2, H2O, H2CO3, HCO3, CO3, H, Ca, O2, H2S`; unknown values use water. `highlight` selects an element symbol (`C,O,H,Ca,S`) or a map of element intensities. `formula:false` removes the formula but leaves atom letters with either labels setting. `library` exposes the atom/bond structures. Built-in atom symbols are 36 px, formula 42 px. Charges are on the **formula**, not localized atom labels. Bicarbonate/carbonate display one conventional resonance contributor; the piece does not model electrons, hydration shells or reaction trajectories. Frame 13 shows the library's neutral examples.

**Chart** — `EXPLAIN.oceanChart.draw(ctx,V,{data,box,domain,ticks,title,unit,connect,p,t,labels,highlight,alpha})`.

`data` is `[{label:string,value:number}, ...]`, `box` is `[x,y,width,height]` in board units, default `[180,200,900,350]`. This is a **categorical dot chart**, not a numeric/time x-axis. Values can be negative; default y-domain includes zero. Explicit domains must be finite and increasing. Out-of-domain points are omitted rather than clamped to false values; malformed data is ignored. `ticks` optionally supplies finite y-axis ticks. `unit` appends text to point values. `connect:false` by default; enable only when category ordering and interpolation make sense. `highlight` uses a category label (and adds a breathing ring); `layout(o)` returns validated `data, box, domain, at(index,value)`. Use short category labels and adequate spacing. The piece does not auto-wrap, handle multiple series, infer uncertainty or interpret units. Frame 14 shows calculated scenarios, not observations.

## Showcase and verification

- `scenes/_assets-ocean.js`: `explain:true`, `fps:24`, `duration:15/24`. Frames **0–14**, one fully built asset or key state per frame. Piece-local times are frozen deliberately; this is not continuous playback.
- `assets/ocean/showcase.json`: matching frame labels, suitable for Claude's review tooling.
- `scripts/check_ocean.cjs`: run `node scripts/check_ocean.cjs` locally. No browser, packages, network, image creation or rendering. Each run preserves a distinct `assets/ocean/validation-<timestamp>.json` receipt, including failures.
- Checks cover manifest order/load, all library molecules, both/default topic modes, label toggles, p=0 and intermediate builds, negative/positive time, translated/scaled views, bad numeric defaults, empty/custom chart and network data, finite canvas coordinates/radii, balanced canvas state, repeatable draw-command streams, scientific numeric relationships and unchanged hashes of the kit/existing pieces. Estimated font boxes flag likely text bounds/overlaps; **they are not real font metrics or visual QA**.
- Actual Canvas2D execution, font glyph availability, antialiasing, leaders against shapes, perceived motion and rendered artistic quality remain **UNVERIFIED**. No known unresolved runtime exception emerged from the offline checks. Claude still needs to render the supplied stills; this pack is not marked visually accepted.
- No change to `flat.js`, `film.js`, or existing pieces was needed. There is no kit-change request.

## Scope and storage record

All created/edited files are inside this folder. No full-workspace copy, backup tree, database access, deletion, download, install, browser or app-control action occurred. The external Workflow helper was outside the user-authorized folder and was not read or executed. Its reserve rule was checked locally with `shutil.disk_usage('.')` before writing: **308,833,742,848 bytes free**, planned peak additional use **4,194,304 bytes (4 MiB)**, projected **308,829,548,544 bytes**, above **53,687,091,200 bytes (50 GiB)**. Outputs are bounded source/JSON/Markdown text; there are no media, build caches or staging trees.


<!-- parts-d -->
## Parts

All 11 APIs in this pack are covered by the group D retrofit. Bands, currents, molecules, atoms, depth rows and biological nodes have semantic scopes. Seafloor controls use six actual terrain sections (shelf, slope, rise, plain, ridge, trench), with local strata/texture, rather than a clipped copy of the whole diagram. Controlled texture edges need particular visual review. Callouts follow their identified features.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.seafloor.draw(ctx, V, {p:1, parts:{'shelf':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/ocean/parts.json) and [review scene](../../scenes/_parts-ocean.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `seafloor:shelf`, `tides:moon`, `oceanWaves:depth-40`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.


## El Niño: a wind-setting comparison

`oceanElNino` uses the shared page kit and shared comparison clock directly. The same equatorial Pacific cross-section is drawn twice: strong versus weak westward trade winds. Both copies open with identical strong westward arrows and running wind streaks. The lower arrows shrink at 0.3-2 seconds as its streaks slow; the lower warm layer reshapes east at 2-4.8, upwelling shrinks at 5-7.8, rain shifts east at 8-10.8, and wind feedback at 11-13.8 slows the streaks further. The unnumbered relative index bar grows with warming. Final hold: all geometry retains its 14-second state through 16 seconds. Showcase frames 15, 16 and 17 hold p=1, p=0 and p=0.5 respectively; frames 0-14 retain their original commands.

Named parts: each of `normal` and `nino` has `-name`, `-setting`, `-cold`, `-warm`, `-east-surface`, `-surface`, `-thermocline`, `-land`, `-winds`, `-upwelling`, `-rain`, `-nino-area` and `-index-bar`. Shared parts: `index-scale`, `index-tick-0` through `index-tick-3`, `index-gap`, geographic and mechanism names, one single-line index heading, three short attachments, `title`, `stage` and `note`. Every shape is retained at the opening; only the empty meters begin without fill. Each owned wind part includes 44-by-4-pixel westward streaks, positioned by shared moverPoint from the integrated clock: 140 design px/s normally, easing linearly to 24 in the lower copy and then to 12 during feedback. Periodic boundary crossings use no opacity changes.

A film scene can use the complete comparison at any phase, or isolate a named layer, cloud, wind or meter. `labels:false` hides title, stage and note while preserving depicted names and the relative-index qualifier. The seas span about 150 design pixels vertically, between teal land wedges. A light amber layer over blue water makes the deep western wedge distinct from the lower, gently sloping eastward spread; a bright thin line marks the thermocline. The rain silhouette and its four clear rain strokes span 160 by 73 design pixels; the cloud travels linearly across its full step. The normal upwelling shaft is 12 pixels wide and 95 long, with a large head; the lower shaft shrinks to 6 by 50, remaining visible. The measurement-region name shortens at wider font metrics. Mechanism labels sit inside the upper ocean; the lower name row has over 40 design pixels of clear space above it. The note stays at y=694. Warm colors encode a schematic layer, not raw temperature; the final +2.3 °C is NOAA's relative monthly Niño-3.4 index for November 2026. Facts and qualifications are in the appended N001-N014 section.


## Tsunami: from seafloor to shore

`oceanTsunami` uses `EXPLAIN.pageKit` and shared Flow `mover`, `moverPoint` and `arrival` directly. A single full-width section opens calm. The seafloor block moves vertically at 0.6-2 seconds; its whole water column rises at 2-3.6; the hump lowers and splits at 3.6-5.2. The coast-bound surface profile covers 480 design pixels at 5.2-8.2 seconds, then 140 at 8.2-11.4 while its height grows from 18 to 108. The following crest shortens its spacing and reaches about 67 pixels high. At 11.4-13 seconds the leading hump becomes a broad sheet extending 220 pixels inland from the normal shoreline over a gentle beach and low land. Its rounded wetting front and the second crest remain visible throughout the 13-16 second hold. Speed changes in one fixed readout. The source outline remains as a record of the lifted column; it is not an isolated water parcel moving toward shore.

Named parts: `title`, `stage`, `note`, `speed-name`, `speed`, `speed-metric`, `ocean`, `seafloor`, `wave-route`, `source-column`, `block`, `fault`, `fault-name`, `column-name`, `column-leader`, `deep-name`, `shelf-name`, `surge`. Surface profiles and arrival emphasis are unowned Flow ink and are not offered as selectable parts. The complete surface and column outlines are present at zero; the crests begin flat. The shared mover paints the same blue water fill through rounded surface-profile masks; amber outlines only the raised surface, with no flat line through a hump and no separate amber mound. The small seaward crest leaves through the left boundary. The coastal sheet retains a thin wetting edge at zero. All positions and shapes are seekable.

Showcase frames 18, 19 and 20 use p=1, p=0 and p=0.5. A film can use the whole cross-section at any phase, or isolate the source, block, shelf or readout. `labels:false` hides title, stage and note; depicted words remain. The solid sea surface sits at y=300 and the deep floor at y=640. A broad slope leads to the normal shoreline at x=1000, then a gentle beach leaves room for the flood to reach x=1220. The shallow-shelf name sits in water directly above the slope; the deep-ocean name remains over the deep floor. The fixed speed group sits in clear sky to the left of the tall coastal crests, with its metric line clear of the source outline. Colors are the shared Night lab palette; the sea and flood share one blue fill, and amber marks the moving surface. Heights are exaggerated and distances squashed; the 16-second clock compresses geological and wave travel times. Facts and schematic limits are in T001-T014.
