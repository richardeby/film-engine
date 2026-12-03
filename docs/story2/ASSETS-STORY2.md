# Story craft, part 2: reusable assets

Built 26 November 2026 from `brief.md`. Eight implemented pieces; no narrated video,
audio, browser session, download or install. All work is inside `story2-lab`.
The existing kit, renderer and six pieces are unchanged; `_manifest.js` only appends
this pack's helper and eight pieces after the existing entries.

Each asset is **implemented and checked with a strict Canvas test double; visual
review is pending**. No frames were rendered or watched. Claims, example provenance
and deliberate simplifications are recorded in `FACTS-STORY2.md`.

## Shared call and states

```js
// Loaded through explain/_manifest.js, before the scene.
const V = { ox: 0, oy: 0, s: 1 };  // 1280 x 720 design units
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.genreMap.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.4),
  t,
  labels: true,
  highlight: { mystery: 0.8 }
});
```

Every piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
Each has a `draw(ctx, V, options)` entry point. `V` can be omitted/undefined for
identity. `FLAT.view(640, 360, 1)` also gives the identity view. Pieces do not paint
the ground, modify their data, advance a clock, or keep frame-dependent state.

| Option | Default and behavior |
|---|---|
| `p` | `1`; clamps to 0–1. Zero draws nothing. Staggered builds use the kit's easing, gentle overshoot and rising labels. |
| `t` | `0`; seconds for secondary motion, glints and rings. It does not advance `p`. Negative finite times are supported. |
| `alpha` | `1`; 0–1, multiplies the caller's alpha. Zero draws nothing. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | No highlight. A string id, an array of ids, or `{id: 0..1}`. Amounts drive glow where present; border/text emphasis is selected when positive, rather than a guaranteed continuous colour blend. |
| `title`, `note` | Optional replacements for the heading and bottom note. If replacing factual content, update its factual record too. |
| `V` | `{ox, oy, s}` maps the whole design to a caller's view. Keep `s >= 1` when 36 px labels are required on a 1280×720 output. Nonpositive scale is defensively limited to 0.001. |

Labels use `FLAT.callout` and `FLAT.font`, at 36–48 design px. The screenplay
excerpt uses magnified 36 px Courier New/monospace; its annotations use the kit.
All colours come from `FLAT.C`. Amber glints indicate attention and reading flow,
not a measured physical signal. Coral is the highlight. The helpers live only in
`explain/pieces/story2/_helpers.js`.

Data arrays are capped to fit the stated layout. Empty arrays are valid. Missing
or malformed numeric controls fall back to defaults; null/non-object array entries
are ignored. Callers still must supply sensible ids, strings and relationships.
Ordinary text is wrapped then ellipsized to its box; the prose example line is
clipped if longer than 1000 design px, and screenplay strings are shortened to their
slot. **These are not arbitrary-length typesetting engines.** Keep replacement copy
concise and review the result. Do not rely on an overflowed example to teach punctuation.

## 1. Genre map

File: `explain/pieces/story2/genre-map.js`.

```js
EXPLAIN.genreMap.draw(ctx, V, {
  p: 1, t, highlight: ['mystery', 'scienceFiction'],
  links: [['mystery', 'scienceFiction']]
});
```

- `items`: at most six `{id, label, promise, icon}` objects; defaults are exported
  as `EXPLAIN.genreMap.defaults`. Icons: `lens`, `pulse`, `heart`, `star`, `planet`,
  `eye`; other names use a document symbol.
- `links`: at most six pairs of item ids, drawn as dashed hybrid connections through
  the central gap. Missing ids and self-links are skipped. There are no default hybrid links.
- Default ids: `mystery`, `thriller`, `romance`, `fantasy`, `scienceFiction`, `horror`.
- State: build six cards, highlight any subset, show hybrid links; `t` animates
  the shared hub, selected glints and tiny icon detail.
- Shows common promises and combinations. Does not rank genres, define a metric
  of similarity, list every genre/subgenre, or prescribe every story's emotional effect.
  Hub spokes mean membership in this collection, not causal relationships.
