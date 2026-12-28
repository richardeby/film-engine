# Mental-model assets

Ten reusable pieces, built inside `models-lab`. These are assets and independent
review stills, with no narration, audio, or film. All ten have authored movable
parts, build progress, label toggles, highlights and deterministic time cues.
They use the existing FLAT palette, font, paths, labels, arrows and ground.
**Visual review is pending for every asset.** No browser or renderer was started.

## Calls and common options

The manifest appends `_helpers.js` then ten IIFEs in `explain/pieces/models/`.
Each registers both `EXPLAIN.models<Name>` and `EXPLAIN.pieces.models<Name>`.
Helpers live only at `EXPLAIN.modelsKit`. Dependencies: FLAT, film.js and parts.js.
There are **no other-pack dependencies**, no external resources or packages.

```js
EXPLAIN.modelsInversion.draw(ctx, {ox:0, oy:0, s:1}, {
  p: FLAT.seg(t, 0, 1.5), t,
  mode: 'safeguards', labels: true,
  highlight: 'safeguards/scope'
});
```

| Option | Contract |
|---|---|
| `V` | Local 1280x720 design pixels mapped by `{ox,oy,s}`. Omitted/null means identity. Nonfinite offsets fall back to 0; nonpositive/nonfinite scale falls back to 1. |
| `p=1` | Clamped build 0..1. Opacity, label entrance and arrow drawing; counts and bar lengths do not count through invented values. `p:0` paints nothing unless a specific part has its own `p`. |
| `t=0` | Finite time in seconds. Four-second route/arrow reading markers; competence/capacity outline emphasis. Pure function of time, no accumulated animation. These are attention cues, not physical speeds or causal simulation. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact captured part ID, array of IDs, or map `{id:0..1}`; booleans also work as map values. A group highlights descendants. Implemented as native part highlight overrides; explicit `parts[id].highlight` takes priority. Unknown IDs do nothing. |
| `alpha=1` | Whole-piece opacity, clamped 0..1. Multiplies ancestor/part alpha. |
| `parts`, `only`, `except` | The unmodified [PARTS.md](../../PARTS.md) contract: screen-pixel dx/dy, scale, radians rotate, origin, alpha, p, hide and highlight; subtree filtering. |

`draw` returns the resolved state/count model, or `{error}` for an unsupported
semantic option. Error states paint a readable message unless labels are disabled.
Invalid p/t/alpha values use their defaults. Semantic values such as unknown modes
and invalid margin units produce errors rather than fabricated data.

Labels are 36 local px; headings 44. Default showcase views are scale 1. Scaling
an asset scales its text, as in the existing research pack. No automatic wrapping,
font shrinking or clipping is applied. Approximate Node text metrics are checked;
actual Bahnschrift/Segoe UI appearance still needs Claude's render review.

## Pieces, states and teaching scope

Files in the first column are under `explain/pieces/models/`. All calls below take
`(ctx,V,o)` and support the common options above. Each has two showcase frames.

