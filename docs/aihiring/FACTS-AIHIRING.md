# FACTS: AI in hiring asset pack

Reusable diagrams about automated tools in hiring: how resume screening tools work, how bias can enter them, bias audits, the EU's high-risk rules, human review of automated recommendations and the handling of candidate data. Each claim row cites a published source that was opened on 2026-12-11; invented examples and drawing choices are marked as simplifications. Rows describe research findings, published reports and the text of laws and rules; they are not legal or employment advice. Federal adverse-impact arithmetic (the four-fifths rule of thumb) is not repeated here: the hiring pack's page "How do you calculate adverse impact?" covers it, and rows below point to that page where the two meet.

## Bibliographic basis

- [UP18] Miranda Bogen and Aaron Rieke. Help Wanted: An Examination of Hiring Algorithms, Equity, and Bias. Upturn, December 2018. Executive summary (pp. 1-2), "How Predictive Tools Can Perpetuate Biases" (pp. 8-9) and "Screening" (pp. 26-28).
- [WC24] Kyra Wilson and Aylin Caliskan. Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval. Proceedings of the 2024 AAAI/ACM Conference on AI, Ethics, and Society. arXiv:2407.20371, version 3 of 30 August 2026, which adds the authors' errata note on page 1. Abstract, method sections, Results and Figures 4 and 9.
- [HW21] Joseph B. Fuller, Manjari Raman, Eva Sage-Gavin and Kristen Hines. Hidden Workers: Untapped Talent. Harvard Business School Project on Managing the Future of Work and Accenture, September 2021. Pages 21-22 (negative filters and work gaps).
- [RT18] Jeffrey Dastin. "Insight - Amazon scraps secret AI recruiting tool that showed bias against women." Reuters, San Francisco, October 10, 2018. The report rests on five people familiar with the effort, who spoke on condition of anonymity.
- [LL144] New York City Administrative Code, Title 20, Chapter 5, Subchapter 25, sections 20-870 to 20-874 (Local Law 144 of 2021, enacted 12/11/2021, effective 1/1/2023), as published by American Legal Publishing in its December 2026 edition.
- [DCWP-R] New York City Department of Consumer and Worker Protection. Notice of Adoption of Final Rule adding 6 RCNY sections 5-300 to 5-304 (automated employment decision tools): Statement of Basis and Purpose (pp. 1-2), section 5-300 definitions (pp. 3-5), 5-301 bias audit (pp. 5-8), 5-302 data requirements (pp. 8-9), 5-303 published results (p. 9) and 5-304 notice (pp. 9-10). The NYC Rules page lists the rule as adopted, effective July 5, 2023.
- [DCWP] New York City Department of Consumer and Worker Protection. Automated Employment Decision Tools (AEDT) web page, nyc.gov.
- [OSC25] Office of the New York State Comptroller, Division of State Government Accountability. Department of Consumer and Worker Protection: Enforcement of Local Law 144 - Automated Employment Decision Tools. Report 2024-N-6, December 2025 (issued December 2, 2025). Audit Highlights (pp. 1-2), Background (pp. 7-8), Audit Findings (pp. 9-10 and 16). Page numbers are the report's printed numbers.
- [AIA] Regulation (EU) 2024/1689 of the European Parliament and of the Council of 13 June 2024 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act). OJ L, 2024/1689, 12.7.2024. Recital 57; Articles 3(3)-(4), 5(1)(f), 6(3)-(4), 9, 10, 12, 13, 14, 15, 26 and 113; Annex III, point 4.
- [OMN] Regulation (EU) 2026/1744 of the European Parliament and of the Council of 8 July 2026 amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI). OJ L, 2026/1744, 24.7.2026. Recitals 1 and 40; Article 1, points (6), (9), (40) and (41); Article 4.
- [EC-AI] European Commission, Shaping Europe's digital future. AI Act policy page (policies/regulatory-framework-ai), last update 27 November 2026.
- [EP-DO] European Parliament, Legislative Train Schedule. The Digital Omnibus Regulation Proposal (file "digital package"), information updated as of 20/11/2026.
- [GDPR] Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation). OJ L 119, 4.5.2016. Recital 71; Articles 5 and 22.
- [PM10] Raja Parasuraman and Dietrich H. Manzey. Complacency and Bias in Human Use of Automation: An Attentional Integration. Human Factors 52(3), 2010 (first published online October 20, 2010). DOI 10.1177/0018720810376055. Abstract.
- [GRW12] Kate Goddard, Abdul Roudsari and Jeremy C. Wyatt. Automation bias: a systematic review of frequency, effect mediators, and mitigators. Journal of the American Medical Informatics Association 19(1), 121-127, 2012 (online June 16, 2011). DOI 10.1136/amiajnl-2011-000089. Abstract, Background, and "Automation bias and complacency".
- [AIVIA] Illinois Artificial Intelligence Video Interview Act, 820 ILCS 42, sections 1, 5, 10, 15 (P.A. 101-260, eff. 1-1-20) and 20 (P.A. 102-47, eff. 1-1-22).
- [PA804] Illinois Public Act 103-0804 (HB 3773), amending the Illinois Human Rights Act, 775 ILCS 5/2-101(M)-(N) and 5/2-102(L). Section 99: effective January 1, 2026.
- [UG] Uniform Guidelines on Employee Selection Procedures (1978), 29 CFR 1607.4(D), the four-fifths rule of thumb (Cornell Legal Information Institute copy).

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy, teal and blue; amber flow; coral emphasis | Night lab palette inherited from FLAT.C. Colors group parts or show attention; they are not scores, risk levels, legal status or measured quantities. |
| Animation, arrows and moving markers | Deterministic presentation motion from p and t; not real elapsed time, processing speed or measured behavior. |
| Tools, employers, vendors, applicants, scores, counts and dates inside examples | Invented teaching examples, each marked "(fictional)" where it carries a name. They do not describe any real employer, product, candidate or audit. Real laws, dates and the reported Amazon case are labelled as such. |
| Labels and framing | Design frame 1280 x 720; text is at least 36 design pixels. labels:false hides titles and explanatory notes; depicted words, numbers and names remain. |

