# Government explainer assets

Built in `gov-lab`, 26 November 2026. This is an asset pack and a still-review
scene, not a narrated film. Read [FACTS-GOV.md](FACTS-GOV.md) alongside this file.
Political categories overlap; colours and symbols do not rank countries or people.

## Files and loading

- `explain/pieces/gov/_helpers.js`: shared shapes and symbols, built on `FLAT`.
- `explain/pieces/gov/{types,powers,executive,territory,elections,bill,constitution,compare}.js`:
  eight IIFE plug-ins, registered in both `EXPLAIN` and `EXPLAIN.pieces`.
- `explain/_manifest.js`: nine new entries **after** the existing entries, helper first.
- `scenes/_assets-gov.js`: 15 still-review frames, `explain: true`, 24 fps,
  duration `15 / 24`. Deliberately not a watchable video timeline.
- `assets/gov/showcase.json`: frame numbers and descriptions for Claude.
- `scripts/check_gov.cjs`, `scripts/measure_gov_text.ps1`: local non-browser checks.
- `assets/gov/validation.json`, `text-metric-requests.json`, `text-metrics.json`:
  check results, drawing-command hashes and Windows typography measurements.
- `assets/gov/VALIDATION-HISTORY.md`: scope, limitations and the initial tooling failure.

No changes to `flat.js`, `film.js`, existing pieces, or other scenes. No network,
installations, browser use, videos, narrated scripts, uploads or workspace copies.
No kit changes are requested, so no `KIT-REQUESTS.md` is necessary.

## Shared calling contract

```js
EXPLAIN.govElections.draw(ctx, FLAT.view(640, 360, 1), {
  p: 1, t: 2.4, labels: true,
  method: 'irv', round: 0, transfer: 1, highlight: 'B'
});
```

All `draw(ctx, V, options)` calls use 1280×720 local units. `V` is the usual
`{ox, oy, s}` mapping; omitted means identity. `FLAT.view(640,360,1)` is identity
for a 1280×720 frame. A piece draws no ground: use `FLAT.ground` in the scene.
Each call saves/restores canvas state. Text is 36 px or larger at scale 1; scale
the complete composition only when a smaller displayed label size is acceptable.

| Option | Contract |
|---|---|
| `p` | Build, 0–1, default 1. Staggered eased shapes and labels, slight overshoot. Non-finite input defaults to 1; finite out-of-range input is clamped. |
| `t` | Seconds, default 0; deterministic secondary motion, leader-ring breathing and relationship pulses. Does not advance the lesson or change numerical thresholds. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | One named ID or an array. Coral emphasis, without changing data or outcomes. Unknown IDs have no effect. |
| `V` | Positive scale and finite offsets. A bad/missing scale is safely defaulted/clamped. Named examples below are intended at identity scale. |

No random unseeded state or wall-clock dependence. The showcase selects explicit
views and fixed `t` values. A timeline can drive `p`, `t`, the selected view and
IRV `transfer` independently. No sound or narrator dependency.

## Assets and supported states

| Asset / file | API and states | Can show / cannot show | Review frames |
|---|---|---|---|
| Government types / `types.js` | `EXPLAIN.govTypes.draw(ctx,V,{page:0|1,types:[id,...],...})`. `.catalog` exposes the eight definitions. Highlight a type ID. | Up to four rows. `types` overrides `page`; unknown IDs are omitted. IDs: `direct`, `representative`, `constitutional`, `absolute`, `theocracy`, `oligarchy`, `authoritarian`, `totalitarian`. These describe different aspects of rule; they are not eight exclusive constitutions. Does not model a particular country or classify its quality. | 0–1 |
| Separation of powers / `powers.js` | `EXPLAIN.govPowers.draw(ctx,V,{view:'laws'|'courts',...})`. `.checks` exposes the two check sets. Highlight `legislative`, `executive`, `judicial`, `check0`, `check1`. | US federal institutions and four selected checks. `laws`: veto and override. `courts`: appointment and review. Each lower arrow names its source and target explicitly. Not an exhaustive map of all checks; judiciary structure and case procedure omitted. | 2–3 |
| Executive systems / `executive.js` | `EXPLAIN.govExecutive.draw(ctx,V,{system:'presidential'|'parliamentary',...})`. Highlight `voters`, `legislature`, `electors`, `executive`, `removal`. | US electoral mandates, Electoral College, impeachment/conviction; UK Commons confidence and appointment of PM. A small library of institutional examples, not a universal rule for every country. Contingent US elections, vacancies, party leadership changes and all UK confidence conventions are not diagrammed. | 4–5 |
| Territorial power / `territory.js` | `EXPLAIN.govTerritory.draw(ctx,V,{...})`. `.models` exposes descriptions. Highlight `federal`, `unitary`, `confederal`. | Three ideal types. Federal enclosure represents constitutional protection of both levels; unitary downward arrows represent centrally granted powers; confederal upward arrows represent grants by sovereign members. Not maps, population counts, measured autonomy or a constitutional hierarchy within every subject area. | 6 |
| Election counts / `elections.js` | `EXPLAIN.govElections.draw(ctx,V,{method:'compare'|'fptp'|'pr'|'irv',ballots,candidates,seats:10,round:0,transfer:1,...})`. Highlight a method or candidate. Pure `.count(...)` API below. | Shared weighted rankings counted as single-seat plurality, multi-seat Hare list PR, or single-seat IRV. Default `compare` shows FPTP and PR together; `irv` shows an elimination and its transfer. Does not simulate real district boundaries, strategic voting, STV, mixed systems, legal thresholds or every PR formula. | 7–8 |
| US bill / `bill.js` | `EXPLAIN.govBill.draw(ctx,V,{view:'passage'|'veto',outcome:'override'|'sustained',...})`. Highlight `house`, `senate`, `reconcile`, `president`, `law`. | Both chambers, reconciliation, identical text, signature; returned veto and override in each chamber. `sustained` shows failure of an override, without inventing vote totals. House-originating veto sequence is one example. Committees, procedural hurdles and presidential no-action paths omitted. | 9–10 |
| Constitution / `constitution.js` | `EXPLAIN.govConstitution.draw(ctx,V,{view:'framework'|'amendment',route:'congress'|'convention',...})`. Highlight `powers`, `rights`, `propose`, `ratify`. | Generic framework and US Article V. Alternate convention proposal route is available as an option; legislative/convention ratification distinction is shown. Fifty dots with exactly 38 accented. Not a guarantee that rights are enforced; no assertion that all constitutions are a single document. | 11–12 |
| Comparison / `compare.js` | `EXPLAIN.govCompare.draw(ctx,V,{page:0|1,examples:[id,...],...})`. `.catalog` exposes `us`, `uk`, `de`, `fr`. Highlight a country ID or `voters`, `state`, `government`, `limits`. | Two examples per view. Voting eligibility, executive term limits, head of state and head of government. `examples` overrides page; unknown IDs omitted. Institutional **2024 reference snapshot**, no current officeholder names or rankings. Not a complete eligibility guide or a live 2026 status check. | 13–14 |

