# Muscle assets: claims, basis and simplifications

26 November 2026. Applies to the eight files in `explain/pieces/muscle/`, their
shared helpers and `scenes/_assets-muscle.js` frames 0–15. Modelled after the local
`FACTS.md`: visible labels, diagram claims, numbers, motion and omitted detail are
recorded separately from implementation checks.

**Source verification status:** this was an offline, folder-only task. `brief.md`,
`EXPLAIN.md`, `FACTS.md`, the kit, renderer, all six original pieces and the original
review scene were read. No textbook, paper or external page was retrieved. The
references below identify standard textbook topics and research bases from existing
knowledge; exact editions/pages and study details are **UNVERIFIED in this task**.
No verbatim source quotation, claim of a freshly checked citation, or measured-data
provenance is implied. Scientific review is pending, as is rendered visual review.

## Basis key

| Key | Reference / topic basis |
|---|---|
| B1 | Hall & Hall, *Guyton and Hall Textbook of Medical Physiology*: contraction of skeletal muscle; neuromuscular transmission and excitation–contraction coupling. |
| B2 | Tortora & Derrickson, *Principles of Anatomy and Physiology*: muscular tissue; connective-tissue organisation, fibres, myofibrils, sarcomeres and regeneration. |
| B3 | Kenney, Wilmore & Costill, *Physiology of Sport and Exercise*: skeletal muscle control, fibre types, bioenergetics, resistance training and soreness. |
| B4 | McArdle, Katch & Katch, *Exercise Physiology: Nutrition, Energy, and Human Performance*: energy transfer, exercise intensity/duration, neuromuscular function and training adaptation. |
| B5 | Kandel et al., *Principles of Neural Science*: motor units, size principle, acetylcholine transmission and motor control. |
| B6 | Schoenfeld, *Science and Development of Muscle Hypertrophy*: mechanical loading, protein turnover, satellite cells and nutritional support of hypertrophy. |
| P1 | Henneman (1957), “Relation between size of neurons and their susceptibility to discharge,” *Science*. Primary basis of size-ordered recruitment. |
| P2 | Gastin (2001), “Energy system interaction and relative contribution during maximal exercise,” *Sports Medicine*. Overlap and task-dependent contributions; does not supply the pack's curve samples. |
| P3 | Moore et al. (2009), “Ingested protein dose response of muscle and albumin protein synthesis after resistance exercise in young men,” *American Journal of Clinical Nutrition*. Context for a meal/protein dose range, not a universal threshold. |
| P4 | Macnaughton et al. (2016), “The response of muscle protein synthesis following whole-body resistance exercise is greater following 40 g than 20 g of ingested whey protein,” *Physiological Reports*. Illustrates exercise-context dependence of 20 versus 40 g findings. |
| P5 | Morton et al. (2018), systematic review/meta-analysis of protein supplementation and resistance-training gains, *British Journal of Sports Medicine*. Context for the importance of total protein intake with training. |
| P6 | Cheung, Hume & Maxwell (2003), “Delayed onset muscle soreness: treatment strategies and performance factors,” *Sports Medicine*. Usual delayed onset, peak window and course. |
| P7 | McHugh (2003), review of the repeated-bout effect and protection against muscle damage after eccentric exercise, *Sports Medicine*. Adaptation to a later similar bout is multifactorial and variable. |

Textbook topics provide the basis in each table. The research references add context,
especially where the brief supplies approximate numbers. The graphics are not copied
from those sources and the example arrays are not extracted from any study.

## Conventions applying to every asset

| Visible design / control | Claim and limit |
|---|---|
| Navy ground, teal/blue structures, amber signals, coral emphasis | These are the existing `FLAT.C` conventions, not natural tissue colours, fibre stains or literal emitted light. |
| Rounded cutaways and symbolic cross-sections | **Simplified; not to scale.** Individual cells, nuclei, membranes, filaments and molecules are exaggerated for readability. No scale bars or numerical anatomical dimensions are claimed. |
| Stagger, overshoot, label rise and breathing rings | Editorial build/highlight cues. They do not represent biological growth, swelling or oscillating structure. |
| Ambient motes | Background decoration, not molecules or anatomical evidence. |
| A cursor moving over a chart | Selects an illustrative x value. The speed of the cursor is not a physiological time calibration. Only the printed axis units name the data domain. |
| Coloured solid and dashed lines | Categories and line differentiation. A dashed line is not a confidence interval or an uncertain forecast. |
| Smooth visual entry but straight-segment chart interpolation | No fitted quantitative model. The default arrays are authored teaching examples in arbitrary relative units. They are not population averages, trial results or percentages. |
| Numbers of icons, dots, fibres, sarcomeres and nuclei | **Symbolic counts**, not anatomical densities, stoichiometry or measured recruitment ratios. |
| Larger grouped structures and two-dimensional arrows | Containment, connectivity or causal ordering as specified below, not physical separation of all the parts in the body. |
| `p`, `t`, `phase`, `drive`, `fusion`, `shorten`, `highlight` | Animation controls. Their internal constants have no biological units unless a displayed chart axis explicitly supplies units. |
| 1280×720, 24 fps, frames 0–15, duration 16/24 | Review container metadata; these are not biological claims or a proposed narrated-film duration. |

