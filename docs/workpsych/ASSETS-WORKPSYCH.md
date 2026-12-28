# Occupational psychology assets

Eight reusable pieces, implemented in the existing flat explainer style. This is an asset pack with review stills, not a narrated video. Each piece is registered as both `EXPLAIN.workpsych…` and `EXPLAIN.pieces.workpsych…`. The helper is `EXPLAIN.workpsychKit`.

**State:** implementation and offline command checks complete; browser appearance and artistic review remain pending. Primary-source details have not been retrieved in this offline task. In particular the selection chart visibly marks its source-table check as pending. See [FACTS-WORKPSYCH.md](FACTS-WORKPSYCH.md) for claim-level bases and simplifications.

All work is within this folder. No network, installs, browser, computer control, rendering, audio or video was used. No other pack is a dependency. The `people` and `research` packs informed the conventions; their sources are unchanged.

## Shared call and options

```js
EXPLAIN.workpsychJobDemands.draw(ctx, {ox:0, oy:0, s:1}, {
  p: FLAT.seg(t, 0, 1.2), t,
  labels: true, highlight: 'resources'
});
```

| Option | Meaning |
|---|---|
| `V={ox:0,oy:0,s:1}` | Maps the 1280×720 design into the host scene. Positive finite `s`; missing/nonpositive/nonfinite scale falls back to 1. Nonfinite offsets fall back to zero. |
| `p=1` | Clamped build progress. Cards, text, regions and data bars fade in; arrows draw on. Data values and full bar lengths do not count up through incorrect estimates. |
| `t=0` | Explicit seconds. Highlighted card accent strips and selected-bar outlines pulse; the flow marker ring pulses. No wall clock, outcome simulation, probability change or accumulating state. Most unhighlighted assets remain still at full build. |
| `alpha=1` | Whole-piece opacity, clamped 0–1. It remains a global multiplier even when a child has its own build. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Root-card ID or local component ID, array of such IDs, map `{id:0..1}`, or numeric amount for components. Root-card keys emphasize the card surface, not its descendants' text. For precise nested selections use `parts[fullId].highlight`. Highlight amounts select emphasis, not effect size or evidence strength. |
| `parts`, `only`, `except` | The complete [shared parts contract](../../PARTS.md), including independent `p`, alpha, hide, screen-pixel offsets, scale, rotation and pivot. |

Labels are 36–44 design pixels. The showcase uses scale 1. Smaller views scale the text too; the parts scene's faded overview is a diagnostic miniature. Default text fits were checked with the same approximate metrics as the existing offline kit, including text-to-text overlap and card containment. Real font layout still needs Claude's render.

Invalid numeric values use documented defaults; ordinary object options are expected. Extremely large finite coordinates/scales, malformed `parts` data, arbitrary strings and custom palettes are outside this interface. The pieces neither mutate their input options nor draw a background; the host scene supplies `FLAT.ground`.

## Pieces

All calls below are `EXPLAIN.<name>.draw(ctx, V, o)`. All accept the shared options above and include root `title` and `evidence` parts.

