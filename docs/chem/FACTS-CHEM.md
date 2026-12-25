# Chemistry: labels, claims and deliberate simplifications

For the rendering/review pass. Covers `explain/pieces/chem/*.js` and
`scenes/_assets-chem.js`. API details and review status: [ASSETS-CHEM.md](ASSETS-CHEM.md).
Recorded 26 November 2026. No web/network research was performed, as required
by the brief. The textbook bases below are identified from established subject
knowledge; **the books, editions and exact pages were not inspected in this
session**. These are topic-level bases, not fabricated quotations or page citations.
Independent arithmetic/geometry checks are distinguished from reference review.

Fix round 1 (same date): the supplied contact sheet and all 15 original frames
were inspected before edits. Claude's original render succeeded, as did its
checks of calcium shells, water/methane angles, pH placement, reaction
bookkeeping and energy diagrams. That evidence belongs to the original
candidate. The 17-frame revision changed presentation and staging; its table
index was still absent at that checkpoint. Earlier receipts remain unchanged.

Fix round 2 (same date): Claude's rendered review found the
shading, reaction stages/counts and larger text readable. The refreshed contact
sheet and table views were inspected. **The periodic table is now complete**,
using Claude's supplied `explain/pieces/chem/elements.js` unchanged as its default
data source. Newly populated table frames 2–3 still await their own render pass.

## Basis key

| Key | Textbook/reference basis | Scope used here |
|---|---|---|
| C2 | OpenStax, *Chemistry 2e* (2019) | Atoms/isotopes; electronic structure and periodicity; bonding/molecular geometry; composition/equations; thermochemistry/kinetics; liquids/solids/gases; acid–base equilibria |
| CS | Brown and coauthors, *Chemistry: The Central Science* | Neutral atom configurations, covalent/ionic bonding, VSEPR, hydrogen bonding, reaction profiles, pH |
| PC | Atkins and coauthors, *Physical Chemistry* | Hydrogenic 1s probability distribution, ideal-gas kinetic theory, reaction coordinate versus time, activation barriers |
| OC | McMurry, *Organic Chemistry* | Ethanol connectivity, cyclic glucose connectivity, wedges/dashes, conformations and stereochemistry |
| BIO | Campbell and coauthors, *Biology*, photosynthesis treatment | Overall photosynthesis, light input, multistep chemistry, evolved oxygen originating from water |
| MODEL | Conventional CPK molecular-model colour scheme; the brief's specified colours | C dark grey, H white, O red, N blue, Cl green, Na purple; convention rather than natural atom colours |
| ELEMENTS | `explain/pieces/chem/elements.js`, supplied by Claude, 26 November 2026 | Default 118 records: atomic number, symbol, US-spelled name and category key; read and used unchanged, with coverage/placement checks |

## Whole-pack conventions

- The dark navy ground, teal/blue structures and amber/coral emphasis use FLAT.
  Colours have no universal chemical meaning. Nucleon colours are a separate
  proton/neutron key; they are not CPK. The only non-kit structure colours are
  the requested CPK atom colours.
- Soft radial highlights, lower-edge shade, faint sphere rims and tube-bond
  gradients are drawing cues only. The base CPK colours, molecular coordinates,
  bond orders and counts are unchanged. Brightness is not charge, energy,
  electron density or a measured surface property.
- All diagrams are **not to scale** in absolute size or time. Nuclei, charges,
  bonds and electron dots are dramatically enlarged. Illustrative molecular
  radii do not yield measured distances or volumes.
- Build progress `p` reveals a diagram; it does not claim matter appears from
  nothing. Stagger, easing and overshoot are presentation effects. `t` controls
  diagram animation/secondary motion, not calibrated physical time.
- “Shared”, “transferred”, “breaking”, “forming”, “regrouping”, selected phases
  and highlight outlines describe the selected teaching representation. These
  animations are not quantum calculations or reaction trajectory simulations.
- Titles such as “One molecule”, “two representations”, “projections and limits”
  and frame numbers are organizational labels, not additional scientific claims.
- `labels:false` removes simplification captions too. Any scene using that option
  must provide its own appropriate context before using the result for teaching.

## Atom

| On screen / data | Claim and basis | Simplification or limitation |
|---|---|---|
| “Z”, “protons (+)”, “neutrons (0)”, “A” | Atomic number Z is proton count; nucleon count A=Z+N. Protons carry +e; neutrons have zero net electric charge. C2/CS atomic structure | The close-packed 2D nucleon disc is an illustration, not a model of nuclear structure or internal quarks |
| “electrons (−)”, “Neutral atom” | A neutral atom has Z electrons of charge −e. C2/CS | Dots are enlarged and distinct for counting; not tiny classical balls with known positions |
| “Shells”, shell counts | Neutral ground-state populations for integer Z≤20 are obtained by filling 2,8,8,2 in sequence. For the endpoint Z=20 the result is 2–8–8–2. C2/CS electronic configurations | This is **not** a general shell-capacity rule; the third shell can hold more than eight electrons. It describes ground states only through calcium, where 4s is occupied before 3d |
| “Bohr-style simplification”, “circles are not real paths” | Circular-shell diagrams are bookkeeping devices; quantum electrons do not follow the depicted classical orbits. C2/PC | Electron dots do not orbit in this asset. Ring spacing is arbitrary and does not encode energy |
| Showcase “Ca · Z=20 · A=40”, 20/20/20 counts | Calcium-40 has 20 protons, 20 neutrons and (if neutral) 20 electrons. C2 isotope notation | No abundance, nuclear radius, mass defect or stability calculation is implied |
| “Selected isotope” / “Illustrative isotope” | A supplied A selects neutron arithmetic. Without A, the display explicitly labels its arbitrary mass choice | The API does not validate isotope existence or stability. Default A=2Z, except H:1, is not the common isotope of every element. Supply a verified isotope for a lesson |
| “Hydrogen 1s”, “Probability density”, “One proton”, “One electron in this state”, “More accurate model” | For ground-state atomic hydrogen, the 1s spatial probability density is spherically symmetric and decays exponentially with radius. PC/C2 | This is specifically a hydrogen example, not the computed cloud of an arbitrary element. No spin or phase information is drawn |
| “Dots sample probability, not many electrons” | Sampling a one-electron probability distribution can be shown as many repeated hypothetical detections | These are probability samples, not 1,600 simultaneous electrons or a trajectory. Point positions are seeded/fixed; the nucleus is hugely enlarged |

Cloud construction: for hydrogen 1s, radial density is proportional to
`r² exp(-2r/a₀)`. The code draws `r/a₀` from Gamma(shape=3, scale=1/2) via the
product of three uniform variates, samples isotropic directions, then projects
onto the screen. One Bohr radius is assigned 70 design px, purely for display.
The projected window crops rare far-tail samples at |x|>250 or |y|>240; it is
neither a hard edge to the atom nor a stated probability-containment surface.
The plot is a projection, not a meridional cross-section of |ψ|².

## Periodic table — complete supplied data

| On screen / data | Claim and basis | Qualification |
|---|---|---|
| “All 118 elements”, symbols and atomic numbers 1–118 | Standard periodic-table atomic-number ordering; increasing Z. ELEMENTS data, C2/CS periodicity | All records are present. Small overview cells show numbers and symbols; names are readable in zoom/detail |
| Columns 1–18; rows 1–7 | Groups and periods in a conventional long-form arrangement. C2/CS | Position algorithm only; no electron-configuration/oxidation-state inference |
| Main-table placeholders “57–71”, “89–103”; separate “Lanthanides” / “Actinides” rows | La–Lu (Z=57–71) and Ac–Lr (Z=89–103) belong within periods 6/7. ELEMENTS, C2/CS | They are not periods 8/9. Internal display rows 8/9 are geometry only. The placeholder convention avoids choosing a disputed group-3 membership scheme |
| Group/period highlight | Every numbered cell with the selected group or period is outlined | Both options give a union. Detached entries have no assigned group in this representation |
| Element focus: “Atomic number”, “N protons”, category, period/group | Z is proton count; default name/category come from ELEMENTS, or from an explicit caller override | Record validation checks shape/range/duplicates, not correctness of arbitrary replacement data |
| Zoom groups 16–18, periods 2–4; “Selected · Z = 17”, “Chlorine”, “Halogen” | Chlorine is Z=17, period 3, group 17; fluorine and bromine occupy adjacent periods in that group. ELEMENTS, C2/CS | Zoom changes display scale, not classification; the selected record also shows symbol Cl and category |
| Category colours | Common textbook category vocabulary, assigned by the supplied ELEMENTS file | Categories are display conventions, not universal divisions. Z=113–118 use the file's conservative `unknown` key, displayed “Unspecified”; group position remains known |

