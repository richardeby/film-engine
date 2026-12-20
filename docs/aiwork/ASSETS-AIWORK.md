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
