# AI and work: reusable explanatory drawings

Two public pieces, one small helper and six showcase frames. The pack answers two questions through Flow and Zoom. The two-piece scope uses these two types, as specified for this pack.

## Loading and API

Load the shared engine kit, then the aiwork manifest entries in order: the helper, interview and job-exposure pieces. The helper exports `EXPLAIN.aiworkKit`; pieces register through `EXPLAIN.kit.register` with the prefix `aiw`.

```js
EXPLAIN.aiwInterview.draw(ctx, {ox:0,oy:0,s:1}, {p:1,labels:true});
EXPLAIN.aiwJobExposure.draw(ctx, {ox:0,oy:0,s:1}, {p:.5,highlight:'task-4'});
```

Both accept p (default 1), phase (optional progress alias), alpha (default 1), labels (default true), highlight, parts, only and except. Time is 16*p seconds; t is accepted but does not drive playback. Seek order does not matter. Turning labels off hides title, stage and the optional note while depicted words and numbers stay.

Design size is 1280 by 720, minimum type 36 pixels, title 44 pixels. Colours come exclusively from FLAT.C. Pieces paint no background. Shared direct zoom paints its own camera card. Every persistent mark belongs to a named part; shared movers and arrival emphasis are transient unowned ink.

## Interview: aiwInterview

Five stations show HireVue's documented pipeline. At 1.2-3.2 seconds speech travels to the transcript; its placeholders become the example words. At 3.8-5.8 the words travel to one skill model. Its five-step meter lights three steps during 6-8. At 8.6-10.6 the fictional 3-of-5 score travels to the report. At 11.2-13.2 the report reaches the recruiter and the human-decision chip lights. The completed system holds through 16 seconds. No face, tone or background scoring is attributed to HireVue.

Parts: title, stage, skill-name; answer-name, transcript-name, skill-model-name, report-name, recruiter-name; answer, transcript, skill-model, report, recruiter; route, not-scored, decision. Tokens and arrival outlines are not selectable parts.

The example answer and score do not represent an applicant or a computed vendor score. A lit human chip is not an offer or rejection. Five stations compress transcription and scoring internals; only one of 19 competencies is depicted. Factual basis: W001-W010.

## Job exposure: aiwJobExposure

The outer job card remains the same shape. The shared direct zoom enters at 1-2.5 seconds and settles through 2.8. Eight 1.2-second tests occupy 2.8-12.4. Each shared arrival outline tests one tile; its question mark changes to E1 or E0 when the test finishes. The tally counts only E1 tiles. The camera exits at 12.6-14.5 and the completed three-of-eight bar holds to 16 seconds. Camera and task testing never run together.

Outer parts: job, legend, meaning, title, stage, note. Inside parts: test-question, task-1 through task-8, count. The camera reveals inner parts; all eight neutral tiles are already present on arrival. Part availability follows the camera's visible scene. The final outer part set equals the opening set.

All task assignments are fictional. The full rubric also includes E2, explained in prose. Equal bar segments count example tasks rather than their duration or importance. Capability estimates and employment outcomes stay separate. Factual basis: W011-W020.

## Showcase

The showcase scene draws each piece at p=1 (frames 0-1), p=0 (2-3), and p=.5 (4-5). The frame list names those six pictures. The fact ledger provides the bibliography, conventions and per-page claim tables. Command checks establish deterministic geometry and ownership; rendered appearance and watched playback require separate inspection.


## Forward-deployed engineer: aiwForwardDeployed

A third piece uses EXPLAIN.pageKit directly and EXPLAIN.motion.transformation. The four retained states show one example customer workflow: embed and find the manual billing step (0-3 seconds); reshape it into an AI system and grow its two connections sequentially (3-6); light five example tests, then change prototype to in production (6.5-10); light the retained system-to-company connector (10.5-11.2), fill the existing reusable slot (11.2-13.05), then light the gaps line (13.05-13.5). The completed picture holds through 16 seconds. A custom reading clock supplies long holds and sequential substeps to the shared component; no private motion helper is used.