`elements.js` is loaded immediately before the table piece. The default dataset
contains 118 unique atomic numbers with none missing. Explicit `elements` arrays
still override it without changing the source array. Checks verify all overview
symbols/numbers, the two detached 15-element sequences and their placement below
the main table. The dataset uses US spellings and its stated classification
convention (including its conservative superheavy `unknown` entries); these
checks establish coverage and integration, not an independent literature audit
of every category. Synthetic “Fixture” records exercise custom-data branches
only and do not enter the review scene. No element data was rewritten or retyped.

## Bonds

| On screen | Claim and basis | Simplification |
|---|---|---|
| “Covalent bond”, “shared electron pair”, “two hydrogen nuclei”, H₂ | The H₂ single bond can be represented by a shared electron pair between two nuclei. C2/CS bonding | Overlap circles and electron travel into the centre are a Lewis-style illustration, not time evolution of a wavefunction. Nuclei are labelled H for identification |
| “One electron transferred”; Na→Na⁺ and Cl→Cl⁻ | Formal transfer of one valence electron yields a +1 cation and −1 anion; 11→10 and 17→18 total electrons. C2/CS | Only the initially outer 1+7 electrons are shown. Inner electrons are omitted; the empty former outer Na ring does not mean Na⁺ has no electrons. Intermediate labels denote source atoms until transfer completes |
| “Opposite ions attract throughout a crystal, not just in pairs” | An ionic solid is an extended electrostatic structure. C2/CS | The transfer illustration does not model lattice energy, energetics of isolated atoms, or crystal formation |
| “Hydrogen bond”, O–H···O, dashed line | A hydrogen attached to O in one water molecule can hydrogen-bond to O of another. C2/CS intermolecular forces | Solid O–H lines are intramolecular covalent bonds; the dashed line is the intermolecular attraction. The donor O–H···O line is drawn straight for clarity; lengths/strengths are not calibrated |
| “Partial charges”, δ+/δ− | Polar O–H bonding leaves H partially positive and O partially negative. C2/CS | δ charges are not integer ions. Only selected partial charges are labelled, not every atom/lone pair |

Both water molecules in the hydrogen-bond panel use a 104.5° H–O–H angle; a rigid
in-plane rotation positions the acceptor. Real liquid-water geometries fluctuate.

## Molecule library

All atom counts below are checked from the drawn library, including explicit
hydrogens. Bond-order sums are checked against the simple valences shown, except
for NaCl (neighbour lines) and isolated/charged reaction species.

| ID / displayed formula and name | Atoms and bonding / geometry | Basis and limits |
|---|---|---|
| H2 / H₂, Hydrogen | 2 H, one single bond | C2/CS. Spin/orbitals omitted |
| O2 / O₂, Oxygen | 2 O, one double-bond representation | C2/CS. Lewis order shown; the triplet ground state/unpaired electrons are not represented |
| N2 / N₂, Nitrogen | 2 N, triple bond | C2/CS. Orbital overlap omitted |
| H2O / H₂O, Water | 2 H, 1 O; two O–H bonds; “Bent”, H–O–H ≈104.5° | C2/CS molecular geometry. Isolated-molecule nominal angle, not every liquid-water configuration |
| CO2 / CO₂, Carbon dioxide | 1 C, 2 O; two C=O bonds; linear O–C–O=180° | C2/CS VSEPR. Vibrations omitted |
| CH4 / CH₄, Methane | 1 C, 4 H; tetrahedral, equal 3D angles arccos(−1/3) ≈109.5° | C2/CS. Orthographic projection; screen angles differ. Wedges/hashes indicate depth, not bond multiplicity |
| NH3 / NH₃, Ammonia | 1 N, 3 H; trigonal pyramidal, H–N–H ≈107° | C2/CS. The lone pair accounts for the shape but is not drawn. No inversion motion |
| NaCl, Sodium chloride | 4×4×2 alternating fragment; 16 Na⁺ and 16 Cl⁻ | C2/CS ionic solids. Bulk rock-salt structure has six nearest opposite neighbours per ion; finite boundaries have fewer displayed. Lines are adjacency, not molecular covalent bonds; no isolated “NaCl molecule” claim |
| ethanol / C₂H₆O, Ethanol | CH₃–CH₂–OH; 2 C, 6 H, 1 O, all single bonds | OC/C2. Connectivity correct, arbitrary rough conformation and illustrative lengths |
| glucose / C₆H₁₂O₆, Glucose ring | Six-membered ring containing 5 C + 1 O, exocyclic C6, five OH groups; total 6 C, 12 H, 6 O | OC. **Connectivity-only pyranose skeleton:** no stereocentre configuration, α/β anomer assignment or chair geometry. Do not use this drawing to distinguish glucose from stereoisomers |

The glucose ring is O5–C1–C2–C3–C4–C5–O5, with C6 attached to C5. C1–C4
each bear an OH; C6 bears the fifth OH. C1–C5 each have one H; C6 has two.
Hydroxyl hydrogens contribute the other five, for twelve total. All carbon
bond-order sums are four, oxygen two, and hydrogen one in this neutral model.

“Ball-and-stick” separates shaded atom circles to show connectivity; sticks indicate
single/double/triple bonds. “Space-filling” enlarges depth-sorted shaded circles to show
overlap/occlusion. The sizes are illustrative, not a calibrated molecular
surface: arbitrary rough conformers, a different ionic radius convention in
NaCl, and projected 2D circles limit interpretation. Carbon is dark grey,
hydrogen white, oxygen red, nitrogen blue, chlorine green, sodium purple (MODEL).
These are conventional identifiers, not the physical colours of individual atoms.
Highlight, shade and rim gradients make the circles read as spheres without
changing the illustrative radii. A shaded stick remains a bond symbol, not a
literal tube. Symbols too small to fit at 28 px are omitted; formula captions
and the reaction count panels provide readable identification.

Reaction-only species: HCl represents a hydrogen-chloride gas molecule; H⁺ is
hydrated-proton shorthand in aqueous use; OH⁻ has one O and one H joined by a
single bond and overall −1 charge; Na⁺/Cl⁻ have charges +1/−1. The OH⁻ charge
marker sits near O as a formal-charge convention. Solvation shells are omitted.

## Balanced reactions and motion

| Displayed overall equation | Conserved counts on **each** side | Basis/qualification |
|---|---|---|
| CH₄ + 2 O₂ → CO₂ + 2 H₂O | C=1, H=4, O=4; 9 atoms; charge 0 | C2 combustion/stoichiometry. Complete combustion; ignition, radical chain intermediates and heat transport omitted |
| 2 H₂ + O₂ → 2 H₂O | H=4, O=2; 6 atoms; charge 0 | C2 stoichiometry. Ignition/intermediates omitted; no safety or experimental procedure is supplied |
| 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ | C=6, H=12, O=18; 36 atoms; charge 0 | BIO/C2. Net summary requiring light energy, not one elementary step or immediate direct production of a free glucose molecule |
| HCl + NaOH → NaCl + H₂O | H=2, O=1, Na=1, Cl=1; 5 atoms; charge 0 | C2/CS strong-acid/strong-base neutralization. Aqueous ionic representation is used, not intact aqueous HCl/NaOH/NaCl molecules |

For the last entry the **actual drawn graphs** are H⁺ + Cl⁻ + Na⁺ + OH⁻ on the
left, and H₂O + Cl⁻ + Na⁺ on the right. The net ionic equation shown is
H⁺ + OH⁻ → H₂O. Na⁺ and Cl⁻ stay unchanged in fixed positions; the original
hydroxide O–H bond is retained. Hydrated H⁺/solvent waters are abbreviated, so
this is not a resolved solvation/proton-transfer mechanism.

The captions “Reactants”, “Bonds breaking”, “Atoms regrouping”, “Bonds forming”,
“Products” describe phases of the diagram. Every fully built frame contains the
same atom IDs and element counts. “1 · Break bonds”, “2 · Regroup atoms”, and
“3 · Form bonds” are teaching stages, not experimentally resolved steps. Coral
gaps/cross marks show changed bonds breaking; teal tubes grow as new bonds form.
The “Reactant atoms” and “Product atoms” panels count each endpoint graph
independently, using large numbers for each element; they are not typed claims
disconnected from the drawn library. A small CPK key beside each element links
the counts to the coloured atom balls.
Counts and net charge are independently checked at 41 progress values per example.

