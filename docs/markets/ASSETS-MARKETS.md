# Stock markets: reusable assets

Twelve pieces cover all nine topics in `brief.md`. Every piece is **implemented with native movable parts and checked offline; browser and artistic review pending**. These are reusable assets and still-review scenes, with no film, narration, audio, fetched data or real tickers. All financial examples are hypothetical and educational, with no advice or recommendations.

Load `explain/_manifest.js`. Thirteen scripts (one helper plus twelve pieces) are appended after all existing entries. Every public piece has the same object registered at `EXPLAIN.markets<Name>` and `EXPLAIN.pieces.markets<Name>`. The helper is `EXPLAIN.marketsKit`. The original library index is retained as supplied; this guide is the markets addendum.

## Common call and controls

```js
const V = {ox:0, oy:0, s:1};
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.marketsOrderBook.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1), t,
  alpha: 1, labels: true,
  highlight: 'spread'
});
```

| Option | Contract |
|---|---|
| `V` | Maps local 1280x720 coordinates by `ox + x*s`, `oy + y*s`. Omitted view is identity. All text is at least 36 local pixels in teaching plates; titles are 46. Scaling a piece scales text too. |
| `p` | Build progress, clamped 0..1; default 1. Fades shapes and builds straight lines by arc length. Numerical values never count up, move to a false value, or overshoot. Zero paints nothing unless a part has its own build override. |
| `t` | Seconds, default 0; deterministic decorative pulses and the theta clock hand. It never chooses a financial state, price, return or elapsed financial day. |
| `alpha` | Whole-piece opacity, default 1, multiplied by the caller's alpha. Canvas state is restored. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A part ID or array of IDs. Supports full paths (e.g. `bids/level-49.9`) and relative names. The kit's coral accent emphasizes the selection. |
| `parts`, `only`, `except` | Native [PARTS.md](../../PARTS.md) options. `parts[id]` supports independent `p`, `highlight`, `alpha`, `hide`, `dx`, `dy`, `scale`, `rotate`, `origin`. Exact IDs are case sensitive. |

Each piece exposes `model(o={})`, a pure calculation or fixed teaching-state selector. Unsupported data returns `{ok:false,error}`. `draw` paints a labelled correction panel instead of invalid geometry. Inputs must be ordinary option objects, not hostile arbitrary objects. Explicit numerical inputs are validated, not silently replaced with defaults; presentation controls use safe fallbacks. No options or shared models are mutated.

No piece paints its own ground. Dependencies are only the unchanged `FLAT`, `EXPLAIN` and `EXPLAIN.parts` loaded by the manifest. `EXPLAIN.motion` can drive the progress or move a captured part; these pieces do not require CPU offscreen layers or DOM APIs. There is no dynamic asset loading, network access, image bitmap, external font request or runtime package dependency.

## Assets and states

All calls below are `EXPLAIN.<name>.draw(ctx,V,o)` and `EXPLAIN.<name>.model(o)`, in addition to the common controls above. Source filenames are relative to `explain/pieces/markets/`.