| File / public call | Options and states | Can show / cannot establish |
|---|---|---|
| `first-principles.js` / `EXPLAIN.modelsFirstPrinciples.draw` | `split=1`, clamped 0..1; joined versus separated functional blocks. Frames 0–1. | A lamp problem decomposed into light, power and support, then recombined and checked for glare. **Simpler functional version:** not a derivation from physical first principles, exhaustive requirements analysis or buildable lamp design. |
| `inversion.js` / `EXPLAIN.modelsInversion.draw` | `mode:'causes'` (default) or `'safeguards'`. Frames 2–3. | Trace a hypothetical missed deadline backwards to scope growth/lost work, then plan limits/backups. Arrows are enquiry direction; they do not reverse time or guarantee success. |
| `second-order.js` / `EXPLAIN.modelsSecondOrder.draw` | `depth:2` (default) or `1`. Frames 4–5. | Branching possible consequences of a bus lane. Each later outcome is a question; no forecast, causal estimate, probabilities, feedback model or universal transit claim. |
| `opportunity-cost.js` / `EXPLAIN.modelsOpportunityCost.draw` | `choice:'read'` (default), `'walk'`, `'film'`. `model(choice)` returns chosen/best forgone IDs and fixed ranking. Frames 6–7. | One exclusive hour, invented ordinal preference Read > Walk > Film. Cost is the value of the **best** forgone alternative. No sum, monetary valuation, preference inference or optimised schedule. |
| `map-territory.js` / `EXPLAIN.modelsMapTerritory.draw` | `mode:'outdated'` (default) or `'updated'`. Frames 8–9. | An invented route map omits a bridge closure, then incorporates it and takes the open crossing. No real geography, live route, physical travel simulation or claim that all maps are inaccurate. |
| `competence.js` / `EXPLAIN.modelsCompetence.draw` | `mode:'calibrated'` (default) or `'overconfident'`. Frames 10–11. | Tested skill versus claimed confidence, with practice/feedback and seek-help prompts. Circular regions are symbolic; no measured skill area, exact boundary, domain ranking or automatic competence growth. |
| `bayes.js` / `EXPLAIN.modelsBayes.draw` | `population:'rare'` (default) or `'common'`. `counts(population)` exposes the full exact table. Frames 12–13. | 1,000 synthetic items, 1% versus 10% faults, same 80% sensitivity and 10% false-positive rate. Posterior among flags is 8/107 versus 80/170. Bayes is an identity, **not a heuristic**; no real product test, medical advice, measured rates or area-scaled populations. |
| `margin-safety.js` / `EXPLAIN.modelsMarginSafety.draw` | `extra:20` default, integer 0..50. `measure(extra)` exposes capacity/planned/buffer/demand/remaining/overrun. Frames 14–15 show extra 20 and 40. | A toy 100-unit capacity, 70 planned, 30 buffer: demand 90 leaves 10; demand 110 exceeds capacity by 10. Both bars use a shared linear axis. No engineering safety factor, certified capacity, finance advice or guarantee against rare shocks. |
| `incentives.js` / `EXPLAIN.modelsIncentives.draw` | `mode:'count'` (default) or `'quality'`. Frames 16–17. | Hypothetical support rewards, possible behaviour and unintended effects; quick reset/recurring-fault task symbols. No measured productivity, deterministic motives or guarantee that a new metric fixes gaming. |
| `razors.js` / `EXPLAIN.modelsRazors.draw` | `evidence:false` default; `true` shows counterexamples. Frames 18–19. | Occam applies when evidence fit is equal; Hanlon invites checking error before assuming malice. New evidence can favour complexity or deliberate harm. Neither proves truth, innocence or intent. |

## Parts and hierarchy

Every piece has `title/line-0`, `subtitle/line-0` and
`limitation/line-0`, `limitation/line-1`. Every card owns `surface` and
`caption/line-N`; moving a card carries its caption. Text-only labels own
`line-N` rows. Groups express containment, never drawing order. Semantic groups
are traversed even at p=0, and each painted leaf resolves progress and highlight
inside its own scope. A child can build while all siblings remain unbuilt.

