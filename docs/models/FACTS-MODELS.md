# Facts and limitations: mental models

For review of `scenes/_assets-models.js` and `explain/pieces/models/`. No network
access was used. These assets illustrate reasoning tools, not empirical findings
about a person, business, city or product. All examples are authored hypotheticals.
No quotation, historical attribution, date of invention or verified external page
citation is claimed.

## Basis and common visual language

- **Definitions and logical reasoning:** decomposition, backwards enquiry,
  indirect consequences, selective representation, evidence-calibrated competence,
  spare capacity and the two named razors are explained in the tables below.
  Their usefulness is context-dependent. We make no claim that using them always
  improves decisions or that this ten-item list is a complete taxonomy.
- **Opportunity cost:** the value of the next-best forgone alternative. This
  agrees with the retained [economics facts](../econ/FACTS-ECON.md), “Opportunity
  cost,” and [its calculation](../../explain/pieces/econ/opportunity-cost.js).
  That record identifies Mankiw, *Principles of Economics*. The book itself was
  not accessed in this task; edition/page verification remains unverified.
- **Bayes:** the conditional-probability identity derived below. The count
  calculations can be checked directly; no external data source is implied.
- **Causal arrows:** the distinction between illustrative mechanisms and fitted
  dynamics follows the [connect pack](../../explain/pieces/connect/causal.js).
  These assets do not fit effects or simulate a causal system.

The instructions to “ask,” “check,” “compare,” “test,” “learn” and “investigate”
are prompts to the learner, not promises or descriptions of measured behaviour.
The titles name the reasoning tool shown. “Heuristic” means a fallible shortcut
or starting point. **Opportunity cost is a definition; Bayes is an identity.**
Their application still depends on valid assumptions, and they should not be
mislabelled as probabilistic folk wisdom.

All diagrams are **simplified**. Card sizes, circle areas, spacing, connector
lengths, colour and animation timings encode no amounts, probabilities, evidence
strength or physical scale unless specifically stated below. The only quantity
length scale is the margin-of-safety chart. Teal/blue are structures; amber is
attention; coral is emphasis/closure/overload. Highlighting never changes counts.
An amber moving dot guides reading; it is not a person, reward, causal signal or
likelihood. Fades and label entrances are presentation only. Explicit `split`
separates schematic functional modules, not physical components in motion.

The [exact label ledger](../../assets/models/labels.json) lists every showcase
label in frame order. The tables below supply the basis for the labels, shapes,
states and claims. Parameterised numeric labels follow the stated formulas.
Invalid-option messages describe API constraints, not subject-matter facts.

## 1. First principles — frames 0–1

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “First principles”; “Break a problem into needs and constraints.” | A reasoning prompt to examine what the problem requires instead of copying a finished solution. | This asset uses **functional decomposition**, a deliberately simpler version of reasoning from fundamentals. It does not derive a physical law. |
| “Light a desk”; “Light source”; “Power supply”; “Stable support” | The selected example seeks supported, powered illumination. These are three chosen functional requirements of the imagined powered lamp. | Not all ways to illuminate a desk need a separate power supply or support. Sunlight, battery-integrated lights and other designs differ. The text explicitly calls the decomposition incomplete. |
| “Combine into a new design”; separated/joined blocks, downward arrows | Recombine requirements into a candidate solution; separation helps examine functions. | Block geometry is not a lamp drawing, electrical circuit or safe construction plan. The arrows organise reasoning. |
| “Check glare!”; “Heuristic, not a law. This decomposition is incomplete.”; “A missed constraint, such as glare, can defeat the design.” | Meeting the three displayed functions alone does not establish usable lighting. Glare is a counterexample constraint. | Other omitted factors include intensity, direction, heat, cost and electrical safety. No performance values are prescribed. |

## 2. Inversion — frames 2–3

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Inversion”; “Start with failure; ask what could lead there.”; “What could cause it?” | Backwards enquiry can identify possible ways a desired outcome might fail. | A thinking procedure, not evidence that the pictured causes occurred. |
| “Deadline missed”; “Scope keeps growing”; “Work is lost” | Two plausible hypothetical contributors to missed completion. | Scope growth need not cause lateness; lost work may be recoverable; neither is a necessary or sufficient cause. No probabilities are assigned. |
| “Then plan safeguards”; “Limit the first version”; “Keep a backup” | Example responses to the two imagined risks. | Scope limits and backups have costs and may not address the actual bottleneck. “Backup” here is a drawn planning symbol, not a filesystem instruction or action performed. |
| “Heuristic: arrows trace reasoning backwards, not time.”; “Avoiding these failures does not guarantee success.” | The right-to-left arrows mean “what might explain/prevent this?” | Other failures remain possible; no reverse causation or exhaustive risk analysis is asserted. |

## 3. Second-order effects — frames 4–5

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Second-order effects”; “Ask: what might happen after the first change?” | A prompt to examine consequences of consequences. | “Order” describes a place in this diagram, not a universal event timing. |
| “Add a bus lane”; “Buses may move faster”; “Less space for cars” | In the chosen scenario an existing general-traffic lane is reassigned to buses; the first branch is a possible travel-time effect, the second is the assumed space reallocation. | Does not cover a newly built lane, shared lane, signal-only change or every bus policy. Faster buses depend on local design and operation. |
| “More riders?”; “Less car use?” | Possible subsequent responses if bus service becomes more attractive. | Could fail because of frequency, destinations, capacity, cost or travel preferences. These are questions, not projected quantities. |
| “Longer queues?”; “New routes?” | Possible responses to the reduction of general road space. | Traffic may adjust in other ways, including lower demand; no universal congestion outcome is claimed. |
| “Heuristic: possible effects, not a forecast or full model.”; “Feedback, local conditions and other causes can change them.”; dashed later links | The branching chain is explicitly incomplete and uncertain. | It omits feedback, delays, confounders and interactions. Dashed links are possible connections, not measured confidence bands. |

## 4. Opportunity cost — frames 6–7

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Opportunity cost”; “One free hour; choose one activity.”; clock “1 hour” | One fixed resource and mutually exclusive uses make an alternative forgone. | Exactly one hour is an authored constraint; the clock is a symbol, not a running countdown. |
| “Example preference: Read > Walk > Film”; “Read”, “Walk”, “Watch a film”, “Chosen” | The fictional chooser ranks reading first, then walking, then a film. | “>” means preference ordering, not numerical utility. A non-top choice can be illustrated; it is not claimed to maximise this ranking. A film can mean watching for the hour, not necessarily completing a film. |
| “Best forgone: Walk” when reading; “Best forgone: Read” when walking or watching a film; “Its value is the opportunity cost” | Search the available unchosen options for the highest rank. This is the definition recorded in the retained economics pack. | The figure names the alternative; it does not measure its value in money or utility units. |
| “Compare the best available alternative, not all of them.”; “The example assumes fixed preferences and exclusive choices.” | Only one mutually exclusive alternative could replace the chosen activity, so summing all alternatives misstates cost. | Multiple resources, divisible time, uncertain outcomes or changing preferences require a richer comparison. The definition remains valid; the simple pictured ranking may cease to apply. |