Diagram timing: reactants below u=.10; breaking .10–.35; regrouping .35–.65;
forming .65–.90; products from .90. No changed bonds remain during regrouping;
unchanged endpoint bonds remain. Frames 8 and 9 separately show breaking and
forming in methane combustion. The count totals do not change between them.

**Simplified motion:** pairing, paths and timing are diagrammatic. Free separated
atoms in the middle do not imply that an actual reaction passes through that
state. The drawing does not establish molecular collisions, reaction rates,
energetics, excited states, transition-state geometry or isotope provenance.
Preserving arithmetic does not validate a chemical mechanism.

**Photosynthesis provenance warning:** evolved O₂ originates from water (BIO),
not by simply splitting off oxygen from CO₂. A more explicit overall accounting
uses 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O, then cancels six waters to get the
displayed net equation. With that cancellation, the 36-atom net illustration
cannot trace real oxygen origin. Its on-screen note explicitly reads “Net
equation; light needed; no atom-origin tracing.” Use this asset for balance only,
not an explanation of the photosynthetic pathway or labelled-oxygen experiments.

## Energy diagram

| Label / display | Claim and basis | Simplification |
|---|---|---|
| “Enthalpy”, “Reaction coordinate”, “not elapsed time” | A reaction profile can plot energy/enthalpy along a generalized reaction coordinate. C2/CS/PC | The horizontal coordinate is not distance or seconds. The travelling pointer is just a reading aid |
| “Reactants”, “Transition state”, “Products” | A one-barrier profile places a transition state at a maximum between endpoints | A transition state is not a stable intermediate; no molecular transition structure is calculated |
| “Activation energy”, Eₐ | The plotted forward barrier is the peak minus the reactant level | Textbook schematic convention. A true Arrhenius activation energy and activation enthalpy need not be numerically identical (PC); this is not an experimental determination |
| “Exothermic”, “products lower in enthalpy”, ΔH<0 | Exothermic constant-pressure reaction enthalpy change is negative. C2/CS | Does not determine spontaneity, rate, or whether ignition is required |
| “Endothermic”, “products higher in enthalpy”, ΔH>0 | Endothermic reaction enthalpy change is positive. C2/CS | Does not by itself determine equilibrium or spontaneity |
| Default numbers Eₐ=90; ΔH=−55 or +45 | Arithmetic from endpoints 0 and −55/+45, peak 90 | **Invented schematic units**, explicitly labelled. Not measured methane/water/neutralization/photosynthesis values |

Custom energies are accepted only if the transition lies above both endpoint
levels. Units are caller text; the asset does not convert units, find catalysts,
solve entropy/free energy, or infer a reaction's true multi-step energy landscape.

## States of matter

| Label / motion | Claim and basis | Simplification |
|---|---|---|
| “Solid”, “Vibrate in place”, lattice | Particles in a crystalline solid fluctuate around equilibrium sites. C2/CS | Generic lattice, not a specific crystal; no amorphous solids, phonons or defects |
| “Liquid”, “Slide past neighbours” | Dense mobile particles can change relative neighbours. C2/CS | Two crowded counter-rotating circles prescribe motion without overlaps. Persistent ring paths are a drawing device, not a fluid-flow prediction |
| “Gas”, “Fast and far apart” | Typical gas particles at comparable conditions have large separations and move freely between interactions. C2/CS kinetic theory | Faster displayed motion is an illustrative comparison, not a universal speed ordering across substances. The noninteracting model omits interparticle collisions; 2D projections may overlap |
| Temperature bar, “180 K”, “600 K” | Temperature parameter changes motion; fixed-mass classical speed scale is proportional to sqrt(T). PC/C2 | No measured species, Maxwell distribution or thermometer simulation. Solid vibration amplitude uses a similar pedagogical temperature proxy |
| “Temperature alone does not select the phase” | Phase depends on substance and pressure as well as temperature. C2/CS | All three selected schematic states are shown even at the same T; they do not claim coexistence of one substance at that T |
| Eighteen particles in each panel | Constant population allows visual comparison | Density, pressure, box dimensions and number count are illustrative, not a thermodynamic dataset |

Gas paths reflect at vessel walls. Solid/liquid particles remain in bounds and
do not overlap at the tested times/temperatures. The 0 K classical freeze omits
real quantum zero-point motion; the control does not simulate reaching absolute
zero. No melting, boiling, diffusion constant, pressure control or phase diagram
is implemented. The drawn bar is driven by a timeline parameter, not a mouse UI.

## pH

| Label / position | Claim and basis | Qualification |
|---|---|---|
| “pH”, 0–14 scale | pH is −log₁₀ of hydrogen-ion activity. C2/CS acid–base equilibria | Familiar aqueous teaching range, not a universal bound; negative pH and pH>14 are possible |
| “Acidic”, “Neutral”, “Basic” | Near 25 °C, aqueous pH below/equal to/above ~7 indicates acidic/neutral/basic | Neutral means equal hydrogen/hydroxide activities, not no ions. Neutral pH depends on temperature |
| “1 step = 10× H⁺ activity” | A decrease of one pH unit means tenfold higher hydrogen activity; an increase means one tenth | A logarithmic scale, not equal additions of acid or equal glyph-count differences |
| H⁺ and OH⁻ glyphs, “more H⁺”, “more OH⁻”, “equal H⁺ and OH⁻” | Acids/bases have the indicated relative aqueous hydrogen/hydroxide activities under the stated assumptions | H⁺ is hydrated (often represented H₃O⁺); no bare free proton is implied. Activity is not identical to concentration in all solutions |
| pH+pOH=14; activity product ≈10⁻¹⁴ | Approximate water ion-product relation at 25 °C. C2/CS | The numerical data API uses this idealized fixed-temperature relation. It does not compute ionic-strength corrections or activities from molarity |
| “Lemon juice ≈2” | Typical strongly acidic fruit juice | Approximate example; depends on sample. Not a product measurement |
| “Coffee ≈5” | Typical brewed coffee is mildly acidic | Approximate; bean/roast/brew/water change the result |
| “Pure water ≈7” | Ideal pure water near 25 °C is neutral | Air-exposed water can absorb CO₂ and become more acidic; not a claim about every tap-water sample |
| “Baking soda ≈8.3” | Typical aqueous sodium-bicarbonate solution is mildly basic | Approximate; concentration, CO₂ and other dissolved substances matter |
| “Soapy water ≈10” | Traditional soap solutions are commonly basic | Approximate; formulations and concentration vary. Not all personal-care cleansers are alkaline |

The examples and their variability follow introductory C2/CS pH-scale examples;
**no actual household samples were measured**. Ion glyph counts (7/2, 2/7 or
4/4) are explicitly qualitative and do not encode concentrations, charges of the
whole solution, or a numerical pH ratio. Counterions and the water background are
omitted. Both glyph species remain present at all selected pH values.

## Verification boundary and review status

`scripts/check_chem.cjs` checks data and records drawing operations through a
strict mock Canvas context. It verifies composition, simple valence, water/
methane/ammonia angles, atom and charge conservation, shell counts, table-cell
positions, graph invariants, containment and numerical pH/energy relationships.
It also checks labels-off, p=0, missing/invalid-data handling, state restoration,
finite arguments, and repeatable drawing commands after other frames.

These are **not** rendered pictures, font measurements, watched movement,
scientific peer review or artistic approval. Text collision checks use estimated
widths. Cloud sampling has the stated analytic construction, but no pixel-based
probability-density validation was performed. The original and round-1 render
reviews are recorded above; the newly populated table views need fresh renders.
New checks cover zoom paths/region limits, separate reaction phases, minimum
showcase text size and estimated 20 px edge margins. Only overview table cell
numbers use the permitted microtype exception. Keep all receipts, including
earlier warnings, as separate evidence. Round-2 checks also cover the supplied
index hash/coverage, override semantics, every overview symbol/number and both
detached row sequences. The table is complete; final table rendering and
watched animation remain separate review gates.


## Why does salt melt ice?

### Bibliography for this page

Sources below were opened on 17 December 2026. Frostburg texts were accessed in archived copies; their stated revision is 23 February 2018. The MnDOT handbook is the October 2012 edition; its melting table does not state test conditions.

