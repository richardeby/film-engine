# FACTS: AI and work

Two explanatory drawings: one vendor's interview pipeline and a fictional task-scoring example. Capability, survey responses and employment outcomes are different measurements.

## Bibliographic basis

- [HV25] HireVue, 2025 AI Explainability Statement.
- [HV21] HireVue, announcement of 12 January 2021.
- [GH26] Greenhouse, vendor survey, 1 May 2026.
- [RG26] Resume Genius, vendor survey, launched 4 June 2026.
- [JH26] Jabarian and Henkel, working paper, September 2026 version.
- [E23] Eloundou et al., 2023 capability study and task rubric.
- [E23A] Eloundou et al., abstract and capability estimates.
- [ILO25] ILO, Generative AI and Jobs: A 2025 Update, 20 May 2025.
- [ILO140] ILO Working Paper 140, refined global index.
- [S26] Stanford Digital Economy Lab, 12 August 2026 update.

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy and blue structure; amber mechanism | The Night lab palette. Colour marks the active process or retained result, not likelihood or risk. |
| Sixteen-second playback | Teaching time, not a measured processing time. Flow uses a single shared mover; zoom uses the shared direct page camera with its mechanism stationary during camera travel. |
| Whole structures at the opening | Blank transcript bars, question marks, an unfilled meter and an empty exposure bar are starting states of retained objects. Inside tasks are revealed by the camera. |
| Names, words and numbers | Design frame 1280 by 720; type at least 36 design pixels. Turning labels off hides title, stage and bottom note; depicted words and numbers remain. |
| Example data | The answer, Communication score and eight-task allocation are fictional teaching examples. No displayed score measures an applicant or occupation. |

## How do AI job interviews score your answers?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| W001 | A recorded spoken answer becomes a transcript, then a skill score, then a report read by a recruiter; the employer decides. | [HV25]. The best-documented vendor pipeline in the source material is HireVue's; other vendors differ and publish less detail. Five cards compress the workflow. |
| W002 | Rev.ai transcription learned from 50,000+ hours of human-transcribed audio. Errors in the transcript flow into the score. | [HV25], as reported by HireVue. The model scores the words that reach it, so transcription is an input dependency. |
| W003 | One RoBERTa-based model per competency, 19 in total, trained to copy expert human raters; five levels from novice to expert. | [HV25]. The drawing shows one skill model and three filled blocks out of five, not all 19 models. |
| W004 | HireVue says it does not score face, body language, background or tone of voice; visual analysis was removed early in 2020, announced 12 January 2021. | [HV25], [HV21]. The struck-through face and calm panel name HireVue; the claim is not applied to all vendors. |
| W005 | In Greenhouse's May 2026 vendor survey, 63% of job seekers said an AI had interviewed them. | [GH26]. Survey of 2,950 job seekers in five countries; a vendor survey, not a neutral population adoption estimate. |
| W006 | In Resume Genius's June 2026 vendor survey, 18% of hiring managers used AI-assisted video interviews. | [RG26]. Together with W005 this is a range of survey findings with different definitions and respondents, not one comparable adoption rate. |
| W007 | In a 70,000-applicant field experiment, AI voice interviews led to 12% more offers; humans made every decision. | [JH26]. Customer-service jobs in the Philippines: one country, one job type. Working paper, not yet published in a journal. This experiment is separate from HireVue's pipeline. |
| W008 | Example transcript: I fixed / the bill. Communication meter and report: 3 of 5. | Fictional answer, skill illustration and score supplied for teaching; not a vendor output, recommendation or inference about those words. |
| W009 | Tokens deliver speech, words and a score, then light A person decides. | Schematic dependencies based on [HV25]; the chip shows human responsibility, not a hiring outcome. The meter climbs to the fictional level only after the words arrive. |
| W010 | One vendor's pipeline; example answer and score; transcription and scoring internals omitted. | Drawing limit. No claim that AI interviews all use this pipeline, that the model scores a face, or that software makes the hiring decision. |

## Which jobs can AI do, task by task?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| W011 | A job is a bundle of tasks. Eloundou et al. scored 19,265 tasks from the US O*NET database. | [E23]. Tasks, rather than whole jobs, are the assessment units. |
| W012 | Could AI cut a task's time by at least half, at the same quality? E1: the model alone can; E2: extra software built on the model is needed; E0: neither passes. | [E23]. The drawing uses E1 and E0 only, simplifying the full rubric. The prose includes E2. |
| W013 | A job's exposure is the share of its tasks that pass. Exposure is not job loss. Automation means doing a task; augmentation means helping a person do it. | [E23], [ILO25], [S26]. The job card stays in place when the task count changes. |
| W014 | About 80% of US workers have at least 10% of tasks exposed and about 19% have at least half, in the 2023 estimate. | [E23A]. Capability estimates, not measured job losses or an estimate for current models. |
| W015 | ILO's 2025 index: one in four jobs worldwide has some generative-AI exposure; 3.3% are in the highest group. Most jobs are expected to be transformed rather than made redundant. | [ILO25], [ILO140]. Capability index and the ILO's interpretation, not a prediction for an individual job. |
| W016 | Stanford's August 2026 update: employment of 22-25-year-olds in the most exposed jobs is about 19% below where it would otherwise be. | [S26]. Relative to keeping pace with less-exposed peers; ADP payroll data through June 2026. Descriptive pattern, not proof AI caused it. |
| W017 | The decline is concentrated where AI automates; where it complements workers, employment is flat or rising. | [S26]. Employment evidence is separate from capability estimates. The percentages must not be added or put on one scale. |
| W018 | Customer support agent (example), eight tasks. Answer emails, Look up orders and Write notes receive E1; Calm a caller, Fix a refund, Train a new hire, Judge odd cases and Spot a scam call receive E0. | Fictional example scoring, not a study's result. Task names and tags explain the counting method, not actual capabilities, recommended staffing or occupational predictions. |
| W019 | Three of eight example tasks are exposed; the unchanged job card has a three-of-eight amber bar. | Arithmetic on W018. Eight equal segments treat the example tasks equally; no claim about their actual duration, frequency or importance. |
| W020 | The camera enters the job, tests one task at a time, and returns to the whole job. | Teaching simplification. Exposure estimates describe capability. The drawing omits E2 cases, task weights and changes in real workplaces. |

## Bibliography URLs

Full source addresses for the bibliographic keys above.

- [HV25] HireVue, 2025 AI Explainability Statement: https://www.hirevue.com/wp-content/uploads/2025/10/HV_2025_AI-Explainability-Statement.pdf
- [HV21] HireVue, announcement of 12 January 2021: https://www.hirevue.com/press-release/hirevue-leads-the-industry-with-commitment-to-transparent-and-ethical-use-of-ai-in-hiring
- [GH26] Greenhouse, vendor survey, 1 May 2026: https://www.greenhouse.com/newsroom/63-of-job-seekers-have-faced-an-ai-interview-most-havent-had-a-good-one-yet
- [RG26] Resume Genius, vendor survey, launched 4 June 2026: https://resumegenius.com/blog/job-hunting/ai-impact-on-hiring-2026
- [JH26] Jabarian and Henkel, working paper, September 2026 version: https://arxiv.org/html/2607.28222v2
- [E23] Eloundou et al., 2023 capability study and task rubric: https://ar5iv.labs.arxiv.org/html/2303.10130
- [E23A] Eloundou et al., abstract and capability estimates: https://arxiv.org/abs/2303.10130
- [ILO25] ILO, Generative AI and Jobs: A 2025 Update, 20 May 2025: https://www.ilo.org/publications/generative-ai-and-jobs-2025-update
- [ILO140] ILO Working Paper 140, refined global index: https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure
- [S26] Stanford Digital Economy Lab, 12 August 2026 update: https://digitaleconomy.stanford.edu/news/canariesaug26/