Unrecognised enum values use the default view. For deliberate partial compositions,
pass `types` or `examples` with fewer entries. Built-in layouts do not automatically
adapt to arbitrary prose or additional columns; extending their data needs fresh
layout and factual review. Reuse comes from selectable example libraries, shared
symbols, timeline states, and the independently reusable counting API.

## Ballot data and exact counting

```js
const profile = [
  {n:42, rank:['A','B','C']},
  {n:33, rank:['B','C','A']},
  {n:25, rank:['C','B','A']}
];
const result = EXPLAIN.govElections.count(profile, ['A','B','C'], 10);
// result.total, .first, .fptp, .pr, .irv
```

`n` is a positive integer count of identical ballots. Ranks must be unique known
candidate IDs; partial rankings are allowed. `.count` accepts 2–12 IDs, up to 10,000
groups, up to one billion ballots, and 1–1000 seats. `__exhausted` is reserved.
Bad input throws a descriptive `TypeError`/`RangeError`. Inputs are copied/read,
not mutated. Empty input returns no winner and no allocated seats.

The **display** is intentionally narrower: exactly three IDs of at most three
characters, at most four groups, and at most 20 seats. Bad display input produces
a message panel instead of throwing. The arithmetic API remains useful for larger
data sets in other diagrams. The title follows the supplied candidate IDs.

- FPTP counts first choices; returns all tied winners instead of inventing one.
- List PR treats the same first choices as **party** votes. Hare quota and largest
  remainders allocate seats. Equal remainders use candidate input order, explicitly
  a demonstration convention, not a universal election law.
- IRV reallocates to the highest remaining preference and tracks exhausted
  ballots. A winner needs more than half of active ballots. A tied last place is
  returned unresolved, with `status:'tie'`; the caller must supply a different
  legally specified model to resolve it.
- `round` is zero-based. It selects a round and, if present, the next round.
  `transfer` 0–1 eases integer transfers, subtracting precisely what is added to
  destinations/exhaustion. The left column stays at the starting count; the right
  column shows the transition. The whole ballot group is represented by the moving
  glow, not one dot per voter. No automatic voting or changes with time alone.

Default arithmetic: first choices A42/B33/C25; plurality A; Hare quota 10,
initial seats 4/3/2 and remainders 2/3/5, final seats **4/3/3**; IRV removes C,
transfers 25 ballots to B, final A42/B58. Different methods fill different numbers
of seats here. This is disclosed on both electoral review frames.

## Verification and remaining review

From this folder in PowerShell:

```powershell
node scripts/check_gov.cjs --collect-metrics
& ./scripts/measure_gov_text.ps1 -InputPath assets/gov/text-metric-requests.json -OutputPath assets/gov/text-metrics.json
node scripts/check_gov.cjs
```

The test loads the actual manifest and all its scripts into Node's VM, then the
showcase. Its strict canvas double exercises every piece/view, all eight type
symbols, build boundaries, labels off, and reverse/large times. It detects unknown
Canvas APIs, non-finite coordinates, negative radii, unbalanced save/restore,
undersized text, repeated-call inconsistency, text outside the 1280×720 frame,
and approximate text-to-text intersections. Font widths are measured locally
using installed Bahnschrift, enlarged 2% for the fit check. The 1×1 measurement
surface is used only to obtain typography metrics; no frames are rasterized.

Arithmetic checks cover the disclosed profile, ties, empty and invalid ballots,
exhaustion, and 200 seeded profiles for conservation of ballots and PR seat totals.
Drawing-command hashes are **not pixel hashes**. This does not prove browser font
matching, visual quality, leader-line clearance from shapes, watched animation,
or rendered determinism. **Claude's rendering and visual review remain pending.**

Storage was bounded at 16 MiB additional C: use for source, checks and records,
without videos, staging copies or installations. Initial checked free space was
309,501,173,760 bytes, well above the 53,687,091,200-byte reserve after the bound.
The external Workflow helper was not read/run because this task restricts work to
this folder; local `shutil.disk_usage('.')` plus the same reserve comparison was
used instead. No files were deleted and no full-workspace copy was made.