## How does AI resume screening work?

Search title checked against Google suggestions on 2026-12-11 ("how does ai resume screening work" is the top suggestion). altTitles: "What is AI resume screening?"; "Do employers use AI to screen resumes?"

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A001 | The drawing follows invented applications through three steps, read, match and rank, and marks the training data as one place where bias can enter. | [UP18], [WC24]; authored drawing scope. |
| A002 | In the screening stage, employers begin reviewing applications, rejecting some and prioritizing the rest; predictive tools assess, score and rank applicants to help decide who moves on. | [UP18] p. 26. |
| A003 | Simple applicant tracking systems can screen out applicants with predefined questions or key words, often called knockout questions; more advanced tools review resumes with machine learning. | [UP18] pp. 26-27. |
| A004 | Read: one screening tool extracts and interprets the text of a resume and, based on that employer's past screening and hiring decisions, gives the applicant a letter grade from A to D. | [UP18] p. 27; one product as described in 2018, used here as an example of the step. |
| A005 | Match: in a 2024 study, researchers turned resumes and job descriptions into numerical text representations and measured how similar each resume was to each job; resumes from the job's own occupation scored as more similar. | [WC24] method and "Verification of Retrieval". Simplified: the drawing shows one similarity number per applicant. |
| A006 | Rank: the most similar resumes, the top 10 percent for each job in that study, were selected as the pool for further review. | [WC24], bias-test method. |
| A007 | New York City's rules list typical tool outputs: a score, a tag or category (such as sorting a resume by key words), a recommendation, or a ranking of candidates by how well their cover letters match the job description. Simply converting a resume from a PDF is not counted. | [DCWP-R] 5-300, "Simplified output", p. 4. |
| A008 | When a screening system is built to copy an employer's past hiring decisions, the model will likely reflect the biases in those decisions. | [UP18] p. 28. |
| A009 | If the examples of "successful" employees used for training came from biased evaluations, the model can learn the bias; one resume screening company found its model treated the name "Jared" and playing high school lacrosse as signs of success. | [UP18] p. 8, reporting a published account. |
| A010 | Hiring tools rarely make the final hiring decision, but they often automate rejections, much of it early in the process. | [UP18] p. 1. |
| A011 | In the 2024 study, three text-embedding models screened resumes that were identical except for the name, across nine occupations. Resumes with White-associated names were preferred in 85.1% of 27 tests for race and resumes with Black-associated names in 8.6%. | [WC24] abstract, Results, Figure 4. A simulation with public resumes, not a test of a deployed product. |
| A012 | Resumes with White male names were significantly preferred over resumes with Black male names in all 27 tests. | [WC24] Results; the errata note says intersectional results were unaffected and were replicated by another team. |
| A013 | In August 2026 the authors reported a code error that inverted the study's gender-only results; this drawing does not use those figures. | [WC24] v3 errata note, p. 1. |
| A014 | This drawing simplifies screening to three steps and one invented job; real products differ in their steps and in how each employer sets them up. | Explicit drawing simplification. |
| A015 | The match scores in the drawing are invented and do not show how accurate any tool is. | Explicit drawing simplification. |
| A016 | Drawing contents: an invented job, "Warehouse shift lead (fictional)", lists three requirements: forklift license, scheduling experience and inventory software. Six invented applications, A to F, are read into the fields Skills, Experience and Licenses; their match scores read 0.82, 0.77, 0.74, 0.61, 0.58 and 0.40; the top three form the shortlist. A training box labelled "Past hiring decisions (fictional)" feeds the model, marked "Bias can enter here". | Authored teaching example. |

## How can AI discriminate in hiring?

