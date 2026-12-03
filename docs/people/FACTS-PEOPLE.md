# Facts, labels and simplifications: people pack

This record covers `scenes/_assets-people.js` and the eight pieces in `explain/pieces/people/`. These are reusable illustrations, not a narrated teaching film. Author-supplied labels on future scenes need their own fact check.

**Source status:** the local style and example records (`EXPLAIN.md`, `FACTS.md`) and all referenced implementation code were read. The brief prohibits network use and provides no anatomy, emotion or costume textbook excerpts. The textbook titles below are general subject bases identified from established knowledge, **not sources inspected during this task**. No page number, direct quotation or claim of verified edition-specific coverage is made. Fine anatomical and costume fidelity remains UNVERIFIED. The drawings deliberately avoid exact scientific measurements or specific historical identifications.

## General basis and boundaries

| Basis to consult | Subject it can support | Limit here |
|---|---|---|
| OpenStax, *Anatomy and Physiology*, sections on the appendicular skeleton and joints | Arms with elbows/wrists, legs with knees/ankles, four fingers and a thumb | Not consulted here; simplified proportions and freely interpolated joint paths are not an anatomical model |
| R. Williams, *The Animator's Survival Kit* | Drawn poses, anticipation/easing, alternating legs and opposite arm movement in a walk cycle | Animation convention, not biomechanical validation or a prescribed human gait |
| OpenStax, *Psychology*, emotion/nonverbal-expression discussion | Facial expressions relate to communication and context | Exact faces in this pack are illustrative author choices; no universal emotion decoder is asserted |
| Tortora and Marcketti, *Survey of Historic Costume* | Broad Western costume traditions, tunics, draped cloth, coats, hats and changes across periods | General reference to consult; no exact historical garment reconstruction or edition/page claim |
| OpenStax, *Introductory Statistics*, data displays and proportions | Counts, equal-weight units, proportions | Arithmetic below was independently checked in code; there is no real dataset |

## All cast labels and visual claims

| On screen / API label | Meaning / basis | Simplification or limit |
|---|---|---|
| `Pip / child`, `Remy / teen`, `Jo / adult`, `Sol / older adult`, `Ari / adult`, `Nia / adult`, `Kit / older adult`, `Dev / adult` | Author-created names and fictional age categories | Not real people; age is assigned, not inferred reliably from height, grey hair, wrinkles or glasses |
| `Front`, `3/4`, `Side`; headings describe “front, three-quarter, side” | Views of the same fictional identity | **Simplified:** flat projections, profile nose and one visible eye, asymmetric three-quarter face. No exact camera angle or 3D reconstruction |
| Small/slender/broad/round body variants; eight light-to-deep skin swatches | Original design variations, not measured anatomy or a sample of a population | **Simplified:** eight swatches cannot exhaust human variation. No race, ethnicity, health, ability, temperament or intelligence is assigned by appearance |
| Crop, sweep, bob, balding, bun, curls, coils; glasses | Original shape vocabulary | No inference about ancestry or personality; grey hair and glasses are optional traits, not definitions of older people |
| T-shirt, hoodie, jacket, cardigan, tunic, sweater, vest, shirt | Generic everyday garment cues | **Simplified:** flat panels, sparse seams and decorative buttons; not tailoring instructions |
| Head, torso, two arms/hands and two legs/feet | Broad human external structure | **Simplified:** stylized proportions. Elbows and knees bend, but lengths can change during pose interpolation. No muscles, bones, nerves or joint limits taught |
| “Fingers and thumb” | Each open hand has four narrow finger strokes and one opposed thumb | **Simplified:** no phalangeal joints, nails, realistic grasp or tendon motion. Fingers may merge perceptually at tiny sizes |
| Kit palette, coral marks and under-foot ellipse | Styling and highlight selection | Colours and highlights have no biological or emotional meaning; no glow is used to imply human energy emissions |

The full palette and clothing parameters are authoring controls. They do not demonstrate that a handful of bodies encompasses all people. No real likenesses, national flags, unit marks or recognizable persons were used.

## Every pose/expression label and motion