Every default labelled view includes a visible “simplified,” “schematic” or equivalent
note. Hiding labels for reuse also hides those notes; the consuming scene must
carry the relevant caveats. The pack does not make personal training, recovery,
diagnostic or dietary recommendations.

## 1. From muscle to sarcomere — frames 0–1

| On-screen label / shape / motion | Claim | Textbook basis and simplification |
|---|---|---|
| “From muscle to sarcomere”; “A hierarchy of nested structures”; “Muscle → fascicle → fibre → myofibril → sarcomere” | These are nested levels of skeletal muscle organisation. | B1, B2. Correct containment order. **Simplified:** only representative members are extracted, without true relative scale. |
| “Muscle”; fusiform belly with pale ends and internal longitudinal bundles | A skeletal muscle can contain fascicles and attach through tendinous tissue. | B2. The fusiform muscle is a generic example, not the architecture of every muscle. Pale ends are schematic tendinous attachments; no specific muscle or attachment is identified. |
| “Fascicle”; elongated bundle with smaller cylinders and a populated cut end | A fascicle is a bundle of muscle fibres. | B2. Perimysium, vessels, nerves and endomysium are not individually drawn. Internal cylinders are schematic members, not a count. |
| “Fibre”; “Fibre = one muscle cell; fascicle = a bundle of fibres” | An adult skeletal muscle fibre is one elongated multinucleated cell. | B1, B2. Peripheral oval nuclei and internal longitudinal myofibrils are shown. A fibre is not a bundle of separate muscle cells. |
| “Myofibril”; a longitudinal chain of three repeated units | Myofibrils contain serial sarcomeres. | B1, B2. Three units are a diagram choice; no claim that a myofibril contains only three. Three-dimensional packing and detailed banding are omitted. |
| “Sarcomere”; the interval between two Z-discs | The Z-disc-to-Z-disc segment is a sarcomere. | B1, B2. M-line, titin, nebulin, full A/I band labels and lattice geometry are not drawn. |
| “Z-disc” with leader to the boundary line | Thin filaments are associated with the Z-discs at the sarcomere boundaries. | B1. Discs are simplified to vertical bars. |
| “Actin (thin)”; beaded teal lines from either end | Thin filaments contain actin and regulatory proteins. | B1. The label names the main filament protein; troponin and tropomyosin are not shown in this panel. Beads are not atomic structure or a counted actin repeat. |
| “Myosin (thick)”; central blue shaft and projecting heads | Thick filaments contain myosin with crossbridge heads. | B1. Head number, angular motion and arrangement are illustrative; no complete ATPase cycle. |
| “Z-discs move closer; actin and myosin keep their lengths” | Sarcomere shortening involves filament sliding and increased overlap, not shrinking actin or myosin filaments. | B1. Both thin and thick lengths are held fixed in the geometry. The drawing shows a shortening contraction; force can also be produced without shortening. |
| Heads move slightly when shortening is nonzero | Actin–myosin interactions involve moving crossbridges. | B1. **Simplified:** a visual cue, not a phase-accurate power stroke, synchronised motor population, or molecular timescale. |
| Four lens transitions; “Schematic zoom; each level is enlarged independently”; “Simplified cutaways and zoom steps; sizes are not to scale” | The camera advances through adjacent containment levels. | B2. No continuous real metric scale is claimed. Focus is a representative central bundle, fibre, myofibril, then central sarcomere. |

The maximum depicted Z-disc shortening is 25% of this drawing's resting length.
Thin filaments are each 36% of the original diagram width; the thick filament is
48%. These are **layout constants**, not published length ratios or bounds on human
contraction. They preserve the intended sliding relationship without implying a
force–length curve.

## 2. Fibre types — frames 2–3

| On-screen label / shape / motion | Claim | Textbook basis and simplification |
|---|---|---|
| “Muscle fibre types”; “Type I”, “Type IIa”, “Type IIx” | These are commonly distinguished adult human limb skeletal-muscle fibre categories. | B3, B4. Contractile myosin phenotype and metabolic traits are related but not identical; hybrid phenotypes exist. |
| “Slow shortening”, “Fast shortening”, “Fastest shortening” | Among these categories, Type I is slower, IIa faster, and IIx typically fastest in intrinsic shortening properties. | B1, B3. No velocity, twitch duration or performance prediction is supplied. “Fastest” is relative to these three categories, not all muscles/species. |
| “Fatigue resistance”: “High resistance”, “Intermediate”, “Low resistance” | Type I generally resists fatigue well; IIa is intermediate; IIx is more fatigable. | B3, B4. “Resistance” means fatigue resistance, not external resistance/load. Task, training, temperature and recruitment affect observed fatigue. |
| “Typical energy-making capacity; all types use several pathways” | Fibre categories have relative metabolic tendencies, not exclusive energy systems. | B3, B4. An oxidative fibre also uses glycolysis and phosphocreatine; a glycolytic fibre also has mitochondria and oxidative metabolism. |
| “More oxidative”, “Mixed capacity”, “More glycolytic” | Typical Type I, IIa, IIx tendencies respectively. | B3. IIa has substantial oxidative as well as glycolytic capacity. These labels do not assign fixed fractions. |
| “Mitochondria*”; 7, 4, 2 stylised oval icons with internal folds | Relative mitochondrial abundance is one contributor to differing oxidative capacities. | B3, B4. **Schematic, not density measurements**; counts and internal folds are visual shorthand. Training and hybrid fibres blur categorical boundaries. |
| “Hybrid fibres exist; training can change metabolic properties” | Classification is not three immutable boxes. | B3, B6. The asset does not claim arbitrary complete conversion between all fibre types. |
| “Human limb fast fibres: IIa and IIx (not a Type IIb category)” | Human adult limb fibres conventionally described as fast IIx should not be labelled as a rodent-style IIb category. | B3. Scope is typical adult human limb muscle; this is not a taxonomy of all species or specialised muscles. |
| Different rates of small shortening cycles when `shorten` is omitted | Qualitative cue for contraction-speed differences. | B1, B3. Frequencies are animation constants, not measured twitch kinetics, recruitment firing rates or a fatigue assay. |