| Piece | Main movable parts (relative slash paths are literal IDs) |
|---|---|
| First principles | `problem`; `components/light`, `components/power`, `components/support`; `links/to-light`, `links/to-power`, `links/to-support`; `recombine`; `proposal`; `check`. |
| Inversion | `failure`; `causes/scope`, `causes/loss`; `edge-scope`, `edge-loss`; `question`; `action-prompt` in causes mode. Safeguards mode adds `safeguards/scope`, `safeguards/loss`, `edge-limit`, `edge-backup`. |
| Second order | `decision`; `first/speed`, `first/space`; `edge-speed`, `edge-space`. Depth 2 adds `later/riders`, `later/cars`, `later/queues`, `later/routes` and matching `edge-*` roots. |
| Opportunity cost | `hour/clock`, `hour/caption`; `ranking`; `options/read`, `options/walk`, `options/film`; `edge-read`, `edge-walk`, `edge-film`; `cost`. |
| Map/territory | Roots `map`, `territory`, `check`. Both panels own `panel`, `water`, `route`, `crossing`, `start`, `goal`, `caption`, `status`. `map/bridge` and `territory/closure` are separate. Start/goal own `disc` and `caption/line-0`. |
| Competence | `domain/field`, `domain/tested`, `domain/claim`, `domain/tested-label`, `domain/claim-label`, `domain/caption`; `evidence`; `next-step`. `domain/tested` has an authored circular outline. |
| Bayes | `population`; `link-faulty`, `link-sound`; `faulty/heading`, `faulty/flagged`, `faulty/clear`; equivalent children under `sound`; `posterior`. The grouped counts always sum to 1,000. |
| Margin | `axis/line`, `axis/tick-0`, `tick-50`, `tick-100`, `tick-120` and matching `axis/label-*`; `planned/load`, `planned/buffer`, `planned/caption`; `actual/load`, `actual/overflow`, `actual/caption`; `capacity/line`, `capacity/caption`; `result`. Overflow is declared but empty when demand <=100. |
| Incentives | `reward`, `response`, `outcome`, `edge-response`, `edge-outcome`; `queue/caption`, `queue/easy`, `queue/hard`; `review`. |
| Razors | Roots `occam` and `hanlon`, each containing `panel`, `heading`, `rule`, `edge`, `case`, `decision`. |

```js
const V = {ox:0,oy:0,s:1};
const options = {p:1,t:2.25,population:'rare'};
const parts = EXPLAIN.parts.list('modelsBayes', V, options);

// Build only a deeply nested count card, even though the piece is at zero.
EXPLAIN.modelsBayes.draw(ctx, V, {
  p:0, parts:{'faulty/flagged':{p:1,highlight:1,dx:70}}
});

// Use with the existing motion kit; no change to motion.js is needed.
EXPLAIN.motion.pullOutPart(ctx, 0.6, {
  id:'faulty/flagged', base:options,
  draw:(c,o)=>EXPLAIN.modelsBayes.draw(c,V,o),
  to:{x:980,y:350,scale:1.5}, shadow:false
});
```

Captures describe the requested view/state, not raster masks. Most part outlines
are conservative rectangles; the tested-skill disc has an authored circular path.
Capture again after changing modes, labels or view. Semantic states can add/remove
parts as documented. There is no `parts.clip` fallback.

## Review and verification

- [Showcase](../../scenes/_assets-models.js): 20 stills, one per frame, 24 fps,
  duration `20/24`. [Frame list](../../assets/models/showcase.json).
- [Parts scene](../../scenes/_parts-models.js): 9 stills, duration `9/24`, outlined,
  exploded and pulled-out states for first principles, Bayes and map/territory.
  [Frame list](../../assets/models/parts.json). `EXPLAIN.parts.debug` IDs and the
  22 px review strip are diagnostic overlays, not teaching labels.
- [Fact record](FACTS-MODELS.md) documents labels, assumptions and caveats.
- `node scripts/models_check.cjs <unique-tag>` checks all states, arithmetic,
  hierarchy, build isolation, text toggles, paint positions, highlight, transform
  composition, view/time samples, input errors and deterministic replay.
- `node --expose-internals scripts/merge_audit.cjs models-<unique-tag>` checks
  parse/load errors, global bindings and name overwrites.
- `node scripts/merge_trace.cjs models-<unique-tag>` compares all existing frames
  to retained baselines and tests load-order changes, including models.
- `node scripts/models_preserve.cjs <unique-tag>` compares the entire starting
  file inventory by hash, excluding the externally written Codex session log.

The trace script needed a small additive-pack fix: previously an appended pack
threw for having no historical baseline. New frames are now reported as **added**,
never historically equal, while every pre-existing frame also must match the
latest retained closeout trace. Existing baseline receipts were not edited.
The only edited pre-existing files are the manifest and that audit script.
Their original sources are retained in `review/models-source-before/`.

