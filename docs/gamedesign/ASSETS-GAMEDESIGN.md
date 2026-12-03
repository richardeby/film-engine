# Game-design assets

Ten reusable pieces, 18 showcase stills and nine parts stills. All ten are
implemented, registered and checked offline. Browser rendering, actual font
layout and artistic acceptance are pending Claude's review. No video, narration,
audio, network request, installation or app-control session was made.

## Load and call

The existing manifest now appends the pack helper and ten modules, in that order.
Each piece registers both `EXPLAIN.gamedesign<Name>` and the matching
`EXPLAIN.pieces.gamedesign<Name>`. Only the helper registers `EXPLAIN.gamedesignKit`.
Dependencies are the existing `FLAT`, `EXPLAIN` renderer and `EXPLAIN.parts`.
There are **no cross-pack dependencies**; reordering whole packs remains safe.

```js
EXPLAIN.gamedesignCoreLoop.draw(ctx, {ox:0, oy:0, s:1}, {
  p: FLAT.seg(t, 0, 1), t, labels:true, highlight:'feedback'
});
```

The local artboard is 1280 × 720, origin at top left. An omitted/null view uses
identity; nonfinite offsets become zero, nonpositive/nonfinite scale becomes 1.
Pieces are transparent and restore caller canvas state. Supply the background
separately with `FLAT.ground`. Text is 36–48 local px; use scale 1 for production
review. Scaling the entire piece down also scales its text.

| Common option | Contract |
|---|---|
| `p` | Default 1, finite values clamp to 0–1. Shapes and labels fade on; lines and arrows draw on. Zero has no visible paint unless an individual part is explicitly built. Quantities never change because of `p`. |
| `t` | Default 0, seconds; deterministic reading dots or marker-ring breathing. No retained frame history. Hold fixed to freeze motion. |
| `alpha` | Default 1, finite values clamp to 0–1; multiplies incoming opacity. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact semantic ID string, array of IDs, or map of ID to amount 0–1. Native root highlights emphasize that shape. For deep children or inherited highlighting use `parts[id].highlight`. |
| `parts`, `only`, `except` | Full native contract from `PARTS.md`, including independent progress, hide, alpha, screen-pixel translation, rotation, origin and scale. |

Null/nonobject options become defaults. Nonfinite common `p`, `t`, `alpha` fall
back to defaults. Unknown modes/perspectives choose the documented default;
numeric semantic data are validated instead of silently replaced. Text has
explicit coordinates; custom core-loop examples can include `\n`, but there is
no automatic wrapping or shrinking. Keep at most two short lines (~13 characters
per line for comfortable spacing); review replacements visually.

## Pieces

All calls below are `EXPLAIN.<name>.draw(ctx,V,o)`. Every piece also owns `title`
and `note`, and most own `subtitle`. Each card owns `name` and, when present,
`detail`; those text parts move with their card. An edge owns its `signal` when
the reading cue is enabled. Exact captures, including child IDs and bounds at
all showcase states, are in the focused check receipt.