| File / API | Additional options and states | What it shows; limits | Showcase |
|---|---|---|---|
| `job-demands.js` / `workpsychJobDemands` | `buffer:true`; false omits the dashed moderation link and its caption. Highlight `demands`, `strain`, `resources`, `engagement`, `strain-path`, `motivation-path`, `buffer-link`. | Simplified health-impairment and motivation paths, plus possible buffering by resources. No fixed subtraction of demands from resources, individual prediction, or claim that resources cancel overload. | 0–1 |
| `burnout.js` / `workpsychBurnout` | Highlight `exhaustion`, `cynicism`, `efficacy`. Frozen `.dimensions` exposes the three teaching descriptors. | Three parallel Maslach/MBI-General Survey dimensions. Symbols have no severity scale. No staging, screening, diagnosis or burnout score. | 2–3 |
| `self-determination.js` / `workpsychSelfDetermination` | Highlight `autonomy`, `competence`, `relatedness`. Frozen `.needs` exposes descriptors. | Three psychological needs and an autonomous-motivation statement. No needs hierarchy, equal-effect assumption, personality typing or promise of productivity. | 4–5 |
| `goals.js` / `workpsychGoals` | `mode:'theory'` (default) or `'smart'`. Unknown mode uses theory. Highlight theory: `goal`, `mechanisms`, `performance`, `conditions`; SMART: `specific`, `measurable`, `assignable`, `realistic`, `time-related`. Frozen `.smart` has the original mnemonic. | Theory separates mechanisms and conditions from outcomes. SMART uses Doran's original 1981 wording, not a later variant. Neither state is an individualized goal prescription or an assurance of improvement. | 6–7 |
| `flow.js` / `workpsychFlow` | `skill:.72`, `challenge:.75`: illustrative coordinates clamped to 0–1. `marker:true`; false hides the marker. Use `parts['plot/flow-region'].highlight` for the region. | Simplified four-region challenge/skill map. No measured cutoff, diagnostic anxiety category or automatic flow calculation. Relative high/low is conceptual; no psychometric units. Arbitrary marker coordinates can overlap region text; place/review them or exclude the relevant text parts in a separately annotated host shot. Bare mode retains region names. | 8–9 |
| `psychological-safety.js` / `workpsychPsychologicalSafety` | No extra options. Use `parts['team/admit'].highlight` or the other speech-card IDs. | A team belief and three illustrative speech acts, plus coexistence with high standards. No team safety measurement, HR policy or guaranteed comfort/performance. | 10–11 |
| `selection.js` / `workpsychSelection` | Fixed estimates; no custom-data option. Highlight method IDs below. Frozen `.estimates` includes source, ID, name and correlation; `.source` is the citation. | Four selected revised mean operational validities from Sackett et al. (2022). Each bar uses `548 × r / .5` pixels on the displayed 0–.5 axis. Corrected correlations, not accuracy percentages, causal effects or individual success probabilities. No uncertainty intervals or complete ranking. Source-table verification pending. | 12–13 |
| `herzberg.js` / `workpsychHerzberg` | Highlight `hygiene` or `motivators`. | Historical proposal: distinct satisfaction and dissatisfaction continuums, with named factor examples. Dated and debated is on screen. Endpoints are conceptual, not numerical. Does not say that pay cannot motivate or that hygiene cannot contribute to satisfaction. | 14–15 |

Paths in this table are under `explain/pieces/workpsych/`. Every file has its own IIFE and documented header.

## Part hierarchy

Groups follow containment. A card owns its surface, symbol and labels; each multiline label owns `line-0`, `line-1`, etc. Title children are `title/name` and `title/basis`; evidence children are `evidence/scope` and `evidence/limit`. Labels vanish from capture when disabled; empty multiline containers may remain. No raster clipping fallback is used.

| Piece | Teacher-addressable parts |
|---|---|
| JD-R | `demands`, `strain`, `resources`, `engagement`, each with `surface`, `name`, `examples/line-0`; independent `strain-path`, `motivation-path`, optional `buffer-link`, `buffer-label/line-0` and `/line-1`. `strain` intentionally names the broad process while its card says “Exhaustion.” |
| Burnout | `exhaustion`, `cynicism`, `efficacy`, each with `surface`, `symbol`, `name`, `definition/line-0` and `/line-1`. |
| SDT | `autonomy`, `competence`, `relatedness`, with the same children; root `support` caption. |
| Goals / theory | `goal`, `mechanisms`, `performance`, `conditions`; surfaces and names belong to their cards. `mechanisms/mechanism-0..3` are attention, effort, persistence and task strategies. `goal-path` and `performance-path` are separate edges. Multiline `name` and `detail` parts own lines. |
| Goals / SMART | `specific`, `measurable`, `assignable`, `realistic`, `time-related`, each with `surface`, `letter`, `name`, `meaning`. These are alternate-state identities, not renamed theory parts. |
| Flow | `plot` owns `surface`, `challenge-heavy`, `flow-region`, `low-low`, `skill-heavy` (each owns `fill` and `name/line-*`), `skill-axis`, `challenge-axis`, `skill-name`, `skill-low`, `skill-high`, `challenge-name`, `challenge-low`, `challenge-high`. `marker` owns `ring` and `dot`. `explanation` owns its lines. |
| Safety | `team` owns `surface`, `name`, `definition`, `ask`, `admit`, `challenge`. Each speech card owns `bubble` and `words`. `standards` is separate. |
| Selection | `structured-interview`, `work-sample`, `cognitive-ability`, `unstructured-interview`, each with `bar`, `name`, `value`. `axis` owns `line`, `tick-0..5`, `value-0..5`, `name`. `revision/line-0..2` describes the downward revision. |
| Herzberg | `hygiene`, `motivators`, each with `surface`, `name`, `examples/line-*`, `axis`, `low/line-*`, `high/line-*`. |