## 5. Map and territory — frames 8–9

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “The map is not the territory”; “A useful representation still leaves things out.” | A representation selects details and can differ from the represented situation. | A conceptual distinction, not a claim that useful abstraction is a mistake. |
| “Map: selected details”; “Territory: check it”; A, B; stylised water and two crossing symbols | A and B name an invented start and destination; left is a simplified map, right is a schematic observed situation. | Both drawings are representations. The right panel stands for the territory within this comparison; it is not a photograph or exhaustive description of reality. |
| “Closure missing”; “Bridge closed”; coral cross | The lower crossing is closed in the imagined current situation but absent from the outdated map. | No real closure, location or navigation instruction. The upper crossing is assumed open. |
| “Closure added”; revised bent route; “Revise the map when evidence changes.” | New evidence changes the map and the shown route uses the other crossing. | No route optimality, distances, estimated times or turn-by-turn validity is claimed. The dot reads the proposed route; it does not traverse the closed bridge as an actual traveller. |
| “Compare the route with current conditions.”; “Heuristic: the diagram is an invented place, not a real map.”; “A missing closure can make an otherwise useful route fail.” | An explicit stale-information failure and a prompt to update. | Not every omission is relevant; map usefulness depends on purpose. |

## 6. Circle of competence — frames 10–11

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Circle of competence”; “Distinguish tested skill from confidence.” | Self-reported confidence and demonstrated capability are different kinds of evidence. | No person is assessed. “Calibrated” is the API's restrained-claim illustration, not a measured calibration score. |
| “Tested skill”; teal region; “Confidence”; dashed outline | A symbolic evidence-supported region and a claimed scope. In the second state the latter substantially exceeds the former. | Circle size/area does not measure competence, IQ, expertise or confidence probability. Tested skill need not have a sharp boundary. |
| “Evidence: practice + feedback”; “Check the boundary”; “Learn and retest”; “Unfamiliar tasks exist outside” | Practice assessed through feedback can help evaluate task-specific performance; new tasks may differ. | Mere repetition or favourable feedback alone does not prove transfer to another domain. |
| “Claim exceeds evidence”; “Test or seek help”; “Heuristic: boundaries are uncertain and task-specific.”; “Confidence alone does not establish competence.” | The overconfidence state illustrates the failure of inferring capability from confidence. | Evidence can also be sparse, noisy or obsolete; a larger dashed circle does not show learning or actual growth. |

## 7. Base rates and Bayes — frames 12–13

“Base rates and Bayes” and “Flags 80% of faults and 10% of sound items.” state
the conditional rates: P(flag|fault)=0.8 and P(flag|sound)=0.1. **The second
percentage is among sound items, not among all flags.** “Sound” here means
not faulty according to the synthetic ground truth; “not flagged” describes the
test result. The dataset has only these two truth states and two flag states.

| Quantity / displayed labels | Rare example | Common example |
|---|---:|---:|
| “1,000 items”; faulty base rate | 10 faulty (1%) | 100 faulty (10%) |
| Faulty, flagged | 10 × 0.8 = **8** | 100 × 0.8 = **80** |
| Faulty, not flagged | 10 − 8 = **2** | 100 − 80 = **20** |
| Sound population | 1,000 − 10 = **990** | 1,000 − 100 = **900** |
| Sound, flagged | 990 × 0.1 = **99** | 900 × 0.1 = **90** |
| Sound, not flagged | 990 − 99 = **891** | 900 − 90 = **810** |
| All flags; “[faulty] faulty + [sound] sound = [total] flags” | 8 + 99 = **107** | 80 + 90 = **170** |
| “Faulty among flags”; ratio and rounded percent | 8/107 = **7.5% (rounded)** | 80/170 = **47.1% (rounded)** |

Exact posterior identity:

```text
P(fault | flag) = P(fault and flag) / P(flag)
               = P(flag | fault) P(fault)
                 / [P(flag | fault) P(fault) + P(flag | sound) P(sound)]

Rare:   (0.8 × 0.01) / (0.8 × 0.01 + 0.1 × 0.99) = 8/107
Common: (0.8 × 0.10) / (0.8 × 0.10 + 0.1 × 0.90) = 80/170
```

The four cells total 1,000 in both cases. The two flag rates are identical across
examples by construction; only prevalence changes. “Bayes is an identity; using a
relevant base rate takes care.” and “Wrong rates mislead. Boxes are not
proportional to counts.” identify the application failure and visual limitation.
Counts are exact **constructed frequencies**, not sampled observations or a claim
that a random batch always yields those counts. Rates are treated as known,
stable and applicable to each population. No independence of repeated tests is
assumed or illustrated. Boxes are deliberately equal for legibility. This is
not a medical example, product specification, real-world accuracy claim or
recommendation to act on a flag without further evidence.

## 8. Margin of safety — frames 14–15

| Labels / visual | Arithmetic / basis | Simplification / failure shown |
|---|---|---|
| “Margin of safety”; “Toy capacity: 100 units; plan to use 70.”; “Plan: 70 used + 30 buffer”; “Capacity 100” | Capacity C=100, plan L=70, buffer C−L=30. | Generic finite capacity; units deliberately unspecified. These are not a recommended reserve percentage or engineering design values. |
| “Demand: 70 + 20 = 90”; “Buffer left: 10” | Demand D=L+extra; remaining max(0,C−D)=10. | A hypothetical extra demand of 20 fits within the reserve. |
| “Demand: 70 + 40 = 110”; “Over capacity by 10” | Overrun max(0,D−C)=10; remaining=0. | Explicit failure case: a 30-unit reserve cannot absorb 40 additional units. |
| Axis 0, 50, 100, 120; top/bottom bars; amber threshold and coral overflow | Shared mapping x=150+8×units. Bar width accurately represents units; capacity line is x=950. Top buffer spans 70..100, actual overflow spans 100..D. | Equal differences mean equal pixel distances. Opacity changes during build, not data length. Demand is bounded to 70..120 by integer `extra` 0..50. |
| “Heuristic: allow room for error and variation.”; “A buffer can be exhausted; this is not a safety standard.” | Slack can absorb a bounded overrun; it cannot guarantee against every surprise. | A real system may have uncertain capacity, multiple failure modes, correlated stresses, nonlinear effects and regulatory safety requirements. This is no substitute for such analysis. |

At extra=0, remaining=30; at extra=30, remaining=overrun=0; at extra=50,
demand=120 and overrun=20. Fractional/out-of-range values are rejected explicitly.
The figure uses **spare capacity**, not the technical engineering ratio sometimes
also called a margin or factor of safety.

## 9. Incentives — frames 16–17

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Incentives shape behaviour”; “A support-team example: what does the reward favour?” | Rewards can influence choices; the question asks which actions are encouraged. | “Shape” is not “fully determine.” No causal magnitude or universal response is asserted. |
| “Reward tickets closed”; “May prioritise easy tickets”; “Hard cases may wait” | Under this imagined metric, quick closures can earn credit sooner than complex work. The proposed response and consequence are explicitly conditional. | Workers may instead prioritise need, professional norms or management instructions. No organisational example is reported as fact. |
| “Reward lasting fixes”; “May spend time checking fixes”; “Repeat problems may fall” | A different target may reward more durable work and alter attention. | Lasting success may be hard to measure, delayed, or outside a worker's control; the benefit is not guaranteed. |
| “Two example tasks”; “Quick reset”; “Recurring fault” | Two symbolic tasks help distinguish quick work from a persistent problem. | Not a count of a real queue, a productivity measure or a claim that resets are always easy. |
| “Check what the metric leaves out”; “Check that the fix really lasts”; “Heuristic: rewards are one influence among many.”; “Either metric can be gamed; check the actual outcome.” | A proxy target can differ from the desired outcome. The second metric is also fallible. | Simplified incentive analysis; no implication of malice, universal gaming or a complete compensation design. |

## 10. Occam and Hanlon — frames 18–19

