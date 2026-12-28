# Hiring and interviews: reusable explainer assets

Eleven simple diagrams, one shared helper and eleven showcase stills. This pack covers interviewing practice and the recruiting process.

## Files and loading

- `explain/pieces/hiring/_helpers.js`: pack-local drawing helpers, loaded first.
- `explain/pieces/hiring/structured.js`: `EXPLAIN.hiringStructured`.
- `explain/pieces/hiring/question-types.js`: `EXPLAIN.hiringQuestionTypes`.
- `explain/pieces/hiring/star.js`: `EXPLAIN.hiringStar`.
- `explain/pieces/hiring/halo.js`: `EXPLAIN.hiringHalo`.
- `explain/pieces/hiring/similar-to-me.js`: `EXPLAIN.hiringSimilarToMe`.
- `explain/pieces/hiring/scorecard.js`: `EXPLAIN.hiringScorecard`.
- `explain/pieces/hiring/ats.js`: `EXPLAIN.hiringAts`.
- `explain/pieces/hiring/sourcing.js`: `EXPLAIN.hiringSourcing`.
- `explain/pieces/hiring/pipeline.js`: `EXPLAIN.hiringPipeline`.
- `explain/pieces/hiring/time-to-hire.js`: `EXPLAIN.hiringTimeToHire`.
- `explain/pieces/hiring/adverse-impact.js`: `EXPLAIN.hiringAdverseImpact`.
- `scenes/_assets-hiring.js` and `assets/hiring/showcase.json`: matched contact-sheet frames 0-10.
- `FACTS-HIRING.md`: fixed claim ledger, bibliography, examples and explicit simplifications.

## Shared calling convention

```js
EXPLAIN.hiringHalo.draw(ctx, {ox:0, oy:0, s:1}, {p:1, t:4, alpha:1, labels:true, highlight:"communication"});
```

| Option | Meaning |
|---|---|
| p | Build opacity from 0 to 1, default 1; zero paints nothing unless a part is independently built. |
| t | Finite seconds, default zero; state is derived from time without history. Negative time uses the opening state. |
| alpha | Overall opacity from 0 to 1, default 1. |
| labels | False hides titles and explanatory notes; depicted names, questions, answers and ratings remain. A list behaves as true. |
| highlight | Part ID, zero-based index or intensity map; the parts API also supports independent transforms and highlights. |

Each piece is an IIFE registered in EXPLAIN and EXPLAIN.pieces through parts.attach. Named parts own every painted command, and highlights change their paint commands. The default view is identity. Drawings use the 1280 x 720 design frame, FLAT.C Night lab palette and text of at least 36 design pixels. There is no background, external asset, unseeded randomness or live service in a piece.

## Pieces and named parts

### 1. hiringStructured

Two columns compare questions, rating scales and acceptable answers for three invented candidates. One question feeds the candidates in the structured column, with a shared scale and agreed acceptable answers; the other column identifies different questions without inventing additional question wording. Job analysis sits below the structured column. An evidence strip shows .42 and .19, the structured and unstructured average validities in the 2022 re-analysis.

Named semantic parts: `structured`, `unstructured`, `questions`, `scale`, `agreed-answers`, `job-analysis`, `evidence`. Also `title`.

The comparison simplifies each format to three features, three candidates and one question. The average correlations are not the accuracy of an individual interview. Variation across studies and jobs is not drawn; real interviews can fall between the two formats. Basis: F001-F015.

### 2. hiringQuestionTypes

A timeline places a behavioral question toward a real past event and a situational question toward an imagined event. Each has its premise; both feed a common kind of rating scale with example answers.

Named semantic parts: `timeline`, `behavioral`, `situational`, `past-premise`, `future-premise`, `rating-scale`. Also `title`.

The comparison uses one invented competency, handling an upset customer, and one question of each type. It does not rank the formats for every job. The scale is schematic because this example supplies no particular answer anchors. Basis: F016-F028.

### 3. hiringStar