This guide and the [parts catalog](../../assets/models/parts-catalog.json) supplement the original LIBRARY/PARTS
indexes without rewriting their historical records. No shared kit changes were
needed; see [KIT-REQUESTS.md](KIT-REQUESTS.md). Rendering, real font fit and visual
acceptance remain unverified. [Delivery report](REPORT.md) records final receipts.


## What is the Peter principle?

`EXPLAIN.modelsPeterPrinciple.draw(ctx,V,options)` uses `EXPLAIN.pageKit` directly
and the shared `EXPLAIN.motion.transformation` timeline. The 16-second clock
comes from `phase` or `p`; `labels:false` hides title, stage and bottom note.
Showcase frames 20, 21 and 22 are the finished, opening and halfway states.

The same large neutral adult stays at a desk while its shape, team responsibility and
relevant skill transform in place. Four teammates and their fixed-height
76 px sales bars begin as outlines; each teammate is about 100 px tall. The large
number changes from a promotion-probability
estimate to a comparison between managers; team sales never drop over time.
Amber names the active measure or skill, then hands emphasis to the coral result.

Parts: `title`, `stage`, `person`, `desk`, `own-sales`, `own-sales-name`,
`teammate-1` through `teammate-4`, `measure`, `measure-name`,
`closing-signal`, `closing-name`, `helping-signal`, `helping-name`,
`note`. Labels use one line each; the reader note qualifies the skill predictor.
A film scene can seek the same job change, isolate the stable person, or hold the
comparison with the study qualifiers intact. The person and bar heights are
schematic, not a prediction of any individual's performance.


## What is the Dunning-Kruger effect?

`EXPLAIN.modelsDunningKruger.draw(ctx,V,options)` calls `EXPLAIN.pageKit`
directly and uses `EXPLAIN.motion.zoom` with `direct:true`. The shared clock is
16 seconds; `phase` or `p` seeks it, and `labels:false` hides the title, stage
and note. Showcase frames 23, 24 and 25 hold p=1, p=0 and p=0.5 respectively.

The outside fills the frame with four quartiles of one test. Its actual-score
line rises steeply; self-estimates rise gently. Only the lowest-scorer point has
numeric ranks: approximately 12th actual and 62nd estimated, the four-study
summary. An amber 180 px target beside the gap shows a student and four cards. Inside, a neutral student picks
A and 7; a checker uses its own faulty check and passes the answer; then a
needle rises toward high. Full-size check and lesson cards slide through a fixed lane; the lesson says A and 4, the checker exposes
the error and the needle falls. This is explicitly the authors' explanation.
Camera and mechanism run in sequence, one retained mover at a time. Back outside,
coral singles out the measured gap and the statistical critique lights in three short lines below the self-estimate label.

Parts: `title`, `stage`, `note`, `axes`, `axis-name`, `axis-high`, `axis-low`,
`quartile-names`, `quartile-columns`, `actual-score`, `self-estimate`,
`actual-name`, `estimate-name`, `series-leaders`, `bottom-gap`, `guessed-name`, `guessed-rank`,
`scored-name`, `scored-rank`, `student`, `estimate-tracer`, `critics`,
`explanation-name`, `puzzle-rule`, `card-A`, `card-7`, `card-B`, `card-4`,
`selection-marker`, `shared-rule`, `checker-name`, `checker`, `gauge-name`,
`gauge`, `estimate-needle`, `zoom-target`. The opening target is a text-free miniature; the full explanatory depth uses text of at least 36 design px. Low and high name the gauge's ends.

A film scene can hold the measured chart, seek the same self-checking example,
or isolate the bracket while retaining the study and statistical qualifiers.
The gauge has no measured values. Neither this example nor the chart is a
confidence curve against experience; nothing establishes universal blindness.


## What is the sunk cost fallacy?

`EXPLAIN.modelsSunkCost.draw(ctx,V,options)` uses `EXPLAIN.pageKit` directly
and `EXPLAIN.motion.comparison` for two randomized prices on one 16-second
clock. Showcase frames 26, 27 and 28 are p=1, p=0 and p=0.5.
The die and window sit above the lane contents. Tags travel to the two booklets;
their covers open through 112 px to reveal identical two-by-five spreads of
24 by 40 px schematic stubs. Three successive flights carry the first row to
first-five bars, then the second row to last-five bars, on one comparison clock.

