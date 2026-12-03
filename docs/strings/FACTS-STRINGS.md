# Facts: string theory and unification assets

This ledger records the scientific content of all eight pieces and every teaching label family. Read it with `ASSETS-STRINGS.md` for options and the two frame indexes for the shown states. Source code supplies the exact strings; IDs below identify the corresponding drawing scopes.

**Evidence limit:** prepared offline, following the explicit no-network brief. The references below are established bibliographic bases, not claims that these publications or current experimental databases were opened in this task. No recent experimental-status search was performed. The string-theory status statement follows the brief and established scientific context; have the scientific reviewer check it before publication. Computed values, particle inventories, geometry and source identities were checked locally. None of those checks is empirical confirmation of string theory or of a quantum-gravity proposal.

## Basis key

| Key | Reference / basis |
|---|---|
| SM | Particle Data Group, *Review of Particle Physics*, 2024, *Physical Review D* 110, 030001: Standard Model particle summaries, electroweak model and QCD reviews. Textbook cross-basis: M. D. Schwartz, *Quantum Field Theory and the Standard Model*, Cambridge, 2014. |
| EFT | J. F. Donoghue, “General relativity as an effective field theory: The leading quantum corrections,” *Physical Review D* 50, 3874 (1994). Perturbative quantum gravity is predictive at low energies, with an expansion in energy over the Planck scale; a high-energy completion is needed when that expansion ceases to be controlled. |
| SI | SI definitions of c and elementary charge; CODATA 2022 central values for G and the Planck units. The code explicitly uses c = 299,792,458 m/s, e = 1.602176634×10⁻¹⁹ C, G = 6.67430×10⁻¹¹ m³ kg⁻¹ s⁻², and rounded ℏ = 1.054571817×10⁻³⁴ J s. The gravitational constant has experimental uncertainty; these are not all exact constants. |
| ST | B. Zwiebach, *A First Course in String Theory*, 2nd ed., Cambridge, 2009; J. Polchinski, *String Theory*, vols. 1–2, Cambridge, 1998. Quantum string states, open/closed strings, critical superstring dimension and compactification. The shapes in this pack are teaching analogies, not solutions extracted from these books. |
| CY | P. Candelas, G. Horowitz, A. Strominger and E. Witten, “Vacuum configurations for superstrings,” *Nuclear Physics B* 258, 46–74 (1985). Calabi–Yau compactification as a route from ten to four spacetime dimensions. Calabi–Yau threefold means three complex / six real dimensions. |
| BR | J. Polchinski, “Dirichlet-Branes and Ramond-Ramond Charges,” *Physical Review Letters* 75, 4724–4727 (1995), and ST. D-branes admit open-string endpoints. A p-brane has p spatial worldvolume dimensions; including time its worldvolume has p+1 dimensions. |
| LAND | R. Bousso and J. Polchinski, “Quantization of four-form fluxes and dynamical neutralization of the cosmological constant,” *JHEP* 06, 006 (2000); M. R. Douglas, “The statistics of string/M theory vacua,” *JHEP* 05, 046 (2003). Motivations for many possible low-energy vacua; neither the selection of our vacuum nor a count of realized universes is established by these constructions. |
| TEST | Scientific inference applied to model families: specifying parameters and assumptions produces predictions that can be compared to data. ST and LAND explain why a broad framework and an individual compactification are different targets of inference. Statements about the difficulty of framework-wide tests here are a qualified synthesis, not a quotation, theorem of untestability or score of the research program. |
| LQG | C. Rovelli, *Quantum Gravity*, Cambridge, 2004; A. Ashtekar and J. Lewandowski, “Background independent quantum gravity: A status report,” *Classical and Quantum Gravity* 21, R53–R152 (2004). Spin networks, spin labels on links, intertwiners at nodes, and kinematical area/volume operators with discrete spectra. |
| CS | L. Bombelli, J. Lee, D. Meyer and R. D. Sorkin, “Space-Time as a Causal Set,” *Physical Review Letters* 59, 521–524 (1987). A locally finite partially ordered set representing causal relations, not just an arbitrary collection of dots. |
| AS | S. Weinberg, “Ultraviolet divergences in quantum theories of gravitation,” in *General Relativity: An Einstein Centenary Survey*, Cambridge, 1979; M. Reuter, “Nonperturbative Evolution Equation for Quantum Gravity,” *Physical Review D* 57, 971–985 (1998). A suitable interacting ultraviolet fixed point could supply a high-energy quantum-gravity completion. This is a research goal, not a proved property of nature. |