An invented recurring-problem question leads to Situation, Task, Action and Result boxes. Arrows establish the reading order and the answer appears in sequence. The job's competencies and rating scale still determine the rating.

Named semantic parts: `question`, `situation`, `task`, `action`, `result`, `sequence`, `rating`. Also `title`.

The boxes are similar in size for layout; their size and reveal time do not prescribe how long an answer's parts should take. STAR organizes the answer but does not decide its rating. Basis: F029-F039.

### 4. hiringHalo

A candidate's Communication, Problem solving, Planning and Teamwork notes accompany ratings on a 1-5 scale. Communication's strong rating spreads to the others. The halo state is 5, 4, 4, 5; ratings from each competency's own notes are 5, 2, 3, 4.

Named semantic parts: `communication`, `problem-solving`, `planning`, `teamwork`, `halo`, `evidence-ratings`. Also `title` and `limits`.

One candidate, four competencies and one strong impression simplify the effect. The rating shifts are invented, not a measured amount of bias. Basis: F040-F051.

### 5. hiringSimilarToMe

An interviewer enjoys weekend cycling, as does candidate B. Candidates A and B both give answers matching level 3. B's rating rises to 4 with the shared hobby, then returns to 3 after comparison with the anchor.

Named semantic parts: `interviewer`, `candidate-a`, `candidate-b`, `shared-hobby`, `anchor`, `drift`, `anchor-check`. Also `title` and `limits`.

Similarity is reduced to one hobby and one invented shift; the drawing shows neither its frequency nor its size in real interviews. The anchor is identified by level without inventing answer wording absent from the ledger. Basis: F052-F062.

### 6. hiringScorecard

Communication, Problem solving, Teamwork and Planning form the rows. Three independent raters form columns, followed by an Agreed column after discussion. Communication has written anchors at 1, 3 and 5 on a 1-5 scale.

Named semantic parts: `competencies`, `anchors`, `rater-1`, `rater-2`, `rater-3`, `discussion`, `agreed`. Also `title` and `limits`.

One candidate and four competencies simplify the form. Ratings are not percentages or test scores. Agreement follows discussion, not arithmetic averaging. Real scorecards derive their competencies from job analysis. Basis: F063-F074.

### 7. hiringAts

Eight applicant cards move through a required-license filter and a work-gap filter. Two fail the license requirement and one has a gap longer than six months; all three enter the Not seen by a recruiter tray. The remaining five appear in descending order of how many of scheduling, safety and inventory they show. The shortlist outlines the top three.

Named semantic parts: `applicants`, `requirement-filter`, `gap-filter`, `not-seen`, `keyword-ranking`, `shortlist`. Also `title` and `limits`.

One job, eight invented applicants, two filters and three key words simplify the system. Real systems differ in their features and employer settings. The example does not prescribe filters or measure how often applicants are excluded. Basis: F075-F087.

### 8. hiringSourcing

You find us lists Job board, Career site and Job fair; We find you lists Referral, Professional association, Former employee and Event. People move along both routes into one applicant pool. A separate talent pool holds possible candidates for later openings.

Named semantic parts: `you-find-us`, `we-find-you`, `applicant-pool`, `talent-pool`. Also `title` and `limits`.

Two routes, a few channels and one job simplify sourcing. The people and counts are invented and do not compare the routes' effectiveness. Basis: F088-F100.

### 9. hiringPipeline

Five bars show 240 applied, 60 screened, 18 interviewed, 4 offered and 3 hired. All bars use the same scale: 2.5 design pixels per applicant. Between steps the yields are 25%, 30%, about 22% and 75%; overall, 3 of 240 is 1.25%.

Named semantic parts: `applied`, `screened`, `interviewed`, `offered`, `hired`, `yields`, `overall`. Also `title` and `limits`.

Five steps, one job and one source simplify hiring. Real processes may have different steps, and these invented counts are not typical rates. Basis: F101-F112.

### 10. hiringTimeToHire

A calendar-day timeline starts with a validated hiring need on day 0. The tentative offer is accepted on day 49 and entry on duty occurs on day 77. Two spans show 49 and 77 days, and a separate marker shows the 80-day standard. A counter advances to day 77. Weekends and holidays count.