Parts: title, stage, customer, customer-name, example, requests, requests-name, done, done-name, input-link, output-link, system, system-name, human-check, status, test-1 through test-5, tests-name, fde, fde-name, company, company-name, product-team, reusable, reusable-name, gaps, note, limits. All persistent paint is owned. The 209-pixel FDE stands inside the customer's right edge with visible arms and a 64 by 60 blue lanyard badge marked AI in white; company owns its static overhead employment line and fde-name includes employed by. The narrower system and shifted Done card leave room for the figure. The 105-pixel seated person and desk become a small human check beside model and tools chips, all retained within system. The reusable part owns the dim dashed system-to-slot connector, routed below the FDE's feet, and the initially empty slot. Existing part IDs are retained.

A film scene can place this piece beside a customer story, seek its build progress, select the real-system connections or tests, and end on the production system plus the reusable piece. labels:false removes title, stage and the two-line note while depicted words remain. The existing showcase frames 0-5 retain their indices; frames 6, 7 and 8 append this piece at p=1, p=0 and p=.5. Factual basis: W021-W032.


## Goodhart's law: aiwGoodhart

Shared EXPLAIN.pageKit and EXPLAIN.motion.comparison draw two stacked copies of one invented AI-helper example. The only changed setting is whether the score is watched or targeted. Both 720-by-170-pixel charts share x=140-860 and an effort caption beneath B's axis. Score is solid blue; real goal is dashed teal, both 6 pixels wide with endpoint names. A common effort coordinate extends all four lines from retained opening stubs. During 0.6-4 seconds they rise together; 4-7.5 increases B's score faster while its goal still improves; 7.5-11 flattens then lowers B's goal; 11-13 completes the split. All drawing holds from 13-16 seconds. A retained 57-pixel amber arrow follows B's score endpoint. The coral band and adjacent gap label emphasize its widening shortfall; the label starts dim. No peak or gap value is asserted. Sixty-pixel readouts share example units across both copies in a separate right-hand column.

Parts: title, stage, example, units; a-setting, a-axes, a-score, a-goal, a-score-name, a-goal-name, a-name-links, a-score-readout-name, a-score-readout, a-goal-readout-name, a-goal-readout; the same eleven b- parts; gap, gap-name, pressure, effort, note. Every persistent mark has a named owner. labels:false hides title, stage and the one-line note with its source; line names, gap name, example and units remain depicted content. The note and copy-setting names use shorter one-line wording when the font is wider.

A film scene can seek either the opening stubs, the improving phase or the final divergence, or select the target setting, pressure arrow or gap. Example values, peak location and teaching seconds are invented; these curves are not laboratory observations. Showcase frames 9, 10 and 11 append p=1, p=0 and p=.5 respectively; frames 0-8 retain their order. Factual basis: G001-G014.


## Automation bias: aiwAutomationBias

Shared EXPLAIN.pageKit and EXPLAIN.motion.mover draw four schematic cases around one attentive seated person. The aid sends a cue at 0.6-1.7 seconds; the independent evidence check follows at 1.7-2.7; a right decision lands at 2.7-3.8. A second cue travels at 3.8-4.9 and its right decision lands at 4.9-6, with no check. The retained evidence needle moves to stop at 6-7 using shared transformation; a wrong go cue travels at 7-8.1 and reaches the decisions tray as a cross at 8.1-9.2. The needle moves farther into the problem zone at 9.2-10.2; the aid sends nothing. The named problem passes beside the person's right side into missed at 10.2-11.6, without a painted wire. One slow shared transformation traces the full unconsulted check track in amber at 11.8-13.2 without sending a check token. The finished picture holds at 13.2-16.