## Shared visual claims

| On screen | Meaning and limits | Basis |
|---|---|---|
| Navy grounds; teal/blue structures; amber accents; coral highlights | Existing library tokens; colors distinguish concepts. They are not the observed colors of particles, strings or spacetime. | `EXPLAIN.md`, `flat.js` conventions. |
| Build/fade, highlights, dots that pulse, labels moving into place | Editorial attention and entrance effects. They never stand for measured particle creation, decay, probability changes, or cosmic time evolution. | Authored diagram convention. |
| “String theory is unconfirmed by experiment.” | Required on every normal frame of modes, dimensions, branes and landscape, including `labels:false`. Survives build progress but not explicit exclusion by a composing caller; supplied review scenes retain it. | Brief; ST / experimental-status limitation above. |
| “Quantum-gravity proposals remain experimentally unconfirmed.” | Context for both alternatives states. Mathematical consistency or a discrete spectrum in a theory is not empirical detection of that geometry. | LQG, CS, AS; offline-status limitation above. |
| Outline, explosion and pull-out in the parts scene | Editing demonstrations, not physical breakup or motion. “Parts demonstration; tile positions carry no physical meaning.” explicitly labels the particle review. | Parts contract and scene convention. |

## 1. Four fundamental interactions

Showcase frames 0–1. Labels “Strong,” “Electromagnetic,” “Weak,” and “Gravity” name the conventional four interactions. The first three are in the Standard Model; gravity is not. Gravity couples to energy and momentum, including rest mass, rather than only to massive objects. [SM, EFT]

| On screen | Claim / definition | Basis and simplification |
|---|---|---|
| “Coupling measures at E ≈ 1 GeV; logarithmic scale” | A reference energy is stated. All plotted measures are dimensionless, but use different interaction-specific conventions. | The weak entry is a contact-interaction measure, not the electroweak gauge coupling. There is no single process-independent “relative strength of the four forces.” Do not reuse these numbers as universal force ratios. |
| Strong “order 1” | Qualitative order-one strong coupling at roughly a GeV. Code places its marker at 1. | SM/QCD. The coupling runs, definitions matter and this is near a strongly interacting regime; no precise αs(1 GeV) measurement is asserted. |
| Electromagnetic “≈ 7 × 10⁻³” | Approximate fine-structure coupling. Marker uses 1/137.036. | SM. This is the low-energy value used for an order-of-magnitude comparison around a GeV, not a precision running-coupling evaluation at exactly that energy. |
| Weak “≈ 1 × 10⁻⁵” | Effective contact-strength measure G_F E² with E = 1 GeV and ℏ=c=1; G_F = 1.1663787×10⁻⁵ GeV⁻². | SM. Amplitude conventions can include factors such as √2; cross sections involve further powers and process-dependent factors. This is deliberately not αW or a weak/strong force ratio. It is valid only far below the W mass. |
| Gravity “≈ 7 × 10⁻³⁹” | Dimensionless gravitational measure (E/E_P)² at 1 GeV, approximately 6.7088×10⁻³⁹. | SI/EFT. Uses the non-reduced Planck energy. Not the gravity/electric force ratio between arbitrary particles. |
| Axis “10⁻⁴⁰”, “10⁻²⁰”, “1” | Position is proportional to log10 of the measure, from −40 to 0. | Computed from the data, not a linear bar chart. Rail endpoints do not encode a total or cumulative strength. |
| “Strength depends on energy, particles and process.” / “Different coupling conventions; these are not force ratios.” | Essential limits to the numerical comparison. | SM; EFT. |
| “Gluons” / “Bind quarks” | Gluons mediate the strong interaction between color charges. | SM. Residual nuclear forces between hadrons are not the same as a literal one-gluon force between nucleons. |
| “Photon” / “Electric charge” | Electromagnetism is associated with electric charge; its quantum gauge boson is the photon. | SM. Omits detailed magnetic, relativistic and polarization effects. |
| “W⁺, W⁻, Z” / “Beta decay” | Weak gauge bosons; charged-current weak processes cause beta decay. | SM. The row's example does not claim every weak process involves beta decay or a Z-mediated beta decay. |
| “Graviton?” / “Not observed” | A hypothetical quantum gravity mediator, not a confirmed particle and not a Standard Model member. | EFT. Classical gravitational waves do not constitute observation of individual gravitons. |

