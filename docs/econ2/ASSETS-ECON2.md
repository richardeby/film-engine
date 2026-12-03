# Money and decisions: reusable explainer assets

Eight pieces, with fifteen still-review states. No film, narration, audio, browser run or rendered images were made. Status: **implemented and checked offline; visual review pending** for every piece.

Load through `explain/_manifest.js`. Its existing entries are unchanged; the pack helper and eight pieces follow the narrator. `flat.js`, `film.js` and all six existing pieces are preserved byte-for-byte. No kit changes are requested.

## Common drawing contract

```js
const V = { ox: 0, oy: 0, s: 1 }; // local pixel units, 1280 x 720
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.budget.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.4), t,
  labels: true, highlight: 2, emphasis: 1, alpha: 1
});
```

Every piece also registers in `EXPLAIN.pieces` under the same name. Calls below accept `(ctx, V, o)`; omitted `V` is the identity view. A valid 2D canvas context, `FLAT`, `EXPLAIN` and the pack helper must exist. Use the manifest order.

| State | Meaning |
|---|---|
| `p` | Build 0..1, default 1. Zero draws nothing. Fade/rise with a slight positional overshoot; groups stagger. Data values never overshoot. |
| `t` | Seconds, default 0. Deterministic callout breathing, signal motion and small icon details; independent of numerical scenario time. |
| `alpha` | Overall opacity 0..1, default 1; respects and restores the caller's context. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | The selection listed below. Drawn with coral emphasis, a color change, or dimming of the other series, depending on the piece. |
| `emphasis` | Highlight strength 0..1, default 1, for outlines. Savings uses selection-based dimming; text color emphasis is categorical. |

Pieces do not paint a ground. They use only kit palette tokens and helpers, including `FLAT.callout`. Labels are at least 36 local pixels, titles 46; shrinking `V.s` also shrinks the text. Default layouts are for the full frame. Every draw is stateless with balanced save/restore. Invalid model data returns `{ok:false,error}`; draw displays that message rather than calculating invalid geometry. Default and documented option shapes are expected; these are not arbitrary-object deserializers.

Models accept a broader numerical range than the full-frame labels can comfortably display. Keep custom names short, choose sensible magnitudes and review the custom layout. No automatic font shrinking, clipping or silent data normalization is used. Plain dollar signs denote illustrative money units, not jurisdiction-specific tax or card rules.

## Calls, data and boundaries

| Piece / file | Call and options beyond common states | Can show / cannot show |
|---|---|---|
| Budget / `budget.js` | `EXPLAIN.budget.draw(ctx,V,o)`; `income:3000`, `fractions:[.5,.3,.2]`, `names:['Needs','Wants','Savings / debt']`. Highlight `0..2` or `'income'`. `model(o)` returns allocations. | Any three-category allocation summing to 1. Amounts are shares of take-home income. Default is an example 50/30/20 rule; the 20% category includes extra debt repayment. Cannot determine a household's needs or recommend a budget. |
| Credit / `credit.js` | `EXPLAIN.credit.draw(ctx,V,o)`; `mode:'growth'|'payoff'`, `balance:1000`, `apr:.24`, `months:12`, `minimumRate:.03`, `minimumFloor:25`, `payment:100`. Highlight `'interest'`, `'minimum'` or `'fixed'`. `compound(o)` and `payoff(o)` expose calculations. | Growth shows start/month 1/month 2 and an editable final-month summary. Payoff compares minimum payments with fixed payments. APR is a fraction. Monthly model, no fees or new charges; actual card daily accrual, grace periods, issuer terms and statement dates are absent. Payoff records non-amortizing/1,200-month-limit states instead of promising a payoff. |
| Saving / `savings.js` | `EXPLAIN.savings.draw(ctx,V,o)`; `annual:3000`, `rate:.05`, `startAge:25`, `endAge:65`, `earlyStart:25`, `earlyStop:65`, `lateStart:35`, `lateStop:65`. Highlight `'early'|'late'`. `model(o)` returns schedules, balances, contributions and growth. | Compare annual contributions at the same constant rate, including saving for a while then letting the balance grow. End-of-year deposits: interval `[25,35)` has 10 deposits at ages 26..35. No initial balance. No negative returns, losses, inflation, tax, fees or prediction. Lines join annual snapshots. |
| Market / `market.js` | `EXPLAIN.market.draw(ctx,V,o)`; `mode:'shares'|'index'`, `totalShares:100`, `held:10`; index `baseIndex:100`, `stocks:[{name,shares,base,price}]` (1..4). Highlight `'ownership'|'exchange'|'index'`. `ownership(o)` and `index(o)` expose calculations. | Ownership fraction, secondary-market trade and a market-cap-weighted price index with a fixed divisor. Defaults A/B/C have 100 shares each, base prices 10/20/30 and current prices 12/18/33. No live prices, trading recommendations, dividends, corporate actions, index funds or full order-book mechanics. |
| Game theory / `game-theory.js` | `EXPLAIN.gameTheory.draw(ctx,V,o)`; `payoffs:[[[3,3],[0,5]],[[5,0],[1,1]]]`, `rows:['Cooperate','Defect']`, `cols:['Cooperate','Defect']`, `selected:[0,0]`, `bestResponses:true`. Highlight `'equilibrium'|'selected'`. `analyze(o)` computes best responses and pure Nash cells, including ties. | Any finite 2x2 utility game, with higher payoffs preferred. The "A cooperation dilemma" title is used only for the default payoff/strategy combination. All pure Nash cells are outlined; the callout points to the first. No mixed-strategy solver, repeated games, negotiations or real-world outcomes. |
| Supply chain / `supply-chain.js` | `EXPLAIN.supplyChain.draw(ctx,V,o)`; five `names`, `capacities:[12,10,4,8,9]`, `release:9`, `hours:2`. Highlight `'bottleneck'` or index `0..4`. `model(o)` returns every stage's rate and queue. | Five serial processes; configurable manufacturing or service labels. Shows minimum capacity, output, and the first growing queue in the caption; model returns all queues. Tied bottlenecks are supported. Zero-delay continuous flow with empty initial queues, no yield losses. No stochastic delays, branching, transport simulation, finite buffers or control policies. |
| Tax / `tax.js` | `EXPLAIN.tax.draw(ctx,V,o)`; `mode:'brackets'|'increment'`, `income:55000`, `extra:1000`, `brackets:[{upTo:10000,rate:.1},{upTo:40000,rate:.2},{upTo:Infinity,rate:.3}]`. Final `upTo:null` also means Infinity for JSON callers. Highlight bracket index, `'marginal'` or `'effective'`. `model(o)` exposes all slices and incremental tax. | 1..4 illustrative bands with nondecreasing rates. `income` means taxable income. Effective rate is null at zero income; marginal rate is the rate on the next dollar, including at thresholds. Extra income can cross multiple bands. No actual tax code, deductions, credits, benefits phase-outs or filing advice. |
| Money / `money-creation.js` | `EXPLAIN.moneyCreation.draw(ctx,V,o)`; `mode:'lending'|'centralBank'`. Lending: `deposit:1000`, `reserveRatio:.1` (1%..100%). CB: `reserves:150`, `currency:50`, `equity:0`, `purchase:100`. Highlight `'reserves'|'loans'|'purchase'`. `lending(o)` and `centralBank(o)` expose accounting. | Three-round textbook deposit chain and its conditional infinite limit; separate central-bank asset purchase **from a commercial bank**. All starting CB assets are bonds, equity defaults to zero. This is not a general model of modern credit creation, monetary policy or purchases from nonbanks. The selling bank must own enough bonds; its complete starting balance sheet is outside this piece. |