Parts: title, stage, aid-channel, check-channel, check-name, decision-channel, aid, aid-name, aid-cue, person, desk, evidence, evidence-name, stop-name, go-name, evidence-needle, problem-origin, problem-name, decisions, decisions-name, missed-slot, right-name, right-count, wrong-name, wrong-count, missed-name, missed-count, note. Every permanent mark is named; traveling tokens and the brief amber track trace are unowned shared motion ink. The 230-pixel seated figure stays attentive. Three 38-pixel cue tokens start in the aid; a 30-pixel check starts beside the evidence; a fourth-case problem token starts below the evidence beside its problem label. A single 7-pixel drop below the desk replaces the branching routes; decisions descend along it, slide across the clear lane above the tray and settle in their compartments. Right decisions become two separated ticks, the followed wrong cue becomes one cross, and the missed problem settles separately. Sixty-four-pixel counts change in place. The aid readout changes from go to no cue in 36-pixel text when it falls silent. Omission never receives an all-clear symbol. The 7-pixel check track is dim and dashed when unused, solid amber during the first check; the final 7-pixel amber trace travels its full length before returning to dim dashes. Evidence remains readable, valid and available throughout.

A film scene can seek any case, select the evidence needle or unconsulted check, and end on the separate commission and omission outcomes. labels:false hides title, stage and the bottom schematic note; depicted content stays. These four examples are not study rates. No action advice, real product or clinical scenario is shown. Showcase frames 12, 13 and 14 append p=1, p=0 and p=.5; frames 0-11 keep their indices and commands. Factual basis: A001-A015.


## Does AI make workers more productive? aiwProductivity

Shared EXPLAIN.pageKit and EXPLAIN.motion.zoom in direct page mode draw a schematic chart, then open the new-agent chat point. The plot is 400 design pixels tall, with a visible zero baseline. At zero months the without-tool height is 200 pixels and the with-tool height 260 pixels, a 30 percent increase; at two months the corresponding heights are 216 and 273 pixels, at six-plus 273 and 306. Both rise to 400 pixels at 12+, so the gap is widest for the newest agents and only narrows. The dashed level joins two months with the tool to six-plus months without at exactly the same height. These are constructed proportions, not measured output levels or fitted tenure curves. Only the zero baseline and the four month ticks are numbered. Short leaders attach the labels beside their objects.

Sequential tracers follow without-tool at 0.6-1.9 seconds and with-tool at 1.9-3.3. The 3.4-4 camera trip opens an example chat. Four 220 by 56 pixel past-chat cards, the first two with brighter fills and six-pixel outlines for extra top-agent training weight, feed a 40-pixel bundle at 4-5.4. The suggestion is one short line, Try export settings. The same card moves down into the human's reply box at 5.4-6.8; Try changes to Use in place at 6.4. The approximately 194-pixel person sends that edited card upward at 6.8-8.0. The resolved check lights and a 120-pixel timer ring stops far short of its marked longer reference; the result stays until 8.4. The camera returns at 8.4-9. The 60-pixel early-tenure bracket grows at 9-10.2, beside about +30%; the 2-to-6+ level trace extends at 10.2-11.4. A marker reaches the meeting point beside no clear gain at 11.4-12.4. The average has only a dim label and baseline until 12.4, then counts to +15% in 64-pixel amber type through 13.4 with a retained underline. The final count returns to neutral while the single coral gap remains emphasized. The chart holds until 16 seconds.

Parts: new-agent-point, axes, measure-name, zero-level, months-name, without-tool, with-tool, with-name, without-name, line-name-links, new-agent-name, new-agent-link, new-agent-gap, gap-name, gap-link, tenure-match, experienced-name, experienced-link, experience-marker, average, average-name, past-name, top-agents-name, past-trail, customer-message, customer-name, customer-words, suggestion-slot, reply-box, reply-name, human-agent, agent-name, reply-card, reply-heading, reply-words, suggestion-fill, resolved-check, resolved-name, chat-timer, timer-name, month-0, month-1, month-2, month-3, past-chat-1, past-chat-2, past-chat-3, past-chat-4, title, stage, note.

