# Coding practices asset pack

Built locally on 26 November 2026 from `brief.md`, after reading `EXPLAIN.md`, `FACTS.md`, the existing six pieces, `flat.js`, `film.js`, and `_explain-pieces.js` in full. This pack contains **12 reusable pieces covering all eight requested topics**. It is assets and a still-review scene, not a narrated film.

## Files and loading

`explain/_manifest.js` keeps its original entries, then loads `explain/pieces/code/_helpers.js` and the 12 plugins below. Every plugin registers the same object at `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.

| Topic | Plugin file in `explain/pieces/code/` | API | Review frames |
|---|---|---|---|
| Version control | `git-graph.js` | `EXPLAIN.gitGraph` | 0 conflict, 1 merged |
| Version control | `pull-request.js` | `EXPLAIN.pullRequest` | 2 gated, 3 merged |
| Testing | `testing-pyramid.js` | `EXPLAIN.testingPyramid` | 4 unit, 5 end-to-end |
| Testing | `test-run.js` | `EXPLAIN.testRun` | 6 red, 7 green |
| CI/CD | `pipeline.js` | `EXPLAIN.pipeline` | 8 failed test, 9 deployed |
| Code review | `code-review.js` | `EXPLAIN.codeReview` | 10 comment, 11 approval |
| Modules and contracts | `modules-contracts.js` | `EXPLAIN.modulesContracts` | 12 contract, 13 cohesion |
| Refactoring | `refactoring.js` | `EXPLAIN.refactoring` | 14 before, 15 after |
| Debugging | `git-bisect.js` | `EXPLAIN.gitBisect` | 16 probe, 17 found |
| Debugging | `stack-trace.js` | `EXPLAIN.stackTrace` | 18 throw site, 19 caller |
| Debt and dependencies | `debt-curve.js` | `EXPLAIN.debtCurve` | 20 partial, 21 complete |
| Debt and dependencies | `dependencies.js` | `EXPLAIN.dependencies` | 22 shared risk, 23 alternate risk |

Other deliverables:

- `scenes/_assets-code.js`: 24 frozen review frames. `explain:true`, `fps:24`, `duration:24/24`. Each frame contains one piece at an explicit state and time. Frame time is intentionally frozen at 2.35 seconds inside the piece; this is a contact sheet, not playback.
- `assets/code/showcase.json`: frame numbers and review labels in the same order.
- `FACTS-CODE.md`: label/claim inventory, basis, limits and simplifications.
- `scripts/check_code_assets.cjs`: offline JavaScript draw-call and semantic checks.
- `scripts/measure_code_asset_fonts.ps1`, `assets/code/font-metrics.json`: local Bahnschrift glyph-width estimates for text-layout checks; no frames generated.
- `assets/code/validation*.json`, `assets/code/showcase-text*.json`: retained check receipts and text inventories. Initial receipts remain separate from later checks.
- `assets/code/storage-and-preservation.json`: bounded storage estimate and protected-file hashes.

The kit, renderer, existing pieces, index page and other scenes were not edited. No kit change is required, so no `KIT-REQUESTS.md` was needed.

## Common call and behavior

```js
const V = { ox: 0, oy: 0, s: 1 }; // equivalent to FLAT.view(640, 360, 1)
FLAT.ground(ctx, 1280, 720, t, {}); // scene owns the ground
EXPLAIN.pipeline.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.5), t,
  labels: true, highlight: 2,
  progress: 3, build: 'pass', tests: 'pass', approval: 'hold'
});
```

Every call is `.draw(ctx, V, options)`. Omitted `V` uses the identity view; pass `undefined` as the second argument when using only default placement. These pieces use **1280x720 design-pixel coordinates**, translated/scaled by `V`. Unlike pieces that transform coordinates individually, this pack scales text and strokes with the whole view. Use `s:1` at 1280x720 to retain 36 px labels. Smaller layouts require an intentional readability review.

| Common option | Contract |
|---|---|
| `p` | Build-on 0..1, default 1. Exactly 0 draws nothing. Independent from semantic progress. Elements use kit stagger, easing, gentle overshoot and fades. |
| `t` | Finite seconds, default 0. Drives sparks, breathing callout rings, status pulses and documented default progress. No clock or animation state is retained. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | One ID/index or an array of IDs/indices. The specific selectors are below. |
| `alpha` | 0..1, default 1. Overall opacity; 0 draws nothing. |
| `title` | Optional replacement for the main title; empty string suppresses its wording. |

All colors come from `FLAT.C`. Coral is the red/failure/risk convention; `tealLt` is the green/pass convention. Amber marks active flow or attention. Checks/crosses/hold marks also encode status, so color is not the only signal. Glows and particles are symbolic, not performance measurements. Ground motes belong to the host scene.

Headings are 44 px; diagram labels, code, notes and callout text are 36 px. The common text helper ellipsizes overlong custom strings at the same size rather than making them tiny. **Use short labels and review custom wording**: truncation may hide important information. The included showcase has no ellipsized text in the final offline check. Custom callouts use the kit directly and do not auto-wrap; their authors must fit them.

Lists are bounded and copied or read without modification. Invalid or missing graph endpoints are skipped. Nonfinite common numeric inputs use defaults; progress is clamped; invalid/nonpositive view scales skip drawing. Defaults and ordinary empty data are checked. This is not a schema validator for arbitrary malicious objects. Caller-provided coordinates must fit the frame, and caller-provided claims need their own fact review.

## Piece options, states and limits

### Git graph

```js
EXPLAIN.gitGraph.draw(ctx, V, {p:1, t, state:'merged', highlight:'M'});
```

- `state`: `'conflict'` (default) or `'merged'`. Conflict hides the node named by `mergeId` and shows a separate merge-paused badge; merged includes the two-parent commit.
- `commits`: up to 14 `{id,x,y,parents:[],lane:'main'|'feature'}` records. `example()` returns fresh default data. IDs must be unique. Coordinates are design pixels. Parent references form directed child-to-parent arrows.
- `heads`: up to four `{name,id}` branch-head annotations. Defaults point `main` to C or M according to state, and `feature` to F. Override heads along with custom histories.
- `conflictAt`: default `'F'`, the branch tip whose merge is being attempted. The dashed connector is an attempted operation, not a parent edge.
- `mergeId`: default `'M'`. `highlight`: commit IDs. State is explicitly timeline-controlled; `t` breathes the callouts.
- Can show divergence, branch pointers, parent relationships, a paused conflict and a merge. Cannot inspect repositories, resolve conflicts, infer arbitrary ancestry, illustrate rebase/squash semantics or show conflict text. Custom histories must already contain the correct merge parent list.

### Pull-request flow

```js
EXPLAIN.pullRequest.draw(ctx, V, {stage:4, checks:'pass', approved:true});
```

- `stage`: 0..4, default 2; requests progression through five displayed steps. `steps`: five short labels, default Branch / Open PR / Review / Checks / Merge. `highlight`: indices 0..4.
- `checks`: `'pass'|'fail'|'hold'`, default hold. `approved`: true only for explicit approval. The merge status stays held unless `stage >= 4`, checks pass and approval is true.
- Revision-loop arrow returns from review to the PR. Passing earlier steps carry small sparks. `t` never grants approval.
- Illustrates one host policy, not an enforceable PR system. Review/check order and parallel execution vary; rejection, closing without merging and stale approvals after a new push are not modeled.

### Testing pyramid

```js
EXPLAIN.testingPyramid.draw(ctx, V, {highlight:'integration'});
```

- `levels`: up to three `{id,label,detail}` records, **bottom to top**. Defaults unit / integration / e2e. `highlight`: level IDs.
- Fixed three-tier shape, staggered from broad bottom to narrow top; detail dots are decorative test symbols, not counts. `t` breathes callout anchors.
- Shows a portfolio heuristic and testing scopes. Does not prescribe tier ratios, compare execution speeds quantitatively or assert the same pyramid suits all systems. Areas are schematic.

### Test run

```js
EXPLAIN.testRun.draw(ctx, V, {cycle:0.8, tests:[
  {id:'normal',label:'Normal input',fails:false},
  {id:'empty',label:'Empty input',fails:true}
]});
```

- `tests`: up to four `{id,label,fails}` cases; default three. `fails` means failing before the illustrated fix. `highlight`: IDs.
- `phase`: `'red'|'fix'|'green'` overrides `cycle`. Otherwise `cycle` 0..1 uses thresholds 0.4 and 0.7; absent cycle uses clamped `t/6`. It progresses once, never loops automatically.
- Red counts failures from data. Fix retains the earlier red results with a fix-in-progress caption. Green shows the same cases after an assumed successful code fix and rerun.
- `phaseAt(options)` returns the selected phase; `summary(options)` returns `{total,failed,passed,phase}`. Counts are derived, not hard-coded.
- Does not execute tests, invent a coverage percentage or infer correctness from passing checks. An empty list reads 0 / 0, not evidence of a useful test suite.

### CI/CD pipeline

```js
EXPLAIN.pipeline.draw(ctx, V, {
  progress:4, build:'pass', tests:'fail', approval:'hold', highlight:2
});
```

- `progress`: 0..4, default 3. At 0 commit is active; each whole step completes a stage. Stages after a failed gate remain waiting.
- `build`, `tests`: `'pass'|'fail'`, both default pass. `approval`: `'pass'|'hold'`, default held. `steps`: four short labels. `highlight`: indices 0..3.
- Build gate follows build; release gate requires passing build, passing tests and approval. A failed build/test or absent approval prevents a successful deploy even if progress is set to 4. Active arrows are symbolic.
- `state(options)` returns displayed `statuses`, `buildGate`, `releaseGate`, `released` (release permitted). `released` does not mean deployment has finished.
- Represents manual approval in continuous delivery. Automatic continuous deployment, rollback, staging, provenance, infrastructure and deployment failures are not modeled.

### Code review

```js
EXPLAIN.codeReview.draw(ctx, V, {state:'approved', highlight:2});
```

- `state`: `'comment'` or `'approved'`; approved also marks this example thread resolved. `file`: default `math.js`.
- `lines`: up to six `{kind:'context'|'remove'|'add',text}` rows. `example()` returns the default finite-number `floorZero` correction. Signs and colors denote diff kind. `highlight`: zero-based visible row indices.
- `comment`: `{line,text,detail}`; `line` is the zero-based **visible diff row**, not a source line number. Default attaches to the added return expression. One comment at a time keeps the panel readable.
- Shows discussion and a reviewer decision; it does not fetch PRs, prove correctness, guarantee merge permission or claim approval resolves all comments in every platform.

### Modules and contracts

```js
EXPLAIN.modulesContracts.draw(ctx, V, {
  client:'Checkout', provider:'Pricing',
  contract:['quote(items)','-> Money'], highlight:'contract', activity:1
});
```

- `client`, `provider`: boundary labels. `contract`: two lines. `left`, `right`: up to two displayed responsibility names each. Defaults Validate / Submit and Price / Discount.
- `highlight`: `'client'|'provider'|'contract'|'cohesion'`. `activity`: 0..1 (default 1), zero stops link sparks; positive values enable them. `t` moves sparks and breathes callouts.
- Boxes keep private responsibilities inside their own module. Every external connection touches the public contract; cohesion is indicated by related work inside a boundary, coupling by the connection across it.
- Shows two modules and one interface, not a general layout engine. The signature is a simplification of a behavioral contract; preconditions, postconditions, error behavior and invariants are omitted. No numeric coupling/cohesion metric is claimed.

### Refactoring

```js
EXPLAIN.refactoring.draw(ctx, V, {split:1, tasks:['Validate','Price','Sum']});
```

- `split`: 0..1, default clamped `t/5`. Before remains visible for comparison; after pieces build on as extraction progresses. `name`: default `total`; `tasks`: up to three responsibility labels. `tests`: nonnegative illustrative regression-check count, default 3.
- `highlight`: `'before'` or after-task index 0..2. Same passing regression badge stays present through the transition; its status ring supplies secondary motion.
- **Simpler version:** a responsibility-level extraction schematic, not source-to-source transformation. The tangled strokes represent interleaving concerns, not a real control-flow graph. Does not prove behavioral equivalence or run a refactoring tool. Green tests are evidence only for the stated examples.

### Git bisect

```js
EXPLAIN.gitBisect.draw(ctx, V, {step:1, firstBad:5});
```

- `commits`: 2..9 revision labels (default A..I). `firstBad`: zero-based index 1..last, default 5 (F). Endpoint 0 is known good; the last is known bad. The example assumes all indices from firstBad onward are bad.
- `step`: completed probe results; default floor(t/2), clamped to the answer. `highlight`: revision labels. A..I arrows indicate **linear revision order**, unlike the parent arrows of `gitGraph`.
- `trace(options)` returns `{ids,firstBad,steps}` with `{lo,hi,probe,tested,found}` snapshots. Until a probe result is applied, the selected revision remains unclassified. Final adjacent bounds isolate the first bad revision.
- Example: E good; G bad; F bad; adjacent good E / bad F. Does not model Git's DAG selection, skipped or unbuildable commits, flaky tests, multiple good/bad transitions or root-cause diagnosis beyond isolating a revision.

### Stack trace

```js
EXPLAIN.stackTrace.draw(ctx, V, {selected:1});
```

- `frames`: up to three `{name,file,line,source:[{line,text}]}` records; source lists show up to six numbered lines. Stack order is throw site first, followed by callers. `example()` returns fresh defaults.
- `selected`: zero-based stack-frame index, default 0. `highlight`: frame indices. `error`: default `Error: count`. Arrow maps selected frame to the matching source-line number in **that frame's** file. If no matching line exists, no mapping arrow is invented.
- Defaults: `parseCount` at `parse.js:8`, caller `checkout` at `cart.js:21`, caller `handle` at `app.js:5`. Example snippets have the specified line numbers. The parser rejects nonfinite number conversions; it is not a full integer/count validator.
- Illustrates a synchronous JavaScript stack and finite-number guard. Cannot parse arbitrary stack text, resolve source maps or model asynchronous/distributed traces. The throw site need not be the root cause.

### Debt interest curve

```js
EXPLAIN.debtCurve.draw(ctx, V, {
  data:[{x:0,y:0},{x:1,y:1},{x:2,y:2.5},{x:3,y:4.5}], draw:1
});
```

- `data`: up to 100 finite nonnegative `{x,y}` points; sorted by x, repeated x values keep the first. Empty, one-point and constant series are safe. `series(options)` returns normalized data. `example()` returns the invented default series.
- `draw`: path reveal 0..1 (default 1), independent of build `p`; the host can drive it with time. `highlight:'interest'` pulses the current tip. `xLabel`, `yLabel`, `annotation` customize wording.
- Linear axes, zero baseline, automatic extent (minimum axis maximum 1), straight interpolation. No hidden smoothing or exponential fit. Default x=[0,1,2,3,4,5], y=[0,1,2.5,4.5,7.5,12], deliberately **unitless and invented**. Only zero is printed; no empirical ticks are implied.
- The chart is for conceptual debt-interest examples and retains its schematic caveat even with supplied data. It does not measure or predict costs, prescribe an interest rate, or claim all debt grows monotonically. Avoid presenting measured monetary/engineering data without an appropriately labeled axis/tick extension.

### Dependency graph

```js
EXPLAIN.dependencies.draw(ctx, V, {risk:'legacy', reason:'Unmaintained'});
```

- `nodes`: up to seven `{id,label,x,y}` records with unique IDs. `edges`: up to 18 `{from,to}` links. Arrows mean **from depends on to**, never automatic failure transmission. `model(options)` returns normalized nodes and valid edges.
- `risk`: marked node ID (default legacy); `null` gives no risk flag. `reason`: short author-supplied explanation. `highlight`: node IDs. `affected(options)` returns risk plus reachable dependents, with cycle-safe reverse traversal.
- Default app depends on UI and API, both depend on Legacy. Amber paths identify potential exposure; the risk node uses coral and a cross. Callout ring breathes with `t`.
- Does not scan dependencies, discover vulnerabilities, assign likelihood, prove failures or calculate impact. Coordinates and edge routing are explicit; arbitrary dense layouts require authoring. The default risk labels are fictional scenario metadata.

## Verification and review handoff

Run locally, without browser, installs or network:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/measure_code_asset_fonts.ps1
node scripts/check_code_assets.cjs
```

