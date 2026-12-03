# Facts and simplifications: research assets

For the renderer/reviewer. Covers the default labels, captions, geometry, quantities
and motion in the 21 research pieces and all 28 showcase frames. This is not a film
script. Asset calls and limits are in `ASSETS-RESEARCH.md`.

This task prohibits network access. The references below identify textbook/topic
bases from established knowledge; their texts, editions, URLs and page numbers were
not fetched or checked during this task. There are no purported quotations or
invented page citations. Exact source-page verification is **UNVERIFIED**. Numerical
examples were instead calculated and tested locally. Custom labels/data supplied by
a future author require their own fact record; they are not endorsed by this file.

## Reference key

| Key | Basis and relevant subject |
|---|---|
| ST | Moore, McCabe & Craig, *Introduction to the Practice of Statistics*: descriptive statistics, random sampling, sampling distributions, inference and correlation. Also Illowsky & Dean, *Introductory Statistics* (OpenStax), corresponding topics. Edition/page not specified here. |
| EP | Gordis, *Epidemiology*: descriptive studies, cohort and case-control designs, randomised trials, confounding and bias. Also Rothman, Greenland & Lash, *Modern Epidemiology*, study design and validity. |
| EX | Shadish, Cook & Campbell, *Experimental and Quasi-Experimental Designs for Generalized Causal Inference*: causal comparisons, random assignment and validity. |
| CA | Hernán & Robins, *Causal Inference: What If*: common causes, exchangeability, selection and causal diagrams. |
| RP | Greenhalgh, *How to Read a Paper*: research questions, study design, critical appraisal, evidence hierarchies and reading paper sections. |
| SR | Cooper, Hedges & Valentine (eds.), *The Handbook of Research Synthesis and Meta-Analysis*: synthesis, availability/publication bias and funnel plots. |
| CB | Nickerson (1998), “Confirmation bias: A ubiquitous phenomenon in many guises,” *Review of General Psychology*: biased search, interpretation and recall. Supports the cognitive-bias component beyond ST/EP. |
| WA | Wald's wartime statistical work on aircraft survivability; Mangel & Samaniego (1984), “Abraham Wald's Work on Aircraft Survivability,” *The American Statistician*: inference from surviving aircraft and missing losses. This is the historical basis, not a source for the invented plane drawing. |
| WR | Gastel & Day, *How to Write and Publish a Scientific Paper*: paper structure, submission, editorial decisions and review/revision. |
| RR | National Academies, *Reproducibility and Replicability in Science* (2019): replication as examining findings using new data. |
| PV | Wasserstein & Lazar (2016), “The ASA's Statement on p-Values: Context, Process, and Purpose”: interpretation, model assumptions, effect size versus statistical significance. Complements ST. |
| NM | Abramowitz & Stegun, *Handbook of Mathematical Functions*, erf approximation 7.1.26: numerical implementation of normal tail area. |

## Common visual conventions

- **Simplified:** diagrams are conceptual teaching models, not photographs or universal
  descriptions of scientific practice. Arrows must be read according to the individual
  entry: workflow, investigation, temporal follow-up or proposed causation.
- Teal/blue structures, amber information and coral attention are style conventions.
  In CI frames, teal means covers and coral means misses; amber is the fixed truth
  line and selected marker. In the funnel, hollow/solid is availability. No colour
  is a probability, confidence score or measure of study quality.
- **Not to scale:** people, paper cards, plane, workflow spacing, pyramid area and
  circle sizes. Repeated decorative marks inside cards carry no quantity.
  Explicit sampling and selection dot counts are meaningful and match their labels.
- Build overshoot, glows, breathing, leader rings and traversing highlighted arrows
  indicate attention or flow of information, not measurement noise or real time.
  Default frame values are evaluated at complete build. The sampling transfer frame
  retains the same selected IDs; intermediate positions are animation only.