A film can seek the whole chart, the human edit, the sent reply or the final uneven-gain picture and select its retained lines, source cards, reply, timer or gap. Transient source bundles and line tracers use shared unowned movers. labels:false hides title, stage and the bottom schematic note while depicted content remains. The chart is not a universal productivity curve or a forecast. Showcase frames 15, 16 and 17 show p=1, p=0 and p=.5 with these proportions and the larger human-edited chat; existing frames 0-14 retain their commands and order. Factual basis: Q001-Q014, published 2025 support-desk results with separately dated developer and consultant limits.


## Does relying on AI weaken your skills? aiwCognitiveOffloading

Shared EXPLAIN.pageKit and EXPLAIN.motion.zoom in direct page mode draw three large classroom columns across the frame. Each approximately 140-pixel student sits over a filled practice bar and outlined test bar. All six bars share one zero baseline and 300/227 design pixels per index unit, so the tallest bar reaches 300 pixels. Practice bars grow sequentially at 0.6-4 seconds to 100, 148 and 227. Each 58-pixel numeric result stays directly above its own bar, amber while counting; starting values are small, dim and attached to their zero-height slots. The axis caption is index: no AI = 100. The single-line outlined-bar legend reads test: no AI, paper, same session. The sample note is unchanged. Each condition uses its own no-AI mean, not raw grades.

The camera enters at 4-4.6 seconds. Two 372-by-390-pixel sheets fill the inside; each has three empty working guides and an answer slot. The speech bubbles beside them are labelled standard chatbot and hint tutor. A 110-by-94-pixel answer card starts inside the chatbot bubble and travels down at 4.6-5.7, then crosses straight into its answer box at 5.7-6.8, bypassing the working lines. The nearby explanation remains attributed to the authors. A 104-pixel hint leaves the tutor bubble and reaches the student's hand at 6.8-7.8. The pencil writes three lines and then an answer in one continuous 1.2-second action through 9 seconds. The camera returns at 9-9.6.

The outlined test bars grow at 9.6-10.8, 10.8-12 and 12-13.2 seconds, to 100, 83 and a qualitative equal-height stand-in labelled about the same. Their values also sit above their own bars. The coral 17% lower label never counts: it is dim from the opening and brightens beside the chatbot bar when that bar lands at 83. Its short leader meets the fixed 17-index bracket. The completed picture holds at 13.2-16. No change over later time is implied.

Parts: scale-name, scale, tick-0, tick-100, tick-200, none-name, none-student, none-desk, none-paper, none-practice-bar, none-practice-value, none-test-bar, none-test-value, chat-name, chat-student, chat-desk, chat-paper, chat-bubble, chat-bubble-name, chat-practice-bar, chat-practice-value, chat-test-bar, chat-test-value, tutor-name, tutor-student, tutor-desk, tutor-paper, tutor-bubble, tutor-bubble-name, tutor-practice-bar, tutor-practice-value, tutor-test-bar, tutor-test-value, chat-test-gap, chat-gap-value, practice-key, practice-name, test-key, test-name, title, stage, note, chat-inside-name, chat-source, chat-sheet, chat-working-1, chat-working-2, chat-working-3, chat-answer-box, tutor-inside-name, tutor-source, tutor-sheet, tutor-working-1, tutor-working-2, tutor-working-3, tutor-answer-box, authors-name, example-name, copied-answer, hint-token, tutor-hand, pencil, tutor-answer.

A film can seek the complete bar pairs, either large practice sheet, copied answer, hint, writing or the final 17% lower result, and select the retained bars, sources, tokens, working lines or pencil. The answer card and hint remain at their settled positions; no disappearing token is advertised as a part. labels:false hides title, stage and the sample note while depicted content stays. Figures, letters, line count, sizes and teaching seconds are schematic. The tutor's test height means statistically indistinguishable, not an exact result of 100. Showcase frames 18, 19 and 20 show the enlarged final, opening and middle pictures at p=1, p=0 and p=.5; frames 0-17 retain their indices, entries and commands. Factual basis: O001-O013.