- [S-FROST] Frostburg State University, 23 February 2018; archive 28 May 2025; read 17 December 2026: //web.archive.org/web/20250528080339/antoine.frostburg.edu/chem/senese/101/solutions/faq/why-salt-melts-ice.shtml
- [S-ENERGY] Frostburg State University, 23 February 2018; archive 23 December 2024; read 17 December 2026: //web.archive.org/web/20241223175203/antoine.frostburg.edu/chem/senese/101/solutions/faq/thermo-explanation-of-freezingpoint-depression.shtml
- [S-COOL] Frostburg State University, 23 February 2018; archive 27 March 2025; read 17 December 2026: //web.archive.org/web/20250327171703/antoine.frostburg.edu/chem/senese/101/solutions/faq/why-salt-cools-icewater.shtml
- [S-OS11] OpenStax Chemistry 2e, 14 February 2019, section 11.4; read 17 December 2026: //openstax.org/books/chemistry-2e/pages/11-4-colligative-properties
- [S-OSION] OpenStax Chemistry 2e, 14 February 2019, section 11.2; read 17 December 2026: //openstax.org/books/chemistry-2e/pages/11-2-electrolytes
- [S-CLUE] LibreTexts, Cooper and Klymkowsky, 3 April 2022; read 17 December 2026: //chem.libretexts.org/Bookshelves/General_Chemistry/CLUE%3A_Chemistry_Life_the_Universe_and_Everything/06%3A_Solutions/6.4%3A_Gibbs_Energy_and_Solubility
- [S-MNDOT] MnDOT/LRRB, Minnesota Snow and Ice Control Field Handbook for Snowplow Operators, October 2012, pages 4-9, 14-16, 20-21; read 17 December 2026: //www.dot.state.mn.us/maintenance/files/salt_sustainability/Snow%20and%20Ice%20Handbook.pdf
- [S-LTAP22] Minnesota LTAP, 1 December 2022; read 17 December 2026: //mnltap.umn.edu/ltapnews/2022/december/salt-chemistry
- [S-LTAP] Minnesota LTAP SmartWinterSalt, undated, copyright 2026; read 17 December 2026: //mnltap.umn.edu/guides/smartwintersalt/property-managers/pavement/deicing-use
- [S-USGS] USGS, Mineral Commodity Summaries, Salt, February 2026; read 17 December 2026: //pubs.usgs.gov/periodicals/mcs2026/mcs2026-salt.pdf
- [S-IOWA] Iowa DOT, undated, copyright 2026; read 17 December 2026: //iowadot.gov/modes-travel/roads-highways/maintenance/winter-operations/roadway-deicing
- [S-FILM] Physics Today, Robert Rosenberg, December 2005; read 17 December 2026: //aip.brightspotcdn.com/PTO.v58.i12.50_1.online.pdf
- [S-SIZE] Purdue General Chemistry, ionic sizes, undated; read 17 December 2026.

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| S001 | At 0 °C (32 °F), equal leaving and joining hold the ice edge still. | S-FROST: pure water in contact with ice. The sequential swap depicts equal rates, not individual real-time events. |
| S002 | Rock salt needs liquid water before it works; a thin water film is the zoom target. | S-IOWA, S-FILM, S-MNDOT: the salt must dissolve into brine. The film and road are schematic, with no thickness claim. |
| S003 | Salt splits into sodium Na+ and chloride Cl− ions in liquid water. | S-OSION: ionic solids dissociate into hydrated ions. A touching pair stands for a much larger crystal. |
| S004 | Fewer water molecules rejoin the ice; leaving continues at the same pace, so melting wins. | S-FROST: reduced water concentration reduces attachment; detachment is unchanged in this cartoon at the same temperature. |
| S005 | Salt lowers the liquid film's freezing point; the ice edge retreats and the patch loosens into slush. | S-FROST, S-OS11, S-MNDOT: melting continues until dilution or cooling restores a balance at a lower freezing point. No single brine temperature is assigned. |
| S006 | Dissolved particles count, not their identity; the fuller cause is lower chemical potential of liquid water. | S-OS11, S-ENERGY: particle concentration matters; the chemical-potential change is an entropy effect. The rate picture is a simplification. |
| S007 | A two-row tally with 60-pixel numbers goes from leave 0 / join 0 to leave 1 / join 1, then leave 3 / join 1; each changed number briefly turns amber in place, then the edge steps back. | S-FROST: illustrative counters show a balance then unequal rates. Each departure has the same duration and distance; pauses allow the reader to follow. Counts are not measured rates. |
| S008 | Schematic. Rock salt slows below about 15 °F (−9 °C). | S-LTAP22, S-MNDOT: a practical speed and cost threshold, rounded Celsius conversion; not a physical cutoff. |
| S009 | One pound of salt melts 46.3 lb of ice in 5 minutes at 30 °F, but 6.3 lb in an hour at 15 °F. | S-MNDOT, October 2012, page 16. Test conditions are unstated; the time intervals differ. |
| S010 | Rock salt works best above about 15 °F and stops at −6 °F (−21 °C), the lowest a salt brine stays liquid. | S-LTAP22, S-LTAP, S-FROST: practical performance versus the rounded sodium-chloride eutectic limit. No eutectic composition is given. |
| S011 | Calcium chloride works to about −20 °F and magnesium chloride to −10 °F; each gives three dissolved particles per formula unit. | S-MNDOT October 2012, pages 20-21, practical limits; S-OS11 ideal dissociation counts, not measured van 't Hoff factors at every concentration. |
| S012 | About 37% of US salt consumed in 2025 went to highway deicing, an estimate. | S-USGS, February 2026. A consumption share, not a forecast or a production share. |
| S013 | Dissolving rock salt and melting ice both take in heat, cooling the brine: the ice-cream-maker trick. | S-CLUE, S-COOL. The heat statement is for NaCl; no heat-producing glow or warming is depicted. |
| S014 | Dissolving rock salt is dissociation, not a chemical reaction. | S-OSION: the crystal separates into existing ions; the drawing does not create new substances. |
| S015 | The ions do not block the ice. | S-FROST, S-ENERGY: fewer water molecules in the liquid is the cartoon's cause. Ions stay scattered in liquid, away from the edge and outside the lattice. |
| S016 | Road crews mainly break the ice's bond with pavement so plows can clear it. | S-MNDOT, pages 4-9: bond-breaking is the goal, rather than melting all the ice. The patch changes in place; clearing is explained in prose. |
| S017 | Na+ is clearly smaller than Cl−, whose drawn radius is about twice as large. | S-SIZE: relative ionic size only. Molecular spacing, water geometry and crystal arrangement are schematic. No absolute radius or hydration-shell count is claimed. |
| S018 | One molecule at a time stands for billions each second; the counter is a cartoon of rates. | S-FROST, S-ENERGY: enormous simultaneous molecular exchange is represented by a few sequential events, not a molecular simulation. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| A 1152 by 330 road band, thick ice patch, four 40-pixel grains and a 101-pixel amber film circle exist from the opening; outer labels are 36 pixels. | One level of shared camera zoom uses a focus box matched to the enlarged circle; both trips last 0.6 seconds and the inner molecular frame stays fixed. Dimensions serve readability, not physical scale. |
| An oxygen circle and two smaller hydrogen circles represent water. | Consistent cool palette; a regular lattice on the left and scattered liquid molecules on the right. Shapes are not to scale. |
| Two touching ions separate as one dissociation event. | Both are retained throughout; neither enters the lattice, forms a wall, warms ice or pulls water from ice. |
| Three equal-distance departures last 1.1 seconds each. | The same leaving pace is shown before and after dissociation. One join happens first; its former liquid position is then occupied by a scattered ion. |
| A thin amber ice edge moves after the imbalance; the outer patch shrinks and darkens in place to a wet blue-grey. | A schematic macroscopic consequence, without melting the whole road or simulating plowing. |
| Final road and slush hold from 12.4 to 16 seconds. | All persistent marks start present in their relevant view; labels name the current stage. Salt is never shown as a heat source. |


## How do fireworks get their colors?

### Bibliography for this page

All sources below were opened on 18 December 2026.

