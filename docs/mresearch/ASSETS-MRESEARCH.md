# Market-research assets

Ten reusable Canvas2D pieces, 15 showcase stills, and nine parts-review stills. These are assets, not a narrated film. All pieces are implemented; offline checks are recorded separately from Claude's pending render review. The pack follows FLAT's palette, typography, explicit 1280×720 design coordinates, deterministic clocks, and native `EXPLAIN.parts` scopes.

## Loading and shared call

The eleven pack entries are appended to `explain/_manifest.js`. Each piece is available under both `EXPLAIN.mresearchName` and `EXPLAIN.pieces.mresearchName`. The only pack helper export is `EXPLAIN.mresearchKit`.

```js
EXPLAIN.mresearchSizing.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2.4, alpha:1, labels:true,
  parts:{'tam/sam/som':{highlight:1}}
});
```

All calls use `draw(ctx,V,o)`. Omitted view values default to `{ox:0,oy:0,s:1}`. Finite scales `.001..100` are supported; invalid view fields fall back to defaults. The default drawing occupies the 1280×720 frame without painting a background. Scene authors can place or scale it through `V`; text scales with the view. At scale 1, body text is 36 px, card headings 40 px, and titles 46 px. Parts-debug overlays and reduced overview thumbnails are review aids, not the asset's teaching layout.

| Option | Behavior |
| --- | --- |
| `p` | Build progress, default 1, clamped 0–1. Local fades/staggers reveal fixed values; numbers never count through misleading interim values. |
| `t` | Seconds, default 0. Highlight borders/text pulse and highlighted arrows carry a symbolic dot. Numerical values, widths and positions do not wobble. No wall clock or unseeded randomness. |
| `alpha` | Whole-piece opacity, default 1, clamped 0–1. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A local semantic ID, an array, or `{id:0..1}`. Use `parts` with an exact full path for nested selections. |
| `parts`, `only`, `except` | The full native contract in `PARTS.md`, including independent child builds, hide, alpha, screen-pixel translation, scale, rotation and explicit origins. |

Each draw restores canvas state. Callbacks are synchronous and side-effect free. Model methods return `{ok:false,error}` for invalid semantic data; draw displays the error without substituting different data. Model options must be ordinary objects. Unrecognized optional fields are ignored. Unknown `mode`/`example` values in the mode-driven pieces are rejected.

## Pieces, states and parts

Every piece has `title/heading` and `title/subtitle`; most have a `note`. Label records belong to their object, and shape containment becomes parenthood. Below are the meaningful IDs; use capture for the complete inventory at a particular state.

