# Comedy assets

Eight reusable pieces, implemented with native movable parts from the start.
They use the existing FLAT palette, drawing helpers and typography. There is no
narrated film, audio, generated image, new dependency or other-pack dependency.

All eight passed the offline checks in [comedy-check-r3.json](../../review/comedy-check-r3.json).
**Rendering, actual font layout, artistic review and watched animation remain
pending for Claude.** These checks do not confer scientific or visual acceptance.
The [fact ledger](FACTS-COMEDY.md) identifies the literature and every deliberate
simplification. References were not fetched or verified online during this task.

## Loading and common call

Load the existing [manifest](../../explain/_manifest.js); its original entries
remain in their original order, with nine comedy scripts appended (helper first).
Each public piece is available at both `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`. Internal helpers live only at `EXPLAIN.comedyKit`.

```js
EXPLAIN.comedySetupPunchline.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2.7, reveal:1, labels:true, highlight:'punchline'
});
```

Every call is `EXPLAIN.<name>.draw(ctx, V, options = {})` and preserves the caller's
Canvas2D state. Local coordinates are a **1280 × 720** artboard; screen coordinates
are `ox + x*s`, `oy + y*s`. Pieces paint no background. Draw `FLAT.ground` separately.
Default view components are `ox:0, oy:0, s:1`; finite positive scales are intended.
Nonpositive scale inputs clamp to `.001`. No browser, DOM or I/O is needed by the pieces.

| Common option | Meaning |
| --- | --- |
| `p=1` | Build progress, clamped 0–1. Zero paints nothing unless an individual part is explicitly built. |
| `t=0` | Deterministic presentation seconds. No frame history, random state or simulation. |
| `alpha=1` | Whole-piece opacity, clamped 0–1. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact captured ID, ID array, or map of IDs to numeric strength 0–1. A parent highlight also affects its children. Leaf names may be used as shorthand; use full IDs for precise selection. |
| `parts`, `only`, `except` | The standard [PARTS.md](../../PARTS.md) contract: build, select, move, scale, rotate, fade, hide or highlight individual scopes. |

All teaching text is 36 px or larger at the identity view. Scaling a whole piece
also scales its text. There are no arbitrary user-text options that silently
shrink type. Build is separate from each semantic reveal; set `reveal`, `turn`
or `recall` explicitly for stills. Omitting them uses `t` as documented below.
Explicit part build overrides can expose a part even when its ordinary reveal
is zero, as expected by the parts kit.

Titles and notes are separate top-level parts (`title`, `note`). Every card owns
its name, explanations and diagrams. Edges between cards are independent.
All shapes resolve build and highlight inside their own semantic scope. No
`parts.clip` fallback or whole-piece raster crop is used.

## Pieces and states

| Piece / source | Extra options and timeline states | Showcase frames | Current state |
| --- | --- | --- | --- |
| `comedyTheories` / [theories.js](../../explain/pieces/comedy/theories.js) | `t` moves a reading marker in the incongruity example; the four theories remain alongside each other. | 0 | Implemented; offline checks passed; visual pending. |
| `comedySetupPunchline` / [setup-punchline.js](../../explain/pieces/comedy/setup-punchline.js) | `reveal=seg(t,1,2)`, clamped 0–1: setup and expected interpretation → punchline and reinterpretation. | 1–2 | Implemented; offline checks passed; visual pending. |
| `comedyRuleOfThree` / [rule-of-three.js](../../explain/pieces/comedy/rule-of-three.js) | `turn=seg(t,1.4,2.2)`: dashed expected circle → triangle on the third beat. `t` also moves the bracket's reading cue. | 3–4 | Implemented; offline checks passed; visual pending. |
| `comedyTiming` / [timing.js](../../explain/pieces/comedy/timing.js) | `pause=.8` seconds, clamped 0–2; `cursor=t` in presentation seconds, clamped to total. Setup lasts 2 s, punchline block 1.2 s. | 5–6 | Implemented; offline checks passed; visual pending. |
| `comedyMisdirection` / [misdirection.js](../../explain/pieces/comedy/misdirection.js) | `reveal=seg(t,1,2)`: first reading → alternative reading and redirect route. | 7–8 | Implemented; offline checks passed; visual pending. |
| `comedyCallbacks` / [callbacks.js](../../explain/pieces/comedy/callbacks.js) | `recall=seg(t,1.2,2.4)`: earlier motif and intervening situation → later motif and recognition link. `t` moves the link's reading cue. | 9–10 | Implemented; offline checks passed; visual pending. |
| `comedySocialLaughter` / [social-laughter.js](../../explain/pieces/comedy/social-laughter.js) | `t` animates small symbolic mouth/body movements in both settings. | 11 | Implemented; offline checks passed; visual pending. |
| `comedyBrainHumour` / [brain-humour.js](../../explain/pieces/comedy/brain-humour.js) | `t` varies a thin emphasis ring; use `highlight` to direct attention to either functional grouping. | 12 | Implemented; offline checks passed; visual pending. |