Named semantic parts: `timeline`, `need-validated`, `offer-accepted`, `enters-on-duty`, `count-to-offer`, `count-to-start`, `standard`, `calendar-days`. Also `title`.

One published federal definition and one invented hire simplify the measure. Intermediate steps such as posting and interviewing are not assigned durations. Basis: F113-F123.

### 11. hiringAdverseImpact

Group A has 50 applicants and 30 selected; Group B has 40 applicants and 18 selected. The four steps calculate 60% and 45%, identify A as the highest, divide 45 by 60 to give 0.75 (75%), and compare that result with four-fifths (80%). The rule of thumb indicates adverse impact in this invented example.

Named semantic parts: `group-a`, `group-b`, `selection-rates`, `highest-rate`, `impact-ratio`, `four-fifths-line`, `rule-note`. Also `title`.

Two groups and one decision simplify the calculation; no statistical test is shown. The note identifies the rule of thumb's exceptions for small numbers and significant smaller differences. This describes the guidelines and is not legal advice. Basis: F124-F137.

## Numeric and animation contract

- Structured and question types are static comparisons; p controls build opacity.
- STAR reveals Situation at zero, Task at 1.5, Action at 3 and Result at 4.5 seconds. Empty boxes retain their identities before their answer text appears.
- Halo spreads from 1 to 3 seconds, holds, then returns to evidence ratings from 5 to 7 seconds. Displayed integer ratings switch at the midpoint of the transition; they are not interpolated measurements.
- Similar-to-me shows B at 4 from 2 to 5 seconds, otherwise at 3. A remains at 3.
- Scorecard independent columns read 4/3/4/2, 4/2/4/3 and 3/3/4/3. Discussion is emphasized at 2 seconds and agreed ratings 4/3/4/3 appear at 4 seconds. No average is calculated.
- ATS cards start their journeys 0.8 seconds apart. Each passes the license filter, then either reaches the tray or continues to the gap filter. Surviving cards reach their ranked rows by 6.9 seconds. The top-three outline appears at 8 seconds.
- Sourcing moves people down both routes over 5.3 seconds; they arrive in the applicant pool. The separate talent pool is static.
- Pipeline and adverse impact are static calculations; p controls build opacity. Pipeline bar widths remain proportional at every build progress.
- Time to hire advances the day counter from 0 to 77 over 8 presentation seconds, then holds. Timeline positions use a uniform 12.5 design pixels per calendar day; the 49-day, 77-day and 80-day positions do not move.
- Time is presentation timing, not real hiring duration or measured behavior. Each state is a pure function of p and t.

## Evidence and limits

The fixed fact ledger supplies every claim and invented example. Its bibliography and general conventions occupy lines 5-29. Each piece's header cites its own row range and bibliographic abbreviations. Geometry and command checks do not establish browser appearance or artistic acceptance.

Regenerate the index with `node --expose-internals scripts/build_library.cjs`. These pieces power the hiring pages of the explain encyclopedia (explain.thecodingrecruiter.com), which fits one view across each film's timeline and checks labelled frames at phone width.


## hiringCandidateFraud — How do fake job candidates get hired?

Flow, sixteen seconds, using the shared page kit, movers and arrivals. The full hiring track and remote-work arrangement are present at the opening, including the dim live face. Short arrows join the applicant and four station cards in order at middle height; only the offer connects down to the home. Headings start above the cards on the y=164 baseline; the video heading wraps only when the wider font needs it. Applicant is at y=234; borrowed ID at y=540. The two home captions sit to the left at y=604 and y=644. The face-panel captions sit above the faces; the raised ID result row and shorter card leave room for the worker caption on three lines above its screen, clear of both links. The borrowed identity passes the application and video call and receives an offer. In separate beats a laptop goes to the helper home and the worker logs in from elsewhere. At 8.4-9.6 seconds the worker's own face token travels from that screen to the live panel, which lights on arrival. Comparison runs at 9.8-11.2 seconds and finds no match. At 11.4-12.6 a stop signal reaches the home and the remote link becomes dim and dashed. The finished picture holds from 12.6 to 16 seconds.

