# Image and video prompting assets

Ten reusable Canvas2D pieces in the existing flat explainer style. These are authored diagrams and review stills, not generated image/video examples, a prompt parser, or narrated films. All ten are implemented. Offline checks are recorded separately from Claude's pending render review.

## Load and call

The eleven entries at the end of `explain/_manifest.js` load `_helpers.js` followed by the ten pieces. Every piece is available at both `EXPLAIN.prompting<Name>` and `EXPLAIN.pieces.prompting<Name>`. Pack helpers live only at `EXPLAIN.promptingKit`.

```js
const V = {ox: 0, oy: 0, s: 1};
EXPLAIN.promptingAnatomy.draw(ctx, V, {
  p: 1, t: 2, labels: true, highlight: 'composition'
});
```

Dependencies are `FLAT`, `film.js` and `EXPLAIN.parts`; there are no cross-pack calls. The original courier is a small pack-local symbol built with the existing palette, font and path helpers. No new fonts, images, network, packages, Canvas extensions or bitmap layers are needed. The pieces paint no full-frame background; the review scenes use `FLAT.ground`.

### Common options and states

| Input | Contract |
| --- | --- |
| `V` | `{ox:0,oy:0,s:1}` maps the 1280×720 design into the scene. Missing/nonfinite values use defaults; scale is at least `.001`. Labels scale with the view. |
| `p` | Build progress, default `1`, finite and clamped to `[0,1]`. Individual components fade on, with staggered panels in several pieces. Zero paints transparent geometry; it does not prevent independently built descendants. |
| `t` | Explicit seconds, default `0`. No wall clock or history. Animation is an attention cue unless the piece documents a geometric movement. |
| `alpha` | Opacity, default `1`, clamped to `[0,1]`. Multiplies caller opacity. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A local semantic ID, array of IDs, or `{id:0..1}`. Colour emphasis, not an acceptance flag. For a unique nested ID use `parts[fullId].highlight`. Local names such as `scarf` can affect repeated couriers. |
| `parts`, `only`, `except` | The full `PARTS.md` contract: screen-pixel movement, scale, rotation, pivot, opacity, visibility, independent progress and highlight. These options are ordinary objects/arrays; arbitrary malformed structures are not supported. |

Authored labels are at least 36 design pixels (titles 48). No label is shrunk or silently ellipsized to fit. For a smaller scene insert, consider `labels:false` and place full-size labels in the surrounding scene. Debug ID labels come from the unchanged shared `parts.debug` and are smaller than teaching text.

All drawings preserve canvas state in `finally`. Numeric invalid values use documented defaults. No caller data is mutated. The deterministic diagrams are deliberately bounded; arbitrary custom text and arbitrary aspect ratios are outside these calls.

### Movable parts

All paint is owned. Captures report a parent graph with readable IDs; there are no `parts.clip` fallback implementations. Panel shells own their text; courier groups own legs, coat, arms, head and scarf; head owns cap and face. Parent transforms carry their descendants.

```js
const P = EXPLAIN.parts;
const options = {p: 1, t: 2, pose: 1};
const parts = P.capture(c =>
  EXPLAIN.promptingConsistency.draw(c, V, options)
);

// A nested feature builds independently of the whole diagram.
EXPLAIN.promptingConsistency.draw(ctx, V, {
  p: 0, labels: false,
  only: ['reference/courier/scarf'],
  parts: {'reference/courier/scarf': {p: 1, dx: 60, highlight: 1}}
});

// The original part leaves a real gap; its descendants move with it.
EXPLAIN.promptingConsistency.draw(ctx, V, {
  ...options, except: ['reference/courier']
});
EXPLAIN.promptingConsistency.draw(ctx, V, {
  ...options, only: ['reference/courier'],
  parts: {'reference/courier': {dx: 160, scale: 1.25}}
});
```