| Name / file | Specific options and states | Teaching scope and limits |
|---|---|---|
| `marketsShare` / `share.js` | `totalShares:20`, `held:4`. Whole numbers: total 1..40, held 0..total. Returns fraction. | Each equal tile is one share; 4/20 is 20% ownership. Amber tiles identify the holding. A bounded class of equal shares, not physical ownership of individual machines or guaranteed dividends. Rights can differ between classes. |
| `marketsOrderBook` / `order-book.js` | `bids`, `asks`: arrays of `{price,size}`, 1..3 distinct levels per side. Price .01..999, positive whole size 1..9999. Default bid levels 49.9/49.8/49.7 with 80/120/200 shares; asks 50.1/50.2/50.3 with 60/140/220. Sorted copies returned, with best bid/ask and spread. | Visible aggregate book at one venue. Best prices are the first rows; spread = lowest ask minus highest bid. Size is text, not proportional row area. Rejects crossed/locked books. No matching engine, hidden liquidity, fees, clearing, settlement, routing or queue priority. |
| `marketsOrderTypes` / `order-types.js` | `phase:'waiting'` or `'gap'`, default waiting. Three fixed BUY examples. Gap has a triggering price of 53 against a buy stop of 52. | Market seeks current available asks; limit buys at 50 or less and does not fill in either snapshot; stop means **stop-market**, becoming a market order after its trigger. Examples assume sufficient sell liquidity. Snapshots are separate instructions, not three orders competing in one book or a replay of fills. Sell orders and stop-limit are outside scope. |
| `marketsIPO` / `ipo.js` | `stage:0..4`, default 2. Selects attention on underwriters, roadshow, pricing, listing and lock-up. | A typical underwritten IPO, with offer price 20 and a hypothetical first trade of 23. Lock-up agreements are made beforehand and may span listing. New-share proceeds go to issuer; existing selling holders get their proceeds, with fees reducing net cash. No universal lock-up term, filing timetable or legal checklist. |
| `marketsLongCall` / `long-call.js` | `strike:50`, `premium:5`, `spot:60`. Strike 1..500, premium .01..80% of strike, expiry share price 0..1000. | Expiry P/L per share `max(S-K,0)-premium`. Default payoff 10, profit 5, break-even 55, max loss 5. Positive slope continues past the displayed right boundary; no finite maximum profit. No pre-expiry price, exercise decision or probability. |
| `marketsLongPut` / `long-put.js` | Same bounds, default `spot:40`. | Expiry P/L per share `max(K-S,0)-premium`. Default payoff 10, profit 5, break-even 45; max loss 5, max profit 45 at share price zero. Share price does not go below zero in this model. |
| `marketsCoveredCall` / `covered-call.js` | Same strike/premium/spot bounds, plus `stockCost:50`, between 1 and 500 and constrained by `premium < stockCost <= strike+premium`. Default `spot:60`. | Combined stock-plus-short-call expiry P/L per share `S-stockCost+premium-max(S-K,0)`. Own 100 shares and sell a matching 100-share call. Default maximum profit 5 and maximum loss 45; S=20 loses 25. The upper stock-cost restriction keeps this simple example's break-even meaningful; loss-only configurations are not drawn. Not a claim of safety. Early assignment, dividends, interest and fees omitted. |
| `marketsDelta` / `delta.js` | `delta:.6` in [-1,1], `move:1` in [-2,2], `premium:5` in [2,20]. Returns estimated option change and resulting premium. | Given local sensitivity, `change ≈ delta * share-price move`, other inputs fixed. +.6 and -.4 examples illustrate signs. Delta is supplied, not priced or estimated from market data. No interpretation as an exact probability, constant slope over large moves, or forecast. |
| `marketsTheta` / `theta.js` | `theta:-.05` in [-.5,0] dollars per elapsed day, `days:1` in [0,3], `premium:5` in [2,20]. | Given local negative-theta example: `change ≈ theta * days`. 5 becomes about 4.95 over one day or 4.90 over two days. Days are an explicit scenario input; the moving clock is symbolic. Not a constant decay law, a universal theta sign, or a claim that real observed option prices fall every day. |
| `marketsLeverage` / `leverage.js` | `equity:1000` in [100,10000], `borrowed:1000` in [0,2*equity], `change:-.2` in [-1,1] as a fraction. | Same starting equity, with and without debt. Financed asset position = equity + debt. Assets -20% makes 2x-funded equity -40%; assets -60% leaves negative equity -200 and a 120% loss. Debt is never clipped or erased. Bars encode initial funding fractions. Omits interest, fees, margin calls and forced liquidation; no current brokerage rules. |
| `marketsDiversification` / `diversification.js` | `scenario:'mixed'|'shared'`, `weights:[.25,.25,.25,.25]`; four nonnegative fractions must sum to 1. Fixed fictional companies A/B/C/D. | Mixed returns [-40%,0%,+10%,+10%] give -5% at equal weights; a shared -20% gives -20%. Returns are weighted by starting capital. Holdings can reduce company-specific exposure but cannot eliminate shared market risk. Four companies are a teaching minimum, not a recommended allocation or proof of adequate diversification. No variance, correlation estimation or efficient-frontier calculation. |
| `marketsCycles` / `cycles.js` | `u:0..1`, default 1, chooses a marker position. Fixed invented index [100,120,150,135,105,120,144]. | Linear chart, y-axis starts at zero. Descriptive bull rise, bear fall and possible recovery. 150 to 105 is -30%; 144 is still below the peak. Equal schematic time slots have no date, duration or repeating-period meaning. No classifier, forecast, recession definition or guaranteed recovery. |