## 2. Complete conventional Standard Model chart

Showcase frames 2–3. This is the standard 17-tile grouping after electroweak symmetry breaking, not a count of individual color/helicity/antiparticle states. The charge-mode header defines Q/e with e positive. Spin numbers use ℏ units. “Generations I, II, III” is the left-to-right order of each matter row. [SM]

| Tiles / all displayed names | Symbol | Electric charge Q/e | Spin | Grouping limit |
|---|---|---|---|---|
| up, charm, top | u, c, t | +2/3 each | 1/2 | Each flavor has three color states; colors not tiled. |
| down, strange, bottom | d, s, b | −1/3 each | 1/2 | Same color convention. |
| electron, muon, tau | e, μ, τ | −1 each | 1/2 | Negatively charged particles; antiparticles not separately tiled. |
| electron neutrino, muon neutrino, tau neutrino | νe, νμ, ντ in the charge view | 0 each | 1/2 | Flavor labels, not mass-eigenstate labels; no sterile neutrino tile asserted. Plain baseline suffixes denote flavor in the drawing. |
| gluon ×8 | g | 0 | 1 | Eight gluons grouped in one tile, not eight colors of quark. |
| photon | γ | 0 | 1 | Massless electromagnetic gauge boson. Mass is not displayed. |
| Z boson | Z | 0 | 1 | Neutral weak gauge boson. |
| W bosons | W⁺/W⁻ | +1 / −1 | 1 | Both charges grouped in one conventional W tile. |
| Higgs boson | H | 0 | 0 | “Scalar boson · spin 0.” One physical Higgs boson of the minimal model. |

“Quarks,” “Leptons,” “Gauge bosons · spin 1,” the Higgs property label, “Quarks and leptons: spin ½. Antiparticles reverse charge.” and “Quark colors and antiparticles are not separately tiled.” all follow this table. Neutral antiparticles have charge zero as well; the sentence does not assert that every neutral particle has a distinct antiparticle. W± are explicitly shown together despite the general omission of separate antiparticle tiles.

“Neutrino masses require extending the minimal model.” refers to the original minimal Standard Model with massless neutrinos. Oscillations establish nonzero neutrino mass differences; the observed flavor species remain the familiar chart entries. The chart does not specify a mass-generation extension, absolute masses, ordering, or Dirac/Majorana nature. No graviton, dark matter particle, supersymmetric partner or right-handed sterile neutrino is silently added. [SM]

Tile size, placement and palette do not encode mass, charge magnitude, interaction strength or abundance. `t` only affects emphasis. Names and properties are unchanging under `p`.

## 3. Quantum gravity and Planck scales

Showcase frame 4. “General relativity” / “Dynamical geometry (sketch)” and “Quantum field theory” / “Quantum fields (sketch)” contrast the roles of geometry. The grid is not a rubber membrane, and the sinusoid is not a measured fluctuation of spacetime. Ordinary QFT can be formulated on curved backgrounds; the diagram does not claim it requires flat spacetime. [EFT; SM]

“Near Planck energies, the low-energy expansion fails.” means the generic power-counting expansion loses its small parameter when E/E_P becomes order one. This is a dimensional estimate, not a sharp experimentally measured boundary; new scales or degrees of freedom could enter earlier. “A quantum description of spacetime is then needed.” names the outstanding high-energy problem. “Low-energy gravity works as an effective quantum theory.” is essential: gravity and quantum mechanics are not simply mutually inconsistent at every energy. Treating Einstein gravity as an ordinary perturbatively renormalizable fundamental theory fails; treating it as an effective theory yields controlled low-energy predictions. [EFT]

| Label | Calculation | Shown value |
|---|---|---|
| Planck length | ℓP = √(ℏG/c³) | ≈ 1.62 × 10⁻³⁵ m |
| Planck time | tP = √(ℏG/c⁵) = ℓP/c | ≈ 5.39 × 10⁻⁴⁴ s |
| Planck energy | EP = √(ℏc⁵/G); joules divided by e×10⁹ for GeV | ≈ 1.22 × 10¹⁹ GeV |