- **Simplified numerical model:** statistical assets use the particular conditions
  stated below. They do not implement all study designs, estimands or inferential
  procedures. Numbers are synthetic examples, not findings about patients or people.

## 1. Scientific method — frame 0

| Labels / visual claim | Basis and scope |
|---|---|
| “Science is an iterative cycle”; “A useful route through research — simplified” | RP/EX: questions, models and empirical tests inform one another. A single rigid recipe is not universal. |
| “Question”, “Hypothesis”, “Prediction”, “Test”, “Analysis”, “Conclusion”, “New questions”; “Test a prediction” | A hypothesis is a proposed explanation; predictions are expectations derived from it under conditions. Observations/tests and analysis inform conclusions and further work. The words name stages, not seven necessary boxes in every study. |
| Return arrow; “Results can revise ideas, methods and the next question” | **Simplified:** a circular route rather than the many possible returns, collaborations and simultaneous investigations. Conclusions can support, challenge or leave uncertainty about a hypothesis; no “proved true” label is used. |

## 2. Randomised trial — frames 1–2

| Labels / visual claim | Basis and scope |
|---|---|
| “Eligible participants”, “Random assignment”, “Chance allocation”, “Intervention”, “Control”, “Compare outcomes”; “Assign by chance, then compare outcomes” | EP/EX: eligible enrolled participants are allocated to strategies by a random mechanism and outcomes compared. Random assignment differs from population sampling. |
| “Randomisation balances confounders on average” | Balance is in expectation, including unknown baseline causes; finite groups can differ by chance. Valid analysis and conduct still matter. |
| “A control may use placebo, usual care or another treatment” | EP: comparator choice depends on the question and setting; control does not necessarily mean no treatment. |
| “Coded assignment”, “Participants”, “Care team”, “Outcome assessors”; “Keep assignment unknown where feasible”; “Blinding reduces expectation effects” | EP: blinding can reduce behaviour and assessment effects from knowing assignment. These roles can be blinded separately; not every intervention can blind every role. The diagram is an available design strategy, not a claim that all RCTs are blinded. |
| “Allocation concealment prevents foreknowledge at enrolment”; “Blinding concerns who knows assignment after allocation” | EP: concealment protects the allocation decision before/at enrolment; blinding concerns subsequent knowledge. They are distinct safeguards. |
| Eight source people, two groups of four | **Simplified illustrative allocation:** exact equality is a diagram choice, not a guarantee of simple independent random allocation or balanced covariates. Icons are not outcome observations. No clinical effect is asserted. |

## 3. Observational designs — frames 3–6

| Asset and complete teaching labels | Basis and limits |
|---|---|
| Cohort: “Group by exposure; observe outcomes over time”, “Exposed”, “Not exposed”, “Outcome?”, “Follow over time”; “Can compare incidence; confounding may remain” | EP: a cohort starts from a defined population/exposure classification and observes outcomes over a period. The prospective example can compare incidence if outcomes/time are measured appropriately. Observed exposure is not random assignment. |
| “Simplified prospective example; cohorts can use past records” | EP: retrospective cohorts reconstruct exposure and subsequent outcomes from records. Arrow direction here is exposure to later outcome, not a requirement that data collection always starts prospectively. Five icons per arm are decorative, not risk denominators. |
| Case-control: “Select by outcome; compare earlier exposure”, “Cases / With the outcome”, “Controls / From the source”, “Prior exposure?”, “Look back / compare exposure” | EP: case-control sampling selects cases and controls representative of the source population's relevant exposure distribution. Inquiry travels backward toward earlier exposure. It does not reverse causal time. |
| “Controls should represent the population that produced cases”; “Case/control counts alone do not give population risk” | EP: investigator-selected case/control ratios do not directly estimate incidence. **Simplified:** risk-set sampling, nested designs, matching and the fact that some controls can later become cases are omitted. No odds ratio is displayed. |
| Cross-sectional: “Measure a population sample in one time window”, “One snapshot”, “Exposure”, “Outcome”, “At the same time”; “Can estimate prevalence with appropriate sampling”; “Usually cannot tell which came first” | EP: contemporaneous ascertainment can describe prevalence and associations; often cannot order exposure and outcome. **Simplified:** the window is not literally an instant; some exposures have independently known timing. |
| Case report: “Describe one case in detail”, “One case”, “Presentation”, “Observation”, “Follow-up”; “Can suggest new questions or rare phenomena”; “Without a comparison, it cannot establish treatment effects” | EP/RP: descriptive reports can alert to phenomena and generate hypotheses. A single uncontrolled clinical history cannot isolate an intervention effect from alternative explanations. **Simplified:** this is not a randomised single-case experimental design. |