## What is a forward-deployed engineer?

### Bibliography for this page

All sources below were opened on 16 December 2026. Job postings show no publication date; salary ranges describe individual US roles, base pay only.

- [ANT-FDE] Anthropic, Forward Deployed Engineer posting, undated; read 16 December 2026: https://job-boards.greenhouse.io/anthropic/jobs/5302966008
- [OAI-FDE] OpenAI, Forward Deployed Engineer, San Francisco posting, undated; read 16 December 2026: https://openai.com/careers/forward-deployed-engineer-%28fde%29-sf-san-francisco/
- [OAI-INFRA] OpenAI, FDE AI Infrastructure posting, undated; read 16 December 2026: https://openai.com/careers/forward-deployed-engineer-%28fde%29-ai-infra-sf-san-francisco/
- [OAI-FIELD] OpenAI, What FDE means at OpenAI, 22 October 2026: https://openai.com/index/forward-deployed-engineering-means/
- [OAI-ROLES] OpenAI, careers search, live postings read 16 December 2026: https://openai.com/careers/search/?q=forward+deployed+engineer
- [PAL-FDE] Palantir, Forward Deployed Software Engineer, Chicago posting, undated; read 16 December 2026: https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37
- [FORT-LC] Fortune, Lightcast US posting data, 3 September 2026: https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/
- [TC-CT] TechCrunch, Christian & Timbers search-firm survey, 30 July 2026: https://techcrunch.com/2026/07/30/forward-deployed-engineers-are-the-ai-industrys-latest-talent-obsession/
- [CNBC-AWS] CNBC, AWS forward-deployed engineering unit, 30 June 2026: https://www.cnbc.com/2026/06/30/aws-amazon-ai-forward-deployed-engineers.html
- [A16Z-PRODUCT] a16z, investor commentary on product adoption and consulting, 16 January 2026: https://a16z.com/the-palantirization-of-everything/

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| W021 | A forward-deployed engineer is a software engineer employed by a product company, working within a customer's organization to make that product work on its real systems. | [ANT-FDE], [OAI-FDE], [PAL-FDE]. The blue company card and matching FDE badge distinguish employer from working location. AI company is the example employer, not a limit on the role. |
| W022 | Embed, discover and scope the workflow, build on real data and tools, evaluate, then ship to production. | [ANT-FDE], [OAI-FDE], [OAI-INFRA], [OAI-FIELD]. Anthropic says embeds directly; OpenAI lists discovery, technical scoping, system design, build, and production rollout. The four stages compress a recurring loop. |
| W023 | Both OpenAI and Anthropic list repeatable patterns; working pieces return to the employer and gaps feed product and research teams. | [ANT-FDE], [OAI-FDE], [OAI-FIELD]. Filling the company's retained slot represents a reusable pattern derived from the tested system, not a literal transfer of customer data or a claim that every deployment succeeds. |
| W024 | Palantir says it pioneered the role; the title is more than a decade old. | [PAL-FDE], [CNBC-AWS]. No origin year is asserted. Recent expansion concerns scale rather than invention of the job. |
| W025 | Lightcast US FDE postings rose more than 1,000% in January-August 2026 versus the same months of 2025, from a small base; tech postings overall rose 13%. | Lightcast data reported by [FORT-LC], 3 September 2026. Reported data, not an official job count; a large percentage does not establish a large absolute market. |
| W026 | A Christian & Timbers search-firm survey counts roughly 17,000 US FDEs. | [TC-CT], 30 July 2026. A search firm's own survey, not official government data; this count is a different measure from postings. |
| W027 | AWS put $1 billion into a forward-deployed engineering unit. | [CNBC-AWS], 30 June 2026. One dated news example, not a forecast or a count of completed customer projects. |
| W028 | US postings read 16 December 2026 list base pay from about $135,000 to $320,000, depending on employer and role. | Individual ranges: [PAL-FDE] $135,000-$200,000; [OAI-FDE] $185,000-$300,000; [ANT-FDE] $280,000-$320,000. The combined span is not one posting or market rate. Base only, excluding equity and bonuses. |
| W029 | Duties vary by employer; OpenAI lists FDEs across many fields. | [OAI-ROLES]: cyber, legal, life sciences, financial services, physical engineering and AI infrastructure. No live count is asserted. |
| W030 | The consultant distinction is who employs the engineer and that the work feeds that employer's product; the postings describe engineering: build, test, ship. | [ANT-FDE], [OAI-FDE], [OAI-INFRA]; [A16Z-PRODUCT] is investor commentary on product adoption rather than a universal rule for every consulting engagement. |
| W031 | Requests, Copy into billing, Done; the seated manual step becomes AI system with model and tools chips; five tests fill before prototype becomes in production. | Entire workflow and test count are schematic teaching examples, explicitly labelled example and tests (example). [ANT-FDE], [OAI-FDE] support building on models and tools. A smaller person/check represents continued human involvement, not a staffing claim. Neither the tests nor their results are a real evaluation. |
| W032 | A dim dashed connector from the AI system runs below the FDE's feet and lights after production, before the empty reusable slot fills; gaps line then lights. The larger FDE stands inside the customer's right edge, wearing a blue lanyard badge marked AI; a static overhead employed by line connects the figure to the AI company. Schematic; example workflow and tests; duties vary by employer. | [OAI-FIELD], [ANT-FDE], [OAI-FDE] motivate the dependency and employment relationship; shapes, timing and four teaching stages simplify them. The connector represents a reusable pattern, not customer-data transfer. Reuse and reporting may recur throughout real work. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Sixteen seconds, four retained states | Teaching time; not a project schedule. Shared transformation reshapes the same customer step, then fills an already visible reusable slot. |
| Blue company and blue FDE badge | Employment relationship, not a company logo or comparison. Amber marks the active mechanism and retained test results. |
| Whole picture at the opening | Customer cards, person, desk, neutral tests, prototype tag, dashed company slot and dim gaps text are already present. Zero-length connection overlays and zero-width slot fill are start states of those retained objects. |
| Labels | Minimum 36 design pixels, title 44, frame 1280 by 720. Title, current stage and bottom note honor labels:false; depicted content remains. |


## What is Goodhart's law?

### Bibliography for this page

Sources below were opened on 18 December 2026 for the research sheet. The original 1975 paper was not opened; its point is used only as quoted by MG18.

