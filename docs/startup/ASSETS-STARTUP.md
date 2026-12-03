# Entrepreneurship assets

Ten reusable pieces, 18 showcase stills and nine parts stills. Authored 26 November 2026 inside `startup-lab` without narration, audio, video, browser use, installs, network access or external-folder work. **Fix round 1:** the user reports Claude rendered all 27 frames and the pack is accepted except the survival source note. Claude has verified the BLS value; this fix updates that note and its provenance. Only the revised citation layout needs a fresh render.

Load `explain/_manifest.js`; its eleven new entries follow all existing entries. The pack needs only the shared `FLAT`, `film.js`, and `parts.js` APIs. It does not call another pack. The example conventions came from `econ` and `econ2`; the brief's `mresearch` directory is absent (the library has `research`). Existing library docs and pieces remain unchanged.

The common call is:

```js
EXPLAIN.startupMVP.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2.4, alpha:1, labels:true,
  highlight:'product', state:'test'
});
```

Every piece is also registered at `EXPLAIN.pieces.<name>`. Helpers are exclusively `EXPLAIN.startupKit`. Piece files are in `explain/pieces/startup/`.

## Shared options and motion

| Option | Contract |
| --- | --- |
| `V={ox:0,oy:0,s:1}` | Maps a local 1280×720 design into the scene. Omit for identity. Invalid/nonpositive view scales produce no paint. Pieces paint no background. |
| `p=1` | Build fraction, clamped 0–1. All shapes and labels have local progress. Quantitative bar lengths and plotted values retain their true values during a fade; p does not change the data. |
| `t=0` | Seconds, deterministic presentation motion: arrow markers, emphasis pulses, or highlighted card borders. It does not change revenue, ownership, survival, or observed behavior. A still at a given t does not depend on previous frames. Canvas and unit-economics t motion is visible when a card is highlighted. |
| `alpha=1` | Whole-piece opacity, clamped 0–1. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | An exact root ID or array of root IDs; coral native emphasis. For nested IDs, use `parts[id].highlight`. There is no global scoring meaning to color. |
| `parts`, `only`, `except` | The full shared PARTS.md contract: translations in final screen pixels, scale, rotation, pivot, opacity, hide, independent progress, and inherited highlight. |

Text is 36 px or larger at identity. The parts-review overlay is 28 px; `parts.debug` uses the shared diagnostic styling. Scaling a whole piece or shrinking the review's context panel also scales its text. A whole-frame note is not a child of an individual card: moving a card moves its own content, not the contextual disclaimer.

```js
const P = EXPLAIN.parts;
const V = {ox:0,oy:0,s:1};
const parts = P.list('startupMVP', V, {p:1,t:2.4});
// Build an entire product, or just its button, independently at piece p=0.
EXPLAIN.startupMVP.draw(ctx, V, {
  p:0, only:['product/button'],
  parts:{'product/button':{p:1,dx:120,rotate:.08,highlight:1}}
});
```

Containment is real parenthood: `product/button/text` follows `product/button`, which follows `product`. Labels, arrows, chart axes and rows are separate scopes. No `parts.clip` fallback is used. Capture at the actual intended view/state; optional funding percentage labels appear only for nonzero holders.

The exact default-state inventory is in `review/startup-check-final.json` under `inventory`. Part names below give root IDs and useful children. Numeric models return `{ok:false,error}` for invalid inputs; `draw` shows a named input-error part instead of drawing a misleading chart. Values are not silently coerced from strings. Currency labels round to at most cents; period labels generally round to one decimal, with scientific notation for very small or large durations. Calculations use unrounded numbers. Model inputs that cause nonfinite arithmetic are rejected.

## 1. Problem–solution fit

File: `problem-solution.js`.

```js
EXPLAIN.startupProblemSolution.draw(ctx,V,{p:1,t:2.4,evidence:'hypothesis'});
```

- `evidence`: `hypothesis` (default) or `supported`. Other values use the hypothesis view. Supported means the fictional test result stated on screen, not a newly verified finding.
- Root parts: `title`, `customer`, `problem`, `solution`, `problem-link`, `test-link`, `evidence`, `note`.
- Cards own `heading`, `symbol`, `detail-1`, `detail-2`; evidence owns `finding`.
- Shows a specific customer, painful task and testable response. Fictional local salons have missed bookings; reminders are tested against attendance. Does not measure a causal effect or establish product–market fit.
- Showcase 0–1: hypothesis, then supporting evidence.

## 2. Lean startup loop

File: `lean-loop.js`.

```js
EXPLAIN.startupLeanLoop.draw(ctx,V,{p:1,t:2.4,active:'measure'});
```