`seg` means the existing `FLAT.seg`. Default transitions stop at their endpoints;
reading markers loop and are purely presentation aids. None of these timings
claims to measure cognition, performance effectiveness or neural activity.

### 1. Four theories

`EXPLAIN.comedyTheories.draw(ctx, V, o)`

Top-level cards: `incongruity`, `benign-violation`, `superiority`, `relief`.
Each contains `name`, `explanation` and `diagram`. Diagram children include:

- `incongruity/diagram/unexpected`, `new-frame`, `reinterpret`, `reading-marker`.
- `benign-violation/diagram/violation`, `benign`, `coexistence`.
- `superiority/diagram/comparison`, `other`, `self`.
- `relief/diagram/tension`, `release`.

Shows competing/overlapping explanatory ideas. Incongruity–resolution is only
one account; benign violation is McGraw and Warren's theory (2010); superiority
is a historical family of accounts; relief is explicitly marked historical.
The overlapping circles signify two appraisals of the same event, not population
sets or probabilities. The hierarchy and spring are metaphors. This does not
rank theories, exhaust humour, or portray tension as a measured substance.

### 2. Setup and punchline

`EXPLAIN.comedySetupPunchline.draw(ctx, V, {reveal, ...o})`

Top-level parts: `setup`, `expectation`, `expected-route`, `punchline`,
`reinterpretation`. `setup` owns `name` and `line`; `expectation` owns `name`,
`meaning` and `trainer` (head/body/mouth). `punchline` owns `name`, `line` and
`coach` (body and two wheels). `reinterpretation` owns `route` and `label`.

The original example uses “coach” as trainer/vehicle and “run” as exercising/
operating. The upper branch is a possible first interpretation. At reveal 1 the
bus and diesel line make the second interpretation visible. This illustrates
expectation and reinterpretation; it neither predicts an audience's response
nor claims that every punchline needs a resolvable ambiguity.

### 3. Rule of three

`EXPLAIN.comedyRuleOfThree.draw(ctx, V, {turn, ...o})`

Parts: `first`, `second`, `third`, `pattern`, `break`. First/second own `number`,
`motif`, `caption`. Third owns `number`, `expected`, `twist`, `caption`.
`pattern` owns `bracket`, `label`, `reading-marker`; `break` owns `label`.

Two repeated circles invite a third; the dashed outline marks that expectation.
The third can instead reveal a triangle. Intermediate states crossfade those
symbols. This is a craft pattern and a visual analogy, not a psychological law,
measured probability or intrinsically funny joke. Three is the authored number
of beats, not a memory capacity claim.

### 4. Timing and pause

`EXPLAIN.comedyTiming.draw(ctx, V, {pause:.8, cursor:2.4, ...o})`

`EXPLAIN.comedyTiming.timing({pause})` returns `{pause, punchAt, total}`.
`punchAt=2+pause`, `total=3.2+pause`. Widths use a common linear time mapping
`x=96+1088*time/total`; durations are displayed to one decimal place.

Parts: `setup`, `pause`, `punchline` (each owns `name`, `duration`, `leader`);
`pause/zero-marker` exists only for a zero-length pause. `playhead` owns `line`,
`cap`; `time-axis` owns `arrow`, `label`. Recapture after changing `pause`.

The zero-pause review frame has a dashed marker at an instantaneous boundary,
not a nonzero silence block. Fixed caption lanes keep that case readable. The
asset demonstrates a controllable presentation interval. It cannot establish
an optimal pause, infer speech rhythm, represent a waveform, or rank delivery.
Very small nonzero durations remain proportional; rounded labels are not exact
sub-tenth-second measurements.

### 5. Misdirection