- [MG18] Manheim and Garrabrant, Categorizing Variants of Goodhart's Law, 13 March 2018; version 4, 24 February 2019; read 18 December 2026: //arxiv.org/abs/1803.04585
- [STR97] Strathern, 1997, page 308; full text read 18 December 2026: //gwern.net/doc/statistics/decision/1997-strathern.pdf
- [CAM76] Campbell, Assessing the Impact of Planned Social Change, December 1976; February 2011 reprint read 18 December 2026: //journals.sfu.ca/jmde/index.php/jmde_1/article/download/297/292/988
- [GSH22] Gao, Schulman and Hilton, Scaling Laws for Reward Model Overoptimization, 19 October 2022; full paper read 18 December 2026: //arxiv.org/pdf/2210.10760
- [GSH23] Gao, Schulman and Hilton, ICML 2023, PMLR 202:10835-10866; read 18 December 2026: //proceedings.mlr.press/v202/gao23h.html
- [OAI22] OpenAI, Measuring Goodhart's law, 13 April 2022; read 18 December 2026: //openai.com/index/measuring-goodharts-law/

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| G001 | Goodhart's 1975 point was that a statistical regularity tends to collapse under pressure for control purposes. | As quoted by [MG18], not read in the original paper. The prose paraphrases that quoted point and explicitly identifies this status. |
| G002 | The popular measure-becomes-target version is Strathern's, 1997. | [STR97], page 308. The popular sentence is not attributed to Goodhart. |
| G003 | Campbell's US version, December 1976, describes pressure on indicators distorting the process they monitor. Its Texarkana test-score example had contractors teaching answers to specific test items when paid on score gains. | [CAM76], full reprint. This historical example is described in prose; the invented AI helper is unrelated. |
| G004 | Effort directed at a number can increase that number without increasing the goal it stands for. | [MG18], [OAI22], [GSH22]. Selection, extreme cases, interventions and other actors can weaken the proxy-goal relationship. |
| G005 | Cheating is not necessary; Manheim and Garrabrant identify at least four variants in their 2018 conceptual paper. | [MG18]: regressional, extremal, causal and adversarial. The first three do not require a bad actor. No dishonest figure is drawn. |
| G006 | Gao, Schulman and Hilton's 2022 study was published at ICML 2023. | [GSH22], [GSH23]. The dates identify the paper and conference publication. |
| G007 | A 6B-parameter gold reward model stood in for humans; smaller proxy reward models were trained on its labels. | [GSH22]. Proxies ranged from 3M to 3B parameters. The measured gold standard was a model, not people. |
| G008 | Harder optimization against proxy reward models increased proxy scores roughly steadily, while gold reward initially increased and later decreased. | [GSH22], Figure 1 and text. Proxy scores were roughly linear in KL for RL and best-of-n; the drawing uses effort over time as a schematic coordinate, not measured KL or laboratory time. |
| G009 | OpenAI in April 2022 said RL in its settings typically reached about 10 nats of KL before the true objective began to decrease. | [OAI22], 13 April 2022. Around 10 nats is setting-specific, not a universal threshold. KL describes distance from the starting model. |
| G010 | Measuring is not bad; pushing can help at first. No fixed tipping point follows from these sources. | [GSH22], [OAI22], [MG18]. The measured gold curves improve before falling; their peaks depend on setup and method. |
| G011 | Two copies: A's score is watched; B's score is the target. Both begin the same and run on the same clock. | Invented teaching example motivated by [MG18] and [GSH22]. No source measured this workplace A/B comparison. The on-screen example is an AI helper scored on user ratings, with a real goal such as problems solved. |
| G012 | A's score and real goal remain close; B's score climbs while its real goal rises first, levels off, then falls below A's goal. | Invented units and trajectories illustrating [GSH22]'s rise-peak-fall pattern. The line shapes, readout values, peak location and all animation times are schematic, not data, predictions or a fixed threshold. |
| G013 | Solid score and dashed real-goal lines extend from short opening stubs; B alone has a 57-pixel amber pressure arrow and a growing coral band named gap. | Visual conventions for [G004], [G008], [G011], [G012]. Pressure represents optimization of the score. The gap name starts dim and becomes coral with the band. No numeric gap label or measured gap is asserted. |
| G014 | Schematic; invented example; the lines show a pattern, not data. The measured AI version used a model as the gold standard. | [GSH22] and the explicit distinction in [G011]-[G012]. The two-copy drawing is not a controlled experiment and does not show human-judgment measurements. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two stacked copies, one layout, one effort axis | Both charts span x=140-860 and 170 pixels vertically, with one effort over time caption beneath B's axis. Only the score's role differs. Same example-unit scale, with no measured workplace data implied. |
| Whole picture at the opening | Both axes, four short line stubs, line names, readouts, example tag, B's arrow, a thin neutral gap band and its dim gap name already exist. No entrance fade. |
| Blue solid score, teal dashed real goal | Six-pixel lines differ in color and line style; labels follow the endpoints with short attachments. Neither line is a person or a company. |
| Amber arrow and changing readouts; coral band and gap name | Amber identifies pressure and evolving example values. Coral marks only B's shortfall; gap sits beside the band's right end, clear of line names. No peak value, gap number or tipping threshold is annotated. |
| 0.6-13 seconds of growth; 13-16 hold | Teaching time only. The shared comparison controls both copies. B's goal improves before flattening and declining. |
| Type and annotations | Minimum 36 design pixels, 60-pixel readouts, 44-pixel title, 1280 by 720 frame. Title, current stage and one-line invented-example note with Gao et al., 2022 honor labels:false; the note and copy-setting names shorten for a wider font. |


## What is automation bias?

### Bibliography for this page

Sources below were opened on 20 December 2026 for the research sheet. The 1999 journal article was unavailable; no rates from it or from the earlier NASA report are used. The Human Factors source is its abstract only. The two clinical experiments are not measurements of live clinical practice.