| File / name | Options and states | Main parts | Can show / limits | Showcase |
|---|---|---|---|---|
| `core-loop.js` / `gamedesignCoreLoop` | `examples`: optional four short strings in act, feedback, learn, retry order. `t` moves reading dots clockwise. | `act`, `feedback`, `learn`, `retry`; `act-to-feedback`, `feedback-to-learn`, `learn-to-retry`, `retry-to-act`; `repeat-label`. | A repeated jump-practice interaction. Four stages are a teaching choice, not a universal core-loop taxonomy or full progression system. | 0 |
| `mda.js` / `gamedesignMDA` | `perspective:'designer'` (default) or `'player'`; direction changes with perspective. | `mechanics`, `dynamics`, `aesthetics`, `perspective`, `mechanics-to-dynamics`, `dynamics-to-aesthetics`, `qualification`. | Rules, patterns in play and felt experience; designer/player lenses. Relation IDs stay stable when direction reverses. Cannot predict a player's emotions or represent all eight aesthetics named in the original paper. | 1–2 |
| `feedback-loops.js` / `gamedesignFeedbackLoops` | `mode:'positive'` (default) or `'negative'`. | Positive: `resource`, `upgrades`, `earning`; negative: `gap`, `boost`, `recovery`; both: `forward-1`, `forward-2`, `return`, `sign-1`, `sign-2`, `sign-return`, `meaning`, `limit`. | Signed causal loops: accumulating earning power or catch-up assistance. Signs mean directional influence, not moral value. No dynamic growth model, delay estimate or stability guarantee. | 3–4 |
| `difficulty-flow.js` / `gamedesignDifficultyFlow` | `mode:'curve'` (default) or `'flow'`; `cursor` 0–1, otherwise `mod(t*.1,1)`. | `axes` owns `x`,`y`,`challenge`,`horizontal`,`low`; curve: `challenge`,`relief`; flow: `flow-channel`,`anxiety`,`boredom`,`flow-label`; both: `reader`. | A schematic challenge-over-progress curve or a challenge-versus-skill band. Cursor is a reading position; fixed example data. Neither axes nor band are calibrated psychological measurements. | 5–6 |
| `player-motivations.js` / `gamedesignPlayerMotivations` | Fixed Bartle model. A highlighted quadrant positions the breathing `emphasis` marker; default explorers. | `axes` with axis labels/lines; `achievers`,`killers`,`explorers`,`socializers`; `emphasis`. | Original four-type MUD model and its axes. No personality diagnosis, percentages, exhaustive modern taxonomy or exclusive player identities. | 7 |
| `level-design.js` / `gamedesignLevelDesign` | `unlocked:true` opens gate; default false. `cursor` 0–1, otherwise `mod(t*.1,1)`; closed state caps player marker at x=635 before the gate. | `pacing` owns `name`,`curve`,`rest`,`test`,`rest-again`; `route` owns `before-gate`,`after-gate`; `key`,`gate`,`landmark`,`goal`,`player`,`landmark-purpose`. | Pacing, a key gate and a visible tower landmark on one schematic route. Opening is explicit, never inferred from `t`; marker does not collect a key. Not a collision map or playable level. | 8–9 |
| `reward-schedules.js` / `gamedesignRewardSchedules` | `mode:'ratio'` default or `'interval'`; `cursor` 0–1, otherwise `mod(t*.12,1)`; `calculate(mode)` returns fresh event arrays. | `fixed`,`variable` own `name`,`detail`,`baseline`,`action-N`; rewarded actions own `reward`; interval rows own `available-N`; `axis`,`reader`,`legend`,`ethics`. | Fixed/variable ratios and intervals with exact illustrative events. No random generation, monetization simulation, empirical response rate, payout or prediction of engagement/addiction. | 10–11 |
| `balance-matrix.js` / `gamedesignBalanceMatrix` | `costs:[2,5,3]` integer stamina costs 0–12; `calculate(o)` validates and returns rows. Changing costs is an explicit state. | `header` owns columns/units; `quick`,`heavy`,`guard` own `name`,`cost`,`damage`,`block`; numeric cells own `value`; `focus`,`trade-off`. | Compare three toy moves on three dimensions. Heavy cost is 7 in frame 13. Rows follow stable move IDs. No aggregate score, automatic recommendation or claim that these moves are balanced. | 12–13 |
| `economy.js` / `gamedesignEconomy` | `initial:20`,`created:8`,`removed:5`: integers 0–999; removed ≤ initial+created. `step:0` initial, `1` faucet, `2` sink (default). `calculate(o)` returns totals. | `faucet`,`pool`,`sink`,`creation`,`removal`,`equation`; `trade` owns `player-a`,`player-b`,`transfer`,`caption`. | Creation, destruction, a conserved player transfer and exact currency accounting. No inflation, prices, inventories or distribution model. The fee is assumed destroyed, not retained by another player. | 14–15 |
| `onboarding.js` / `gamedesignOnboarding` | `minute:2.5` default, finite 0–5; explicit time selection; `t` only breathes marker ring. | `goal`,`try`,`feedback`,`practice`,`choice`; `timeline` owns `line`,`tick-0..5`,`value-0..5`,`label`; `current`,`principle`. | One five-block illustrative onboarding plan. Equal blocks are not research-derived deadlines, a promised learning rate or a required sequence for every game. | 16–17 |

