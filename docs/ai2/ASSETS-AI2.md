# AI, part 2: reusable explainer assets

Eight pieces, a shared helper, and sixteen review stills. This is an asset pack,
not a narrated film. Built within `ai2-lab` from `brief.md`, `EXPLAIN.md`,
`FACTS.md`, the actual flat kit, renderer, existing pieces and review scene.

Status: all eight implemented and registered. The offline recording-context
checks pass; **actual rendering, font/layout review and watched animation are
pending Claude's review**. No browser, app control, network, installs or media
generation were used. No kit changes were needed.

## Files and loading

- `explain/pieces/ai2/_helpers.js`: pack-local drawing and option helpers.
- `explain/pieces/ai2/ai-history.js`: `EXPLAIN.aiHistory`.
- `explain/pieces/ai2/convolution.js`: `EXPLAIN.convolution`.
- `explain/pieces/ai2/sequence-models.js`: `EXPLAIN.sequenceModels`.
- `explain/pieces/ai2/llm-training.js`: `EXPLAIN.llmTraining`.
- `explain/pieces/ai2/rag.js`: `EXPLAIN.rag`.
- `explain/pieces/ai2/context-tokens.js`: `EXPLAIN.contextTokens`.
- `explain/pieces/ai2/evaluation.js`: `EXPLAIN.aiEvaluation`.
- `explain/pieces/ai2/safety.js`: `EXPLAIN.aiSafety`.
- `explain/_manifest.js`: appended the helper, then the eight pieces, after all
  existing entries. Each piece also registers under `EXPLAIN.pieces`.
- `scenes/_assets-ai2.js` and `assets/ai2/showcase.json`: matching 0–15 stills.
- `FACTS-AI2.md`: label/claim/visual inventory, bibliography and simplifications.
- `scripts/check_ai2.cjs`, `assets/ai2/check-report.json`: repeatable offline
  checks and their latest results. Earlier results are retained with a content
  hash in the filename when checks are rerun.
- `assets/ai2/preservation.json`: protected-file hashes and initial space check.

The existing `flat.js`, `film.js`, pieces and reference review scene are
unchanged. There is no dependency on new film data, fonts, images or libraries.

## Shared calling convention

```js
const V = FLAT.view(640, 360, 1); // full 1280 × 720 design, origin (0,0)
EXPLAIN.convolution.draw(ctx, V, {
  p: FLAT.seg(t, 1, 2.5),
  t: t - 2.5,
  labels: true,
  highlight: 'filter',
});
```

Each piece is an IIFE and exposes `draw(ctx, V, options)`. `V` is a normal
`{ox, oy, s}` view; coordinates are design pixels, not brain units. An omitted
view defaults to identity. The pieces draw no ground: the scene calls
`FLAT.ground`. Scale the whole piece to place it in another composition.
Labels scale with it, so the documented 36 px minimum is for the full frame.

| Option | Meaning |
|---|---|
| `p` | Build 0–1, default 1. Zero draws nothing. Elements stagger, ease and slightly overshoot through the kit helpers. Reversing `p` reverses the build. |
| `t` | Time in seconds, default 0. Drives scan positions, data sparks, node motion and callout rings. Negative times are supported; animations wrap deterministically. |
| `alpha` | Overall opacity 0–1, default 1. Zero draws nothing. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A documented string key, zero-based index, or map `{key: 0..1}`. Selects an accent; does not change any factual data. Some emphasis is a discrete outline rather than a continuously blended intensity. |

Optional numerical controls are clamped to documented ranges; non-finite
values use defaults. Empty/malformed optional arrays have the fallbacks
described below. Each draw saves/restores its canvas state. The kit and helper
must load first, as in the manifest; a real Canvas 2D context is required.

All text is 36 px or larger at full scale. Layouts have explicit coordinates.
**Custom text is not automatically wrapped, shortened or fact-checked.** Keep
custom lines within the budgets below and review them at the actual font.
Dimensions, durations, node counts and line widths are illustrative unless
explicitly identified as the exact toy arithmetic. Glows represent information
flow, not literal light or physical energy in a model.

## 1. History — complete implementation, visual review pending

```js
EXPLAIN.aiHistory.draw(ctx, V, {p, t, era:'early', highlight:'winters'});
EXPLAIN.aiHistory.draw(ctx, V, {p, t, era:'modern', highlight:'transformer'});
```

`era`: `early` (default) or `modern`. Early shows Dartmouth, expert systems,
and the winters as overlapping historical eras. Modern shows AlexNet,
the transformer, and selected 2018–2020 LLM scaling examples. The date range
does not claim that LLMs began in 2018. Highlights: `dartmouth`, `expert`,
`winters`; or `alexnet`, `transformer`, `llm`; or indices 0–2.