| Labels | Intended visual statement / basis | Simplification |
|---|---|---|
| `Standing` | An upright stance with both feet on the baseline; anatomy/animation basics | **Simplified:** no balance or muscle simulation; a slight authored breathing movement |
| `Walking` | Alternating leg motion and arm swing; animation walk-cycle convention | **Simplified:** stationary cycle, not root travel. One foot remains at baseline across the checked cycle, but ground contact alone does not prove a natural gait. No specific speed, gait diagnosis or physically accurate weight transfer |
| `Pointing` | Extended near arm and index finger indicating a direction | **Simplified:** points toward a screen target; does not reach arbitrary distant objects or solve contact |
| `Presenting` | Open arms/palms as an explanatory gesture | A chosen staging convention, not a universal meaning |
| `Thinking` | Hand near chin, asymmetric brow/mouth | A visual shorthand only; neither this gesture nor expression proves cognition or a particular thought |
| `Celebrating` | Raised arms and happy face | A visual shorthand; many other celebratory expressions exist |
| `Worried` | Hands inward and a sad-looking brow/mouth | A visual shorthand, not a diagnosis of anxiety or a claim that all worry looks sad |
| `Talking pair` | Two people alternately gesturing/opening mouths | **Simplified:** synthetic two-second turns, no audio or phonetic relationship |
| `At a desk` | A seated person, chair, desk and laptop | **Simplified:** no ergonomic dimensions or precise keyboard contact implied |
| `Neutral`, `Happy`, `Sad`, `Surprised`, `Angry`, `Confused`, `Thinking` | Named face presets distinguished by brow/eye/mouth arrangement | Drawing conventions, not universal or reliable emotion classification; individual and cultural context matters |
| Blinking, small breathing and gesture oscillation | Secondary animation cues | Author-selected timing, not measured physiology; deterministic, repeatable and disableable |

## Every role label and costume

| Label | Visible cue and broad basis | Simplification / non-claim |
|---|---|---|
| `Scientist` | White coat, pocket and plain badge; common lab illustration cue | A scientist need not wear a lab coat. Coat is not a credential, safety procedure or laboratory PPE specification |
| `Doctor` | Coat, badge and stethoscope-shaped loop/chestpiece | Doctors have varied clothes/equipment; this is not a diagnostic procedure or full instrument diagram |
| `Soldier` | Plain helmet, long sleeves, uniform-like colours | Generic fictional military role; no nation, branch, rank, unit, historical force or combat equipment claimed |
| `Spy` | Trench-style belted coat and brimmed hat | Explicit **fiction convention**; no claim about the appearance of real intelligence workers |
| `Teacher` | Book and explanatory gesture | Occupation is a scenario assignment; a book or gesture alone cannot identify a teacher |
| `Construction` | Hard hat silhouette and contrasting vest | Construction-worker shorthand; not certified protective equipment or an instruction for safe site work |
| `Astronaut` | Helmet ring/visor cue, backpack, chest panel, pale clothing | **Simplified costume only:** not an EVA system, airtight enclosure, life-support schematic or engineering reference. Detail and pressure seals are omitted |
| `Pilot` | Cap, dark jacket and a small abstract wing-like badge | Generic fictional costume; no airline, service, licence or rank identified |
| `Programmer` | Seated laptop use; decorative lines on screen | Laptop use alone does not identify occupation. Lines are decorative, not actual executable code or a specific application |

All role/character combinations are available. Clothing does not associate any skin tone, body type, age or hair with an occupation. Some combinations are playful fictional casting, not assertions that children hold those professional credentials.

## Crowd arithmetic and every numeric claim

These examples are deliberately synthetic. No country, date, survey, prevalence or real population is represented. All figures have equal weight. Coral is selection, teal is the remainder; no demographic attribute is encoded.

| Frame / label | Exact statement | Check |
|---|---|---|
| 8: `1 figure = 1 million` + `people` | 1 icon represents 1,000,000 people in this invented example | Author-defined unit, not an observed fact |
| 8: `12 of 40 highlighted` | 40 whole figures, first 12 selected in row-major order | Counted by the same normalized data used to draw |
| 8: `12 of 40 million` | 12,000,000 represented selected, 40,000,000 total | 12 × 1,000,000 and 40 × 1,000,000 |
| 9: `1 figure = 25` + `people` | 1 icon represents 25 people | Author-defined unit |
| 9: `12 of 40 highlighted` | Selected indices `[1,4,7,10,13,16,19,22,25,28,31,34]` | 12 distinct valid indices among 0–39 |
| 9: `300 of 1,000 people` | 300 selected and 1,000 total | 12 × 25 = 300; 40 × 25 = 1,000 |
| Both: `= 30% in this example` | Exactly 30 percent selected | 12 / 40 × 100 = 30; also 300 / 1,000 = 0.3 |
| `Illustrative data only`; `Equal values per figure; no demographic encoding.` | Describes the authored data model | True for these frames; not a licence to attach unverified real-world labels later |
| Default reusable labels: `1 figure = {unit} {unitLabel}`, `{selected} of {count} figures highlighted`, `{selectedTotal} of {total} {unitLabel}` | Computed from normalized integer data | Whole icons only. Count capped at 200; units capped at 1e12; no fractions. Caller must check normalization before claiming real values |

