# Research practices assets

Ten reusable Canvas2D pieces, built in `research2-lab` on 26 November 2026. This is an asset pack and still-review contact sheet, with no narrated video. All ten are implemented and pass the focused offline checks. Browser rendering, real font layout, visual interpretation and artistic acceptance remain **pending**.

## Files and loading

The manifest appends `explain/pieces/research2/_helpers.js`, then the ten plugins below, after all original entries. Each registers the identical API object at `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. Pack helpers live only at `EXPLAIN.research2Kit`. Requires the existing `FLAT`, `film.js` and `parts.js`; no network, generated images, installs or extra runtime files.

| Topic | File under `explain/pieces/research2/` | EXPLAIN name | Showcase frames | State |
|---|---|---|---|---|
| Literature search | `literature-search.js` | `research2LiteratureSearch` | 0–1 | Implemented; synonyms and complete query |
| Reading in passes | `reading-passes.js` | `research2ReadingPasses` | 2–3 | Implemented; section mapping |
| Linked notes | `linked-notes.js` | `research2LinkedNotes` | 4 | Implemented; four-note graph |
| Citation management | `citation-management.js` | `research2CitationManagement` | 5–6 | Implemented; two format families |
| Preregistration | `preregistration.js` | `research2Preregistration` | 7–8 | Implemented; retained plan and amendment |
| Reproducibility | `reproducibility.js` | `research2Reproducibility` | 9–10 | Implemented; package and rerun |
| Replication crisis | `replication-crisis.js` | `research2ReplicationCrisis` | 11–12 | Implemented; bounded historical finding |
| P-hacking / forking paths | `forking-paths.js` | `research2ForkingPaths` | 13–14 | Implemented; selective and transparent states |
| PRISMA | `prisma-flow.js` | `research2PrismaFlow` | 15 | Implemented; simplified reconciled flow |
| Meta-analysis | `forest-plot.js` | `research2ForestPlot` | 16–17 | Implemented; calculated common-effect plot |

Review assets:

- `scenes/_assets-research2.js`, `assets/research2/showcase.json`: 18 stills, `explain:true`, 24 fps, duration `18/24`. Every frame is a frozen intentional state at piece time 2.25 seconds, independent of requested frame order.
- `scenes/_parts-research2.js`, `assets/research2/parts.json`: nine stills, 24 fps, duration `9/24`. Literature search, PRISMA and forest plot each have outlined, exploded and pulled-out views. Outlined views use the actual `EXPLAIN.parts.debug`. Pull-outs select the real subtree and leave a gap in the source.
- `assets/research2/parts-inventory.json`: 539 captured records at default full-build state, including bounds, IDs, parents, kinds and paths. This is an authoring inventory, not a pixel segmentation.
- `assets/research2/text-inventory.json`: all showcase text, sizes and approximate bounds. The facts record below covers its teaching claims.
- [FACTS-RESEARCH2.md](FACTS-RESEARCH2.md): sources, calculations, deliberate simplifications and verification limits.
- [REVIEW-RESEARCH2.md](REVIEW-RESEARCH2.md): checks, preserved failures and Claude's remaining visual review.

The shared kit, existing packs and existing scenes are unchanged. `LIBRARY.md` and the original global parts survey remain the supplied baseline; this guide and the pack-local inventory document the added pieces. No kit change was needed.

## Common contract

```js
const V = {ox:0, oy:0, s:1};
FLAT.ground(ctx, 1280, 720, t, {}); // host owns the background
EXPLAIN.research2LiteratureSearch.draw(ctx, V, {
  p: FLAT.seg(t, 0, 2), t, labels:true, step:3,
  highlight:'operator-and'
});
```

All public piece drawing calls are `.draw(ctx,V,o)`. Omitted/undefined V uses the identity view. Local coordinates are the 1280×720 design frame; text and strokes scale with V. Use `s:1` to retain the specified 36 px teaching labels. Titles are 44 px; the replication percentage is 88 px. Review debug IDs are the shared kit's 12 px diagnostic overlay, not teaching labels. The reduced source thumbnail in a pulled-out review intentionally has smaller type.

| Option | Meaning |
|---|---|
| `p` | Build progress 0…1, default 1. Staggers opacity and draws arrows on. Zero has no visible paint. Independent from a semantic option such as `pass` or `step`. |
| `t` | Finite seconds, default 0. Highlight colors/card borders breathe; highlighted arrows carry an attention dot. No wall clock or retained frame state. Counts, estimates and CI locations stay fixed. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | An ID string, array of IDs, or map `{ID:0…1}`. Semantic keys listed below. Exact nested IDs are also controllable with `parts[id].highlight`. |
| `alpha` | Overall opacity 0…1, default 1; multiplied through source state. |
| `title` | Optional nonempty replacement heading. Caller is responsible for its accuracy and length; default title fits. |
| `parts`, `only`, `except` | The native PARTS.md contract: translation in final screen pixels, scale, radians rotation, explicit pivot, opacity, hide, independent progress and highlight. |

Nonfinite common numbers use defaults; progress/alpha clamp; nonpositive view scale skips drawing. Inputs are read without mutation. No universal text truncation is used: important caveats remain intact. Keep custom headings short and review their fit. PRISMA and forest inputs are deliberately bounded numerical teaching interfaces, not arbitrary datasets or statistical software.

## Movable parts

All painting belongs to a semantic scope from the first implementation. There is no `parts.clip` fallback. Containers own their labels and subparts. Progress and highlight resolve inside each painting part; parent containers do not fade out independently built children. At p=0, a child with p=1 can appear alone without `only`. IDs remain stable across build, time and views for a fixed semantic/data state. Zero-build records can have empty boxes; capture the intended built state when positioning a pull-out.

Common part structure:

- `title/heading/line-0`, `title/subtitle/line-0`; `note/line-0` and optional `note/line-1`.
- Every card owns `surface`, `caption/line-0` and additional caption lines.
- Other text blocks own `line-0`, etc. Numbers are text parts too.
- Edges have separate IDs and remain at their authored coordinates when a node is moved. Moving a node does not automatically reroute incident edges; animate or hide those edges explicitly.

```js
const P = EXPLAIN.parts;
const api = EXPLAIN.research2LiteratureSearch;
const base = {p:1, t:2.25, labels:true, step:3};
const all = P.capture(c => api.draw(c,V,base));
api.draw(ctx,V,{...base,except:['query/concept-sleep']});
api.draw(ctx,V,{
  ...base, only:['query/concept-sleep'],
  parts:{'query/concept-sleep':{dx:130,dy:170,scale:1.1,highlight:true}}
});
// A fully independent entrance:
api.draw(ctx,V,{p:0,step:3,parts:{'query/concept-sleep':{p:1}}});
```

The pieces can be descriptors for `EXPLAIN.motion.pullOutPart` and the other native part adapters described in MOTION.md. No motion-kit surfaces are required by these still scenes. The new pack does not claim fresh visual verification of motion adapters.

## Per-piece options and scope

### Literature search

`EXPLAIN.research2LiteratureSearch.draw(ctx,V,{step:3,...common})`

- `step`: integer 0–3, default 3. 0: `sleep`; 1: `(sleep OR insomnia)`; 2: add `AND (memory OR recall)`; 3: finished search-log reminder. `p` builds whichever state is chosen; a timeline can set both.
- Parts: `database-pubmed`, `database-psycinfo`, `database-crossref`; `query/surface`, `query/concept-sleep`, `query/operator-and`, `query/concept-memory`, `query/meaning`; `log`, title and note. Semantic highlights include `query`, `concept-sleep`, `operator-and`, `concept-memory`, database IDs and `log`.
- Shows grouping, OR/AND semantics, source selection and recording the search. Database cards are examples with different coverage, not three equivalent exhaustive sources.
- Cannot perform a search, estimate results, translate vendor syntax, establish search completeness or replace controlled vocabulary and specialist search design. No search counts are invented.

### Reading a paper in passes

`EXPLAIN.research2ReadingPasses.draw(ctx,V,{pass:2,...common})`

- `pass`: integer 1–3, default 2. Orient → abstract/introduction/discussion; inspect → methods/results; interrogate → all six sections. The three question labels are “What is being claimed?”, “Does the evidence support the claim?” and “What would change your conclusion?”. Selected rows have amber outlines.
- Parts: `pass-1`, `pass-2`, `pass-3`; `paper/surface`; `paper/abstract`, `paper/introduction`, `paper/methods`, `paper/results`, `paper/discussion`, `paper/references`; `reading-question` and common text.
- `.sections` matches `EXPLAIN.paperAnatomy.sections`; `.sectionMap()` returns a new pass-to-section map; `.relatedPiece === 'paperAnatomy'`. This is a deliberate conceptual/API link to the existing research pack. No older piece is called at runtime, so pack load order remains independent.
- A readable simplified version of a multipass strategy, not Keshav's exact prescribed sequence and not a universal workflow. Figures, supplements, proofs and reference chasing require author-led explanation.

### Linked notes

`EXPLAIN.research2LinkedNotes.draw(ctx,V,{focus:'source',...common})`

- `focus`: `question|source|claim|limit`, optional. An amber outline marks the corresponding note; unrecognized/omitted focus selects none. Highlights use `note-<key>` or `link-<from>-<to>`.
- Parts: `note-question`, `note-source`, `note-claim`, `note-limit`; `link-question-source`, `link-source-claim`, `link-claim-limit`, `link-limit-question`; `link-key` and common text.
- A fixed four-note graph: question → source → interpretation → open issue → question. Notes and captions move together; edges are independent.
- Illustrates keeping provenance and questions visible. It is not a notes application, a citation graph extracted from a database, evidence of a sleep/memory effect, or a claim that linking notes improves learning by a measured amount.

### Citation management and formats

`EXPLAIN.research2CitationManagement.draw(ctx,V,{format:'author-date',...common})`

- `format`: `'numeric'` or default `'author-date'`. `.example()` returns fictional metadata; `.formatRecord(format)` returns `{citation,lines}` for that one record. There is no arbitrary style formatter.
- Parts: `record/{surface,author,year,title,journal}`, `check`, `citation`, `reference/{surface,entry}`, `link-record-check`, `link-check-citation`, common text. Highlights use those top-level IDs or metadata-field keys.
- Shows one metadata record supporting `(Lee, 2024)` or `[1]` and a corresponding reference. The record must first be checked against the source.
- Author, title, journal, year, volume and pages are fictional. The output represents two broad style families, not exact APA/Vancouver typography. No real DOI is invented; DOI verification and exact target-style formatting are outside scope.

### Preregistration

`EXPLAIN.research2Preregistration.draw(ctx,V,{state:'registered',...common})`

- `state`: default/`'registered'` shows “Original retained”; `'amended'` shows “Change logged”. Neither state performs registration or grants approval.
- Parts: `plan/{surface,hypothesis,outcome,sample,exclusions,analysis}`, `registration`, `amendment`, `study`, `link-register`, `link-study`, common text. Highlights can address a plan field by its final key or a card ID.
- Makes research question, outcome, sampling/stopping, exclusions and analysis choices inspectable before outcomes are known. “Locks” refers to preserving the original record, not forbidding defensible changes. Exploration remains possible and should be identified.
- Does not show every design-specific registration field, embargo/access policies, platform rules, registered-report review or whether a plan is sufficiently precise.

### Reproducibility

`EXPLAIN.research2Reproducibility.draw(ctx,V,{stage:'rerun',...common})`

- `stage`: `'package'` → “Ready to run”; otherwise/default `'rerun'` → “Compare results”. Time does not grant a successful rerun.
- Parts: `data`, `code`, `environment`; `snapshot/{surface,label,data-version,code-version,env-version}`; `rerun`, `result`; `link-data`, `link-code`, `link-environment`, `link-rerun`, `link-result`; common text.
- Shows open data with a dictionary, code with instructions, environment/dependencies and a preserved version tuple (`data v1`, `code c2`, `env e1`). The links mean input/provenance flow. Snapshot labels are illustrative, not actual hashes, commits or verified release IDs.
- Follows the computational meaning of reproducibility: same inputs/analysis. Repeating the scientific question with new data is replication, not the action shown here. Access constraints remain explicit; openness and a version label alone do not guarantee successful reproduction.

### Replication crisis

`EXPLAIN.research2ReplicationCrisis.draw(ctx,V,{emphasis:'replication',...common})`

- `emphasis`: default/`'replication'` shows approximately 36%; `'original'` shows 97%. Historical constants are fixed, not caller-adjustable. `.summary()` returns the project size and rounded percentages.
- Parts: `study-grid/study-01` through `study-grid/study-100`; `metric/{percent,label}`; `criterion`, `scope`, common text. Grid cells can be individually selected/highlighted. Their IDs are graphical slots, not participant/study identities.
- The 10×10 grid is a rounded-percent encoding: 36 or 97 filled cells and the remaining outlined cells. It deliberately does **not** claim that precisely 36 named studies out of the project are being identified from original data.
- Shows one reported criterion in the Open Science Collaboration 2015 psychology project. It does not show a universal rate for science, all dimensions of replication, why each result differed, fraud rates or a binary truth count. Non-significance is not proof of absence.

### P-hacking and forking paths

`EXPLAIN.research2ForkingPaths.draw(ctx,V,{mode:'selective',...common})`

- `mode`: default/`'selective'` outlines `analysis-a2` and asks whether only p=.03 is reported; `'transparent'` asks for disclosure and an exploratory label. Time does not change p-values.
- Parts: `data`, `outcome-a`, `outcome-b`, `analysis-a1`, `analysis-a2`, `analysis-b1`, `analysis-b2`, `report`; six `edge-*` branches and common text. `.example()` returns the four invented p-values.
- Four potential result paths, from two outcomes and two models, with values .18, .03, .21 and .11. They are a schematic illustration, not computed from a real dataset and not assumed independent. No “1 minus .95 to the fourth” probability is asserted.
- P-hacking/result selection can occur through many choices. The broader forking-path problem can also arise without a deliberate hunt or execution of every possible analysis. Exploration itself is legitimate; unaccounted selection misleads confirmatory inference. This simple tree does not model all that complexity.

### PRISMA flow

`EXPLAIN.research2PrismaFlow.draw(ctx,V,{counts:EXPLAIN.research2PrismaFlow.example(),...common})`

`.example()` returns `{identified:1000,duplicates:200,screenExcluded:700,notRetrieved:10,wrongDesign:40,wrongTopic:20,studies:25}`. `.flow(counts)` merges supplied fields with those defaults and derives screened, sought, assessed, excluded and included counts. Every field must be a safe nonnegative integer ≤10,000,000; negative downstream totals, studies exceeding included reports, or zero studies with positive reports are invalid for this simplified example. Zero throughout is valid. Missing/nonobject `counts` uses the defaults.

- Parts: `identified`, `screened`, `sought`, `assessed`, `included`; `duplicates`, `screen-excluded`, `not-retrieved`, `report-excluded`; one `link-<id>` per transition/branch; common text. Exclusion reasons travel with the report-excluded card.
- Draws 1,000 − 200 = 800 records; 800 − 700 = 100 reports sought; 100 − 10 = 90 assessed; 90 − (40 + 20) = 30 reports included; those describe 25 studies. At the transition after screening, a record leads to retrieval of its report. Counts are synthetic; the two report-exclusion reasons are mutually exclusive assignments.
- This readable single-frame diagram deliberately covers a **new review's database-search route**, with duplicate removal only before screening. It omits registers, other search methods, updates, automation and other removal reasons. It is not the complete official template or a compliance checker.
- Invalid counts produce `invalid-counts` and a reason instead of a false flow. For large but allowed counts, callers must review label fit; the model limit is not a guarantee of layout fit for eight-digit values.

### Forest plot

`EXPLAIN.research2ForestPlot.draw(ctx,V,{studies:EXPLAIN.research2ForestPlot.example(),...common})`

- `.example()` returns four fresh `{id,label,effect,se}` records. `.summarize(studies)` returns `{ok,rows,pooled,totalWeight,limit}` or `{ok:false,error}`. Supplied data must contain 2–5 rows with unique nonempty alphanumeric/hyphen IDs, labels of 1–14 characters, finite effects in [−100,100] and finite SE in [.001,100]. Data are not silently dropped or reordered; undefined uses the example, an empty or invalid list shows `invalid-data`.
- Parts: `study-<id>/{label,interval,estimate,weight}`, `pooled/{label,diamond,weight}`, `null-line`, `axis/{baseline,tick-0,tick-1,tick-2}` (each tick owns mark/value), `headings`, `legend`, common text. A study's marks and weight label move together.
- Difference scale, zero null, 95% normal CIs. Raw inverse-variance weights are 1/SE²; displayed weights are normalized percentages. Squares' **areas**, not side lengths, encode weight. Pooled estimate is the weighted mean; pooled SE is 1/√Σw. Diamond center is the mean and its horizontal tips are the pooled CI limits.
- The automatically chosen symmetric domain includes every interval and zero. No CI is cropped; p fades complete numerical geometry without moving estimates toward zero. The plot has no unjustified “favours treatment” labels or real-world efficacy claim.
- A deliberately solid common-effect example. Not random-effects analysis, heterogeneity estimation, prediction intervals, risk ratios/log scales, dependence correction, risk-of-bias assessment or evidence that pooling is appropriate. Model assumptions and bias remain the author's responsibility.

## Checks and limitations

Run from this folder with fresh receipt tags:

```text
node scripts/research2_check.cjs research2-<tag>
node --expose-internals scripts/merge_audit.cjs research2-<tag>
node scripts/merge_trace.cjs research2-<tag>
node scripts/research2_preserve.cjs finish research2-<tag>
```

The first preservation snapshot already exists and must not be overwritten. The guard reserves 50 GiB and bounds task growth at 64 MiB. No full copy, cleanup or external Workflow access was performed. Only the manifest and the trace checker's explicit new-pack accounting change existing files. The checker still fails on any missing old baseline, unexpected old-frame difference, render exception or load-order difference. New frames are reported separately, never counted as matches to nonexistent historical frames.

Offline success means finite, balanced commands; stable, owned parts; independent controls; expected numerical results; and approximate layout bounds. It does not establish real font metrics, pixels, interpretation, moving appearance or approval. The facts file explicitly marks source-page verification as unverified under the no-network brief.