Basis: SI, with the exact constants and rounding recorded above. These are the conventional **non-reduced** Planck units; do not substitute the reduced Planck mass (which includes 8π) without changing the convention. `.constants()` recomputes the unrounded values. Cards are equal-size categories, not a common dimensional chart. “The Planck scale: a theoretical guide, not a measured cutoff” and “Planck length is not a proven smallest length” prevent interpreting a unit derived from constants as empirical proof of spacetime pixels.

## 4. Vibrating-string idea

Showcase frames 5–6. “The string idea: modes look like particles” and “Different states can give different particle properties” summarize the interpretation of quantum string states as particle states. They do not assert that classical vibration frequency alone determines all properties or that a particular wavy curve is an electron. [ST]

| Label / geometry | Meaning and deliberate simplification |
|---|---|
| “Open strings have two ends” | Open strings are topologically intervals. The free-end cosine curves are a classical standing-wave analogy, not the full relativistic quantum string solution or a D-brane boundary condition in every direction. End dots make ends visible. |
| “Closed strings form loops” | Curves have matching endpoints and periodic geometry. Radial deformation modes are chosen for readable closed silhouettes, not to satisfy the full string equations and constraints. |
| “Mode A/B/C,” “Schematic mode” | Three different illustrative patterns. No known particles, masses, spins, energies or allowed quantum levels are assigned to these letters. |
| “Vibration analogy; no physical size or speed is shown.” | The drawn thickness, amplitude, loop size and animation clock are editorial choices. No experimentally measured string size or frequency is available here. The fundamental string scale is model-dependent and is not simply fixed to the displayed Planck length. |

The mode curve is independently movable; its card, name and explanation travel with the parent. Wobble is explanatory animation, not an observation. The experimental-status notice is required in both states.

## 5. Dimensions and compactification

Showcase frames 7–8. “Superstrings: 9 spatial dimensions + 1 time dimension” is the standard critical ten-dimensional superstring setting. It is not the 26-dimensional bosonic-string statement or the eleven-dimensional M-theory setting. “Common models: 3 large + 6 compact spatial dimensions” describes a common compactification to four large spacetime dimensions, not every possible construction. [ST; CY]

“Large direction,” “Small circular direction,” and “Analogy: 1 large + 1 small” label a cylinder. The one circular direction is compact; the extended direction is represented by a finite drawing segment but intended as large compared with its circumference. The two-dimensional cylinder surface is an analogy for distinguishing large/compact directions, not a claim that our space has a visible tube cross-section. The `compact` option changes the drawn radius from 76 to 18 pixels while keeping the long dimension fixed; this is a diagram parameter, not a cosmological process or measured length.

“Calabi–Yau schematic” / “Symbol for a compact six-dimensional space” is an original five-loop flat icon. **It is not a Calabi–Yau mesh, a faithful projection, an actual topology or a count of dimensions from visible lobes.** A Calabi–Yau threefold has three complex/six real dimensions; the drawing only stands for that concept. “Enlarged symbols, not a literal six-dimensional view” marks this deliberately simpler asset. The icon's gentle motion carries no physical information. [CY; ST]

## 6. Branes

Showcase frames 9–10. “Branes: extended objects” and “A p-brane has p spatial dimensions; time is additional” use p as dimensionality, distinct from the draw option `p` (build progress). “0-brane / Point,” “1-brane / Curve,” and “2-brane / Sheet” illustrate spatial dimensionality, with visible thickness added only for readability. They are not a claim that arbitrary curved surfaces solve brane dynamics. [BR; ST]

“Open strings can have endpoints attached to D-branes” is specialized to D-branes, rather than every object called a brane. “Open string / Both ends on the brane” and the two endpoint dots show a single open string with both ends on the depicted D2-brane. Its endpoints lie on the drawn sheet throughout `t`; the bowed string may extend away from it. The static endpoints are an illustrative choice, not a claim that endpoints cannot move along a brane. [BR]

“Closed string / in the bulk” and “Bulk: surrounding / higher-dimensional space” illustrate a closed string away from the brane. The D2 sheet is a lower-dimensional spatial object shown in a readable projection. No actual number of bulk directions can be inferred from the drawing; bulk motion, spectra and interactions are not calculated. “D2-brane: two spatial dimensions” excludes time from the number 2. “Schematic; our universe is not known to be a brane” prevents treating a brane-world model as evidence. The status notice applies to every brane frame.

## 7. Landscape and testability