| Labels / visual | Claim and basis | Simplification / failure shown |
|---|---|---|
| “Occam's and Hanlon's razors”; “Starting points for enquiry, not verdicts.” | Conventional names for two interpretive heuristics used here. | No historical authorship, original wording or quotation is asserted. |
| “Occam: fewer assumptions”; “If explanations fit equally, prefer fewer assumptions.”; “Two explanations fit the same evidence.”; “Simplicity breaks the tie.” | The parsimony preference applies when evidential adequacy is comparable. It avoids gratuitous assumptions in this stylised tie. | Simplicity has multiple definitions; assumption counting is a teaching shorthand, not a statistical model-selection procedure or proof. The shortest story is not automatically correct. |
| “More complex explanation fits new evidence better.”; “Follow the evidence.” | Better evidence fit can override the simpler explanation. | An explicit counterexample to applying parsimony while ignoring adequacy; complexity alone is not rewarded either. |
| “Hanlon: consider error”; “Before assuming malice, check error or oversight.”; “A missed email may reflect an ordinary oversight.”; “Check before judging.” | A missed email by itself can be consistent with an accidental omission, so hostile intent is not established from that fact alone. | A cautious paraphrase of the named heuristic, not a claim that error is always more likely or that harmful behaviour should be excused. |
| “Evidence of deliberate harm? Do not dismiss it.”; “Investigate and respond.” | Evidence of intent or harm warrants investigation and a context-appropriate response. | No specific allegation is judged. Error and deliberate actions can coexist, and impact matters independently of intent. |
| “Heuristics, not laws: simple can be wrong; harm can be real.”; “Neither shortcut replaces evidence or careful investigation.” | Both shortcuts have stated failure modes. | No guarantee, quantified prior, legal standard, diagnosis or rule to ignore repeated harm. |

## Review status

Arithmetic, source loading, Canvas2D command calls, parts hierarchy and estimated
text fit are checked offline. Real fonts, overlaps after browser rasterisation,
colour perception, animated readability and artistic acceptance remain for Claude.
The still scenes are review contact sheets, not narrated or watched videos.


## What is the Peter principle?

### Bibliography for this page

- [P-TIME] TIME, 28 March 1969; read 18 December 2026: //content.time.com/time/subscriber/article/0,33009,839972,00.html
- [P-QJE] Alan Benson, Danielle Li and Kelly Shue, Quarterly Journal of Economics 134(4), 2085–2134, 2019, online 16 August 2019; full text read 18 December 2026 on the second author's site: //doi.org/10.1093/qje/qjz022
- [P-LAZEAR] Edward P. Lazear, Journal of Political Economy 112(S1), S141–S163, February 2004, abstract; read 18 December 2026: //doi.org/10.1086/379943
- [P-IZA] Edward P. Lazear, IZA Discussion Paper 759, April 2003, earlier version, introduction; read 18 December 2026: //docs.iza.org/dp759.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| P001 | Peter and Hull's 1969 satire: “in a hierarchy, every employee tends to rise to his level of incompetence”. | [P-TIME], 28 March 1969, quotation as printed by TIME; [P-QJE], 2019, pp. 2090–2091. The serious tested mechanism is promotion on current performance when the next job needs different skills; the phrase is not a universal law. |
| P002 | One study: 131 US firms, 38,843 sales workers, 1,553 promotions, 2005–2011. | [P-QJE], 2019, p. 2087. Published sample, not the earlier working-paper sample. On-screen note names sales, years and averages. |
| P003 | Doubling relative sales raised monthly promotion probability by 32% over the base rate. | [P-QJE], 2019, pp. 2102–2104: 0.074 percentage points on a 0.23% monthly base. The short on-screen “odds” means this relative probability increase, not a logistic odds ratio. The animated count is a schematic transition to the estimate, not successive observations. |
| P004 | A manager with double the pre-promotion sales went with 6.1% lower sales per subordinate. | [P-QJE], 2019, p. 2105. Cross-person comparison between managers, net of subordinate and firm-month effects; not a team's before/after change, a causal effect of promotion or a forecast for this person. The single-line ?team sales each, manager who sold 2x? qualifies the ?6.1% readout as a comparison between managers. |
| P005 | Sales collaboration predicted better managers but was not consistently rewarded with promotion. | [P-QJE], 2019, p. 2089. Collaboration is sharing sales credit with colleagues; the authors could not pinpoint its channel. “Helping the team sell” is a plain-language skill schematic, not proof that collaboration caused better results. |
| P006 | A best-manager policy would raise average manager quality by up to 30%, a model estimate. | [P-QJE], 2019, pp. 2089–2090, 2131. Counterfactual average value added to subordinate sales, not a per-manager loss of 30%; text only. |
| P007 | Promotion also rewards those below; firms may accept the cost for incentives and fairness. | [P-QJE], 2019, pp. 2091, 2131. The authors caution against interpreting the results as evidence of mistaken beliefs or inefficiency. The page text explains the trade-off, without blame or advice; it is not an extra label in the drawing. |
| P008 | Lazear (2004): regression to the mean can produce apparent decline after promotion. | [P-LAZEAR], February 2004, abstract; [P-IZA], April 2003, introduction. A promotion threshold selects partly temporary good performance, which need not persist. Theory, not another field study. |
| P009 | Regression to the mean alone does not explain the sales study's negative relationship across managers. | [P-QJE], 2019, pp. 2122–2123. Lazear's model retains a positive cross-person link between prior sales and manager quality; the data's link is negative. No before/after decline is animated. |
| P010 | Not a law; one study of sales workers; averages, not every top seller. | [P001–P005]. The same invented adult stands for an average across 1,553 promotions; the numbers are study averages, not a forecast for one person. The person stays unchanged while tasks and the job's relevant skill change. |
| P011 | Four schematic teammates, unchanged bar heights, one desk becoming a manager's desk. | Authored example illustrating [P001–P005], not a measured team size or measured absolute sales. Whole picture exists at the opening; dim outlined teammates fill when the job gains team responsibility. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| One unchanged neutral adult at a large desk | No shrinking, sweating, blame or real person. The reader note identifies an invented person; the schematic job transition establishes no individual outcome. |
| Own-sales bar becomes a stub | Personal sales selected the person but are no longer the new job's measure. Its shrinking is a change in relevance, not a drop in the person's sales or ability. |
| Four seats fill into teammates | Retained outlines become filled figures; each fixed-height sales bar is present at the opening. Neither the count nor the bar heights reproduce raw study data. |
| Closing deals and helping the team sell | Two retained skill signals hand attention from the selection criterion to team responsibility. Both row names use one line; the reader note states that collaboration predicted better managers, without establishing a cause. |
| Large readout and retained underline | +32% gives way to −6.1%, explicitly between managers. The underline changes shape and color with the readout; it is an emphasis mark, not a sales series. |
| One-line measure caption above the large number | The caption names promotion odds when sales double, then team sales each for a manager who sold 2x; the incentive benefit is explained in page text. |
| Sixteen seconds and final hold | Authored reading time compresses a job change; no real elapsed time, individual trajectory or universal promotion rule is implied. |


## What is the Dunning-Kruger effect?

### Bibliography for this page

