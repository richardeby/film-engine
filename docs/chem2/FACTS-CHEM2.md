# Chem2: labels, claims, textbook bases and simplifications

For Claude's review, 26 November 2026. Applies to the code in `explain/pieces/chem2/` and the 24-frame
`scenes/_assets-chem2.js`. This is an asset catalogue, not a narrated film.

**Source status:** the brief forbids network access and supplies no chemistry textbook files. The
bases below identify standard textbook treatments from established knowledge; no edition was fetched,
no page was newly consulted, and no verbatim quotation or precise page citation is claimed. Numerical,
formula and conservation checks were performed locally. Independent source and artistic review remain
pending. This limitation does not turn an unverified measurement into a measured fact: all invented
geometry, curves, sizes and timing are marked schematic.

## Textbook bases

| Key | Basis / relevant treatment |
|---|---|
| OC | John McMurry, *Organic Chemistry*, 10th ed. (OpenStax, 2023): structure and bonding; alkanes and isomers; alkenes and cis/trans geometry; alcohols, carbonyl compounds, carboxylic-acid derivatives, amines; polymers. |
| GC | Flowers et al., *Chemistry 2e* (OpenStax, 2019): chemical bonding, organic chemistry, electrochemistry, nuclear chemistry, radioactive decay, fission/fusion. |
| BC | Nelson, Cox and Hoskins, *Lehninger Principles of Biochemistry*, 8th ed. (2021): amino acids/peptides, enzymes, bioenergetics and ATP, glycolysis, pyruvate oxidation, citric acid cycle, oxidative phosphorylation. |
| BI | Clark, Douglas and Choi, *Biology 2e* (OpenStax, 2018): biological macromolecules, metabolism/enzymes and cellular respiration. |
| PC | Atkins, de Paula and Keeler, *Atkins' Physical Chemistry*, 11th ed. (2018): reaction free energies, activation barriers, catalysis and electrochemical cells. |
| AS | Fraknoi, Morrison and Wolff, *Astronomy 2e* (OpenStax, 2022): the Sun, nuclear fusion and the proton-proton chain. |

## Conventions applying to every asset

- **Simplified / not to scale:** all layouts are flat explanatory diagrams, not measured molecular,
  protein, cell, nuclear, battery or solar geometry. Sizes, distances and speeds are independent.
- Navy is the ground, teal/blue distinguish structures, amber marks energy/current, and coral marks
  emphasis. These are **colour conventions**, not natural colours or standard element colours.
- Rounded boxes, structural strokes and nucleon dots are diagram symbols. Motes are ambient artwork.
  Decorative folds, rim breathing, staged reveals and travelling markers have no quantitative meaning.
- `p` is a drawing reveal, not partial matter creation. Reactants/product transitions use scripted `u`
  and are not reaction trajectories. Reaction states change at stated display thresholds, not physical
  decay times. Fading a bond never denotes a stable molecule with fractional valence.
- A line between condensed groups denotes a covalent bond; parallel lines encode bond order. `CH₃`,
  `CH₂`, `NH₂` include attached H atoms. A dash at a polymer bracket/continuation is a bond to the rest
  of the chain, not a free closed-shell end. Chemical symbols remain when annotations are disabled.
- In nuclear notation **A** is mass number (protons + neutrons), **Z** is proton/atomic number, and
  **N=A−Z** is neutron count. A is **not** an exact mass in atomic mass units. A star means excitation.
- Large nuclei use symbolic subsets of dots; equation/count labels are authoritative. No nucleus is
  represented as a literal sphere of coloured balls. Up to A=24, dot counts do equal the labelled A.
- Callouts identify the nearby group, feature or path; they do not add chemical bonds.

## 1. Carbon bonding and functional groups (frames 0–2)

