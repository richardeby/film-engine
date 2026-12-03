# Creative-writing asset pack

Twelve reusable Canvas2D pieces cover all eight groups in `brief.md`. This is an
asset pack and an 18-frame still-review page, not a film. No narration, audio,
browser session, rendered image, video, network request or installation was made.

Read `FACTS-STORY.md` for the meaning and limits of the diagrams. Each module is
an IIFE registered as both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.

## Files and loading

`explain/_manifest.js` appends the following files after all existing entries:

| File under `explain/pieces/story/` | Registration | Review frames |
|---|---|---|
| `_helpers.js` | `EXPLAIN.story` (internal helpers) | All |
| `freytag.js` | `EXPLAIN.freytag` | 0 |
| `three-act.js` | `EXPLAIN.threeAct` | 1 |
| `hero-journey.js` | `EXPLAIN.heroJourney` | 2 |
| `kishotenketsu.js` | `EXPLAIN.kishotenketsu` | 3 |
| `tension-curve.js` | `EXPLAIN.tensionCurve` | 4–5 |
| `character-arcs.js` | `EXPLAIN.characterArcs` | 6 |
| `want-need.js` | `EXPLAIN.wantNeed` | 7 |
| `point-of-view.js` | `EXPLAIN.pointOfView` | 8–9 |
| `scene-sequel.js` | `EXPLAIN.sceneSequel` | 10–11 |
| `conflicts.js` | `EXPLAIN.conflicts` | 12–13 |
| `show-tell.js` | `EXPLAIN.showTell` | 14–15 |
| `world-web.js` | `EXPLAIN.worldWeb` | 16–17 |

`scenes/_assets-story.js` is the review scene. `assets/story/showcase.json` is its
frame/label index. The scene sets `explain: true`, `fps: 24`, `duration: 18/24`.
Render frames **0 through 17 individually** for review; the duration is an index
container, not a human-paced presentation. Each frame freezes a fully built
diagram at an explicit sample time. It does not animate during that frame.

The kit (`flat.js`), renderer (`film.js`), six existing pieces and other scenes
were not edited. No kit change is required, so there is no `KIT-REQUESTS.md`.

## Common calling convention

```js
const V = { ox: 0, oy: 0, s: 1 }; // 1280 × 720 local artboard
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.freytag.draw(ctx, V, {
  p: FLAT.seg(t, 0, 2),
  t,
  highlight: { climax: 0.8 },
  labels: true,
});
```

The local origin is the **top left**, not the centre. `FLAT.view(640,360,1)` gives
the same full-frame placement. `V.ox`, `V.oy`, `V.s` translate and uniformly scale
the whole piece, including text. Use scale 1 for the showcase's 36–48 px labels.
Small thumbnails will need their own readability review.

| Common option | Meaning |
|---|---|
| `p` | Build 0–1, default 1; 0 draws nothing. Stagger, ease and restrained overshoot come from `FLAT`. Overshoot changes decorative size, never numerical curve values. |
| `t` | Seconds, default 0. Drives reading sparks, breathing callout rings, thought glows and slight person motion, depending on piece. No frame-to-frame state. Hold `t` fixed to freeze motion. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `alpha` | Overall opacity 0–1, default 1; 0 draws nothing. |
| `highlight` | A documented string key, a zero-based index, an array of keys/indices, or a map of key/index to intensity 0–1. No highlight by default. Coral emphasizes selected elements; amber carries reading motion. |
| `title`, `note` | Replace the heading and qualification footer. Keep any relevant factual qualification when adapting the asset. |

Options may be omitted or null. Nonfinite `p`, `t`, `alpha` fall back to defaults;
finite progress/opacity values are clamped. Draw calls restore the incoming canvas
state. The host supplies a real Canvas2D context and loads FLAT, EXPLAIN and the
helpers before pieces, as the manifest does.