All three fibre drawings are the same general size. Relative fibre size, capillary
density, myoglobin colour and a person's fibre distribution are not asserted.

## 3. Motor units and recruitment — frames 4–5

| On-screen label / shape / motion | Claim | Textbook basis and simplification |
|---|---|---|
| “Motor units and recruitment”; “One motor unit = one motor neuron + all the fibres it supplies” | A motor unit consists of a motor neuron and the muscle fibres it innervates. | B1, B5. For this skeletal-muscle example the neuron is an alpha motor neuron; gamma motor neurons/intrafusal fibres are outside scope. |
| “Motor neuron”; branching axon to “Its muscle fibres” | One neuron branches to multiple fibres belonging to that unit. | B1, B5. The wiring is schematic. Mature extrafusal fibres normally have one neuromuscular junction; counts here are not anatomical examples. |
| “Small”, “Medium”, “Large”; successively larger cell bodies and more example fibres | Typical smaller units are lower-threshold and often supply fewer fibres; larger units can add more force. | B1, B3, B5. No exact soma-size, innervation-ratio or force mapping. Three groups are teaching categories, not only three units in a muscle. |
| “Rising drive usually recruits smaller motor neurons first”; “Increasing neural drive” | Under common increasing excitatory drive, size-related excitability generally leads to low-threshold recruitment before higher-threshold units. | B5; P1. Not an absolute rule for every task and input pattern. |
| “Active”, “Waiting”; low-drive frame versus higher-drive frame | Later recruitment adds units while the previously recruited ones remain active in this increasing-drive demonstration. | B1, B5. Derecruitment hysteresis, rotation, fatigue and changing task demands are omitted. |
| Amber impulses travel down every branch of an active unit | Neural impulses reach the fibres belonging to a recruited unit. | B1. Delays and flashes are greatly slowed; activation is not being exchanged between fibres. |
| “Simplified size principle; counts, spacing and drive are schematic” | The chart is a conceptual demonstration. | B3, B5. The example drive thresholds .12/.46/.78 and 3/5/7 fibre counts have no measured interpretation. The bar has no % effort or force scale. |

Real motor-unit fibre territories are intermingled; separated rows are for legibility.
Force regulation also uses motor-neuron firing rates (rate coding), which is not
modelled. The three rows are not labelled I/IIa/IIx and should not be read as an
exact correspondence to the previous asset.

## 4. Junction and excitation–contraction coupling — frames 6–7