- [F-CONK] John A. Conkling, Scientific American, July 1990; republished 1 July 2016; read 18 December 2026: //www.scientificamerican.com/article/pyrotechnics/
- [F-WORSEY] Paul N. Worsey, Scientific American, 5 July 2004; read 18 December 2026: //www.scientificamerican.com/article/what-are-the-physical-and/
- [F-PBS] PBS NewsHour, 1 July 2016, quoting John Conkling; read 18 December 2026: //www.pbs.org/newshour/science/how-chemistry-lights-up-the-sky-for-the-fourth-of-july
- [F-APS] American Physical Society, APS News, 30 June 2026; read 18 December 2026: //www.aps.org/apsnews/2026/06/the-showy-science-of-fireworks
- [F-NIST] NIST SRD 108, sodium strong lines; data content November 2013, page updated 26 August 2026; read 18 December 2026: //physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm
- [F-OS1] OpenStax Chemistry 2e, section 6.1, source date unstated in the supplied research; read 18 December 2026: //openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy
- [F-OS2] OpenStax Chemistry 2e, section 6.2, source date unstated in the supplied research; read 18 December 2026: //openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model
- [F-MORG] Morgridge Institute, Blue Sky Science, updated 26 June 2017; read 18 December 2026: //morgridge.org/blue-sky/how-do-fireworks-get-their-color-and-shape/
- [F-DOE] US Department of Energy NNSA, 3 July 2016; read 18 December 2026: //www.energy.gov/nnsa/articles/facts-about-fireworks
- [F-APA] American Pyrotechnics Association glossary, undated; read 18 December 2026: //www.americanpyro.com/glossary-of-pyrotechnic-terms

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| F001 | A firework's stars are pellets of fuel, an oxidizer and a metal compound, often with a chlorine source. | F-APA defines stars as compressed pellets or cubes; F-PBS gives fuel, oxidizer and color mixture; F-CONK explains chlorine sources. The burning star is not a metal atom. |
| F002 | Burning makes hot gas: atoms or small molecules such as strontium chloride formed in the flame. | F-CONK, F-APS: the flame makes excited gas-phase atoms and small molecules. Chlorine sources break down and permit formation of the metal chloride emitters. SrCl is the small red molecule shown. |
| F003 | Heat lifts an electron to a higher energy level, without light leaving. | F-OS2 and F-PBS quoting Conkling. The heat mark lights during each lift; no light packet is present. |
| F004 | When the electron drops back, extra energy leaves as light. | F-OS2 and F-PBS: emitted light carries the energy difference. The cartoon separates the downward move from its departing light packet for sequential readability. |
| F005 | The size of the drop sets the color: a smaller drop gives red, a bigger drop blue. | F-DOE, F-OS2: blue light has more energy than red. Two rung pairs compare the emitters; the doubled drawn gap is schematic, not measured energy data. |
| F006 | Strontium compounds give red; barium gives green; copper chloride gives blue. | F-CONK, F-APS. Outside labels identify colorant families; inside labels explicitly identify SrCl and CuCl molecules. No bare strontium atom or plain copper blue emitter is drawn. |
| F007 | Strontium hydroxide and strontium chloride give red at 605 to 682 nm. | F-CONK, Scientific American, July 1990, republished July 2016: bands of molecular emission, not one exact line on a molecule. |
| F008 | Barium chloride gives green at 507 to 532 nm. | F-CONK, July 1990. This names the emitter in the flame, without claiming barium chloride is packed into the star. |
| F009 | Sodium's yellow is about 589 nm; NIST lists 588.995 and 589.592 nm. | F-CONK, July 1990, rounded value; F-NIST, data November 2013, page updated August 2026, lists 5889.950 and 5895.924 angstroms, converted and rounded to nanometers. |
| F010 | Copper chloride is the best blue emitter. | F-CONK, July 1990: the best blue emitter yet identified in that account. This is attributed to Conkling rather than a timeless ranking. |
| F011 | Brilliant colors usually need flames above 2,000 degrees Celsius. | F-WORSEY, Scientific American, 5 July 2004: a general expert statement, not a blue-flame temperature or a guarantee. |
| F012 | The color is not dye, and light leaves on the way down, not up. | F-CONK distinguishes light emission from dyes; F-OS2 distinguishes excitation and emission. The drawing uses rungs, not planetary orbits. |
| F013 | A plain copper salt burns green; blue needs copper chloride. | F-MORG, June 2017, green copper-salt flame test; F-CONK and F-APS, June 2026, identify CuCl as the blue emitter. |
| F014 | Blue is hardest: too much heat breaks copper chloride apart and other emissions wash the color toward white. | F-APS, June 2026, with F-CONK: no exact blue temperature is established here, and hotter is not always better. |
| F015 | White and gold sparks are hot particles glowing, a different process called incandescence. | F-CONK: white-hot metal oxide particles and dimmer charcoal or iron gold sparks. The small white marks at the burst center are particles, not another molecular emission ladder. |
| F016 | The rungs are a cartoon: one pair stands for many real energy levels; molecules give bands of color, not one line; huge numbers flash at once to make a star's color. | F-OS1, F-OS2, F-CONK: complex molecular spectra and many emitters in the flame. Circles distinguish the bonded atoms without asserting size, count, orbit or physical scale. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| The whole burst, three color groups, labels, white particles and outlined burning star are calm at the opening. | A schematic burst about 780 design pixels across; short trails are fixed marks. Coral and blue are shared palette subject colors; green mixes the shared teal toward amber to distinguish it from blue. Sixteen 30-pixel pellets span about 780 design pixels; the 76-pixel target has its own label, separate from the red group name. Amber singles out the mechanism. |
| The camera makes one 0.6-second trip in and one 0.6-second trip out. | The camera enters at 0.8-1.4 seconds, carrying the burning pellet with large flame tongues and glowing molecule dots, then steps into the existing inner layout with both result labels dim. Dots stand for emitters in the flame without a size or count claim; camera and electrons never move together. The panels, caption and bottom note have separate clear space. The blue panel is a different star for comparison. |
| Each molecule has two joined circles; its full name and formula share the second line of a two-line star title. | Readable molecule identity with a soft unoutlined flame glow, without a planetary model, an atom count for the flame or an absolute molecular scale. Only red names the shared rung levels and heat; blue keeps its flame glyph. |
| Both 300-pixel lower rungs align; all rungs are 6 pixels thick, the red gap is 80 pixels and the blue gap 160 pixels. | The relative gap explains the energy-color relationship without a measured energy scale or an exact wavelength label. |
| Electrons move in four separate 1.2-1.4-second beats (red 1.6-3.0 and 3.2-4.4; blue 6.1-7.5 and 7.7-8.9); packets follow in separate 1.4-second beats (red 4.5-5.9; blue 9.0-10.4). | Heat acts before the drop and no packet leaves during a lift. Shared 30-pixel mover electrons light amber during travel; shared mover result pills labelled light, filled coral red or saturated blue, travel about 253 pixels outward and light the existing red light or blue light result label on arrival. Only transient packets are unowned. |
| The caption lights after blue's packet finishes at 10.4 seconds; the inside result holds for 0.8 seconds, the camera departs at 11.2-11.8 and the outside burst then holds unchanged through 16 seconds (4.2 seconds). | No decorative end brightening. Huge numbers of simultaneous drops are represented sequentially, and the finished burst is the search picture. |


## What is the difference between baking soda and baking powder?

### Bibliography for this page

All sources below were opened on 19 December 2026.