- Reuse: replace the six categories/promises and optional connections for another topic.

## 2. Screenplay format

File: `explain/pieces/story2/screenplay-format.js`.

```js
EXPLAIN.screenplayFormat.draw(ctx, V, {
  p: 1, t, focus: 'speech', highlight: 'parenthetical',
  sample: { character: 'IVO', parenthetical: '(softly)', dialogue: 'Come back.' }
});
```

- `sample`: partial replacement of `heading`, `action`, `character`, `parenthetical`,
  `dialogue`, `transition`. Defaults are exported as `.defaults`.
- `focus`: `all` (default), `setup` (first three annotations) or `speech` (last three).
  It affects annotation visibility; the whole excerpt remains visible.
- Highlight ids are the six sample keys. `p` builds in reading order; `t` moves
  attention glints on selected rows.
- Shows the six element types in their relative positions. The transition is right
  aligned. Fixed slots are for one example of each element, not a multi-page script.
- Does not implement exact page dimensions, real 12-point type, inch margins,
  pagination, continuation marks, dual dialogue or a screenplay exporter. The
  parenthetical and transition are optional conventions, not required on every scene.
- Reuse: substitute any short scene excerpt in those six slots.

## 3. Dialogue in prose

File: `explain/pieces/story2/prose-dialogue.js`.

```js
EXPLAIN.proseDialogue.draw(ctx, V, {
  p: 1, t, mode: 'beat', highlight: ['punctuation', 'beat']
});
```

- `mode`: `tag` (default) or `beat`.
- `lines`: up to two `{tokens: [{id, text}], caption}` objects, up to 12 tokens per
  line. Supply punctuation and spaces explicitly. `.defaults` exports both modes.
- Token/highlight ids: `quotation`, `speech`, `punctuation`, `tag`, `beat`.
  The first quotation and first attribution/action token are annotation targets.
- `p` staggers the two examples; `t` breathes the kit's callout rings.
- Tag mode shows comma-plus-tag and a question mark with a lowercase pronoun tag.
  Beat mode shows a separate action sentence and a subsequent speaker paragraph.
- Cannot validate grammar, infer who speaks, conjugate verbs, or convert between
  regional styles. Labels describe the selected mode: replacement tokens must match it.
  The default style is conventional US prose, not a universal quotation convention.
- Reuse: annotate other dialogue using authored tokens and matching captions.

## 4. Narrative distance and tense

File: `explain/pieces/story2/narrative-distance.js`.

```js
EXPLAIN.narrativeDistance.draw(ctx, V, { p: 1, t, mode: 'tense' });
```

- `mode`: `distance` (default) or `tense`.
- `distances`: at most three `{id, label, text}` objects; exported as `.distances`.
  Default ids: `distant`, `closer`, `close`.
- `tenses`: at most two `{id, label, before, verb, after}` objects; exported as `.tenses`.
  Default ids: `past`, `present`. The three text parts are displayed on separate
  lines to emphasize the verb. This is an annotation layout, not manuscript lineation.
- `p` builds each comparison; `t` moves the focal-point glints. Highlights select rows/cards.
- Shows a qualitative distance spectrum in one past-tense context, then compares
  `opened` and `opens` without treating tense as a distance switch.
- Cannot assign a numeric distance score, automatically rewrite prose, teach every
  aspect of focalization/POV, or demonstrate all tense/aspect combinations. The close
  sample consists of thought-like fragments; its past context is supplied by the group.
- Reuse: replace examples while holding irrelevant variables constant.

## 5. Mystery structure

File: `explain/pieces/story2/mystery-structure.js`.

```js
EXPLAIN.mysteryStructure.draw(ctx, V, {
  p: 1, t, reveal: FLAT.seg(t, 3, 5), highlight: ['wax', 'candle']
});
```

- `evidence`: up to three `{id, label, observed, meaning, kind}` objects.
  `kind: 'redHerring'` selects a dashed misleading branch; other kinds act as clues.
  `.evidence` exports defaults with ids `wax`, `candle`, `mud`.