Showcase frames 11–12. “The landscape problem,” “Compactifications can give different low-energy physics,” and “Choices of compact geometry and fields” refer to the many possible effective theories that can arise from string compactification. “Vacuum A/B/C,” each with “Possible fields / and constants,” are three arbitrary examples; no numerical spectrum or ranking is attached. Here *vacuum* means a background/state about which a low-energy theory is defined, not ordinary empty space. [LAND; ST]

The tree arrows connect model choices to possible low-energy descriptions. They are logical relationships, not cosmological transitions, probabilities or universe creation. “Which vacuum, if any, describes our universe?” identifies the selection/predictivity problem without asserting a known answer. “Illustrative possibilities; not a count of universes” deliberately avoids turning an often-quoted huge number into a measured fact. No 10^500 estimate, probability measure or realized multiverse is claimed.

| Test-view label | Basis and limits |
|---|---|
| “Testability: what would the model predict?” / “Testing a model differs from testing the whole framework” | A framework can encompass many individual models. Falsifying one does not automatically falsify all others. [TEST; LAND] |
| “Specify / a model” / “Choose geometry / and parameters” | A useful prediction requires assumptions to be fixed sufficiently to make contact with observations. Not all constructions are equally understood or viable. |
| “Predict / observables” / “Particles or / cosmic signals” | Generic possible channels of phenomenological prediction, not a guaranteed unique signature or a claim one is accessible now. |
| “Compare / with data” / “Exclude models / or constrain them” | Empirical evaluation can bound parameters or reject a prediction. Compatible data alone do not uniquely confirm the whole framework. |
| “Many proposed signals are indirect and model-dependent.” | The displayed debate centers on predictive specificity, access to scales, and nonuniqueness. It does not assert a proof that no string model could ever be tested. |
| “Ruling out one model need not rule out the entire framework.” | Logical distinction, not immunity to evidence. It does not claim the framework must always survive every possible observation. |

The diagram is a qualified account of the scientific issue, not a poll or a claim that all researchers agree on the framework's promise. No latest experiment, limit or research consensus was looked up in this offline task.

## 8. Alternatives

Showcase frames 13–14. The list is explicitly nonexhaustive and compares starting points, not maturity, probability of correctness or equal empirical support. These approaches principally seek quantum gravity; they are not all programs to unify the Standard Model interactions in the same manner as string theory.

| Label / shape | Claim and simplification | Basis |
|---|---|---|
| “Loop quantum gravity: quantized geometry” / “Spin networks label quantum states of spatial geometry” | Spin-network states are used in canonical LQG. The pictured graph is an abstract symbol with arbitrary six nodes/seven edges, not a particular physical solution. | LQG |
| “Links: spin labels” / “Discrete area spectrum” | SU(2) spin labels on edges enter eigenvalues of kinematical area operators for intersected surfaces. The drawing omits the surface and numerical spin labels. A link is not literally a rod or a unit area tile. | LQG |
| “Nodes: intertwiner data” / “Discrete volume spectrum” | Intertwiners at nodes participate in the volume operator. Some nodes/states have zero volume. The graph is not asserted to have positive volume at each node; in particular its trivalent nodes should not be read as nonzero-volume atoms. Full physical observables/dynamics require further treatment. | LQG |
| “An abstract graph, not a literal grid of space.” / “Kinematic sketch; dynamics and classical limit omitted.” | Explicit limits. Dot motion only emphasizes selection; it is not spin-foam evolution or physical jitter. Discreteness here is a mathematical result in a framework, not an observed spatial lattice or universal minimum length. | LQG |
| “Loop quantum / gravity” / “Quantize geometry / using spin networks” | Concise description of canonical LQG's starting point. Omits spin foams and full dynamics. | LQG |
| “Causal sets” / “Discrete events / with causal order” | Locally finite ordered events; the partial order represents causal relations. | CS |
| “Asymptotic / safety” / “Seek a high-energy / fixed point” | Aim: a suitable interacting ultraviolet fixed point with a finite predictive parameter set. “Seek” does not claim the complete physical theory has been proved. | AS |
| “These pursue quantum gravity; their aims and methods differ.” | No implied identical treatment of matter, force unification, spacetime discreteness or experimental signature. | LQG; CS; AS |

The alternatives notice is retained in both states. None of these assets establishes a measured quantum-gravity signal, complete dynamics, a solution to the classical-limit problem, or production scientific acceptance without review.