- [B-NC] NC State University, Matt Shipman, 21 May 2014, updated 15 January 2026; read 19 December 2026: //news.ncsu.edu/2014/05/baking-soda-powder
- [B-USDA] USDA AMS National Organic Program, Calcium Acid Pyrophosphate technical report, 19 August 2010; read 19 December 2026: //www.ams.usda.gov/sites/default/files/media/Calcium%20Acid%20Pyrophosphate%20TR.pdf
- [B-ACS] American Chemical Society, ACS Axial, 3 August 2018; read 19 December 2026: //axial.acs.org/2018/08/03/the-science-of-baking-soda/
- [B-NDSU] NDSU Extension, Julie Garden-Robinson, 12 December 2013; read 19 December 2026: //www.ag.ndsu.edu/news/columns/prairie-fare/prairie-fare-add-to-the-levity-of-baking-with-these-tips
- [B-ILL] University of Illinois Extension, Jenna Smith, 6 December 2024; read 19 December 2026: //extension.illinois.edu/blogs/simply-nutritious-quick-and-delicious/2024-12-06-baking-soda-vs-baking-powder
- [B-IPM] Indiana Public Media, Indiana University, A Moment of Science, 16 September 2019; read 19 December 2026: //www.ipm.org/show/amomentofscience/2019-09-16/baking-with-carbon-dioxide
- [B-CID] USDA-authorized Commercial Item Description A-A-20094A, 4 December 1987, historical federal purchasing text via a mirror; read 19 December 2026: //condimentsrelatedproducts.emilspec.com/A-A-20094/index.html

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| B001 | Baking soda is one chemical, sodium bicarbonate, a base. | B-NC, B-ACS and B-ILL. Square grains stand for bicarbonate in wet batter, not a literal molecular structure. |
| B002 | With an acid from the recipe, such as buttermilk, yogurt or lemon juice, soda makes carbon dioxide almost immediately. | B-NC gives the timing and buttermilk and yogurt; B-ILL includes lemon juice. A contains its acid partner; no new acid is added in the oven. |
| B003 | Acid + sodium bicarbonate gives a salt + water + carbon dioxide. | B-USDA, 2010: HX + NaHCO3 → NaX + H2O + CO2; acid-base neutralization. Smaller hollow grey grains retain spent material separately beside their partners; the salt is generic. |
| B004 | Baking powder is soda plus its own dry acids and cornstarch; water alone starts it. | B-CID lists bicarbonate, acid-reacting materials and cornstarch. B-IPM says the powdered acid is inactive until water is added. Cornstarch keeps ingredients apart in the can; it is omitted from the drawing and never reacts. |
| B005 | Most US baking powder is double-acting: fast monocalcium phosphate acts when wet. | B-NC, updated January 2026; B-NDSU describes the two release times. Triangles stand for the fast acid. |
| B006 | Sodium aluminum sulfate or sodium acid pyrophosphate is the slow acid, acting when the batter is wet and hot. | B-NC, updated January 2026. Diamonds stay untouched through the bowl beat and move only after heat; no trigger temperature is asserted. This is a schematic US double-acting example. |
| B007 | Double-acting means two gas-release times, not twice the gas. | B-NC and B-NDSU. The strip counts bowl and oven releases; neither its spacing nor its marks measures gas amounts or shares. |
| B008 | Gas swells air bubbles already made by mixing; oven heat sets the batter. | B-NDSU describes expansion of mixing bubbles; B-NC describes liquid foam becoming solid foam. Exactly two 16-pixel mixing bubbles exist inside each opening batter, directly above its two meeting points; each meeting swells that bubble to 64 pixels across over about one second and lifts the soft top. No gas flies from dry grains into air. |
| B009 | Some early gas can escape before baking. | B-USDA describes gas loss during mixing and holding. Two existing A bubbles rise and open one after the other at two separate surface points during 3.6-4.8 and 4.8-6.0 seconds, while its top settles 15 design pixels; this is not a measured loss fraction. |
| B010 | Steam and thermal expansion also lift batter in the oven. | B-USDA distinguishes remaining leavening, dissolved carbon dioxide, steam and thermal expansion. A expands 14 design pixels with heat without another reaction or release; B gains a second 49-pixel lift as its slow acid reacts. Both finish with equal domes; schematic heights do not measure gas yields. |
| B011 | Soda and powder are not interchangeable; powder is soda diluted with its own acids and starch. | B-ILL and B-IPM explain noninterchangeability; B-CID gives the different composition. No substitution directions are supplied. |
| B012 | Classic or homemade powder uses cream of tartar; the US double-acting example uses the acids above. | B-ILL describes cream of tartar; B-NC and the historical B-CID name the commercial acids. Cream of tartar is text context only and is not drawn. |
| B013 | Heated without acid, soda gives only a little gas and typically a bitter taste. | B-ACS, 2018. No temperature is given. This separate situation is not the acid-containing A copy. |
| B014 | Cooks treat soda as about three to four times as strong as powder: a rule of thumb, not a measurement. | B-NDSU, 2013 gives four; B-ILL, 2024 describes divide-by-four and triple conversions. The qualified range is text context only; no amounts or conversion advice are drawn. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Same plain batter, two leavener settings, one clock. | A also has buttermilk as its acid; B uses milk and carries its acids in the powder. The comparison isolates release timing, not a controlled recipe or a prediction of finished height. |
| Two squares and two pointed drops in A; two squares, one fast-acid triangle and one slow-acid diamond in B. | Active grains are 52 design pixels tall; spent grains are hollow grey shapes 38 pixels tall. Two pair centres per pan are 240 pixels apart, with initial silhouette gaps about 40-45 pixels. Grains stay at least about 30 pixels below the batter edge and above the floor, following one quarter of the lift; B's slow pair waits through the bowl. Exactly two pre-existing bubbles sit directly above the meeting points. Four 40-pixel grain names have dark padded backings under their own grains within 20 pixels: soda, acid on A's second drop, fast acid and slow acid (fast and slow at exceptionally wide fonts). Grains, bubbles, distances, heights and time compression are schematic. |
| One acid approaches its soda at a time per copy; spent grains remain as separate hollow grey shapes. | A approaches run 0.6-1.8 and 1.8-2.8 seconds; adjacent bubbles swell at 1.8-2.8 and 2.8-3.6. B fast acid approaches at 0.6-1.8 and its bubble swells at 1.8-2.8; slow acid stays untouched until its 7.4-8.6 oven approach and 8.6-9.6 swelling. Products remain separately beside their partners. |
| Empty release slots and unlit heat bars exist at the opening. | Bowl marks fill amber; only B's oven mark and its count of two use coral. Both strips share the same bowl and oven positions; large counts count release times only. |
| Warm amber batter starts at y 368 inside outlined pans spanning y 190-530; brighter 40-pixel dashed starting-level ticks stay at y 372. Both finish above their ticks with equal darker domed crusts and hold at 13-16 seconds. | A rises 100 pixels in the bowl, settles 15, then expands 14 with oven heat; B rises 50 in the bowl, holds, then rises another 49 in the oven. Both finish 99 pixels above their starting level, with the same dome height. Two release times do not imply more gas or a taller result; all distances are schematic. The shared bottom note is authored at y 694. |


## What is the Maillard reaction?

### Bibliography for this page

All sources below were opened on 20 December 2026.

