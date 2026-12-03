# Earth2 explainer assets

Built 26 November 2026, entirely inside `earth2-lab`. Eight topic assets, two
reusable primitives, one helper, and a 16-frame still-review scene. No videos,
narration, downloads, installs, browser sessions or app control were used.

All eight are implemented and pass the offline JavaScript/draw-contract checks.
**They have not been rendered or visually approved.** Claude's frame review is
the next verification gate. Scientific sources and deliberate simplifications
are recorded in `FACTS-EARTH2.md`; no source was fetched in this offline task.

## Files and loading

The only pre-existing file edited is `explain/_manifest.js`: entries were appended
after narrator. `flat.js`, `film.js`, all six existing pieces and the existing
review scene were not edited. The new order is:

1. `explain/pieces/earth2/_helpers.js`
2. `chart.js`, `molecule.js`
3. `atmosphere.js`, `keeling.js`, `ice-ages.js`, `hurricane.js`, `supercell.js`,
   `tsunami.js`, `ozone.js`, `temperature.js` (all in the same earth2 directory)

Each public piece is registered as both `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`. The helper namespace is `EXPLAIN.earth2`. All piece
code is IIFE-based and uses FLAT palette, easing, paths, callouts and energy
glows. No new palette or external resources are introduced. No kit change
is requested, so there is no `KIT-REQUESTS.md` addition.

Review files:

- `scenes/_assets-earth2.js`: `explain:true`, `fps:24`, `duration:16/24`.
- `assets/earth2/showcase.json`: labels for frames 0–15, matching the scene.
- `scripts/check_earth2.cjs`: offline strict Canvas double and contract checks.
- `scripts/measure_earth2_text.ps1`: measures Bahnschrift text widths only;
  does not render scenes or start an application.
- `assets/earth2/validation-*.json`, `validation-01-syntax.txt`: separate check
  receipts, including the initial syntax failure and first layout warning.
- `assets/earth2/text-requests.json`, `text-metrics.json`: regenerated font-check
  inputs/cache, not scientific data.

## Common call and state

```js
const V = FLAT.view(640, 360, 1); // identity in the 1280 × 720 design space
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.atmosphere.draw(ctx, V, {
  p: FLAT.seg(t, 0, 2), t,
  labels: true, alpha: 1,
  mode: 'layers', highlight: { ozone: 0.8 }
});
```

Every topic draws a self-contained diagram in local 1280 × 720 coordinates.
`V={ox,oy,s}` translates/scales that diagram; omitted/null V is identity. This
allows compositing and camera views. Pieces do not paint a background. Reducing
V.s reduces text too; use labels:false for a small inset and add scene callouts
at full size. Default labels are 36 px, titles 44 px; numerical emphasis uses
42–60 px. All supplied showcase labels use scale 1.

| Option | Contract |
|---|---|
| `p` | 0–1 build, default 1; 0 draws nothing. Staggered shapes and labels use FLAT easing and slight entrance overshoot. |
| `t` | Finite seconds, default 0. Drives deterministic particles, flow, orbit mechanisms, callout rings or subtle marker opacity. Set explicitly to freeze a review moment. |
| `alpha` | 0–1 opacity, default 1; 0 draws nothing. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A part name or `{part: amount}` in 0–1. Changes that part toward kit coral; it does not change a measurement. Part names below. |

Options are expected to be objects. Non-finite numeric options fall back safely;
build/opacity/highlight amounts clamp to 0–1. Unknown modes fall back to the
default mode, except tsunami, whose default is source. APIs assume the manifest
has loaded FLAT, film and the helper first, plus chart/molecule where used.
The strict check loads that actual manifest. Caller-provided canvas contexts,
colors, arrays and view objects should follow the documented contract.

## 1. Atmosphere

`EXPLAIN.atmosphere.draw(ctx,V,{mode:'layers'|'temperature',...common})`

- `layers` (default): five stacked, rounded, compressed-height bands; ozone-rich
  strip and low cloud. Approximate boundaries and variability are explicit.
- `temperature`: qualitative cooling/warming reversals with height, on the same
  compressed bands. Horizontal position is cooler/warmer, not numeric °C.