## 4. Evidence pyramid — frame 7

| Labels / geometry | Basis and simplification |
|---|---|
| “Evidence pyramid — simplified”; “A conventional guide for treatment-effect questions” | RP: conventional hierarchies prioritise designs useful for average intervention-effect questions. The scope label is essential. |
| Top to bottom: “Systematic reviews”, “Randomised trials”, “Cohort studies”, “Case-control studies”, “Descriptive reports” | RP/EP/SR: a familiar introductory arrangement. **Simplified:** reviews need not contain trials, need not include a meta-analysis, and may be poor or inapplicable; the diagram is not an automatic quality ranking. Cross-sectional, qualitative, diagnostic, prognostic and mechanistic research are not exhaustively mapped. |
| “Quality and relevance matter at every level”; “A review inherits limits of its studies; no universal ranking” | RP/SR: biases, applicability, precision and the research question determine usefulness. A weak synthesis is not automatically stronger than a good primary study. Tier widths/heights have no numerical meaning. |

## 5. Population, sampling and uncertainty — frames 8–10

| Labels / numbers | Basis and calculation |
|---|---|
| “Population and random sample”; “Equal selection chances; no replacement”; “Population: 48”; “Sample: 12” | ST: simple random sampling without replacement from a finite frame. Fisher–Yates shuffle with a seeded PRNG chooses the first n unique indices. This is a deterministic teaching simulation of uniform selection. |
| “Each member has chance n / N = 0.25 of selection”; “Random sampling differs from random treatment assignment” | 12/48 = .25; any individual has n/N inclusion probability. No guarantee that this one sample perfectly matches every population property. Frame 9 moves the same IDs, not a new sample. Source slots becoming hollow mark selected identities without claiming people cease to belong to the population. |
| “Sample size and uncertainty”; “Sampling distributions of the mean; normal population”; rows n=9,36,144 and SE=4,2,1; “Population mean” | ST: for independent observations from N(0,12²), the mean is normal with SD 12/√n. The **sample means'** distribution narrows; the underlying observations do not become less variable. |
| “SE = population SD / √n; four times n halves SE”; “Model: independent observations. More data cannot fix bias” | Exact for independent common-variance observations; normality makes the displayed densities exact. **Simplified:** known SD, fixed zero mean, no clustering, finite-population correction, weighting, measurement error or selection bias. Densities use a common x/y scale and a finite plotting range; equal areas are implicit. |

## 6. Distribution — frame 11

| Labels / numbers | Basis and calculation |
|---|---|
| “Distribution: centre and spread”; “Histogram of illustrative observations”; axes “Count” and “Value” | ST: equal-width frequency bins count observations, not a smoothed density. The vertical maximum label equals the largest count. Horizontal endpoints are derived from the data and bracket extent; bin placement is a display choice. |
| Data: 1,2,2,3,3,3,4,4,4,4,5,5,5,6,7,9; n=16 | Invented observations, unit unspecified. Sum=67. |
| “Mean = 4.19”; “Median = 4”; “Sample SD / 2.01” | Mean=67/16=4.1875; median average of sorted positions 8 and 9 =4; sample SD=sqrt[Σ(x−mean)²/(n−1)]=2.0072784228. Rounded labels reflect those calculated values. |
| “Lower bracket: mean ± one sample standard deviation”; “This describes data spread, not uncertainty in the mean” | ST: bracket about 2.1802..6.1948. **Simplified:** no claim that a particular fraction is inside ±SD for these nonnormal data; no normal fit and no CI. SD is undefined for fewer than two observations. A singleton instead says “Sample SD needs at least two observations / One observation cannot estimate sample spread.” |