A divider separates two equal lanes. Both 76 px bars in each lane use the same
574 px baseline and 270 px 0-5 range. A shared axis and duplicate tick marks
keep the result aligned; 60 px readouts begin at 0. Bar interiors have no dark
insert. Full setting and bar labels stay on one line at 36 px height; measured
horizontal fitting keeps the words separate with wide fallback metrics.
The first-half gap is a 12 px vertical bracket beside the discounted first-five
bar, from 3.29 to a dashed 4.11 reference carried across from the full-price bar.
Its whole caption sits to its left on dark backing, starting only in beat 4.
The later dim bracket follows the two last-five heights beside the rightmost
bar. Its whole caption sits above it, below the readout, on dark backing;
both annotations start with retained anchors and grow during their own beats.

Parts: `title`, `stage`, `note`, `season`,
`play-1` through `play-10`, `season-marker`, `window`, `die`,
`lane-divider`, `shared-axis`, `scale-name`, `scale-high`, `scale-low`,
`early-gap`, `early-gap-name`, `late-gap`, `late-gap-name`; each copy
`a` and `b` owns `setting`, `buyer`, `scale`, `book`, `cover`,
`stub-0` through `stub-9`, `price`, `0-bar`, `0-value`, `0-name`,
`1-bar`, `1-value`, `1-name`, with that copy's prefix.
All parts have retained opening geometry, including minute caption anchors.
Moving ticket leaves are internal geometry, absent from reader selections.
A film scene can seek the allocation or either season half while retaining
the study date, group-average measure and later convergence. The ten visible
stubs denote the same ten plays ahead, not the package's literal ticket stock.
Figures, cover opening, stub travel and playback timing are schematic.


## Fundamental attribution error

`modelsAttributionError` is a sixteen-second Comparison using the shared page
kit and shared comparison clock directly. Both neutral readers know the exam
question assigned the side; only FOR versus AGAINST changes. Each half-frame
holds a 180 px reader and a 180 by 170 px essay, with 44 px essay headings.
The 36 px side assigned stamps begin dim on the shared exam card and travel
onto the essays. Reading signals then travel from the sheets toward heads.

The two 100 by 90 px estimate cards travel onto one full-width 10-70 scale.
They carry question marks throughout travel, then change in place to amber
44.1 and 22.9 only on landing at 8 seconds. No interpolated means are shown.
The endpoint descriptions sit beneath 10 and 70. A zero-length coral bracket
grows between the assigned means in beat four, with about 21 points beside it
and if fully discounted, both would meet on the line just below, both at 36 px.
Those captions start in that beat without placeholder words.

Dim chosen-side reference marks travel outward in beat five; their 59.6 and
17.4 labels appear at the marks only after landing. Their dim about 42 bracket
sits above the scale. These separate condition averages make partial adjustment
visible; the original scale has no true neutral point and no midpoint is drawn.
The essay subject is not shown.

Parts: `title`, `stage`, `note`, `exam-card`, `exam-instruction`,
`discount-note`, `estimate-question`, `shared-scale`, `scale-low`,
`scale-high`, `against-end`, `for-end`, `assigned-gap`, `assigned-gap-name`,
`chosen-gap`, `chosen-gap-name`; each copy `a` and `b` owns `setting`,
`reader`, `essay`, `assignment`, `estimate`, `tag`, `chosen` and `chosen-value`.
Reading signals are transient and have no selectable part. Timed captions
retain minute attachment-point geometry before their associated beats.

A film scene can seek the assignment, reading, estimate or gap beat, or use
the final comparison with annotations hidden. Retain the study scope and
average-estimate qualifier in accompanying text. Figures and travel are
schematic; these are group averages, never a person's changing measured view.
Showcase frames 29, 30 and 31 show the finish, opening and halfway state.
Stamps travel for 1.3 seconds and reading signals for 1.4; estimate legs take
1.2, 1.2 and 1.0 seconds. Reference marks travel for 1.2 seconds, then their
bracket grows for 1.2, leaving a 3.4-second final hold. Stage boundaries,
shared instruction and study note retain their original wording and timing.