| On-screen text / shape | Claim and basis | Deliberate simplification |
|---|---|---|
| “Carbon bonding · methane, CH₄”; C joined to four H; “carbon / four covalent bonds”; “hydrogen / one covalent bond”; “Neutral carbon here has a total bond order of four.” | Methane has four C–H single bonds; neutral ordinary carbon valence is four here and hydrogen valence one. OC/GC bonding. | Cross-shaped connectivity, **not square-planar methane**. Footer states real methane is tetrahedral. Bond order and physical bond angle are separate concepts. No orbitals/electron pairs drawn. |
| “hydroxyl”, “–OH”, ethanol | Ethanol CH₃–CH₂–OH contains a hydroxyl group attached to saturated carbon; C₂H₆O. OC alcohols. | A neutral example. The hydroxyl group is not unique to ethanol or alcohols in the broad functional-group sense. |
| “carbonyl”, “C=O”, ethanal | CH₃–C(=O)H is ethanal, an aldehyde; C₂H₄O. C=O is a carbonyl. OC aldehydes/ketones. | Carbonyl is present in other classes too; the example does not define every carbonyl compound as an aldehyde. |
| “carboxyl”, “–C(=O)OH”, ethanoic acid | CH₃–C(=O)OH (acetic/ethanoic acid), C₂H₄O₂, contains a carboxyl group. OC carboxylic acids. | Neutral acid drawn, not carboxylate. Does not assert that this is its dominant form at every pH. |
| “amine”, “–NH₂”, methylamine | CH₃–NH₂, CH₅N, is a primary amine. OC amines. | Neutral form; secondary/tertiary amines need not contain NH₂. Protonation/lone pairs omitted. |
| “ester”, “–C(=O)O–”, methyl ethanoate | CH₃–C(=O)–O–CH₃ (methyl acetate), C₃H₆O₂, is an ester. OC carboxylic-acid derivatives. | Generic fragment dashes connect to the rest of a molecule; the actual example explicitly supplies those groups. |
| “Simplified: neutral examples; flat connectivity, not 3D shape.” | Scope qualifier for all five cards. | All attached hydrogens are accounted for; lone pairs, electron density and bond angles are not. |

Library data also include methane CH₄, butane/isobutane C₄H₁₀, cis/trans-2-butene C₄H₈ and ethene
C₂H₄. Formula totals and supported neutral valences are checked against the actual atom/bond arrays.
Oxygen uses bond order two, nitrogen three, carbon four and hydrogen one in this restricted library.
These rules do not cover charged, radical, aromatic or hypervalent examples. The documentation's
custom methanol graph is CH₃OH (CH₄O), with two O single bonds and four bonds about carbon (OC).

## 2. Isomers (frames 3–4)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Structural isomers · C₄H₁₀”; butane, “straight chain”; 2-methylpropane, “branched chain”; “Same molecular formula; different atom connectivity.” | n-Butane is CH₃CH₂CH₂CH₃; isobutane is (CH₃)₃CH, systematic 2-methylpropane. Both C₄H₁₀, distinct connectivity. OC alkanes/isomerism. | “Straight chain” means **unbranched**, not physically collinear carbons. CH groups condense H atoms. |
| “Geometric isomers · cis / trans”; cis-2-butene, “same side”; trans-2-butene, “opposite sides”; “C₄H₈ · Restricted C=C rotation”; “The CH₃ groups define cis / trans here.” | In 2-butene each double-bond carbon has CH₃ and H substituents. Same side CH₃ = cis, opposite = trans. The π bond restricts free rotation. OC alkenes/stereochemistry. | Flat alkene structural projection; no cis→trans rotation is animated. Breaking/reforming the π bond or other excitation would be required for interconversion; no energy value is asserted. General E/Z rules are not taught. |

## 3. Polymers (frames 5–6)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Addition polymer · ethene to polyethylene”; `n CH₂=CH₂ → [–CH₂–CH₂–]ₙ`; “C=C becomes C–C”; “New C–C links extend the chain.” | Addition polymerization of ethene consumes its π bond and produces a carbon backbone with repeat unit –CH₂–CH₂–. OC polymers. | Three ethene units/6 carbon groups are drawn as a short segment. Dashed ends continue to the polymer. No initiating species, propagation mechanism, termination, actual n or tacticity. |
| “No small molecule is eliminated in this addition reaction.” | Ideal ethene addition does not eliminate water or another small molecule per monomer. OC. | Does not claim no byproducts can ever occur in an industrial process. |
| “Peptide condensation · formal net reaction”; two `H₂N–CH₂–COOH` become `H₂N–CH₂–C(=O)–NH–CH₂–COOH + H₂O`; “peptide bond” | Two glycine molecules formally form glycylglycine and one water; amide/peptide C(=O)–N link. Net formula: 2 C₂H₅NO₂ → C₄H₈N₂O₃ + H₂O. OC/BC/BI peptides. | **Formal net bookkeeping, not a spontaneous mixing experiment or cellular mechanism.** Neutral glycine forms chosen for clarity; zwitterions predominate near neutral pH. |
| “A longer chain is a polypeptide.”; “Formal model: cells use activated substrates and energy.” | Repeated peptide links join amino-acid residues in a polypeptide. In cells amino acids are activated/attached to tRNAs; ribosomal peptide formation transfers from an ester-linked peptidyl-tRNA to an amino group. BC protein synthesis. | The asset stops at a **dipeptide**, not a complete protein. It does not show direct water loss at each ribosomal step, folding, tRNA or ATP/GTP use. A polypeptide is not automatically a folded functional protein. |