The helper `EXPLAIN.econ2.chart(ctx, options, state)` takes arbitrary nonnegative series of `[x,y]` points, a box, positive x/y maxima, ticks and formatters. It uses straight segments and explicit scales. It is shared infrastructure, not a ninth registered piece. Other helpers handle view transforms, entrances, panels, callouts, flows, text and a small symbolic icon library.

## Review scene

`scenes/_assets-econ2.js` sets `window.SCENE` with `explain:true`, `fps:24`, `duration:15/24`. Its frames are discrete review plates; playing them as a clip is not an intended teaching sequence. Every plate is fully built, labelled and frozen at `t:2.4`.

| Frames | Asset state |
|---|---|
| 0 | Budget; 50/30/20, savings/debt highlighted |
| 1, 2 | Credit; monthly compounding, then minimum versus fixed payment |
| 3, 4 | Saving; 40 versus 30 deposits, then 10 early versus 10 late deposits |
| 5, 6 | Market; ownership/trade, then index calculation |
| 7, 8 | Game theory; Nash, then mutually preferred cooperation |
| 9, 10 | Supply chain; factory bottleneck, then warehouse bottleneck after factory capacity rises |
| 11, 12 | Tax; marginal/effective rates, then the next $1,000 |
| 13, 14 | Money; toy reserve chain, then balanced central-bank purchase |

The machine-readable labels are in `assets/econ2/showcase.json`. All assumptions, reference pointers and expected values are in `FACTS-ECON2.md`.

## Validation and review limits

Run `node scripts/check_econ2.cjs` from this folder; it uses only Node built-ins. `--text` adds an audit of all showcase labels and approximate bounds. The check loads the actual manifest and scene, verifies mathematical identities and edge cases, exercises 888 draw calls across build/time/data states, checks label suppression and context restoration, compares repeated drawing-command traces, and checks protected-file hashes. See `assets/econ2/VALIDATION.md` for run receipts and the independent decimal calculation.

No render-time exception is known in the exercised cases. A mock context cannot prove browser font metrics, actual Canvas drawing, leader-line placement, legibility or watched motion. Claude's rendered stills and visual fixes remain necessary. Custom data/layouts also need visual review; passing a numerical validation does not certify every custom label fits.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. Budget categories own both their proportional segments and cards. Savings/credit summaries and curves share early/late or minimum/fixed IDs. Payoff cells are children of their strategy row; tax brackets reuse their lower-bound IDs across bar and table.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.budget.draw(ctx, V, {p:1, parts:{'needs':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/econ2/parts.json) and [review scene](../../scenes/_parts-econ2.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `budget:needs`, `savings:early`, `gameTheory:row-Cooperate/Defect`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