## Planning fallacy

`modelsPlanningFallacy` is a sixteen-second Comparison using `EXPLAIN.pageKit`
and `EXPLAIN.motion.comparison` directly. Two full-width bands share the same
0-8 day positions. In each band a forecast flag stands above the line and the
task runs below it. Each has the same neutral student, the same three past
tasks to the left of day 0 and the same new task. Only the lower student links
the past tasks to this one.

The task slides to day 0 in both bands from 0.6 to 2 seconds. From 2 to 3.8 the
lower heap of past tasks opens into a linked row pointing at day 0. Both flags
travel from 4 to 6.2 and only then show 5.5 and 7.0. From 6.4 to 10.6 the days
go by at the same rate in both bands, the leading edge marking the day; tasks turn
teal at 6.8 and 7.0. The upper task passes its flag, leaving the sole coral
bar, 1.3 days late. In the lower band a short dim about on time marks about
zero average bias. From 10.7 to 11.6 a dashed line drops from the upper
5.5 into the lower band, and from 11.6 to 13.2 an amber arrow grows from it to
the flag at 7.0; the final picture holds for 2.8
seconds. It is the forecast that shifts later, with no claim of faster work or
more precise guesses.

Parts: `title`, `stage`, `note`, `day-unit`, `past-link`, `late-gap`,
`late-gap-name`, `on-time-name`, `first-forecast-line`, `forecast-shift`; each copy `a` and `b` owns
`setting`, `student`, `past`, `past-name`, `scale`, `forecast`,
`forecast-name`, `forecast-value`, `task`, `task-name` and `finish-value`.
Results appear only when reached: finish values, both gap words and the
forecast arrow are absent before their beats, and forecast values show a
question mark until the flag lands.

A film scene can seek the linking, forecasting or work beat, or use the final
comparison with annotations hidden. Keep the student-study scope and group-mean
qualifier in accompanying text. The linked row, figures and speed are schematic;
about on time means right on average, not exact individual forecasts. Three
groups took part and two are shown. Showcase frames 32, 33 and 34 contain the
finish, opening and halfway state.


## Curse of knowledge

`modelsCurseKnowledge` is a sixteen-second Zoom using `EXPLAIN.pageKit` and
`EXPLAIN.motion.zoom` with `direct:true`. Two neutral figures sit back to back.
Each outer thought panel contains the same taps; only the tapper also has notes.
The tapping finger and a short pulse train demonstrate transmission from 0.6 to
3 seconds. The 0.6-second camera trip then opens into two large rhythm rows.
One retained playhead crosses the tapper's tune and taps from 3.6 to 6.4 seconds;
the next crosses the partner's identical knocks from 6.4 to 9.2. Nothing occupies
the partner's melody space. The camera returns from 9.2 to 9.8 seconds.

On one aligned 800-pixel percentage scale, the upper bar grows to 400 pixels
from 9.8 to 11.4 seconds, then the lower bar grows to 20 pixels while the coral
gap opens from 11.4 to 13.2. Question marks become fixed 56-pixel percentages
only on landing. The finished picture holds for 2.8 seconds.

Parts: `title`, `stage`, `note`, `tapper`, `partner`, `tapper-name`,
`partner-name`, `table`, `finger`, `tapper-thought`, `partner-thought`,
`scale-zero`, `scale-full`, `result-gap`; each result `guess` and `named` has
`name`, `track`, `bar`, `value`; each inner row `heard-tune` and `heard-taps`
has its rhythm, `name` and `playhead`. Traveling table pulses are transient and
have no advertised part. Every lasting part retains real starting geometry.

A film scene can seek the tapping, tune, knocks or percentage beat, or use the
finished picture with annotations hidden. Keep the unpublished student-study
scope and the distinction between guessed chance and songs named in accompanying
text. Tune, figures and timing are schematic. Showcase frames 35, 36 and 37
contain the finish, opening and halfway state.


