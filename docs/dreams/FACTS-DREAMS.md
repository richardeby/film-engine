# Dreams: facts, labels and deliberate simplifications

Recorded 26 November 2026. Covers the eight pieces and all 15 showcase frames, including alternate states. These are reusable educational assets, not medical advice or a narrated film. A later author who hides caveats, changes data or adds claims must check the resulting composition.

**Source access:** the brief, local facts model, existing `neuro2` sleep code/ledger and `people` conventions were inspected. The brief names Saunders et al. (2016), Konkoly et al. (2021), and the “about half” lifetime finding. The publications below are identified from established subject knowledge; their full texts were **not available or freshly consulted in this offline task**. No network, source downloads, invented page citations or purported direct quotations were used. Exact source wording, detailed methods and the literature after these publications remain **UNVERIFIED**. Evidence labels are conservative summaries for source review, not an exhaustive 2026 systematic review.

## Bases to consult

| Key | Basis | Scope and access limit |
|---|---|---|
| S | Kryger, Roth & Dement, *Principles and Practice of Sleep Medicine*, 6th ed. (2017); Kandel et al., *Principles of Neural Science*, 6th ed. (2021) | Adult sleep architecture, REM, NREM and atonia. Identified in the retained [neuro2 ledger](../neuro2/FACTS-NEURO2.md), section 5. The local ledger/code were read; books were not. |
| L | LaBerge, Nagel, Dement & Zarcone (1981), “Lucid dreaming verified by volitional communication during REM sleep” | Volitional, pre-agreed eye movement signals during laboratory-verified REM. Paper not inspected here; no detailed participant count or recording montage asserted. |
| K | Konkoly et al. (2021), “Real-time dialogue between experimenters and dreamers during REM sleep,” *Current Biology* | Incoming questions and coded responses during some REM trials, with many nonresponses. Named in the brief. Paper not inspected; no numerical success rate, participant generalization or exact trial reproduction. |
| P | Saunders, Roe, Smith & Clegg (2016), “Lucid dreaming incidence: A quality effects meta-analysis of 50 years of research,” *Consciousness and Cognition* | Pooled lifetime and monthly self-report estimates. Brief supplies the roughly-half lifetime conclusion. Rounded 55% and 23% values are established reported estimates, not newly re-extracted in this task. |
| T | Stumbrys, Erlacher, Schädlich & Schredl (2012), “Induction of lucid dreams: A systematic review of evidence,” *Consciousness and Cognition*; Aspy (2020), “Findings From the International Lucid Dream Induction Study,” *Frontiers in Psychology* | Cognitive induction techniques, mixed evidence, MILD and combinations with wake back to bed. Publications not inspected here; no single-technique effect size or causal separation claimed. |
| A | Sharpless (2016), “A clinician's guide to recurrent isolated sleep paralysis,” *Neuropsychiatric Disease and Treatment*; S | Sleep/wake transitions, awareness with temporary inability to move, REM atonia and possible dreamlike sensations. No diagnosis or treatment taken from the guide. Full text not inspected. |
| Q | Watson et al. (2015), “Recommended Amount of Sleep for a Healthy Adult: A Joint Consensus Recommendation of the American Academy of Sleep Medicine and Sleep Research Society”; S | General importance of sufficient sleep. No specific number of hours, age-specific target or clinical recommendation is displayed. Full text not inspected. |

## Conventions across all assets

| Visible element | Meaning / basis | Simplification or non-claim |
|---|---|---|
| Navy backgrounds; teal/blue structures; amber signals; coral highlight; pale text | Existing `FLAT.C` palette and visual grammar | Colours are arbitrary teaching conventions. They are not tissue colour, sleep depth measurements, signal polarity or diagnostic risk categories. |
| Rounded bed, pillow, horizontal sleeper, closed eyelid, slight body movement | Generic sleeping-person symbol; S supports continued breathing in ordinary sleep | **Simplified:** no anatomy, airflow, sleep posture recommendation, exact respiratory rate or actual participant identity. Breathing oscillation is an illustration, not measured data. |
| Building/fading, highlights, reading cursors, pull-outs, exploded parts | Editorial motion controlled by `p`, `t` and parts | These are teaching controls, not physical transformations or biological time. Moving a label or limb does not establish a physiological relationship. |
| Showcase headings, “Context”, debug IDs, “outlined”, “exploded”, “pulled-out” | Labels describing the current review artifact | No extra scientific claims. Debug labels are review tooling, not captions in finished teaching material. |
| “I'm dreaming” | Invented first-person text illustrating awareness | Not a quote from a participant or paper. |