- [D-KD] Kruger and Dunning, Journal of Personality and Social Psychology 77(6), December 1999, pp. 1121-1134; publisher PDF hosted by Gwern; read 20 December 2026: //www.gwern.net/doc/psychology/1999-kruger.pdf
- [D-ABSTRACT] Kruger and Dunning, December 1999, PubMed abstract; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/10626367/
- [D-KM] Krueger and Mueller, Journal of Personality and Social Psychology 82(2), February 2002, abstract; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/11831408/
- [D-N16] Nuhfer and colleagues, Numeracy 9(1), article 4, 7 January 2016, abstract only; read 20 December 2026: //digitalcommons.usf.edu/numeracy/vol9/iss1/art4/
- [D-N17] Nuhfer and colleagues, Numeracy 10(1), article 4, 3 January 2017, abstract only; read 20 December 2026: //digitalcommons.usf.edu/numeracy/vol10/iss1/art4/
- [D-J21] Jansen, Rafferty and Griffiths, Nature Human Behaviour 5, 756-763, online 25 February 2021; author PDF, methods, results and discussion read 20 December 2026: //cocosci.princeton.edu/papers/DK_NHB_Final.pdf
- [D-JABS] Jansen, Rafferty and Griffiths, 25 February 2021, PubMed abstract; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/33633375/
- [D-D23] Dunkel, Nedelec and van der Linden, Intelligence 96, 101717, 2023; Erasmus University repository full text read 20 December 2026: //pure.eur.nl/ws/portalfiles/portal/146015357/1-s2.0-S0160289622000988-main.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| D001 | Four 1999 studies tested Cornell undergraduates on humor, logical reasoning and grammar, then asked how they had done. | [D-KD], pp. 1123-1128; [D-ABSTRACT]. One chart represents quartiles of one test, rather than change over time or experience. |
| D002 | Bottom quarter: scored around the 12th percentile, guessed around the 62nd. | [D-KD], p. 1121; [D-ABSTRACT]. Summary across all four studies, not a reconstructed single-study dataset. Only these bottom-point ranks receive numeric labels. |
| D003 | Self-estimates rose gently with actual skill; top scorers slightly underrated their rank. | [D-KD], pp. 1123-1128. The middle points and top endpoint are schematic and unlabelled. Low scorers are never drawn more confident than high scorers. The steep actual-percentile line follows the quartile sorting. |
| D004 | The authors argued a dual burden: knowledge for a correct answer is also needed to recognize one. | [D-KD], pp. 1121-1122; [D-ABSTRACT]. A wrong selection passing its own faulty check illustrates an argued explanation, not an observed process inside a person's head. The inside caption explicitly identifies the authors' explanation and an example. |
| D005 | In Study 4 a 10-minute logic lesson after the test led low scorers to lower self-estimates. | [D-KD], pp. 1128-1131; [D-ABSTRACT] confirms the direction. No re-taken score, numeric training effect or individual trajectory is shown. The lesson card lands before the checker exposes the mistake, then the needle falls toward low. |
| D006 | Critics: much of this shape comes from statistics alone, including regression toward the mean plus a general better-than-average tilt. | [D-KM], 2002 abstract; [D-N16] and [D-N17], 2016-2017 abstracts. Quartile aggregation and noisy self-assessments can create much of the shape without the authors' proposed blind spot. This is a critique, not a finding that every gap is entirely mathematical. |
| D007 | Jansen, Rafferty and Griffiths's 2021 large online replication, with thousands of participants, still found a real blind spot among low performers. | [D-J21], methods, results and discussion; [D-JABS]. Grammar and logic tasks; an account with poorer answer discrimination among low performers fit better. The size and interpretation remain disputed. No platform brand or exact sample count is needed. |
| D008 | Dunkel, Nedelec and van der Linden's 2023 study of US survey data found a statistically significant but minimal effect. | [D-D23]. Self-estimated intelligence in US national survey data, a different domain from the original tests. No head count, age range or effect-size number is used. |
| D009 | The popular confidence-over-experience curve is not in the 1999 paper. | [D-KD], Figures 1-4, pp. 1124-1129. Each figure compares perceived and actual percentiles by quartile of one test. No origin story for the popular curve is asserted. |
| D010 | Four cards A, 7, B, 4; vowel on one side implies an odd number on the other. The correct cards to turn are A and 4. | [D-KD], p. 1128, footnote 4. This is the kind of logic item used in Study 4. Picking A and 7 is an authored wrong example, not a reported participant's answer. The card calls this the student's own check; the lesson identifies A and 4 as the correct selection. |
| D011 | The chart is schematic; only its bottom point uses the four-study summary numbers. The zoom shows the authors' explanation. | [D001-D005, D010]. The gauge has low and high endpoints without numeric values; it shows only the direction of self-estimate changes. The student is neutral and represents performance on one test, not intelligence or a diagnosis. |
| D012 | Measured: the gap. Argued: why. Large replications find a real but disputed share. | [D002, D004, D006-D008]. Measurement, proposed explanation and statistical critique are separate. The page asserts neither universal proof nor complete disproof. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Four quartile columns, a steep actual line and a gently rising self-estimate line | One test's sorted results. The lines already exist at the opening; a retained tracer follows the estimate line. Middle points are schematic and have no numbers. |
| Large scored and guessed ranks beside the lowest-scorer bracket | Approximately 12th and 62nd are the four-study summary, not two raw scores or a new combined dataset. Axis endpoints are a percentile scale. |
| Neutral student, card puzzle, own-check card and checker | An example of the authors' proposed self-checking mechanism. These are not measurements of someone's thoughts. No person is mocked or given a diagnostic label. |
| Two sequential selections, then one checker, then the needle | The wrong A-and-7 pair passes the faulty shared rule before the self-estimate rises. Retained marks change in place; no score is inferred from the gauge. |
| A full-size lesson card slides in, followed by re-checking A and 7 and a lower needle | The lesson names A and 4. The checker changes its tick to a cross over the original wrong picks before the needle falls. Training changed self-estimates after the original test; it does not make an earlier test score rise. |
| Shared direct zoom into an amber box beside the lowest-scorer gap and back out | A text-free student-and-four-cards miniature marks one explanatory depth, with camera travel separated from the inside mechanism. The chart's final gap remains: training does not erase the original measured result. |
| One coral bracket and a retained statistical-critique caption in the lower-right chart space | Coral emphasizes the measured gap only. Three short lines are present from the beginning in dim text and become clearer at the end, without an underline. |
| Sixteen seconds with a final hold | Authored explanation timing, not a longitudinal learning curve or measured speed of thought. Title, stage and note can be hidden together; depicted words remain. |


## What is the sunk cost fallacy?

### Bibliography for this page