## 4. Enzymes and energy plots (frames 7–10)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Enzymes · lock-and-key model”, “substrate”, “active site”, “fixed pocket”; a complementary substrate fits a preformed notch | Historical lock-and-key model of specificity. BC/BI enzymes. | Rigid cartoon model, not an assertion that real enzymes are rigid. No particular enzyme or substrate is named. |
| “Enzymes · induced fit”, “shape adjusts”; “binding changes enzyme conformation” | Enzyme conformation can change during substrate binding; induced fit helps describe productive recognition/catalysis. BC/BI. | One flexible pocket, substrate treated rigid. Conformational selection and coupled dynamics are not excluded or separately drawn. Binding only: no product conversion/release is simulated. |
| “Enzymes lower the activation barrier”; “free energy (schematic)”, “reaction progress”, “uncatalyzed”, “catalyzed”, “reactants”, “products”; lower teal peak, same endpoints | Catalysts offer a pathway with a lower activation free-energy barrier without changing reaction ΔG or equilibrium constant. PC/BC. A catalyst accelerates approach to equilibrium in both directions. | **Qualitative single-hump curves**, no physical units or enzyme-specific data. Actual mechanisms can have many intermediates/barriers. The pictured overall reaction is exergonic, not a claim about every enzyme reaction. Horizontal position is reaction progress, not time. |
| “Same overall ΔG and equilibrium; a faster reaction pathway.” | Catalyst does not supply the net thermodynamic driving force. PC/BC. | Arrow height illustrates a barrier from reactant free energy, not measured activation energy. Cursor is a teaching pointer. |
| “Reusable chart · illustrative data”, x/y “arbitrary units”; points (0,.2), (1,.6), (2,.4), (3,.9), (4,.7) | **No scientific claim**. A general XY renderer demonstration. | Values are invented and labelled example values. The general chart must be given appropriate scientific data by its caller. |