## 1. Sleep cycle / hypnogram

| Every label or visual claim | Basis | Simplification |
|---|---|---|
| “Wake”, “N1”, “N2”, “N3”, “REM”; “Minutes since sleep onset” | S, and retained `neuro2/hypnogram.js` | Standard stage categories. Wake means W in the data. The stage trace begins at sleep onset, not bedtime. Vertical spacing is categorical. |
| “Stage heights are categories, not a depth scale.” | S and standard categorical hypnogram convention | REM is near wake by plotting convention, not a claim that it is “almost awake” or an intermediate depth between wake and N1. |
| “More N3 early; longer REM episodes late”; showcase “more deep sleep early” / “more REM late” | S | Common adult pattern, not guaranteed for every age, condition or night. N3 is the deep/slow-wave category in this context. |
| “Cycle 1” through “Cycle 5”; ticks 0, 90, 180, 270, 360, 450; “Illustrative ~90-min cycles; real cycle lengths vary.” | S: approximate cyclic adult sleep. Example retained from local neuro2 work. | **Invented 450-minute schedule.** Five exactly 90-minute editorial cycles are convenient, not a rule. No 7.5-hour sleep recommendation, sleep adequacy verdict or measured average cycle length is inferred. |
| Early N3 segments last 35, 29, 15 min; REM segments last 10, 15, 20, 25, 30 min | Arithmetic on the authored table below | Synthetic durations chosen to make the broad pattern visible, not observations or population estimates. Later cycles omit N3 and often N1. |
| Brief wake at 270–274 min and endpoint W at 450 | Brief awakenings may occur; S | One invented event. Endpoint W ends the plot and has no plotted duration. A cycle need not pass through all stages in a fixed order. |
| Moving line/dot | Locates a time in this fixed dataset | Default 30-second display sweep is not a sleep cycle. Geometry does not travel through the brain. |

The fixed step sequence is:

```text
minute  0   5   20  55  80   90  108 137 165 180 200 215 250 270 274 335 360 420 450
stage   N1  N2  N3  N2  REM  N2  N3  N2  REM N2  N3  N2  REM W   N2  REM N2  REM W
```

Each row applies until the next time. Charts, cursor lookup and tests use this same sequence. No percentages of time asleep are claimed.

## 2. REM sleep and dreaming

| Label / geometry / motion | Basis | Simplification |
|---|---|---|
| “REM sleep”; “Eye movements”; “Cutaway; lids stay closed” | S: rapid eye movements under typically closed eyelids are a REM feature | Enlarged eye symbols show concealed pupils while the sleeper symbol retains a closed lid. They are not open eyes on the sleeping person, two extra eyes or an anatomical dissection. Eye bursts are invented motion; no direction or rate is prescribed. |
| “Most skeletal muscles: low tone”; nearly flat trace | S: REM-associated skeletal muscle atonia | Low tone is not zero activity in every muscle. The trace is a symbol with arbitrary amplitude, no time/voltage axis and no diagnostic threshold. It is not an EMG recording. |
| “Dreams often vivid”; dream bubble with stars | S | Vividness varies, and REM does not guarantee recall. Stars represent imagined content; eye movements are not said to track these stars. |
| “Dreaming also occurs in NREM sleep.” | S | Dream reports occur outside REM. No proportion or claim that NREM dreams are always less vivid. |
| “Breathing continues. All motion is schematic.” | S | Automatic respiration is not stopped by ordinary REM atonia. The assets do not explain disordered breathing or imply normal breathing for every medical condition. |

## 3. Lucid dreaming

| Label / visual | Basis | Simplification |
|---|---|---|
| “A dream without recognizing it”; “Awareness while dreaming”; “I'm dreaming” | L, P, T: core definition of lucidity is awareness of dreaming while the dream continues | `awareness:0..1` reveals the concept; it is not a validated scale of lucidity. The person remains asleep, and the same imagined landscape remains visible. |
| “Dream control is possible, but is not required for lucidity.” | Standard definition used in lucid-dream research; L/T | Awareness and deliberate control are distinct. No claim that every lucid dream permits desired control, flying, problem solving or therapy. |
| Floating islands, trees, moon, thought bubble and bubble trail toward sleeper | Invented dream illustration | Not actual recalled content, a brain map or a universal visual character of dreams. Slow floating is an illustrative motif, not dreaming frequency or motion speed. |