- [AB-N96] Mosier, Skitka, Burdick and Heers, NASA NTRS record, 1996; read 20 December 2026: //ntrs.nasa.gov/citations/20020041010
- [AB-N98] Skitka, NASA-funded final report, 1998; full text read 20 December 2026: //ntrs.nasa.gov/api/citations/19980048379/downloads/19980048379.pdf
- [AB-P10] Parasuraman and Manzey, Human Factors abstract, June 2010; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/21077562/
- [AB-D23] Dratsch et al., Radiology abstract, 2 May 2023; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/37129490/
- [AB-R23] RSNA, 2 May 2023; read 20 December 2026: //www.rsna.org/media/press/i/2432
- [AB-J23] Jabbour et al., JAMA abstract, 19 December 2023; read 20 December 2026: //pubmed.ncbi.nlm.nih.gov/38112814/
- [AB-JF23] Jabbour et al., JAMA, 19 December 2023; full text read 20 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC10731487/
- [AB-N24] NIST AI 600-1, Generative AI Profile, July 2024; full text read 20 December 2026: //nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- [AB-N22] NIST SP 1270, March 2022; full text read 20 December 2026: //nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A001 | Automation bias: an automated aid's cue replaces checking the evidence. | [AB-N96], [AB-N98], [AB-N24]. Reliance on the cue substitutes for information seeking and processing; the schematic does not assert that people never check. |
| A002 | Commission: a wrong prompt is followed despite valid contrary information. | [AB-N98]. The other gauges and maps were available and valid. The evidence is drawn visible on purpose, with stop opposing the aid's go cue; it is unconsulted, not hidden or faulty. |
| A003 | Omission: a problem is missed because the aid never flags it. | [AB-N98]. The aid reads no cue and its channel is empty in this case; no false all-clear or green tick is sent. The token beside problem passes the person's side into a separate missed slot, without a connecting wire. |
| A004 | Mosier and Skitka named automation bias in NASA-funded cockpit research in the 1990s. | [AB-N96], [AB-N98]. The term already appears in the 1996 record; no exact invention year is asserted. |
| A005 | Novices and experts, individuals and teams can show the bias. | [AB-P10], 2010 abstract; consistent with [AB-D23] and the crew experiment in [AB-N98]. No population rate is claimed. |
| A006 | Dratsch et al., Radiology, 2023: 27 radiologists reading mammograms with researcher-set suggestions presented as AI; authors in Germany and the Netherlands. | [AB-D23], [AB-R23]. Prospective experiment, simulated suggestions, not a deployed model or a US participant sample. |
| A007 | With right versus wrong suggestions, very experienced readers' accuracy fell from 82.3% to 45.5%; inexperienced readers' from 79.7% to 19.8%. | [AB-D23], 2 May 2023; [AB-R23] reports rounded versions. These are correctly rated mammograms by experience group, comparing suggestion conditions, not an unaided baseline or a before-and-after learning effect. |
| A008 | Jabbour et al., JAMA, 2023: 457 US hospital clinicians on case vignettes. | [AB-J23], [AB-JF23]. Randomized web-based vignette survey, April 2022-January 2023, involving acute respiratory failure cases; not live practice. |
| A009 | Baseline accuracy 73.0%; standard model +2.9 percentage points; deliberately biased model -11.3 percentage points. | [AB-J23], [AB-JF23], 19 December 2023. The changes are absolute percentage-point differences from the baseline, not relative percentages. |
| A010 | Image-based explanations did not significantly offset the biased model's harm. | [AB-J23], [AB-JF23]. Improvement over the biased model alone was nonsignificant; no claim that every type of explanation always fails. |
| A011 | NIST AI 600-1 (2024) lists automation bias as a generative-AI risk. | [AB-N24], July 2024, Human-AI Configuration: excessive deference to automated systems. The term is not attributed to AI RMF 1.0. |
| A012 | This is not laziness; aids help when right. | [AB-N98]: aided and unaided groups rated effort equally. [AB-J23] reports a gain with the standard model; [AB-D23] shows higher accuracy with right suggestions. An attentive person and two helpful cues precede the wrong cue. No claim that aids are generally harmful. |
| A013 | Human oversight alone is insufficient without significant procedural and cultural support. | [AB-N22], 2022: assuming an overseer catches faulty decisions simply by virtue of being human is not borne out without that support. A human in the loop does not settle the issue on its own; this is not an action checklist. |
| A014 | Human reliance is distinct from a model's own bias. | [AB-N24], [AB-N22], [AB-JF23]. The vignette experiment combines a deliberately biased model with people following it; these are different problems. |
| A015 | One person, four schematic cases: right 2, followed wrong 1, missed 1. AI aid stands for any automated aid. | Invented case counts, teaching timing and layout, not rates from a study. [A001]-[A003] motivate the paths. The first case checks; the second succeeds without checking; the third follows a wrong cue while valid evidence disagrees; the fourth misses a visible problem during silence. No percentage, product, rescuer or advice is depicted. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Aid, attentive seated person and desk, evidence gauge, aid and check tracks, one short desk drop, source tokens, problem label, two zero-count decision compartments and an empty missed slot are present. Decisions descend, slide across the clear lane above the tray and settle in their compartments. No branching wires are drawn. Counts and symbols change in place. |
| Visible gauge, stop and go | Invented valid evidence, not a clinical measurement. The needle changes only between cases. It contradicts the wrong go cue, then reaches the problem zone while the aid remains silent. |
| Teal ticks, coral errors, amber check | Two helpful cues make two separated right decisions; the wrong cue ends as a cross. Omission has no aid token and no all-clear. Amber marks the one real check, changing counts and the late trace of the skipped step. |
| Dim independent check | The check track matches the aid's 7-pixel width: dim and dashed when unused, solid amber while the check token travels in the first case. The final slow amber trace runs the full track at the same width, then returns to dim dashes without sending another check or changing the decisions. |
| One mover at a time, 13.2-16 second hold | Teaching seconds, not measured decision times. Shared mover controls token travel; shared transformation controls the same retained needle and the final full-width check trace. |
| Type and annotations | 1280 by 720 frame, minimum 36-pixel text, 44-pixel title, 64-pixel counts and 38-pixel cue tokens. Title, stage and schematic note honor labels:false; depicted labels and counts stay. Longer wording shortens for a wider font without wrapping. |


## Does AI make workers more productive?

### Bibliography for this page

Sources below were opened on 20 December 2026 for the research sheet. Support-desk numbers use the published 2025 article; the explanation for who gains is suggestive. Other occupations are bounded experiments, not a universal estimate.