## 5. ATP and cellular respiration (frames 11–13)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “ATP hydrolysis · ATP + H₂O → ADP + Pᵢ”; “adenosine / base + sugar”; three P badges → two joined P badges + separated P | ATP = adenosine triphosphate; ADP = adenosine diphosphate; adenosine contains adenine + ribose; Pᵢ is inorganic phosphate. BC bioenergetics. | P badges mean **phosphate groups**, not bare P atoms. Connections are symbolic; structural oxygen atoms are not shown. Charges and proton balance are omitted under biochemical shorthand; phosphate protonation depends on pH. |
| “terminal phosphate”; “ATP · three phosphates”; “ADP · two phosphates”; “Pᵢ · phosphate”; “net energy”; “Hydrolysis can drive coupled cellular work.” | ATP hydrolysis is favorable under typical cellular conditions and can be coupled to cellular work. BC. | No universal numerical ΔG is claimed; it depends on conditions/concentrations. Coupling machinery is not drawn. |
| “bond breaking alone costs energy” | Breaking a chemical bond requires energy. Net favorable hydrolysis depends on the full change in bonding, resonance, hydration and other contributions. GC/BC. | Separating the terminal badge is **not** an assertion that the broken bond releases stored energy by itself. The energy arrow is on the product side and denotes the net process. |
| “Cellular respiration · per glucose”; “glucose”; “glycolysis”, “cytosol”, “2 pyruvate”, “2 ATP net” | Glycolysis yields two pyruvates, net 2 ATP and reducing equivalents per glucose in the cytosol. BC/BI. | Detailed intermediates and ATP investment/gross production not shown; displayed 2 is net. |
| “pyruvate oxidation”, “matrix”, “2 acetyl-CoA”, “0 ATP”, “+ 2 CO₂” | Two pyruvates are oxidized to two acetyl-CoA, producing 2 CO₂ and NADH; no direct ATP in this step. BC/BI. | Eukaryotic mitochondrial matrix model. CoA, transport, water and proton stoichiometry are omitted. |
| “Krebs cycle”, “matrix”, “4 CO₂”, “2 ATP equiv.” | Two turns of the citric acid/Krebs cycle per glucose yield 4 CO₂, 6 NADH, 2 FADH₂ and two substrate-level ATP equivalents (often GTP). BC. | Carbon balance is net; first-turn CO₂ atoms are not necessarily the newly entering acetyl carbons. “Matrix” describes the pathway overall; succinate dehydrogenase is membrane-bound. |
| “NADH / FADH₂ carry electrons to the ETC”; route branches from glycolysis, oxidation and Krebs | Reducing equivalents generated across these steps support electron transport; glycolysis/pyruvate oxidation supply NADH, Krebs supplies NADH and FADH₂. BC. | Cytosolic NADH's reducing equivalents use shuttle systems; NADH itself is not depicted literally crossing the inner membrane. One aggregate route, no relative carrier counts or shuttle mechanism. |
| “ETC + ATP synthase”, “inner membrane”, “O₂ → H₂O”, “≈ 26–28 ATP” | Oxidative phosphorylation in aerobic eukaryotes uses inner-membrane electron transport to drive a proton gradient and ATP synthase. Oxygen is the terminal electron acceptor, reduced to water. BC/BI. | ETC alone does not directly make the labelled ATP; the box explicitly includes ATP synthase. No explicit H⁺ gradient, complexes or ATP/O ratio. |
| “≈ 30–32 ATP total”; “Simplified aerobic eukaryotic model; ATP yield varies.” | Common approximate accounting: 2 glycolysis + 2 cycle equivalents + about 26–28 oxidative phosphorylation = about 30–32 per glucose. BC. | Not a fixed universal yield: shuttle choice, proton leak, transport, tissue and metabolic conditions matter. Not an anaerobic/prokaryotic location model. |

## 6. Batteries (frames 14–16)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Galvanic cell · zinc / copper”; Zn and Zn²⁺ left, Cu and Cu²⁺ right; “anode (−) · oxidation”, “cathode (+) · reduction” | Discharging Daniell-type galvanic cell: Zn oxidizes at the negative anode, Cu²⁺ reduces at the positive cathode. GC/PC electrochemistry. | Electrode geometry/liquid colours/dots illustrative; concentrations, counterions in the half-cell solutions and electrode mass changes not resolved. |
| `Zn → Zn²⁺ + 2e⁻`; `Cu²⁺ + 2e⁻ → Cu`; “e⁻ → external wire”, “load” | Balanced half-reactions; electrons flow Zn→external load→Cu. GC/PC. | Conventional current is opposite electron motion; only electron direction is shown. No electrons flowing through electrolyte. No voltage value asserted. |
| “salt bridge”, NO₃⁻ arrow toward Zn compartment, K⁺ toward Cu | Example KNO₃ salt bridge: anions migrate toward oxidation side as Zn²⁺ forms; cations toward reduction side as Cu²⁺ is consumed, maintaining approximate bulk electroneutrality. GC. | Selected ion paths, not molecular counts or a concentration simulation. The whole cell remains electrically connected by ion transport; electron flow alone cannot continue indefinitely. |
| “Lithium-ion · discharging”; “negative · graphite”, “positive · metal oxide”; “separator”, “electrolyte”, “Li⁺”, “electrical load”; ions and external electrons go left→right | Common graphite/metal-oxide Li-ion discharge: lithium deintercalates from graphite, Li⁺ moves through electrolyte/separator toward positive host while electrons take the external circuit. GC electrochemical energy storage. | Generic host layers, not a particular metal oxide, atomic crystal, state of charge or lithium-metal battery. The separator permits ion transport while preventing direct electronic contact. |
| “Lithium-ion · charging”; “power source”; both ion and external electron arrows reverse | External power drives the reverse electrode reactions. GC/PC. | Negative/positive labels are retained. Under reaction-based definitions the anode/cathode roles swap during charge; those potentially ambiguous labels are intentionally absent from this piece. No protocol, voltage, safety envelope, losses or ageing model. |

