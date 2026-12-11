# AI in hiring: reusable explainer assets

Six simple diagrams, one shared helper and six showcase stills. This pack covers automated screening, bias, audits, employment rules, human review and candidate data.

## Files and loading

- `explain/pieces/aihiring/_helpers.js`: pack-local drawing helpers, loaded first.
- `explain/pieces/aihiring/resume-screening.js`: `EXPLAIN.aihResumeScreening`.
- `explain/pieces/aihiring/proxy-bias.js`: `EXPLAIN.aihProxyBias`.
- `explain/pieces/aihiring/bias-audit.js`: `EXPLAIN.aihBiasAudit`.
- `explain/pieces/aihiring/eu-high-risk.js`: `EXPLAIN.aihEuHighRisk`.
- `explain/pieces/aihiring/human-loop.js`: `EXPLAIN.aihHumanLoop`.
- `explain/pieces/aihiring/candidate-data.js`: `EXPLAIN.aihCandidateData`.
- `scenes/_assets-aihiring.js` and `assets/aihiring/showcase.json`: matched contact-sheet frames 0-5.
- `FACTS-AIHIRING.md`: fixed claim ledger, bibliography, examples and explicit simplifications.

## Shared calling convention

```js
EXPLAIN.aihResumeScreening.draw(ctx, {ox:0, oy:0, s:1}, {p:1, t:0, alpha:1, labels:true, highlight:"scores"});
```

| Option | Meaning |
|---|---|
| p | Build opacity from 0 to 1, default 1; zero paints nothing unless a part is independently built. |
| t | Finite seconds, default zero; these static diagrams retain the same state at every time. |
| alpha | Overall opacity from 0 to 1, default 1. |
| labels | False hides titles and explanatory notes; depicted names, numbers and process labels remain. A list behaves as true. |
| highlight | Part ID, zero-based semantic index or intensity map; the parts API also supports independent transforms and highlights. |

Each piece is an IIFE registered in EXPLAIN and EXPLAIN.pieces through parts.attach. Named parts own every painted command, and highlights change their paint commands. The default view is identity. Drawings use the 1280 x 720 design frame, FLAT.C Night lab palette and text of at least 36 design pixels. There is no background, external asset, unseeded randomness or live service in a piece.

## Pieces and named parts

### 1. aihResumeScreening

Six applications, A to F, are read into Skills, Experience and Licenses, matched at 0.82, 0.77, 0.74, 0.61, 0.58 and 0.40, and ranked into a top-three shortlist. Warehouse shift lead (fictional) requires a forklift license, scheduling experience and inventory software. Past hiring decisions (fictional) feed the model beside the bias warning.

Named semantic parts: `requirements`, `applications`, `fields`, `scores`, `shortlist`, `training-box`. Also `title` and `limits`.

One invented job and three steps simplify screening. Scores do not measure accuracy; products and employer settings differ. Basis: A001-A016.

### 2. aihProxyBias

Training data: past hires (fictional) contains Zip code, School, Work gap and Word choice, including the words women's, executed and captured. Dashed links lead to Group (not in the data). The Amazon timeline is attributed to Reuters: 2014 build starts, 2015 bias noticed, early 2017 team disbanded and October 2018 report published.

Named semantic parts: `training-data`, `zip-code`, `school`, `work-gap`, `word-choice`, `hidden-group`, `timeline`. Also `title`.

The drawing separates inputs that real models combine. Link strengths are invented; the timeline dates describe the reporting. Basis: A017-A034.

### 3. aihBiasAudit

ScreenRank (fictional) has 400 male applicants and 120 advanced, and 300 female applicants and 75 advanced. The table shows selection rates 30% and 25% and impact ratios 1.00 and 0.83. A separate note reports 15 unknown-category applicants, not included. The loop reads Audit, Post summary, Notify 10 business days ahead, Use and Re-audit within 1 year.

Named semantic parts: `tool`, `audit-table`, `impact-ratio`, `excluded-note`, `cycle`. Also `title` and `limits`.

Only two sex categories are drawn. Real audits also report race/ethnicity and intersectional categories. The law sets no minimum ratio. Basis: A035-A058.

### 4. aihEuHighRisk

CV sorter (fictional), the provider, hands a tool to Example Co. (fictional), the deployer. Six tiles read Risk management, Data and bias checks, Logs, Instructions, Human oversight and Accuracy. The timeline shows 1 Aug 2024 in force, 2 Feb 2025 prohibitions, 27 Jul 2026 Omnibus in force, 2 Aug 2026 general application, 2 Dec 2027 high-risk rules for hiring tools and 2 Aug 2028 high-risk rules for products. A struck-through 2 Aug 2026 beside the hiring marker reads moved.

Named semantic parts: `provider`, `deployer`, `duties`, `timeline`, `moved-date`. Also `title` and `limits`.

Only the dates and duties most relevant to hiring are shown, in shortened form. This is not legal advice. Basis: A059-A082.

### 5. aihHumanLoop

Applicant 14 (fictional) carries Advance: score 82. The separate solely automated panel rejects scores below 60 with no person involved. In the human-review panel the recruiter opens the resume, adds a note and can Accept or Override. The Automation bias inset shows the recruiter pressing Accept while the resume remains unopened.

Named semantic parts: `applicant`, `automated`, `review`, `choices`, `automation-bias`. Also `title` and `limits`.

One recruiter and one invented recommendation simplify review. No frequency of automation bias in hiring is depicted. Basis: A083-A099.

### 6. aihCandidateData

Applicant J (fictional) records a video interview for an Illinois-based role at Example Co. (fictional). Notice, Explanation and Consent precede recording. Sharing reaches only Evaluation vendor (fictional). A day 0 deletion request leads to the video and backups being deleted by day 30. GDPR tiles read Purpose, Minimise and Keep only as long as needed.

Named semantic parts: `applicant`, `checklist`, `vendor`, `deletion`, `principles`. Also `title` and `limits`.

One invented applicant under one state's law simplifies the flow. The GDPR tiles are separate general principles; rules differ by place. This is not legal advice. Basis: A100-A118.

## Numeric and animation contract

- All six drawings are static comparisons or process diagrams; p controls build opacity and t does not change the content.
- Screening preserves the six invented scores and selects A, B and C. These are not measured accuracy values.
- The audit computes 120 / 400 = 0.30, 75 / 300 = 0.25, and (75 / 300) / (120 / 400), formatted to two decimal places as 0.83. The highest-rate category has ratio 1.00.
- The EU timeline preserves every date in A082. Its ordered rows are a layout, not a proportional elapsed-time scale.
- Applicant 14 has score 82; the separate solely automated rule rejects scores below 60. The drawing does not depict Applicant 14 being rejected by that rule.
- The deletion example retains day 0 and the day 30 deadline. No processing speed or measured duration is animated.
- Each state is a pure function of its options; colors group parts and show attention, not risk levels or legal status.

## Evidence and limits

The fixed fact ledger supplies every claim and invented example. Its bibliography and general conventions occupy lines 5-33. Each piece header cites its own row range and bibliographic abbreviations. Geometry and command checks do not establish browser appearance or artistic acceptance.

Regenerate the index with `node --expose-internals tools/check_camera_node.mjs --build-library`. These pieces power the AI in hiring pages of the explain encyclopedia, which fits one view across each drawing and checks labelled frames at phone width.