- [QP-Q25] Brynjolfsson, Li and Raymond, Quarterly Journal of Economics 140(2), May 2025, online 4 February 2025; read 20 December 2026: //academic.oup.com/qje/article/140/2/889/7990658
- [QP-M25] Authors' copy of the published Quarterly Journal of Economics article, May 2025; read 20 December 2026: //economics.mit.edu/sites/default/files/2026-11/GenerativeAIatWork_qjae044.pdf
- [QP-A24] Authors' arXiv version 2, 6 November 2024; read 20 December 2026: //arxiv.org/abs/2304.11771
- [QP-D25] METR developer trial, arXiv version 2, 25 July 2025; read 20 December 2026: //arxiv.org/abs/2507.09089
- [QP-T25] METR study account, 10 July 2025; read 20 December 2026: //metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
- [QP-U26] METR update, 24 February 2026; read 20 December 2026: //metr.org/blog/2026-02-24-uplift-update/
- [QP-C23] Dell'Acqua et al., Harvard Business School Working Paper 24-013, 22 September 2023; read 20 December 2026: //mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf
- [QP-H26] Harvard Business School AI Institute, 9 April 2026; read 20 December 2026: //aiinstitute.hbs.edu/?p=29980

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| Q001 | Brynjolfsson, Li and Raymond, Quarterly Journal of Economics, 2025: one firm's chat support agents received an assistant that suggested replies. | [QP-Q25], [QP-M25]. Published article, not the superseded working-paper numbers. The tool watched each conversation and also linked to internal technical documents; those links are omitted from the drawing. |
| Q002 | Reply suggestions learned from past chats with extra weight on top agents' chats. | [QP-Q25], [QP-M25]. Four example source cards stand for a large training collection. Two bolder cards mean extra training weight, not that half the data came from top agents or that a specific stored answer was retrieved. |
| Q003 | Human agents could use, edit or ignore suggestions and remained responsible for their replies. | [QP-Q25], [QP-M25]. Agents followed about 38% of suggestions on average. The drawing follows one edited example; the assistant never sends to the customer. |
| Q004 | The authors' suggestive explanation is that suggestions carry top agents' habits to newer agents. | [QP-Q25], [QP-M25]. Evidence is suggestive, not proof that every gain came from this mechanism. The animated trail stands for learned patterns, not a live connection to other workers. |
| Q005 | 5,172 agents, 3 million chats, mainly a fall 2020 to winter 2021 staggered rollout. | [QP-Q25], [QP-M25], [QP-A24]. Table I: 3,517 of the agents never had the tool; 1,636 are observed after getting it (the page's about 1,640). Estimates use the staggered rollout and difference-in-differences. It was not a randomized trial of all these agents. |
| Q006 | Issues resolved per hour rose 15% on average with access to the assistant. | [QP-Q25], [QP-M25], [QP-A24]. This is successful resolutions per hour, not output for all occupations, a time-saving percentage or a headcount estimate. The large count finishes at +15%; intermediate count values are animation, not estimates. |
| Q007 | Less skilled and less experienced agents gained about 30%; the most skilled showed no significant change in resolutions per hour and small quality drops. | [QP-Q25], [QP-M25]. The approximately 30% summary is used, not a skill-quintile-specific figure. Quality drops refer to resolution rate and customer satisfaction for the most skilled. Gain is uneven. |
| Q008 | Two months with the tool matched more than six months without; agents with over a year's tenure showed no effect. | [QP-Q25], [QP-M25]. The 2-to-6+ dashed level is schematic. The two lines meet at 12+ to represent little or no gain with experience. Tenure and skill are related but separate analyses; the chart does not measure a quality curve. |
| Q009 | Customer requests for a manager fell almost 25%; new-agent attrition fell about 40%. | [QP-Q25], [QP-M25]. Attrition refers to agents with under six months' experience, about 10 percentage points below a 25% baseline. These are separate outcomes, not the output-per-hour metric. |
| Q010 | METR's early-2025 randomized trial of 16 experienced open-source developers found tasks took 19% longer with AI allowed. | [QP-D25], [QP-T25]. Randomized per task across 246 real tasks, using February-June 2025 tools on familiar mature code. A small bounded sample, not all developers or current tools. |
| Q011 | Developers forecast 24% faster and believed afterwards they were 20% faster; METR said in February 2026 this likely no longer holds with newer tools. | [QP-D25], [QP-T25], [QP-U26]. Beliefs differ from measured time. The update says newer data cannot reliably size the change; no newer numeric estimate is used. |
| Q012 | A 2023 experiment with 758 consultants found AI helped inside its strengths and lowered correct answers on a task outside them. | [QP-C23], [QP-H26]. Randomized conditions at one consulting firm. No disputed quality figure, performance-group split, product name or company name is used. |
| Q013 | One firm, one job and a 2020-21 tool do not settle productivity for all work. | [QP-Q25], [QP-M25], [QP-D25], [QP-C23]. Different tasks and tool eras yield different results. No forecast or claim about job losses is made. |
| Q014 | Schematic lines, not measured curves; example chat; human agents choose each suggestion. | Q002-Q008. The report-export message, suggested words, edit, source-card count, timer arcs and teaching seconds are invented to explain the sequence. The shorter arc means sooner, without claiming a measured duration or reduction. The study measured issues resolved per hour at one firm's chat support desk. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole chart at zero | Both thick lines, a 400-pixel plot, a labelled zero baseline, four tenure ticks, the new-agent chat point, a small bracket, the full dim dashed comparison and the experience marker exist. Only a dim average label and baseline are shown before its count; no numeric result is displayed early. The inside is a separate depth of the same point. |
| 0.6-3.3 seconds: two tracers | Each line is traced once, sequentially. Constructed heights above zero at the newest end have a 1.0-to-1.3 ratio, with a 60-pixel gap that narrows to 57 pixels at two months, 33 at six-plus and 0 at 12+, so the widest gap is at the newest end. Both rise and meet at a height of 2.0 constructed units. Units are not printed or claimed as measured output. Nine- and ten-pixel lines summarize uneven gains rather than measured individual trajectories. |
| 3.4-4 and 8.4-9 seconds: camera | Shared direct page zoom expands the new-agent point into most of the frame, then returns to the full result. Camera and inner mechanism operate in separate slots. |
| Past chats, edit and send | Four 220 by 56 pixel source cards, the first two with brighter fills and thicker outlines for extra training weight, feed one 40-pixel moving bundle. A persistent one-line suggestion moves down into the human reply box; Try changes to Use in place. The approximately 194-pixel person sends that edited card upward. The person stays in charge; the source trail stands for learned patterns, not live retrieval. |
| Resolved mark and shorter timer | The check lights when the edited reply arrives at 8.0 seconds. A 120-pixel ring has a dashed longer reference and a fixed earlier-end tick. The solid arc stops visibly short of that mark. Both arcs and the tick exist before the result. Neither arc denotes minutes, an average duration or a measured percentage. |
| Gap, catch-up and experienced end | The coral bracket grows to a 60-pixel gap at the newest end, beside its about +30% label. The dashed level joins the with-tool line at two months to the without-tool line at six-plus at exactly equal height. A marker travels to the meeting point beside no clear gain. Short leaders attach the line labels clear of tracers. Coral dims while the level trace, experience marker and average move in amber. |
| Average and hold | Only dim average and its baseline are shown before 12.4 seconds. The 64-pixel number then counts to +15% in place during 12.4-13.4, lit amber, with a retained underline growing along with it. The completed chart holds from 13.4 through 16 seconds. Intermediate count values are animation, not separate claims. |
| Type and annotations | 1280 by 720 design, at least 36-pixel depicted text and 44-pixel title. Labels stay on one line beside their objects. Title, stage and schematic note honor labels:false. Wider fonts use shorter stage and note wording. Persistent paint has named parts; temporary bundles and tracers are unowned shared motion ink. |


## Does relying on AI weaken your skills?

### Bibliography for this page

Sources below were opened on 21 December 2026 for the research sheet. The school experiment concerns one subject at one school in fall 2023. Work findings have different designs and do not settle long-term effects.

- [OF-R16] Risko and Gilbert, Trends in Cognitive Sciences 20(9), September 2016, online 16 August 2016; read 21 December 2026: //pubmed.ncbi.nlm.nih.gov/27542527/
- [OF-B25] Bastani and others, PNAS 122(26), 25 June 2025, full text; read 21 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC12232635/
- [OF-W24] Knowledge at Wharton, 27 August 2024, account of the school experiment; read 21 December 2026: //knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/
- [OF-L25] Lee and others, CHI 2025, April 2025, authors' copy; read 21 December 2026: //advait.org/files/lee_2025_ai_critical_thinking_survey.pdf
- [OF-P25] Budzyn and others, Lancet Gastroenterology and Hepatology 10(10), October 2025, online 12 August 2025, published abstract; read 21 December 2026: //pubmed.ncbi.nlm.nih.gov/40816301/
- [OF-N26] Pedersen and others, Endoscopy 58(9), September 2026, online 3 June 2026, full text; read 21 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC13552228/
- [OF-C26] Cash, Kelly, Macnamara and Risko, Trends in Cognitive Sciences 30(8), August 2026, online 9 July 2026; read 21 December 2026: //pubmed.ncbi.nlm.nih.gov/42425850/

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| O001 | Cognitive offloading uses an action or tool to lower the mind's own work, such as a phone reminder; it is ordinary and often welcome. | [OF-R16], [OF-C26]. Plain-language paraphrase of reducing a task's cognitive demand. |
| O002 | Nearly 1,000 students at one high school in Turkey, fall 2023; four 90-minute math sessions. Bastani and others, PNAS, 2025. | [OF-B25], [OF-W24]. Randomized by classroom, one subject, grades 9-11. The sample is printed on screen. |
| O003 | Three groups: no AI, a standard chatbot and a hint-giving tutor. | [OF-B25], [OF-W24]. The researchers built both AI interfaces. The tutor discouraged direct answers and also could check attempted answers. No product names are used. |
| O004 | Practice scores were 48% higher with the chatbot and 127% higher with the tutor than without AI. | [OF-B25], [OF-W24]. Relative to the no-AI group's mean normalized practice grade. Drawing indices: 100, 148, 227; these are not points or grades. |
| O005 | On the later test without AI, the chatbot group scored 17% lower; the tutor group about the same as no AI. | [OF-B25], [OF-W24]. Relative to the no-AI group's mean normalized test grade. Indices 100 and 83; tutor results were statistically indistinguishable, so no exact tutor index is printed. |
| O006 | The test was on paper, without devices, in the same session. | [OF-B25]. No longitudinal trajectory is depicted. Each condition's no-AI mean is indexed to 100 separately for practice and test. |
| O007 | The authors' explanation: students asked for answers and copied them; the tutor kept them attempting the steps. | [OF-B25], [OF-W24]. Their interpretation of the chat logs, labelled as theirs inside the drawing. An answer bypasses the working lines; a hint precedes writing. This is a schematic, not a recorded conversation. |
| O008 | Chatbot students did not notice that they had learned less. | [OF-B25], [OF-W24]. They did not perceive worse performance or less learning. This perception result is separate from the scored test. |
| O009 | Lee and others' 2025 survey of 319 knowledge workers linked more confidence in AI to less reported critical thinking. Self-reported, not causal. | [OF-L25]. International online survey; no before-and-after skill measure. It does not establish causation. |
| O010 | A work measure, a detection rate in colonoscopies without AI, fell from 28.4% to 22.4% at four Polish centers in a 2025 observational study. | [OF-P25]. Retrospective comparison of non-AI procedures before and during use of AI on other procedures, with confounding possible. Text only; it is not a health claim or advice. An erratum's content was unavailable; the published abstract retains these values. |
| O011 | A 2026 Norwegian trial found no change after AI was removed. | [OF-N26]. Prospective study; no significant change from the starting detection rate after removal. Different design and measure from the Polish study. The pair shows contested work evidence. Text only. |
| O012 | Long-term effects are unknown. | [OF-C26], [OF-B25], [OF-N26]. A same-session school test cannot establish a lasting effect. No later decline is inferred. |
| O013 | Schematic figures and working lines; bars indexed to no AI = 100 from normalized grades. | O002-O007. Invented desks, answer letter A, hint symbol, pencil, three working lines, sizes and teaching seconds illustrate a skipped practice step. Bar heights share a zero baseline and scale. The tutor test bar is a qualitative equal-height stand-in labelled about the same. Intermediate numbers during growth are animation, not extra findings. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Three neutral students at desks, two AI speech bubbles, three practice slots, three test slots, a shared index scale and keys exist from the start. Slots start at zero height; each readout appears with its bar, and the coral 17% lower label appears when the chatbot test bar lands. The inside is a second depth of the two AI practice sheets. |
| 0.6-4 seconds: practice | Three filled bars grow sequentially to 100, 148 and 227. Each value stays directly above its own growing bar, counts in amber at 58 pixels, and settles in neutral. All six bars share 300/227 design pixels per index unit; 227 reaches 300 pixels. |
| 4-4.6 and 9-9.6 seconds: camera | Shared direct page zoom opens the two AI desks into two large sheets, then returns to the full classroom result. Camera and practice mechanism run in separate time slots. |
| 4.6-6.8 seconds: copied answer | One persistent 110-by-94-pixel answer card leaves the standard chatbot speech bubble beside its sheet, travels down, then across into its answer slot in two 1.1-second legs. Its three working lines remain empty. The label attributes this explanation to the authors. |
| 6.8-9 seconds: hint and working | A 104-pixel hint leaves the hint tutor speech bubble beside its sheet and travels to the second student's hand in one second. A pencil then writes three schematic lines sequentially and the answer in a single 1.2-second writing action. These are not specific math problems or a measured learning process. |
| 9.6-13.2 seconds: test | Three outlined bars grow sequentially, each over 1.2 seconds, to 100, 83 and a qualitative equal height labelled about the same. The 56-pixel coral label always says 17% lower; it never counts. The label and adjacent fixed 17-index bracket appear only when the chatbot test bar lands at 83 at 12 seconds. The tutor test result uses about the same instead of a precise number. |
| Final result and hold | The completed six-bar picture holds at 13.2-16 seconds. Every result sits directly above its own bar, with filled practice and outlined test keys. The axis caption runs below the common baseline; the test legend says test: no AI, paper, same session on one line. The two sets are indexed to their own no-AI averages, not raw scores. |
| Type, ownership and limits | 1280 by 720 design, at least 36-pixel type, 44-pixel title, 58-pixel numeric bar readouts, 36-pixel qualitative tutor result, and a fixed 56-pixel gap label. Long labels fit horizontally without wrapping. Persistent paint has named owners. Title, stage and sample note honor labels:false. Figures, line count, timing and dimensions are schematic. No product, clinical scene or long-term change is depicted. |


## What is the jagged frontier of AI?

### Bibliography for this page

Sources below were opened on 23 December 2026. The experiment took place in spring 2023; the journal abstract and the authors' 2023 working paper have different publication dates. The journal's full text was unavailable.

- [J-D26] Dell'Acqua and others, Organization Science 37(2), March 2026, journal abstract deposited with Crossref; read 23 December 2026: //doi.org/10.1287/orsc.2025.21838
- [J-D23] Dell'Acqua and others, September 2023 working paper, full text; read 23 December 2026: //mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf
- [J-H26] Harvard Business School AI Institute, 9 April 2026, account of the published experiment; read 23 December 2026: //aiinstitute.hbs.edu/back-to-the-beginnings-of-ai-at-work/
- [J-V24] Vaccaro, Almaatouq and Malone, Nature Human Behaviour 8, 2024, abstract; read 23 December 2026: //pubmed.ncbi.nlm.nih.gov/39468277/

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| J001 | AI's abilities stop at an uneven edge: two tasks can look equally hard to a person, yet AI helps with one and leads people wrong on another. | [J-D26], [J-D23]. The jagged frontier describes uneven abilities even within one workflow. The illustrated shape is schematic, not a measured boundary or an ordering from easy to hard. |
| J002 | Dell'Acqua and others, Organization Science, 2026; experiment at one global consulting firm in spring 2023, with 758 consultants randomly assigned to no AI, AI, or AI plus a short lesson in prompting. | [J-D26], [J-D23], [J-H26]. Two separate experiments with different people: 385 on the inside tasks and 373 on the outside case, as specified in the 2023 working paper. Group labels shorten those conditions. |
| J003 | On 18 tasks around inventing and launching a product, those with AI finished 12.2% more tasks and worked 25.1% faster. | [J-D26], [J-D23], [J-H26]. Averages compared with no AI, inside the frontier. Four equal cards group schematic kinds of work, not four measured tasks; the panel names four kinds of task. No quality figure is used. |
| J004 | On one business case, the shares giving the right answer were 84.5% without AI, 70.6% with AI, and 60% with AI plus the prompting lesson. | [J-D23], [J-H26]. The 2026 account prints 70.6%; the working paper rounds that group to 70%. Three bars share a 0-100% scale. Their unused lengths are not extra results. Most people in both AI groups answered correctly. No statistical claim about the difference between AI groups is made. |
| J005 | The case was chosen because AI gets it wrong, so it shows that the edge exists, not how often people cross it. | [J-D23], [J-H26]. Deliberately selected outside case. It does not estimate a general error rate on business work or equally difficult tasks. The on-screen note states this selection. |
| J006 | A spreadsheet points toward one brand, but a detail in the interview notes changes the right answer. AI had the instructions, data and interviews and still concluded wrongly. | [J-D23]. The case actually asks about three brands. Only Brand A and Brand B are drawn to isolate the conflict; these are invented names. The bar lengths, the marked note, paths and two individual answers are schematic, not the actual documents or recorded behavior. |
| J007 | Following the note turns one schematic no-AI answer from Brand A to Brand B; following the AI leaves one schematic answer on A. | [J-D23]. The authors' explanation is that people relied too much on AI. These two illustrative paths show a possible mechanism, not every participant, a measured sequence, or all AI users failing. |
| J008 | One firm and one early-2023 AI model do not establish a fixed task boundary; the edge moves as models change. | [J-D23], [J-H26]. The screen dates the case to spring 2023. No result for a newer model or advice about allocating tasks is inferred. |
| J009 | A 2024 summary of 106 experiments found losses on average in decision tasks and greater gains in creating content. | [J-V24]. The benchmark was the better of the human alone and AI alone, not always a human alone. The abstract covers experiments published January 2020 through June 2023. This broader evidence is text only. |
| J010 | Schematic; illustrative frontier shape; two panels measure different things with different people; bars are shares giving the right answer on one selected case. | J001-J007. The left panel shows task completion and speed, not accuracy. Separate groups and separate measures must not share one axis. No intermediate number is printed while a result grows. |
| J011 | The large task cards look equally hard; the AI is a plain panel; figures are neutral and the brands are invented. | J001, J006-J007. Five equal cards, drawing sizes, shades, source bundle, choices and teaching seconds are visual conventions. They assert no task ranking, measured boundary, logos, actual interview wording or universal behavior. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Five equal 210-by-100 cards share one baseline. A flat starting reach lies below them. Two separate panels, the result underlines, three complete 0-100% bar tracks and their names exist; measured values remain empty until their respective motions land. The close-up is another depth of the brand card. |
| 0.6-2.6 seconds | Two sequential one-second shared morphs raise the shaded reach unevenly, past four task cards and below the middle brand case. The peaks are illustrative and there is no easy-to-hard axis. |
| 2.6-4.6 seconds | Two sequential one-second underlines fill the result slots; 60-pixel values land at 12.2% and 25.1%. Numbers never count through invented findings. The left panel names four kinds of task, while the study used 18 product-launch tasks. |
| 4.6-5.2 and 10-10.6 seconds | Shared direct page zoom fills most of the frame with the case and returns to the outside result. Camera and inner mechanism have separate time slots. |
| 5.2-7.2 seconds | A copy of the marked interview line travels to the person without AI in one second. That answer then turns over from Brand A, which the spreadsheet favors, to Brand B, named right. |
| 7.2-9.4 seconds | A single transient bundle labelled both files carries the notes and the data into the plain AI panel. Its answer, Brand A, comes down to the second person and is named wrong. These are two schematic paths, not population counts. |
| 10.6-13.6 seconds | Three bars grow sequentially for one second each on a common zero-to-100% track. Fixed 56-pixel values land at 84.5%, 70.6% and 60%. Every bar ends at its own value. A dashed line carries the no-AI level down, and a coral bracket spans the gap to it; the bracket is not part of a bar and does not count every wrong answer. No gap is described as a percent change. |
| Hold and ownership | The result holds from 13.6 to 16 seconds. All persistent paint belongs to named parts; the input bundle is unowned transient ink. Title, current single-line stage and dated selection note honor labels:false. Text is at least 36 design pixels, title 44, result figures 56-60. Wider annotation metrics may compress horizontally to retain a single line. |


## Does AI make people less creative?

Bibliography for this page. Source dates and scope follow the supplied research record; read 23 December 2026.

- [D-DH24] Doshi and Hauser, Science Advances 10(28), 2024, full text; read 23 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC11244532/
- [D-A25] Ashkinaze and others, ACM Collective Intelligence, 2025, abstract; read 23 December 2026: //arxiv.org/abs/2401.13481

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| D001 | In a 2024 experiment, 293 people each wrote an eight-sentence story; some could first ask AI for up to five story ideas. | [D-DH24]. Different people wrote in the conditions. People wrote every story and could not paste the offered idea. Ten cards illustrate stories, not ten measured writers. |
| D002 | Readers rated that group's stories about 8% higher for novelty on average than stories without AI. | [D-DH24]. Up-to-five-ideas condition throughout. About 8% is rounded; the drawing normalizes the no-AI mean to 100 and the AI-ideas mean to 108. Bars start at zero at six pixels per unit: 600 and 648 pixels, ratio 1.08. Only +8% is printed. The novelty score averages how novel, original and rare readers found a story. |
| D003 | That group's stories were also a little more like each other and leaned toward the ideas AI gave. | [D-DH24]. The shift was modest. The same illustrative cards move only part of the way toward the middle, retaining their own marks. Centres finish at 0.84 of their starting distances; this ratio is a visual choice, not a measured likeness result. Cards remain separate. |
| D004 | Another experiment, with more than 800 people, found the opposite for groups: many AI ideas made the set more varied, while each person's idea was no more creative. | [D-A25], 2025 abstract. High exposure result; low exposure had no such effect. The bottom note explicitly states the opposing group finding. No universal direction is inferred. |
| D005 | The question is not settled; the 2024 stories were very short, written online by people in the UK with one AI system and one fixed request. | [D-DH24], [D-A25]. These bounded experiments do not settle creativity in general. No prediction about art, culture or jobs is made. |
| D006 | Writers already scoring high on a creativity test gained little. | [D-DH24]. Gains were concentrated among lower initial scorers; no general ability change or lasting loss is claimed. |
| D007 | Different people wrote with and without AI; moving one set makes the average difference easy to see. Card positions are illustrative, not data. | D001-D003. A retained set is an explanatory transformation, not a repeated-measures experiment or a map of measured stories. |
| D008 | The two bars show average novelty ratings on the same normalized zero-based scale, 100 without AI and 108 with up to five ideas. | D002. These are rounded indices, not raw ratings, individual ratings or a diversity scale. The printed result remains a question mark until the second bar lands. |
| D009 | One 2024 study; another found groups' ideas more varied. Closer cards mean more alike stories. | D003-D004. The ten separated cards, two short original writing lines, one added idea strip per story and outlines are schematic. No card is created by AI and no numeric likeness change is printed. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Ten large separate story cards surround a dim plain AI ideas card. Original colored writing stubs, bottom idea grooves, both spread outlines, empty rating tracks, names, question mark and opposing-study note already exist. No background is painted by the piece. |
| 0.6-3.2 seconds | The idea source turns amber. Two collective waves of five amber strips travel for 1.3 seconds each and land in the stories' existing grooves before any writing, because writers asked for ideas first. Flying strips are transient shared motion ink, never advertised as lasting parts. |
| 3.2-6.2 seconds | The two stubs on each card extend, with staggered one-second writing intervals across one collective action. Original colors persist, identifying human-written stories. |
| 6.2-9.4 seconds | All centres slide together to 0.84 of their initial radial distance. Cards keep their size and remain at least 24 pixels apart including their strokes. The old outline stays fixed and stands for stories written without AI, by other people; the second contracts with the centres, preserving padding for the fixed-size cards. |
| 9.4-12.8 seconds | Both empty tracks are 648 pixels long, so neither hints at the result. The 600-pixel bar fills first over 1.7 seconds; then the 648-pixel bar fills over 1.7 seconds. The extra 48 pixels and the landed 56-pixel +8% are amber. No invented intermediate number is shown. |
| 12.8-16 seconds | The finished picture holds for 3.2 seconds. The bottom note states the opposing finding. All persistent paint is owned by named parts; annotations honor labels:false. Text uses shared 36-pixel type, title 44 and result 56; long single-line labels can compress horizontally at wider font metrics. |

## Are people and AI better together than alone?

Bibliography for this page. Scope follows the supplied research record.

- [T-V24] Vaccaro, Almaatouq and Malone, Nature Human Behaviour 8, 2293-2303, 2024, full text; read 25 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC11659167/
- [T-C23] Cabrera, Perer and Hong, Proceedings of the ACM on Human-Computer Interaction 7, article 136, 2023, design, results and Figure 4; read 25 December 2026: //arxiv.org/abs/2301.06937

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| T001 | A 2024 paper pooled 106 experiments that tested people alone, AI alone, and both together. | [T-V24], results: 106 experiments, 370 effect sizes, published January 2020 to June 2023. |
| T002 | On average, the pair beat people alone, but did worse than whichever of the two was better alone. | [T-V24]: standardized gaps of +0.64 against people alone and -0.23 against the better one. The gaps are not printed on the page. Results varied a lot between experiments. |
| T003 | Naming birds in photos: people alone 81%, AI alone 73%, together 90%. | [T-V24], discussion of [T-C23]. The averages match Figure 4 of [T-C23]. 22 people worked alone and 25 with AI and notes. |
| T004 | Spotting fake hotel write-ups: people alone 55%, AI alone 73%, together 69%. | [T-V24], discussion of [T-C23]. The averages match Figure 4 of [T-C23]. 24 people worked alone and 23 with AI and notes. The pair is 14 points above people alone and 4 below the AI. |
| T005 | In both tasks, the people were also given notes on where the AI often fails. | [T-C23], Figure 4: 90% and 69% belong to the group shown the AI's answers plus such notes. With the AI's answers alone the gains over people alone were not statistically reliable in either task. |
| T006 | The 2024 authors think people who are good at a task can also tell when the AI is wrong. | [T-V24], worded there as a hypothesis. When people were stronger the pair tended to beat both; when the AI was stronger the pair tended to fall below it. |
| T007 | In a third task, sorting satellite photos, people alone were already right about 90% of the time, and adding the AI made no clear difference. | [T-C23], results: no significant difference between conditions; people alone around 90%. This task is in the text and reader note, not in the drawing. |
| T008 | The AI's 73% is not a score for AI in general: the researchers mixed in extra cases it got wrong. | [T-C23], design: 20 cases at 95%, 5 at 40% and 5 at 20% give 22 of 30, or 73.3%. People had been told 90%. |
| T009 | One accuracy scale from 50% to 100% serves both tasks. | 15.2 design pixels per point, so 81, 73 and 90 sit at x=901.2, 779.6 and 1038, and 55, 73 and 69 at 506, 779.6 and 718.8. Positions, not bar lengths, because the scale does not start at zero. Both ends are printed. |
| T010 | The pair won where people were stronger; both tasks come from one 2023 study. | T003, T004 and T007. A caption for these two tasks only, not a rule. Figures, slips and travel are schematic. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Two tasks, each with an AI panel, a person, the item to judge, two empty slips and a scale carrying the scores of people alone and AI alone. The pair ring starts around the people marker with a question mark. |
| 0.6-3.6 seconds | In both tasks together, the AI's answer and then the notes travel to the two waiting slips, 1.5 seconds each. |
| 3.6-6.6 seconds | The bird ring slides from 81% to 90%. The number replaces the question mark only on landing. |
| 6.6-9.6 seconds | The write-up ring slides from 55% to 69%, stopping short of the AI marker. |
| 9.8-12.8 seconds | A teal bar joins 81% to 90%; then a coral bar, the one coral emphasis, joins 73% to 69%. |
| 12.8-16 seconds | The finished picture holds. The bottom note says the pair had notes on where the AI often fails and names one 2023 study. Title, stage and note obey labels:false. Text is at least 36 design pixels, pair results 56. |

## Does predictive text change the words people write?

Bibliography for this page.

- [P-A20] Arnold, Chauncey and Gajos, Predictive Text Encourages Predictable Writing, 2020. Sections 4 and 5, especially the word definition, keyboard, analysis, Figure 2 and section 5.1. Read 2026-12-28. //kgajos.seas.harvard.edu/papers/arnold20predictive.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| P001 | 109 writers made short picture captions on touchscreens. | [P-A20] sections 4.5 and 5. Of 111 people recruited, two were excluded. The paid online participants used their own touchscreens. |
| P002 | The keyboard had three guesses before each word began. It used only the text so far. | [P-A20] section 4. The model was trained on captions and had no access to the picture. |
| P003 | The comparison is between guesses always shown and guesses hidden. | [P-A20] section 4. Writers tried settings in blocks. Keyboard order varied across writers. |
| P004 | Each finished word was checked against the three guesses before its first letter, even when hidden. | [P-A20] sections 4 and 5.1. A word on the initial list counts inside however it was entered. A later completion cannot put a word on that initial list. |
| P005 | With guesses hidden the estimated mean was 6.69 outside words per caption. With guesses always shown it was 5.55. | [P-A20] Figure 2, second row, and section 5.1. The difference is 1.14 words per caption, about one. The reported 95% bootstrap interval for that difference is 0.68 to 1.60. |
| P006 | The count depends on this keyboard and says nothing about which caption is better. | [P-A20] sections 4 and 5.1. The test measures membership in this model's initial three. Another model can put a word on a different list. |
| P007 | Captions were slightly shorter with guesses always shown. | [P-A20] Figure 2 and section 5.1. Total length also changed. The text and plotted contrast differ in the last decimal, so only the direction is given. |
| P008 | Nobody captioned the same picture twice. We cannot identify an individual word that would have been used instead or generalize to longer writing. | [P-A20] section 4. A short, paid picture task with a fixed picture order. There is no second caption of that picture by that writer under the other setting. |
| P009 | Made-up example with the same text and guesses. Three key outlines show through the cover. Only the viewer sees the words when it lifts. | P002-P004 and P008. After "a bus on the", road, street and bridge are invented guesses. Street is on the list even if typed. Avenue is outside it. Neither choice is a participant quote. |
| P010 | Two bars share a zero line and show the averages from 109 writers. There is no fixed upper limit on the drawing. | P001 and P005. Both start at x=240 with 120 design pixels per word. Shown reaches 666 pixels and hidden 802.8. The final 136.8 pixels show the difference. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| 0-1.2 seconds | A word space separates each caption from its blank. The upper keys show the guesses. Three dim outlines show through the lower cover without words. A single upright line marks zero for both rows. At 0.6 seconds the view moves into the upper gap. |
| 1.2-3.8 seconds | One amber outline with equal space all around groups the three initial guesses before any letter arrives. |
| 3.8-5.4 seconds | A copy of street moves down to the line. The original stays linked to it. This illustrates a choice, with no claim about how a participant entered a word. |
| 5.4-8.8 seconds | The camera slides between two rounded cards, each with one border. Starting at 6.4 seconds six equal steps spell avenue. The cover stays closed through the last letter at 8.5 seconds. |
| 8.8-11.2 seconds | The cover lifts for the viewer. Dashed edges and dimmer words identify the guesses hidden from the writer through the end. Coral and the underline mark a word outside the list. Both completed captions remain as the view pulls back at 10.6 seconds. |
| 11.2-16 seconds | Two bars advance from the shared zero at one rate with no enclosing boxes. Each number appears when its bar stops. The longer bar stops at 13.4 seconds and the comparison holds for 2.6 seconds. Only bar lengths encode amounts. |