Use a same-state capture to position a pull-out. Geometric boxes are conservative envelopes; invisible components can have empty boxes. Viewport clips in framing and shot-size pieces intentionally constrain their contained artwork. Pull out the enclosing panel for an unrestricted move; use the unclipped consistency courier for freely moving character features. The supplied parts review uses only unclipped examples.

## Pieces in priority order

### 1. Anatomy — `anatomy.js`

`EXPLAIN.promptingAnatomy.draw(ctx,V,o)`

Six ingredients surround an original schematic: **subject, style, composition, lighting, lens, mood**. The example asks for a courier, flat illustration, space on the right, warm side light, a wide-angle feel and a quiet/hopeful mood. This is a flexible checklist, not required syntax or a guarantee of a result. Lens wording is not an optical simulation; the light disc is a cue, not physically based illumination.

States: `p` builds panels; `t` pulses their small attention dots; `highlight` addresses the six ingredients or preview. Parts: `subject`, `style`, `composition`, `lighting`, `lens`, `mood` each own `heading`, `line-1`, `attention`; `preview` owns `ground`, `light`, `courier`, `space`, `caption`. Also `title`, `subtitle`, `note`. Courier descendants follow the common hierarchy above. Review frames **0–1**.

### 2. Negative prompts — `negative.js`

`EXPLAIN.promptingNegative.draw(ctx,V,{avoid:1,...o})`

The desired target is one courier in an empty plaza. Optional exclusions describe crowds in the background. `avoid:0..1` fades the two background figures in the hand-authored target illustration; it never predicts how strongly a model will follow the words. Tool support is qualified on screen.

States: `p`, `t` moving instruction marker, `avoid`, highlights. Parts: `request`, `avoid-list` with headings/lines; `instruction`, `attention`; `target` with `plaza`, `background-left`, `background-right`, `courier`, `caption`; common title/subtitle/note. Review **2–3**.

### 3. Aspect ratios and framing — `framing.js`

`EXPLAIN.promptingFraming.draw(ctx,V,{focusX:.35,...o})`

Exact frame interiors are **512×288**, **288×288**, **162×288** design pixels: **16:9, 1:1, 9:16**. Equal height makes the width-to-height relation visible. `focusX:0..1` places each subject at the same fraction across its own frame. It can deliberately push the subject into a crop near an edge.

States: `p`, `focusX`, `t` attention underline, highlights. Roots: `landscape`, `square`, `portrait`; each owns `frame`, `composition` (`subject`, `ground`), `ratio`, `label`, `attention`. Ratios are also exported as `ratios`. This is independent reframing, not three crops of one photographic exposure; it does not teach pixel count or output resolution. Review **4**.

### 4. Iteration — `iteration.js`

`EXPLAIN.promptingIteration.draw(ctx,V,{stage:'assess',...o})`

Stages `generate`, `assess`, `refine` show a candidate, inspection of its narrow right-side space, and the proposal to move the subject left. Omitting `stage` advances the active panel every two seconds from `t`. Arrows show workflow order and return to another generation.

Parts: stage cards with `heading`, `candidate`, `instruction`; `assess/space-check`; edges `generate-to-assess`, `assess-to-refine`, `refine-to-generate`; title/subtitle/note. Candidate artwork is authored, not a quality benchmark. The loop is a recommended workflow, not evidence that every iteration improves an image. Review **5–6**.

### 5. Character consistency — `consistency.js`

`EXPLAIN.promptingConsistency.draw(ctx,V,{pose:1,...o})`

Separates a seed's role in randomness from a reference image's visual identity cues. The original courier keeps cap, coat and scarf as its arm pose changes. `pose:0..1` pins the arm; omitted means `.5 + .5*sin(t)`. Seed pattern uses fixed `FLAT.rng(17)` as a toy illustration; no seed is submitted to a generative tool.

Parts: `seed` with heading, three lines and `pattern`; `reference` and `variation` with heading, `courier` and `cues`; `qualification`, title/subtitle/note. Seed support, reference support and repeatability are tool-specific; no identity lock or reproduction guarantee is made. Review **7–8**.

