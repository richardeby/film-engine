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