- [M-FR] USDA Agricultural Research Service, Mendel Friedman, March 1996; read 20 December 2026: //talcottlab.tamu.edu/wp-content/uploads/sites/108/2019/01/Food-Browning.pdf
- [M-HO] USDA Peoria, John E. Hodge, commentary dated 26 July 1978, published 1979; read 20 December 2026: //garfield.library.upenn.edu/classics1979/A1979HZ28200001.pdf
- [M-NC] NC State CALS, D'Lyn Ford, 1 July 2024; read 20 December 2026: //cals.ncsu.edu/news/the-science-of-steak-on-the-grill/
- [M-KS] Kansas State University Extension, 15 August 2022; read 20 December 2026: //www.k-state.edu/news/wild-west-district/articles/2022/08/the-maillard-reaction.html
- [M-EX] Exploratorium, Searing Steak, undated; read 20 December 2026: //www.exploratorium.edu/food/searing-steak
- [M-CA] Exploratorium, Science of Candy, undated; read 20 December 2026: //annex.exploratorium.edu/cooking/candy/caramels-story.html
- [M-ACT] Exploratorium, Smell the Maillard Reaction, undated; read 20 December 2026: //annex.exploratorium.edu/cooking/meat/activity-maillard.html
- [M-OS] OpenStax Chemistry 2e, 10.3 Phase Transitions, 14 February 2019; read 20 December 2026: //openstax.org/books/chemistry-2e/pages/10-3-phase-transitions
- [M-EH] El Hosry and colleagues, Foods, 26 May 2025; read 20 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC12154226/
- [M-HE] Hemmler and colleagues, Scientific Reports, 12 June 2017; read 20 December 2026: //pmc.ncbi.nlm.nih.gov/articles/PMC5468300/

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| M001 | Maillard browning begins with a reducing sugar's reactive carbonyl end joining an amino group of an amino acid or protein. | M-FR, M-HO and M-EH. The two large pieces stand for different reactants; sugar alone never makes the depicted brown products. |
| M002 | The joined product rearranges: the Amadori rearrangement. | M-FR and M-HO, supported by M-EH. One marked join shifts down without separating; the shapes are not real structures. |
| M003 | Products break apart and recombine in many branches into hundreds of aroma and flavor compounds and brown pigments called melanoidins. | M-FR, M-HO, M-EH and M-ACT. Three different aroma silhouettes and three linked brown products stand for many kinds; their counts are schematic. |
| M004 | A wet surface stays near about 100 °C (212 °F) at normal pressure while its water boils away; it stays pale in this cooking example. | M-EX, M-NC and M-OS. The temperature first rises, then holds while three water curls leave. This explains suppression of fast cooking-style browning, not absence of all lower-temperature reaction. |
| M005 | After surface drying, temperature rises and browning becomes fast around 140 °C (280-285 °F). | M-EX and M-KS, 2022. The drawing uses about 140 °C (285 °F), then reads above 140 degrees Celsius while its bar keeps climbing and the crust deepens through four visible color stages. No hard temperature switch or universal cooking time is asserted. |
| M006 | The schematic inside remains wet and pale, below 100 °C. | Reasoning from the water constraint in M004 and M-NC's distinction between outside and inside; no measured interior temperature is supplied by these sources. This is the example's condition, not a claim about every food interior. |
| M007 | The ribose-and-glycine lab model produced over 300 intermediates after ten hours. | M-HE, 2017; the original experiment used just these two reactants. This is a lab observation, not a count, duration or speed prediction for the food drawing. |
| M008 | French chemist Louis-Camille Maillard described the reaction in 1912. | M-FR, 1996, with M-NC and M-EH. |
| M009 | Hodge's 1953 scheme at the USDA laboratory in Peoria mapped the branching chemistry. | M-HO, his own commentary dated 1978 and published 1979. The 1953 paper itself was not opened; attribution is through the later account. |
| M010 | Maillard chemistry also runs slowly at lower temperatures; 140 °C is a speed-up, not an on-switch. | M-EH, 2025; M-FR; M-CA. The faint first brown precedes the faster color changes. Neither drawing time nor color intensity is measured. |
| M011 | Caramels brown by sugar reacting with milk protein at 245 °F (118 °C). | M-CA, undated, paired with M-EH's lower-temperature statement. Text context, not a recipe or a temperature target. |
| M012 | Caramelization is sugar heated alone, a different reaction; table sugar caramelizes around 160-170 °C. | M-KS, 2022, gives around 160 °C for sucrose; M-CA gives 170 °C for pure sugar. The range preserves the difference between sources and applies to table sugar. |
| M013 | Searing does not seal in juices or create a barrier to water. | M-EX: water is lost during searing. The open cut edge stays pale; the thickening top crust does not wrap the open cut face as a sealed shell. |
| M014 | Hotter conditions and a drying surface accelerate the depicted cooking-style browning. | M-EH, M-NC, M-EX and M-KS. The picture simplifies a branching reaction network to one sugar and one amino-acid example; dryness is not a claim that an absolutely dry material always reacts fastest. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| All parts are present in the calm opening; a wide cut-away food sits on a pan, with a permanently visible surface window. | Food is labelled example. The inside remains pale and wet. A short leader connects the close-up to the surface; there is no camera trip, flame, char or sealing barrier. |
| Temperature is a 60-pixel changing readout with a matching gauge. | The opening 21 °C is an illustrative starting value, not a sourced food measurement. About 100 °C (212 °F) and about 140 °C (285 °F) are approximate surface temperatures at normal pressure. After about 140 degrees the readout says above 140 degrees Celsius and the bar keeps creeping upward through the join and product changes. The gauge has no time, numerical upper endpoint or heating-rate scale. |
| One retained water curl leaves at a time while the film thins; the readout holds near 100 °C. | Heating and evaporation are consecutive teaching steps. Each curl rises from the 14-pixel film to about 60 pixels tall; all uncoil into still two-pixel vapor traces as the last water leaves. No further steam is emitted. A one-pixel dry surface trace remains. |
| Sugar and amino-acid bodies have distinct large silhouettes and marked reactive ends. | Schematic pieces, not real structures, molecular sizes or atom counts. Six visible 36-pixel product sub-pieces begin inside 110-116-pixel reactant bodies. Three detach upward as aroma molecules; three detach downward and link as brown melanoidins on the surface. The connected body outlines retain the label sugar + amino acid, joined. Opening bonds stay within their respective reactants. |
| Amber marks each active mechanism; coral marks only the final crust. | A faint tan begins during the approach to about 140 degrees at 6.2 seconds, then deepens with aroma and pigment separation and two faster steps. The front crust grows from 8 to 32 pixels; the broad top plane changes with it. The pink-beige wet inside stays unchanged. Colors and thickness are schematic palette mixtures, not measured shades or distances. |
| Sixteen seconds with a final hold from about 13.4 seconds. | Teaching time is compressed and does not predict reaction time. Labels name the current stage. Shared annotations alone respond to labels:false; ordinary words and readouts remain. |


## How does rust form?

### Bibliography for this page

All sources below were opened on 21 December 2026.

- [R-OS] OpenStax Chemistry 2e, 17.6 Corrosion, 14 February 2019; read 21 December 2026: //openstax.org/books/chemistry-2e/pages/17-6-corrosion
- [R-EV] U. R. Evans, Cambridge Philosophical Society 22(1), pages 54-55, 1924, publisher extract only; read 21 December 2026: //www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/mechanism-of-the-rusting-of-iron/05E428ACD21A5A09A5F8DD2E240D990C
- [R-BR] Chemistry LibreTexts, Brown and colleagues, The Central Science, 20.8 Corrosion, undated; read 21 December 2026: //chem.libretexts.org/Bookshelves/General_Chemistry/Map%3A_Chemistry_-_The_Central_Science_(Brown_et_al.)/20%3A_Electrochemistry/20.08%3A_Corrosion
- [R-HP] HyperPhysics, R. Nave, Georgia State University, Corrosion as an Electrochemical Process, undated; read 21 December 2026: //hyperphysics.gsu.edu/hbase/Chemical/corrosion.html
- [R-CP] Chemistry LibreTexts, ChemPRIME, Moore and colleagues, 22.7 Corrosion, undated; read 21 December 2026: //chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/22:_Metals/22.07:_Corrosion
- [R-IC] Chemistry LibreTexts, Introductory Chemistry, 16.8 Corrosion, 19 July 2022; read 21 December 2026: //chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(LibreTexts)/16%3A_Oxidation_and_Reduction/16.08%3A_Corrosion-_Undesirable_Redox_Reactions
- [R-RSC] Royal Society of Chemistry and Nuffield Foundation, What causes iron to rust?, undated; read 21 December 2026: //edu.rsc.org/experiments/what-causes-iron-to-rust/434.article
- [R-CG] Chemguide, Jim Clark, The rusting of iron, 2020; read 21 December 2026: //www.chemguide.co.uk/14to16/metals/rusting.html
- [R-EI] Euro Inox, What is stainless steel?, undated, citing EN 10088-2 of 2005; read 21 December 2026: //www.edelstahl-rostfrei.de/downloads/iser/What_is_Stainless_Steel_EN.pdf

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| R001 | Rusting iron needs both water and oxygen. | R-OS, R-BR and R-RSC. The classroom comparison excludes water or excludes oxygen and finds no rust; the drawing shows both together. |
| R002 | A water drop on iron becomes a small electrical cell. | R-HP. The cut-away connects two separated reaction sites through one iron plate and one water drop. |
| R003 | Iron is lost in the oxygen-poor middle and leaves as Fe2+, giving up two electrons: Fe(s) → Fe2+(aq) + 2e−. | R-OS, R-EV, R-CP and R-HP. One large iron carrier rises from the surface and a shallow pit opens at its old position. Iron does not leave as Fe3+ or as rust. |
| R004 | Electrons travel through the metal; in the water, ions carry charge. | R-BR and R-HP. The complete 104 by 90 pixel electron carrier fits inside the 130-pixel plate, below the pit, without clipping. It crosses the metal at full size and docks below oxygen; only the final 0.3 seconds consume it at the interface. No electron travels through water. |
| R005 | Oxygen reaches the thin edge and takes electrons there, making hydroxide with water: ½O2 + H2O + 2e− → 2OH−. | R-EV and R-IC, with the equivalent doubled form in R-HP. This halved neutral-water cathode reaction matches the two electrons from one Fe. The O2 and OH− labels are species tokens representing many particles, not a balanced molecular count. |
| R006 | Fe2+ and OH− move in the water and meet to form iron(II) hydroxide: Fe2+(aq) + 2OH−(aq) → Fe(OH)2(s). | R-HP and R-EV. The two ion carriers move in sequence to one meeting region; one of each kind represents many, not a one-to-one reacting ratio. |
| R007 | More oxygen turns the iron(II) product into rust, hydrated iron(III) oxide, Fe2O3·xH2O, with variable water content. | R-OS, R-BR, R-HP and R-CG. R-OS gives 4Fe2+(aq) + O2(g) + (4+2x)H2O(l) → 2Fe2O3·xH2O(s) + 8H+(aq). The drawing combines precipitation and subsequent oxidation into one brown product; it does not animate the extra oxygen separately. Real rust is a mixture of iron oxides and oxyhydroxides, simplified to one hydrated product with no mineral names. |
| R008 | Rust forms away from the iron loss, where the two ion streams meet between the middle and the edge; the outermost ring stays clear. | R-EV, R-CP, R-BR and R-HP. Sources describe a membrane inside a clear ring or a deposit near the edge; no exact band radius is claimed. The rust patch never covers the bare middle pit or reaches the very rim. |
| R009 | Salt water speeds rusting because dissolved ions make the water conduct; salt is not an ingredient of rust. | R-CP, R-IC, R-HP and R-CG. The water is labelled salt water. No salt carrier joins the brown product and no salt appears in its formula. |
| R010 | Rust is porous and flaky and does not form a protective layer. | R-OS, R-BR and R-CG. Separate irregular flakes and broad gaps keep the brown patch visibly open rather than a sealed skin. |
| R011 | Aluminum and stainless steel instead have thin protective oxide films. | R-BR, R-CG, R-OS and R-EI. Text context only; neither metal is depicted. This describes corrosion resistance, not immunity to corrosion. |
| R012 | Stainless steel contains at least about 10.5% chromium by the European definition. | R-EI, undated, citing EN 10088-2 of 2005. This is the quoted compositional definition, not a universal threshold for immunity or a direct reading of the standard. No film thickness is claimed. |
| R013 | U. R. Evans described the drop cell in the 1920s. | R-EV, publisher extract dated 1924. The decade avoids a discrepancy with a later account giving 1925; the full original paper was not accessible. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Calm opening: a large drop, iron plate, oxygen in air and iron on the surface; electrons initially lie behind the iron carrier. | All story objects exist in their start states. The pit starts at zero depth; the rust starts at zero width, without an outline. No sealed layer or decorative particles are added. |
| Large species carriers with 36-pixel labels Fe, Fe2+, 2e−, O2 and OH−. | A carrier stands for many particles. The two electrons match the written half-reactions, while one hydroxide carrier stands for many hydroxide ions. Carriers are unowned shared Flow ink, never advertised as selectable parts. |
| Middle pit, meeting patch and clear right rim occupy visibly separate regions. | The side cut-away stands for the radial drop geometry; the drawing shows one side of the outward ion meeting process. Positions, depths, distances and particle sizes are not measurements. |
| One carrier moves at a time until the two ions merge; the pit opens as the iron leaves, and the brown product grows out of the meeting region. | The departure and pit are one loss event. The full electron carrier docks below oxygen; only the last 0.3 seconds consume it below the interface, in the same beat oxygen becomes hydroxide. The hydroxide then rises. The two ion carriers converge and are absorbed with their labels as the porous patch grows to 280 by 125 pixels. |
| Amber marks the current mechanism; coral marks only the rust patch and its name. | Brown is a palette mixture, not a measured shade. Water and air differ in fill and a clear boundary; the electron journey stays below that boundary inside metal. |
| Not to scale; salt makes water conduct and speeds rusting. | The one-line bottom note is centred at y 694, below the 130-pixel plate spanning y 530-660. It says Not to scale. Salt helps the water carry charge, so iron rusts faster. Its shorter equivalent says Not to scale. Salt water carries charge, so iron rusts faster. Exceptionally wide fonts use Not to scale. Salt water speeds rusting. All use 36 pixels. No physical rusting time, humidity, voltage, volume factor or rate is shown. |
| Sixteen seconds, followed by a still final result from 13.4 seconds. | Playback is teaching order, not physical time. The final frame retains the drop, bare pit, a single large porous patch and clear outer rim. Ion carriers and their labels are absorbed; rust alone names the product at 40 pixels on a short leader ending inside the upper flake. labels:false hides only title, stage and note. |