| On-screen label / shape / motion | Claim | Textbook basis and simplification |
|---|---|---|
| “Nerve signal → muscle contraction”; “Neuromuscular junction and excitation–contraction coupling” | Motor-neuron signalling can initiate skeletal-muscle activation. | B1, B5. This couples transmission at the junction to the downstream muscle events; it is broader than the junction alone. |
| Terminal ending above a cleft; internal vesicles | The motor axon releases stored transmitter from synaptic vesicles. | B1, B5. Shapes, vesicle counts and dimensions are schematic. Schwann-cell covering is omitted. |
| “Ca2+” with an arrow into the nerve terminal | Presynaptic calcium entry triggers release. | B1, B5. A static explanatory cue; the arriving nerve AP and presynaptic voltage-gated channels are not separately resolved. This is not the SR calcium store. |
| “1 ACh”; “ACh = acetylcholine”; opening vesicle and amber dots crossing the cleft | ACh is released by exocytosis and diffuses towards postsynaptic receptors. | B1, B5. A selected vesicle opens towards the cleft; dots begin at that opening. Deliberately enlarged and slowed, with illustrative diffusion paths. |
| “ACh receptors”; paired membrane shapes receiving dots | Nicotinic ACh receptors participate in end-plate depolarisation. | B1, B5. Paired blocks are channel symbols, not subunit counts. Binding stoichiometry, Na+/K+ currents and the end-plate potential are not drawn separately. |
| “2 Muscle AP”; “AP = action potential”; sparks along the surface in both directions | End-plate depolarisation normally triggers a muscle action potential that propagates along the sarcolemma. | B1. ACh itself does not travel down the T-tubule to trigger contraction. The AP trace is schematic and does not encode voltage or conduction speed. |
| “T-tubule”; inward continuation of the surface membrane with a dark central lumen | T-tubules conduct excitation into the fibre; their lumen is continuous with extracellular space. | B1. One exaggerated invagination; the full repeating triad anatomy is omitted. |
| “3 SR calcium”; “Calcium store (SR)”; “SR = calcium store” | The sarcoplasmic reticulum stores calcium, released during excitation–contraction coupling. | B1. SR abbreviation is **sarcoplasmic reticulum**; the on-screen expansion describes its function. Skeletal-muscle voltage sensing and DHPR–RyR coupling are omitted, not replaced by an ACh-to-SR path. |
| Dots leave a blue internal store towards the filaments | The rise in cytosolic Ca2+ permits contractile activation. | B1. Store shape, dots and their coordinated movement are schematic; no diffusion coefficient, concentration or number of ions is claimed. |
| “4 Contraction”; “Ca2+ acts via troponin” | Ca2+ binding to troponin alters thin-filament regulation, permitting actin–myosin interaction. | B1. Tropomyosin displacement, binding-site availability and crossbridge kinetics are not explicitly drawn. Shortening is the chosen contraction example, not a claim that all contractions shorten. |
| “ATP is required” | Crossbridge cycling and calcium handling depend on ATP. | B1. No claim that calcium supplies energy or that the incoming action potential itself becomes mechanical energy. |
| “Simplified and slowed”; phase controls 0–4 | Ordered teaching stages: release/binding → muscle AP → SR Ca2+ → activation/shortening. | B1. Real timing overlaps at distributed sites and occurs much faster. Equal phase spans are not equal biological latencies. |

ACh clearance by acetylcholinesterase, recycling, cessation of stimulation, SERCA
reuptake and relaxation are omitted. Final-state molecule holds are editorial, not
long-lived binding. The asset does not model diseases, drugs or blocked transmission.

## 5. Energy systems — frames 8–9

| On-screen label / shape / number | Claim | Textbook basis and simplification |
|---|---|---|
| “Overlapping energy systems”; “Relative ATP supply rate • schematic, overlapping pathways” | ATP regeneration involves simultaneous contributions from phosphagen, glycolytic and oxidative processes. | B3, B4; P2. The plotted rates are arbitrary qualitative examples, not measured ATP flux or shares of a fixed total. |
| “Phosphocreatine”; “High early (~10 s)” | PCr supports very rapid ATP regeneration and is especially important early in intense effort. | B3, B4. ~10 s is a rough hard-effort guide, not exhaustion of every PCr molecule, an exclusive operating window or a guaranteed duration. Stored ATP is not plotted separately. |
| “Glycolytic”; “Up to ~2 min*” | Rapid glycolytic ATP provision can be prominent in intense efforts lasting tens of seconds to around a couple of minutes. | B3, B4; P2. The star explicitly points to rough timing, not a cutoff or sole source of energy. Glycolysis also operates before and after this interval. |
| “Oxidative”; “Builds; continues” | Oxidative ATP provision is present early, rises with effort onset and supports sustained exercise. | B3, B4. No claim that oxygen use is absent for the first two minutes. Work rate, oxygen kinetics, fitness and substrate availability alter this course. |
| Three nonzero overlapping curves rather than separate blocks | The systems do not switch on and off in sequence at hard time boundaries. | B3, B4; P2. The curves intentionally do not sum to 1 or 100%; they are separately illustrative rates under one unspecified hard-effort scenario. |
| “Time since effort began • nonlinear axis”; 0 s, 10 s, 30 s, 2 min, 5 min | Tick labels indicate elapsed time, using a deliberately compressed long-time domain. | Plot mapping is `log(1 + seconds)`, explicitly nonlinear. Horizontal distance is not a uniform number of seconds. This is a display decision, not physiology. |
| “*Rough guides for hard efforts, not switch-over times”; “Simplified curves; effort, fitness and task change the balance” | The numerical teaching anchors are qualified. | B3, B4; P2. They cannot be used as personalised workout-zone boundaries. |

The chart's breakpoints, crossover positions, cursor heights and y-axis scale
0–1.05 are **authored examples**. No measured dataset underlies them. The five-minute
endpoint is a chosen display window, not a limit on oxidative duration. PCr recovery,
oxygen deficit, lactate transport, anaerobic capacity and mixed-intensity tasks are
not simulated. “Glycolytic” does not mean that lactate causes later soreness.

## 6. Hypertrophy — frames 10–11