For another topic, supply `events` (one to three entries) and optional `title`:

```js
EXPLAIN.aiHistory.draw(ctx, V, {
  p, t, title:'A custom history',
  events:[{id:'event', date:['2000'], title:['A milestone'],
           detail:['Short description'], kind:'people'}],
  highlight:'event',
});
```

Each entry has `id`, `date`, `title`, `detail`; strings or arrays of up to two
lines are accepted for the last three. `kind` selects `people`, `rules`,
`pause`, `grid`, `attention` or `text`. Use at most about 17 average-width
characters per line (320 px). Empty events fall back to the era. Additional
entries beyond three are not shown; paginate in the scene. No elapsed-time
scale, exhaustive history, causal ranking, market statistics or current-model
claims are represented. The pause symbol is a funding-setback metaphor, not a
claim that AI research stopped.

Review frames: **0** early; **1** modern.

## 2. Convolution — exact toy arithmetic plus a conceptual hierarchy

```js
EXPLAIN.convolution.draw(ctx, V, {p, t, mode:'scan', step:4});
const {image, kernel, map} = EXPLAIN.convolution.compute(image5x5, kernel3x3);
EXPLAIN.convolution.draw(ctx, V, {p, t, mode:'hierarchy', highlight:'shapes'});
```

`mode`: `scan` (default) or `hierarchy`. In scan mode `image` is a finite
5×5 number array and `kernel` a finite 3×3 number array. Invalid dimensions,
non-finite entries or magnitudes over 999 make the entire corresponding matrix
fall back to the default. `compute` returns independent arrays, using
**cross-correlation**, stride one, no padding, zero bias and no activation.
CNN libraries commonly call this convolution. There is no kernel reversal.

`step` pins a settled row-major position 0–8. Omit it for an automatic scan,
1.4 seconds per position; the first quarter of each interval moves the window.
The current output number appears only once the window settles; earlier
outputs remain visible and later cells are empty. Row returns are schematic
movements, not fractional-position computations. The displayed map and patch
sum are computed from the same matrices. Numeric labels round to two decimals;
arithmetic does not. **For visible numeric grids, keep every formatted input,
kernel and output label to at most two characters**, such as the default 0/1,
−1/0/1 and 0/3 values. Larger numbers are supported by `compute` but are not a
good fit for this fixed grid; no scientific-notation formatter is provided.

Highlights: scan `input`/`filter`/`map` (0–2); hierarchy
`input`/`edges`/`shapes`/`objects` (0–3). The coral output cell always marks the
active numerical result. The hierarchy uses symbolic image, edge, corner and
house features. These are **not computed from the toy filter**. Learned
features do not universally follow this neat progression. No real trained
CNN, pooling, multi-channel sums, activation functions or classification
confidence is simulated.

Review frames: **2** patch index 4, sum 3; **3** illustrative feature hierarchy.

## 3. RNNs and transformers — dependency diagrams

```js
EXPLAIN.sequenceModels.draw(ctx, V, {p,t,mode:'training',step:2});
EXPLAIN.sequenceModels.draw(ctx, V, {p,t,mode:'generation',step:2,
                                    tokens:['The','cat','sat','.']});
```

`mode`: `training` (default) or `generation`. `tokens` accepts one to four
short supplied strings; empty input uses the default. Keep each within about
six characters/130 px. These are illustrative tokens, not an actual tokenizer.
`step` is 0 through the last position; omit to advance every 1.6 seconds.
Highlights: `rnn`/`transformer` or 0/1.

Top: token inputs feed recurrent states, which depend on previous states.
Bottom: every permitted input-to-output connection of **one causal attention
layer**, including each position's self-connection. The lower edges obey
`source <= destination`; training can compute positions in parallel with the
known sequence. Dots are representations, not emitted words. During generation,
future input slots show `?`, future states are unfilled, and no edge reaches a
future position. Both models extend the sequence token by token.

This does not show bidirectional encoder attention, full transformer blocks,
positional encoding, softmax weights, logits, recurrent gates, KV caching or
speculative decoding. Edge brightness is animated emphasis, not attention
weight or proof of causal importance. The arrows show dependencies rather
than a wall-clock speed comparison. No real network inference occurs.

Review frames: **4** training; **5** generation from three available tokens.

## 4. LLM training — common recipe and classic RLHF

```js
EXPLAIN.llmTraining.draw(ctx, V, {p,t,mode:'overview',stage:1});
EXPLAIN.llmTraining.draw(ctx, V, {p,t,mode:'rlhf',stage:3});
```