Independent build and movement:

```js
const P = EXPLAIN.parts;
const V = {ox:0, oy:0, s:1};
const parts = P.capture(c => EXPLAIN.workpsychPsychologicalSafety.draw(c, V, {p:1}));

EXPLAIN.workpsychPsychologicalSafety.draw(ctx, V, {
  p: 0,
  only: ['team/admit'],
  parts: {'team/admit': {p:1, dx:30, dy:-20, highlight:1}}
});
```

Groups do not install an enclosing zero-progress opacity that blocks an independently built child. Each painted child resolves `EXPLAIN.parts.progress` and `hot` locally. Parent part transforms/opacity still apply normally. `only:[]` paints nothing; hiding a parent hides descendants.

The existing motion adapter can consume these native parts:

```js
EXPLAIN.motion.pullOutPart(ctx, lift, {
  id:'resources', base:{p:1,t:1.75,labels:true},
  draw:(c,o)=>EXPLAIN.workpsychJobDemands.draw(c,V,o),
  to:{x:900,y:350,scale:1.15}, shadow:false
});
```

That is a reusable API example, not a rendered or newly authored film. The parts review scene uses direct `only`/`except` transforms and needs no scratch raster surfaces.

## Review files and verification

- `scenes/_assets-workpsych.js`: 16 fully built, labelled stills; matching `assets/workpsych/showcase.json`.
- `scenes/_parts-workpsych.js`: 9 stills: JD-R, safety and selection, each outlined, exploded and pulled out; matching `assets/workpsych/parts.json`.
- Both scenes use `explain:true`, `fps:24`, `duration:frameCount/24`; durations are catalogue lengths, not explainer runtimes.
- `scripts/workpsych_check.cjs <tag>`: unique receipts; syntax/load, finite commands, scope ownership, parent/path integrity, only/except, hide/alpha, independent parent and deep-child build, scaled-parent screen translation, negative child scale/rotation, labels, highlights, time determinism, layout estimates, numerical bar consistency and all 25 review frames in forward/reverse/fresh-context orders.
- `node --expose-internals scripts/merge_audit.cjs workpsych-<tag>`: no overwrites or load errors in the combined manifest.
- `scripts/workpsych_regression.cjs <tag>`: all original-file hashes, append-only manifest semantics, all 769 previous showcase frames against the retained closeout, and two reordered pack-load checks including the 16 additions.

The exact legacy `merge_trace.cjs workpsych-first` call failed because its historical table has no `workpsych:0`. That is a tool limitation, not a render failure, and remains recorded in `review/workpsych-legacy-trace-failure.json`. See [KIT-REQUESTS.md](KIT-REQUESTS.md) for the isolated workaround and proposed tool improvement. The existing trace script was not edited. New frames are never claimed to match a nonexistent historical baseline.

The first focused receipt preserves three default text overflow failures. The next receipt, `review/workpsych-check-layout-fixed.json`, passes 56/56 checks after shorter labels and tighter card checks. These checks establish command behavior, not actual pixel bounds, watched motion, scientific source verification or creative approval. The final delivery receipt/status is in [DELIVERY.md](DELIVERY.md).


## Recency bias: workpsychRecencyBias