Text is deliberately authored at explicit coordinates. **There is no automatic
wrapping, shrinking or clipping of custom text.** Keep single-line labels about
as short as the presets. Use `\n` only in the multiline fields identified below.
Arbitrary long replacements need a fresh layout review. No library can infer
the factual meaning of a replacement label or dataset; the caller owns it.

## Piece calls, content and limits

### Freytag

`EXPLAIN.freytag.draw(ctx, V, o)`

- `names`: five short replacement labels in introduction/rise/climax/fall/
  catastrophe order. `keys` exports these stable highlight keys.
- `highlight`: `introduction`, `rise`, `climax`, `fall`, `catastrophe`, or 0–4.
- Shows five parts, a central climax and ordered rise/fall with reading sparks.
  Reusable as a five-stage rise/fall diagram by changing captions.
- Cannot show every modern plot pattern, exact dramatic intensity, durations or
  Freytag's additional transitional forces. It retains the historical
  **catastrophe** rather than silently replacing it with a modern happy ending.

### Three acts

`EXPLAIN.threeAct.draw(ctx, V, o)`

- `names`: three act captions. `beats`: up to six `{at, label}` objects, with
  normalized story position `at` in 0–1. Beat labels support one `\n` (two lines).
- `highlight`: `setup`, `confrontation`, `resolution` (0–2), then `beat0` through
  `beat5` (3–8). `defaults` exports the default beats.
- Shows Act 1 setup, Act 2 confrontation, Act 3 resolution, inciting incident,
  plot points 1/2, midpoint, climax and resolution. Top/bottom annotation lanes
  keep leaders outside act titles.
- Fixed approximately 1:2:1 act widths and beat locations are an illustration,
  not required page counts. Custom beats change positions, not the act widths;
  crowded custom positions need layout adjustment. No arbitrary beat-count chart.

### Hero's journey

`EXPLAIN.heroJourney.draw(ctx, V, o)`

- `names`: six short group labels; `defaults` exports the preset names.
- `highlight`: `stage0`–`stage5` or 0–5. `cursor`: optional 0–1 clockwise reading
  position; otherwise it moves with `t`. It only visits the revealed ring.
- Shows a circle and six legible groups condensing Vogler's twelve stages, with
  departure/initiation/return at its centre. Can label another six-step cycle.
- Does not reproduce Campbell's original full stage list, show all twelve
  Vogler labels individually, measure duration or assert a universal narrative.
  The exact grouping, including the shortened word “Renewal,” is in FACTS-STORY.

### Kishotenketsu

`EXPLAIN.kishotenketsu.draw(ctx, V, o)`

- `examples`: four strings (up to two lines each); `examples` and `keys` are
  exported. `highlight`: `ki`, `sho`, `ten`, `ketsu` or 0–3.
- Shows introduction, development, turn and conclusion using a garden vignette.
  The turn changes how the preceding image is understood; no antagonist is
  introduced. Seed/flower motifs give the four cards continuity.
- Does not assert that conflict is forbidden or that all East Asian storytelling
  follows this form. Cards have equal display widths, not equal required lengths.

### Tension curve

`EXPLAIN.tensionCurve.draw(ctx, V, o)`

- `data`: 2–64 `{x, tension, stakes}` values in 0–1. Invalid rows are ignored;
  values are clamped and copied, then sorted by x. Fewer than two valid rows
  fall back to the preset. Prefer strictly increasing x for a unique cursor
  value; repeated x can draw a vertical segment. No spline overshoot.
- `cycleNames`: three short replacement setback captions for the **preset**.
  Supplying any custom data array hides preset try-fail annotations.
- `cursor`: 0–1 story-time fraction across the supplied x domain; otherwise
  advances with `t`. It is not an arc-length or speed measurement.
- `highlight`: `tension`, `stakes`, `cycle0`, `cycle1`, `cycle2` or 0–4.
  Exports `defaults` and `data(raw)` (normalization).
- Solid amber = suspense; dashed blue = potential loss. The example has three
  attempts and setbacks, escalating stakes, a higher climax, then release.