`mode`: `overview` (default) or `rlhf`. `stage` is an optional **emphasis**
index, not a reveal threshold: 0–2 in overview, 0–5 in RLHF. `p` controls
construction. Arbitrary stage values emphasize nothing. Highlights:

- Overview: `pretrain`, `finetune`, `rlhf`.
- RLHF: `preferences`, `reward`, `frozen`, `policy`, `responses`, `scores`.

The overview is decoder next-token pre-training, supervised demonstrations,
then reward-based preference training. The detailed view separates human
ranking, fitting a reward model, and freezing that scorer. In the lower loop,
the policy produces responses, the frozen model scores them, and an RL update
changes the policy with a penalty for drift from a reference policy. The
reward model does not change in that depicted lower loop. The lock means
fixed parameters, not secure or correct predictions.

This is a reusable diagram for stages of a **specific family of methods**,
not an implementation or universal requirement. Prompts, candidate generation
for the ranking dataset, losses, PPO machinery and the reference-policy branch
are omitted; the penalty is named in the note. Preference bars and A > B are
illustrative, not measured rewards. No DPO, RLAIF, every possible post-training
stage, real datasets, compute requirements or training times are claimed.

Review frames: **6** overview; **7** reward-model-to-policy loop.

## 5. RAG — supplied documents, context and sources

```js
EXPLAIN.rag.draw(ctx, V, {p,t,stage:1,highlight:'answer'});
EXPLAIN.rag.draw(ctx, V, {p,t,documents:[
  {id:'D',title:'Hours',lines:['Opens at 9.']}
],retrieved:['D'],query:['Open','when?'],answer:['Opens at 9.','[D]']});
```

`stage`: 0 retrieval (answer pending), 1 generation (default). Highlights:
`library`, `retrieve`, `query`, `context`, `generate`, `answer`, indices 0–5.
`documents` accepts up to three `{id,title,lines}` records. Use unique short
ids and short titles. `retrieved` selects ids; at most two matching records
are shown in library order. For one match, the context shows its id and first
passage line; for two, it shows ids/titles, a compact document-bundle view.
No matches shows `No matches`. Default prose citing A is used only when A is
among the selected default documents; otherwise it shows `No source shown`.
Custom documents get explicit placeholder answer text unless supplied.

`query`/`answer` accept one or two lines. Keep each line within 240 px (about
12 average-width characters); the combined `id: title` must also fit. Empty
documents use the default fictional library. Caller-supplied passages, source
ids and answer text are not fact-checked. The scene author must make them agree.

Document and query arrows feed retrieval; retrieved material and the original
query feed generation. That inference-time path does not retrain weights.
The generator is a diagram, with no live search, embeddings, ranking, LLM or
citation validator. Citations support checking but do not establish truth.

Review frames: **8** retrieval; **9** answer with `[A]`.

## 6. Context and tokens — illustrative splits and an exact toy budget

```js
EXPLAIN.contextTokens.draw(ctx, V, {p,t,mode:'tokens',highlight:2});
EXPLAIN.contextTokens.draw(ctx, V, {p,t,mode:'window',capacity:8,
                                  inputCount:6,outputCount:2});
EXPLAIN.contextTokens.budget({capacity:8,inputCount:7,outputCount:3});
// {capacity:8,input:7,output:3,total:10,overflow:2}
```

`tokens`: one to five supplied strings, concatenated exactly for the source
text. Default `['Rain','bows',' glow','.']` includes a leading space in the
third token. No real tokenizer is run or attributed. Numbers under the boxes
are ordinal positions, never vocabulary ids. Keep each token within 150 px
and the combined source string within 900 px. Highlight by zero-based token
index or `token0` etc. `t` scans the split arrows.

`mode:'window'`: capacity is an integer 1–12, default 8; `inputCount` and
`outputCount` are integers 0–1,000,000, default 6 and 2. Numeric controls round
and clamp. `budget` reports the exact total/overflow. Only capacity slots fit
on screen; excess counts remain in the labels with `Over capacity by N`.
This **does not silently truncate the requested counts**. Empty slots are
unfilled. Highlights: `input`/`output` (0/1). `t` animates flow; the scene can
drive `outputCount` to add tokens.

The window is a decoder teaching model: input and generated tokens share a
context budget. Inputs can include instructions, history, retrieved documents
and the current prompt. Eight is invented to make the drawing legible; no
current product's capacity, tokenizer, exact API accounting, retained history
or overflow policy is claimed. Source categories are not assigned invented
per-category counts. Overflow can be rejected, trimmed or handled by a wider
system; the asset makes no universal choice.

Review frames: **10** token splits; **11** six input plus two output slots.

## 7. Evaluation — tests, contamination and human review