## 4. Laboratory evidence

| Label / visual | Basis | Simplification |
|---|---|---|
| “Lucid dreamer”, “during REM”, “Pre-agreed eye signal”; four L/R arrows | L: dreamers can execute pre-agreed volitional eye signals, recorded in the lab during REM | The left-right-left-right example marks a code, not spontaneous eye movements proving lucidity. Signal use is interpreted together with protocol, sleep recordings and dream reports. The diagram is not a complete evidentiary workflow or an instruction to self-diagnose lucid REM. |
| “Schematic eye-signal trace”; alternating trace deflections | L | **Synthetic EOG illustration.** L/R arrows give intended directions, but electrode montage and up/down signal polarity are unspecified. No amplitude, sampling rate, exact latency or copied recording. |
| “Sleep checked with brain, eye and muscle recordings.” | S/L: polysomnographic EEG, EOG and EMG are used in laboratory staging | No EEG/EMG data are drawn or validated. Eye signals alone do not establish REM sleep. Full scoring and independent checks are omitted from this overview. |
| “Lab evidence · LaBerge et al., 1981 · not raw data” | L | Refers to the classic laboratory demonstration, not priority over every earlier report. The scene does not reproduce a figure from that paper. |
| “Researcher”, “Spoken question”, “Question in”, “Lucid dreamer”, “Eye / facial signals out” | K: sensory inputs and coded responses occurred in some sleep trials | Spoken input is one example. Actual protocols and signal channels differed across groups; not all sensory channels, eye codes or facial signals are simultaneous requirements. This is a lab schematic, not telepathy or shared dreaming. |
| “8 − 6?”; two circles; “2 signals: example reply” | Author's arithmetic example; 8−6=2 | **Invented exchange.** Two response marks illustrate coding the answer; not a claim that this exact question, response or timing was a particular trial in K. The outgoing arrow is a coded recording, not ordinary spoken conversation by the sleeper. |
| “Some trials succeeded; many had no response.” | K | The result was limited, not fluent or dependable on-demand dialogue with anyone asleep. No exact trial denominator, rate or general-population success estimate is given. |
| “Konkoly et al., 2021 · schematic exchange”; moving message marker | K is named by the brief | Eight-second loop and marker positions are editorial. No measured transmission/processing delay or recurring conversation rate. |

## 5. How common?

| Label / number / graphic | Basis | Simplification |
|---|---|---|
| “≈55%”, “have had a lucid dream”, “at least once” | P: reported pooled lifetime estimate, consistent with the brief's “about half” | Rounded meta-analytic self-report finding. Not a fresh survey, universal constant, verified REM fraction, nightly probability or claim that 55% can induce a lucid dream. |
| “≈23%”, “report lucid dreams”, “at least monthly” | P: reported pooled frequent/monthly estimate | Different frequency threshold; not a subset measured in this displayed 100-square sample. No individual prediction. |
| 100 equal squares, 55 or 23 teal; “Each square = 1 percentage point; rounded estimate.” | Arithmetic representation of the stated estimates | **Not 100 people or a sample size.** Remaining squares show the complement of that displayed estimate, not people proven never to dream. On monthly view the complement includes less-frequent lucid dreamers. |
| “Pooled survey estimate”, “Saunders et al., 2016 · meta-analysis”; “Self-reports; study populations and methods vary.” | P | Studies and definitions differ; recall and sampling matter. No invented confidence interval, sample count or new uncertainty calculation. Source details need publication review. |
| Cells build on; estimate remains fixed; side dot moves | Editorial sequencing | A partially built grid is an entrance animation, not a different prevalence. Do not freeze halfway and present it as a complete chart. No count-up creates an intermediate numerical claim. |

## 6. Techniques and evidence status