Named parts: title, stage, note; hiring-track; applicant, applicant-name, borrowed-id, borrowed-id-name; application, application-name, application-id, application-result, application-result-name; video, video-name, call-window, video-method, video-result, video-result-name; offer, offer-name, offer-letter, offer-result, offer-result-name; identity-check, identity-check-name, id-photo, id-photo-name, live-face, live-face-name, compare-rail, identity-check-result, identity-check-result-name; shipping-route, live-route; home, home-name, laptop-one, laptop-two, delivered-laptop, farm-name; worker-screen, worker-name, remote-link, stop-mark. Travelling tokens and arrival glows are transient, never advertised parts.

Film scenes can use the whole 1280 by 720 drawing, suppress the three annotations with labels:false, scrub p or phase on the shared sixteen-second clock, and select the two comparison faces or the remote link as native editable parts. The three appended showcase frames are finished, opening and middle states. The delivery position is a dim laptop outline until arrival, keeping the whole arrangement visible from the start. ID tokens use legible shared pills; the laptop and face tokens use shared mover samples with static drawings at the head sample, and the signal and comparison markers are 28 pixels. The same round, flat-cap face A is on every ID and the call. The applicant, worker screen and live panel share the longer, side-parted face B with glasses. Call and comparison faces are 86 pixels wide; applicant and worker faces are at least 64. Both use identical neutral ink. The borrowed ID label stays on one line. No group attribution is depicted. Identity proofing only; the ID owner may be a victim. The end check is one schematic placement: checks can occur earlier and recur. Basis: F148-F160, including the one-case, allegations, forecast and self-report limits.


## hiringConfirmationBias — What is confirmation bias in hiring?

Zoom, sixteen seconds, using EXPLAIN.pageKit and EXPLAIN.motion.zoom in direct page mode. A good impression starts on an invented application and test score. Its retained amber token moves to the neutral interviewer at 0.6-1.9 seconds. The camera enters the same interview table at 2.0-2.6, keeping the seated round-headed interviewer, longer-headed candidate and notepad. Three of six question cards turn one at a time into job info cards across 2.7-6.6; the single big example probing count follows 6 to 3. The two existing stage labels split this continuous replacement of probing time with selling the job. The close-up table is a short surface at x=330-900, y=611, below both answer bubbles and clear of both adults. The interviewer's notepad at x=280-622, y=495-611 holds both stacked attribution tags until their turns. A retained amber good impression pill sits beside the interviewer's head without a leader. A short curved arrow at head height, labelled warmth, turns amber while the 24 by 165 pixel rapport bar beside the candidate rises at 6.7-8.3. Existing read as: skill and read as: nerves tags travel from the notepad onto the strong and weak answer bubbles through separate clear routes at 8.4-9.6 and 9.7-10.9. The camera returns at 11.0-11.6; four of five example score marks fill at 11.7-13.1, with one coral link back to the paper tag. The finished outside picture holds to 16 seconds. Every depicted label and the bottom note use one line; the note fits horizontally at its 36-pixel height. Answer words and attribution tags retain 36-pixel height with horizontal fitting for the wider font. One favourable direction, no measured score effect and no claim of inevitability.

Named parts: title, stage, note; file, file-words, impression-tag, impression-token; interviewer, candidate, table, notepad, interviewer-name, candidate-name; score-sheet, score-name, score-marks, score-example, tag-score-link; question-1 through question-6; warmth-line, rapport-name, rapport-bar; count-name, probing-count, count-example; strong-bubble, strong-answer, strong-reading, weak-bubble, weak-answer, weak-reading. The token and attribution tags are retained semantic marks, present at both travel endpoints.

A film scene can scrub p or phase on the shared clock, use labels:false to suppress the three frame annotations, or select the file, adults, question cards, answer bubbles and score as native parts. The three appended showcase states are p=1, p=0 and p=0.5. The question count, rapport meter and score marks are invented examples. Basis: C001-C014; field associations and mixed laboratory evidence, not an inevitable causal effect in every interview.


