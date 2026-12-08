# Reusable AI explainer assets

Built inside `ai-lab` from `brief.md`, 26 November 2026. Eight plug-ins cover the
whole requested list. No narrated film or video was made. All drawings use the
existing `FLAT` palette, paths, easing, glows, labels, callouts, and arrows.

## Files and review entry point

- `explain/pieces/ai/_helpers.js`: shared drawing and bounded numeric helpers.
- `explain/pieces/ai/network.js`: `EXPLAIN.aiNetwork`.
- `explain/pieces/ai/training.js`: `EXPLAIN.aiTraining`.
- `explain/pieces/ai/fitting.js`: `EXPLAIN.aiFitting`.
- `explain/pieces/ai/tokens.js`: `EXPLAIN.aiTokens`.
- `explain/pieces/ai/attention.js`: `EXPLAIN.aiAttention`.
- `explain/pieces/ai/prediction.js`: `EXPLAIN.aiPrediction`.
- `explain/pieces/ai/diffusion.js`: `EXPLAIN.aiDiffusion`.
- `explain/pieces/ai/reinforcement.js`: `EXPLAIN.aiReinforcement`.
- `explain/_manifest.js`: the helper and eight pieces appended after the old entries.
- `scenes/_assets-ai.js`: sixteen review stills, one or two views per topic.
- `assets/ai/showcase.json`: exact frame numbers 0–15 and review descriptions.
- `FACTS-AI.md`: claims, calculated values, textbook basis, and simplifications.
- `scripts/check_ai_assets.js`: dependency-free offline checks using Node.
- `assets/ai/check-*.json`, `assets/ai/check-*.stderr.txt`: retained check receipts.

The review scene uses `explain: true`, `fps: 24`, `duration: 16 / 24`. It is a
contact-sheet source: each consecutive frame is a different review still, not a
playable teaching sequence. Each entry pins its own animation clock and has
`p: 1, labels: true`. The existing rendering tools can later render this scene;
no browser or rendering tool was launched here.

## Common call and timing contract

```js
EXPLAIN.aiNetwork.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: FLAT.seg(t, 0, 1.2),
  t: Math.max(0, t - 1.2),
  signal: FLAT.seg(t, 1.2, 4.2),
  labels: true,
  highlight: [2, 0]
});
```

Every API is also registered under `EXPLAIN.pieces` with the same name. Load the
manifest before a scene. A piece paints on the caller's ground and restores the
Canvas state. Native coordinates are **1280 × 720 local pixels**, origin at the
top left. `V` applies translation and positive uniform scale to the whole plate,
including text. Omitting `V` uses `{ox:0, oy:0, s:1}`. To center it with the kit,
use `FLAT.view(640, 360, 1)`; to compose a smaller plate, adjust `V` deliberately.
Native labels are at least 36 px; shrinking the whole plate also shrinks labels.

| State | Behavior |
|---|---|
| `p` | Build progress 0–1, default 1; zero draws nothing. Parts stagger with eased entrances and subtle overshoot. |
| `t` | Finite seconds, default 0. Drives only deterministic teaching animation or secondary light. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Selects the part described below; optional. Never changes the underlying calculation. |

Scalar options are bounded or defaulted. Data are copied during model creation;
drawing does not update models. Time may be sought backward or drawn out of order.
No `Math.random`, timers, fetches, images, fonts, audio, installed packages, or
global Canvas additions are needed. Models made by `make()` should be treated as
immutable. A caller-supplied malformed `model` object is outside the contract.

Text is deliberately large rather than auto-shrunk. Custom sentences, labels,
contexts, and point callouts must fit the plate: use short strings, fewer items,
or authored coordinates. No automatic wrapping or collision solver is claimed.

## 1. Neural network — implemented; visual review pending

```js
const model = EXPLAIN.aiNetwork.make({
  layers: [3, 4, 2], inputs: [0.7, 0.2, 0.9], seed: 12
});
EXPLAIN.aiNetwork.draw(ctx, V, { model, p: 1, t: 2, signal: 0.65 });
const activations = EXPLAIN.aiNetwork.forward(model);
```

`make()` accepts 2–5 `layers`, each with 1–5 units, plus `inputs`, `seed`,
`weights[layer][destination][source]`, and `biases[layer][destination]`.
Missing weight and bias entries get deterministic seeded values. Supplied weights
and biases are clipped to [-8,8]. Use compact input values for readable node text.
`forward()` includes every weight and bias and uses sigmoid in every non-input
layer. `draw()` returns the same full activation arrays even while revealing only
part of the forward pass.