Invalid matrix/economy/minute inputs return `{error}` and draw a readable error
plus “No quantitative diagram drawn.” They do not draw a fabricated example.
The unchanged parts API returns the measurement invocation's return value on its
controlled path; models are pure, so values agree with the normal call.

## Movable-part example

```js
const P = EXPLAIN.parts;
const all = P.list('gamedesignBalanceMatrix', V, {p:1, costs:[2,7,3]});
// Build only the heavy move's cost cell, including its value, from a zero piece.
EXPLAIN.gamedesignBalanceMatrix.draw(ctx,V,{
  p:0, costs:[2,7,3], only:['heavy/cost'],
  parts:{'heavy/cost':{p:1,dx:130,dy:-40,scale:1.2,highlight:true}}
});
```

Every teacher-addressable shape and label is scoped at creation. Containment is
parenthood. Progress and native highlight resolve inside each scope. No part
uses the clipping fallback. Independent movement leaves a real gap. Most bounds
are rectangular capture envelopes; the flow polygon has an authored outline.
Native motion adapters can consume these IDs; the supplied parts scene uses
direct `only`/`except` transforms and requires no offscreen canvas.

## Review scenes

- `scenes/_assets-gamedesign.js`, `assets/gamedesign/showcase.json`: 18 independent
  stills, frames 0–17, `explain:true`, 24 fps, duration `18/24`.
- `scenes/_parts-gamedesign.js`, `assets/gamedesign/parts.json`: nine independent
  stills, frames 0–8, 24 fps, duration `9/24`. Three modes each for the core loop,
  balance matrix and economy: outlined using `parts.debug`, exploded, pulled out.
  Pull-outs target `feedback`, `heavy/cost` (deep child), and `pool`.

Render the indexed frames individually. These short durations are frame-index
containers, not human-paced films. Showcase states freeze `t=2.4`. The parts
overlays and reference thumbnails intentionally use smaller diagnostic text;
the isolated parts and production showcases retain readable labels.

## Checks, preservation and limitations

Run each with a new tag; receipts are never overwritten:

```text
node scripts/check_gamedesign.cjs <unique-tag>
node --expose-internals scripts/merge_audit.cjs gamedesign-<unique-tag>
node scripts/merge_trace.cjs gamedesign-<unique-tag>
node scripts/gamedesign_preservation.cjs <unique-tag>
```

The focused script checks all states, finite drawing arguments, balance of
canvas saves, deterministic results, 36 px minimum showcase text, estimated
text overlap/bounds, labels off, transparency, zero build, null defaults,
independent child build, actual displaced paint, inherited transforms,
exclusions, highlight and all review frames forward/reverse. It verifies the
reward schedule events, currency arithmetic, invalid data and locked gate.

Only two existing files are intentionally edited: manifest append entries and
`scripts/merge_trace.cjs`. The latter formerly required old traces for every
manifest pack, including new packs with no history. Its small extension allows
only explicitly listed added frames from `trace-additions.json`, reports them
separately from baseline equality and includes them in both order permutations.
All 769 old comparisons retain their previous baseline and expected-change list.
Original versions of both edited files are preserved in `source-before`, with
pre-edit hashes in `assets/gamedesign/baseline.json`. No old scene, piece or kit
file is edited. The large central `LIBRARY.md` and parts survey retain their
baseline counts; this pack's table and capture receipts are the additive index.

The pre-edit storage check recorded 315,320,545,280 bytes free and a 67,108,864-byte
peak additional allowance, preserving 53,687,091,200 bytes. The external Workflow
helper was not accessed under the brief's folder-only instruction. No complete
workspace copy or deletion was performed. Two small edited source files alone
were preserved; unchanged evidence is referenced by hash.

All current code has passed the offline checks; see `REVIEW-GAMEDESIGN.md` for
exact final receipt names and results. These are command and geometry checks,
**not pixels**. Residual review risks: real Bahnschrift/Segoe UI metrics,
arrow/label spacing, translucent contrast and reading-dot motion. Custom strings
and reduced-scale compositions need their own layout review. No known exception
remains for documented inputs with the supplied manifest and Canvas2D renderer.