### 6. Camera language — `camera.js`

`EXPLAIN.promptingCamera.draw(ctx,V,{mode:'rotate',phase:.8,...o})`

`mode:'rotate'` shows pan in top view and tilt in side view, both at fixed camera centres. `mode:'travel'` shows a dolly forward and a crane up, both in side view. `phase:0..1` pins the move; omitted loops `mod(t/4,1)` for inspection. The loop resets abruptly: author a finite `phase` for a real scene.

Pan and tilt angles run from −0.55 to +0.55 radians. Dolly centre moves 140 design pixels horizontally. Crane centre moves 150 pixels upward. These values are diagram layout, not filmmaking prescriptions. Roots `pan`/`tilt` or `dolly`/`crane`; each owns `heading`, `view`, `path`, `subject`, `subject-label`, `aim`, `camera` (`body`, `lens`), `centre`, `caption`. This teaches rotation versus translation; it does not simulate a photographed view, parallax, perspective, a camera rig, or zoom. Review **9–10** covers all four moves.

### 7. Shot sizes — `shots.js`

`EXPLAIN.promptingShots.draw(ctx,V,o)`

Equal 320×320 viewports compare wide (whole body and setting), medium (about waist up), and close-up (face detail). Each uses the same courier geometry, scaled and clipped. `t` pulses corner marks, without changing the framing. Roots `wide`, `medium`, `close-up` each own `frame`, `view` (`setting`, `subject`), `heading`, `caption`, `attention`.

Shot names have approximate boundaries. These are conceptual framings, not a focal-length chart or proof that moving a real camera and changing a lens are equivalent. Review **11**.

### 8. Motion and timing — `timing.js`

`EXPLAIN.promptingTiming.draw(ctx,V,{playhead:3,...o})`

`playhead` is **seconds**, clamped to `[0,6]`. Omitted means clamped `t`, not a looping clock. The camera is fixed: hold at 0–1 s, move right at constant speed during 1–5 s, hold at 5–6 s. The courier goes from x=160 to x=1120; x=640 at 3 s. This is a schematic translation; no gait or foot-contact animation is claimed.

`EXPLAIN.promptingTiming.sample(seconds)` returns `{time,progress,x,phase}` for the exact beat sheet. Roots: `stage` (path, subject, camera-note), `hold-start`, `move`, `hold-end` (label children), `tick-0`, `tick-1`, `tick-5`, `tick-6`, `playhead`, title/subtitle/note. Bar widths encode actual example durations (1:4:1). It describes desired timing, not a universal video-tool timecode grammar or guaranteed temporal compliance. Review **12–13**.

### 9. Failure modes and repairs — `failures.js`

`EXPLAIN.promptingFailures.draw(ctx,V,{mode:'hands',repair:1,...o})`

`mode:'hands'` compares an invented extra digit with a rechecked five-digit hand symbol. `mode:'text'` compares deliberately faulty `CAFE?` with editable `CAFE`. `repair:0..1` controls extra-digit fading or lettering crossfade; omitted means clamped `t/3`.

Roots `inspect`, `repair` with headings and either `hand` or `sign`/lettering; `inspect-to-repair`; `workflow` with `action` and `check`; title/subtitle/note. Hands own `palm`, `finger-1`…`finger-4`, `thumb`, `extra-digit`. Text owns `inspect/lettering`, `repair/lettering-before`, `repair/editable-lettering`. `labels:false` keeps the depicted lettering; titles, notes and explanatory annotations hide.

This is a simple solid version of the topic: no actual failed model samples, failure rates, anatomy evaluation, local edit engine or automatic fixes. The fade is a teaching transition, not inpainting. A reference/local edit is a possible workflow step where supported, followed by inspection. Review **14–15**.

### 10. Likeness, copyright, disclosure — `responsibility.js`

`EXPLAIN.promptingResponsibility.draw(ctx,V,{focus:'disclosure',...o})`