## hiringAnchoring - What is anchoring in salary negotiation?

Transformation, sixteen seconds, using EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. A raised first-number pin lands at 0.6-2.0 seconds and stays fixed. The retained reasonable band stretches and slides toward it at 2.05-6.25, leaving the no-anchor ghost where it started. A diamond counter moves left from the pin and slows to the shifted band's near edge at 6.3-9.6. A separate round deal moves from the ghost into the band at 9.6-10.9. The pull bracket extends at 10.9-12.1; a slow amber trace follows the scale from the settled deal toward the pin at 12.1-13.3 while the stage reads 5. Pulled, but not to the first number. The bracket and its centred caption turn coral as the bracket grows; the final picture holds for 2.7 seconds. Range and counter motion follow the research schematic's deliberately continuous beats, longer than a travelling token. The scale says only lower and higher. No currency, measured effect size, advice, people or company is depicted. The band shift and stop-short are accounts shown together without presenting one theory as established.

Named parts: title, stage, note; salary-scale, lower-name, higher-name; reasonable-band, reasonable-name; ghost-tick, ghost-name; first-number, first-name; counter-marker, counter-name; settled-marker, settled-name; pull-bracket, pull-name. All exist from the opening. The scale is 12 pixels thick at y=430; the shaded band is 140 pixels tall. The first-number pin is 186 pixels tall with a 60-pixel head and a label beside it. A 52-pixel filled deal and a 48-pixel diamond counter carry direct labels on the y=538 baseline, with no leaders. The fixed 120-pixel dashed ghost crosses the scale from frame zero; no first number sits just below it, ending at the tick so it stays beside the coral bracket caption. The pull caption is centred directly under its growing bracket. Text uses one line and at least 36 design pixels; the note fits horizontally at its original height. Basis: N001-N014, in the appended page section of the ledger.

Film scenes can use the whole 1280 by 720 drawing, suppress title, stage and note with labels:false, scrub p or phase, and select or reposition the retained band, pin, ghost and result parts. Three appended showcase frames at 17-19 are finished, opening and middle states. The picture is a schematic of role-play evidence, not a universal sequence or a real salary measurement. Either side can name the first number. The fixed ghost supplies the comparison: the result ends above its no-anchor position, with no implication that it lands near the pin.


## hiringCostPerHire - How do you calculate cost per hire?

Transformation, sixteen seconds, calling EXPLAIN.pageKit and EXPLAIN.motion.transformation directly. Five 398 by 64 pixel named chips start in a separate left column. The two middle piles start empty, arranged vertically so the names remain one line at 36 pixels. Whole chips slide into External or Internal at 0.6-6.2 seconds, keeping their names and raising the sums to $30,000 and $18,000. Recruiters' pay includes benefits. During the 6.2-7.6 merge, the empty starting column receives the compact pile totals and the result panel expands. The same chips keep their 398-pixel width and form a 280-pixel-tall named stack labelled $48,000. The hires keep their opening columns until division so no figure crowds the named stack. The large opening number is dim until pooling begins; the smaller Total costs value stays beside its header. The eight identical 93-pixel neutral payroll figures light in two rows at 7.6-8.8. Eight 72 by 28 pixel amber blocks fan along two clear lanes beneath the figures at 8.8-10.2, settling together. The large value and underline contract to $6,000 at 10.2-11.6, beside average cost per hire (example). The plain grey tray's two chips receive strikes at 11.6-13.2. The final picture holds for 2.8 seconds. Equal slices illustrate an average, not the actual cost of any individual hire. Basis: K001-K016.

