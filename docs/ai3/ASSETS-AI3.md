# AI, part 3: reusable explainer assets

Six simple diagrams, one shared helper and six showcase stills. This is an asset pack, not a narrated film.

## Files and loading

- `explain/pieces/ai3/_helpers.js`: pack-local drawing helpers, loaded first.
- `explain/pieces/ai3/embeddings.js`: `EXPLAIN.aiEmbeddings`.
- `explain/pieces/ai3/gradient-descent.js`: `EXPLAIN.aiGradientDescent`.
- `explain/pieces/ai3/backprop.js`: `EXPLAIN.aiBackprop`.
- `explain/pieces/ai3/temperature.js`: `EXPLAIN.aiTemperature`.
- `explain/pieces/ai3/agents.js`: `EXPLAIN.aiAgents`.
- `explain/pieces/ai3/prompt-injection.js`: `EXPLAIN.aiPromptInjection`.
- `scenes/_assets-ai3.js` and `assets/ai3/showcase.json`: matched contact-sheet frames 0-5.
- `FACTS-AI3.md`: numbered claim rows, bibliography, calculations and explicit simplifications.

## Shared calling convention

```js
EXPLAIN.aiEmbeddings.draw(ctx, {ox:0, oy:0, s:1}, {p:1, t:2, alpha:1, labels:true, highlight:"query"});
```

| Option | Meaning |
|---|---|
| p | Build opacity from 0 to 1, default 1; zero paints nothing unless a part is independently built. |
| t | Finite seconds, default zero. State is derived from time without history; negative time is supported. |
| alpha | Overall opacity from 0 to 1; default 1. |
| labels | False hides title and explanatory notes; names, numbers, axes and depicted text remain. A list behaves as true. |
| highlight | Part ID, zero-based index or intensity map. Use the parts API for explicit independent transforms and highlights. |

Every piece is an IIFE registered in EXPLAIN and EXPLAIN.pieces through parts.attach. All paint belongs to named parts; selection changes paint commands. The default view is identity. The 1280 x 720 design has no background, uses FLAT.C and text at least 36 px, and scales through V. No unseeded randomness, external assets or live services are used.

## Pieces and named parts

### 1. aiEmbeddings

The drawing places words on a map and highlights the nearest neighbours of a query.

Named semantic parts: `map`, `animals`, `fruit`, `vehicles`, `query`, `neighbours`. Also `title` and `limits` annotations.

This drawing simplifies embeddings into two dimensions, with invented positions rather than results from a trained model. Real embeddings can have hundreds or thousands of dimensions, and projecting them onto a flat map can change apparent distances and neighbours. The colours identify groups; they are not extra dimensions or confidence scores.

### 2. aiGradientDescent

The drawing compares downhill steps at three learning rates on the same loss curve.

Named semantic parts: `steady-curve`, `steady-steps`, `small-curve`, `small-steps`, `large-curve`, `large-steps`, `local-minimum`. Also `title` and `limits` annotations.

This drawing simplifies training to one adjustable number and a fixed curve, rather than a network with many changing parameters. The right basin has a local minimum, but the left basin is lower, so settling does not establish the best possible answer. The speed of the animation is illustrative, not training time.

### 3. aiBackprop

The drawing follows a forward calculation, backward gradients and one update of two weights.

Named semantic parts: `network`, `forward`, `error`, `gradients`, `weight-update`. Also `title` and `limits` annotations.

This drawing simplifies a network to one linear path without biases, and its forward values stay fixed while one update is explained. Larger networks also include derivatives of their activation functions and add gradient contributions where paths branch. Backpropagation computes the gradients; the separate optimization step uses them to adjust the weights.

### 4. aiTemperature

The drawing compares next-word probabilities and sampled choices at three temperatures.

Named semantic parts: `prompt`, `low`, `medium`, `high`, `low-sample`, `medium-sample`, `high-sample`. Also `title` and `limits` annotations.

This drawing simplifies generation to one prompt and three candidate words, with made-up scores rather than measurements from a language model. The percentages are rounded for display, and the dots show repeatable illustrative samples. Real systems use much larger token vocabularies and may apply additional sampling filters.

### 5. aiAgents

The drawing follows a goal through model choices, approved tool calls, observations and a stopping point.

Named semantic parts: `goal`, `model`, `approval`, `tool`, `observation`, `loop`, `counter`, `answer`. Also `title` and `limits` annotations.

This drawing simplifies an agent into a two-step example, with a visible counter rather than a live model or real tool calls. A loop can stop when the task is complete, when it reaches a configured limit, or when required permission is denied. The final box represents an answer or a report that the task stopped.

### 6. aiPromptInjection

The drawing shows direct and indirect instructions trying to redirect an assistant, with several layers of defence.

Named semantic parts: `direct`, `indirect`, `stream`, `model`, `trust`, `privilege`, `approval`. Also `title` and `limits` annotations.

This drawing simplifies an attack to two short quoted examples and three defence layers, rather than a working exploit. The arrows show how untrusted text reaches the assistant, not proof that an attack succeeds. No layer is perfect, and the diagram does not claim that combining them eliminates prompt injection.

## Numeric and animation contract

- Embeddings: `nearest()` returns the two nearest invented 2-D neighbours, cat and dog.
- Gradient descent: `loss(x)`, `slope(x)`, `steps(rate,n=12)` expose the exact scalar example. A new update is displayed every 2/3 second; each panel stops after 12 updates. Large-rate steps initially overshoot and can oscillate.
- Backpropagation: `compute()` returns the forward values, two gradients and updated weights. Forward, backward and update phases start at 0, 2.5 and 5 seconds. The graph retains pre-update forward values so the displayed derivatives remain consistent.
- Temperature: `probabilities(T=1)` clamps T to [0.05,5] and computes stable softmax; `choose(probabilities,u)` maps a quantile to a candidate. Fixed seed plus floor(t/2) makes the displayed samples repeatable.
- Agents: two four-second tool cycles then a stopped state at eight seconds. The successful example assumes approval; denial and tool failure branches are not animated.
- Prompt injection: pulse motion only; there is no executed attack. Layers are conceptual defences, not success-rate measurements.

## Evidence and limits

References are established bibliographic works selected offline; no publication was fetched or newly page-verified. The fact ledger contains public explanatory claims and no build-history material. Node command, numerical, parts, bounds and site checks are separate from artistic acceptance; no browser or desktop review is claimed.

Regenerate the index with `node --expose-internals scripts/build_library.cjs`. These pieces power the AI pages of the explain encyclopedia (explain.thecodingrecruiter.com), which fits a fixed view across each film's timeline and checks labelled frames at phone width.