The payoff curves use exact piecewise-linear kinks at the strike. The graph automatically fits zero, the strike and the worked expiry price. It does not smooth or extrapolate a curved option price. The zero-profit line and numerical y ticks establish sign; ticks too close to zero for 36 px labels are omitted rather than overlapped. Break-even and the example price have separate markers. The table always reports the exact worked values (formatted to two decimal places at most). All figures are **per share**; in the explicitly illustrated 100-share contract, multiply option cost and P/L by 100. Actual contract multipliers and deliverables may differ.

## Parts and hierarchy

Every piece owns its `title/heading`, `title/subtitle`, and `notes/line-1`, `notes/line-2`. Invalid data has `error/heading` and `error/reason` instead. These are real parts, including explanatory text, rather than an unowned overlay. Groups never gate traversal of children; progress and highlight resolve after entering each scope. Parent movement carries contained labels and rows.

| Piece | Main parts and children |
|---|---|
| Share | `company/share-1` through `company/share-N`, plus `company/caption`, `company/tile-key`; `holding/label`, `holding/value`; `ownership/label`, `ownership/equation`, `ownership/rights`. |
| Order book | `bids` and `asks` own `heading`, `price-heading`, `size-heading`, and `level-<price>/price`, `level-<price>/size`. Default first bid is `bids/level-49.9`. Separate `exchange/label`, `bid-to-match`, `ask-to-match`, `spread/equation`. |
| Order types | `market`, `limit`, `stop` own `name`, `definition/line-0..`, `example/line-0..`, `result/line-0..`. `stop/result/line-1` is present only in gap state. |
| IPO | `underwriters`, `roadshow`, `pricing`, `listing`, `lock-up` own `name`, `line-0`, `line-1`. Separate `sequence-1..4` and `proceeds/label`, `proceeds/recipient`, `proceeds/costs`. |
| Each payoff | `axes` owns tick groups `x-0..2/value`, `y-0../value`, `x-title`, `y-title`. Independent `profit-curve`, `strike/label`, `breakeven`, `example`. `worked/row-0..5` own `label` and `value`. Rows 0/1 = strike/premium; call/put rows 2/3 = expiry price/payoff; covered rows 2/3 = stock cost/expiry price; rows 4/5 = P/L/break-even. |
| Delta | `underlying`, `sensitivity`, `estimate` own `label`, `value`, `meaning`; `link-1`, `link-2`; `worked/equation`. |
| Theta | `clock/hand`, `clock/elapsed`, `clock/caption`; `premium/before` and `premium/after` own `label` and `value`; `estimate/theta`, `estimate/change`. |
| Leverage | `funding/equity`, `funding/debt`, `funding/legend`. `cash-only` and `leveraged` own `heading`, `assets`, `debt`, `equity`, `profit`. Zero debt has zero-area debt geometry. |
| Diversification | `basket/holding-A..D` each own `allocation`, `name`, `weight`, `return`. `basket/heading`, `basket/weight-heading`, `basket/return-heading`. `result/heading`, `result/value`, `result/method`, `result/comparison`, `result/case`. |
| Cycles | `axes` with y ticks/titles; `bull-rise/label`, `bear-fall/label`, `recovery/label`; `peak/label`, `trough/label`, `cursor`. |

Annotation text disappears with `labels:false`; content text remains. Price-level IDs change only if prices change; share IDs change with total count. Recapture when mode/data changes, especially payoff tick choices or stop state. Shapes use geometric selection envelopes, not pixel segmentation. The complete default captures are retained in the check receipt.

```js
const P = EXPLAIN.parts;
const base = {p:1,t:2.4,labels:true};
const list = P.list('marketsOrderBook', V, base);
// Deep child builds independently while the rest is at zero.
EXPLAIN.marketsOrderBook.draw(ctx,V,{
  ...base,p:0,only:['bids/level-49.9'],
  parts:{'bids/level-49.9':{p:1,dx:120,dy:30,highlight:1}}
});
// Movement: the rest retains the real gap, and the row carries its labels.
EXPLAIN.marketsOrderBook.draw(ctx,V,{...base,except:['bids/level-49.9']});
EXPLAIN.marketsOrderBook.draw(ctx,V,{
  ...base,only:['bids/level-49.9'],
  parts:{'bids/level-49.9':{dx:120,dy:30,scale:1.2}}
});
```