- [S-OS] OpenStax, Principles of Economics 3e, section 2.1, 14 December 2022; read 20 December 2026: //openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint
- [S-FED] Federal Reserve Bank of St. Louis, Open Vault, 18 March 2020; read 20 December 2026: //www.stlouisfed.org/open-vault/2020/march/three-ways-think-like-an-economist
- [S-AB] Arkes and Blumer, Organizational Behavior and Human Decision Processes 35, 124-140, 1985; full paper, archive capture 27 September 2026, read 20 December 2026: //web.archive.org/web/20260927030553/https%3A%2F%2Fcognition.aau.at/bg/BA/Arkes%20%26%20Blumer%201985.pdf
- [S-TY] Tan and Yates, Organizational Behavior and Human Decision Processes 63(3), 311-319, September 1995; read 20 December 2026: //gwern.net/doc/psychology/cognitive-bias/sunk-cost/1995-tan.pdf
- [S-SLE] Sleesman and colleagues, Academy of Management Journal 55(3), 541-562, June 2012; read 20 December 2026: //gwern.net/doc/psychology/cognitive-bias/sunk-cost/2012-sleesman.pdf
- [S-MMM] McAfee, Mialon and Mialon, Economic Inquiry 48(2), 323-336, April 2010, RePEc abstract only; read 20 December 2026: //ideas.repec.org/a/bla/ecinqu/v48y2010i2p323-336.html
- [S-ROTH] Roth, Robbert and Straus, Business Research 8, 99-138, online 19 September 2014; read 20 December 2026: //link.springer.com/article/10.1007/s40685-014-0014-8
- [S-KLEIN] Klein and colleagues, Social Psychology 45(3), 142-152, 2014; read 20 December 2026: //research.unipd.it/bitstream/11577/2688304/1/ManyLabs.2014.SP.fulltext.pdf
- [S-BWM] Bialek, Wegrzyn and Meyers, Economics and Business, 30 June 2021, journal abstract; read 20 December 2026: //journals.ue.poznan.pl/ebr/article/view/428

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S001 | A sunk cost is money, effort or time already spent that cannot be recovered. The economic rule considers future costs and benefits. | [S-OS], section 2.1; [S-FED]. The closing stage states this economic rule, without a personal checklist. |
| S002 | The sunk cost effect is a greater tendency to continue after investing money, effort or time. Its workplace form is escalation of commitment, continuing a losing course of action. | [S-AB], definition; [S-SLE], definition of escalation. Prior payment being the reason is distinct from every decision to continue. |
| S003 | Ohio University Theater, 1982-83: prices of $15, $13 and $8 assigned at random after buyers had chosen to buy; 54 buyers analysed. | [S-AB], Experiment 2: first 60 buyers, six couple-buyers excluded; group sizes 18, 19 and 17. Ten plays, identical season tickets; the buyer never selects a price. |
| S004 | First five plays: average tickets used per buyer were 4.11, 3.32 and 3.29 for $15, $13 and $8. | [S-AB], Experiment 2. Original paper's averages, not independently duplicated means. Full price exceeded each discounted group in a priori one-tailed tests, p below .05; only season half was significant in the overall analysis. The two drawn groups differ by 0.82, labelled about 0.8 tickets. |
| S005 | Last five plays: 2.28, 1.84 and 2.18, not significantly different; the price gap faded 6 to 9 months after purchase. | [S-AB], Experiment 2. Original paper's averages. Middle value is 1.84: the text layer has 1.S4, and this reading reproduces the stated overall mean 2.09. The dim caption no real gap means no statistically significant group difference, not identical averages. |
| S006 | The measure is tickets used per buyer, counted from stubs, not plays seen. The $13 group (3.32, then 1.84) is left off the bars. | [S-AB], Experiment 2. Guest tickets were included; package quantity is ambiguous. Figures and booklet leaves are schematic; only two of the three price groups are drawn. The 0-5 range is an axis, not a stock of tickets per person. |
| S007 | In a hypothetical radar-blank-plane question, 41 of 48 students funded it with $10 million already spent versus 10 of 60 with nothing spent. | [S-AB], Experiment 3; [S-TY], 1995, restates the result. Student questionnaire, not an observed business investment. |
| S008 | Continuing can be rational because of information, reputation and financial or time constraints. | [S-MMM], 2010 abstract only. No specific mathematical models or full-text findings are asserted. |
| S009 | The effect weakens with time since payment in decisions about using what was paid for. | [S-ROTH], one meta-analysis, online 2014, volume dated 2015. This qualifier is about utilization decisions, not a universal clock for all commitment. |
| S010 | Many Labs, 2014: a paid-versus-free ticket version replicated with 6,330 participants: the pooled effect was clear, though only half the samples were significant on their own. | [S-KLEIN]. This item had 6,330 participants; the whole project had 6,344 across 36 samples. None of those samples reversed the direction. It did not replicate the theater field experiment itself. |
| S011 | A 2021 direct replication of Staw's classic escalation study, N = 365, found no evidence of escalation. | [S-BWM], abstract. Participants invested more in more promising projects. The page does not imply that every escalation result failed. |
| S012 | The drawing shows two randomized-price groups, two season halves and schematic neutral buyers. | [S003-S006]. The same two copies run on one shared comparison clock and aligned 0-5 scale. No individual trajectory or season-long effect is inferred. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two identical people holding identical booklets | Neutral schematic buyers, representing group averages. Ten schematic stubs in two rows represent the same ten plays ahead, not literal ticket stock or single people. Covers open 112 px; stubs travel in successive one-second flights. |
| A die and a ticket window deal retained price tags to booklets | Prices were randomized after the decision to buy; there is no choice between prices. The window and die sit above both lanes, clear of buyers and bars. Tags start at the window, and the die turns first. |
| Ten numbered play markers with a divider after play 5 | One theater season; the bars name the first five and last five. The sweep advances the two copies together; playback speed is authored, not measured time between plays. |
| Four bars, shared baseline and 0-5 range, large changing numbers | Average tickets used per buyer in each half, as printed in the original paper. Both lanes share a 574 px baseline and 54 px per ticket: a 270 px 0-5 range. Bars are 76 px wide; 60 px readouts begin at 0, with no dark inset band. No percentages are derived. |
| Coral first-half bracket; small dim second-half bracket | About 0.8 tickets in the first half; no significant difference in the last half. A 12 px coral bracket beside the discounted first-five bar spans 3.29 to a dashed 4.11 reference from the full-price bar in beat 4. Its whole caption has dark backing to the left. Late in beat 5, a dim bracket follows the two last-five heights beside the rightmost bar, with its whole caption above it and below the readout. The later gap is 5.4 px on the same scale, not zero. |
| Tags dim together, followed by a final hold | Prior payments are unrecoverable. The finished picture retains both halves and prices; it does not establish that keeping going is always irrational. |
| Shared page kit and comparison; sixteen seconds | Retained marks and minute caption anchors, no global entrance fade. Gap captions show whole at the start of their bracket beats, with no letter clipping. Full labels use measured horizontal fitting at 36 px height. Labels can hide together; depicted words stay. The drawing is not advice, a diagnosis or a universal effect. |


## What is the fundamental attribution error?

### Bibliography for this page