Animated entry is a build, not a claim of population growth. Only the fully built grid should be read as the completed statistic. Empty data displays zero selected/total without calculating an undefined percentage.

## Every historical label and shape claim

| Label | Intended scope / broad textbook basis | Simplification |
|---|---|---|
| `Ancient Mediterranean` | Tunic and draped cloth as broad Mediterranean costume cues | **Simplified:** combines a belted long tunic and draped strip; no exact Greek/Roman garment, date, class, sex, site or nation. Not representative of every ancient culture |
| `Medieval Europe` | Long belted tunic as a broad European cue | **Simplified:** no specified century, region, occupation, social class or textile construction. Not representative of the entire medieval world |
| `1800s European-inspired` | Coat, neckwear, tall brimmed hat | **Simplified:** European-inspired civilian silhouette; century-wide variation compressed; not a universal 19th-century outfit |
| `1940s civilian-inspired` | Collared clothes, tie and cap | **Simplified:** broadly Western civilian-inspired drawing, no country or exact year. It is not a WWII military uniform |

The historical material is the least source-verified part of the pack. The named costume survey is a basis for a future reference check, not evidence that these exact drawings were vetted. Modern flat shoes, stylized colours, simplified seams and generic bodies are retained. Use this pack to indicate broad settings; commission/reference-check a precise costume before teaching a specific historical claim.

## Narrator and interactions

| Label / visible event | Meaning / basis | Simplification |
|---|---|---|
| `Guide`, `Full-body guide` | Fictional second narrator with both legs and hands | Same symbolic anatomy as cast; original narrator unchanged |
| `Envelope sample`; `Frame 0: openness 0.0`; `Frame 2: openness 0.8` | Samples 0 and 2 of `[0,.2,.8,.4,0]`, evaluated at 24 Hz | Exact control values, not measured speech. No audio was created or inspected |
| Closed/open mouth | Mouth height follows opening control | **Simplified:** one scalar, no phoneme shapes or guaranteed speech synchronization; a surprised expression is allowed its own open mouth |
| `Handing over`; `Both hands touch one parcel` | In frame 14, `u=.5` puts two hand origins on opposite edges of the one drawn parcel | Geometry asserted at full build across the handover interval. Palm-origin contact is not a solved grasp or proof of visually convincing occlusion |
| `Disagreement`; `Illustrative turn-taking` | Two fictional people use different expressions and gestures | Staging convention; no claim that disagreement implies anger or has these exact gestures; no violence shown |
| `Working together`; `A shared laptop and desk` | Both people are placed at one shared work surface | **Simplified:** no functioning application, task productivity or precise typing mechanics claimed |
| `Teaching`; `A symbolic connection diagram` | One person points to a board while another listens | The three nodes and two lines are an invented diagram, not a factual network or universal teaching model |

All review-page titles (`Cast`, `Poses`, `Expressions`, `Roles`, `Crowd`, `Period dress`, `Second narrator`, `Interactions`, and their page suffixes) are catalogue navigation. Subtitles identify original characters, view consistency, symbolic gestures, costume cues, invented data and simplified staging; they make no additional numerical, medical or historical claims. They are directly checkable descriptions of this pack. The asset file headers and `ASSETS-PEOPLE.md` explain the remaining implementation limits.

## Acceptance boundary

Passing syntax/command/geometry checks establishes a bounded technical contract. It does not establish textbook-accurate anatomy, historically exact garments, a believable walk, true speech lip-sync, watched browser playback, rendered text placement or artistic acceptance. Those gates remain explicitly pending. Failures and subsequent reruns are kept as separate dated receipts in `assets/people/checks/`.