| Displayed wording | Basis / intended meaning | Limits |
|---|---|---|
| “Reality testing”; “Check whether you are dreaming”; question-mark symbol | T: intentionally questioning whether current experience is a dream | Conceptual description only. No physical tests, waking-frequency prescription or instruction to challenge reality in unsafe situations. |
| “Evidence: Mixed / limited when used alone” | Conservative reading of heterogeneous induction evidence in T | Not “proven useless.” Research designs, compliance and combination protocols make a simple universal effect claim inappropriate. |
| “MILD”; “Rehearse noticing a future dream”; linking/recall icon | T; MILD uses prospective memory/intention and mental rehearsal of recognizing a later dream | Abbreviated conceptual explanation. Dream recall, rehearsal details and studied timing are omitted; no self-treatment protocol. |
| “Evidence: Promising in studied protocols” | T, including prospective induction work | Encouraging results in specific studies are not a guarantee or a universal causal effect of isolated MILD. Several protocols combine methods and rely on self-report. |
| “Wake back to bed”; “Wake, then return to sleep”; return arrow | T: an awakening followed by returning to sleep | No alarm setting, recommended waking interval, required time awake or sleep-loss regimen is supplied. |
| “Evidence: Limited alone; studied with MILD” | T: often evaluated alongside another induction method | Combined-method results do not isolate WBTB's independent contribution. “Limited alone” describes the evidentiary separation, not a quantified small effect. |
| “No method guarantees lucidity; protect sleep.” | T plus Q/S | No claim all methods are equally effective or appropriate. No drug, device, supplement or medical recommendation. |
| “MILD: mnemonic induction of lucid dreams” | Standard expansion used in T | Terminology, not a separate outcome claim. |
| Moving icon accents and coral focus on MILD | Editorial highlighting only | Not an efficacy ranking, confidence meter or recommendation. |

## 7. Sleep paralysis, calmly

| Label / geometry | Basis | Simplification |
|---|---|---|
| “Waking example · timing is schematic”; two tracks | A/S: one way paralysis occurs is persistence of REM atonia as awareness returns | Draws a waking example only. Bars are explanatory states; no timescale, relative-duration estimate or inevitable sequence for every sleeper. |
| “Awareness”, “Aware”, “REM atonia”, “Low muscle tone”, “Overlap” | A/S | The overlap shows awareness while REM-associated muscle inhibition persists. Bar onset and offset are arbitrary coordinates. Atonia here means voluntary skeletal movement is inhibited; it does not imply all physiology stops. |
| “Aware, but temporarily unable to move”; “Movement returns” | A | Transient nature of sleep paralysis. No exact duration, universal experience or diagnosis of an unexplained immobility event. Movement can return without implying all muscle tone follows one square step. |
| “Breathing continues.” | A/S | Calming correction to the idea that atonia necessarily stops respiration. Chest pressure or a sensation of difficult breathing can be experienced; the simplified asset does not assess a symptom or rule out another condition. |
| “Dreamlike sensations can occur.” | A | Some episodes involve hallucination-like imagery, sounds or sensed presence. Neither universal nor evidence of an external threatening presence; none are pictured as a real attacker. |
| “Can also happen while falling asleep.” | A | Hypnagogic onset is acknowledged but not drawn in the waking schematic. |
| Cursor crosses the overlap and moves to the right | Editorial reading aid | Twelve-second loop is not a claimed episode length or a suggested breathing/counting treatment. No horror imagery, alarm or instruction is used. |

## 8. Protect sleep

| Wording / geometry | Basis | Simplification |
|---|---|---|
| “Don't trade away sleep”; “Lucidity is optional. Adequate sleep matters.” | Brief's requested caution; Q/S | General educational priority, not a personalized sleep requirement, medical advice, or claim that lucid dreams are inherently harmful. |
| “Sleep opportunity”, “Preserve time for sleep” | Q/S | A conceptual available window, not a guarantee that all time in bed is spent asleep. No hours or stages. |
| “Added wake gaps can reduce sleep”; segmented lower band | Arithmetic opportunity-cost illustration, Q/S | Same window length; added gaps replace potential sleep. Three gaps and their widths are invented, with no threshold, actual duration or effect-size claim. Normal short awakenings can occur; this does not teach that perfect unbroken sleep is required. |
| “Concept diagram; not a measured night.” | Explicit limitation | The upper and lower bands are not clinical hypnograms or a before/after experiment. |
| Gaps can be shown from zero to three; dot shifts gently | Authoring controls | Number of gaps is not a recommendation or safety limit. Dot motion has no physiological meaning. |

The review scene headings restate the corresponding topics above; no additional factual claims are carried by the headings. `PARTS-DREAMS.json` records geometry, not scientific validity. Node checks confirm arithmetic and code behavior; they cannot verify source interpretation, clinical accuracy, visual quality or acceptance.