| On-screen label / shape / motion | Claim | Textbook basis and simplification |
|---|---|---|
| “Hypertrophy: growing existing fibres” | Skeletal-muscle hypertrophy involves enlargement of existing fibres. | B2, B6. No claim of new-fibre formation or a quantified contribution from hyperplasia. |
| “Mechanical tension”; opposing arrows on a fibre; “Mechanical tension stimulates remodelling over repeated bouts” | Loading/tension is an important stimulus in resistance-training adaptation. | B3, B6. Arrows show a loading concept, not strain, kilograms, tissue damage or a prescribed load. No mandatory microtear sequence is depicted. |
| “Protein synthesis”, “Protein breakdown”; “Relative rates — schematic day” | Both synthesis and breakdown contribute to muscle protein turnover. | B1, B6. Different colours and solid/dashed styles identify the processes; neither is measured here. |
| “Hours in an illustrative day”; 0, 6, 12, 18, 24 | A day provides a conceptual window for changing turnover. | B6. Pulses are placed around arbitrary meal-like events at 7, 12 and 18 h. These times, magnitudes and widths are layout examples, not circadian laws or a feeding plan. |
| Synthesis sometimes above, sometimes below breakdown | Net balance can vary with feeding, activity and other conditions. | B1, B6. No claim that the two rates are identical in every fasting or fed state. |
| “Net protein gain requires synthesis to exceed breakdown over time” | Integrated synthesis minus breakdown determines protein accretion. | B1, B6. The comparison is over time, not a single instant. An increase in protein synthesis also supports repair/remodelling. |
| “Simplified day; a brief synthesis peak does not prove muscle growth” | Acute MPS alone is not sufficient evidence of chronic hypertrophy. | B6. No chart area is converted to grams or fibre diameter. |
| “Satellite cell”; a small cell between the outer dashed layer and the fibre surface | Satellite cells are muscle stem/progenitor cells located between basal lamina and sarcolemma. | B2, B6. The cell is enlarged and its location separated for visibility. The figure is a staged lineage diagram. |
| “Basal lamina”; dashed outline outside the fibre | A basal lamina surrounds the fibre and helps define the satellite-cell niche. | B2. Dashed style is an outline cue, not real holes or discontinuities. Endomysium is not drawn as the same structure. |
| “Activation + division”; two progeny icons and a retained origin | Activated satellite cells can proliferate and provide myogenic progeny. | B2, B6. **Simplified lineage**: the retained origin is a reference stage, not a literal statement that one division produces three cells. Exact counts, timing and self-renewal fate are not modelled. |
| “Fusion”; one progeny approaches the membrane and its nucleus is added inside | Myogenic progeny can fuse with an existing fibre and contribute myonuclei. | B2, B6. Differentiation steps, cell membrane fusion mechanics and molecular signals are compressed. |
| “Fibre nuclei”; peripheral oval structures | Adult skeletal-muscle fibres contain multiple, usually peripheral myonuclei. | B2. Counts, spacing and nuclear-domain size are illustrative. |
| “Satellite cells can add nuclei to a muscle fibre”; “Contribution varies; early hypertrophy need not require added nuclei” | Satellite-cell involvement and myonuclear addition are context dependent. | B6. The panel does not claim each episode of protein synthesis or every early gain requires fusion, nor that satellite cells are irrelevant to sustained growth or repair. |

The daily turnover graph is not causally driving the satellite-cell panel. Separate
views show different aspects of adaptation, not a universal one-day timeline.

## 7. Protein and MPS — frames 12–13

| On-screen label / shape / number | Claim | Textbook basis and simplification |
|---|---|---|
| “Protein and muscle protein synthesis”; “A protein-rich meal can raise muscle protein synthesis (MPS)” | Dietary protein supplies amino acids and can stimulate muscle protein synthesis. | B6; P3, P4. Digestion, circulation, amino-acid sensing and exercise effects are not resolved in the diagram. |
| “Protein-rich meal”; plate with generic food blocks and drifting dots | Symbol of a meal and amino-acid availability. | B4, B6. Food type, exact mass, protein percentage and digestion rate are not encoded by the number/shape of the blocks or dots. |
| “~20–40 g: common study range” | Many acute post-exercise feeding studies have examined doses in this range. | B6; P3, P4. The contrasting exercise contexts in the cited research are a reason to qualify the range. It is not a universal adequate dose, saturation point, absorption limit or individual target. |
| “Response varies with person and meal”; “dose, age, body size and exercise affect response” | Protein type/quality, digestion, dose, age, body size and exercise context affect MPS response. | B6; P3, P4. The chart does not solve these dependencies. |
| “Relative MPS rate — schematic”; rise and fall after a meal | The response to feeding can be transient rather than permanently elevated. | B6. The specific peak at ~2 h and return towards the example baseline by ~5–6 h are invented illustration points, not a pooled biological time course or guarantee for mixed meals. |
| “Hours after a meal”; 0–6 | Display domain for the example. | B6. No optimal time to eat again or fixed six-hour response boundary is inferred. |
| “Total daily protein matters most”; “this is not an absorption limit” | Overall daily intake is central to supporting training adaptation; an acute meal result does not impose a gut absorption cap. | B6; P5. “Most” is shorthand relative to a narrow focus on one meal or precise timing, not a claim that training stimulus, energy intake, food quality or distribution do not matter. |
| “Meal 1”, “Meal 2”, “Meal 3”; arrows into “Total daily protein”; “Across all foods and meals” | Meal contributions add to daily protein intake. | B4, B6. This is bookkeeping/conceptual grouping, not a transport pathway or synthesis-rate equation. |
| “Simplified three-meal example; it is not a required eating schedule”; “Daily intake is central; meal distribution and food quality also matter” | The layout does not prescribe meal number, equal doses, timing or daily grams. | B6. No exact daily target is supplied. |