Search title checked against Google suggestions on 2026-12-11 ("how can ai discriminate" and "how does ai discriminate" both rank first for their own prefixes). altTitles: "How does AI discriminate against women?"; "What is a proxy variable in AI?"

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A017 | The drawing shows four kinds of input that never name race or gender but can stand in for them, then the Amazon case reported by Reuters in 2018. | [UP18], [HW21], [PA804], [RT18]; authored drawing scope. |
| A018 | Removing race, gender and other protected traits from a tool's inputs does not stop it from reproducing bias; predictions built on past hiring decisions can do so even when the tool ignores those traits. | [UP18] pp. 1 and 8-9. |
| A019 | In one reported case, an employer trying to predict how long workers would stay found that distance from work was the most important variable, and it was also strongly correlated with race. | [UP18] p. 8, reporting a published account. |
| A020 | Criteria that look objective, such as which university a person attended, can reflect unequal access, because elite credentials are still disproportionately attained by privileged people. | [UP18] pp. 7-8. |
| A021 | Since January 1, 2026, Illinois law makes it a civil rights violation for an employer to use artificial intelligence that has the effect of discriminating on the basis of protected classes, or to use zip codes as a proxy for protected classes, in recruitment, hiring and other employment decisions. | [PA804], 775 ILCS 5/2-102(L)(1); section 99, effective date. |
| A022 | Almost half the employers in one survey screened out resumes with a gap in work history of more than six months; 48% filtered middle-skills candidates this way. | [HW21] pp. 21-22; survey of employers in the United States, the United Kingdom and Germany. |
| A023 | Such a filter cannot tell why a gap happened; the report lists reasons such as a difficult pregnancy, the illness of a spouse or dependent, health needs, or relocation with a military spouse. | [HW21] p. 21. |
| A024 | Reuters reported that Amazon's machine-learning specialists had been building programs since 2014 to review job applicants' resumes, and that the experimental tool scored candidates from one to five stars. | [RT18]. |
| A025 | By 2015, the company realized the system was not rating candidates for software developer and other technical jobs in a gender-neutral way. | [RT18]. |
| A026 | The models were trained on patterns in resumes submitted to the company over a 10-year period, most of them from men. | [RT18]. |
| A027 | The system penalized resumes that included the word "women's", as in "women's chess club captain", and downgraded graduates of two all-women's colleges. | [RT18], according to people familiar with the matter; the schools were not named. |
| A028 | It favored candidates who described themselves with verbs more common on male engineers' resumes, such as "executed" and "captured". | [RT18], according to one person. |
| A029 | Amazon edited the programs to be neutral to those particular terms, but that did not guarantee the system would not find other ways of sorting candidates that could prove discriminatory. | [RT18]. |
| A030 | Amazon disbanded the team by the start of 2017; the sources also said data problems led the tool to recommend unqualified candidates. | [RT18], which, dated October 2018, says "by the start of last year". |
| A031 | Recruiters looked at the tool's recommendations but never relied solely on its rankings, the sources said; Amazon said the tool "was never used by Amazon recruiters to evaluate candidates." | [RT18]. |
| A032 | The EU AI Act states that hiring systems may perpetuate historical patterns of discrimination, for example against women, certain age groups, persons with disabilities, or persons of certain racial or ethnic origins or sexual orientation. | [AIA] recital 57. |
| A033 | This drawing shows each stand-in input separately; real models combine many inputs, and the strength of each link in the drawing is invented. | Explicit drawing simplification. |
| A034 | Drawing contents: a box labelled "Training data: past hires (fictional)" holds four input chips, Zip code, School, Work gap and Word choice ("women's", "executed", "captured"); each chip has a dashed line to a hidden label, "Group (not in the data)". A timeline marked "Reported by Reuters" reads 2014 build starts, 2015 bias noticed, early 2017 team disbanded, October 2018 report published. | Authored layout; the words and dates in the timeline are from [RT18]. |

## What is an AI bias audit?