Named parts: title, stage, note, period; external-pile, external-name, external-sum, internal-pile, internal-name, internal-sum; job-ads, agency-fee, fair-travel, recruiter-pay, office-share; result-panel, total-costs, total-hires, average, average-name; hire-1 through hire-8. Eight child shares persist inside the five cost groups: job-ads/share-1 and share-2; agency-fee/share-3 and share-4; fair-travel/share-5; recruiter-pay/share-6 and share-7; office-share/share-8. The other parts are excluded-tray, new-pay and training. All 39 parts exist at every sampled time. Cost names and shapes move together at full width through sorting and pooling, without any text clip. At division, category names leave the common total as the eight anonymous shares form; the figures spread into their final columns during the initial slice separation. The pooled bands do not assign individual cost categories to hires. No text uses horizontal fitting. The grey tray stays in the upper-right corner clear of title and stage; its strikes have no opening dots. No background is painted by the piece.

Film scenes can scrub p or phase, use labels:false to suppress title, stage and note, and select the cost chips, pile sums, retained child shares or hire figures as native parts. Appended showcase frames 20-22 remain finished, opening and middle states (p=1, 0 and 0.5). The display follows the 2012 standard's total-costs and total-hires format; the dollars and quarter are examples. There is no survey benchmark or implication that lower spending is better. The historical standard's current status is not asserted.


## hiringSecretaryProblem - What is the secretary problem?

Flow, sixteen seconds, using EXPLAIN.pageKit and EXPLAIN.motion.mover directly. One 104 by 100 pixel open interview frame surrounds a neutral candidate and travels along ten figures. Its position comes from the shared mover sampler and moverPoint; its open outline is transient unowned ink. Empty score columns, question marks, the bar, a dashed line after the third candidate and both odds rows exist from the opening. The first candidate is already inside the frame, and the first score grows at 0.6-1.8 seconds. Each later visit is a 0.5-0.6 second trip and then a 0.7-1.4 second score. Scores become known only on arrival. The first three raise the bar to six, then eight. Five and seven fall short. Ten crosses it and the sixth candidate is hired. Nobody returns, and the last four scores stay unknown.

Named parts: title, stage, note; group-line and group-name; score-column-1 through score-column-10; score-1 through score-10; candidate-1 through candidate-10; bar, bar-name, hired-tag; rule-name, random-name; rule-square-1 through rule-square-10 and random-square-1 through random-square-10; rule-result, random-result, result-meaning-1 and result-meaning-2. The frame is never advertised as a part. The hired tag appears only once the sixth candidate is hired, so nothing gives the ending away.

The odds rows sit ten pixels above the note. Their squares move right for wider fonts; the note then uses the equivalent wording Example scores. Long line: pass ~37%., keeping 36-pixel text. One label, finds the very best, names what both counts mean. At 8.6-11.4 seconds four rule squares fill one after another; at 11.4-13.2 one random square fills. Results settle at 4 in 10 and 1 in 10, with a 2.8-second final hold. These are rounded probabilities, not ten observed trials. The first group of three is never labelled 37%; the note keeps that figure for a long line. Candidates already seen turn a deeper blue, the hire and the filled squares turn teal, and amber stays with whatever is changing. No measured interview times or real candidate scores are claimed.

Film scenes can use the whole drawing, scrub p or phase, hide title, stage and note with labels:false, and select the retained columns, figures, bar or odds marks. Appended showcase frames 23-25 show p=1, p=0 and p=0.5. Basis: S001-S012 in the appended ledger section. This is a hiring puzzle with restrictive rules, not employer guidance.


## hiringInsideOutside - Do outside hires get paid more than people promoted from within?

Comparison, sixteen seconds, calling EXPLAIN.pageKit and EXPLAIN.motion.comparison directly. The one setting is where the person came from, inside or outside. Matching neutral figures walk through an internal gap or the outer wall of one shared stepped building to matching desks at 0.6-3.0 seconds. Both pay bars grow from zero to 480 pixels at 3.0-4.8; only the outside bar continues in coral, adding 86.4 pixels by 6.0. Its question mark becomes +18% on landing. The bars stay fixed while a separate rating chart draws toward year 2 at 6.0-9.6, then runs on to year 3 at 9.6-12.8. The solid blue promoted line and dashed teal outside line occupy touching adjacent lanes after year 2. This is a pattern, never measured rating scores; the outside line never passes above the promoted line. The finished picture holds for 3.2 seconds. The note limits the picture to one US investment bank, 2003-2009.