- [F-APA] APA Dictionary of Psychology, fundamental attribution error, updated 15 November 2023; read 21 December 2026: //dictionary.apa.org/fundamental-attribution-error
- [F-GM] Gilbert and Malone, Psychological Bulletin 117(1), 21-38, 1995; read 21 December 2026: //dtg.sites.fas.harvard.edu/Gilbert%20%26%20Malone%20%28CORRESPONDENCE%20BIAS%29.pdf
- [F-JH] Jones and Harris, Journal of Experimental Social Psychology 3(1), 1-24, 1967; scanned paper, read 21 December 2026: //is.muni.cz/el/phil/jaro2018/PSX_512/um/Jones_Harris_Attribution_error.pdf
- [F-CAR] Carleton College Department of Psychology, CB Research Module, Part C, undated; read 21 December 2026: //ci.psyc.sites.carleton.edu/jones-harris-1967-inferring-personal-qualities-when-observed-behavior-is-situationally-constrained/
- [F-OS] OpenStax, Psychology 2e, section 12.1, 22 April 2020; read 21 December 2026: //openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology
- [F-ML] Klein and colleagues, Many Labs 2, Advances in Methods and Practices in Psychological Science 1(4), 443-490, 24 December 2018; read 21 December 2026: //scholarlypublications.universiteitleiden.nl/handle/1887/74652
- [F-FORRT] FORRT Replication Atlas, Miyamoto and Kitayama 2002 entry, undated; read 21 December 2026: //forrt.org/flora-replication-atlas/doi/10.1037/0022-3514.83.5.1239/
- [F-MILLER] Miller, Journal of Personality and Social Psychology 46(5), 961-978, May 1984; PubMed abstract, read 21 December 2026: //pubmed.ncbi.nlm.nih.gov/6737211/
- [F-NN] Norenzayan and Nisbett, Current Directions in Psychological Science 9(4), 132-135, August 2000; read 21 December 2026: //www2.psych.ubc.ca/~ara/Manu%73cripts/Norenzayan&Nisbett%20current%20dir.pdf
- [F-NPCN] Nisbett, Peng, Choi and Norenzayan, 2001, author manuscript; read 21 December 2026: //public.websites.umich.edu/~nisbett/images/cultureThought.pdf
- [F-MALLE] Malle, 2006, PubMed abstract; read 21 December 2026: //pubmed.ncbi.nlm.nih.gov/17073526/
- [F-WSV] Walker, Smith and Vul, Decision, online 4 April 2022; read 21 December 2026: //www.mit.edu/~k2smith/pdf/Walker_Smith_Vul_CorrBias_2022.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F001 | The fundamental attribution error explains someone's behavior by who they are while giving too little weight to their situation. It is also called the correspondence bias. | [F-APA], updated 15 November 2023; [F-GM], 1995. The names are often used interchangeably; some researchers distinguish the observed pattern from its proposed explanation. |
| F002 | Lee Ross named it in 1977. | [F-GM]; [F-OS]; [F-WSV]. These opened sources establish the naming; the original chapter is not used directly. |
| F003 | Jones and Harris, 1967: 51 Duke University students read a short essay arguing one side of an issue, presented as another student's exam answer. | [F-JH], Experiment I, pages 4-6; [F-CAR]. The 51 were split across four groups: 25 were told the exam question had set the side (10 and 15 readers), 26 that the writer had chosen it. Both depicted readers are in the assigned groups; only the essay direction changes. |
| F004 | Average estimates were 44.1 for the assigned for-essay and 22.9 for the assigned against-essay on a 10-70 scale. | [F-JH], Table 1; [F-CAR], matching rounded means. About 21 points apart is arithmetic on these means. Ten to fifteen readers per group; estimates of the writer's real view, not measured real views. |
| F005 | When writers chose their side, average estimates were 59.6 for and 17.4 against, about 42 points apart. Readers adjusted for assignment, but only about half way. | [F-JH], Table 1; [F-CAR]; interpretation also in [F-GM]. The gap is about twice the assigned gap. These are different condition averages, not a change measured within individual readers. |
| F006 | The 10-70 scale has no true neutral point. If readers fully discounted assignment, the two assigned estimates would meet. | [F-JH], pages 5-6; [F-CAR]; [F-WSV]. Only the endpoints are labelled: writer strongly against at 10 and writer strongly for at 70. There is no measured correct level for a single essay. |
| F007 | The correspondence-bias pattern held up in a large 2018 replication across many countries; FORRT records it as successful. | [F-ML]; [F-FORRT]. Many Labs 2 repeated a 2002 correspondence-bias task, rather than the original 1967 procedure. No sample total or effect size is asserted. |
| F008 | Its size varies with culture and with how visible the situation is. | [F-MILLER], 1984 abstract; Choi and Nisbett 1998 as reported in [F-NN], 2000, and [F-NPCN], 2001. The two later summaries share a research group; the 1998 paper was not opened and no numbers from it are used. This does not imply opposite behaviors in two cultures. |
| F009 | It is not the actor-observer effect, which a 173-study meta-analysis found near zero overall. | [F-MALLE], 2006 abstract; [F-OS] also gives the study count. The actor-observer comparison concerns explaining oneself versus others, rather than how an observer weighs a known situation. |
| F010 | Whether this pattern is an error at all is debated. | [F-GM], 1995, discusses appropriate inferences and limits of laboratory evidence; [F-WSV], 2022, argues that probabilistic reasoning can also produce an inference from an assigned essay. The drawing states the classic full-discount comparison, not a universal judgment of irrationality. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two identical neutral readers, AGAINST on the left and FOR on the right, matching the ends of the scale | Schematic figures stand for condition averages. The essay is a short essay arguing one side of an issue, presented as another student's exam answer; its subject is not shown. |
| One shared exam instruction and two traveling stamps | The exam question set the side in both copies; there is no chance device or difference in knowledge of assignment. The 36 px side assigned stamps start dim on the exam card, travel together, and remain on the sheets. |
| Reading signals travel from sheets toward heads | Schematic reading, on one shared comparison clock. Signals are transient and absent from reader part selections. |
| Two large readouts reach one shared scale | Average estimates 44.1 and 22.9, to one decimal. The 100 by 90 px markers carry question marks throughout authored travel and show their fixed means in amber only on landing at 8 seconds. No intermediate numerical estimates are shown. Small for and against tags name each landed number. |
| One coral bracket grows between assigned estimates | About 21 points, derived from the condition means. The zero-length bracket grows in beat four. Its 36 px captions, about 21 points and if fully discounted, both would meet, light together beside it. Full discounting would eliminate the gap without identifying a correct value for either writer. |
| Dim references and a wider dim bracket | Chosen-side average estimates 59.6 and 17.4, about 42 apart. These separate conditions provide context for partial adjustment; dim marks do not represent additional assigned readers. Reference values are shown only after the marks land. Their dim about 42 bracket and all reference values sit above the scale, clear of the coral comparison and the study note. |
| Ends only, no middle reference | The original scale has no true neutral point. The drawing shows neither a midpoint nor a known real attitude. |
| Shared page kit and comparison, sixteen seconds | Calm opening with retained geometry and authored motion, followed by a final hold from 12.6 seconds. Captions retain minute attachment points before their comparison beats, with no placeholder words or reference question marks. Only traveling assigned markers show question marks; fixed means replace them at landing. Title, stage and study note can hide together; depicted words stay. Figures, paths and timing are schematic. |


## What is the planning fallacy?

### Bibliography for this page

- [L-BGR] Buehler, Griffin and Ross, Journal of Personality and Social Psychology 67(3), 366-381, 1994; full paper, read 23 December 2026: //bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf
- [L-HJ] Halkjelsvik and Jorgensen, Psychological Bulletin 138(2), 238-271, 2012; PubMed abstract, read 23 December 2026: //pubmed.ncbi.nlm.nih.gov/22061688/

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| L001 | The planning fallacy is a sincere belief that one's own project will go to plan despite knowing most similar projects ran late. Kahneman and Tversky named it in 1979. | [L-BGR], introduction, crediting the 1979 work. The naming is attributed through this 1994 paper, not direct access to the original. No deceit or laziness is implied. |
| L002 | People build forecasts mainly from future plans and rarely from past experience. | [L-BGR], Studies 3 and 4. A proposed explanation, not the sole account of every forecasting error. |
| L003 | In 1994, 37 thesis students were asked; among the 33 who finished during the study, the average best guess was 33.9 days and the average finish was 55.5 days. Fewer than a third of all 37 met their best guess. | [L-BGR], Study 1 and Table 1. The averages concern the 33 finishers; the fraction uses all 37, not only finishers. |
| L004 | One 1994 experiment gave psychology students the same computer assignment, about one hour long. Three groups took part; two are shown. Both have past tasks; only one links them to the new task before forecasting. | [L-BGR], Study 4. Students were randomly assigned to control, recall, or recall-relevant conditions. Recall-relevant students described past assignments, said when this task would finish if it went as usual, and described how that could happen. Figures and the linked row are schematic, not literal equipment. |
| L005 | Asked for a date: average forecast 5.5 days, average finish 6.8 days, 1.3 days late. | [L-BGR], Study 4, Table 4, control group. Day values are measured from forecasting, not hours spent actively working. The coral gap is subtraction of the printed means. |
| L006 | Linked past tasks first: average forecast 7.0 days, average finish 7.0 days, right on average. | [L-BGR], Study 4, Table 4, recall-relevant group. The printed difference is minus 0.1 day because of rounding; on time means about zero average bias, not exact equality or every student meeting a forecast. |
| L007 | Recalling past assignments without linking them to the new task did not remove the bias. | [L-BGR], Study 4, recall-only group. This third group is omitted from the drawing but its existence is stated on screen. |
| L008 | Actual finishing times did not differ reliably between groups; only the forecast moved later. | [L-BGR], Study 4. Near-aligned finished tasks at 6.8 and 7.0 days retain the small observed difference. The boxes mark days going by at the same rate in both bands. They do not show working speed, which was not measured; days until finishing include time spent on other things. |
| L009 | Right on average is not the same as precise: misses were about as large in every group, around 1.9 days. | [L-BGR], Study 4: mean absolute errors of 1.8, 2.0 and 1.9 days, with no reliable difference. The linked group stopped leaning late; individual errors did not shrink reliably. Students in one experiment do not establish a universal effect. |
| L010 | A 2012 summary of studies found guessing too short more commonly reported in engineering and management studies, but not in psychology studies. | [L-HJ], abstract only. The finding concerns the balance of reported underestimates and overestimates by literature, not every person, job or task. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two full-width bands; identical neutral students and the same three past tasks to the left of day 0 | Schematic figures represent group means, not two observed individuals. Both students have a past. Only the lower band ties past tasks to this task. Past tasks stand before day 0 because they came first, not at a measured date. |
| The lower heap of past tasks opens into a linked row that points at day 0 | Linking past assignments to this assignment before forecasting, 2.0-3.8 seconds. The upper student is asked for a date without that linking instruction, and the upper heap stays closed. |
| Flags above two aligned day scales; the task below them | The same 0-8 day mapping in both bands, 72.5 px per day, days named once. Flags travel at 4.0-6.2 seconds. Question marks remain until landing, then fixed 56 px values replace them. No interpolated numerical claims. |
| One task box travels in each band on the same clock | The same assignment arrives in 1.4 seconds. Both boxes then move as the days go by, the leading edge marking the day; the upper stops at 6.8 and the lower at 7.0. This is elapsed time, not working speed or recorded behavior. |
| Coral bar grows after the upper task passes its flag | The control group average of 1.3 days late. Only this discrepancy is coral. The lower band reads about on time, meaning about zero mean bias. The finished boxes stay almost vertically aligned; the linked student never finishes sooner. |
| A dashed line drops from the upper 5.5 into the lower band; an amber arrow then runs from it to the flag at 7.0 | The forecast shifted later. The arrow stops at 13.2 seconds, leaving a 2.8-second final hold. It does not depict faster work or smaller individual errors. |
| Calm opening; results appear only when reached | Both students, heaps, scales, flags and tasks exist from the first frame. Finish values and gap words are absent until reached, so nothing hints at the ending. No global fade, percent scale, personal advice or third band. Title, stage and scope note hide together; depicted words remain. |
| One 1994 student experiment. Averages; 3 groups, 2 shown. | Study scope stays on screen. Timing, figures and the linked row are schematic. The picture neither depicts the thesis study nor generalizes one student experiment to every workplace. |