- Optional `active`: `build`, `measure`, or `learn`; otherwise none is emphasized. This is a discrete lesson state, independent of p and t.
- Parts: `build`, `measure`, `learn`, `build-measure`, `measure-learn`, `learn-build`, `hypothesis`, `title`, `note`. Cards own `name` and `detail-1`; hypothesis owns `line-1` and `line-2`.
- Shows an iterative route and symbolic moving arrow markers. Measures and hypotheses should be planned before the test. Not a compulsory chronology, measured cycle speed, or guarantee of learning.
- Showcase 2.

## 3. Minimum viable product

File: `mvp.js`.

```js
EXPLAIN.startupMVP.draw(ctx,V,{p:1,t:2.4,state:'test'});
```

- `state`: `test` (default) or `learn`; other values use test.
- Parts: `assumption`, `product`, `manual-service`, `evidence`, `request-service`, `service-evidence`, `title`, `note`.
- `product` owns `heading`, `request`, `button`, `scope`; request and button each own `text`. The other cards own headings, detail lines and scope captions.
- Shows a fictional concierge MVP: one request page, a person fulfills bookings, and behavior informs the next experiment. The button is a drawing, not an interactive submission control. No measured conversion, commercial readiness, or required feature count is implied.
- Showcase 3–4. Parts frames 0–2 pull out `product` with its request and button.

## 4. Business model canvas

File: `canvas.js`.

```js
EXPLAIN.startupCanvas.draw(ctx,V,{p:1,t:2.4,highlight:['value','customers']});
```

- No content/data state beyond build and highlight. `BLOCKS` exposes the nine block definitions; treat it as read-only.
- Root block IDs: `partners`, `activities`, `resources`, `value`, `relationships`, `channels`, `customers`, `costs`, `revenue`; also `title`, `note`.
- Each block owns `heading-1`, optionally `heading-2`; the tall blocks also own a symbolic blank `workspace`.
- Uses the conventional relative arrangement of the Business Model Canvas. Column widths vary for readable 36 px labels. Block area is not importance, cost, market size or financial value.
- A blank reusable framework, not a filled company canvas, validated business plan or universal business model.
- Showcase 5–6. Parts frames 3–5 pull out `value`.

## 5. Unit economics

File: `unit-economics.js`.

```js
const values = EXPLAIN.startupUnitEconomics.model({
  acquisitionSpend:1200,newCustomers:20,
  monthlyRevenue:30,grossMargin:.8,lifetimeMonths:12
});
EXPLAIN.startupUnitEconomics.draw(ctx,V,{p:1,t:2.4});
```

| Input | Default | Supported numeric range |
| --- | ---: | --- |
| `acquisitionSpend` | 1200 | USD, 0–1,000,000 |
| `newCustomers` | 20 | Integer, 1–1,000,000 |
| `monthlyRevenue` | 30 | USD per customer per month, 0–10,000 |
| `grossMargin` | .8 | Fraction, 0–1 |
| `lifetimeMonths` | 12 | Expected paid duration, 0–1,200 months |

Outputs: `spend`, `customers`, `revenue`, `margin`, `months`, `cac`, `monthlyGrossProfit`, `ltv`, `payback`, `ratio`, `ok`. Default CAC is $60; monthly gross profit $24; estimated gross-profit LTV $288; simple payback 2.5 months; LTV/CAC 4.8 (returned, not drawn). A zero CAC makes `ratio:null`; zero monthly gross profit makes `payback:null`, displayed as “Not finite.” No division-by-zero chart.

Parts: `cac`, `ltv`, `payback`, `comparison`, `title`, `note`. Cards own `heading`, `value`, `formula-1/2`. Comparison owns `cac-bar`, `ltv-bar`, `scale`; each bar owns its `label` and `amount`.

Bars use one dollar scale and start at zero. Values are fixed while fading in. This LTV is an undiscounted **gross-profit** estimate with constant economics; it is not revenue LTV or company profit. Acquisition attribution is assumed appropriate to the customer cohort. Churn timing, variable retention, expansion, overhead, financing and taxes are not modeled. A payback time longer than customer lifetime does not mean the customer actually repays CAC. No “healthy” ratio threshold or financial advice.

Showcase 7–8: ordinary example and zero-margin edge case.

## 6. Runway and burn

File: `runway.js`.

```js
EXPLAIN.startupRunway.model({cash:120000,monthlyOutflow:30000,monthlyInflow:20000,month:6});
EXPLAIN.startupRunway.draw(ctx,V,{p:1,t:2.4,month:6,highlight:'current'});
```