Search title checked against Google suggestions on 2026-12-11 ("what is an ai bias audit" is suggested; "nyc bias audit law" and "local law 144" are frequent related searches). altTitles: "What is NYC Local Law 144?"; "What is a bias audit?"

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A035 | The drawing follows New York City's bias audit rule for automated hiring tools, from audit to published summary to candidate notice, with one invented audit table. | [LL144], [DCWP-R], [OSC25]; authored drawing scope. |
| A036 | New York City's Local Law 144 of 2021 took effect on January 1, 2023. It covers an automated employment decision tool: a computational process from machine learning, statistical modeling, data analytics or AI that issues a simplified output, such as a score, classification or recommendation, used to substantially assist or replace discretionary decisions. | [LL144] 20-870 and the enactment notes. |
| A037 | An employment decision under the law means screening candidates for employment, or employees for promotion, within the city. | [LL144] 20-870. |
| A038 | An employer or employment agency may not use such a tool unless it had a bias audit no more than one year before use, and a summary of the most recent audit's results and the tool's distribution date are on its website before use. | [LL144] 20-871(a); [DCWP-R] 5-301(a). |
| A039 | A bias audit is an impartial evaluation by an independent auditor that tests the tool's disparate impact on the sex and race/ethnicity categories employers report to the federal EEOC. | [LL144] 20-870; [DCWP-R] Statement of Basis, p. 1. |
| A040 | An auditor is not independent if it helped use, develop or distribute the tool, or, during the audit, works for or has a financial interest in the employer or the tool's vendor. | [DCWP-R] 5-300, pp. 3-4. |
| A041 | The audit calculates a selection rate for each category and an impact ratio: a category's selection rate divided by the rate of the most selected category. | [DCWP-R] 5-300 and 5-301(b). |
| A042 | Impact ratios are calculated separately for sex categories, race/ethnicity categories and intersectional categories of sex and race/ethnicity. | [DCWP-R] 5-301(b); [OSC25] p. 7. |
| A043 | For a tool that gives scores instead of pass or fail, the audit uses a scoring rate: the share of a category scoring above the sample's median score. | [DCWP-R] 5-300 and 5-301(c). |
| A044 | The audit must use historical data from the tool's real use; test data is allowed only when there is not enough historical data, and the summary must explain why. | [DCWP-R] 5-302. |
| A045 | An auditor may leave out a category that makes up less than 2% of the data, with a stated reason; the number of people in an unknown category must be reported. | [DCWP-R] 5-301(d) and 5-303(a)(1). |
| A046 | The published summary gives the audit date, the source of the data, the number of applicants, the selection or scoring rates and the impact ratios for all categories, plus the tool's distribution date; it stays posted for at least six months after the tool's last use. | [DCWP-R] 5-303. |
| A047 | Candidates who live in the city must be told, at least 10 business days before use, that a tool will be used and which job qualifications and characteristics it will assess; the notice must let them request an alternative selection process or an accommodation. | [LL144] 20-871(b)(1)-(2); [DCWP-R] 5-304(b). |
| A048 | The rules require the notice to explain how to make that request, but they do not require the employer to provide an alternative selection process. | [DCWP-R] 5-304(a). |
| A049 | Penalties are up to $500 for a first violation and $500 to $1,500 for each later violation; each day a tool is used in violation counts as a separate violation. | [LL144] 20-872. |
| A050 | The city's consumer and worker protection agency began enforcing the law and its rules on July 5, 2023. | [DCWP]; [DCWP-R], NYC Rules page effective date. |
| A051 | The law does not require an employer to take any specific action if an audit shows biased outcomes; other anti-discrimination laws still apply. | [OSC25] p. 8. |
| A052 | The rule says its impact ratio calculation is consistent with the federal four-fifths rule of thumb, which the hiring pack's page "How do you calculate adverse impact?" explains; Local Law 144 itself sets no minimum ratio a tool must reach. | [DCWP-R] Statement of Basis, p. 1; [UG] 1607.4(D); the absence of a threshold is a reading of [LL144] 20-871 and [OSC25] p. 8. |
| A053 | In December 2025, a New York State Comptroller audit covering July 2023 to June 2025 found that the city agency had received only two complaints about these tools. | [OSC25] pp. 1 and 9. |
| A054 | Nine of the auditors' 12 test calls to the city's 311 line to file such a complaint were not connected to the agency. | [OSC25] p. 9. |
| A055 | The agency reviewed 32 companies and identified a single issue of non-compliance; the auditors reviewed the same companies and identified at least 17 instances of potential non-compliance. | [OSC25] pp. 1-2, 9 and 16. |
| A056 | The audit recommended better routing of complaints, fuller reviews of posted audits using the city technology office's procedures, looking for non-compliance beyond complaints, and technical help in judging suspected tools. | [OSC25] key recommendations. |
| A057 | This drawing shows two sex categories only; a real audit also reports race/ethnicity and intersectional categories. | Explicit drawing simplification; [DCWP-R] 5-301. |
| A058 | Drawing contents: an invented tool, "ScreenRank (fictional)". Invented audit table: Male, 400 applicants, 120 advanced, selection rate 30%, impact ratio 1.00; Female, 300 applicants, 75 advanced, selection rate 25%, impact ratio 0.25/0.30 = 0.83; a note reads "15 applicants in an unknown category, not included". A loop reads Audit, Post summary, Notify 10 business days ahead, Use, Re-audit within 1 year. | Authored teaching example; exact arithmetic on invented counts, ratio rounded to two decimals. |

## Why is AI in employment high-risk under the EU AI Act?

