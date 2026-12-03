# Research assets

Built 26 November 2026 from `brief.md`, after reading `EXPLAIN.md`, `FACTS.md`, the kit,
renderer, all six existing pieces and the reference review scene. This is an asset
pack and a contact sheet, not a narrated video. Everything written is inside this
folder. No browser, app control, network, installation or rendering was used.

## Entry points and shared contract

All 21 pieces are IIFEs under `explain/pieces/research/`. Each registers both
`EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. `explain/_manifest.js` appends the pack
after the six existing pieces, with `_helpers.js` first. No change to `flat.js`,
`film.js`, existing pieces, the original showcase or the engine was needed.

```js
// Place a full-frame asset in the established 1280x720 design space.
EXPLAIN.confidenceIntervals.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: FLAT.seg(t, 0, 1.4), t,
  labels: true, highlight: 'miss', seed: 17, count: 40
});
```

Every `draw(ctx, V, o)` uses the following options:

| Option | Meaning |
|---|---|
| `V` | `{ox,oy,s}` maps local pixels to the caller's view. Missing view means identity. `FLAT.view(640,360,1)` also gives identity. |
| `p=1` | Build from 0 to 1; 0 draws nothing. Cards, dots and bars stagger, ease and slightly overshoot. Arrows draw on. |
| `t=0` | Explicit time in seconds. Subtle emphasis breathing, callout rings and highlighted connection markers. No wall clock, external state or accumulating animation. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Key string, array of keys, or map `{key:0..1}`. Supported keys are listed below. Highlights identify attention, not evidence strength. |
| `alpha=1` | Whole-piece opacity, clamped 0..1. |
| `title` | Optional short heading override. Replacing a title does not change the model or other explanatory captions. |

Labels are 36 local px or larger, headings 44 px. Scaling a whole piece below 1
also scales its lettering; default review frames use 1. Use explicit newlines and
short custom labels. There is no automatic font shrinking, text wrapping, clipping
or browser text-fit system. Default labels have passed approximate command-level
text bounds checks; their actual font metrics and appearance still need rendering.

The pack uses only `FLAT.C` tokens, the kit's easing, labels, callouts, rounded paths,
arrows and informational glows. The review scene supplies `FLAT.ground`. The pieces
have transparent surroundings so a timeline can compose them. Structural and data
coordinates do not drift at full build. Secondary motion changes emphasis only.
During building, transition positions and opacity are presentation, not new data.

`_helpers.js` exposes pack-only functions as `EXPLAIN.research`; it does not modify
`FLAT`. Numeric arrays discard nonfinite entries. Empty chart data produces an
explicit empty state. Counts are capped to keep drawing bounded. This is a teaching
graphics library, not a general numerical package: supply moderate, meaningful
values in consistent units. Finite numbers near floating-point overflow are outside
its input contract. Inputs are read, not mutated.

## Piece calls, states and limits

All entries below are implemented and command-checked. Visual review is pending for
every entry. File names are relative to `explain/pieces/research/`; calls share the
contract above.

| File / call name | Additional options and highlighted states | Shows / limits |
|---|---|---|
| `method-cycle.js` / `EXPLAIN.methodCycle.draw` | `steps`: seven short labels. Keys `question`, `hypothesis`, `prediction`, `test`, `analysis`, `conclusion`, `newQuestions`. | A seven-stage cycle with a return arrow. Explicitly simplified; science need not follow a rigid sequence. Custom labels must preserve their intended relationships. |
| `randomized-trial.js` / `EXPLAIN.randomizedTrial.draw` | `mode:'allocation'|'blinding'`; `arms:[intervention,control]`. Keys `eligible`, `randomize`, `treatment`, `control`, `compare`, `blind`. | Chance-assignment branch and equal-size schematic groups; alternate coded-assignment/blinding diagram. Distinguishes concealment from blinding. No actual trial outcomes, allocation algorithm, balance guarantee or effect estimate. |
| `cohort-study.js` / `EXPLAIN.cohortStudy.draw` | Short `exposure`, `outcome` labels. Keys `exposed`, `unexposed`, `follow`, `outcome`. | Exposure groups followed toward outcomes. Prospective diagram, notes retrospective cohorts. Does not compute risks or erase confounding. |
| `case-control-study.js` / `EXPLAIN.caseControlStudy.draw` | `exposure`. Keys `cases`, `controls`, `lookBack`. | Select cases and source-population controls, investigate prior exposure. Arrows describe enquiry direction, not backward causation. No risk calculation from case/control counts. |
| `cross-sectional-study.js` / `EXPLAIN.crossSectionalStudy.draw` | `variables:[exposure,outcome]`. Keys `snapshot`, `exposure`, `outcome`. | A sampling-window snapshot. Can address prevalence with appropriate sampling; does not establish temporal direction. |
| `case-report.js` / `EXPLAIN.caseReport.draw` | `events`: three short timeline labels. Keys `case`, `observation`, `followup`. | One detailed case, presentation to follow-up. Can generate questions; no efficacy estimate or comparison arm. |
| `evidence-pyramid.js` / `EXPLAIN.evidencePyramid.draw` | Keys `synthesis`, `trial`, `cohort`, `caseControl`, `descriptive`. | Fixed five-tier conventional treatment-question pyramid. Explicitly simplified; not a universal ranking, quality score or exhaustive taxonomy. |
| `sampling.js` / `EXPLAIN.sampling.draw` | `N=48` (4..80), `n=12` (1..N), `seed=8`, `draw=1` (0..1). Keys `population`, `sample`, `chance`. | Seeded simple random sampling without replacement. `draw` moves selected identity markers; hollow source slots retain the identity link. `select(N,n,seed)` returns selected IDs. Equal chances are n/N. Not random treatment assignment or a guarantee of representativeness. |
| `sample-uncertainty.js` / `EXPLAIN.sampleUncertainty.draw` | `sigma=12`, `sizes=[9,36,144]` (each 1..1,000,000). Keys numeric `0`, `1`, `2`, plus `mean`. | Three normal sampling densities with a common horizontal scale, centered at zero. `se(sigma,n)` is sigma/√n. Known population SD, independent normal observations. No raw-data shrinkage, clustering, bias correction or finite-population correction. |
| `distribution.js` / `EXPLAIN.distribution.draw` | `data`: up to 10,000 finite numbers; `bins=8` (3..14), `unit='Value'`. Keys `mean`, `median`, `sd`, numeric bin IDs. | Equal-width count histogram and computed sample mean, median, sample SD; bracket is mean ± SD. `summarize(data)` returns `{n,mean,median,sd}`. SD is undefined below two observations. Not a confidence interval or fitted normal distribution. |
| `confidence-intervals.js` / `EXPLAIN.confidenceIntervals.draw` | `seed=17`, `count=40` (5..60), `mu=0`, `sigma=1`, `n=25`, `show=1` (0..1). Keys `cover`, `miss`, `truth`. | Independent known-SD normal sample means; exact-normal 95% interval construction. `simulate(o)` returns `{mean,lo,hi,covers}` rows; `critical` exposes 1.95996398454. `show` reveals a prefix and updates counts. True value fixed, intervals vary. No forced coverage or posterior-probability interpretation. |
| `effect-significance.js` / `EXPLAIN.effectSignificance.draw` | `studies:[{label,effect,se}]` (up to 3), `threshold=0.5`. Highlight numeric row IDs or `threshold`. | Computed two-sided normal p and 95% CI on a difference scale with null 0. `summarize(effect,se)` returns `{z,p,lo,hi}` or null. Practical threshold is user-chosen and positive; neither universal nor a clinical recommendation. No t-test, ratio scale, multiple-testing adjustment or power calculation. |
| `p-value.js` / `EXPLAIN.pValue.draw` | `z=2` (-3.5..3.5); keys `tails`, `null`. | Two-sided standard-normal null distribution, both tails beyond ±abs(z). `twoSided(z)` returns approximate normal tail probability. No probability that the null is true, no probability that results occurred 'by chance', no effect-size interpretation. |
| `confounding.js` / `EXPLAIN.confounding.draw` | `nodes:{cause,left,right}`. Keys `cause`, `left`, `right`, `association`. | Common-cause diagram; solid directed causal routes, dashed nondirectional association. Default heat/ice-cream/drowning example is conceptual, not a fitted causal model. |
| `scatter-plot.js` / `EXPLAIN.scatterPlot.draw` | `data:[[x,y],...]` (up to 1,000 pairs), or `r=0.8`, `n=32` (4..120), `seed=9`; short `xLabel`, `yLabel`. Key `points`. | Pearson r computed from the plotted values. `example(r,n,seed)` constructs centered orthogonal residuals with the requested sample r; `summarize(data)` computes r. Constant axes yield null/undefined. Constructed points are not an independent random sample from a population with that correlation. No causal or fitted regression claim. |
| `selection-bias.js` / `EXPLAIN.selectionBias.draw` | `groups:[nameA,nameB]`; `selected=[4,12]` (0..20 each). Keys `selection`, `sample`, `source`. | Two source groups of 20, unequal inclusion and resulting sample counts. Equal supplied counts change the inclusion caption. Illustrates selection; unequal counts alone do not establish bias for every estimand. |
| `survivorship-bias.js` / `EXPLAIN.survivorshipBias.draw` | `mode:'observed'|'missing'` (default missing). Keys `returns`, `missing`, `inference`. | Wald/WWII teaching example. Stylised surviving bomber with illustrative marks; missing aircraft have unknown damage, not invented hits. No historical damage statistics, replica diagram or specific armour recommendation. |
| `confirmation-bias.js` / `EXPLAIN.confirmationBias.draw` | `mode:'selective'|'balanced'`. Keys `belief`, `support`, `challenge`, `review`. | Selective attention versus deliberate consideration of challenging evidence. Dashed path indicates discounted attention, not weaker evidence quality. Equal assessment does not mean all claims deserve equal weight. |
| `publication-bias.js` / `EXPLAIN.publicationBias.draw` | `mode:'all'|'selected'`; `data:[{effect,se,published}]` (up to 300). Key `published`. | Funnel plot with SE increasing downward, effect horizontal, reference funnel 0 ± 1.96 SE. In selected mode, `published:false` means hollow; solid otherwise. `example()` returns 44 paired synthetic estimates. Hollow marks are known simulated/supplied missing studies; they cannot normally be observed in a real literature. Not a diagnostic test of publication bias or a meta-analysis. |
| `peer-review.js` / `EXPLAIN.peerReview.draw` | `mode:'journal'|'open'`. Keys `submit`, `editor`, `review`, `revise`, `accept`, `reject`, `publish`, `preprint`, `replicate`. | Journal path with review feedback, revision loop, acceptance/rejection and publication; alternate preprint/replication paths. Simplified routing, not a mandatory journal policy or a claim that review proves truth. |
| `paper-anatomy.js` / `EXPLAIN.paperAnatomy.draw` | `questions`: six short questions. Keys `abstract`, `introduction`, `methods`, `results`, `discussion`, `references`; `sections` exports this key list. | Six-section IMRaD-style question map. Not proportional to section lengths or universal across article types; conclusions, supplements and other structures may differ. |

The name `p` always means build progress. A statistical p-value is an internally
computed result or returned by `twoSided`/`summarize`; it never changes build state.

## Review handoff

`scenes/_assets-research.js` uses `explain:true`, `fps:24`, `duration:28/24`.
Frames 0..27 are individual review stills, not a playable educational sequence.
Each frame has `p:1`, labels on and a fixed time. Frame 9 shows selected identities
mid-transfer; all other frames show completed diagrams. `assets/research/showcase.json`
maps the exact frame numbers to descriptions. There is one or two frames per asset.

Render through the existing host review workflow when available. Priorities for the
renderer are the seven-node cycle's leaders, the RCT branching, histogram leader
crossings, dense confidence intervals, funnel legend and peer-review return arrows.
Approximate text checks cannot validate those intersections, glyph appearance or
visual hierarchy. No rendered image, playback or artistic acceptance is claimed.

## Verification and preservation

`node scripts/check_research.cjs --report` executes the actual manifest, FLAT code,
pieces and showcase in a Node VM against an explicit Canvas2D command recorder.
It does not create a canvas, launch a browser or generate pixels. It checks supported
API calls, finite arguments, nonnegative radii, balanced save/restore, build-zero,
labels-off, several times/build states, malformed/empty data cases, mathematical
invariants, frame coverage and command determinism in reverse frame order.

The initial `assets/research/checks.json` records 598 draw calls, 76 mathematical
checks and four approximate text-overlap warnings. Those warnings were corrected;
the next timestamped receipt records the same passing checks with zero warnings.
Reports are append-only: rerunning creates a timestamped receipt instead of replacing
an earlier record. The final receipt is identified in `assets/research/STATUS.md`.
Command hashes establish command identity, not pixel identity or visual quality.

All 28 showcase frames have stable command sequences regardless of request order.
The default confidence example covers 38/40; a separate 12,000-interval calibration
covers 11,429 (95.24%). The calibration tests the implementation, not a guarantee
that every batch has a prescribed number of covering intervals.

Planned additional disk usage was bounded at 20 MiB for source, records and temporary
patch staging, with no bulk copies, media, caches or installs. Before writing, local
free space was 309,804,478,464 bytes; even that bound preserved the 53,687,091,200-byte
reserve. The external Workflow helper was not read or run because the current task
explicitly restricts work to this folder. The equivalent local free-space assertion
passed. No retained evidence or source files were deleted.

No known render-time exception remains in the tested paths. Real Canvas execution,
exact font layout, artistic quality, animation playback and external source/page
verification remain unverified. `FACTS-RESEARCH.md` separates textbook foundations,
synthetic calculations and simplifications. No kit changes are requested.