This addition calls EXPLAIN.pageKit directly and uses EXPLAIN.motion.comparison. The top caption, Same work, different order, identifies the one setting that puts the same four strong and eight ordinary example months early in A and late in B. Fixed outlines encode work; amber fill encodes schematic recall, with no measured fade scale. Both copies run on one clock. The full calm picture holds at 0-1.6 seconds; the shared month cursor sweeps both strips at 1.6-10.4 while older fills dim. At 10.8-13.4 two horizontal memory-based rating bars grow together from zero length, sharing one origin and identical x positions for scores 1 to 5. The numbers are drawn once below B. A stops at 3; B stops at 4, with its extension beyond A in coral. That segment shows the gap directly. The dim gap label changes in place to coral 3 vs 4 (example), on two lines, when the bars stop. The finished picture holds at 13.4-16 seconds.

Parts: title, stage, order-label, rating-label; a-name and b-name; a-month-1 through a-month-12 and b-month-1 through b-month-12; a-month-cursor and b-month-cursor; month-name-1 through month-name-12; a-rating-name and b-rating-name; a-rating-bar and b-rating-bar; rating-scale; rating-1 through rating-5; gap-label, note, recall-note. Both cursor segments are retained diagram marks, each with a real box from the opening frame. No transient token or arrival glow is advertised.

A film scene can seek this comparison, select either row's monthly work and recall, or select the rating difference. labels:false removes the title, current stage and two-line bottom note, leaving depicted labels and scales. The note's exact wording is split into two 36-pixel lines for width. Long stage wording is shortened to one line. Existing showcase frames 0-15 keep their indices and paint; appended frames 16, 17 and 18 show p=1, p=0 and p=.5. The separate parts catalogue is unchanged. Basis: R001-R012. Lab observations span minutes to days; the annual fade and ratings are illustrations, not measured effect sizes. Notes support recall without establishing the removal of bias.


## Impostor cycle: workpsychImpostor

Flow using EXPLAIN.pageKit and EXPLAIN.motion.mover directly. A smooth rounded rectangular 7-pixel clockwise loop (x 460-1200, y 190-600, 100-pixel corner radius) carries five dim arrowheads. Each station card is centred on its own track stop and masks the track beneath its opaque fill; station ticks are removed. The self token stops at the entry edge, crosses behind the card and emerges from its other edge. Success straddles the bottom run with 35 pixels of clearance above the note. Two smooth curves, 70 pixels apart along their parallel runs, split after doubt and merge before success; the outer curve is over-prepare, the inner is put it off, then rush. A 30-pixel self token goes from a new task to doubt, over-preparation and success, waits while praise approaches and deflects to luck or effort, then returns to the next task. A second lap takes the delay-and-rush route and succeeds again. The 64-pixel count reaches two; the 260-pixel illustrative feeling bar keeps its opening-level tick, never falls and rises slightly on each completed lap. The calm complete drawing exists at the opening. One object travels at a time; the finished picture holds from 13.2 to 16 seconds. Neither route has a failure outcome.

Parts: title, stage, loop-track; task-card and task-name, doubt-card and doubt-name, success-card and success-name, credit-card and credit-name; over-name, rush-name, lane-leaders; success-count-name, success-count, fraud-name, fraud-bar, note. The self token and praise pill are transient shared movers, never advertised as selectable parts. labels:false hides title, stage and note while leaving depicted names and readouts.

A film scene can seek either successful route, select the loop or isolate the illustrative readouts. The clinical model does not establish a measured sequence, questionnaire score, diagnostic status or unbreakable fate. The bibliography and I001-I012 support this addition. Showcase frames 19, 20 and 21 append p=1, p=0 and p=.5 after the unchanged existing frames; the separate parts catalogue remains unchanged.


## Social loafing: workpsychSocialLoafing

Comparison using EXPLAIN.pageKit and EXPLAIN.motion.comparison directly. One shared callback paints two identical 260-pixel young male student profiles, blindfolds, headphones, retained sound wavefronts and vertical meter bars. Only the told group differs. Both bars use the same zero baseline at y 640, 100% line at y 310 and 330-pixel full height, with 90-pixel meter outlines. At 5.0-9.6 seconds they grow from zero to 100% and 74%, with fixed-position 60-pixel amber readouts. The right-side coral bracket isolates the 26-point effort gap. Five dashed neutral profiles, 122-131 pixels tall, stand in a loose arc behind and beside B, with clear gaps and a backed label beside the group; they remain silent throughout; they brighten in order, then give one dim blue pulse. They never move toward the student or emit sound.