Search title checked against Google suggestions on 2026-12-11 (no suggestion completes the question itself; "eu ai act high risk employment" and "eu ai act recruitment high risk" are suggested phrases). altTitles: "What are high-risk AI systems under the EU AI Act?"; "When do the EU AI Act high-risk rules apply?"

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A059 | The drawing shows which hiring and work tools the EU AI Act lists as high-risk, the main duties that follow, and the dates those duties apply. | [AIA], [OMN], [EC-AI]; authored drawing scope. |
| A060 | The EU AI Act, Regulation (EU) 2024/1689 of 13 June 2024, entered into force on 1 August 2024. | [AIA] title and Article 113; [OMN] recital 1. |
| A061 | Its list of high-risk uses includes AI systems intended for recruitment or selection, in particular to place targeted job advertisements, to analyse and filter job applications, and to evaluate candidates. | [AIA] Annex III, point 4(a). |
| A062 | The same point covers systems used to make decisions on terms of work, promotion or termination, to allocate tasks based on behaviour or personal traits, or to monitor and evaluate workers. | [AIA] Annex III, point 4(b). |
| A063 | The Act gives the reason: these systems may have an appreciable impact on people's future career prospects and livelihoods and on workers' rights, and may perpetuate historical patterns of discrimination. | [AIA] recital 57. |
| A064 | A listed system is not high-risk if it poses no significant risk, for example because it only performs a narrow procedural task or a preparatory task; a system that profiles people is always high-risk, and a provider claiming the exception must document its assessment. | [AIA] Article 6(3)-(4); the conditions are shortened. |
| A065 | The provider develops a system and places it on the market under its own name; the deployer uses it under its own authority, such as an employer using a vendor's screening tool. | [AIA] Article 3(3)-(4); the employer and vendor pairing is an illustration. |
| A066 | Risk management: a documented process, regularly reviewed throughout the system's life, that identifies, analyses, estimates and evaluates the known and reasonably foreseeable risks to health, safety and fundamental rights. | [AIA] Article 9(1)-(2)(a)-(b); later steps of the process are not shown. |
| A067 | Data governance: training, validation and testing data must be relevant, sufficiently representative and, as far as possible, free of errors, and must be examined for possible biases, with measures to detect, prevent and reduce them. | [AIA] Article 10(2)(f)-(g) and 10(3). |
| A068 | Logging: the system must automatically record events over its lifetime. | [AIA] Article 12(1). |
| A069 | Transparency to deployers: the system must work transparently enough for deployers to interpret its output and use it appropriately, and it comes with instructions for use. | [AIA] Article 13(1)-(2). |
| A070 | Human oversight: the system must be designed so that people can effectively oversee it while it is in use. | [AIA] Article 14(1); details on the human-in-the-loop page of this pack. |
| A071 | Accuracy, robustness and cybersecurity: the system must reach an appropriate level of each and perform consistently throughout its life. | [AIA] Article 15(1). |
| A072 | The Commission's summary lists the same duties, including high-quality datasets to minimise the risk of discriminatory outcomes and detailed documentation, and names CV-sorting software for recruitment as an example of a high-risk use. | [EC-AI]. |
| A073 | Employers using such a system must follow its instructions, give oversight to people with the necessary competence, training and authority, check that input data they control is relevant and representative, monitor it, and keep its logs for at least six months unless other law says otherwise. | [AIA] Article 26(1), (2), (4), (5) and (6); Article 26 is in Chapter III, Section 3, so for hiring tools it applies from 2 December 2027 per [OMN]. |
| A074 | Before using a high-risk system at work, employers must inform workers' representatives and affected workers; deployers of listed systems that make or help make decisions about people must tell those people. | [AIA] Article 26(7) and 26(11). |
| A075 | Separately, using AI to infer the emotions of people in the workplace is prohibited, except for medical or safety reasons; the prohibitions have applied since 2 February 2025. | [AIA] Article 5(1)(f) and Article 113(a). |
| A076 | As adopted in 2024, the Act was to apply generally from 2 August 2026, with the duties for high-risk systems listed in Annex III starting on that date. | [AIA] Article 113. |
| A077 | The Digital Omnibus on AI, Regulation (EU) 2026/1744 of 8 July 2026, was published on 24 July 2026 and entered into force on 27 July 2026. | [OMN] date, publication line and Article 4 (third day after publication); [EC-AI]. |
| A078 | It moved the start of the high-risk rules (classification, requirements, and duties of providers and deployers) to 2 December 2027 for systems listed in Annex III, which include hiring tools, and to 2 August 2028 for AI in products covered by Annex I. | [OMN] Article 1, point (40)(b), replacing Article 113, third paragraph, point (c); [EC-AI]. |
| A079 | The reason given was the delayed availability of standards, common specifications and guidance needed to comply. | [OMN] recital 40. |
| A080 | The amendment postponed these duties; it did not remove employment from Annex III, which it left unamended. | [OMN] Article 1, list of amendments, points (1)-(43); authored reading of the amending text. |
| A081 | This drawing shows only the dates and duties most relevant to hiring, in shortened form; it is not legal advice. | Explicit drawing simplification and scope statement. |
| A082 | Drawing contents: a provider box, "CV sorter (fictional)", hands its tool to a deployer box, "Example Co. (fictional)"; six duty tiles read Risk management, Data and bias checks, Logs, Instructions, Human oversight, Accuracy. A timeline reads 1 Aug 2024 in force; 2 Feb 2025 prohibitions; 27 Jul 2026 Omnibus in force; 2 Aug 2026 general application; 2 Dec 2027 high-risk rules for hiring tools; 2 Aug 2028 high-risk rules for products. A struck-through "2 Aug 2026" beside the hiring-tool marker reads "moved". | Authored layout; dates from [AIA] and [OMN]. |

## What does human in the loop mean?