- `question`, `solution`: replace the bottom question and answer.
- `reveal`: 0–1, default 0. Links grow with it; the question/answer crossfade over
  0.35–1; interpretations enter over 0.7–1. Original observations remain visible.
  The red-herring explanation crossfades over 0.7–1. First red-herring meaning supplies its
  lower explanation; the layout is intended for at most one red herring.
- `p` controls construction independently of the reveal; `t` drives attention glints.
- Shows earlier clues reinterpreted into a possible solution and a misleading clue
  explained by information already planted (Ivo gardens).
- Cannot prove that the toy solution is unique, supply a complete mystery, reconstruct
  key-making mechanics, or guarantee fair play for caller-provided data. The explicit
  on-screen caveat says the clues support rather than prove the solution.
- Reuse: replace the observations, interpretations, question and answer together.

## 6. Weaving A, B and C plots

File: `explain/pieces/story2/plot-weave.js`.

```js
EXPLAIN.plotWeave.draw(ctx, V, {
  p: 1, t, playhead: 0.6, highlight: 'C',
  links: [{ from: 1, to: 2 }, { from: 3, to: 5 }, { from: 4, to: 5 }]
});
```

- `threads`: up to three `{id, label}` objects; defaults `.threads`: A/Theft,
  B/Trust, C/Debt.
- `scenes`: up to six `{thread, label}` objects in presentation order, exported
  as `.scenes`. Thread ids are also the highlight ids.
- `links`: up to six `{from, to}` integer indices into `scenes`, exported as `.links`.
  These are authored consequences. Missing endpoints, self-links, unmatched threads
  and noninteger indices are skipped. The first valid indexed link at position zero
  receives the “Shared consequence” annotation.
- `playhead`: 0–1; defaults to `FLAT.mod(t / 8, 1)`. A reading guide sweeps across
  lanes and lights the nearest scene marker. It is not a timeline duration measure.
- `p` draws lanes/events in a stagger; `t` drives marker glints/rings.
- Shows alternation and specific causal contributions between threads. Default B's
  pact informs A's lead; C's debt and B's trust inform A's final choice. The labels
  are an invented mini-outline, not a universal plot template.
- Equal lane thickness and equal scene spacing are schematic. Cannot express
  screen time, relative importance, a full causality graph or arbitrarily many scenes.
- Reuse: replace lanes, events and explicit links for any interleaved process.

## 7. Pacing

File: `explain/pieces/story2/pacing.js`.

```js
EXPLAIN.pacing.draw(ctx, V, {
  p: 1, t, mode: 'tension', highlight: ['shortHigh', 'longHigh']
});
```

- `mode`: `duration` (default) or `tension`.
- `durations`: up to two `{id, label, text, span, effect, compress}` objects.
  `.durations` defaults use `summary` and `scene`. `compress` chooses the symbolic
  many-to-one versus one-to-many marks; it does not calculate a ratio.
- `cells`: up to four `{id, text}` examples; `.cells` defaults use `shortLow`,
  `longLow`, `shortHigh`, `longHigh`, in that row-major order. Column/row meanings
  stay fixed: short/long, lower/higher tension.
- `p` builds comparisons; `t` animates glints. Highlights select an example.
- Shows narrative compression versus dwelling on a moment; the second view shows
  that either scene length can accompany either tension level.
- Cannot predict reading speed, audience tension or ideal scene length. Length
  marks and text-space marks have no time/page units. Matrix examples are possibilities,
  not guarantees that every reunion is calm or every interrogation tense.
- Reuse: substitute passages or tension examples with the same comparison semantics.

## 8. Revision passes

File: `explain/pieces/story2/revision-passes.js`.

```js
EXPLAIN.revisionPasses.draw(ctx, V, {
  p: 1, t, active: 'scene', progress: 0.68, loop: 1
});
```

- `passes`: up to four `{id, label, scope}` objects, exported as `.passes`.
  Default ids: `structure`, `scene`, `line`, `proofread`.