## What is the jagged frontier of AI? aiwJaggedFrontier

Shared EXPLAIN.pageKit and EXPLAIN.motion.zoom in direct page mode connect an illustrative jagged reach to a large schematic brand case. Five equal 210-by-100 task cards share a baseline. The reach starts flat below them and rises in two shared morphs at 0.6-2.6 seconds, peaked above four cards and dipping under the brand case. Two separate result panels keep different measures apart: four kinds of task, with AI, show 12.2% more done and 25.1% faster, while the brand case shows shares giving the right answer. The two large left values land after one-second underline fills at 2.6-4.6.

The camera enters at 4.6-5.2. Interview notes with one marked line and a spreadsheet with Brand A tallest stand across the top. Below them are two lanes: a person alone at the left, a person with a plain AI panel at the right, each with one answer slot. At 5.2-6.2 a copy of the marked note travels down to the person alone; at 6.2-7.2 that answer turns over from Brand A to Brand B, right. At 7.2-8.3 one transient bundle marked both files goes into the AI panel; at 8.3-9.4 its answer, Brand A, comes down to the second slot, wrong. The two paths are illustrative, not all participants. The case actually has three brands; the picture isolates two invented names.

The camera returns at 10-10.6. Three bars grow one after another for one second each to 84.5%, 70.6% and 60% on the same 0-100% tracks. Their 56-pixel numbers appear only on arrival. Every bar ends at its own value; a dashed line carries the no-AI level down and a coral bracket spans the gap to it, never as fill. Most people with AI still answered correctly. The completed picture holds at 13.6-16. The bottom note dates one firm to spring 2023 and states that this case was picked because AI fails it.

Parts: reach, reach-name, task-0 to task-4, task-name-0 to task-name-4, inside-panel, inside-name, done-result, done-name, speed-result, speed-name, case-panel, case-name, none-, ai- and lesson- each with bar, bar-name and value, no-ai-level, interviews, interviews-name, spreadsheet, spreadsheet-name, data-A-name, data-B-name, lane-line, none-person, none-person-name, ai-person, ai-person-name, ai-panel, ai-panel-name, none-slot, ai-slot, marked-note, none-answer, none-verdict, ai-answer, ai-verdict, title, stage, note.

A film may seek the outside reach, either result panel, the full case, the marked note or either answer. The input bundle is shared unowned transient ink. labels:false hides the title, stage and bottom note while depicted text remains. All lengths, lines in the notes, individual answers and timing are schematic. This is not a fixed boundary or an estimate of how often people meet outside tasks. Showcase frames 21, 22 and 23 append p=1, p=0 and p=.5; frames 0-20 retain their order and commands. Factual basis: J001-J011.


## Does AI make people less creative? aiwIdeaSpread

Shared EXPLAIN.pageKit and EXPLAIN.motion.transformation retain ten 150-by-86 story cards. Each keeps its original palette color and two writing lines. A plain central AI ideas card turns amber at 0.6 seconds. Two five-strip waves travel with shared unowned movers at 0.6-1.9 and 1.9-3.2 seconds; each lands in its story's existing bottom groove. The lines then extend in a staggered collective writing action at 3.2-6.2 seconds. People write the stories; AI offers ideas only.

At 6.2-9.4 seconds all ten centres move to 0.84 of their starting distance from the middle, without scaling the cards. The original outline stays; a second retained outline contracts around them and turns amber. At 9.4-11.1 seconds the first zero-based novelty bar fills to 600 design pixels, then the second fills to 648 at 11.1-12.8. Both start at x=420, at six pixels per normalized rating unit. The last 48 pixels are amber. The sole result changes from a question mark to +8% only on landing, in 56-pixel type. The final picture holds at 12.8-16 seconds.