## 7. Nuclei, decay and half-life (frames 17–20)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Inside a nucleus · A = Z + N”, “carbon-14”, “A 14 · Z 6”, “N = 8”, “protons / Z = 6”, “neutrons / N = 8”, “A = 14 nucleons” | Carbon-14 nucleus has 6 protons and 8 neutrons. GC nuclear chemistry. | Exactly 14 circles, arbitrary packing and colour emphasis; no electrons, shells or actual nuclear distribution. |
| “alpha (α)”; `²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He`; “A − 4 · Z − 2”; “2 protons + 2 neutrons” | U-238 alpha-decays to Th-234; alpha is a He-4 nucleus with 2p+2n. GC nuclear decay. Mass number 238=234+4, proton number 92=90+2. | Nuclear recoil, energies, exact lifetime and subsequent chain omitted. Alpha particle has no bound electrons in this representation. Heavy-nucleus dots are symbolic. |
| “beta-minus (β⁻)”; `¹⁴₆C → ¹⁴₇N + e⁻ + ν̄ₑ`; “A unchanged · Z + 1”; “electron + antineutrino”; standalone mode: “a neutron becomes a proton; e⁻ and ν̄ₑ are created.” | C-14 beta-minus decay: one neutron becomes a proton, producing an electron and an electron antineutrino. GC. Charge 6=7−1; A stays 14. | Beta means **beta-minus here**, not every beta process. The electron is not a pre-existing orbital or stored nuclear electron. Energy spectrum, recoil and weak-interaction details omitted. |
| “gamma (γ)”; `⁹⁹₄₃Tc* → ⁹⁹₄₃Tc + γ`; “A and Z unchanged”; “photon; lower nuclear energy”; “One gamma branch shown; * means excited nuclear state.” | A nuclear electromagnetic transition can lower excitation without changing proton/neutron counts. The schematic uses an excited/metastable Tc-99 state and a gamma branch. GC. | Does **not** claim all Tc-99m transitions emit a gamma photon: internal conversion and detailed cascades/branching are not shown. Star is generic excitation notation, not a plotted energy level. |
| “parent nucleus” / “daughter nucleus” | Parent is the initial decaying nucleus; daughter is the post-transition nucleus. GC. | In gamma emission it is the same isotope in a lower nuclear energy state. Script thresholds are reveal timing, not actual decay predictions. |
| “Half-life · exponential decay”; “parent nuclei remaining”, 100%, 50%, 25%, 0%; “elapsed time / half-life”; `N = N₀ × 2^(−t / t½)` | For one decay constant, the expected undecayed population is exponential; each half-life halves the expectation. GC radioactive decay. At 0/1/2/3/4 half-lives, fractions are 1, 1/2, 1/4, 1/8, 1/16. | No isotope-specific lifetime is asserted: default `t½ = 1 time unit` is a normalized example. Counts can be fractional expectations. Curve does not reach zero in finite time. |
| “Expected population; each individual decay is random.” | Exponential law describes probability/large ensembles; an individual nucleus has stochastic decay time, not a scheduled halving. GC. | No stochastic particle simulation or daughter-chain ingrowth. The marker follows requested elapsed time only. |

## 8. Fission and fusion (frames 21–23)

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Fission · a neutron-driven chain reaction”; `¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy`; Ba-141, Kr-92, U-235 | One commonly taught possible U-235 neutron-induced fission channel. GC. A: 1+235=141+92+3=236; Z: 92=56+36. Energy from change in nuclear binding/mass, not destroyed nucleons. | **One possible channel**, not a unique fragment pair or always three neutrons. Compound-nucleus stage, energy distribution, fragment radioactivity and recoil scales omitted. |
| “emitted neutrons”; “can trigger further fissions”; “next fissions”; first split followed by two further splits | Some emitted neutrons may induce additional fissions, making a chain reaction. GC. | Chosen illustrative branches: two neutrons reach U-235 targets, a third escapes. Each next split draws a representative Ba/Kr pair and three outgoing neutrons. This is **not** a neutron-transport, multiplication-factor or criticality calculation. |
| “The Sun · hydrogen fusion in the core”, “core”, “4 protons”, “many steps”, “helium-4 / 2p + 2n”; `Net: 4p → ⁴He + 2e⁺ + 2νₑ + energy` | Hydrogen burning via the proton-proton chain in the solar core; the illustrated net pp-I description converts four protons into a He-4 nucleus with two positrons, two electron neutrinos and energy. AS/GC. Two proton→neutron conversions are required. | **Net multi-step process, never one four-body collision.** Deuterium/He-3 intermediates, branch differences, photon production/transport and positron annihilation are omitted. Bare nuclear He-4 is intended, not a neutral helium atom. |
| “Simplified net process; not a single four-proton collision.” | Explicitly limits the net equation/arrow interpretation. | Solar/core radii, temperatures, rates and energy per reaction are not quantified. The diagram's drawn core fraction and reveal time are not measurements. |