`EXPLAIN.comedyMisdirection.draw(ctx, V, {reveal, ...o})`

Parts: `cue`, `favoured-reading`, `attention`, `alternative`, `redirect`.
The cue owns `name`, `line`. The first card owns `name`, `meaning`, and `animal`
(body/ear/nose/tail); the second owns `name`, `meaning`, and `device`
(shell/buttons/cable). `redirect` owns `route`, `label`.

An office “mouse” can be an animal or a computer device. This supplies a simple
reusable ambiguity, with one interpretation made prominent before the other is
revealed. It is not offered as a complete joke or a demonstration that this
sentence always elicits the animal interpretation. Nonverbal and contextual
misdirection are outside this example.

### 6. Callbacks

`EXPLAIN.comedyCallbacks.draw(ctx, V, {recall, ...o})`

Parts: `earlier`, `intervening`, `later`, `recognition`, `time`. Both earlier and
later cards own `name`, `line`, `motif`; each motif contains `biscuit` and
`crumb-1` through `crumb-3`. `intervening` owns `name`, `ellipsis`. `recognition`
owns `link`, `label`, `reading-marker`. `time` owns `arrow`, `label`.

The invented “Plan B: a biscuit” motif returns after an unspecified new situation.
Matching biscuit symbols give recognition a visual anchor. This is deliberately
a simpler structural asset: it does not invent a whole routine or claim the
callback is funny on its own. The connecting arrow encodes reference to an earlier
idea, not a neural memory pathway. Card widths and gaps do not measure elapsed time.

### 7. Social laughter

`EXPLAIN.comedySocialLaughter.draw(ctx, V, o)`

Parts: `alone`, `company`, `comparison`, `finding`. Alone owns `name`, `person`,
`caption`; company owns `name`, `person-1` through `person-3`, `caption`. Each
person owns `head`, `body`, `mouth`, `laugh-marks`. `finding` owns `claim`, `source`.

Both panels allow laughter. The figures distinguish solitary and social settings;
they are not a three-to-one rate graphic. The finding is qualitative and refers
to Provine and Fischer's reported study, not a universal effect size. Laughter
and experienced humour are not interchangeable, and the comparison does not
establish that company causes every laugh. No “30×” multiplier is asserted.

### 8. Brain and humour

`EXPLAIN.comedyBrainHumour.draw(ctx, V, o)`

Parts: `understanding`, `appreciation`, `evidence`.
`understanding` owns `name`, `association/link`, `frontal` (symbol/name),
`temporal` (symbol/name), `role`. `appreciation` owns `name`, `ventral-striatum`
(symbol/emphasis/name), `role`.

This intentionally uses a functional schematic instead of a fabricated brain
atlas. It separates understanding a joke from feeling amused for teaching, with
selected frontotemporal and reward-related findings. Nodes are not literal
locations or quantities. The dashed line denotes a grouping/association, not an
axon. It shows neither a single humour centre nor an ordered firing sequence,
exclusive region-to-function assignments, neurotransmitter release or causation
from fMRI. It is a bounded starting asset, not a complete neural account.

## Moving parts and the motion kit

The complete captured inventory is embedded under `inventory` in the final
[check receipt](../../review/comedy-check-r3.json). Query the exact state and view
for current geometry rather than reusing stale boxes:

```js
const V={ox:0,oy:0,s:1}, P=EXPLAIN.parts;
const options={p:1,t:2.7,reveal:1,labels:true};
const parts=P.capture(c=>EXPLAIN.comedySetupPunchline.draw(c,V,options));
EXPLAIN.comedySetupPunchline.draw(ctx,V,{
  ...options, only:['punchline'],
  parts:{punchline:{dx:-150,dy:-50,scale:1.1,highlight:1}}
});

// This label builds independently while the whole piece is unbuilt.
EXPLAIN.comedySetupPunchline.draw(ctx,V,{
  p:0,reveal:1, only:['punchline/line'],
  parts:{'punchline/line':{p:1}}
});
```

The native adapter contract in [MOTION.md](../../MOTION.md) can consume the same
piece callback and ID, for example a `pullOutPart` descriptor with
`id:'punchline'`, `base:options`, and
`draw:(c,o)=>EXPLAIN.comedySetupPunchline.draw(c,V,o)`.
The adapter itself was not raster-rendered here. This pack's parts review uses
native `only`/`except` and transforms directly, avoiding scratch-image requirements.