## What is the curse of knowledge?

### Bibliography for this page

- [C-NEWTON] Newton, Stanford dissertation, 1990; unpublished student study, method, results, Table 1 and song list; read 23 December 2026: //gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1990-newton.pdf
- [C-KEYSAR] Keysar and Henly, 2002; PubMed abstract, read 23 December 2026: //pubmed.ncbi.nlm.nih.gov/12009039/
- [C-KRUGER] Kruger and others, 2005; PubMed abstract, read 23 December 2026: //pubmed.ncbi.nlm.nih.gov/16393025/
- [C-RYSKIN] Ryskin and Brown-Schmidt, 2014; PubMed abstract, read 23 December 2026: //pubmed.ncbi.nlm.nih.gov/24667826/
- [C-CAMERER] Camerer, Loewenstein and Weber, 1989; title and date only, confirmed 23 December 2026: //doi.org/10.1086/261651

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| C001 | Knowing something makes it hard to imagine not knowing it. The phrase curse of knowledge was in use by 1989. | [C-CAMERER], title and date only; this does not establish who coined the phrase. [C-NEWTON] supplies the tapping example often used to illustrate it. |
| C002 | In 1990, 40 Stanford students each tapped three well-known songs with a finger while a partner tried to name them. They sat back to back. | [C-NEWTON], Study One method. Forty pairs and three songs each yield 120 songs. Neutral figures stand for the two roles, not one pair performing all 120 songs. |
| C003 | On average tappers estimated a 50% chance that their partner had named the song. | [C-NEWTON], Study One results and Table 1. This is the average of percentage guesses about the partner's answer, not a count of expected songs. |
| C004 | Partners named 3 of 120 songs, or 2.5%. | [C-NEWTON], Study One results and Table 1; the method independently yields 120. The rate is 3 divided by 120. |
| C005 | Newton explains the gap by tappers hearing the melody in their heads along with the taps and finding it hard to set that melody aside. Partners hear only knocks. | [C-NEWTON], proposed explanation. The numerical guesses and correct answers were measured; the two thought panels are a schematic explanation, not measured brain activity. |
| C006 | The picture uses an example tune from the study's song list, with identical tap marks and gaps for both people. | [C-NEWTON], song list includes Twinkle, Twinkle, Little Star. Fourteen notes use pitches C C G G A A G, F F E E D D C. Notes seven and fourteen last twice as long. The melody is absent only from the partner's row. No lyrics or tune title are printed. |
| C007 | This is one unpublished student study from 1990, a dissertation, and we found no published repeat of it. | [C-NEWTON] is the dissertation. No published repeat was found in the source search of 23 December 2026; this is a search limit, not proof that none exists. |
| C008 | Later experiments found similar overconfidence in speech in 2002 and email in 2005. | [C-KEYSAR] and [C-KRUGER], abstracts only. These are related communication experiments, not repeats of the tapping study. |
| C009 | A related effect in judging other people's beliefs was less than half as large as first reported; the strength of the wider effect is uncertain, which does not change what the tapping study counted. | [C-RYSKIN], 2014 abstract, seven larger experiments on a related false-belief effect. This does not directly revise the tapping study's 50% or 2.5%. |
| C010 | Both result bars use one 0 to 100% scale: the average guessed chance and the proportion of songs named. | [C-NEWTON], distinct quantities placed on one percentage scale. The track is 800 design pixels: 50% is 400 pixels and 2.5% is 20 pixels. No intermediate numerical claims appear while bars grow. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two large neutral people sit back to back at a table | Schematic roles from the method. A tapping finger and three evenly spaced traveling pulses demonstrate how only knocks reach the partner. Figures, routes, timing and pulse speed are illustrative. |
| Each person's outer thought panel contains a small dim rhythm | The tapper's panel contains notes above taps; the partner's has identical taps with an empty melody space. The complete outside picture is present from the first frame. |
| One camera trip opens into two large rows | Shared direct page zoom enters at 3.0-3.6 seconds and returns at 9.2-9.8. Notes are 32 pixels across; the inside fills most of the frame. Both rows use the same fourteen x positions and duration. |
| One playhead crosses the tune row, then one crosses the knocks row | From 3.6-6.4 the notes and taps light in order. From 6.4-9.2 the identical taps light at the same speed, with nothing in the melody space. The playheads are retained diagram marks, not selectable traveling pulses. |
| The upper bar grows from 9.8-11.4; the lower bar and gap grow together from 11.4-13.2 | The bars use one aligned zero and one full-scale endpoint. Values stay as question marks until landing, then show 50% and 2.5% at 56 pixels. No counting through invented estimates. |
| A coral bracket joins the two bar endpoints | The discrepancy between guessed chance and songs named, not a count of expected songs. The bracket is present as a small neutral mark at the start; its extent and coral emphasis grow with the lower result. A selected bracket gains thickness. |
| One unpublished student study, 1990. Example tune. | This scope note stays with the picture. The final outside picture holds from 13.2 to 16.0 seconds. Title, current stage and scope note hide together; the depicted words and numbers stay. |


## What is the spotlight effect?

### Bibliography for this page