## What the checks establish

The code checks establish supported graph valences/formulas, equation A/Z bookkeeping, exponential
arithmetic, equal energy-profile endpoints, dependency/API execution and deterministic draw-command
generation. They do not validate all chemistry by themselves. No browser still, watched playback,
font-glyph audit, textbook-page audit or artistic approval is claimed. The failure and rerun receipts
remain separate; the original failing run is not relabelled as passing.


## How does soap work?

### Bibliography for this page

- [M-CHEM] OpenStax Chemistry 2e, 11.5, 14 February 2019; read 19 December 2026: //openstax.org/books/chemistry-2e/pages/11-5-colloids
- [M-ORG] OpenStax Organic Chemistry, 27.2, 20 September 2023; read 19 December 2026: //openstax.org/books/organic-chemistry/pages/27-2-soap
- [M-ILL] University of Illinois Physics Van, answer 22 October 2007; read 19 December 2026: //van.physics.illinois.edu/ask/listing/465
- [M-TOK] University of Chicago course text, Andrei Tokmakoff, updated 7 September 2021; read 19 December 2026: //chem.libretexts.org/Bookshelves/Biological_Chemistry/Concepts_in_Biophysical_Chemistry_(Tokmakoff)/05%3A_Cooperativity/19%3A_Self-Assembly/19.01%3A_Micelle_Formation
- [M-BR] University course text, Blandamer and Reis, updated 20 May 2024; read 19 December 2026: //chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Topics_in_Thermodynamics_of_Solutions_and_Liquid_Mixtures/01:_Modules/1.20:_Surfactants/1.20.2:_Surfactants_and_Micelles
- [M-CDC] CDC, Handwashing Facts, 17 April 2024; read 19 December 2026: //www.cdc.gov/clean-hands/data-research/facts-stats/index.html
- [M-MSU] Mississippi State University Extension, P3869, February 2023; read 19 December 2026: //extension.msstate.edu/publications/the-science-handwashing-how-soap-kills-the-coronavirus-and-other-germs
- [M-SIM] Simon et al., Current Opinion in Colloid and Interface Science, 12 June 2021; read 19 December 2026: //www.ebi.ac.uk/europepmc/webservices/rest/PMC8196227/fullTextXML

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| M001 | Oil and water do not mix; water alone runs past grease, leaving the spot behind. | [M-ILL], [M-ORG]. A translucent water layer runs across a large three-quarter plate with an elliptical rim, visible thickness and lighter inner surface; its moving streaks pass the flat brown grease patch. Water follows the curved rim without a projecting rectangular band; the soap drop waits clearly above the water on the left before joining it. |
| M002 | Soap has a charged head attracted to water and a long hydrocarbon tail that mixes into oil. | [M-CHEM], [M-ORG]. A minus sign represents the ionic carboxylate head; the wavy line is a schematic hydrocarbon chain. |
| M003 | Tails push into grease while heads stay in water. | [M-CHEM], [M-ORG]. Push-in motion is a cartoon of molecules settling at the oil-water boundary, not a motor or a timed molecular path. |
| M004 | Scrubbing helps break grease into coated droplets, tails in and heads out. | [M-CHEM], [M-ORG], [M-CDC]. An arrow sweeps along the plate boundary, prying two retained sections out of a continuous attached layer, leaving dents. Each 360 px section carries the same seven charged heads from its spaced top-edge slots to an evenly spaced ring; the second rounds in the first tenth of its lift beat, then travels with radial tails. Tails remain inside and never cross. |
| M005 | Water carries coated grease droplets and rinsing removes them. | [M-CHEM], [M-ORG], [M-ILL], [M-CDC]. Grease leaves as persistent coated pieces; inside, the first follows a higher, shorter path clear of the remaining layer and the second piece; outside, two coated drops travel within the water across the plate toward its far rim. The last drops remain in the water at the rim. |
| M006 | Soap is a sodium or potassium salt of long-chain fatty acids; sodium stearate has 18 carbons. | [M-CHEM], 2019; [M-ORG], 2023. The 18 follows the stearate formula C17H35CO2Na. No chain count is printed on the schematic. |
| M007 | Saponification: fat plus a strong base such as sodium hydroxide gives soap and glycerol. | [M-ORG], 2023; [M-CHEM], 2019. A description of manufacture, not a recipe. |
| M008 | Above a certain concentration, molecules also gather into micelles, tails inside; roughly 20 to 100 molecules. | [M-TOK], 2021, gives 30-100; [M-BR], 2024, gives generally 20-100. This is a broad teaching range for surfactant micelles, not a measured count for a particular soap or a grease-coated droplet. No concentration or size is supplied. |
| M009 | Much of soap's germ removal is lifting: the surfactants in soap lift soil and microbes from skin. | [M-CDC], 2024. Rinsing removes the lifted material; this is not a claim that all microbes are killed. |
| M010 | Tails can break the fatty outer coat of some viruses, including coronaviruses and flu. | [M-MSU], 2023, describes the coronavirus envelope; [M-SIM], 2021, covers enveloped viruses including influenza. Germs are described only in the prose. |
| M011 | Soap does not dissolve grease away; it carries it off as coated droplets. | [M-CHEM], [M-ORG]. A suspended emulsified oil drop is distinct from an empty micelle. |
| M012 | Detergents work similarly but do not form scum in hard water. | [M-CHEM], [M-ORG]. The contrast is the insoluble calcium and magnesium salts made by soaps; no product comparison is drawn. |
| M013 | Schematic: molecules enlarged; real droplets hold many more. | [M-CHEM], [M-ORG]. Large charged heads, separate wavy tails and seven-head rings make orientation readable; no molecular scale or droplet size is asserted. |
| M014 | Heads out, tails in on the leaving droplets; water passes first, soap settles, grease lifts, then rinses away. | [M-CHEM], [M-ORG], [M-ILL], [M-CDC]. Fourteen enlarged working molecules include six sequential arrivals and eight already at the boundary. A separate labelled structure example remains; the unrelated small micelle is omitted. Timing and drawn counts are teaching conventions, not measurements. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Translucent water and a flat brown patch on an oval plate | The three-quarter shallow plate has an elliptical rim band, a lighter inner surface, visible thickness and a foot; water runs across its surface. The close-up fills its panel with water above a continuous wavy grease layer on a solid plate. Thickness and speed are schematic; the selected edge dims when clean. |
| Round minus-marked head and long wavy tail | Charged heads face water; tails point into grease on every coated drop. One enlarged molecule has a head label and a tail label beside the two ends, each joined by a short leader. |
| Six arrivals followed by two coated pieces | Eight molecules already line the layer; six singles settle one at a time over 3.2-9.2 s. A scrub pries out the first section 9.2-10.2 s, which drifts 10.2-11.2 s; a second section peels off 11.2-12.2 s. Each carries its same seven molecules: attached heads have 56 px centres and 19 px radius, with parallel tails into grease; the slots spread around the rounding edge without head overlap or tail crossing. Tails shorten during rounding to stay distinct. The second rounds rapidly at release; the first stays clear of all grease left behind. Each release leaves a dent. |
| Camera opens the amber edge, then returns | Shared direct Zoom, 2.6-3.2 s and 12.2-12.8 s. The complete inner picture is authored from the opening, rather than assembled by fading labels or shapes. |
| Small coated drops leave the plate | Two retained halves form the opening flat patch. During 12.8-13.8 s the rinse rounds and carries them along the plate to the right rim, with outward heads and inward tails. Drops stay in the water; the clean plate label sits beside the cleared surface. No germs, foam, brand, droplet size or chemistry timer is drawn. |
| Large orientation caption and final hold | Caption is present dim from the opening, amber when the scrub begins lifting grease, and remains visible outside. Final picture holds 13.8-16 s. Title, stage and note honor labels:false. |