## Claude review frames

- [Showcase scene](../../scenes/_assets-comedy.js): 13 stills,
  [frame/label JSON](../../assets/comedy/showcase.json), frames 0–12.
- [Parts scene](../../scenes/_parts-comedy.js): 9 stills,
  [frame/label JSON](../../assets/comedy/parts.json), frames 0–8.
- Both declare `explain:true`, `fps:24`, and `duration=frameCount/24`. They are
  contact-sheet inputs, not intended movies. Sample time is fixed at 2.7 seconds.
- Parts examples are theories, setup/punchline, and the brain schematic. Each
  gets an outlined, exploded and pulled-out frame. The last extracts the nested
  `appreciation/ventral-striatum`, so its name and emphasis ring travel with it.
- Parts diagnostics intentionally show a scaled source and use the kit's smaller
  debug-ID text. The teaching showcase retains 36 px minimum labels.

Check the exact renders for font fit, leader placement, overlapping circles,
the coach and mouse silhouettes, hierarchy/pull-out gaps, and the visual weight
of the fully built labels. Caption length was checked with estimates only.

## Verification, preservation and storage

The current check is `node scripts/comedy_check.cjs <new-tag>`. It executes the
actual final manifest and strict Canvas2D recorder. The final receipt has
**31/31 checks passed, 948 direct piece calls, zero estimated text-layout
warnings**, all 22 review frames in forward/reverse order, and source hashes.
It covers malformed numeric defaults, build/time/labels/opacity, scope ownership,
stable IDs, paths, actual transformed paint, independent nested builds, inherited
fades/highlights, exclusions, caller-state balance and state endpoints.

It also compares all **769 existing showcase frames** with and without the new
pack loaded: every command stream agrees. The comedy showcase agrees under
reversed pack loading. These are command comparisons, not pixel comparisons.

The required `node --expose-internals scripts/merge_audit.cjs comedy-final`
produced [the full-manifest audit](../../review/merge-audit-comedy-final.json):
502 scripts, 41 packs, no overwrites, no load errors, no top-level bindings.

The existing `merge_trace.cjs` throws on a new pack because it requires an old
baseline for every pack. Its source and all retained baseline receipts were
preserved. For `node scripts/merge_trace.cjs comedy-final`, `NODE_OPTIONS` loaded
[comedy_trace_scope.cjs](../../scripts/comedy_trace_scope.cjs), which supplies
only the byte-verified original manifest prefix **inside that process**. It
changes no file and fabricates no new-pack baseline. The full final manifest is
checked separately above. Equivalent reproducible invocation:

```text
node --require ./scripts/comedy_trace_scope.cjs scripts/merge_trace.cjs comedy-<new-tag>
```

See [the trace receipt](../../review/merge-trace-comedy-final.json) for the
retained-baseline comparison: **753 identical frames, 16 pre-existing expected
close-out changes, zero unexpected differences, zero runtime errors**. Both
reordered runs also passed across all 769 frames. Those 16 differences predate
this task; the full-manifest comparison above confirms comedy adds none.

The initial [baseline](../../assets/comedy/baseline.json) hashes 1,718 existing
files, excluding the active tool log. All those files remain byte-identical
except `explain/_manifest.js`, whose original bytes remain unchanged around the
appended comedy entries. No kit, other pack, old scene, old record or source
script changed. No deletions or full-workspace copies occurred.

Failed checks are retained separately: `r1` found nine estimated text issues
and one manifest line-ending discrepancy; `r2` found two remaining footer/text
overlaps. The original line endings and caption spacing were corrected; `r3`
passed. These earlier failures were not overwritten.

Planned peak additional C: usage was **32 MiB**, including source, documentation,
baselines and receipts. Before writing, available space was **315,240,206,336
bytes**, with a **53,687,091,200-byte** reserve. No renders, installs, temporary
image caches, large copies or staging trees were created. The external Workflow
space helper was not accessed under the folder-only instruction; no local copy
exists, so the same reserve arithmetic was checked using Node's `statfsSync`.

Known render-time risk: actual browser loading, Canvas2D support and local font
metrics are unverified. No known exception remains for the documented inputs
under the real kit and strict offline recorder. Rendering and visual judgment
are still required; no watched-playback or pixel-quality claim is made.