The complete calm drawing is present at zero, including meter outlines, zero marks, wavefronts, silent outlines and the short starting gap bracket. Two 72-pixel masking-noise waves travel into each headset at 0.6-3.0, then rest as faint hiss marks. The backed noise label sits immediately left of A's headphone and first wave. Every backing follows its measured text with eight pixels on either side. The scale name sits on the dashed 100% line on a dark backing; one zero sits at the shared baseline left end. The gap label sits below that line immediately left of the bracket, with an 11-pixel horizontal leader. It starts dim as less effort, then counts positive points in place at 9.6-11.0, reaching 26 points less effort in coral. All five partners sit below the 100% line with clear gaps; their backed label sits below the lower partners. Masking noise moves at 0.6-3.0, the believed group lights at 3.0-5.0, mouth wavefronts move at 5.0-9.2 while the meters fill through 9.6, the gap grows at 9.6-12.4, and the silent group pulses at 12.4-13.6. The final hold is 2.4 seconds. The last pulse is extended from 0.8 to 1.2 seconds for legibility. Settings, group label, gap label and study note shorten at wider fallback metrics without reducing the 36-pixel text. Study means are schematic, not a universal individual rate. Source basis: L001-L014.

Parts: title, stage, scale-name, silent-name, shared-scale, zero, noise-name; a-setting and b-setting; a-student and b-student; a-noise-1 through a-noise-2 and b-noise-1 through b-noise-2; a-shout-1 through a-shout-3 and b-shout-1 through b-shout-3; a-meter and b-meter; a-effort and b-effort; believed-1 through believed-5; effort-gap, gap-leader, gap-name, note. Wavefronts are retained schematic sound marks with real opening and final boxes, not transient tokens. All painted commands belong to named parts. labels:false removes title, stage and bottom note while leaving the depicted settings, study comparison and relative scale.

A film scene can seek the comparison, isolate either student and meter, select the five believed partners or emphasize the effort difference. Showcase frames 22, 23 and 24 append p=1, p=0 and p=.5 after the unchanged first 22 entries. The separate parts catalogue is unchanged. No real-group performance, rope result, decibel scale, workplace setting or management advice is depicted.


## Pygmalion effect: workpsychPygmalion

Flow using EXPLAIN.pageKit and EXPLAIN.motion.mover directly. The standing instructor spans 309 pixels with a 220-pixel expectation gauge overhead; identical trainees span 241 pixels. Both 56-pixel score bars share baseline y 580 and a 240-pixel range. Both start at 108 pixels; only B gains 36 pixels to 144. The single score (schematic) label is horizontal below the bars. Confidence has a separate 140-pixel horizontal gauge above B, with its name on the left. A sits slightly left to leave room for the stack immediately left of B.

The complete calm drawing is present at zero. Four dim pills start beside the instructor. Each turns amber, follows one shared crossing above A, and settles beside B with normal text. Top-first departure and bottom-first arrival keep the stacks separate; centers are 50 pixels apart at the source and 52 at B. Compact labels warmer, more feedback, harder tasks and more turns retain the research categories in the prose and reader note. Wider metrics use warmer, feedback, tasks and turns without reducing type. The roster's compact high tag has a high potential key just below the roster, with a 26-pixel leader; wider metrics shorten that key to potential; wider metrics shorten Trainee A and Trainee B to A and B.

The die moves at 0.6-1.6 seconds, tag at 1.6-2.6, expectations at 2.6-3.6, treatments at 3.6-8.4, confidence at 8.4-9.4, score at 9.4-10.6, return at 10.6-11.8, gauge pulse at 11.8-12.1 and gap at 12.1-13.4. The final hold lasts 2.6 seconds. One return track runs above the figures below the title area, clear of stacks, roster and labels. In the final beat a dashed guide extends from A's bar-top level to B. A 12-pixel coral bracket grows inside B's bar from that level to B's raised top. The backed gap caption grows from a zero-length start only in that beat; a 99-pixel leader touches the bracket; wider metrics shorten the gap to gap. Every word is horizontal; only the unlettered die rotates.