Search title checked against Google suggestions on 2026-12-11 ("what does human in the loop mean" is suggested; "human in the loop hiring" and "human in the loop recruiting" are suggested follow-ons). altTitles: "What is human in the loop in AI?"; "What is automation bias?"

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A083 | The drawing contrasts a solely automated rejection with a recommendation that a recruiter reviews and can change, and shows how over-trusting the recommendation can undo the review. | [GDPR], [AIA], [PM10], [GRW12]; authored drawing scope. |
| A084 | "Human in the loop" is not a defined term in the GDPR or the EU AI Act; in this drawing it means a person who reviews an automated output and can change it before a decision is made. | Authored working definition; [GDPR] Article 22 speaks of human intervention and [AIA] Article 14 of human oversight. |
| A085 | Under the GDPR, people have the right not to be subject to a decision based solely on automated processing, including profiling, that has legal effects on them or similarly significantly affects them. | [GDPR] Article 22(1). |
| A086 | The regulation's recitals give "e-recruiting practices without any human intervention" as an example of such a decision. | [GDPR] recital 71. |
| A087 | Exceptions exist for decisions necessary for a contract, authorised by law, or based on explicit consent; for the contract and consent cases, the organisation must offer at least the right to obtain human intervention, to express one's point of view and to contest the decision. | [GDPR] Article 22(2)-(3). |
| A088 | The EU AI Act requires that the people overseeing a high-risk system can understand its limits, stay aware of the tendency to over-rely on its output, called automation bias, interpret the output correctly, decide not to use it or override it, and stop the system. | [AIA] Article 14(4)(a)-(e); applies to Annex III systems from 2 December 2027 per [OMN]. |
| A089 | Employers using such systems must give oversight to people with the necessary competence, training and authority, as well as support. | [AIA] Article 26(2). |
| A090 | Automation bias is the tendency to over-rely on automation: users accept a computer's output in place of seeking and weighing information themselves. | [GRW12] abstract and Background. |
| A091 | It shows up as errors of commission, following incorrect advice, and errors of omission, failing to act because the system did not prompt it. | [GRW12] Background; [PM10] abstract. |
| A092 | A systematic review screened 13,821 papers and included 74; workload, task complexity and time pressure, along with trust and confidence in the system, affected how much people over-relied on it. | [GRW12] abstract. |
| A093 | Measures that reduced it included training, making users accountable for decisions, and design choices such as where advice appears on screen, showing updated confidence levels, and giving information instead of a recommendation. | [GRW12] abstract. |
| A094 | An earlier review found that automation bias occurs in both novices and experts, cannot be prevented by training or instructions, and can affect teams as well as individuals. | [PM10] abstract. The two reviews differ in wording: training can reduce the effect in some studies but did not prevent it. |
| A095 | In one study of a diagnostic aid, clinicians changed their own correct decision to follow the system's incorrect advice in 6% of cases. | [GRW12] "Automation bias and complacency", reporting Friedman and colleagues; a medical example, not hiring. |
| A096 | In hiring, ranked lists and numerical scores may influence recruiters more than expected, and scores presented as precise and objective may be given more weight than they warrant. | [UP18] pp. 2 and 9. |
| A097 | New York City's law covers tools used to "substantially assist" discretionary decisions as well as tools that replace them, so having a person make the final call does not by itself take a tool outside the law. | [LL144] 20-870; reading of the definition's wording. |
| A098 | This drawing simplifies review to one recruiter and one invented recommendation; it does not show how often automation bias happens in hiring. | Explicit drawing simplification. |
| A099 | Drawing contents: an invented card, "Applicant 14 (fictional)", carries the recommendation "Advance: score 82". Left panel, "Solely automated": scores below 60 are rejected with no person involved. Right panel, "Human in the loop": a recruiter opens the resume, adds a note and can Accept or Override. A warning inset shows the recruiter pressing Accept without opening the resume, labelled "Automation bias". | Authored teaching example; numbers invented. |

## What happens to candidate data in AI hiring?

Search title checked against Google suggestions on 2026-12-11: no suggestion completes this question or its close variants; the nearest suggested phrases are "candidate data privacy", "candidate data retention" and "ai video interview act illinois". altTitles: "What is the Illinois AI Video Interview Act?"; "How long do employers keep applications?" (suggested as "how long do employers keep applications on file").

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| A100 | The drawing follows one invented applicant's video interview through notice, consent, sharing and deletion under Illinois law, then shows general data-protection principles. | [AIVIA], [PA804], [GDPR]; authored drawing scope. |
| A101 | Illinois's Artificial Intelligence Video Interview Act, in effect since January 1, 2020, applies to employers that ask applicants to record video interviews and use AI to analyze them, for positions based in Illinois. | [AIVIA] sections 1 and 5; P.A. 101-260. |
| A102 | Before the interview, the employer must tell each applicant that AI may be used to analyze the video and consider the applicant's fitness for the position. | [AIVIA] section 5(1). |
| A103 | Before the interview, the employer must explain how the AI works and what general types of characteristics it uses to evaluate applicants. | [AIVIA] section 5(2). |
| A104 | Before the interview, the employer must obtain the applicant's consent, and may not use AI to evaluate applicants who have not consented. | [AIVIA] section 5(3). |
| A105 | The employer may share applicant videos only with people whose expertise or technology is needed to evaluate the applicant. | [AIVIA] section 10. |
| A106 | If the applicant asks, the employer must delete the interviews within 30 days and tell anyone who received copies to delete them too, including electronic backups; they must comply. | [AIVIA] section 15. |
| A107 | Since January 1, 2022, an employer that relies solely on AI analysis of video interviews to decide who gets an in-person interview must report applicants' race and ethnicity to the state each year, and the state reports annually on whether the data show racial bias. | [AIVIA] section 20; P.A. 102-47. Shortened: the report covers applicants who are and are not offered in-person interviews and those hired. |
| A108 | Since January 1, 2026, the Illinois Human Rights Act also makes it a civil rights violation for an employer to fail to notify an employee that it uses AI for recruitment, hiring and other employment decisions; the state human rights department is to adopt rules on when, how and in what time notice is given. | [PA804], 775 ILCS 5/2-102(L)(2). The content and status of those rules are not shown. |
| A109 | That law defines artificial intelligence as a machine-based system that infers from its input how to generate outputs such as predictions, content, recommendations or decisions, and it includes generative AI. | [PA804], 775 ILCS 5/2-101(M). |
| A110 | In New York City, a candidate can ask what type of data a hiring tool collects, where the data comes from and how long it is kept, if that is not on the employer's website; the answer is due within 30 days of a written request. | [LL144] 20-871(b)(3); [DCWP-R] 5-304(d). |
| A111 | Under the GDPR, personal data must be collected for specified, explicit and legitimate purposes and not reused in incompatible ways (purpose limitation). | [GDPR] Article 5(1)(b). |
| A112 | It must be adequate, relevant and limited to what is necessary for those purposes (data minimisation). | [GDPR] Article 5(1)(c). |
| A113 | It must be kept in a form that identifies people for no longer than necessary for those purposes (storage limitation), and kept secure (integrity and confidentiality). | [GDPR] Article 5(1)(e)-(f). |
| A114 | The organisation is responsible for these principles and must be able to show it complies (accountability). | [GDPR] Article 5(2). |
| A115 | A 2026 amendment to the EU AI Act lets providers of high-risk systems process sensitive data such as racial or ethnic origin for bias detection and correction only when strictly necessary, under safeguards, without passing it to other parties, and with deletion once the bias is corrected or the retention period ends. | [OMN] Article 1, point (6), new Article 4a(1)(a)-(f) of [AIA]; conditions shortened. |
| A116 | A proposal to amend the GDPR itself, the Commission's Digital Omnibus Regulation, was still before the European Parliament and the Council in November 2026; the GDPR rows above quote the text in force. | [EP-DO], status as of 20/11/2026. |
| A117 | This drawing follows one invented applicant under one state's law; rules differ by place, and the drawing is not legal advice. | Explicit drawing simplification and scope statement. |
| A118 | Drawing contents: an invented applicant, "Applicant J (fictional)", records a video interview for an Illinois-based role at "Example Co. (fictional)". A checklist before recording reads Notice, Explanation, Consent. A sharing arrow reaches only "Evaluation vendor (fictional)". A deletion request on day 0 ends with the video and backups deleted by day 30. Three principle tiles read Purpose, Minimise, Keep only as long as needed. | Authored teaching example; the 30-day limit is from [AIVIA] section 15. |

