# Dreams: reusable asset guide

Eight assets, created 26 November 2026. **All are implemented; browser render and visual acceptance are pending.** No film, narration, audio, generated images, downloads or installs were made.

Load `explain/_manifest.js` before a scene. It appends the pack helper and eight pieces after the original 493 entries. Public pieces appear at both `EXPLAIN.dreamsName` and `EXPLAIN.pieces.dreamsName`. The pack needs only `FLAT`, `film.js` and `parts.js`; it does **not** require `neuro2` or `people`. Those packs supplied conventions and the retained sleep-architecture example. Their code is unchanged.

## Common call and states

```js
EXPLAIN.dreamsHypnogram.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:3, alpha:1, labels:true, animate:true,
  highlight:'REM', minutes:435
});
```

| Option | Contract |
|---|---|
| `V` | Optional `{ox:0,oy:0,s:1}`; coordinates are 1280×720 design pixels. Scale must be positive; nonfinite values use defaults; nonpositive scale is guarded to `.001`. |
| `p` | Build 0–1, default 1. Local parts fade or draw on; the hypnogram cycles and prevalence cells stagger. Zero paints nothing unless a part independently builds. |
| `t` | Seconds, default 0; pure time input, never accumulated frame state. Animations are explicitly schematic. |
| `alpha` | 0–1 multiplier, default 1; multiplies the caller's alpha. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `animate` | Default true. `false` freezes implicit motion at time zero. Explicit `minutes` or `u` still selects a state. |
| `highlight` | An ID string, array of IDs, `{id:0..1}` map, or amount. Named examples are below. For exact nested scope control, use `parts[fullId].highlight`. Some group source highlights affect their shell rather than every child. |
| `parts`, `only`, `except` | Full shared [parts contract](../../PARTS.md): movement, scale, rotation, pivots, alpha, hiding, progress and highlights. Overrides use full captured IDs. |

All pieces restore canvas state, paint no background, use the existing palette and `FLAT` drawing/text helpers, and expose deterministic IIFEs. Teaching text is 36 px or larger at identity view. Scaling a piece scales its labels; use a larger view or separate caption when placing a small inset. Review thumbnails and shared debug-ID text are not intended as teaching captions.

`EXPLAIN.dreamsKit` contains the pack's adapters and sleeping-person symbol. It is a helper, not a ninth asset. Helpers assume an enclosing semantic scope; use public pieces for ordinary composition. No wall clock, unseeded randomness, external data, canvas images or DOM APIs are used.

## Asset calls, parts and limits

| Piece / file in `explain/pieces/dreams/` | States / options beyond the common call | Teacher-addressable parts | What it can and cannot show |
|---|---|---|---|
| `dreamsHypnogram` / `hypnogram.js` | `minutes:0..450` fixes cursor; otherwise `t` scans in 30 s. Highlight `N3`, `REM` or a native part. | `axes` owns stage rows and minute ticks; `cycle-1`…`cycle-5` own their stage segments and cycle label; `cursor`; `pattern`; `cycle-note`; `category-note`. | Shows an **invented**, regular 450-minute night, N1/N2/N3/REM and brief wake, decreasing early N3 and increasing later REM. Cannot score sleep, plot a patient, establish a recommended sleep duration, or imply every real cycle is 90 min. |
| `dreamsREM` / `rem.js` | `t` drives schematic bursts of pupil movement and breathing; highlight `eyes`, `muscle`, `dream`, or exact parts. | `sleeper` → `bed`, `pillow`, `body`, `head/closed-eye`; `dream/star-1..3`; `eyes/eye-left/pupil`, `eyes/eye-right/pupil`, `eyes/label`; `muscle/trace`, `muscle/label`; explanatory labels. | Closed lids, cutaway eye movements, low skeletal muscle tone, vivid dreaming and breathing. Notes that dreaming also occurs outside REM. Eye sizes, waveform and movement are symbols, not measurements or a classifier. |
| `dreamsLucidity` / `lucidity.js` | `awareness:0..1`, default 1, fades recognition into an existing dream. `0` is the unrecognized-dream illustration; `1` adds “I'm dreaming.” Highlight `awareness` or exact `dream/awareness`. | `dream` → `island-1`, `island-2`, `moon`, `awareness/bubble`, `awareness/label/line-1..2`; `sleeper`; `definition`; `control-note`. | Distinguishes dream awareness from control and waking. Floating islands and a thought bubble are invented visual metaphors. Awareness is an editorial reveal, not a clinical scale or a claim about how lucidity begins. |
| `dreamsLabEvidence` / `lab-evidence.js` | `mode:'signals'` (default) or `'communication'`; `u:0..1` fixes communication marker; otherwise an 8 s illustrative loop. | Signals: `sleeper`, `eye-code/left-1`, `right-1`, `left-2`, `right-2`; `eog/trace`, `eog/label`; notes. Communication: `researcher/{label,question,modality}`, `dreamer/{label,sleeper}`, `question-path/label`, `answer-path/{label,signal-1,signal-2,example}`, notes. | Shows pre-agreed volitional eye signals with sleep recordings; a separate view shows an external question and coded reply during REM. Neither trace is raw data. The `8 − 6?` exchange is an invented teaching example, not an attributed individual trial. No arbitrary fluent conversation or reliable response on demand is claimed. |
| `dreamsPrevalence` / `prevalence.js` | `frequency:'ever'` (default) gives ≈55%; `'monthly'` gives ≈23%. Values stay fixed as `p` builds; `t` moves an attention mark only. | `grid/point-1`…`grid/point-100`; `estimate/{value,label,basis}`; `attention`; source, unit and uncertainty notes. | Each square is one percentage point. Displays rounded pooled self-report estimates from Saunders et al. (2016), not a sample of 100 people, a current national estimate, an individual forecast or lifetime frequency. |
| `dreamsTechniques` / `techniques.js` | Highlight `reality-testing`, `mild`, or `wake-back-to-bed`; all three remain visible together with their evidence status. | Three named cards, each owning `title`, `icon`, `description`, `evidence/{heading,status}`; `guarantee-note`; `acronym-note`. | Describes reality testing, MILD and wake back to bed, with conservative qualitative evidence status. No protocol, sleep-interruption schedule, success rate, dosage, treatment advice or guarantee. Evidence snapshot is limited to the named publications in the facts ledger. |
| `dreamsParalysis` / `paralysis.js` | `u:0..1` fixes cursor; otherwise `t` scans in 12 s. Highlight `overlap`, `awareness`, `atonia`. | `overlap/label`; `awareness/{label,bar,state}`; `atonia/{label,bar,state,recovery}`; `cursor`; explanatory notes. | A calm waking example: awareness returns before REM atonia ends. Breathing continues, sensations can occur, and onset can also be at falling asleep. No clock scale, duration prediction, diagnosis, treatment or universal harmlessness claim. |
| `dreamsSleepPriority` / `sleep-priority.js` | `interruptions:0..3`, integer, default 3. `t` moves an attention dot. Highlight `protected`, a gap, or native parts. | `protected/{bar,label,caption}`; `interrupted/{label,sleep-1..4,gap-1..3}`; `attention`; three root notes. | Fixed conceptual opportunity window: added wake gaps can displace potential sleep. No measured hours, age-specific recommendation, hypnogram or claim that all ordinary brief awakening is harmful. |