```js
EXPLAIN.aiEvaluation.draw(ctx, V, {p,t,mode:'clean',
  results:[true,true,false,true],rubric:['Accuracy','Usefulness','Safety']});
EXPLAIN.aiEvaluation.draw(ctx, V, {p,t,mode:'contaminated'});
EXPLAIN.aiEvaluation.score([true,false,true]); // {correct:2,total:3}
```

`mode`: `clean` (default) or `contaminated`. `results` accepts one to five
booleans; malformed/empty input uses the default toy results. Each mark is an
example result: teal for correct, coral with a slash for incorrect. The score
is computed from exactly the shown results. `rubric` is one to three short
criteria (about 14 characters/280 px). Highlights: `benchmark`, `training`,
`model`, `human` (0–3).

The clean diagram separates training data from held-out tests and places human
judgments alongside the benchmark. The contamination view explicitly shows
test data flowing into training, changes `Held-out tests` to `Leaked tests`,
and replaces the numeric score with `Score at risk`. It does not fabricate a
score increase. Training, test prompts, responses and review are schematic
relationships; the scene is not an execution schedule.

No real benchmark, real model score, confidence interval, data provenance
audit, complete evaluation suite, automatic contamination detector or human
consensus is provided. Contamination can inflate apparent performance; it does
not always do so. Human review adds evidence and may itself be biased.

Review frames: **12** clean toy score 3/4; **13** leakage.

## 8. AI safety — neutral concepts and a supplied counterexample

```js
EXPLAIN.aiSafety.draw(ctx, V, {p,t,mode:'overview',highlight:'alignment'});
EXPLAIN.aiSafety.draw(ctx, V, {p,t,mode:'robustness',perturb:1,outputs:['A','B']});
```

`mode`: `overview` (default) or `robustness`. Overview highlights
`alignment`/`robustness`/`interpretability` (0–2). These are complementary
lenses, not an exhaustive safety taxonomy or a guarantee. The intended
behavior is not necessarily identical to the stated reward objective.

Detail: `perturb` 0–1 controls a single altered toy pixel. Two supplied
`outputs` labels default to A/B. At zero perturbation both rows show the first
label; at any positive perturbation the second supplied label is shown. This
is a **deliberately discrete illustrative classifier behavior**, not a fitted
decision boundary. Matching supplied labels show a stable example instead of
a flip. Row highlights are `input0`/`input1` or 0/1. Use up to six characters
for class labels (200 px). The overview's changed pixel has no output attached.

No actual classifier, perturbation norm, robustness certification, alignment
solution, causal interpretation method or prediction of future risks is
provided. The magnifier means studying internals, not that looking at a few
nodes proves an explanation. The altered pixel is coral to remain visible;
it is not a claim about imperceptible adversarial noise.

Review frames: **14** three concepts; **15** supplied changed-input failure.

## Verification and review handoff

Run `node scripts/check_ai2.cjs` from this folder. It loads the actual manifest
and executes the actual kit/piece code using a strict recording context.
Checks include defaults, both modes, intermediate builds, negative and later
times, label/alpha off, transformed views, optional-data fallbacks, balanced
canvas state, finite coordinates, nonnegative radii, known drawing methods,
source preservation, numerical examples, frame/JSON agreement and command
determinism. The report distinguishes estimated text bounds from rendering.

The contact sheet is exactly `explain: true`, `fps: 24`, `duration: 16/24`.
Its frame numbers select stills; playing it at 24 fps is **not** an explainer
or motion review. Claude can render frames 0–15 through the existing renderer.
Inspect label edges and leader routing first, then sample each piece's build
and time controls in a longer temporary scene when reviewing motion. Such a
scene is not included as a requested film.

Known limits: no real browser execution, no actual Bahnschrift measurements,
no pixel comparison, no image-based artistic review, and no watched playback.
No missing API or throwing path was found in the checked configurations.
Custom text/numeric grids that exceed the documented budgets may overlap.
Kit/helper loading order and a Canvas 2D context remain required dependencies.

Storage: no workspace copy or backup tree was created. Initial C: free bytes,
the conservative 20 MiB additional-use bound, 50 GiB reserve and protected
hashes are in `assets/ai2/preservation.json`. The external Workflow helper was
not accessed under the folder-only instruction; the free-space gate used
`System.IO.DriveInfo` directly. No files were deleted.

## Parts

All 8 pieces implement [EXPLAIN.parts](../../PARTS.md). Convolution grids own cells; RAG library cards own document rows. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('convolution', V, {p: 1, t: 2.4});
EXPLAIN.convolution.draw(ctx, V, {
  p: 0, only: ['input'],
  parts: {'input': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-ai2.js) and [nine-frame list](../../assets/ai2/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.