Parts: title, stage, treatment-tracks, return-track, expectation-meter, expects-name, instructor, instructor-desk, roster, roster-a-name, roster-b-name, die, roster-tag, a-trainee, b-trainee, a-name, b-name, a-score, b-score, shared-score-scale, score-name, confidence-gauge, confidence-name, score-gap, gap-name, note. Travelling pills, the tag in transit and result marker are unowned shared movers. labels:false hides title, stage and bottom note. Films can seek the single pass, isolate aligned scores or select the instructor and roster. No technique or promise of an effect is implied.

Showcase frames 25, 26 and 27 are p=1, p=0 and p=.5 after the unchanged first 25: large figures, raised B score and bracket on B; dim opening stack and equal scores; fourth pill crossing to B. The separate parts catalogue is unchanged. Basis: P001-P012 and this page's own bibliography.


## Maslow's hierarchy of needs: workpsychMaslow

Transformation using EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. Five 76-pixel stepped bands become five equal 560-pixel tracks in 72-pixel rows on a 76-pixel pitch, retaining the same bottom-to-top order: Physiological, Safety, Love and belonging, Esteem, Self-actualization. The opening widths are 900, 785, 670, 555 and 440 pixels. Complete names use 36-pixel type; fixed 56-pixel readouts reserve the full popular 100% width. At wider fallback metrics the top band grows to fit its complete name and full names sit above longer, shallower tracks within the same row slots. No text is reduced in size.

All five empty bands, their names and numbers, four locks, the popular-version caption, One average person and the low well-being meter exist at zero. Four bands fill successively at 0.6-4.6 seconds; the fifth stays empty and locked. At 4.6-6.2 each band's left edge first withdraws past its stationary name; only then does its name move into the left column, with a clear gap to the band. Existing locks unfold into terminal caps. At 6.2-9.2 all five levels move together to Maslow's own illustrative 85, 70, 50, 40 and 10 per cent. Former full levels begin this beat at 99, so no full row is labelled as his illustration. Its tag says Maslow's illustration, 1943 (not data).

Two transient amber tokens depart from the right ends of the Love and belonging and Esteem fills at 9.2-10.2 and 11.2-12.3 seconds. They have no resting or retained arrival state. Each is 90 pixels wide, starting 64 pixels tall with normal metrics; it flattens to 16 pixels to pass between the fixed readouts, then is absorbed at the meter edge. At wider metrics it begins 26 pixels tall inside the shallower track. The separate 110-by-300-pixel meter rises at 10.2-11.2 and 12.3-13.4, adding 112 pixels per schematic step above its initial 32-pixel fill. Its moving fill is amber and settles teal. Beneath the meter its own labels say well-being and (2011 study); the percentages have their own heading, need met. Bar percentages stay unchanged during these study beats; the two steps show associations, not measured or causal increments. The finished picture holds for 2.6 seconds.

The title remains at (64,72), the current stage at y 124. The illustration tag and One average person share the lower caption line; the full historical note is at y 608. Wider fallback metrics separate the captions, retain every full need name, and use the compact historical note at y 654. Every painted element stays within 1280 by 720. The normal fitted view is about 0.97, preserving nearly the full design size.

Parts: title, stage, source-name, person-name, need-0 through need-4, name-0 through name-4, value-0 through value-4, wellbeing-meter, wellbeing-name, wellbeing-study, need-met-name, note. All lasting paint belongs to those 24 named parts. Shared movers are unowned and transient; none is selectable. labels:false removes title, stage and bottom note; depicted names, percentages and source qualifications remain. No other motivation-theory piece is called.

A film scene can seek the conversion, isolate the five need bands, emphasize their illustrative percentages or select the separate well-being meter. Showcase frames 28, 29 and 30 are p=1, p=0 and p=.5 after the unchanged first 28 entries: full-width partial tracks and the raised solid meter; the strongly stepped empty popular pyramid; all five percentages changing together. The separate parts catalogue is unchanged. Basis: M001-M012 and this page's own bibliography. No advice, universal order, measured bar data or completion of a person is implied.