- [W-GILOVICH] Gilovich, Medvec and Savitsky, 2000, Journal of Personality and Social Psychology 78(2), Studies 1 and 2 and the main parts of Studies 3 to 5; read 25 December 2026: //doi.org/10.1037/0022-3514.78.2.211
- [W-SCENT] A 2022 preprint on scent and self-awareness; abstract only, read 25 December 2026: //doi.org/10.31234/osf.io/hgaqm

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| W001 | The spotlight effect is thinking that more people notice you than really do. | [W-GILOVICH], the authors' definition and explanation. The picture separates the wearer's feeling from the room and the identification task. |
| W002 | In a 2000 study, 15 students each wore a T-shirt with a singer's face, selected because most students would be embarrassed to wear it. They briefly entered a room of other students and left again. | [W-GILOVICH], Study 1 method. The people in the room were filling in forms. The guess was collected after leaving the room; the room is a schematic setting, not a claim that guesses were collected at its table. |
| W003 | On average, wearers guessed that 46% of the people in the room could say who was on the shirt. Only 23% could. | [W-GILOVICH], Study 1 and footnote 3. These are average shares over 15 sessions, with 64 observers in total, not fractions of the four illustrated people. |
| W004 | In another study, 15 other students wore a shirt they liked. They guessed 48%, and 8% could say who was on it. | [W-GILOVICH], Study 2 and footnote 3. A separate condition, described in the text only. |
| W005 | The researchers think we start from how strongly we feel it ourselves, then do not adjust enough for what others see. | [W-GILOVICH], proposed explanation, supported but not proved by Studies 4 and 5. The close-up, beam and turning heads show how the moment may feel, not measured attention or brain activity. |
| W006 | These were small studies, mostly students at one university, and we found no direct repeat of the T-shirt test. | [W-GILOVICH], sample and setting. No direct repeat was found in the supplied research search dated 25 December 2026. This is a search limit, not evidence that none exists. |
| W007 | A later scent study, shared in 2022 before formal publication, found people underestimated how many others would notice it. | [W-SCENT], abstract only. The abstract states the direction and connects it to self-awareness; no further method, effect size or publication-status claim is made. |
| W008 | The T-shirt test counted who could say who was on the shirt, not who saw it or what they thought of it. | [W-GILOVICH], Studies 1 and 2 identification task. Seeing, looking and judging are not equivalent to identifying the pictured person. |
| W009 | Four others fill in forms. The real rooms held two to six people. | [W-GILOVICH], Study 1 method; four was the most common room size. Every illustrated observer has the same neutral pose; no observer is used as a percentage token. |
| W010 | One scale from 0 to 100%, with the guess above and the real share below. | [W-GILOVICH], Study 1 average shares. The scale is 1000 design pixels; the pins land exactly 460 and 230 pixels from zero. Numbers stay question marks until each pin lands. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| One standing wearer, one long table, four people with forms | Schematic room, neutral figures and featureless pictured head. The wearer slides in with a small step from 0.6 to 2.8 seconds. All lasting outside elements have real starting geometry. No person laughs, points or represents one of the measured percentage shares. |
| A camera enters the shirt from 2.8 to 3.4 seconds | Shared direct page Zoom. Inside, a large shirt and four heads fill the frame from the first inner shot. The close-up is explicitly labelled how it feels. |
| Two flat cones swing onto the shirt from 3.4 to 5.6 seconds | The felt spotlight, not a physical light in the room. Cones change from dim blue to amber as they converge. They exist only inside the close-up. |
| Heads and eyes turn toward the shirt, first one side then the other, from 5.6 to 8.0 seconds | The wearer's felt attention, as a schematic of the authors' explanation. Each side takes 1.2 seconds; the real outside people keep looking down at their forms. |
| The camera returns from 8.0 to 8.6 seconds; the upper pin then travels until 10.8 | The feeling leads into the average guess, collected after leaving. The retained room supplies context for the result, not the location or time of questioning. The landing shows guessed 46% at 56 pixels. |
| The lower pin travels from 10.8 to 13.0 seconds, opening the coral bracket | The measured average share could say who was on it: 23%. The bracket connects the two endpoints at the finish. It is a small dim retained mark at the start and gains thickness when selected. No intermediate percentage is printed. |
| 15 wearers, one 2000 study. Average shares. | The scope note stays with the outside and inside shots. The finished picture holds from 13.0 to 16.0 seconds. Title, stage and scope note hide together; depicted words and numbers stay. Timing, figures and felt attention are schematic. |

## What is the Stroop effect?

### Bibliography for this page

- [T-STROOP] J. R. Stroop, 1935, Studies of interference in serial verbal reactions. Experiment I materials and Experiment 2, pp. 649–651 and Table III. Read 2026-12-28. //csusm.diehr.com/psyc362/2016-Spring-20995/readings/CogLab/4-Stroop-Effect-Stroop%281935%29.pdf
- [T-MACLEOD] C. M. MacLeod, 1998, Training on integrated versus separated Stroop tasks. Color-naming results and general discussion. Read 2026-12-28. //uwaterloo.ca/memory-attention-cognition-lab/sites/default/files/uploads/files/trainstroop.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| T001 | Naming ink colors took longer on average when the ink spelled a different color name than when it filled squares. | [T-STROOP], Experiment 2 and Table III. The delay is a difference between sheet averages. Individual responses could vary. |
| T002 | For the word “red” in blue ink, the correct response is “blue”, just as for the blue square. | [T-STROOP], materials and color-naming instruction. The first pair illustrates the task. The separate tag identifies what the word says. |
| T003 | In the 1935 paper the same 100 students named colors aloud on separate sheets of squares and of words in other ink colors. | [T-STROOP], Experiment 2 procedure. Each student did two sheets of each kind. Half began with squares and half with words. |
| T004 | Both kinds of sheet used the same inks in the same order, so the right answers were the same. | [T-STROOP], materials. The drawing uses an illustrative sequence of three items from a task with 100 colors per sheet. |
| T005 | The averages per 100 colors were 63.3 seconds for squares and 110.3 for words, including the penalty for uncorrected mistakes. | [T-STROOP], Experiment 2 procedure and Table III, combined row. Each error left standing added twice that sheet's mean time per item. The scores depend on this test and scoring rule. |
| T006 | A familiar word may offer a competing answer that slows naming the ink. | [T-STROOP], interpretation of the color-naming result. The proposed competition is an explanation of the delay. Timing alone cannot establish its cause. |
| T007 | A square and a word also differ visually. | [T-STROOP], materials. This comparison alone cannot isolate the share of the delay due to reading. |
| T008 | In later tests with other materials, practice reduced the delay and some delay remained. | [T-MACLEOD], color-naming results and general discussion. Single items and neutral strings of letters give a separate comparison. Only the direction of the change carries over. |
| T009 | Three of 100 items. The answers in both rows are blue, red, green. The words say red, green, blue. The words took 47.0 more seconds per 100 colors on average. | [T-STROOP], materials and Table III. The order shown is schematic. The adjusted difference is 110.3 minus 63.3. The two kinds of sheet were done separately and share a scale here. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Three evenly spaced squares above three words | The ink stays constant down each column. Each word names a different color from its ink. All six ink names are visible in fixed positions from the start. |
| Two amber markers move to “blue” from 0.6 to 2.4 seconds | Both names light up on arrival and stay lit. This pairs the correct spoken answers across two separate sheets. |
| The markers wait while the underline opens into “says red” beside “blue” from 2.4 to 4.6 seconds | The tag identifies the printed word. Both ink answers remain blue. |
| Two bars grow at the same speed from a shared zero line from 4.6 seconds | Each marker follows the fraction of its row's adjusted mean reached so far. It lights “red” and then “green”. Individual response times are schematic. |
| Each marker reaches “green” as its score appears, at about 8.6 and 11.6 seconds | Eight design pixels per second give lengths of 506.4 and 882.4 pixels. The words marker continues after the squares marker stops. |
| A coral bracket opens from 11.6 to 13.0 seconds | The extra 376 pixels represent 47.0 seconds for the whole sheet. The result holds for three seconds. Selecting the bracket thickens it and the label. |