## Not included

These points were checked and left out, and no page uses them.

- The gender-only results of [WC24]: the authors' 2026 errata note says they were inverted by a code error.
- The content and adoption status of the Illinois Department of Human Rights' notice rules under 775 ILCS 5/2-102(L)(2): only proposed or draft versions were found, and no final text was opened.
- The U.S. EEOC's 2022-2023 technical-assistance documents on AI in hiring: removed from the EEOC website in early 2025 and not cited as current.

## Sources opened

Each URL below was opened on 2026-12-11. These lines are for checking the sources and are not cited by any page.

- Google search suggestions: https://suggestqueries.google.com/complete/search?client=firefox&q=... (queries for each title and alternative)
- UP18: https://www.upturn.org/static/reports/2018/hiring-algorithms/files/Upturn%20--%20Help%20Wanted%20-%20An%20Exploration%20of%20Hiring%20Algorithms,%20Equity%20and%20Bias.pdf
- WC24: https://arxiv.org/abs/2407.20371 and https://arxiv.org/pdf/2407.20371v3
- HW21: https://pubwww.hbs.edu/managing-the-future-of-work/Documents/research/hiddenworkers09032021.pdf
- RT18: https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G/
- LL144: https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCadmin/0-0-0-135839
- DCWP-R: https://rules.cityofnewyork.us/rule/automated-employment-decision-tools-updated/ and https://rules.cityofnewyork.us/wp-content/uploads/2023/04/DCWP-NOA-for-Use-of-Automated-Employment-Decisionmaking-Tools-2.pdf
- DCWP: https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page
- OSC25: https://www.osc.ny.gov/state-agencies/audits/2025/12/02/enforcement-local-law-144-automated-employment-decision-tools and https://www.osc.ny.gov/files/state-agencies/audits/pdf/sga-2026-24n6.pdf
- AIA: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689
- OMN: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744 (ELI http://data.europa.eu/eli/reg/2026/1744/oj)
- EC-AI: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- EP-DO: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
- GDPR: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679
- PM10: https://journals.sagepub.com/doi/10.1177/0018720810376055 (abstract page)
- GRW12: https://pmc.ncbi.nlm.nih.gov/articles/PMC3240751/
- AIVIA: https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=4015&ChapterID=68
- PA804: https://www.ilga.gov/legislation/publicacts/fulltext.asp?Name=103-0804
- UG: https://www.law.cornell.edu/cfr/text/29/1607.4


## Do cover letters still matter now that AI writes them?

### Bibliography for this page

Sources below were opened on 21 December 2026 for the research sheet. The two field analyses concern the same platform; their periods and measures differ. Both remain working papers. The journal experiment is an artificial screening exercise.

- [CL-S73] Michael Spence, Job Market Signaling, Quarterly Journal of Economics 87(3), 355-374, 1 August 1973; read 21 December 2026: //academic.oup.com/qje/article/87/3/355/1909092
- [CL-F73] Spence, full 1973 paper, course-hosted JSTOR copy; read 21 December 2026: //www.sfu.ca/~allen/Spence.pdf
- [CL-C26] Jingyi Cui, Gabriel Dias and Justin Ye, Signaling in the Age of AI: Evidence from Cover Letters, working paper version 3, 10 November 2026; read 21 December 2026: //arxiv.org/html/2509.25054v3
- [CL-G25] Anais Galdin and Jesse Silbert, Making Talk Cheap: Generative AI and Labor Market Signaling, working paper version 1, 11 November 2025; read 21 December 2026: //arxiv.org/html/2511.08785v1
- [CL-T26] Tuck School of Business, study account, 5 January 2026; read 21 December 2026: //tuck.dartmouth.edu/news/articles/what-happens-to-hiring-when-ai-writes-job-applications
- [CL-J26] Bo Cowgill, Pablo Hernandez-Lagos and Catherine Langburd Wright, Management Science 72(12), 10710-10730, December 2026, published abstract via Crossref; read 21 December 2026: //api.crossref.org/works/10.1287/mnsc.2024.07027
- [CL-I26] Cowgill, Hernandez-Lagos and Langburd Wright, IZA discussion paper 18442, March 2026, full text; read 21 December 2026: //docs.iza.org/dp18442.pdf

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| C001 | Spence (1973): a signal separates applicants only if it costs the less able more. | [CL-S73], [CL-F73]. The original condition is a cost negatively correlated with productive capability. This is the theory, not a claim that letter quality equals ability. |
| C002 | On one large international freelancing platform, tailoring a letter to a job took effort and tailored letters predicted callbacks before AI writing tools. | [CL-C26], [CL-G25]. Separate field analyses, same platform, different periods and measures. The callback is a private employer message, not a hire. |
| C003 | In April 2023 the platform added a one-click AI letter writer for paid members. | [CL-C26], [CL-G25]. The papers differ by one day, so only month and year are used. Applicants could edit before sending; people made the hiring choices. |
| C004 | Tailoring counted far less with employers afterward, in two separate studies of that platform. | [CL-C26], [CL-G25]. Direction supported by both; exact effect sizes deliberately omitted. The studies use different time windows, with broader chatbot access preceding the platform tool. The channel narrows schematically and never vanishes. |
| C005 | One study found employers leaned more on ratings from past clients and work history. | [CL-C26]. Reputation's link with callbacks grew. No numerical rise or universal rule is claimed. |
| C006 | Overall interviews, hiring and wages showed no measurable change over about six months. | [CL-C26], preliminary aggregate findings. Lack of a measurable change does not prove an exactly constant count or no effect beyond that window. |
| C007 | Galdin and Silbert's November 2025 working-paper model simulates a world where letters carry no signal at all: the most able fifth is hired 19% less often, the least able fifth 14% more. | [CL-G25], [CL-T26]. Simulation from pre-chatbot estimates, not an observed redistribution. These two numbers occur in text only. |
| C008 | Cowgill and others, Management Science, December 2026: an online experiment found chatbot-written pitches harder to screen overall, but screening improved for writers from non-English-speaking countries. | [CL-J26], [CL-I26]. Published in a journal. Evaluators were told which pitches had chatbot help; an artificial exercise, not measured hiring on the freelancing platform. No numerical error rate is used. |
| C009 | Letters remain varied, and only some came from the one-click tool. | [CL-C26], [CL-G25]. The spread of customization grew after chatbots. Three illustrated letters are schematic examples, not a tool-use share or measured distribution. Different line patterns stand for different wording. |
| C010 | One large international freelancing platform, short online coding and marketing jobs, 2023; findings, not advice. | [CL-C26], [CL-G25]. The depicted tool event is in 2023. One sample spans 2021-2024 and coding; the other covers programming and marketing in 2023. The page does not generalize to all hiring. |
| C011 | The channels show how strongly each signal went with callbacks; they do not show reading time. | C002-C005. Schematic widths, not effect sizes. Reading was not measured. No letter is discarded or treated as unread. |
| C012 | The clock and neutral figures are schematic; more time becomes a click. | C001-C003, C009-C011. No minute value, real person, company, chatbot or model is depicted. Most applications were quick even before chatbots; the clock explains lower effort, not a duration estimate. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Whole picture at zero | Applicant, desk, original letter, clock, dim dated AI letter writer, two thin dim sheets in its closed output tray, profile, employer, callback and both nonzero channels are present. The platform, short online jobs and 2023 are named in the note. Transient copies have no advertised part. |
| 0.6-3.2 seconds | A 1.3-second clock sweep precedes 1.3 seconds of successive tailoring strokes. Effort precedes the signal; they do not move together. |
| 3.2-5.4 seconds | One 100-pixel letter copy travels for 1.2 seconds; the callback then glows for 1 second. A copy arrives, not a new person or a hire. |
| 5.4-7.4 seconds | The dim button lights for 1 second, then the clock hand shortens its sweep for 1 second. This is the falling cost of tailoring, not measured time or an instruction to use the tool. |
| 7.4-9.6 seconds | Two sheets slide out of the button tray separately, 1.1 seconds each, opening from thin closed strips into 110-by-140-pixel letters beside the original. Each lights while tailored and has a different line pattern. Both sheets exist in their closed state from zero and settle separately. Their count is not a tool-use rate. |
| 9.6-13.4 seconds | Tailoring narrows in coral, then work history widens in amber. Each continuous change spans its whole beat; the band widths are schematic. The first result stays visible while attention moves to the second. At 11.6 seconds the existing bottom note changes to One freelancing platform, 2023. Hiring held level. A wider font shortens the platform wording. This is C006, with no count or claim of exact constancy; it is absent before this beat. |
| Final hold and type | The final drawing holds from 13.4 to 16 seconds. Design frame 1280 by 720; text at least 36 pixels, title 44. Title, current one-line stage and note honor labels:false; depicted words stay. The page paints no background. |