## Forming, storming, norming, performing: workpsychTeamStages

Transformation using EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. Five identical 134-pixel neutral figures surround one six-block task. The same five 10-pixel relationship bands change from short stubs, through dependence on the top-centre leader, to crossed links and then a ring. The wall's solid bottom row, three empty slots above it and three matching blocks held by the leader and two members are all present at zero. No figure is hostile; no percentages or time scale appear.

Members' bands reach the leader at 0.6-1.8 seconds; the leader's band reaches the work at 1.8-2.8. Band ends swing to other members at 2.8-4.2, an uneven tangle drawn in front of the wall that trembles while it pulls; a taut band then drags an existing block out, tilted, at 4.2-5.6. The bands uncross into one ring at 5.6-6.8; only then does the crooked block return at 6.8-8.0. Three retained blocks complete the wall one at a time at 8.0-11.2, about 1.07 seconds each. This is a schematic account of Tuckman's model, not a measured effect or universal order.

Four chips share the y 635 word baseline. One small blue stub belongs to the forming chip from the opening picture. At 11.2-12.6 it grows in coral over storming to norming; at 12.6-13.2 storming's existing outline separates into dashes. No line crosses a word. The last 2.8 seconds hold the complete wall, the five-person ring and the optional bypass. The stage names only the current beat. Wider text metrics expand chips without shrinking words and use the compact title Tuckman's four stages and a compact 1965 therapy-group note. labels:false hides title, stage and note while retaining leader and chip names.

Parts: title, stage, person-0 through person-4, leader-name, line-0 through line-4, wall-0 through wall-2, slot-0 through slot-2, work-block-0 through work-block-2, chip-0 through chip-3, chip-name-0 through chip-name-3, bypass, note. All geometry is lasting and seekable, including blocks before, during and after their travel; no transient token is advertised. A film can seek a relationship change, select the shared work, or emphasize the optional storming bypass. No other piece or pack helper is called.

Showcase frames 31, 32 and 33 append p=1, p=0 and p=.5 after the unchanged first 31 entries. They show the finished wall and bypass; the calm short stubs and half-built work; and the settled ring with the first delivery beginning. Basis: T001-T011 and this page's own bibliography. Tests disagree; no advice or universal team-development rule is implied.


## Bad news at work: workpsychBadNews

Flow using EXPLAIN.pageKit and EXPLAIN.motion.mover and moverPoint directly. Two identical neutral figures about 200 pixels tall stand beside a clear route. Two notes at least 230 by 84 pixels carry good news and bad news at 36 pixels. The good note travels from the employee to the open tray at 0.6-3.0 seconds; the bad note travels about one third of that distance at 3.0-4.8. The retained empty thought outline expands at 4.8-6.4 and acquires How will I look?; the bad note returns to the desk at 6.4-8.4, gaining a coral edge. The boss has the same shape and size as the employee, without a facial expression or dominant furniture.

A thin divider and an independent question separate the invented scene from the 2003 interview sample. Forty distinct neutral figures occupy two rows of 20 on a 34-pixel pitch. Exactly 34 brighten evenly in sequence at 8.6-13.2; six stay dim. The 64-pixel count remains ? until the last lands, then reads 34 of 40; at least once stays beside it from the beginning. The last 2.8 seconds hold the delivered good note, the returned bad note, the thought and the exact count. Student reporting delays appear only in prose.

Parts: title, stage, employee, employee-name, boss, boss-name, desk, path, tray, thought, study-divider, study-question, interview-person-1 through interview-person-40, study-count, study-qualifier and note. Shared notes are unowned movers at rest and in transit, never advertised as selectable transient parts. All other commands belong to lasting named parts. labels:false hides title, stage and note; depicted words and the study qualifier remain. Wider text metrics expand the notes and thought without reducing type, and shorten long annotations where necessary.

A film scene can seek the outward journey, the thought before the return, or the final count; it can select either neutral figure, the thought or the separate interview strip. This is an example of a possible reason for withholding, not a measured workplace journey or a management technique. Showcase frames 34, 35 and 36 append p=1, p=0 and p=.5 after the unchanged first 34 entries. Basis: S001-S010 and this page's own bibliography.