## Spotlight effect

`modelsSpotlight` is a sixteen-second Zoom using `EXPLAIN.pageKit` and
`EXPLAIN.motion.zoom` with `direct:true`. One standing wearer enters a room
of four neutral people filling in forms. The shirt carries a featureless head
shape and simple hair. The camera enters the shirt for a close-up labelled
how it feels: two cones swing onto the large shirt, then the heads and eyes
on each side turn toward it. These are felt attention, not measured looking.
The camera returns to the same people with their heads down over the forms.

One 1000-pixel scale runs from x 140 to x 1140. The upper pin travels from
zero to x 600 between 8.6 and 10.8 seconds, then the lower travels to x 370
between 10.8 and 13.0. The coral bracket opens with the lower pin. Numbers
remain question marks until landing, then read 46% and 23% at 56 pixels.
They are average shares who could say who was on the shirt, not looking
counts or fractions of the four drawn people. The final picture holds for
three seconds. Showcase frames 38, 39 and 40 contain finish, opening and halfway.

Parts: `title`, `stage`, `note`, `wearer`, `shirt`, `wearer-name`,
`other-1` through `other-4`, `table`, `forms`, `others-name`, `scale`,
`scale-zero`, `scale-full`, `guess-pin`, `guess-name`, `guess-value`,
`identified-pin`, `identified-name`, `identified-value`, `result-gap`,
`felt-light`, `felt-shirt`, `left-head-1`, `left-head-2`, `right-head-1`,
`right-head-2`, `feeling-name`. Inner parts belong to the inner shot only.
Every advertised part has real geometry in the shot where it exists.

A film scene can seek the entry, spotlight, turning-head or result beat, or
use the finished outside picture with annotations hidden. Keep the study
scope and identification wording alongside it. The guess followed leaving
the real room; the retained outside drawing is context for the averages.
The light and staring faces must remain confined to the labelled felt view.

## Stroop effect

`modelsStroop` uses `EXPLAIN.pageKit` and `EXPLAIN.motion.comparison` for a
sixteen-second Comparison. The setting switches from solid squares to
color words in inks that disagree with their meanings. Each column keeps
the same ink and correct spoken answer across both rows. The three
columns are centered at x 326, 726 and 1126. Dim ink names stay fixed
under the items. From 0.6 to 2.4 seconds two amber markers move to
“blue” together. Each name lights up when its marker arrives and stays
lit. Both markers wait while the underline on the first word opens
into a separate “says red” tag.

At 4.6 seconds both markers leave “blue” as the bars start growing at
the same rate from the shared zero line at x 230. Each marker follows
its bar's fraction of the adjusted score, pausing at “red” from 47% to
53% and reaching “green” as the score appears. The squares stop at
x 736.4 around 8.6 seconds. The words continue to x 1112.4 at 11.6 seconds.
Both scores include a penalty for uncorrected errors. The coral bracket opens between the
ends from 11.6 to 13.0 seconds. The last three seconds hold the difference
of 47.0 seconds per 100 colors. Showcase frames 41, 42 and 43 give the
finish, opening and halfway state.

The annotation parts are `title`, `stage` and `note`. The specimen rows use
`squares-name`, `words-name`, `squares-blue`, `squares-red`, `squares-green`,
`words-blue`, `words-red`, `words-green` and `word-says`. The answer parts are
`squares-blue-answer`, `squares-red-answer`, `squares-green-answer`,
`words-blue-answer`, `words-red-answer` and `words-green-answer`.
The markers are `squares-marker` and `words-marker`. The scale uses
`average`, `seconds`, `squares-scale`, `words-scale` and `zero`.
`squares-time` and `words-time` begin with the fills. The `result-gap`
part begins when the bracket opens.

A film scene can seek the paired answer, the competing word or the
comparison of totals with `p` or `phase`. With `labels:false` only the
three annotations hide. Retain the context in narration or a caption.
Three examples stand for 100 items and the sheets were done separately.
The bars compare adjusted averages from the 1935 study. The marker
timing for individual items is schematic.