A higher acute MPS curve is not automatically a larger long-term muscle gain; the
protein-turnover caveat from the hypertrophy asset applies. This pack gives no
personal dietary recommendation or claim about an individual's medical needs.

## 8. DOMS and repeated-bout adaptation — frames 14–15

| On-screen label / shape / number | Claim | Textbook basis and simplification |
|---|---|---|
| “Delayed-onset muscle soreness (DOMS)” | DOMS is soreness that develops after a delay following exercise. | B3, B4; P6. Distinct from an immediate injury or the acute burning sensation of hard exercise. The graphic is not a diagnostic tool. |
| “Relative soreness after unfamiliar exercise; often eccentric” | Unaccustomed exercise, especially eccentric loading, often provokes DOMS. | B3, B4; P6. Eccentric means active muscle lengthening; no eccentric mechanics are depicted here. Not every eccentric bout causes substantial soreness. |
| “Often starts ~12–24 hours” | This is a common onset window. | B3; P6. Onset is variable; the curve's small early values do not establish a precise threshold. |
| “Often peaks ~24–72 hours”; shaded interval | The usual peak is delayed and can occur over a broad window. | B3; P6. Shading marks a teaching window, not a confidence interval or a rule for every person. The example's maximum at 48 h is not a universal peak time. |
| “Usually eases / Over several days” | DOMS generally subsides over subsequent days. | B3; P6. No promised recovery date; duration depends on the bout and individual. |
| “Hours after unfamiliar exercise”; 0, 24 h, 48 h, 72 h, 120 h, 168 h | Seven-day plot window. | The endpoint is a layout choice. The curve reaching zero at 168 h is not a deadline or medical reassurance for persistent symptoms. |
| “Timing varies; DOMS is not caused by lingering lactate” | Lactate accumulation is not the cause of next-day DOMS. | B3, B4; P6. Mechanisms involve exercise-induced changes and inflammatory/nociceptive processes; soreness is not a simple readout of lactate or tissue damage. |
| “Soreness and the repeated-bout effect”; “a later, similar bout often causes less” | Prior exposure can reduce soreness and other adverse responses to a subsequent similar bout. | B3, B6; P7. Protection depends on the task and exposure; it is not universal immunity. |
| “First unfamiliar bout / Larger response”; “Later similar bout / Smaller response” | Illustrative comparison showing an attenuated later response. | B3; P7. Magnitude, height ratio and durations are authored; no fixed percentage reduction is claimed. |
| “Hours after each bout (onsets aligned)” | Both curves begin at their own bout's onset. | Diagram convention. The graph is not saying the two bouts occurred simultaneously or exactly one week apart. The interval between bouts is intentionally unspecified. |
| “Simplified comparison, not a fixed reduction or recovery schedule”; “Adaptation has several causes” | The repeated-bout effect has multiple contributing mechanisms and is variable. | B3, B6; P7. No single neural, structural or cellular mechanism is asserted as sufficient. |
| “Soreness does not measure muscle growth” | Soreness magnitude is not a hypertrophy score or proof of a good workout. | B6. It should not be treated as a quantitative measurement of damage either. |

## Reusable helper symbols and custom data

The token library labels `ATP` (adenosine triphosphate), `ADP` (adenosine diphosphate),
`PCr` (phosphocreatine), `ACh` (acetylcholine), `Ca2+` (calcium ion) and `AA` (generic
amino acid). Basis: B1, B4, B5. They are plain symbolic discs, **not ball-and-stick
structures**, chemical formulae, relative masses or collision models. Unsupported
token names fall back to `AA`; callers must not use that fallback as a new identity.
The standalone tokens are available for reuse but are not additional biological
scenes in the 16-frame showcase.

`muscleKit.chart` makes no scientific claim about caller-supplied data. Callers
must supply units, provenance and appropriate caveats. Built-in anatomical/curve
labels describe the default examples only; replacement data must not silently
inherit the illustrative callouts. Rendering, validation or source hashes cannot
establish biological accuracy of a replacement dataset.

## Review boundaries

- Offline checks establish executable commands and selected invariants, not a
  reviewed anatomical image, accurate font placement, smooth watched motion or
  biological validation.
- The unverified citations, numerical teaching windows and interpretive curves
  should be checked during science review before educational publication.
- Check actual stills for leader endpoints, membrane/store separation and readable
  simplification notes. Inspect movement for correct nesting, fixed filament lengths,
  recruitment ordering and release-to-contraction ordering.
- No final acceptance is recorded. No narrated film, voice, soundtrack or exported
  clip was created.


## Why do we get goosebumps?

### Bibliography for this page

All sources below were opened on 21 December 2026.