## Ideas in a group and alone: workpsychGroupIdeas

Flow using EXPLAIN.pageKit and EXPLAIN.motion.mover and moverPoint directly. Four identical neutral head-and-shoulder figures occupy each of two equal panels. All eight keep a 92 by 56 pixel ready card. One shared table and one wall opening serve the group; thin room partitions and four openings serve the four people alone. Three cards pass through the shared opening one at a time at 0.6-4.2 seconds. Four pass together through separate openings in three successive 1.2-second trips at 4.2-7.8. This simultaneous comparison is essential to the mechanism. The cards are a pattern, not a count of ideas.

Outlined landing places are present from the opening frame. Each arrival fills a distinct place and stays there; the smaller shelf cards remain separate, three on the left and twelve on the right. Shared movers are unowned transient ink. No ready card or figure vanishes. Two equal empty outlines start at x 64. The group fill grows to 560 pixels at 7.8-10.2 seconds; the alone fill grows to 1060 pixels at 10.2-13.0, with its extra 500 pixels coral. Both use 10 pixels per different idea from zero. The totals remain ? until the true values land. The lower 106 is directly below different ideas, four lists combined. Its redundant alone: prefix is omitted only under wider font metrics. The last three seconds hold the result.

Parts: title, stage, group-name, alone-name, group-person-1 through group-person-4, alone-person-1 through alone-person-4, group-ready-1 through group-ready-4, alone-ready-1 through alone-ready-4, group-wall, alone-wall, shared-table, separate-rooms, group-shelf, alone-shelf, group-landed-1 through group-landed-3, alone-landed-1-1 through alone-landed-4-3, group-bar-name, alone-bar-name, group-bar, alone-bar, extra-ideas, group-total, alone-total and note. All shelf cards own lasting outlines, including their empty state. The coral difference gets a thicker stroke when selected. labels:false hides title, stage and note while retaining depicted words and results.

A film scene can seek the shared opening, the parallel passage or the common-scale results, and select either group of figures, its opening, shelves or bars. Showcase frames 37, 38 and 39 append p=1, p=0 and p=.5 after the unchanged first 37 entries. Basis: G001-G009 and this page's own two bibliography entries. Student averages from three groups of four in each condition are not promises about workplace meetings or measures of selecting and implementing ideas.


## Losing your place in seven steps (workpsychInterruptions)

This 16-second Flow uses EXPLAIN.pageKit and EXPLAIN.motion.mover and moverPoint. A 96-pixel disc settles above U and moves to N and R from 0.6 to 4.2 seconds. Used tiles keep a quiet underline. A dim lower card edge rises over the letter and digit at 4.2-5.2. The marker waits above R while the copies of v and y descend separately at 5.2-6.3 and 6.3-7.4. The card drops at 7.6-8.6. The disc travels straight to V at 8.6-10.0. A alone gains the coral border and skipped tag.

Two bars grow from one upright zero line at 10.4-11.8 and 12.0-13.2 seconds. Each bar owns its half of the line from the start and its number on landing. The rows have no outlines. The shared unit is 14 pixels where space allows. Wider type moves both origins together and reduces both lengths in proportion. The 23-unit coral extension on the upper bar appears when both rates have landed. Hold the answer for 2.8 seconds.

The named parts are title, stage, loop, step-U, step-N, step-R, step-A, step-V, step-E, step-L, screen-name, display, copy, rate-heading, first-name, first-rate, later-name, later-rate and note. The fixed screen-name label and the display share a reader group. The disc, its pointer and letters in flight are unowned. The card owns the settled copies and the moving lines. Selecting A thickens its border and leader. Selecting the first rate thickens its coral extension. With labels:false only the title, stage and note hide.

A film scene can seek the two copies, isolate the order with the loop and seven tiles, or select each bar with its row name. The skip is illustrative. Both rates are averages per thousand tries in Experiment 2. The lower result is the mean per position across steps two through five. Showcase frames 40, 41 and 42 use p=1, p=0 and p=.5. See N001-N009 and N-ATH14.