- Highlights: `troposphere`, `stratosphere`, `mesosphere`, `thermosphere`,
  `exosphere`, `ozone`, `temperature` (only apply to the relevant view).
- `anchor(name,V)` returns a screen point for the layers layout; `bands` exposes
  its metadata. Temperature anchor refers to its qualitative curve. Anchors
  describe fully built geometry, not transitional entrance positions.
- Can show order, approximate boundaries, stratospheric ozone and temperature
  reversals. Cannot show a measured sounding, density profile, local weather,
  exobase variability as a time series or a meaningful scaled Earth radius.
- Showcase: **0** layers; **1** temperature.

## 2. Keeling curve

`EXPLAIN.keeling.draw(ctx,V,{mode:'history'|'season',...common})`

- `history` (default): 1958–2022 rounded CO₂ anchors, piecewise-linear trend,
  illustrative seasonal wiggle and separate preindustrial reference line.
- `season`: an illustrative calendar year with trend removed, ±3 ppm departure.
  The faster spring-to-autumn decline and slower autumn-to-spring rise are a
  schematic, not fitted monthly measurements.
- Highlights: `co2`, `baseline`, `season`. Public `anchors`, `trend(year)`,
  `seasonal(year)` and `model(year)` let a timeline use the same illustration.
  trend clamps to 1958–2022; do not treat model outside that window as a forecast.
- Can teach long rise versus seasonal fluctuation. Cannot supply actual monthly
  data, exact extrema, uncertainty or a current 2026 concentration. Use the
  generic chart with a sourced dataset for quantitative analysis.
- Showcase: **2** historical context; **3** seasonal mechanism.

## 3. Ice ages and Milankovitch cycles

`EXPLAIN.iceAges.draw(ctx,V,{mode:'record'|'orbits',...common})`

- `record` (default): symbolic ice-core bubbles/layers alongside an irregular,
  qualitative glacial-cycle schematic covering 800,000 years before 1950.
  **No digitized ice-core dataset is bundled.** The graphic makes no claim about
  the ages or amplitudes of individual peaks.
- `orbits`: changing eccentricity, axial tilt and axis precession. The axis
  wobble (~26,000 yr) is distinguished from climatic precession (~19,000–23,000
  yr), which combines axial and orbital orientation changes.
- Highlights: `ice`, `cycles`, `eccentricity`, `obliquity`, `precession`.
- Can show the nature of the evidence and orbital mechanisms. Cannot predict
  deglaciation dates, reconstruct global temperature, plot ice volume, or model
  real orbital positions and insolation. The relative animation rates are not
  the relative physical periods. No claim of a one-to-one orbit/ice-age response.
- Showcase: **4** core and schematic cycles; **5** orbit mechanisms.

## 4. Hurricanes

`EXPLAIN.hurricane.draw(ctx,V,{mode:'structure'|'categories',hemisphere:'north'|'south',category:3,...common})`

- `structure` (default): plan view with eye, ring-like eyewall, four symbolic
  spiral rainbands and a circulation arrow. north is counterclockwise; south
  clockwise. Slow cloud-pattern rotation is illustrative.
- `categories`: all five NHC wind categories, selected row (1–5, default 3),
  plus a warm-water/condensation heat-supply diagram.
- Highlights: `eye`, `eyewall`, `rainbands`, `fuel`. Use `category` to select
  a row. `categories` exposes mph text and numeric thresholds.
- Can show anatomy, wind classes and heat supply. Cannot map category to storm
  size, rainfall, surge, damage at a location, forecast track or safety advice.
  A category change never changes the storm's drawing diameter.
- Showcase: **6** anatomy; **7** categories and heat supply.

## 5. Supercells and tornadoes

`EXPLAIN.supercell.draw(ctx,V,{tornado:0..1,...common})`

- `tornado:0` (default) shows a supercell without a tornado; `1` adds the small
  ground-contact vortex. Intermediate states are a funnel-development
  illustration, not a mandatory formation sequence.
- Highlights: `updraft`, `downdraft`, `anvil`, `shear`, `tornado` (only relevant
  drawn parts change). Geometry separates rotating updraft, precipitation,
  descending air and inflow; wind-shear arrows appear in the no-tornado view.