## 7. Confidence intervals — frame 12

| Labels / construction | Basis and limits |
|---|---|
| “Repeated 95% confidence intervals”; “New sample, new interval; the true value stays fixed”; “True value = 0” | ST: fixed population mean μ=0, known σ=1, n=25. Each simulated sample mean is μ+(σ/√n)Z for an independent standard-normal draw; this is the exact sampling distribution of the mean under the model. |
| Forty bars, “38 cover / 2 miss” | Each interval is mean ± 1.95996398454×0.2. Seed 17 happens to cover 38 of 40. No sample or interval was replaced to force that count. Colour comes from whether lo≤μ≤hi. Independent calibration over 12,000 intervals gave 11,429 covers, approximately 95.24%. |
| “About 95% cover in the long run; this batch can differ”; “Known-SD normal model; each interval covers or misses” | Frequentist coverage is a property of the repeated procedure under its assumptions, not a 95% posterior probability for the already realised fixed parameter/interval. **Simplified:** no estimated-SD t intervals, misspecification, dependencies, multiple comparisons or sequential stopping. No individual row carries a sampled probability. |

## 8. Effect size and p-value — frames 13–14

| Labels / values | Basis and calculation |
|---|---|
| “Effect size and statistical significance”; “A small p-value does not tell you the effect is important” | ST/PV: evidence against a null depends on uncertainty as well as magnitude. Statistical significance is not practical importance. |
| “Small, precise”; effect .1, SE .025; “p < 0.001” | z=4, two-sided p≈.00006337; CI [.0510009,.1489991]. An effect below the illustrative .5 threshold can give a small p. |
| “Larger, uncertain”; effect .8, SE .5; “p = 0.11” | z=1.6, p≈.10959858; CI [−.17998199,1.77998199]. A larger estimated effect can have a larger p; the CI includes both zero and effects beyond .5. This is uncertainty, not proof of no effect. |
| “Effect (difference units)”, “Practical threshold”, “Bars: 95% CIs. Amber: chosen practical threshold 0.5”; “Normal model, known SE; precision changes p at a given effect” | ST/PV: null=0, normal known-SE inference. Threshold .5 is an invented example, not a field-standard threshold. Effect units are arbitrary. **Simplified:** independent normal estimates, no design effects or multiplicity. |
| “What a p-value means”; “Two-sided z test: both tails count as at least this extreme”; “z under the null hypothesis”; “\|z\| = 2”; “p = 0.0455” | Under H0 and the model, Z~N(0,1), and p=P(\|Z\|≥2)≈.04550026. Both tails are shaded. The plotted normal curve stops at ±4; the computed probability includes the full tails beyond those limits. |
| “P(data at least this extreme \| null hypothesis + model)”; “Assume the null hypothesis and model conditions are true”; “The p-value is not the probability that the null is true” | ST/PV: more precisely, probability under the specified null model of a test statistic at least as incompatible with it as observed, using the prespecified extremeness rule. Not P(H0\|data), not the probability the findings are due to chance, and not the probability of the exact observed continuous data. |
| Tail computation | NM: erf approximation transformed to the normal two-sided survival probability, absolute error below about 1.5×10⁻⁷. Adequate for the displayed precision, not a replacement for a full statistical library. |

## 9. Confounding and correlation — frames 15–17