## How do glow sticks work?

### Bibliography for this page

The supplied research record reports these sources opened on 24 December 2026.

- [G-CI] Ciscato and colleagues, ARKIVOC 2012 (iii), pages 391-430, 2012; read 24 December 2026: //dx.doi.org/10.3998/ark.5550190.0013.328
- [G-PA] US patent 3,576,987, filed 1968, issued 1971; read 24 December 2026: //patents.google.com/patent/US3576987A/en
- [G-UW] University of Washington Chemistry, Kinetics of Light Sticks, undated; read 24 December 2026: //chem.washington.edu/lecture-demos/kinetics-light-sticks
- [G-PU] Purdue University Chemistry, demonstration 5.8, undated; read 24 December 2026, observations only: //chemed.chem.purdue.edu/genchem/demosheets/5.8.html

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| G001 | A glow stick keeps two liquids apart, one inside a thin breakable tube, often glass, inside a bendy plastic tube containing the other. | G-PA describes the flexible outer tube and rigid inner container, such as glass. Two tubes hold two liquids; dye is dissolved in one liquid. |
| G002 | Bending breaks the inner tube while the outer plastic stays whole, allowing the liquids to mix. Nothing glows until they meet. | G-PA construction and bending description; G-UW reaction. The cut-away outer sleeve bends continuously; only the inner glass gains broken edges. |
| G003 | In the design drawn here, hydrogen peroxide is in the glass; oxalate ester and dye are together in the outer liquid. | G-UW. G-PA gives an arrangement with the liquids the other way around. The page describes one design, without claiming a universal arrangement. |
| G004 | Peroxide and oxalate ester react and make a short-lived high-energy substance. | G-CI and G-UW. Large labelled reactant tokens meet, then merge into one plain token with an amber energy edge; no flash or light comes from their meeting. |
| G005 | The high-energy substance passes energy to the dye. | G-CI. A retained amber edge travels from the new product to the dye; the source turns dull. This is a teaching symbol for energy exchange, not a moving shell or a literal substance structure. |
| G006 | The dye gives off light and sets its color. | G-CI discusses the dye's excited state and fluorescence. Only the dye lights and emits rays in the close-up, after the amber energy edge has arrived. Teal light is a shared palette convention. |
| G007 | The glow fades as ingredients are used up. | G-CI and the rate explanation in G-UW. Text only: the finished stick holds its glow through the end of playback instead of showing exhaustion. |
| G008 | In a classroom demonstration the stick in ice water was faintest but lasted longest. Cold slows the reaction; it does not recharge the stick. | G-PU supplies the observation only; G-UW supplies the collision-energy rate explanation. No measured lifetime or universal temperature multiplier is claimed. Recharging does not follow from slowing consumption. |
| G009 | In 2012 the exact high-energy substance structure was still not known, although chemists had a likely candidate. | G-CI conclusions. The dated statement does not claim a present-day resolution. All depicted shapes are plain word tokens, not molecular structures. |
| G010 | The dye appears to give up an electron and get one back during the energy handover. | G-CI. Text qualifies the mechanism with seems; the drawing simplifies electron exchange to one travelling amber energy edge. |
| G011 | A real stick has a huge number of reactions; the close-up shows one. Light spreads along the mixed liquid. | G-CI reaction and G-PA liquid mixing. One event stands for many. The spreading fill is schematic mixing and emission, not a measured light front or an optical wave travelling along the stick. |
| G012 | The picture is schematic and not to scale; only the inner container breaks and light leaves the dye rather than burning material. | G-PA, G-CI and G-UW. Geometry, token counts, liquid colors, energy edges and the sixteen-second teaching clock are conventions. No flame, spark, heat symbol or molecular structure is depicted. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| A calm, unlit stick fills the opening, with plastic and thin glass labels beside their tubes. | The outer liquid is dull grey-teal; inner peroxide liquid is muted pale blue. Neither liquid is light teal. The whole plastic sleeve bends as the inner glass splits near the middle. |
| One direct shared Zoom goes into the crack and returns to the same bent stick. | Both liquids and the peroxide, ester and dye tokens fill the close-up from its first full frame. They exist inside the opening device; zoom exposes them. No extra tube or separate dye liquid is introduced. |
| The peroxide carrier is 280 by 160 pixels, ester is 200 by 160, and dye is 180 across; words are 36 pixels. | Plain silhouettes distinguish the reacting pair from the round dye. Two touching bodies merge into one 340 by 180 product, marked used up once its energy has left; no atom, bond, ratio or proven intermediate shape is claimed. Transient reactant, product and energy ink is unowned and is not advertised as a permanent selectable part. |
| Blue liquid carries peroxide to a waiting ester; then the pair merge, then an amber edge reaches dye, then teal light leaves dye. | Fluid motion and its carried token are one mixing event. The amber edge is energy, never light, and says energy while it travels. During transfer the source is dull and unlabelled, then reads used up; the amber edge uncoils above the token words and closes around dye. Dye emission alone creates radial light rays. |
| The first light teal is drawn only after 8.6 seconds, after the complete amber edge reaches dye at 8.6. | The close-up freezes during the camera return. Only the middle of the outside stick is lit at 10.4-11.0; the filled liquid spreads both ways at 11.0-13.2, then holds through 16.0. No light is drawn before mixing or by the reactant meeting. |
| Title at the upper left, one current amber stage line, and a one-line schematic note. | Shared annotations alone hide with labels:false. Depicted token words remain. Exceptionally wide font metrics shorten the bottom note to Schematic. Tokens, not real molecules. at the same 36-pixel size. All other colors derive from the shared palette. |