`signal` ranges 0–1, default `clamp(t/3)`: links carry sparks to successive layers,
and nodes brighten on arrival. `highlight` is a layer index or `[layer,unit]`.
Nonzero links have width `1 + 6*abs(w)/maxAbsWeight`; negative links are dashed,
zero weights have no visible connection. The width scale is local to this model.

Can show signed weighted connectivity, intermediate activations, arbitrary small
topologies, and a staged computation. Cannot show a biological neuron, gradient
backpropagation, a full large model, or hardware timing. Output activations are
independent sigmoid values, **not a normalized class distribution**. Biases affect
numbers but have no separate nodes. Review frames **0–1**.

## 2. Training — implemented; visual review pending

```js
EXPLAIN.aiTraining.draw(ctx, V, { mode: 'loop', iteration: 0, stage: 3 });
EXPLAIN.aiTraining.draw(ctx, V, {
  mode: 'descent', learningRate: 0.18, step: 5.5, highlight: true
});
```

`mode: 'loop'` is the default. It calculates the scalar model `y=w*x`, loss
`(y-target)^2/2`, and update `w -= learningRate*(y-target)*x`. Options: `input=1`
bounded [-2,2], `target=1` bounded [-4,4], `weight=0.2` bounded [-4,4],
`learningRate=0.18` bounded [0,0.45], `iteration` 0–30, `stage` 0–3.
Default time spends 1.5 seconds on each stage and six seconds per iteration.
`highlight` overrides which stage is emphasized. `example(options)` and `draw()`
return the prediction, loss, gradient-based next weight, and input parameters.

`mode: 'descent'` uses the exact convex loss `(u*u + 2*v*v)/2`. Contours are
ellipses of equal loss. `start=[-3,1.6]` is bounded to [-3,3] × [-2,2]; `step`
is 0–12, default `clamp(t/0.8,0,12)`. The ball eases between discrete updates;
its small rotating spoke is decorative. `highlight` emphasizes the ball.
`trace({learningRate,start,steps:12})` returns discrete steps (1–60 requested
updates); `loss([u,v])` evaluates the quadratic. Drawing always uses 12 updates
and returns `{points,position,loss,step}`.

Can show the supervised loop and learning-rate effects on an exactly computable
landscape. Cannot represent a real deep-network surface, momentum, stochastic
minibatches, or a guarantee of global convergence. Safe bounded learning rates
were chosen for this quadratic; this asset does not illustrate divergent steps.
Review frames **2–3**.

## 3. Underfitting and overfitting — implemented; visual review pending

```js
EXPLAIN.aiFitting.draw(ctx, V, { mode: 'fits', highlight: 2 });
EXPLAIN.aiFitting.draw(ctx, V, { mode: 'loss', epoch: 40 });
```

`mode: 'fits'` defaults to synthetic noisy sine data. Optional `dataset` contains
`train` and `validation`, each an array of `[x,y]`. Use x in [0,1], modest finite
y, 2–12 training samples with well-separated distinct x, and at most 40 validation
points. Duplicate x values are removed; fewer than two training points falls back
to the default training set. Empty validation is allowed and displays `n/a`.

`fit(dataset)` returns `train`, `validation`, three `predictors`, and three
`scores: {training,validation}`. Models are a constant mean, a least-squares
intercept plus sine basis, and a polynomial interpolating the training points.
The generic labels “Too simple / About right / Too wiggly” describe the **default
fixture**; a caller changing data must assess whether those labels remain true.
`highlight` 0–2 changes the selected curve to coral. The plot clips y to the
visible range [-0.1,1.1], while MSE uses un-clipped predictions. The dataset and
metrics do not change with time; the build and scene ambience supply motion.

`mode: 'loss'` accepts `series: {training:[...], validation:[...]}` with uniformly
spaced samples. Arrays are truncated to the shorter length, maximum 1,000.
Provide at least two finite nonnegative values in each. `epoch` reveals the
curves, defaults to `t*8`; fractional values interpolate between samples.
`highlight: 'training'|'validation'` thickens the selected curve. Returns the
series, minimum-validation index, and current epoch. The minimum mark is drawn
once reached. Default loss curves are **a separate illustrative example**, not
optimization traces from the three fits. Axes auto-scale in loss units.

Can compare capacity and held-out error, and chart supplied loss histories.
Cannot diagnose every real model or establish generalization from one example.
Review frames **4–5**.

## 4. Tokens and embeddings — implemented illustration; visual review pending

```js
EXPLAIN.aiTokens.draw(ctx, V, { tokens: ['The',' play','ful',' cat',' naps','.'] });
EXPLAIN.aiTokens.draw(ctx, V, { mode: 'embedding', highlight: 0 });
```