| Labels / geometry | Basis and scope |
|---|---|
| “Correlation can have a common cause”; “A confounder can create an association”; “Summer heat” → “Ice-cream sales” and “Drownings”; dashed “Association” | CA/EP: common causes can induce association without a direct causal link between the two outcomes. **Simplified conceptual example:** heat/season affects consumption and swimming exposure, which affects drowning opportunities. No measured rates, exact causal effects or assertion that heat is the only cause. |
| “Conceptual example: heat also changes swimming exposure”; “An association alone does not establish a causal effect” | CA: the intermediate swimming-exposure route is described rather than drawn as a fourth node. The dashed line has no arrowhead; it does not assert ice cream causes drowning. |
| “Scatter plot and correlation”; “Constructed example; r is computed from these points”; “r = 0.80” or “r = -0.80”; “n = 32”; “One point / one pair” | ST: Pearson r=Σ(x−x̄)(y−ȳ)/√[Σ(x−x̄)²Σ(y−ȳ)²]. Points use a centered x vector and residual vector projected orthogonal to it; y=r×normalised(x)+√(1−r²)×normalised(residual). Thus the sample correlations match ±.8 to numerical precision. Not fitted labels or simulated population estimates. |
| “r describes linear association, not causation”; “r near zero can still hide a strong nonlinear relationship” | ST/CA: Pearson's coefficient quantifies linear association; it need not detect all dependency. Unitless r is undefined when either variable is constant. Axes show arbitrary X/Y units and their computed extrema, not real-world quantities. |

## 10. Bias gallery — frames 18–24

| Asset / full teaching claims | Basis and simplification |
|---|---|
| Selection: “Who gets included can distort the picture”; “Group A: 20”, “Group B: 20”, “Included: 4”, “Included: 12”, “Unequal inclusion”, “Selected sample” | EP/CA/ST: unequal inclusion can change the distribution relevant to an inference. This invented sample changes the A proportion from 20/40=.5 to 4/16=.25. No population outcome estimate is made. |
| “Illustrative counts: inclusion differs between these groups”; “Bias depends on how selection relates to the study question” | EP/CA: selection may bias prevalence or causal estimates depending on mechanisms and target. Unequal counts alone are not a universal diagnosis of bias. |
| Survivorship: “Abraham Wald”; “Returning WWII aircraft were a selected sample”; “Observed returns”, “Missing aircraft”, “Survivors can hide vulnerability” | WA: Wald's survivability analysis addressed inference from damage on aircraft that returned, with losses absent. Conditioning on survival can reverse a naive interpretation of damage frequency. |
| “Observed damage excludes aircraft that did not return”; “Low survivor damage can reflect failure to return”; “Schematic plane and marks; not historical damage data” | WA/EP: low observed damage in some regions can be consistent with greater vulnerability there, given assumptions about exposure and survival. It is not proof that any unmarked region is vulnerable. **Invented:** aircraft outline and ten hit marks. No real damage map, exact counts, aircraft type, combat account or historical armour locations. The lost aircraft is a dashed outline with “?”, not a guessed damage pattern. |
| Confirmation: “Favouring evidence that agrees with an existing belief”; “Existing belief”, “Supporting evidence”, “Challenging evidence”, “Selective attention”, “Often discounted” | CB: confirmation bias can influence search, weighting, interpretation and recall. Icons and links are symbolic; no claim that all people do this in every context. |
| Balanced state: “Deliberately examine evidence that challenges the belief”; “Weigh both on quality”; “Test alternatives”; “Search, interpretation and memory can all be selective”; “Contrary evidence still needs the same quality checks” | CB/RP: deliberate consideration of alternatives is a corrective practice, not a guaranteed cure. Balanced scrutiny does not mean equal evidential weight or treating discredited claims as equally likely. |
| Publication: “Selective availability can change the visible evidence”; “Estimated effect”; “SE”; “More precise” (top), “Less precise” (bottom); “All studies shown solid” or “Solid: available / Hollow: missing” | SR: a common funnel convention puts effect horizontally and standard error vertically, decreasing toward the top. The pack supplies a complete synthetic dataset so missing studies can be explicitly outlined; actual missing studies are normally unknown. |
| “Synthetic example; dashed funnel: 0 ± 1.96 × SE” | SR/ST: approximate 95% reference funnel under a common true effect of zero and normal sampling. This is not an individual study CI and not a confidence region for an estimated pooled effect. The center is specified zero, not an estimated meta-analytic mean. |
| Forty-four synthetic points, 12 solid in selected mode | Invented paired positive/negative normal deviations at 22 SE values .08..1.0. Pairs make the full demonstration symmetric by construction. Illustrative selection keeps all with SE<.32 or positive z>1.96. This is a constructed availability mechanism, not a realistic publication model or observed literature. |
| “Asymmetry has other causes; it does not prove publication bias” | SR: heterogeneity, design differences, chance and other small-study effects can affect a funnel. Conversely, a symmetric funnel does not establish absence of bias. No funnel-based test is performed. |