- [G-HF] StatPearls, Anatomy, Hair Follicle, updated 22 June 2024; read 21 December 2026: //www.ncbi.nlm.nih.gov/books/NBK470321/
- [G-SK] StatPearls, Anatomy, Skin (Integument), updated 17 October 2022; read 21 December 2026: //www.ncbi.nlm.nih.gov/books/NBK441980/
- [G-OS5] OpenStax Anatomy and Physiology 2e, 5.2 Accessory Structures of the Skin, 20 April 2022; read 21 December 2026: //openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin
- [G-OS15] OpenStax Anatomy and Physiology 2e, 15.1 Divisions of the Autonomic Nervous System, 20 April 2022; read 21 December 2026: //openstax.org/books/anatomy-and-physiology-2e/pages/15-1-divisions-of-the-autonomic-nervous-system
- [G-CE] Shwartz and colleagues, Cell, July 2020, full author manuscript; read 21 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC7540726/
- [G-NIH] NIH Research Matters, What goosebumps are for, 28 July 2020; read 21 December 2026: //www.nih.gov/news-events/nih-research-matters/what-goosebumps-are
- [G-HH] Harvard Health Publishing, 2 October 2020; read 21 December 2026: //www.harvardhealth.org/blog/wondering-about-goosebumps-of-course-you-are-2020080320688
- [G-BK] Benedek and Kaernbach, Biological Psychology, 2011; read 21 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC3061318/

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| G001 | Most hair follicles have a tiny smooth muscle, the arrector pili; those of eyelashes, eyebrows and some other hairs do not. | G-HF, G-OS5 and G-CE. One smooth, unstriped band per depicted follicle; this is not skeletal muscle. |
| G002 | The muscle joins the follicle's bulge partway down to an angled upper attachment just below the skin surface. | G-HF, supported by G-CE. The long follicle tube continues below the attachment; no attachment to the exposed hair or bottom bulb. |
| G003 | Cold, fear or strong emotion can raise activity in sympathetic nerves, the fight-or-flight system. | G-CE, G-SK, G-OS5 and G-HH. The drawing selects cold only; triggers are not a measurement of emotional intensity. |
| G004 | These nerves release the chemical messenger norepinephrine. | G-OS15's general sympathetic-nerve rule, with skin measurements in G-CE and the messenger description in G-NIH. No receptor-specific claim; no circulating hormone route. |
| G005 | The muscle contracts, pulling the hair upright and raising the skin around its base into a bump. | G-HF, G-CE, G-OS5 and G-HH. Contraction, follicle rotation and skin lift are one coupled mechanical pull. |
| G006 | This response is called piloerection. | G-CE and G-HF. The term is in the prose only. |
| G007 | Raised hair traps an insulating layer of air in animals with thick fur. | G-CE and G-OS5. The bottom note names furry animals; no warmth benefit is assigned to the bare forearm. |
| G008 | Raised fur can make an animal look bigger. | G-HH, with the frightened-cat example in G-OS5. Text context only; no animal appears in the drawing. |
| G009 | Goosebumps give people little or no warmth. | G-NIH and G-CE, 2020. Neither supplies a measured human heat-saving number. |
| G010 | Strong music or film moments can trigger goosebumps in some people; a 2011 study filmed visible goosebumps in 40% of 50 participants hearing music and film audio. | G-BK, 2011, one study in Austria and Germany. Filmed skin response, not self-reported chills; not a population prevalence or a measure of how strongly people feel. |
| G011 | A 2020 study found that the same nerve and muscle also steer hair-growth stem cells in mice. | G-CE, with G-NIH reporting the same study. The animal qualification is essential; no cold or hair-growth test in people. |
| G012 | Mice kept at 5 degrees Celsius produced new hair in under two weeks. | G-CE, 2020; nine mice per condition, with thermoneutral controls at 30 degrees Celsius. Study context only, never the short response shown on screen. |
| G013 | The immediate response changes hair angle, not hair length. | G005 contrasted with the separate longer mouse experiment in G011-G012. The drawing retains each hair's exact length. |
| G014 | Schematic, not to scale: one hair and muscle stand for many; bumps are only at hair bases. | G-HF and G-SK locate the muscles where hair follicles occur. Counts, distances, dot sizes and left-to-right timing are teaching choices, not measurements. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| A deep, gently curved bare forearm and eight low hairs start calm; cold air waits at the left. | The arm never trembles. Eight is an illustration count; each fixed-length hair has its own flat bump spot. |
| A single direct camera trip fills the drawing with air above a skin surface, a thin outer layer, deeper skin, one descending follicle, one smooth band and a nerve. | Camera travel is 0.6 seconds each way. The muscle is unstriped and attaches below the surface, partway down the follicle. |
| One labelled signal follows the nerve, then three spaced messenger dots leave its ending. | Amber marks the active signal and messenger release; no blood vessel or gland is drawn. The nearby name has a short leader; the dots remain separate. Dot count and travel distance are schematic, with no claim about receptors. |
| The attached muscle shortens and thickens, the follicle and fixed-length hair turn upright, and skin rises at its base in the same beat. | One mechanical assembly explains the pull; a broad coral mound makes the local lift readable. Amber marks contraction; coral marks only raised skin. No hair grows. |
| The camera returns to the same hair in the row, then one wave lifts the other hairs and their own bumps. | The shown hair is already raised on return. Neighbouring starts are staggered; the travelling wave does not mean follicles transmit signals to one another. |
| Sixteen seconds with a calm final hold at 13-16 seconds. | Time is compressed for teaching. Shared title, stage and bottom note obey labels:false; depicted names remain visible. The finished picture is the arm with upright hairs and bumps at their bases. |