| Call | Options and states | Movable parts | Scope and limits |
| --- | --- | --- | --- |
| `EXPLAIN.mresearchProcess.draw(ctx,V,o)` | Common options; highlights `question`, `design`, `collect`, `analyze`, `interpret`, `decide`, `iterate`. | Six named cards, each with `heading` and `detail`; five `link-<step>` edges; `iterate`. | Simplified six-step loop, read left-to-right across the top, then right-to-left below. It can return to earlier work; it does not prescribe a universal mandatory sequence. |
| `EXPLAIN.mresearchSources.draw(ctx,V,o)` | Common options; `primary`, `secondary`, `combine` highlights. | `primary`, `secondary`, owning `heading`, `definition`, `examples`, `checks`; `combine`. | Data collected for this study versus existing evidence. Both can be qualitative/quantitative and biased. No cost/quality ranking. |
| `EXPLAIN.mresearchSurvey.draw(ctx,V,o)` | `example:'leading'` (default) or `'double'`. Highlights `biased`, `better`. | `biased` and `better`, each owning `heading`, `question`, `reason`. | Fixed wording examples: remove praise, or split a double-barrelled question. Better wording needs piloting and suitable response options; it cannot guarantee unbiased results. |
| `EXPLAIN.mresearchSampling.draw(ctx,V,o)` | `N:48,n:12,respondents:8,seed:8`. Integer `N` 4–60; `n` 1–min(N,24); respondents 0–n; seed 0–2147483647. If omitted, respondents is min(8,n). `model(o)` exposes membership and chance. | `frame/member-<population ID>`; `sample/member-<same ID>`; frame/sample headings; `sample/legend`; `selection`; `selection-chance`; `response`. | Calls **`EXPLAIN.sampling.select` from the research pack** at draw/model time, so reordered pack loading works. Highlights selected frame members in amber; hollow sample marks are nonresponses. Membership is stable for the seed. The first `respondents` selected IDs are an illustrative response subset, not a model of random response. Assumes complete frame coverage; no survey weighting or margin-of-error calculator. |
| `EXPLAIN.mresearchQualitative.draw(ctx,V,o)` | Common options; `interview` and `focus-group` highlights; nested moderator through `parts['focus-group/moderator']`. | `interview/{interviewer,participant,prompt,reply,format,probe,risk}`; `focus-group/{moderator,participant-1..3,discussion,format,value,risk}`. | One-to-one depth versus moderated interaction. People are symbolic, not a recommended group size. No population percentage estimates from the icon counts. |
| `EXPLAIN.mresearchSegmentation.draw(ctx,V,o)` | `mode:'segments'` (default) or `'persona'`. | Segment state: `speed`, `control`, each with `member-1..4`, `need`, `preference`. Persona state: `evidence/{sources,status}`, `synthesis`, `persona/{goal,context,friction,hypothesis}`. | Two fictional needs groups; no size/share implied. Alex is a fictional composite to test, with no fabricated demographic biography or claim that research was actually conducted. States have different part inventories. |
| `EXPLAIN.mresearchSizing.draw(ctx,V,o)` | `tam:100000,sam:40000,som:2000,annualPrice:120`. Integers 0≤SOM≤SAM≤TAM≤10 million, TAM≥1; price .01–10000 USD/customer/year. `model(o)` returns annual revenues. | `tam/sam/som` is the actual containment chain. Each owns `heading` and `scope`. Separate `tam-value`, `sam-value`, `som-value` groups own `definition`, `calculation`, `revenue`. | Same product and annual price for all scopes. TAM $12m/year, SAM $4.8m/year, SOM $240k/year. SOM is a year-one attainable-sales assumption requiring support. Nested boxes are explicitly **not area proportional**. Counts of zero remain valid even though the schematic scope box remains visible. |
| `EXPLAIN.mresearchCompetitors.draw(ctx,V,o)` | Optional `data:{columns:[{id,label}],rows:[{id,label,values}]}`; 1–3 columns, 1–4 rows; values `yes`, `no`, `unknown`. `model(o)` validates and copies inputs. | Column headings use product IDs. Each feature row owns `feature` and product cells, e.g. `offline/b/value`. Also `feature-heading`, `legend`. | Fictional products. `?` means unverified, never absent. No winner or unweighted feature score. Labels: 1–12 characters, single line. IDs: lowercase ASCII letter followed by up to 23 lowercase letters/digits/hyphens; distinct across rows and columns; reserved `title`, `feature-heading`, `legend`, `note`. |
| `EXPLAIN.mresearchABTest.draw(ctx,V,o)` | `mode:'results'` (default) or `'plan'`; `nA:1000,xA:100,nB:1000,xB:120`; `baseline:.10,target:.12`. Integer group sizes 1–100m and successes 0–size. Planning rates .001–.999 with absolute difference ≥.001. `model(o)` returns observed rates, difference, interval, planned n. | Results: `random-assignment`, `a` and `b`, each owning `count`, `rate`, `bar`, `zero`, `hundred`; `difference/{estimate,interval}`. Plan: `assumptions/{baseline,target,alpha,power,allocation}`; `plan/{n,method,scope}`. | Counts are conversions / participants. Both bars use 0–100%. Default B−A is +2 percentage points; approximate 95% interval −0.7 to +4.7 points. This does not declare a winner. Planning example: **3,841 per group**, two-sided alpha .05 and power .80 at target, equal independent groups; normal approximation, no continuity correction. Planning inputs are independent of observed counts. Sparse observed counts suppress this normal interval. No sequential test, multiple-test correction, clustering, loss-to-follow-up inflation, or runtime recommendation. |
| `EXPLAIN.mresearchNPS.draw(ctx,V,o)` | `counts:[2,3,4,5,6,5,5,15,15,20,20]` for ratings 0–10. Eleven nonnegative integer counts, each ≤10m; total >0. `model(o)` returns category totals and score. | `detractors/rating-0..6/number`, `passives/rating-7..8/number`, `promoters/rating-9..10/number`; each category's `heading`,`range`; separate `share-<category>` bars; `low`,`high`,`counts`,`score`,`limits`. | Unweighted valid responses. Default: 30 detractors, 30 passives, 40 promoters, n=100, NPS +10. A passive-only set gives 0. Rating-cell widths encode positions, not frequencies; the lower bar encodes response shares. No benchmark, explanation of causes or growth forecast. NPS is a score, not a percentage. |

## Native parts example

```js
const E=EXPLAIN, V={ox:0,oy:0,s:1};
const parts=E.parts.capture(c=>E.mresearchSizing.draw(c,V,{p:1}));
// Build just the nested scope and its labels; the rest remains unbuilt.
E.mresearchSizing.draw(ctx,V,{
  p:0, only:['tam/sam/som'],
  parts:{'tam/sam/som':{p:1,dx:100,dy:-40,highlight:1}}
});
```

Native motion descriptors can call these same pieces with `base` options, an exact captured ID, and `draw:(ctx,o)=>piece.draw(ctx,V,o)`. No pack-specific motion engine or clipping fallback is used. The parts scene demonstrates only/except pull-outs directly; adapter rendering remains subject to the shared motion kit's documented limits.

## Review and checks

- `scenes/_assets-mresearch.js` / `assets/mresearch/showcase.json`: frames 0–14, duration 15/24 seconds, one still per frame, fixed piece clock.
- `scenes/_parts-mresearch.js` / `assets/mresearch/parts.json`: frames 0–8, duration 9/24 seconds; process, nested market scopes, and competitor rows, each outlined/exploded/pulled out. Captions use exact IDs. These sheets are not playback sequences.
- `scripts/mresearch_check.cjs <unique-tag>`: numeric models, invalid inputs, scope ownership, stable IDs, independent parent/child build, hide/only/except, actual screen-space movement, opacity, rotation, label bounds under approximate metrics, and all 24 review frames in forward/reverse/fresh contexts.
- `scripts/merge_audit.cjs` and `scripts/merge_trace.cjs`: registrations and unchanged-library command traces. The trace checker has a narrow explicit addition for `mresearch`, since its frames have no historical baseline; they still participate in error and both load-order checks. Existing missing baselines still throw; retained baseline and expected-change receipts are unchanged.

See `FACTS-MRESEARCH.md` for claim bases and `VALIDATION-MRESEARCH.md` for final receipts. The first failed focused receipt is retained. Real font fitting, overlaps, shape aesthetics and rendered parts separation are **pending Claude's review**. No browser, images, video, audio, network, installs or outside-folder operations were used.
