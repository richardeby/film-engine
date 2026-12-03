# Mathematics assets

Built 26 November 2026 from `brief.md`. **17 reusable pieces cover all eight requested topics.**
The 27-frame scene is a still-review index, not a narrated video. No browser, app control, network, installs,
audio or video generation was used. All work and records are inside this folder.

## Files and loading

- `explain/pieces/math/`: 17 asset files, plus `_helpers.js`.
- `explain/_manifest.js`: math entries appended after all existing entries; helpers first, then function graph
  before derivative/integral. Both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>` are registered.
- `scenes/_assets-math.js`: `explain: true`, `fps: 24`, `duration: 27 / 24`; review frames **0–26**.
- `assets/math/showcase.json`: matching frame numbers and descriptions.
- `FACTS-MATH.md`: claims, formulas, textbook basis, deliberate simplifications.
- `scripts/check_math_assets.js`: dependency-free nonvisual runtime and numerical checks.
- `scripts/check_math_text.ps1`: local GDI+ font measurements only, no frame output.
- `assets/math/checks.json`, `check-run-01.txt` through `check-run-03.txt`: check results. Earlier runs are retained.
- `assets/math/text-inventory.json`, `text-check-01.json` through `text-check-03.json`: measured-label inventory
  and first/corrected reports. The first report's two caption overflows remain recorded. PowerShell's original
  reports use UTF-16; `text-check-final.json` is the same final report normalized to UTF-8 for tooling.
- `assets/math/handoff.json`: final source/record hashes, measured file footprint and local free-space check.

`explain/flat.js`, `explain/film.js` and all six original pieces were not edited. No kit change was necessary.
The checks record their current hashes for identification; these are not an independent pre-task comparison.

## Common call and timeline states

```js
// Call inside an explain scene's draw. The scene supplies FLAT.ground separately.
const V = { ox: 0, oy: 0, s: 1 };
EXPLAIN.derivative.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1),        // build, 0..1; 0 draws nothing
  t,                          // time, seconds; pure, no accumulated frame state
  u: FLAT.seg(t, 1.5, 5),     // lesson-specific animation, independently driven
  labels: true,
  highlight: 'tangent',
  alpha: 1
});
```

Every piece has `draw(ctx, V, o={})`. `V` defaults to identity and uses the kit's `{ox,oy,s}` convention;
the design units are **1280 × 720 pixels**, not normalized coordinates. For a half-size tile, pass
`{ox,oy,s:0.5}`; labels scale with the tile. At full size all educational text is **36 px or larger**.
The five-function gallery also keeps 36 px labels at full size.

Common options: `p` defaults to 1 and clamps to [0,1]; `t` defaults to 0; `labels:false` keeps equations, values, axes, names and content; titles, notes and detached annotations hide; `alpha` defaults to 1; `highlight` is specified per asset.
There is no opaque background inside a piece, and each draw restores its Canvas state.

Entrance groups use `FLAT.stagger`, easing, and a slight vertical overshoot. Mathematical dimensions do not
overshoot their values. Lines draw on; callouts use `FLAT.callout`; direct in-shape labels, equations and axis
numbers do not need separate leader lines. Amber markers and callout rings have gentle secondary motion.
Rearrangement, angle assembly, circle tracing, derivative and integral have explicit `u`/`h`/`n` controls;
growth and trials use `cursor`. No unseeded randomness or frame history is used.

Numeric option bounds below are implementation guardrails. Invalid/nonfinite numeric values use defaults;
counts are rounded and clamped. Supply ordinary option objects and valid Canvas 2D contexts. Custom labels,
large values and very small/asymmetric views can need a caller-designed layout: the fixed review composition
is intended for the defaults, not arbitrary-length prose. Mathematical animation states are instructional;
entrance frames should not be used as measurement diagrams.

## Asset reference and current state

All rows: **implemented, numerical/API checks passed; browser render and artistic review pending**.

| Asset / file under `explain/pieces/math/` | Options beyond the common states | Shows / limits | Frames |
|---|---|---|---|
| `EXPLAIN.numberSets` / `number-sets.js` | `includeZero:true`; highlight `real`, `rational`, `integer`, `natural`, `irrational` | N ⊂ Z ⊂ Q ⊂ R, irrational complement, examples. Region areas are schematic; no complex numbers or cardinalities. | 0 |
| `EXPLAIN.numberLine` / `number-line.js` | `min:-2,max:4,ticks:[-2,-1,0,1,2,3,4]`; `points:[{value,label,lane}]`; `cursor`; highlight point index | Real-valued proportional positions; up to 12 points, 30 ticks. Lane 0=above, 1=below, 2=upper track. Out-of-view points omitted; caller spaces custom labels. | 1 |
| `EXPLAIN.functionGraph` / `function-graph.js` | `kind:'linear'`; `plot:{x,y,w,h,xmin,xmax,ymin,ymax}`; `xticks,yticks,axisNames`; `slope:false,at:1,area:[a,b]`; `trace:true`, optional `cursor` x; `title:false`; highlight `curve`, `slope`, `area` | Five presets in `library`: linear, quadratic, exponential, logarithmic, sine. Optional `fn`, `derivative`, `name`, `formula` define custom functions. Trace follows the curve over an 8-second cycle; disable it for a dedicated slope diagram. Sampled polylines, clipped domain, rise/run and signed shading. Custom callbacks must be pure and safe on their domain; no symbolic differentiation, automatic discontinuity detection or general area calculator. | 2–3 |
| `EXPLAIN.growthComparison` / `growth-comparison.js` | `steps:8` (1–20), `initial:1` (.01–1e6), `add:1` (0–1e6), `factor:2` (1.01–4); `cursor` defaults to clamped `t/1.2`; highlight `linear` or `exponential` | Same initial value, arithmetic vs geometric growth; linear vertical axis. `values(o)` returns the two functions. Fractional cursor uses continuous extension, not integer event counts. | 4 |
| `EXPLAIN.riceBoard` / `rice-board.js` | `square` 1–64; when omitted, `floor(t)+1` clamped; highlight a square 1–64 | Exact on-square and cumulative counts via `amounts(n)` returning decimal strings. Board order is row-major. Icons count filled cells, not grains; no volume or mass estimates. Requires standard JS `BigInt`. | 5–6 |
| `EXPLAIN.mathCompoundInterest` / `compound-interest.js` | `principal:100` (1–100000), `rate:.1` (0–1), `periods:5` (1–20), `cursor` defaults to clamped `t`; highlight `compound` or `simple` | `model(o)` returns compound and simple totals. Rate is per period; no deposits, withdrawals, taxes, fees or promised returns. Between periods the curves interpolate the formulas. | 7 |
| `EXPLAIN.pythagoras` / `pythagoras.js` | `a:3,b:4` (1–10); `u` 0–1, otherwise clamp(t/3); highlight `squares` or `triangles` | Two equal outer squares and four congruent right triangles, with rigid motion. `layout(a,b,u)` returns vertices. Endpoints tile exactly; pieces overlap during transport. Very narrow custom squares need external labels. | 8–9 |
| `EXPLAIN.triangleAngles` / `triangle-angles.js` | `apex:.4` (.2–.8), `height:.65` (.35–.9); `u` otherwise clamp(t/3); highlight 0–2 | `geometry(o)` returns vertices and interior angles. Copies of angle wedges rotate/translate into a semicircle; original wedges remain. Euclidean triangles only; rounded angle labels. | 10–11 |
| `EXPLAIN.circlePi` / `circle-pi.js` | `diameter:1` (.01–1000); `u` otherwise clamp(t/4); highlight `diameter` or `circumference` | `ratio(d)` exposes C=πd. Arc and straight tracer have equal lengths. Screen circle stays fixed size when units change; this is a length comparison, not simulated rolling. | 12 |
| `EXPLAIN.diceSums` / `dice-sums.js` | `sides:6` (2–6); highlight sum, default sides+1 | `distribution(sides)` enumerates every ordered pair. Grid, counts and probability denominator agree. Fair independent dice with faces 1..sides only; no loaded dice. | 13 |
| `EXPLAIN.coinTree` / `coin-tree.js` | `pHeads:.5` (0–1); highlight `HH`, `HT`, `TH`, `TT` | `outcomes(pHeads)` gives four joint probabilities. Two independent flips with a fixed probability. Branch lengths are schematic, not probabilities. | 14 |
| `EXPLAIN.coinFlips` / `coin-flips.js` | `pHeads:.5`; `seed:19` (0–2147483647); `trials:1000` (1–5000); `cursor` defaults to floor(t*100), clamped 1..trials; highlight `target` or `sample` | `sequence(o)` returns flips, prefix head counts, frequencies. First 12 outcomes are pictured; every trial up to cursor is plotted. Deterministic Bernoulli simulation, not real coin measurements. No monotonic-convergence claim. | 15–16 |
| `EXPLAIN.normalDistribution` / `normal-distribution.js` | `mu:0` (−100..100), `sigma:1` (.1–20), highlight 1, 2 or 3 | `pdf(x,mu,sigma)`; selected shaded interval and all three coverage brackets. Full normal distribution underlies percentages; view shows ±4σ. Density, not a histogram or a fitted-data assertion. | 17–18 |
| `EXPLAIN.skewDistribution` / `skew-distribution.js` | `direction:'right'` or `'left'`; `scale:1` (.1–10); highlight `mean`, `median`, `tail` | `statistics(o)` returns exponential/reflected-exponential mean, median, mode, pdf. Tail view stops at six scale units. An exact illustrative family, not a universal mean/median rule for all skewed data. | 19–20 |
| `EXPLAIN.derivative` / `derivative.js` | `kind:'quadratic'` from graph library; `at:1` (−2..2); `u` otherwise clamp(t/4); explicit `h` (−2..2) overrides u; highlight `secant` or `tangent` | `measure(o)` returns points, secant slope, analytic derivative and validity. u shrinks h from 1.6 to 0. At h=0 the analytic limit is used. Fixed review axes can clip other function/point combinations. | 21–22 |
| `EXPLAIN.integral` / `integral.js` | `kind:'quadratic'` (`linear`, `quadratic`, `sine`); `a:0,b:2` (−5..5; b raised to at least a+.01); `method:'left'`, `'right'`, `'midpoint'`; `n` (1–128), otherwise 4..64 from u or clamp(t/5); highlight `rectangles` or `curve` | `partition(o)` returns sample points, signed heights, sum and analytic integral. Auto-scaled axes; equal-width rectangles, correct negative contributions. No improper integrals, discontinuities, reverse bounds or symbolic integration. | 23–24 |
| `EXPLAIN.fractionModels` / `fraction-models.js` | `mode:'fraction'` or `'ratio'`; `numerator:3`, `denominator:4` (1–12; numerator clamped 0..denominator); `whole:80` (0–10000); `ratio:[2,3]` (each 1–8); highlight `pie`, `bar`, `part` | `model(o)` exposes fraction, percentage, part and ratio units. Equal pie sectors and separated equal bar cells; two-part ratios. No improper/negative fractions or multi-part ratios. Rounded values are marked. | 25–26 |

The fixed review times do not run an animation when the page advances between slots. In a teaching scene,
drive `p`, `u`, `h`, `n`, `cursor`, highlights and labels with that scene's timeline. Do not play the review
index as a lesson: adjacent frames intentionally switch topics or scales.

## Verification and review handoff

Run from this folder:

```powershell
node scripts/check_math_assets.js --record
./scripts/check_math_text.ps1
```

Current result: **3,698 assertions, 280 draw calls, all 27 showcase frames, PASS.** Checks load the actual
manifest and actual FLAT implementation into Node's VM, exercise EXPLAIN.Renderer with a strict Canvas API
double, reject nonfinite geometry and negative radii, check balanced state and label suppression, compare
deterministic call sequences after other times, and validate independent mathematical facts and geometry.
They include dense endpoint tiling probes, triangle side/area preservation, numerical normal-probability
integration, exact 64-square rice counts, and Riemann-sum convergence for the stated example.

The corrected GDI+ text pass measures **455 labels**, finding **zero out-of-frame labels and zero text-box
collisions** for the review slots. GDI+ is not Canvas: font weight, shaping, fallback glyphs, leader placement,
glows, graph collisions and anti-aliasing still require the actual browser stills. No frames have been seen.

Claude's review priorities:

1. Frames 0–3: nesting, number-line callout leaders, five-graph tick legibility, slope/area labels.
2. Frame 6: all digits in the two exact rice totals; keep them at 36 px or larger.
3. Frames 8–12: triangle identities and leftover areas, assembled angle wedges, matching circumference length.
4. Frames 13–20: matrix/bar labels, tree leaders, normal brackets, separated mean/median callouts.
5. Frames 21–26: tangent endpoint, thin n=64 rectangles, fraction/percentage alignment.
6. Sample p=0,.25,.6,1 and u=0,.5,1 in a separate review to assess entrance and secondary motion. The still
   index's fully built slots do not establish playback quality.

No known JavaScript throw remains for the provided scene or exercised option sets. The browser must support
BigInt and Canvas 2D, and custom graph callbacks can throw if the caller supplies an unsafe function. Missing
manifest dependencies are ordinary load failures; the pack does not silently fabricate replacement modules.

## Storage record

Planned peak additional usage was bounded at **5 MiB**, including source, docs, inventories and check receipts.
The local read-only disk check before writing returned **308,803,977,216 bytes free**, above the required
53,687,091,200-byte reserve after that bound. No workspace copies, external reads, installs, staging trees,
renders or cleanup were performed. The external Workflow helper was not read or run because this task's
current instruction restricts work to this folder; the local equivalent used `shutil.disk_usage('.')`.

## Parts

All 17 pieces implement [EXPLAIN.parts](../../PARTS.md). Pie sectors, rearrangement triangles and angle wedges have authored outlines. Plot clips are scoped with moved primitives. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('fractionModels', V, {p: 1, t: 2.4});
EXPLAIN.fractionModels.draw(ctx, V, {
  p: 0, only: ['pie'],
  parts: {'pie': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-math.js) and [nine-frame list](../../assets/math/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.