`mode: 'tokens'` accepts 1–8 strings. The sentence is exactly their concatenation;
spaces are shown as `·` inside the boxes. The default split deliberately includes
a word part and punctuation. Widths are measured with the kit font; keep total
box width plus 14 px gaps below about 1,100 px. Returns `{tokens,sentence,width}`.
It does **not** run a tokenizer or invent vocabulary IDs.

`mode: 'embedding'` accepts up to 12 `points: [{text,x,y,lx?,ly?}]`. Coordinates
x/y are normalized to [0,1] within the plot; y increases upward. Optional `lx,ly`
are local-pixel callout baseline positions. Omitted label positions are offset
from the point and need author review. The selected point has an arrow from the
plot origin. Default semantic clusters are hand-placed, not actual embedding
vectors or the result of PCA/t-SNE/UMAP. The “2D projection” is illustrative.
Returns the valid supplied/default points. For either mode, `highlight` is an
item index; without it, `floor(t)` cycles through the items.

Can show a supplied split, token identity, and a low-dimensional embedding
metaphor. Cannot predict a specific tokenizer's behavior or preserve all geometry
of an actual high-dimensional representation. Review frames **6–7**.

## 5. Attention and transformer block — implemented illustration; visual review pending

```js
EXPLAIN.aiAttention.draw(ctx, V, { mode: 'links', query: 4, highlight: 1 });
EXPLAIN.aiAttention.draw(ctx, V, { mode: 'block', highlight: 'residual' });
```

`mode: 'links'` accepts up to eight short `words` (supplied token labels), `query`
index, `weights`, and `causal=true`. Default word-sized tokens are “The animal
slept because it was very tired”. The query “it” has illustrative weights
[0.1,0.5,0.1,0.1,0.2,0,0,0]. Nonnegative scores are masked and normalized; if all
allowed scores vanish, allowed keys get equal weights. `normalize(weights,query,
causal)` exposes this operation. Arrows point **query → key** and show a lookup
relationship, not the direction of value-vector flow. Self-weight is shown as a
percentage under the query; it has no drawn self-loop. The strongest destination
and query have callouts. Percentages are rounded; exact weights are returned.
`highlight` is a key index. `draw()` returns words, query, weights, and causal mode.

`mode: 'block'` shows attention, addition, feed-forward, addition, and two residual
bypasses. `highlight` accepts `attention`, `feedForward`, or `residual`. Pulses
are teaching emphasis, not latency or actual tensor arithmetic. Input/output are
token-vector sequences. Position information, normalization, head details, Q/K/V
projections, masking internals, dropout, and final output heads are omitted.

Can show weighted token relationships and the additive residual structure of a
simplified decoder block. Cannot show actual model attention from this sentence,
prove pronoun resolution, or treat attention weights as a causal explanation.
Review frames **8–9**.

## 6. Next-token prediction — implemented; visual review pending

```js
EXPLAIN.aiPrediction.draw(ctx, V, {
  tokens: ['cat','dog','bird','child','robot'],
  logits: [2,1.2,0.4,-0.2,-0.8], context: 'The quiet',
  temperature: 1.5, sample: 0.73
});
```

Supply 2–6 short `tokens` and their `logits`; missing logit entries default to
zero, finite logits are bounded to [-1000,1000]. `temperature=1` is bounded to
[0.05,5]. `probabilities(logits,T)` computes stable `softmax(logits/T)`.
`choose(probs,u)` implements inverse-CDF categorical sampling, u in [0,1).
`sample` pins that quantile; otherwise a uniform quantile is seeded by `seed=19`
and `floor(t/2)`. The amber marker always identifies the sample; `highlight`
independently changes a candidate bar to coral. Returned data include exact
probabilities, quantile, selected index, and effective temperature.

The five-token vocabulary is the **entire toy sample space**, not an unnormalized
top-k excerpt. Display percentages are rounded to one decimal. Bars have a common
0–100% scale. The two review frames keep logits and quantile fixed while changing
temperature from 0.5 to 1.5. Can show probability, sampling, and entropy changes;
cannot promise correctness, creativity, or language quality. Review **10–11**.

## 7. Diffusion — implemented simpler schematic; visual review pending

```js
EXPLAIN.aiDiffusion.draw(ctx, V, {
  shape: 'landscape', steps: 20, step: 16, seed: 43, highlight: 'current'
});
```