Hypnogram data helpers use the exact painted schedule:

```js
EXPLAIN.dreamsHypnogram.schedule;     // frozen [minute,stage] rows
EXPLAIN.dreamsHypnogram.totalMinutes; // 450
EXPLAIN.dreamsHypnogram.at(435);      // 'REM', clamps 0..450
EXPLAIN.dreamsPrevalence.estimates;   // frozen {ever:55,monthly:23}
```

The hypnogram's segment ID is `cycle-N/segment-START-STAGE`, e.g. `cycle-2/segment-108-N3`. Axis IDs include `axes/stage-REM/label` and `axes/minute-90/label`. A line group owns `line-1`, `line-2`, etc. Helper labels do not become unrelated root parts. Metadata may include zero-area scopes when a state is unbuilt; recapture the actual call before moving it. `labels:false` changes bounds but not semantic names.

## Native parts and motion examples

```js
const piece = EXPLAIN.dreamsLucidity;
const V = {ox:0,oy:0,s:1};
const base = {p:1,t:2,awareness:1,labels:true};
const parts = EXPLAIN.parts.capture(c => piece.draw(c,V,base));

// Build just the awareness subtree while the whole piece is at zero.
piece.draw(ctx,V,{
  ...base, p:0, only:['dream/awareness'],
  parts:{'dream/awareness':{p:1,dx:30,dy:-20,highlight:1}}
});

// Let the existing motion kit compose a pull-out.
EXPLAIN.motion.pullOutPart(ctx,0.7,{
  id:'dream/awareness',base,
  draw:(c,o)=>piece.draw(c,V,o),
  to:{x:925,y:330,scale:1.25},shadow:false
});
```

The parts scene uses native `only`/`except` plus transforms, not image crops. “Exploded” shows the direct children of one selected group. “Pulled-out” leaves a dim context with a real gap and draws the selected subtree on the right. Pull-out context thumbnails intentionally shrink text. IDs from `EXPLAIN.parts.debug` are technical review overlays.

## Review files

| Files | Review contents |
|---|---|
| `scenes/_assets-dreams.js`, `assets/dreams/showcase.json` | 15 independent stills, 24 fps, duration `15/24`. Frames 0–1 sleep cycles; 2–3 REM; 4–5 dream recognition; 6–7 laboratory evidence; 8–9 prevalence; 10–11 techniques; 12–13 paralysis; 14 sleep priority. |
| `scenes/_parts-dreams.js`, `assets/dreams/parts.json` | 9 stills, 24 fps, duration `9/24`. Frames 0–2 hypnogram/cycle 2; 3–5 lucidity/awareness; 6–8 lab/eye trace. Each trio: outlined, exploded, pulled out. |
| `FACTS-DREAMS.md` | Every default label, number, symbol and motion, including source-access limits and intentional simplifications. |
| `PARTS-DREAMS.json` | Captured part hierarchy/bounds for each of the 15 showcase states. Node geometric estimates, not pixel segmentation. |
| `VALIDATION.md` | Final receipts, protected-file comparison, scope and remaining review. |

The existing `LIBRARY.md` and `PARTS.md` remain the supplied baseline catalogue and conventions. This guide and the pack-specific JSON index the added pieces without rewriting prior catalogue evidence.

## Remaining review

Claude should render all 24 review frames and inspect fonts, line breaks, overlaps, eye cutaway clarity, chart legibility and parts displacement. Normal showcase labels passed conservative mock bounds, but real font metrics remain unverified. Watch chosen timeline animations before using them in a film; review stills and command traces do not establish watched playback. A source reviewer should check the named lucid-dreaming papers and confirm the qualitative technique wording before publication. No browser-specific throw is currently known; only APIs already supported by the shared kit are called.