## 11. Peer review and publication — frames 25–26

| Labels / relationships | Basis and simplification |
|---|---|
| “Submit”, “Editor”, “Reviewers”, “Revision”, “Decision”, “Reject”, “Accept”, “Publish”; “Review informs an editorial decision; revision can repeat” | WR: editors screen submissions, seek reviews when appropriate and make decisions; authors may revise and resubmit. Reviews feed back, revision loops and decisions are drawn. **Simplified:** reviewers' recommendations and the editor's revision request are condensed into a review-to-revision path; not every paper visits every box. |
| “Editors may reject before review or decide after review”; “Peer review checks work; publication does not establish truth” | WR/RP: desk rejection and post-review rejection are possible. Review is a fallible evaluation process, not a guarantee of correctness, integrity or replicability. |
| “Manuscript”, “Preprint / Public draft”, “Journal peer review”, “Independent replication”; “Preprints and replication are separate parts of the process” | WR/RR: an author can share a manuscript before journal review; independent work can test findings. Branches and dashed links are possible routes, not mandatory stages or automated consequences of publishing. |
| “Preprints usually precede formal journal peer review”; “Replication tests findings with new data; it is not guaranteed” | RR: replication uses new data to address the same scientific question, distinct from merely rerunning the same analysis/data. **Simplified:** preprint versions can persist after review or be updated, and reviewing practices vary. The diagram does not treat preprint posting as journal acceptance. |

## 12. Anatomy of a paper — frame 27

| Section → question | Basis and scope |
|---|---|
| Abstract → “What is the overview?” | WR/RP: summary of the question, methods, findings and conclusions, subject to format. |
| Introduction → “Why this question?” | Rationale, background and research aim. |
| Methods → “How was it studied?” | Design, participants/materials, measurements and analyses; sufficient detail is needed for appraisal. |
| Results → “What was found?” | Findings, estimates and analyses; their presence does not establish validity. |
| Discussion → “What does it mean?” | Interpretation, relation to prior knowledge, implications and limitations. |
| References → “What sources were cited?” | Bibliographic sources; citation alone does not validate a claim. |
| “The anatomy of a research paper”; “Find the section that answers your question”; “Simplified IMRaD-style map; journal formats vary”; “Abstracts summarise. Methods and limitations need full reading” | WR/RP: a navigation aid, not a substitute for reading or critical appraisal. **Simplified:** equal-size rows are not word-count shares. Separate conclusions, structured abstracts, supplements and non-IMRaD formats are omitted. |

## Unverified gates

All calculations cited above have local checks; all default drawing paths have
command-level checks. Textbook page/source verification, actual rendered labels,
visual interpretation, motion playback and artistic acceptance are still pending.
These separate gates must not be inferred from command hashes or passing maths.