- Can distinguish a mesocyclone from a tornado. Cannot simulate initiation,
  radar signatures, wind speeds, EF ratings or establish tornado presence by
  condensation-funnel length. A real vortex can contact the ground while its
  visible funnel remains aloft. Most supercells do not produce tornadoes.
- Showcase: **8** no tornado; **9** a possible tornado.

## 6. Tsunamis

`EXPLAIN.tsunami.draw(ctx,V,{mode:'source'|'shoaling',travel:0..1,...common})`

- `source` (default): a fixed illustrative displacement snapshot, tilted fault,
  uplifted seafloor, displaced water and outward directions. Moving arrow dots
  indicate a process, not repeated earthquakes or continuous uplift.
- `shoaling`: a rightward wave packet in an exaggerated cross-section.
  `travel` freezes its progress (0–1); omitted travel loops from t. Phase spacing
  narrows toward the shelf, so the packet slows and its amplitude increases.
  Motion stops offshore; reset at the loop boundary is not a physical event.
- Highlights: `fault`, `water`, `deep`, `shallow`. `speed(depthMeters)` returns
  km/h from sqrt(9.81 × depth) × 3.6; negative/nonfinite depth returns 0.
- Can show displacement, two-way propagation and the principle of shoaling.
  Cannot predict wave height, shoreline flooding, arrival time or evacuation
  zones. Listed 4,000 m and 10 m are calculation examples, not bathymetric values
  represented by the drawing. Breaking, refraction and run-up are not modeled.
- Showcase: **10** source; **11** shoaling at travel 0.82.

## 7. Ozone, CFCs and recovery

`EXPLAIN.ozone.draw(ctx,V,{mode:'chemistry'|'recovery',release:0..1,...common})`

- `chemistry` (default): CFC-11 photolysis and a balanced, two-reaction chlorine
  cycle. release defaults to 1; below 0.5 the CFC-11 connectivity is intact;
  at/above 0.5 the products CCl₂F• and detached Cl• are shown. The equation
  describes the process even while the precursor is displayed. Atoms conserved.
- `recovery`: Montreal Protocol adoption in 1987 and **conditional projections**
  from the 2022 WMO/UNEP assessment: about 2040 near-global, 2045 Arctic and
  2066 Antarctic return to 1980 ozone levels. Equal card spacing is categorical,
  not a time axis. No claim of a current progress measurement.
- Highlights: `chlorine`, `protocol`, `global`, `arctic`, `antarctic`.
  `recovery` exposes labels and years.
- Can show catalysis and policy context. Cannot model polar stratospheric
  clouds, reservoir chemistry, the ClO dimer cycle or the full Antarctic hole.
  Cannot promise recovery dates or imply that 1980 levels are pristine ozone.
- Showcase: **12** photolysis/catalysis; **13** policy/projections.

## 8. Global temperature anomalies

`EXPLAIN.temperature.draw(ctx,V,{mode:'averages'|'annual',...common})`

- `averages` (default): IPCC AR6 2001–2020 and 2011–2020 mean anomalies with
  very likely ranges. These periods overlap.
- `annual`: contrasts the AR6 2011–2020 decade with WMO's 2023 single-year
  estimate and its published uncertainty. Both use the 1850–1900 baseline.
- Highlights: `first`, `second`, `annual`. `records` holds labels, estimates,
  endpoints and publication identifiers. Bars always represent the stated
  values; build affects presentation, not the underlying measurements.
- Can teach anomalies, baseline, uncertainty and averaging period. Cannot
  provide current-year warming, a uniform temperature for every place, an
  annual historical trace or a human-attribution estimate. +1.09°C rounds to
  the brief's approximately +1.1°C; the 2023 value is clearly a different period.
- Showcase: **14** overlapping averages; **15** decade versus annual.

## Generic primitives

### earthChart

```js
EXPLAIN.earthChart.draw(ctx, V, {
  p: 1, t, labels: true, highlight: 'sample', cursor: 0.65,
  box: [150, 200, 980, 340], xDomain: [0, 10], yDomain: [-1, 2],
  xTicks: [[0, '0'], [5, '5'], [10, '10']],
  yTicks: [[-1, '−1'], [0, '0'], [2, '2']],
  series: [{id: 'sample', points: [[0, 0], [3, 1], null, [8, 0.2], [10, 1]],
    color: FLAT.C.tealLt, width: 4, dash: []}]
});
```