- `active`: pass id, default none; also highlights that row.
- `progress`: 0–1, defaults to `FLAT.mod(t / 4, 1)`. Moves an inspection light
  along the active scope; not a completion percentage or an automated revision.
- `loop`: 0–1, default 0. Draws a return arrow from the final pass to an earlier stage.
- `p` builds rows; `t` drives glints. `highlight` can emphasize any combination.
- Shows a coarse-to-fine checklist with iteration. Cannot edit a manuscript,
  certify quality or completeness, replace copyediting/fact-checking, or mandate
  a single workflow. Pass scopes can overlap.
- Reuse: any review process with up to four steps and optional iteration.

## Showcase and verification handoff

`scenes/_assets-story2.js` is a review page, **not a film**. It sets `explain: true`,
`fps: 24`, `duration: 16 / 24`. Frames 0–15 deliberately hold different fully built
states, using fixed local animation times. Render as stills for review; playing this
two-thirds-second page is not a meaningful pacing or motion demonstration.
`assets/story2/showcase.json` is the matching frame/label list.

| Frames | Asset | States |
|---|---|---|
| 0–1 | Genre map | All promises; mystery/science-fiction hybrid |
| 2–3 | Screenplay | Setup elements; speech/transition elements |
| 4–5 | Prose dialogue | Tags/punctuation; beats/new paragraph |
| 6–7 | Distance/tense | Three distances; past/present |
| 8–9 | Mystery | Planted evidence; reveal and red-herring explanation |
| 10–11 | A/B/C plots | B contribution; later convergence |
| 12–13 | Pacing | Compression; length/tension combinations |
| 14–15 | Revision | Structure pass; scene pass and return loop |

Run the browser-free check with `node scripts/check_story2.cjs`. It loads all
manifest scripts in order, runs the real kit and pieces against an explicitly
implemented Canvas test double, and checks registrations, finite coordinates,
nonnegative radii, valid alpha/line widths, balanced save/restore and preserved
context, zero build/alpha, labels off, alternate content, empty arrays, selected
invalid inputs, mode/reveal endpoints, frame metadata and operation determinism
after out-of-order access. It also checks estimated text bounds/overlaps and
protected-file hashes. It never draws pixels. Every run writes a separate receipt.

- `assets/story2/checks/check-001.json`: preserved failure; two genre promises
  overflowed two-line slots and were ellipsized under the estimated metrics.
- `assets/story2/checks/check-002.json`: subsequent 1,016-check pass after wording
  and related layout refinements. No detected runtime exception or default text overflow.
- `assets/story2/checks/check-003.json`: final 1,016-check pass after moving prose
  annotation dots below the glyphs and smoothing the red-herring explanation fade.
  This is the final code check; it does not replace the earlier receipts.
- `assets/story2/checks/baseline-hashes.json`: original kit, renderer, pieces,
  reference review scene and reference documentation. Manifest is recorded as the
  intended edited file, excluded from unchanged-hash assertions.
- `assets/story2/checks/storage.json`: before-work free-space check, 16 MiB peak
  additional bound (source, records and receipts; no copies/renders/caches), 50 GiB
  reserve. The Workflow helper is outside the allowed folder and was not accessed;
  the local check uses Python `shutil.disk_usage` instead.

**Still unverified:** actual browser loading and Canvas behavior, Bahnschrift/Segoe UI
and Courier font appearance, real glyph widths, line/label crossings, rendered
legibility and animation quality. The mock checks establish none of those. Claude
should inspect all 16 frames at 1280×720 and at intended viewing size, then sample
build/reveal motion using the documented controls. No known missing kit calls or
render-time exceptions remain in the exercised states. No kit changes are requested.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. The screenplay page owns its six elements. Plot lanes A/B/C own the scene marks and captions placed in them. Paragraphs own their tokens and annotations. The solution and red-herring outcome panels are separate parts.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.screenplayFormat.draw(ctx, V, {p:1, parts:{'page/character':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/story2/parts.json) and [review scene](../../scenes/_parts-story2.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `screenplayFormat:page/character`, `plotWeave:A`, `mysteryStructure:wax`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