`shape` chooses `landscape` (sun, hills, and block) or `orbit` (planet, ring, moon).
Both are code-drawn from palette colors. `resolution=24` is bounded 8–40 per side.
`steps=20` is bounded 1–100; `step` defaults to `t*3` and is clamped to 0–steps.
`highlight` accepts `noise`, `current`, or `image`. `frame(options)` returns a
deterministic pixel grid and schedule information. `draw()` returns the middle
plate's grid. The plates show initial noise, current level, and clean endpoint.

The schedule uses `alpha=(step/steps)^2` and mixes a **known target** with fixed
Gaussian noise as `sqrt(alpha)*clean + sqrt(1-alpha)*noise` in centered RGB.
Only display RGB is clipped to [0,255]. This illustrates different noise levels
in reverse order. It is **not** a learned denoiser or a sampled reverse Markov
chain. Both qualifications are visible on the plate. This deliberately simpler
version can teach iterative refinement without pretending to implement a model.
It cannot teach a particular solver, text conditioning, latent decoding, or
generation quality. Review frames **12–13**.

## 8. Reinforcement learning — implemented; visual review pending

```js
const model = EXPLAIN.aiReinforcement.make({ seed: 17, episodes: 180 });
EXPLAIN.aiReinforcement.draw(ctx, V, { mode: 'loop', t: 2 });
EXPLAIN.aiReinforcement.draw(ctx, V, {
  mode: 'grid', model, episode: 180, compareEpisode: 0, progress: 1
});
```

`mode: 'loop'` draws action from agent to environment and next state/reward back.
`highlight` accepts `agent` or `environment`. Time animates the three channels.
The objective is expected cumulative reward, not simply immediate reward.

`make()` computes a small learner once. Options: `cols=5` (3–7), `rows=4` (3–6),
`walls=[[2,1],[2,2]]`, `start=[0,rows-1]`, `goal=[cols-1,0]`, `seed=17`,
`episodes=180` (1–300), `maxSteps=60` (8–120), `alpha=0.4` (0.001–1),
`gamma=0.95` (0–1), `epsilon=0.25` (0–1). Cells are integer [column,row]. Cells
are bounded; walls at start/goal are removed. Coincident start/goal moves the
goal one column over. User walls can still make a goal unreachable, which is
reported as a step limit, not disguised as success.

The implementation uses four cardinal actions, zero-initialized Q values,
epsilon-greedy training, and standard one-step Q-learning. Reward is +10 on
entering the terminal goal and -1 otherwise, including blocked moves. Greedy
evaluation has seeded tie-breaking and no epsilon exploration. `make()` returns
Q values, training returns, and evaluation `rollouts` before training and after
every episode. The default seed gives **12 moves / return -1 before training**,
and **7 moves / return +4 at episode 180**. These are computed, not authored paths.

`mode: 'grid'` takes that model; `episode` defaults to `floor(t*30)` bounded to
available episodes. `progress` defaults 1 and reveals a fraction of the chosen
path. Optional `compareEpisode` adds the full earlier path in faint dashed blue
and before/after metrics. Display metrics describe the **whole rollout**, even
if `progress` reveals only part. `highlight` accepts `path` or `goal`. Returns
episode, rollout, shown move count, and optional comparison. At the goal, the
agent is an amber ring so the G label remains visible.

Can show actual learning in a deterministic tiny MDP and compare evaluation
paths. Cannot guarantee monotonic improvement, success on arbitrary grids, or
general agent ability. Review frames **14–15**.

## Verification and remaining review

Run `node scripts/check_ai_assets.js` from this folder. It loads the actual
manifest and all scripts in a VM, and uses a strict Canvas command recorder that
rejects unknown API calls, non-finite arguments, invalid radii, and unbalanced
save/restore. It checks build endpoints, labels off, multiple times, scaled views,
custom data, deterministic draw order, the calculations above, every showcase
frame, and hashes of the eight protected existing files.

Latest completed run: `assets/ai/check-04.json`, **4,848 assertions, 314 draws,
PASS**. Estimated text metrics flag neither frame-bound overflow nor text/text
overlap on the sixteen default review frames. These are **not raster renders**
and do not prove font layout, line/label separation, glow quality, or watched
animation. Claude's rendered stills and visual fixes remain pending. No known
exception remains for the documented calls. Arbitrary malformed model objects
and very long custom labels are outside the tested contract.

The first run failed on an extra character in the test's manually transcribed
narrator hash; the narrator file itself was unchanged. The failed receipt and
stderr are retained as `check-01.*`. `check-02.*` passed before small spacing,
query-arrow wording, and goal-marker refinements. `check-03.*` includes those
refinements and estimated text/text overlap checks. `check-04.*` passes after
changing MSE display to four decimals, keeping the nonzero validation error
visible. Its JSON is UTF-8; earlier PowerShell-redirected receipts retain their
original encoding. No failure was overwritten.