- Cannot estimate a real reader's tension, infer setbacks from arbitrary data,
  establish universal act timing or treat stakes and tension as interchangeable.

### Character arcs

`EXPLAIN.characterArcs.draw(ctx, V, o)`

- `names`: three arc names; `endings`: three ending captions.
- `highlight`: `positive`, `negative`, `flat` or 0–2; `keys` exported.
- Compares gaining insight, deepening error and holding a core conviction. Each
  row has its own local schematic path, so the rows' absolute heights do not
  rank the three kinds of story. Reading sparks move along the paths.
- A positive/negative path represents a belief change, not happiness or material
  success. The flat path does not mean no difficulty, emotion or effect on others.
  This simpler asset is not a complete taxonomy of character transformations.

### Want versus need

`EXPLAIN.wantNeed.draw(ctx, V, o)`

- `want`, `need`, `choice`: short strings, up to two explicit lines each.
  `relation`: short single-line caption between want and need.
- `highlight`: `want`, `need`, `choice` or 0–2.
- Opposed arrows show possible friction; both feed a choice under pressure. The
  preset contrasts winning a race alone with learning to trust a teammate.
- Reusable for other characters and competing motivations. It does not determine
  a person's “true” needs, require opposition, or claim every story needs growth.

### Point of view

`EXPLAIN.pointOfView.draw(ctx, V, o)`

- `modes`: one or two of `first`, `limited`, `omniscient`, `second`. Invalid values
  are removed; an empty valid selection falls back to first/limited.
- `names`: two short character identifiers, default A/B; the focal identifier
  is intentionally `I` or `you` for those modes. `modes` exports the descriptions.
- `highlight`: the mode string or panel index 0/1. Shared `p` staggers panels;
  figures breathe and amber thought symbols pulse with `t`.
- First person places the telling voice with a character; third limited singles
  out a focal mind; omniscient may access both minds; second person addresses a
  “you.” Solid amber arrows imply interior access in the third-person diagrams;
  dashed blue connections indicate exterior observation in these examples.
  Second-person coral indicates address, not omniscience.
- Camera icons are metaphorical. This does not model actual sight lines,
  reliability, tense, multiple first-person narrators or every possible focalization.
  Second person has no prescribed knowledge scope; its panel explicitly says so.

### Scene and sequel

`EXPLAIN.sceneSequel.draw(ctx, V, o)`

- `examples`: six short strings, up to two lines each. `keys`, `examples` exported.
- `highlight`: `goal`, `conflict`, `disaster`, `reaction`, `dilemma`, `decision` or
  0–5. Order runs across the top, down, then back along the bottom.
- Shows Swain's action/response loop: the ferry setback prompts a response,
  alternatives and a decision that proposes the next goal. Amber sparks are
  reading cues, not a prescribed pace of thought or simultaneous actions.
- Cannot mandate separate scene lengths, literal catastrophe or this sequence
  for all prose. “Disaster” here means an outcome that worsens or blocks the goal.

### Conflicts

`EXPLAIN.conflicts.draw(ctx, V, o)`

- `types`: one to three of `person`, `self`, `nature`, `society`, `technology`,
  `fate`; invalid/empty selection falls back to the first three.
- `examples`: one short string per selected card, up to two lines each.
- `highlight`: type string or card index; `types` exports captions/examples.
- People, an inward loop, a storm/mountain, a civic building, a machine and a
  written prophecy make the six obstacles distinct. “Self” draws one person.
- A building stands for institutions, not one real government. Technology is
  not inherently hostile. Fate is a premise within the invented story. Categories
  can overlap and do not exhaust conflict; no intensity ranking is encoded.

### Show and tell

`EXPLAIN.showTell.draw(ctx, V, o)`

- `example`: `cold` (default) or `nervous`; `examples` exports both original pairs.
- `pair`: custom `{tell, show, detail, kind}` strings. `tell`/`show` can contain up
  to three lines. `detail` must be an exact substring within one show line.
  `kind` is a short sensory label, such as “Touch.”