## Why do fingers wrinkle in water?

### Bibliography for this page

Source dates and reading scope below come from the fact sheet checked 24 December 2026.

- [W-WS04] Wilder-Smith, Clinical Autonomic Research, 2004, abstract only; read 24 December 2026: //doi.org/10.1007/s10286-004-0172-4
- [W-WC03] Wilder-Smith and Chow, Microvascular Research, 2003, abstract only; read 24 December 2026: //doi.org/10.1016/S0026-2862(03)00020-7
- [W-H07] Hsieh and colleagues, J Surg Res, 2007, abstract only; read 24 December 2026: //doi.org/10.1016/j.jss.2006.07.042
- [W-U19] Ultrasound study of fingertips and toe tips, Scientific Reports, 2019, full text; read 24 December 2026: //www.ncbi.nlm.nih.gov/pmc/articles/PMC6367415/
- [W-D21] Davis, PLoS ONE, 2021, full text; read 24 December 2026.
- [W-H14] Haseleu and colleagues, PLoS ONE, 2014, full text; read 24 December 2026.

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| W001 | Automatic sympathetic nerves signal the fingertip blood vessels to tighten; this is the same nerve system behind goosebumps. | W-WS04; the fact sheet's mechanism. The drawing uses one nerve and one vessel to stand for many. |
| W002 | Water probably seeps through sweat pores and disturbs the salt balance near nerve endings. | W-WS04, abstract only. Proposed trigger, not proven; probably through a sweat pore stays beside the pore with labels on or off. |
| W003 | Vessel tightening reduces blood flow; the soft pulp loses fluid, then the skin folds. | W-WC03 and W-U19; the fact sheet's causal synthesis. Nerve, vessel, fluid, skin appear in that order. |
| W004 | A small 2019 ultrasound study found that fluid-filled spaces in fingertips and toe tips shrank by about half after soaking. | W-U19. No clear change in total area; the authors do not establish where the fluid goes. Spaces shrink in place and never empty into the vessel. |
| W005 | Folds form on the hairless pad side. | W-WS04 and W-H14 as summarized in the fact sheet. The nail, bone and upper contour stay fixed. |
| W006 | In a 2007 study, 14 fingers that had been cut off and reattached, with poor nerve supply, stayed smooth after 30 minutes in warm water. | W-H07, abstract only. The fact sheet states this finding; it is a clue to nerve involvement. |
| W007 | In a 2003 study of 25 volunteers, a cream that narrows blood vessels caused nearly the same wrinkling as water did. | W-WC03, abstract only. Nearly the same is retained; the finding is not an exact equality. |
| W008 | It is not just skin soaking up water, although the outer skin does absorb some. | The fact sheet's myth distinction. W-WS04 supports the nerve mechanism; no additional finding is assigned to that abstract. No swelling skin is drawn. |
| W009 | Wrinkles may help grip wet things, but studies disagree. | W-D21 found a grip-force benefit; W-H14 found no handling benefit. Grip is prose only; no settled function is asserted. |
| W010 | The drawing keeps the finger's outer size fixed while fluid spaces shrink and the pad dips between fixed ridges. | W-U19 found no clear total-area change. Equal outer boxes are a schematic constraint, not proof of identical biological outlines. Four inward valleys replace a smooth pad; ridges stay on its original contour. |
| W011 | One fingertip cut open from the side contains a bone, nail, vessel, nerve, fluid spaces and pad skin. | Schematic placement, counts, colors and sizes are teaching choices. All internal structures stay within the finger; the pale ovals denote fluid spaces, not cells or measured anatomy. |
| W012 | Water reaches a nerve ending, a signal reaches the vessel, the vessel narrows, fluid spaces shrink, then the skin folds. | W002-W005. A single retained drawing through the shared transformation; the final picture holds at 13-16 seconds. Sizes and timing are simplified. |
| W013 | Real wrinkling takes minutes; its trigger is less certain than the later mechanism. | The fact sheet's short answer and confidence limits, W-WS04 and W-U19. Sixteen seconds is teaching time, not a measured rate. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| A level fingertip fills the water field, with nail above and pad below. | A side cutaway. Bone, nail, upper outline and outer bounding dimensions remain fixed. The pad folds inward, without swelling. |
| A small drop crosses one short sweat pore beside a nerve branch; probably remains visible. | The proposed first link stays qualified even with annotations hidden. There is no inflow arrow and no bulk water filling the finger. |
| A signal follows the nerve before the muted rose vessel narrows. | Amber marks the active step. Signal distance and vessel thickness are schematic. No blood-flow count is shown. |
| Seven separate pale-blue spaces shrink about half in area, each around its own fixed center. | Counts and dimensions are schematic; the area relationship illustrates W004. No route for departing fluid is implied. |
| Four broad pad valleys form after fluid loss; their edges turn coral. | Coral singles out the result; selected edges also thicken. The adjacent pulp edge moves with the skin band. The back and nail remain smooth. |
| The whole calm picture exists at the first frame. | Only one causal assembly moves per beat. Depicted names and probably stay with annotations hidden; title, stage and note obey the shared annotation setting. |