No changes were needed to `flat.js`, `film.js`, or the six original pieces; their
hashes match the pre-edit readings. No kit request is outstanding. The only old
file edited was the manifest. There were no copies, deletions, installs, network
calls, browser sessions, videos, or narrator/audio changes.

Storage preflight: free C: bytes 309,804,937,216; estimated peak additional use
10,485,760 bytes (10 MiB) for sources, records, and small check logs; reserve
53,687,091,200 bytes. Projected free 309,794,451,456 bytes. The current folder-only
instruction precluded the external Workflow helper; the same reserve arithmetic
was checked locally before writing. No workspace copy or large staging was used.
Final inventory measured approximately 130 KB for the new sources, documentation,
showcase, verifier, and retained receipts. C: free space at closeout was
309,667,852,288 bytes, above the same reserve. Free-space changes include other
processes; the helper arithmetic is not an OS-wide quota.

## Parts

All 8 pieces implement [EXPLAIN.parts](../../PARTS.md). Layers own their units; fitting samples use their x coordinates as identity. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('aiNetwork', V, {p: 1, t: 2.4});
EXPLAIN.aiNetwork.draw(ctx, V, {
  p: 0, only: ['hidden-1'],
  parts: {'hidden-1': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-ai.js) and [nine-frame list](../../assets/ai/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.


## Job 87 additions: preference training and detection

These additions preserve every earlier showcase entry. New ordinary review
frames are **16-22** in `_assets-ai`; the scene remains a sheet of pinned stills.
Call the pieces with advancing `t` for motion. No browser render is claimed.

### `EXPLAIN.aiPreference`

Source: `explain/pieces/ai/preference.js`.
`draw(ctx, V, {p=1, t=0, labels=true, duration=12, phase})` returns `state(options)`.
`phase` in [0,1] pins the teaching sequence; absent/nonfinite phase repeats
`t / duration`. Duration is bounded to 4-60 display seconds. Sequence: ask,
replies, six faceless raters, reward for A, then a next-reply probability shift.
All votes and probabilities are authored toy values, never measurements.
`state` returns phase, stage, rated, votes, reward, before and after.

Top-level parts: `Title`, `User message`, `A agrees`, `B is honest`, `Raters`,
`Reward`, `Training update`, `Before`, `After update`, `Note`. Raters owns
`Rater A` through `Rater F`. Shared `parts`, `only`, `except` support independent
build, transforms and highlighting. Use the same state when capturing parts.
Review **16** ask, **17** completed vote, **18** reward, **19** completed shift.

### `EXPLAIN.aiDetector`

Source: `explain/pieces/ai/detector.js`.
`draw(ctx, V, {p=1, t=0, labels=true, duration=10, threshold})` returns
`state(options)`. Threshold in [0,1] pins the cutoff; otherwise it sweeps
smoothly between .2 and .8. Duration is bounded to 4-60 display seconds.
`state` returns threshold, falsePositive and falseNegative as fractions.
The counters integrate the same piecewise-linear curves that are painted.
They are conditional toy error percentages, not overall accuracy or the
probability that a flagged document is AI-written.

Top-level parts: `Title`, `Human-written texts`, `AI-written texts`,
`Human text flagged as AI`, `AI text missed`, `Predictability axis`, `Threshold`,
`Decision rule`. Shared `parts`, `only`, `except` are supported.
Review **20** middle threshold, **21** high threshold, **22** low threshold.

Both pieces use a 1280x720 local plate, caller-supplied CPU Canvas, FLAT palette,
36 px content type (about 13.4 px at 475 px wide), and 46 px headings.
`p` is bounded 0-1; nonfinite scalar options use defaults. `labels:false` hides
headings and footnotes while keeping depicted text, names, axis and toy values.
Labels lists behave as true, matching this pack. There is no custom prose input,
model fitting, random sampling, retained state or network dependency.
The focused checker is `node tools/check_job87_node.mjs`; see `JOB87-REPORT.md`
for exact results, review frames and verification limits.


Job 87 parts review frames **23-24** live in `_assets-ai`: Reward and Threshold
are highlighted in their complete diagrams. Their appended `parts.json` records
explicitly set `scene: "_assets-ai"`. Original parts records 0-8 still refer to
`_parts-ai`; those existing scenes and frames were not edited. Select the
record's scene when opening a new parts-review frame. This preserves the strict
scene write boundary without presenting nonexistent `_parts-ai` frames.