- Inputs/defaults: `cash:120000` (USD, 0–10,000,000), `monthlyOutflow:30000`, `monthlyInflow:20000` (each USD/month, 0–1,000,000), `month:0` (0–1,000,000, clamped to chart horizon).
- Model outputs: `cash`, `outflow`, `inflow`, `burn`, `runway`, `horizon`, `month`, `balance`, `ok`.
- Net burn = outflow − inflow = $10,000/month. Positive-burn runway = cash/burn = 12 months. Month six balance = $60,000.
- At zero/negative net burn, `runway:null` means no finite depletion **under these constant flows**. It is not guaranteed solvency. Zero starting cash with positive burn returns zero runway. Balance never becomes an invented debt balance.
- Horizon is 1–24 months when burn is positive, ending at depletion when possible; otherwise 12 months. A large runway result may extend beyond the plotted window. Axes show the actual horizon and cash in thousands of USD.
- Parts: `axes` (ticks/units), `cash-curve`, `current` (balance label), `inputs`, `burn`, `runway` (heading/detail children), `title`, `note`.
- The t pulse marks the selected month but never advances it. Drive `month` explicitly to demonstrate cash use. Straight segments assume smooth constant cash flows; no within-month bill timing, cash restrictions, minimum operating cash, funding or profit forecast.
- Showcase 9–10.

## 7. Funding and dilution

File: `funding.js`.

```js
EXPLAIN.startupFunding.model({stage:2});
EXPLAIN.startupFunding.draw(ctx,V,{p:1,t:2.4,stage:2});
```

`stage` is an integer 0, 1 or 2 (default). The cap table deliberately changes in discrete steps; do not interpolate stage or describe a mid-fade as partial legal ownership.

| Stage | Founder shares | Seed shares | Series A shares | Ownership |
| --- | ---: | ---: | ---: | --- |
| 0 Founder-funded | 800,000 | 0 | 0 | 100 / 0 / 0% |
| 1 Seed | 800,000 | 200,000 | 0 | 80 / 20 / 0% |
| 2 Series A | 800,000 | 200,000 | 250,000 | 64 / 16 / 20% |

Seed investment $1m, pre-money value $4m, price $5/share, post-money $5m. Series A investment $2m, pre-money value $8m, price $8/share, post-money $10m. Existing share counts do not fall: new issuance increases the denominator. Values are fictional and are not recommended valuations.

Model outputs: `stage`, `shares`, `total`, `fractions`, `newShares`, `preMoney`, `investment`, `ok`. Parts: `stage-0/1/2`, `ownership`, `table`, `round-terms`, `title`, `note`. Ownership has `founder`, `seed`, `series-a` bar children; table has those same row IDs beneath `table/`, each with `name`, `shares`, `fraction`. Header labels are table children. Zero-value holder parts remain addressable but their percentage caption is absent.

Only equal common-equity ownership is illustrated. No option pool, vesting, SAFE, convertible note, debt, liquidation preference, anti-dilution, tax, legal terms, exit proceeds or fundraising advice. “Founder-funded → seed → Series A” is one path, not a required sequence for all businesses.

Showcase 11–12. Parts frames 6–8 pull out `table/founder`.

## 8. Pivots

File: `pivots.js`.

```js
EXPLAIN.startupPivots.draw(ctx,V,{p:1,t:2.4,kind:'customer',decision:'pivot'});
```

- `kind`: `customer` (default), `product`, or `channel`. `decision`: `pivot` (default) or `persevere`. Unknown values show an input error.
- Customer example: all local shops → busy salons. Product: booking calendar → reminder service. Channel: paid ads → salon referrals. Every associated observation is fictional. Persevere keeps the “Before” hypothesis and states that the fictional evidence supports it.
- Parts: `before`, `evidence`, `after`, `evidence-link`, `decision-link`, `stable-goal`, `title`, `note`. Cards own heading/detail/role children; stable-goal owns `goal`.
- Shows a changed assumption with the underlying problem retained, followed by another test. These are examples, not a complete pivot taxonomy or an instruction that a weak result always warrants a pivot. No outcome guarantee.
- Showcase 13–14.

## 9. US establishment survival

File: `survival.js`.

```js
EXPLAIN.startupSurvival.draw(ctx,V,{p:1,t:2.4,view:'cohort'});
const provenance = EXPLAIN.startupSurvival.SOURCE;
```