Parts: title, stage, old-spread, current-spread, distance-key, ai-source, ai-name, story-0 through story-9, without-bar, without-name, with-bar, with-name, rating-gain, note. Each card owns its original lines and permanent idea groove; flying strips are transient and unowned. labels:false hides title, stage and the bottom note, preserving depicted words and the result. A film can seek the initial spread, arriving ideas, modest contraction or final bars and select any retained story, outline, source or rating. Positions, sizes and teaching seconds are schematic; different people wrote in the study's groups. The bottom note keeps the opposing experiment in plain sight. Showcase frames 24, 25 and 26 append p=1, p=0 and p=.5, retaining frames 0-23. Factual basis: D001-D009.


## Are people and AI better together than alone? aiwHumanAi

Shared EXPLAIN.pageKit and EXPLAIN.motion.comparison run two copies of one layout; the one setting is which task. Each copy has an AI panel, a neutral person, the item to judge and two slips. The AI's answer and then notes on where it often fails travel to the slips at 0.6-2.1 and 2.1-3.6 seconds in both copies. On one scale from 50% to 100% (x=430 to 1190, 15.2 pixels a point) square markers show AI alone, dots show people alone and a ring shows the pair. The bird ring slides from 81% to 90% at 3.6-6.6, the write-up ring from 55% to 69% at 6.6-9.6. A teal bar marks the bird gain at 9.8-11.3; a coral bar marks the 4-point shortfall at 11.3-12.8. The picture holds from 12.8.

Parts: title, stage, note, divider; for birds- and fakes-: task, ai, ai-word, person, item, answer, notes, scale, low, high, ai-score, ai-value, people-score, people-value, pair-score, pair-value, gap.

A film can scrub either ring, or select any marker, slip, person or gap. Travelling slips are unowned shared mover ink; the filled slips stay. labels:false hides title, stage and note; keep the note's condition in any narration. Positions are data; figures are schematic. Showcase frames 27-29 are p=1, p=0 and p=0.5. Factual basis: T001-T010.


## Does predictive text change the words people write? aiwPredictiveText

Zoom in direct page mode uses EXPLAIN.pageKit and EXPLAIN.motion.zoom. Each card draws one rounded border and leaves a word space before its blank. Both start with the same three guesses. The upper keys have solid edges. Three dim key outlines show through the lower cover from the first frame. The camera enters the upper card at 0.6-1.2 seconds. An amber line traces the set at 1.2-3.8 with 26 pixels of space on each side. A shared mover carries a copy of street to the gap at 3.8-5.2, with an arrival outline through 5.4. The original stays linked. The camera slides to the lower card through 6.4. Six 0.35-second steps spell avenue by 8.5 under a closed cover. At 8.8-10.05 the cover slides up for the viewer. Dashed edges and dimmer lettering keep the hidden guesses distinct through the return at 10.6-11.2 and the final hold.

One thin upright line marks zero at x=240 from the opening. At 11.2-13.4 the bars grow together from it at 120 pixels per word with no enclosing tracks or end marks. The 56-pixel means land in a common column as each bar stops. Coral spans just the extra 136.8 pixels on the lower bar. The end holds through 16 seconds. The example and timing are schematic. Only the bar lengths encode the reported mean counts.

Parts shared by both rows, each prefixed with shown- or hidden-, are card, name, road, street, bridge, tag, caption, gap, bar-name and bar. The other parts are shown-outline, shown-link, hidden-cover, hidden-outside, measure, zero, title, stage and note. The cover owns the three wordless outlines. Each gap owns its completed word. The reader group for measure includes zero. Each bar appears as it grows and owns its number. The flying word and arrival emphasis are transient. A film can seek the outline, the linked word, the covered gap, the viewer's reveal or the final difference. Keep the example and sample size clear when using labels:false, which hides title, stage and note. Showcase frames 30-32 are p=1, p=0 and p=0.5. Factual basis P001-P010.