The checker loads the actual manifest, kit, renderer, film data and every plugin into a Node VM. An explicit Canvas2D command recorder catches unsupported methods, nonfinite geometry, invalid radii, save/restore leaks, p=0 leakage and the historical labels-off text assertion (superseded by the content-preserving [Labels contract](../../PARTS.md#labels)). It exercises intermediate builds/times, changed views, empty/custom data, pipeline gates, all linear bisect transitions for histories of length 2..9, dependency cycles, source mappings and the two executable snippets. It compares showcase drawing-command hashes after shuffled access. This establishes **command-level repeatability**, not pixel determinism.

The final receipts report the actual check count and any warnings. GDI glyph advances approximate the browser's Bahnschrift weight-600 layout; font weight, kerning and rasterization may differ. Text-bound/overlap checks cover default showcase text, not every leader line, custom layout or animation transition.

Final offline result: **383 checks passed, 544 draw calls, zero failures and zero text-layout warnings**; all 16 relevant JavaScript files passed `node --check`. Earlier receipts are retained: the first check found two ellipsized stack-trace notes (fixed); later passes followed added gate assertions and callout routing fixes. The font-measurement helper's initial case-insensitive character table was corrected to a case-sensitive dictionary; the final `font-metrics.json` contains all 95 distinct printable ASCII glyphs. Earlier font/layout receipts are historical, not final evidence.

**Still pending:** Claude's rendering of frames 0..23, review of moving build/transition states, visual balance, readable downscaling and browser-pixel determinism. Nothing here claims a watched/rendered acceptance. Suggested attention: diagonal dependency edges, lower branch-head callout, pyramid leader spacing, and code typography at 36 px. No known throw remains in the tested paths; required load order is kit -> renderer -> helpers -> pieces -> showcase.

Storage: no full-workspace copy or backup was made. Planned additional local source/check output was bounded at 32 MiB; minimum reserve is 50 GiB. The external Workflow helper was not accessed because work was confined to this folder. A direct local volume-space preflight enforced the same reserve with that bound. Receipts retain initial/final evidence; no source artwork or existing evidence was deleted.

## Parts

All 12 pieces implement [EXPLAIN.parts](../../PARTS.md). Files own code rows; graph nodes, branch labels, stages and test rows retain semantic IDs. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('codeReview', V, {p: 1, t: 2.4});
EXPLAIN.codeReview.draw(ctx, V, {
  p: 0, only: ['file'],
  parts: {'file': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-code.js) and [nine-frame list](../../assets/code/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.