- `highlight`: `tell`, `show`, `detail` or 0–2.
- Finds, recolors and underlines the actual phrase using Canvas text measurement.
  A callout identifies its sensory channel. If the phrase is absent, the detail
  callout is omitted rather than pointing at unrelated text.
- Shows compression versus sensory/action-based inference, not a quality score.
  The invented pairs add concrete information and are not logically identical
  paraphrases. It cannot judge whether a new example successfully “shows.”

### Worldbuilding web

`EXPLAIN.worldWeb.draw(ctx, V, o)`

- `nodes`, `details`: four short strings in clockwise geography/economy/politics/
  culture order. `edgeLabels`, `feedbackLabels`: four short relationship captions.
- `feedback`: default true; false hides reverse lanes and their captions.
- `activeEdge`: 0–3 clockwise; 4–7 the corresponding reverse edges. Selects a
  central relationship description and emphasizes that lane. With feedback off,
  values are clamped to 0–3. Default description is economy → politics.
- `highlight`: `geography`, `economy`, `politics`, `culture` (0–3) or `edge0`–
  `edge7` (numeric aliases 4–11). `keys` and `defaults` exported.
- Solid teal lanes show the primary chain; dashed blue lanes make every reverse
  influence visible. Amber sparks mark possible influence. Replacing labels
  makes a reusable four-system feedback diagram.
- Four nodes and eight edges are intentionally bounded for 36 px text. It does
  not calculate causal strengths, delays, resource quantities, universal history
  or an arbitrary graph. Some peripheral captions abbreviate the relationship;
  select each `activeEdge` to show its full description in the centre.

## Checks and review state

All twelve assets are implemented and registered; all requested variants have
showcase coverage. **Visual acceptance, browser rendering and watched animation
remain unverified.** The brief explicitly assigns rendering to Claude.

`node scripts/check_story.cjs` runs entirely in Node with standard libraries and
a strict Canvas2D command recorder. It loads the actual manifest, actual kit and
actual pieces. It checks finite drawing arguments, radii, canvas state balance,
registration, build/time states, labels/opacity, malformed and custom inputs,
showcase indexing, estimated text bounds/overlap, and draw-command determinism.
Estimated metrics are not Bahnschrift or Segoe UI raster measurements.

`node scripts/check_story.cjs --record` writes `assets/story/checks.json`.
Preserve that receipt under a new name before recording a later run.

- `assets/story/checks-01.json`: retained initial failure: the tension callout
  assumed at least four custom points; the baseline reader expected a plain
  string; an estimated overlap affected two three-act labels. These were fixed.
- `assets/story/checks-02.json`: the first passing run, before later leader-line
  refinements. It remains separate evidence, not rewritten as the final result.
- `assets/story/checks.json`: final nonvisual check for the delivered files.
- `assets/story/baseline.json`: compact protected-file hashes, original manifest
  content and storage record. Protected hashes prove preservation, not quality.
- `assets/story/baseline-powershell.json`: retained **102,029,239-byte** receipt
  from an unintended PowerShell extended-property serialization. The original
  16 MiB growth estimate was exceeded by this diagnostic, not the assets. The
  bound was revised to 128 MiB, including retained evidence and remaining work;
  free C: space after the incident was 309,444,423,680 bytes, well above 50 GiB.
  This file is not a runtime dependency or part of the asset pack's load order.

Only this folder was used. Workflow's external storage helper was not accessed,
because the current user instruction confines work to this folder; native free-
space checks enforced the same reserve. No workspace copy or deletion was made.

Known residual risks: actual font metrics, leader intersections, glow balance,
readability at smaller sizes and animated transitions need Claude's render
review. Missing loader dependencies or a non-Canvas2D context remain ordinary
integration errors. No known pack exception remains for documented inputs after
the checks; arbitrary overlong custom text is not guaranteed to fit.