- `view`: `cohort` (default) or `scope` (emphasizes the definition); other values use ordinary cohort styling.
- Historical BLS cohort: establishments born March 2013, observed March 2023. Displays 100% at birth and the reported 34.7% operating after ten years. No intermediate years are invented.
- **Source verified by Claude, as confirmed by the user in fix round 1.** BLS, *The Economics Daily*, January 2024: [“34.7 percent of business establishments born in 2013 were still operating in 2023”](https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm). `SOURCE.verifiedLocally:true` records this confirmation; `verifiedBy:'Claude'` and `verificationBasis` attribute the check. This authoring process did not fetch the page. Both frames now say “Source: BLS Business Employment Dynamics (The Economics Daily, January 2024)”, wrapped across two 36 px lines.
- `SOURCE` holds agency, program, cohort, observed date, years, percentage, citation pointer, URL and verification status. Treat this object as read-only. It is not a live data connection. `draw` does not accept arbitrary replacement cohort values that could retain a misleading BLS attribution.
- Parts: `cohort`, `survivors` (caption/percent children), `axis` (percentage ticks), `scope/meaning`, `source-status/status`, `source-status/publication`, `title`, `note/limit`. The existing status ID is retained for the first source line; publication is the new second-line child.
- Bars have the same 0–100% scale, 100% denominator is the original cohort. Colored lengths do not count icons or interpolate missing years. The dark remainder is simply the portion not in the displayed survivor share.
- An establishment is a location, not necessarily an entire firm. Employer-establishment survival is not profitability, venture-startup success, founder failure, or a forecast. Closure is not automatically bankruptcy. Cohort and industry differences are omitted.
- Showcase 15–16. Source confirmation is complete. The citation wraps at baselines 621 and 661; the caveat moves from 687 to 703 to preserve readable 36 px text and separation.

## 10. Product–market-fit signals

File: `pmf-signals.js`.

```js
EXPLAIN.startupPMFSignals.draw(ctx,V,{p:1,t:2.4,focus:'retention'});
```

- Optional `focus`: `all`, `retention`, `payment`, `pull`, `context`; default/unknown values leave ordinary emphasis.
- Parts: `retention` (heading, axes, curve, detail lines), `payment` (heading, repeat symbol, detail lines), `pull` (heading, referrals, detail lines), `context/text`, `title`, `note`.
- Signals: returning for core value, buying/renewing, referrals/inbound demand. The context strip calls for cohorts, time, customer segment and acquisition economics.
- Retention curve is explicitly schematic and unnumbered; it has no sample size, measured points or universal threshold. Repeat/referral marks are symbols, not transaction or customer counts. Buying and renewals fit recurring services; other business models require appropriate repeat-value evidence. No three-item test, causal inference, survey cutoff or guarantee of fit/profitability.
- Showcase 17.

## Review and validation

- `scenes/_assets-startup.js` and `assets/startup/showcase.json`: frames 0–17, 24 fps, duration 18/24 seconds, fixed t. These are review pages, not an edited video.
- `scenes/_parts-startup.js` and `assets/startup/parts.json`: frames 0–8, 24 fps, duration 9/24 seconds. Each of MVP, canvas and funding is outlined, exploded, then pulled out. The first state calls `EXPLAIN.parts.debug` on the exact captured call.
- `scripts/startup_check.cjs <new-tag>`: strict mock commands, geometry ownership, finite bounds, label suppression, build endpoints, determinism, invalid inputs, numeric identities, hierarchy, actual child movement under transformed parents, and every review frame forward/backward and in fresh contexts.
- `scripts/startup_trace.cjs <new-tag>`: all inherited showcase traces versus the measured pre-change state, plus all added frames and two pack-order permutations. It does not fabricate “old” startup frames.
- `node --expose-internals scripts/merge_audit.cjs startup-closeout`: namespace/load audit, 504 entries, zero overwrites, zero errors.
- Final receipts: `review/startup-check-final.json` (39/39), `review/startup-trace-closeout.json` (769/769 inherited matches; 18 additions; no order errors), and `review/merge-audit-startup-closeout.json`.

The exact required legacy command was also run. `node scripts/merge_trace.cjs startup-final` fails at `Missing retained baseline startup:0`, because it assumes every pack already has a retained baseline. Its failure is preserved in `review/startup-legacy-trace-failure.json`; no baseline or legacy script was edited. The same legacy command passed before registration with zero unexpected differences (16 already documented closeout differences remain historical). The companion test closes the new-pack comparison gap.

The first focused receipt (`r1`) preserves a 37/38 result with four footer overflows under estimated metrics. Wording was shortened, card contents were tightened, and a whole-showcase overlap check was added; `r2` passed 39/39. The final run also checks extreme arithmetic overflow handling. No receipt was overwritten.

These offline checks are not pixels, actual Bahnschrift measurements, browser performance, watched playback or artistic approval. Claude's renders and the user's fix-round-1 acceptance separately cover all prior delivered frames except the old survival source note. The revised citation layout is checked with approximate metrics and needs a fresh render. Extreme custom numeric inputs can still require a tailored label layout. No known missing function or unsupported Canvas2D call remains in the tested fixtures.

Preservation and storage details are in `review/startup-preservation-final.json`. Only manifest additions alter an existing project source; the host-managed session log also grew during work and is reported separately. The pack and receipts fit the 64 MiB additional-space bound; no full copy, cleanup, deletion or unrelated file rewrite was used.