Three review prompts: seek consent for a real person's likeness and avoid implied endorsement; check rights to inputs and reuse and keep source records; label AI media when needed for context and avoid misleading viewers. `focus` selects `likeness`, `copyright` or `disclosure`; omitted cycles every two seconds. `t` pulses its dot.

Each root owns `heading`, `icon`, numbered `advice-*` lines and `attention`; disclosure icon owns its `AI` label. These are editorial recommendations, not statements of law, an exhaustive legal checklist, permission clearance or a legal conclusion. The asset deliberately gives no jurisdiction-specific copyright or disclosure rule. Review **16–17**.

## Review files

- `scenes/_assets-prompting.js` and `assets/prompting/showcase.json`: **18 independent stills**, one or two per asset, `explain:true`, `fps:24`, `duration:18/24`.
- `scenes/_parts-prompting.js` and `assets/prompting/parts.json`: **9 stills**, three each for anatomy (`subject`), consistency (`reference/courier`) and camera (`dolly/camera`): outlined, exploded, pulled out. `duration:9/24`.
- These durations index stills; they are not a teaching video. No narration, audio cues or video exports were made.
- The check receipt's `inventory` records every captured ID, parent, kind, box, path and anchor for each showcase state.

For Claude: inspect exact default typography, all 18 full frames, and all 9 parts frames; in particular the courier close-up crop, hand diagram, camera directions, pulled-out labels and deliberate viewport clipping. During later timeline use inspect intermediate `repair` crossfades and finite camera moves. Node does not establish rendered font widths, pixel equality, smooth playback or artistic acceptance.

## Validation and preservation

`node scripts/prompting_check.cjs <fresh-tag>` checks runtime APIs, nonfinite drawing values, state balance, deterministic calls, ownership, hierarchy, text bounds/overlap under approximate metrics, independent builds, only/except, hide/alpha/highlight, nested movement, exact aspect ratios and timing, camera movement, and unchanged protected files. The initial failed receipt is preserved; it identified long labels, a test's incorrect stroke-bound assumption and the host's appended session log. Those are recorded distinctly from subsequent passing checks.

Required audit commands use tags beginning `prompting-` and refuse receipt overwrites:

```text
node --expose-internals scripts/merge_audit.cjs prompting-final2
node scripts/merge_trace.cjs prompting-final2
```

The manifest only appends the eleven prompting entries. `scripts/merge_trace.cjs` was extended because it previously threw for a wholly new pack with no retained baseline. New frames are now reported as **added**, never as baseline-equal. Missing frames/packs from the retained baseline still fail. Its existing command comparisons and reordered loading checks remain active.

The final focused receipt is `assets/prompting/check-final.json`: **82/82 checks pass**, including measured paint displacement of a nested child under a scaled parent and an independently built nested label. The earlier `check-deep-parts.json` preserved the face-highlight failure; the helper now applies its highlight, along with the other small marks that had the same omission. `check-initial.json` and `check-layout-fixed.json` are retained too.

The final namespace audit (`review/merge-audit-prompting-final2.json`) found no overwrites or load errors. The trace receipt (`review/merge-trace-prompting-final2.json`) compares **769 existing frames**: 753 equal, 16 already recorded close-out changes, **zero unexpected differences**, zero errors. It separately exercises **18 added frames** and two reordered runs of all **787 frames**, with zero order errors. The old kit, every existing piece and every existing scene retain their baseline hashes.

`assets/prompting/baseline.json` records all 1,719 pre-existing files and preserves the exact original manifest and trace-script text. No full-workspace copy was made. The host appends its `codex-log-*.jsonl`; checks verify the original log prefix unchanged and report growth separately. This is not an assistant edit to project content. New outputs were bounded to 64 MiB against the 50 GiB reserve; no deletions or cleanup occurred. No external Workflow path was accessed under the folder-only instruction.

No shared drawing-kit change is requested. The fixed library index and global parts survey remain their historical baseline; this guide and the new check inventory document the additions without rewriting unrelated records.
