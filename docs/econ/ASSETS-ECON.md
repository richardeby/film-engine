# Economics assets

Built 26 November 2026 from `brief.md`. Eleven plug-ins cover all eight requested
topic groups. This is an asset library and still-review scene, with no narration,
audio, video, browser use, network access or installs. Visual review is pending.

## Loading and common contract

`explain/_manifest.js` retains the original nine entries, then loads
`explain/pieces/econ/_helpers.js` and all eleven pieces. The original kit,
renderer and six pieces are unchanged; the offline check verifies their hashes.
No kit changes are requested.

```js
EXPLAIN.supplyDemand.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: 1, t: 2.4, labels: true, mode: 'shift', u: 1,
  highlight: 'equilibrium'
});
```

Each piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. Every file
has a call/options header. Each draw uses **local 1280 × 720 design coordinates**;
`V` maps them to screen pixels and defaults to identity when omitted. For a
centered half-size panel, use `FLAT.view(640, 360, 0.5)`. Unlike the brain piece,
these units are layout pixels, not anatomical/world units.

| Option | Meaning |
|---|---|
| `p`, default 1 | Build 0–1, clamped. At 0 nothing is painted. Staggered entrances, slight decorative overshoot, eased line drawing. Quantitative values and data positions never overshoot. |
| `t`, default 0 | Seconds for deterministic secondary motion: breathing callout rings, edge marks, travelling signals. It does not silently advance economic states. |
| `labels`, default true | False keeps content, names, values, cells, card bodies, axes and real colour keys; titles, notes, qualifications and detached annotations hide. See [Labels](../../PARTS.md#labels). |
| `highlight` | A semantic key or array of keys listed below. Uses the kit's coral accent or a pulsing dot. |
| `u`, default 1, where supported | Explicit economic animation progress, independent of the entrance `p`. See per-piece descriptions. |

Pieces paint transparently; scenes own `FLAT.ground` and `FLAT.vignette`.
All colours come from `FLAT.C`, and labels use `FLAT.label` / `FLAT.callout`.
Labels are 36 px or larger at identity scale. Scaling the whole piece down also
scales its text; use the full-size view for instructional reading.

Data-based pieces expose `calculate(o)`. A structurally invalid example returns
`{valid:false, reason}` and draws an explanatory placeholder instead of a broken
diagram. Omitted/nonfinite scalar options use their documented defaults;
invalid arrays are rejected. Supply/demand also returns `atPrice(p)` for finite
prices. `monetaryPolicy.calculate` returns the direction and propagation states.
`circularFlow` and `marketStructures` are symbolic diagrams without numeric models.

These are bounded teaching layouts, not an automatic dashboard. Keep custom
names short (roughly 12 characters for goods/countries/basket items, 18 for
projects; shorten further when using four basket items). Use ordinary-sized
values; long numbers or names need a caller-authored layout. Numeric validation
does not establish pedagogical validity. No clipping/fit guarantees are made for
arbitrary custom labels. The model formulas are broader than the showcase layout.

## Pieces and states

### 1. `supplyDemand` — `supply-demand.js`

`EXPLAIN.supplyDemand.draw(ctx, V, o)` draws inverse linear demand
`P = a − bQ` and supply `P = c + dQ`.

- `demandIntercept:12`, `demandSlope:0.1`, `supplyIntercept:0`, `supplySlope:0.1`.
- `mode`: `equilibrium` (default), `shift`, `movement`, `imbalance`, `shortage`,
  `surplus`. These are presentation modes, not forced classification: the
  displayed shortage/surplus label is calculated from the actual price.
- `shift`: `demandShift:2`, `supplyShift:0` are changes in **inverse-curve
  intercepts**, multiplied by `u`. A positive supply intercept shift raises
  supply prices at every Q (a decrease in supply). The old curve is dashed.
  Both shifts can be zero, positive or negative if intersections stay nonnegative.
- `movement`: `fromPrice:6`, `toPrice:8`; `u` interpolates own price along an
  unchanged demand curve. This is not a sequence of market equilibria. The
  supply curve is context; it does not move in this mode.
- `imbalance`: `lowPrice:4`, `highPrice:8` simultaneously compare Qd and Qs.
  Single `shortage` / `surplus` modes take `price` (defaults 4 / 8 respectively).
- Axes: `qMax:120`, `pMax:14`. Choose bounds containing intersections and all
  chosen price/quantity markers. Curves are clipped; markers/callouts are not.
- Highlights: `demand`, `supply`, `equilibrium`.
- `calculate`: original/shifted equilibria and an `atPrice` function returning
  Qd, Qs, shortage and surplus. Uses nonnegative quantities.

Can show equilibrium, shifts, own-price movements, excess demand and excess
supply. Cannot explain adjustment speed, welfare areas, nonlinear curves,
price-control enforcement, expectations or multi-market feedback.
Showcase 0: demand shift. Showcase 1: shortage/surplus. The additional movement
mode is checked offline and ready for a timeline, but has no separate review frame.

### 2. `elasticity` — `elasticity.js`

`EXPLAIN.elasticity.draw(ctx, V, o)` compares two constant-elasticity demand curves.

- `price0:10`, `price1:12`, `quantity0:100`, `elasticities:[2,0.5]`.
- `examples:['One brand','Table salt']`: qualitative example labels only;
  coefficients are hypothetical and are not estimates for these goods.
- `u` interpolates price. Q is recalculated from `Q0 × (P/P0)^(-e)`.
- Highlights: `elastic`, `inelastic` (left/right panel positions).
- Identical axes across panels; the Q range expands if endpoints require it.
  `calculate` exposes quantities and ordinary initial-value percentage changes.

Can compare point-elasticity magnitudes and finite price responses. The printed
`|Ed|` is the constant coefficient, not a midpoint/arc estimate from the two
endpoints. Not a slope-only comparison, revenue calculator, cross elasticity
or income elasticity tool. Showcase 2.

### 3. `inflation` — `inflation.js`

`EXPLAIN.inflation.draw(ctx, V, o)` has two independent examples.

- `mode:'basket'`: `basket` has 1–4 `{name,quantity,basePrice,price}` entries;
  all quantities and prices must be positive. Defaults: bread 2 at $2→$2.20;
  milk 1 at $4→$4.40; bus rides 2 at $1→$1.10. `u` interpolates current prices.
- `mode:'values'`: `rate:0.03`, `years:10`, `nominal:1000`,
  `nominalGrowth:0.05`. `u` advances illustrative time to `years*u`.
  Rates must exceed −1, years are 0–100, starting money is positive.
  Fractional years use the annual growth factor raised to fractional time.
- Highlights: `basket`, `purchasingPower`, `nominal`, `real`.
- `calculate`: base/current basket cost, index, period inflation, price factor,
  nominal/real balances and purchasing power of a **separate fixed $100**.

Can illustrate a fixed-basket price index, changes in money's purchasing power,
and deflating a nominal value. Cannot reproduce an official statistical CPI or
infer economy-wide inflation from these three items. Values mode does not use
the basket's 10% change as its annual rate. Showcase 3–4.

### 4. `monetaryPolicy` — `monetary-policy.js`

`EXPLAIN.monetaryPolicy.draw(ctx, V, o)` shows the interest/borrowing-cost channel.

- `shock:1` (tightening), `shock:-1` (easing); sign determines direction.
- `u` stages four arrows with normalized starts `[0,0.18,0.46,0.78]`. Those are
  **graphic timing fractions**, not economic lag estimates.
- Highlights: `rate`, `borrowing`, `spending`, `inflation`.
- `calculate` returns four signed effects and their graphic progress.

Can show expected causal directions, uncertainty and lags. Inflation **pressure**
falling does not mean the price level falls. Cannot predict effects, prescribe
rates, show all transmission channels, or describe every country's institutions.
Showcase 5–6 covers tightening and easing.

### 5. `gdp` — `gdp.js`

`EXPLAIN.gdp.draw(ctx, V, {values:{C,I,G,X,M}, unit, ...common})`.

- Defaults: `{C:600,I:200,G:250,X:100,M:150}`; total 1,000.
- `unit:'Illustrative units'`; all values must share a period, unit and valuation
  basis. `values` can partially override defaults. Negative I is supported for
  examples involving inventory rundown; the caller must supply sensible accounts.
- Highlights: `C`, `I`, `G`, `X`, `M`. Data changes are discrete authored states.
- `calculate`: merged values, GDP total and net exports.

I is gross private domestic investment; G includes public investment. Can show
the expenditure identity and explain the import subtraction. Cannot treat stock
purchases as I, transfers as G, or chained real component values as automatically
additive; not an input-output table or welfare index. Showcase 7.

### 6. `circularFlow` — `circular-flow.js`

`EXPLAIN.circularFlow.draw(ctx, V, {households, firms, flow, ...common})`.

- Names default to `Households`, `Firms`; change them for a consistent authored
  example. `flow:1` enables symbolic travelling signals; `flow:0` stops signals.
  Positive values currently act as an on/off state, not a numeric magnitude.
- Highlights: `factors`, `income`, `goods`, `spending`.
- Inputs and consumption spending go households→firms; factor income and goods
  go firms→households. The amber paths are money; cool paths are real flows.

Can illustrate the two-sector circular flow. Simplified: no government, saving,
finance, depreciation or foreign trade. No transaction sizes or accounting
calibration are implied by the signals' speed or count. Showcase 8.

### 7. `econCompoundInterest` — `compound-interest.js`

`EXPLAIN.econCompoundInterest.draw(ctx, V, {principal:1000, rate:0.05, years:10,
periods:1, u:1, ...common})`.

- Positive principal, nominal annual rate 0–1, integer years 1–100, integer
  compounding periods per year 1–365. Rates are decimals; 0.05 means 5%.
- `u` advances **completed crediting periods**: `k=floor(years*periods*u)`.
  Curve vertices are actual credited balances; straight joins guide the eye.
  Up to 501 vertices are drawn for long/high-frequency examples.
- Highlights: `compound`, `simple`, `principal`.
- `calculate`: compound, simple and total interest at the current period, plus
  the full-horizon balance and sampled series.

Can compare `P(1+r/m)^k` with `P(1+r*k/m)` using the same stated nominal rate.
Cannot model variable rates, contributions, amortization, negative rates, taxes,
fees or inflation. Showcase 9–10: years 5 and 10 with annual compounding.

### 8. `opportunityCost` — `opportunity-cost.js`

`EXPLAIN.opportunityCost.draw(ctx, V, {alternatives, choice, ...common})`.

- 2–3 `{name,benefit}` alternatives; nonnegative comparable **net** benefits.
  Defaults A=100, B=80, C=30 units. `choice` is a zero-based index, default 0.
- One indivisible resource, mutually exclusive uses; data/choice changes are
  authored discrete states. Equal next-best values choose the first tied entry.
- Highlights: `chosen`, `forgone` (only the next-best forgone project).
- `calculate`: chosen index, forgone index and cost.

Can show that opportunity cost is the next-best forgone value, not the sum of
all rejected alternatives. Cannot measure subjective values automatically,
compare incommensurable benefits, handle joint choices or incorporate risk.
Showcase 11–12 selects A then B, making the opportunity cost change from 80 to 100.

### 9. `comparativeAdvantage` — `comparative-advantage.js`

`EXPLAIN.comparativeAdvantage.draw(ctx, V, o)`.

- `mode:'costs'` or `'trade'`; `countries:['A','B']`, `goods:['Wheat','Cloth']`.
- `productivity:[[4,2],[1,3]]`: row=country, column=good, units per worker-day.
- `labour:[10,10]`: worker-days; `baselineShares:[0.5,0.5]`: fraction devoted to
  the first good before trade. All technologies and labour totals positive.
- The lower opportunity-cost country specializes fully in good 0; the other
  in good 1. Equal costs get an explanatory placeholder (no strict advantage).
- `trade:{good0:12,good1:12}`; positive quantities cannot exceed specialized
  output. `u` stages a balanced exchange, starting from specialized output.
- Highlights: `A`, `B` (country indices, even when renamed), `trade`.
- `calculate`: costs, baseline and specialized production, consumption, gains,
  trade ratio, `betweenCosts` and `bothGain`. `bothGain` means neither country
  loses any good and each gets strictly more of at least one good. The label
  does not claim gains if a custom trade fails that check.

Can demonstrate a feasible two-country trade with mutual bundle improvements.
The teal and blue arrows denote first-good and second-good exchanges. Cannot
predict actual trade, distributional effects, adjustment costs, endogenous
prices or welfare for all possible preferences. Assumes linear technology,
divisibility, fixed resources, full employment and no trade costs. Showcase 13–14.

### 10. `marketStructures` — `market-structures.js`

`EXPLAIN.marketStructures.draw(ctx, V, {...common})` displays the four textbook
ideal types; `EXPLAIN.marketStructures.TYPES` exposes the small category library.
Highlights: `competition`, `monopolistic`, `oligopoly`, `monopoly`.

Can compare seller numbers, product differentiation, price taking and entry
barriers. Icons denote many/few/one, not literal counts or market shares.
Cannot rank welfare, diagnose an industry without defining its market, or imply
a monopolist can choose any price and quantity independently. Showcase 15.

### 11. `businessCycle` — `business-cycle.js`

`EXPLAIN.businessCycle.draw(ctx, V, {data:[100,108,116,111,104,110,119],
peakIndex:2, troughIndex:4, u:1, ...common})`.

- 5–100 positive real-output indices at equally spaced schematic times. The
  specified internal peak and trough must delimit strictly rising, then falling,
  then rising runs. This intentionally simpler version rejects more complex series.
- `u` moves the marker along the piecewise-linear path without changing history.
- Highlights: `expansion`, `peak`, `recession`, `trough`.
- `calculate`: validated series, turning indices and interpolated marker value.

Can show phase ordering and renewed expansion. No fixed period, dates, percent
growth, potential-output estimate or official recession determination is implied.
A broad recession may include noise in individual indicators; this diagram
deliberately omits that noise. Showcase 16–17.

## Review and checks

- `scenes/_assets-econ.js`: 18 still-review frames, `explain:true`, 24 fps,
  duration `18/24`; each piece is fully built at a chosen explicit state.
- `assets/econ/showcase.json`: exact frame/description map. One or two frames
  per piece. It is not a paced instructional film.
- `FACTS-ECON.md`: label/claim register, calculations, textbook topic bases and
  marked simplifications.
- `node scripts/check_econ.cjs`: local no-dependency check. Executes real kit
  and piece code against a strict command-recording Canvas stub, including
  partial entrances, data progress, both label states, invalid data, time-order
  independence and transformed views. It does not produce images.
- `assets/econ/check-final.json` and `assets/econ/CHECKS.md`: results, limitations
  and retained failure/rerun history.

All pieces are **implemented and checked offline; visually unverified**. The
expected next review is Claude's actual 1280×720 still rendering, especially
font fit, leader-line crossings, colour contrast and the partial-build animation.
There are no known exceptions in the exercised calls. Actual Canvas/font behavior
and the appearance of arbitrary custom data remain unverified.


<!-- parts-d -->
## Parts

All 11 APIs in this pack are covered by the group D retrofit. Cards and data rows own their text. Market curves use demand, supply, shifted-demand and shifted-supply; compound interest uses principal, simple and compound; business-cycle markers use peak, trough and current.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.supplyDemand.draw(ctx, V, {p:1, parts:{'demand':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/econ/parts.json) and [review scene](../../scenes/_parts-econ.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `supplyDemand:demand`, `inflation:basket-Bread`, `businessCycle:peak`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.


## econScalePipes - What are economies of scale?

Comparison, sixteen seconds, using EXPLAIN.pageKit and EXPLAIN.motion.comparison directly. One setting, the pipe's width, has values 1 and 2. Two rings show the pipes' open ends, 80 and 160 pixels wide inside equal 6 pixel walls, so the openings are one to four in area. At 0.6-3 seconds amber runs once around both rings while each wall is laid flat: 251.3 and 502.7 pixels, named material 1 and 2. Those strips are the floors that one and four equal tanks stand on. At 3.2-6.6 seconds equal streams fill one tank beside four, all at the same rate. At 6.8-8.6 seconds the wide floor separates into four shares, one under each tank. At 8.8-11 seconds one share travels to the narrow side and lands under the narrow strip on the same left edge; at 11-12.6 seconds a coral outline marks the missing half and the number 1/2 lands. The finished picture holds for 3.4 seconds.

Named parts: title, stage, note; narrow-pipe, narrow-pipe-name, narrow-floor-guide, narrow-wall, narrow-material-name, narrow-material, narrow-tank-1; wide-pipe, wide-pipe-name, wide-floor-guide, wide-wall, wide-material-name, wide-material, wide-tank-1 through wide-tank-4; one-tank-guide, one-tank-share, saved-half, one-tank-number, one-tank-name. Falling water is transient and unowned. No ground is painted by the piece. Text is at least 36 pixels, the title 44 and the numbers 64.

Film scenes can scrub p or phase, use labels:false to hide title, stage and note, and select pipes, walls, tanks or the one-tank result. Appended showcase frames 18-20 show p=1, 0 and 0.5. Basis: E001-E011 in this page's appended ledger section. The comparison counts the pipe's material for one tank, not total expense, digging, pumping or labor.