Keep chart axes with their curves when teaching numeric relationships. A detached curve or moved tick is an editor capability, not a valid new chart. The exploded and pull-out plates are explicitly diagnostic views.

## Links to existing pieces

- `econ2`'s `EXPLAIN.market.draw(ctx,V,{mode:'shares'})` covers ownership and a secondary-market trade. `marketsShare` expands the ownership unit; `marketsOrderBook` adds the order-book detail. Companion calls are separate shots at full size, not nested at unreadable scale.
- `EXPLAIN.market.draw(ctx,V,{mode:'index'})` explains a market-cap-weighted price index. `marketsDiversification` uses a **different**, explicitly equal-weight example to explain concentration and shared loss. An index is a measure; the old index illustration does not establish a diversified fund or a safe investment.
- `econ2`'s `EXPLAIN.savings` and `econ`'s `EXPLAIN.econCompoundInterest` are constant-return teaching models. The markets risk assets supply the missing possibility of loss; their scenarios should not be interpreted as forecasts for those models.
- `econ`'s `EXPLAIN.businessCycle` charts real output. `marketsCycles` charts invented security prices; neither series should be relabelled as the other.
- The `coin` pack supplied a useful precedent for pure numerical models and straight quantitative charts. No cryptocurrency concept is silently equated with stock ownership.

These are guide links; no markets piece calls an older pack at runtime, which also permits pack reordering without a hidden dependency.

## Review plates

`scenes/_assets-markets.js` has `explain:true`, `fps:24`, `duration:22/24`. It is a still selector, not a 0.92-second teaching film. Matching frame labels are in `assets/markets/showcase.json`.

| Frames | State |
|---|---|
| 0 | Share: 4 of 20, 20%. |
| 1 | Book: 49.90 best bid, 50.10 best ask, .20 spread. |
| 2–3 | Order types: waiting snapshot; gap activates stop and fills at 53. |
| 4–5 | IPO: offer pricing highlighted; listing highlighted. |
| 6–7 | Long call: S60 profit 5; S40 loss 5. |
| 8–9 | Long put: S40 profit 5; S60 loss 5. |
| 10–11 | Covered call: S60 capped profit 5; S20 loss 25. |
| 12–13 | Delta +.6 and -.4, share-price move +1. |
| 14–15 | Theta -.05/day, one and two elapsed days. |
| 16–17 | 2x leverage, asset change -20% and -60%. |
| 18–19 | Diversification, mixed returns then a shared -20%. |
| 20–21 | Price cycle, trough at 105 then possible recovery to 144. |

`scenes/_parts-markets.js` is nine frames at 24 fps (`duration:9/24`), with `assets/markets/parts.json`: share holding (0–2), best bid row (3–5), covered-call worked P/L row (6–8). Each has outlined (`EXPLAIN.parts.debug`), exploded and pulled-out states. Diagnostic ID text is the unchanged kit's small debug overlay; review captions are 36 px. Deliberately miniaturized remainder drawings are not intended as readable full teaching plates.

## Verification and remaining review

See [VALIDATION.md](VALIDATION.md) for the final receipts, retained failed test run and preservation check. The checker exercises every review plate, 768 repeated state-matrix calls, mathematical boundary cases, all twelve parts hierarchies, deep-child independent builds, label suppression, selection/exclusion, highlight, transforms, alpha, and frame-order determinism. Estimated default text bounds are tested for overlap and frame overflow; these are not actual Bahnschrift measurements.

All kit files, older packs and old scenes remain byte-identical to the task-start inventory. The only existing files edited are the manifest and the trace checker; the latter explicitly separates new markets frames from historical comparison without admitting missing old baselines. It is not a kit change.

No known render-time exception remains in the exercised cases. The required manifest order and normal Canvas2D methods must be available. **Real font metrics, edge appearance, final text fit, diagnostic overlay density, browser rendering, watched motion and artistic acceptance remain unverified.** Custom extreme values can fit the model but need layout review. Claude should render the 22 showcase and 9 parts frames, especially the payoff ticks and IPO cards. No browser, computer use, app control, installs or network was used.