Named parts: title, stage, note; building, inside-door, outside-door; inside-person, outside-person, inside-desk, outside-desk; inside-pay-name, outside-pay-name, inside-pay, outside-pay, pay-gap; rating-heading; inside-rating, outside-rating, inside-rating-name, outside-rating-name; years-axis, year-0, year-1, year-2, year-3, years-unit. All exist at the opening. Figure travel uses shared moverPoint. Bars begin at x=480 so the 56-pixel result fits beside the outside bar; both retain the specified 480 and 566.4 pixel lengths. Labels remain 36 design pixels tall, with horizontal fitting for longer wording. Coral selections gain thickness or an underline.

Film scenes can scrub p or phase, suppress title, stage and note with labels:false, or select figures, doors, desks, bars and rating lines as native parts. Appended showcase frames 26-28 are p=1, p=0 and p=0.5. Pay and ratings are separate pictures and measures; entry route is an observational comparison, not proof of causation. Basis: H001-H010 in the appended page section.


## What is a realistic job preview? hiringHardParts

Shared EXPLAIN.pageKit and EXPLAIN.motion.transformation change one job booklet in place. A folded hard-parts page opens out from the spine at 0.6-3.4 seconds. One unowned shared mover crosses to the reader at 3.4-4.6; the hopes circle shrinks from radius 84 to 64 inside its old outline by 6.2. The line to the employer, marked seems honest, thickens from 4 to 16 pixels at 6.2-8.6. In two rows of ten people, four and then two leave empty outlines at 8.6-12.8. The gap of 20 in 100 is far larger than the studies found, and the coral label beside the rows says so. The picture holds from 12.8.

Parts: title, stage, note; good-page, hard-page, example; hopes, hopes-word, reader; trust-line, trust-word, employer, employer-word; divider; good-name, good-row, both-name, both-row; gap-first, gap-second.

A film can scrub the opening page, the shrinking hopes, the thickening line or the two rows, and select any retained part. labels:false hides title, stage and note; the label about the gap stays. Never reuse the rows as data. Showcase frames 29-31 are p=1, p=0 and p=0.5. Factual basis: R001-R010.


## Can a choppy video change how a job candidate is rated? hiringVideoQuality

Transformation uses EXPLAIN.pageKit and EXPLAIN.motion.transformation for a 16-second view of one mock interview. The two 440-pixel screens show the same speaker with simple eyes, curved shoulders and a bent sleeve. The left screen keeps the original. On the right, the light shifts at 0.6-2.4 seconds, static crosses the sound line at 2.4-4.4 and the picture holds one gesture at 4.4-7.8. The fixed sound and words labels serve both screens. Both strips carry the same five whole blocks at 20 pixels per second even through the freeze. At 7.8 the poses match, both pictures dim and the people, sound and words stop for the rest of the drawing.

The circle waits under the original and the diamond under the altered recording. EXPLAIN.motion.moverPoint takes the circle to 6.91 at 7.8-9.6 seconds and the diamond past the first label to 6.35 at 9.6-11.4. Each mean appears on arrival. The 36-pixel endpoint labels align with the ends of the line and use a lower row when the type is wide. From 11.4 to 12.4 the scale gains a coral segment from 6.91 back to 6.35, exactly 67.2 pixels. The last 3.6 seconds hold still. Selecting the scale thickens the segment.

The named parts are title, stage, note, original-screen, original-person, original-name, original-sound, original-words, altered-screen, altered-person, altered-name, altered-sound, altered-words, sound-label, words-label, scale, low, high, original-rating and altered-rating.

Film scenes can scrub p or phase, select a screen, a person, either strip, a row label, the scale or a rating, and set labels:false to hide the title, stage and note. The version names, row labels and scale stay visible. Frames 32-34 show p=1, 0 and 0.5. Keep the two views together to explain the edits. Each viewer saw only one version per person. See V001-V010.