Arbitrary finite x/y pairs, multiple series, independently supplied ticks,
arbitrary rectangular plotting area. Invalid/null samples break a line, not
silently bridge a data gap. Plot content is clipped; lines are straight, never
spline-interpolated. Progressive reveal does not animate values from zero.
`scales(o)` returns `{x(value),y(value),box}` for annotations. Invalid domains
fall back to [0,1]; invalid box to the default. No sorting, fetching, logarithmic
axes, uncertainty computations or source validation. Callers choose units,
tick density, provenance and appropriate domain; custom label layout is theirs
to review. The optional cursor is a breathing vertical marker driven by t.

### molecule

```js
EXPLAIN.earth2Molecule.draw(ctx, V, {
  kind: 'CO2', x: 640, y: 360, size: 1, p: 1, t,
  labels: true, highlight: {O: 0.7}
});
```

Library: `O`, `O2`, `O3`, `CO2`, `Cl`, `ClO`, `CFC11`, `CCl2F`. Unknown kinds
fall back to O3. `library` exposes atom symbols, schematic 2D positions and
bond connectivity. Molecules build with staggered atoms and gently bob;
`size` uniformly scales the symbol. Highlights take an element symbol (`O`,
`C`, `Cl`, `F`). Bonds do not encode bond order, resonance or 3D structure.
Atomic radii, spacing and colors are conventions. Radical status is explicit
in the ozone equations, not an electron-orbital diagram. Not a reaction engine.

## Validation and review limits

Final code check: `assets/earth2/validation-2026-11-26T19-02-42-772Z.json`.
**1,614 draw cases passed; 16 showcase frames; zero text-bound/overlap
warnings; zero missing font metrics.** Frame order was tested with both fresh
and reused canvas doubles. This is an offline result, not a render result.

From the project root, without installing anything:

```powershell
node scripts/check_earth2.cjs --write
& scripts/measure_earth2_text.ps1
node scripts/check_earth2.cjs --write
```

The checker loads every actual manifest entry, exercises every showcase frame
and alternate asset states across build progress, times and labels on/off,
checks registry identity, finite Canvas arguments, opacity, radii and balanced
save/restore, and checks numerical contracts. It tests draw-command stability
under different frame orders. A strict missing-method failure is not swallowed.
Width diagnostics use installed Bahnschrift via Windows GDI+; this is an
approximation to browser font layout, not a rendered-frame inspection.

The first syntax check failed on unary-minus/exponentiation parentheses in
tsunami; the initial layout estimate also flagged a long orbital footer. These
failures are retained separately from passing reruns. Timestamped JSON receipts
identify code by SHA-256. They prove neither artistic quality nor scientific
source verification. Code changed after a receipt requires a new receipt.

No known render-time exceptions remain in tested contracts. Remaining risks:
real Canvas/font differences, label leaders crossing important artwork,
composition, contrast, small-scale readability and whether moving patterns
read as intended. **Render and inspect frames 0–15 before accepting the pack.**
Also inspect transition sequences for p and moving cases for t: a still does
not establish motion quality. Custom data, translated/scaled layouts and
custom labels need their own review.

Storage: planned peak growth was bounded at 10 MiB; initial free C: space was
308,411,224,064 bytes, above the 53,687,091,200-byte reserve after that allowance.
No full copy, bulk transfer or source-art backup was needed. The later instruction
to work only inside this folder was honored; the external Workflow space helper
was not accessed. Local Python disk usage supplied the bounded check instead.
At closeout, pack files and retained check artifacts occupied about 159 KiB;
free C: space was 310,919,479,296 bytes. No copying or deletion took place.


<!-- PARTS_B -->
## Parts

All 10 pieces support the existing [parts API](../../PARTS.md). The stratosphere owns its ozone band; the troposphere owns its cloud. Ozone chemistry has photolysis and catalytic-cycle panels. Atmospheric rows and climate-series IDs are retained; chart series can move outside the original plot box.

```js
const parts = EXPLAIN.parts.list('atmosphere', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.atmosphere.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['stratosphere'], parts:{'stratosphere':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-earth2.js) and [frame list](../../assets/earth2/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).
