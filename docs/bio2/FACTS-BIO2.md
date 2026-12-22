# FACTS: evolution, genetics and ecosystems asset pack

For Claude's review of `scenes/_assets-bio2.js`, frames 0–17. This is a claim
ledger for reusable diagrams, not narration. Options and exact calls are in
`ASSETS-BIO2.md`.

**Evidence status:** No network or external files were consulted for this task,
as required by `brief.md`. The textbook bases below identify standard treatments
of the subjects, from established knowledge; the editions were **not reopened or
page-verified here**. These are paraphrases, not quotations. Calculable example
ratios, scale calibrations and selected structural invariants are checked by
`scripts/check_bio2.cjs`. Scientific editorial review and all visual review
remain pending. No claim of an exhaustive literature review is made.

## Textbook bases

- **B — Campbell Biology**, Urry et al., 12th edition (2021): *The Cell Cycle*;
  *Meiosis and Sexual Life Cycles*; *Mendel and the Gene Idea*; *Descent with
  Modification*; *The Evolution of Populations*; *Phylogeny and the Tree of Life*;
  *Bacteria and Archaea*; *Viruses*; *Fungi*; *The Immune System*; *Community
  Ecology*; *Ecosystems and Restoration Ecology*. Chapter titles are topic
  locators, not page-level citations.
- **O — OpenStax Biology 2e**, Clark, Douglas and Choi (2018): sections on
  natural selection, population evolution, phylogenies, Mendelian inheritance,
  meiosis, prokaryotes, viruses, fungi, adaptive immunity and ecosystem energy.
  Named as an accessible corroborating textbook; not downloaded or checked here.
- **E — Evolution**, Futuyma and Kirkpatrick, 4th edition (2017): natural
  selection, genetic variation, phylogenetic inference and human evolution.
- **M — Brock Biology of Microorganisms**, Madigan et al., 16th edition (2021):
  microbial cell organization and size, viruses, eukaryotic microbes and microbial
  evolution. Specific model dimensions below are illustrative choices within
  ordinary examples, not measurements attributed to this book.
- **I — Janeway's Immunobiology**, Murphy and Weaver, 9th edition (2017):
  antigen recognition, presentation, lymphocyte activation, effector mechanisms,
  immunological memory and vaccination.

## General visual and numerical conventions

| Visible feature / claim | Basis and explicit limits |
|---|---|
| Navy ground; teal/blue structures; amber transfer marks; coral emphasis; light/dark beetles | **Simplified:** kit colour conventions. These are not measured colours. Teal/blue chromosome colours track parental ancestry, not allele dominance. Coral bacteria markings encode resistance, not a visible natural pigment. |
| Rounded organisms, cells and arrows; blinking/ringing emphasis; swaying legs, cytoplasmic dots and floating antibodies | **Simplified:** readable symbols and attention cues. Motion has no calibrated speed; outlines, spacing, numbers of granules and subdivisions are illustrative. No direction or rate of real diffusion is inferred. |
| Growth with `p`; stages shown side by side | **Simplified:** drawing-on is presentation, not biological development. Explicit stage options reveal explanation steps. Adjacent panels need not represent the same individuals or equal times. |
| Cell, chromatid and organism counts | Counts in the small teaching models are exact for the displayed example, not sample measurements. Mitosis/meiosis chromosome counts are biological invariants of the stated 2n=4 model. |
| Scale bars | All bars and bodies share the same view transform. Calibrations apply to fully built bodies, not internal parts, spikes, letters or transient entrance overshoot. Only microbe views have physical scales. Bacterium, virus and fungus views have **different magnifications**. |
| Labels at 36 px or larger | Layout intent at 1280×720, not proof of readability after rendering or downscaling. Approximate text-box checks do not establish actual font metrics. |

## Frames 0–1: natural selection, step by step

| On screen | Claim / basis / simplification |
|---|---|
| **Natural selection**; **Heritable colour variation in a hypothetical beetle population**; **1 Variation**; six light and six dark beetles | B/O/E, heritable variation is a prerequisite for an evolutionary response to selection. **Simplified:** fictitious beetles, fixed heritable variants, no specified gene or dominance relationship. Each icon has six legs, a divided wing-cover symbol and antennae; no species anatomy is claimed. |
| **2 Selection**, **2 light : 6 dark**, four crosses; **Dark beetles survive better here** | B/O/E, a heritable variant can confer greater survival in a particular environment. Initial counts 6:6 become survivors 2:6. **Simplified:** assigned differential survival, not observed predation or measured camouflage. Crosses mean losses; they are not new dark individuals. Reproductive success, not survival alone, ultimately determines selection. |
| **3 Inheritance**, **3 light : 9 dark**; **offspring inherit colour** | B/O/E, offspring inherit genetic variation from parents. **Simplified:** reproduction restores the illustrated population to twelve with the survivor phenotype proportion. No literal parentage graph, mating system, Mendelian locus, drift or sampling distribution is modeled. The next panel contains offspring, not survivors changing colour. |
| **4 Over time**, **1 light : 11 dark**; **Illustrative counts; generations replace one another. No recolouring.** | B/O/E, repeated differential reproduction can change a population's composition over generations. **Simplified:** the last ratio is an illustrative later outcome, not a calculation from one generation, a guaranteed fixation trajectory or a fixed number of generations. |
| Panel arrows run variation → selection → inheritance → time | Selection acts on existing variation; inheritance transmits it to subsequent generations. These are conceptual components, not a claim that inheritance happens only after selection in every organism's life cycle. |

## Frames 2–3: phylogenetic trees

| On screen | Claim / basis / simplification |
|---|---|
| **Reading a phylogenetic tree**; **Read relatedness from shared branching points**; **Nodes = common ancestors** | B/O/E, internal nodes in a rooted phylogeny denote inferred common ancestral lineages. A more recent shared ancestor establishes closer relationship; graphic proximity or left/right tip order does not. **Simplified:** nodes are lineage divergences, not necessarily a known single fossil individual. |
| **Gorillas**, **Humans**, **Chimpanzees**; human/chimp node annotated **Shared ancestor / about 6-7 million years ago** | B/E, humans and chimpanzees share a more recent ancestor than either does with gorillas. Human–chimp divergence is commonly summarized near this interval. **Approximate / editorial check:** 6–7 Ma is the brief's requested broad teaching estimate, not an exact dating result; estimates vary with fossil constraints, molecular models and definitions of divergence. Do not turn this into a precise date. |
| **Humans did not descend from living chimps. Branch lengths: schematic.** | B/O/E, humans and living chimpanzees represent surviving branches, neither a living ancestral population of the other. **Simplified:** bonobos and other apes are omitted. No branch length is a time scale or a distance in genetic change. |
| **Birds are living theropod dinosaurs**; **Crocodilians**, **Triceratops**, **T. rex**, **Birds** | B/E, birds are nested within theropod Dinosauria; crocodilians are archosaurs outside dinosaurs. Triceratops is an ornithischian dinosaur; T. rex a non-avian theropod. **Simplified:** many intervening lineages are pruned. T. rex and birds sharing the displayed theropod node does not claim they are immediate sister species in the full tree. |
| Shaded **Dinosaurs** clade; **Dinosaur ancestor**, **Theropod ancestor** | B/O/E, a clade includes an ancestor and its descendants; birds belong inside the dinosaur clade. Callout dots mark internal branching points. **Simplified:** shading is a membership aid, not a fossil age band. |
| **Pruned tree; extinct tips end at death. Branch lengths are schematic.** | B/O/E, extinct species do not extend to the present. **Simplified:** displayed tip x positions have no chronology. Triceratops and T. rex tips are not being drawn as still living. |

## Frames 4–5: Mendelian genetics

| On screen | Claim / basis / simplification |
|---|---|
| **Dominant and recessive alleles**; **Aa × Aa**; **Expected probabilities, not a guaranteed litter** | B/O, Mendelian segregation. One A and one a allele per heterozygous diploid parent; gametes each receive one. **Model assumptions:** equal gamete probabilities, random fertilization and equal viability. Offspring samples fluctuate. |
| Gamete headings **A**, **a**; cells **AA**, **Aa**, **Aa**, **aa**; **Genotypes: AA 1/4, Aa 2/4, aa 1/4** | Enumerating the four equally likely outcomes yields 1:2:1. Verified arithmetically. Allele case is notation, not physical size. |
| **A is dominant / AA and Aa show its trait**; **a is recessive / aa shows its trait**; **Trait ratio 3:1** | B/O, complete dominance for the modeled trait. The three A-containing genotypes show one phenotype, aa the other. **Simplified:** no penetrance, environmental influence, incomplete dominance or codominance. Recessive alleles persist in heterozygotes; they are not removed or destroyed. |
| **Dominant does not mean better, stronger or more common.** | B/O, dominance describes the heterozygote phenotype, not fitness, allele frequency, expression strength or moral value. |
| **A two-gene Punnett square**, **AaBb × AaBb**; headings **AB**, **Ab**, **aB**, **ab** | B/O, independent assortment of the two modeled loci yields four equiprobable gamete types per double heterozygote. **Assumption:** no effective linkage between the loci; not every two-gene cross has these probabilities. |
| Sixteen computed genotypes; **A_B_ 9/16**, **A_bb 3/16**, **aaB_ 3/16**, **aabb 1/16**; **Two dominant traits** | B/O, complete dominance at both loci without epistasis gives the expected 9:3:3:1 phenotype ratio. Cells are generated from their gametes, not hand-entered. The phenotype classes mean A-dominant & B-dominant; A-dominant & b-recessive; a-recessive & B-dominant; both recessive, respectively. |
| **_ = either allele**; **Complete dominance at both loci; independent assortment.** | Standard genotype shorthand: A_ includes AA and Aa, B_ includes BB and Bb. It is not a missing chromosome or an unknown new allele. |
| Optional other valid crosses | The same gamete combination rules apply under the stated assumptions. Homozygous gamete slots repeat; each slot remains equally weighted. Numeric claims update with the cross. Unsupported input falls back only in drawing; computational APIs validate. |

## Frames 6–7: meiosis versus mitosis, crossing over

| On screen | Claim / basis / simplification |
|---|---|
| **Mitosis and meiosis**; **One DNA replication precedes each pathway; model: 2n = 4** | B/O, predivision S phase duplicates DNA; replication doubles chromatids, not the chromosome count defined by centromeres. **Simplified:** both starting cells are already replicated; no S phase or uncondensed chromatin is animated. This is a model organism, not the human 2n=46 complement. |
| X-shaped symbols of two lengths, paired teal/blue; centre dots | Each X stands for a replicated chromosome with two sister chromatids joined at a centromere. Matching lengths mark homologous pairs. **Simplified:** centromeres, arms and condensation are schematic; parent-of-origin colour is not a phenotype or a dominant/recessive marker. |
| **Mitosis**, **Sisters separate**, **2 diploid cells: 2n = 4**; two cells with four rods each | B/O, a normal mitosis followed by cytokinesis preserves ploidy, separating sister chromatids into daughter cells. Each daughter has both homologs of each of two pairs. **Simplified:** no mutation, nondisjunction, spindle, tissue context or unequal cytoplasm division. |
| **Meiosis**, **I: homologs**; two cells with two X chromosomes each | B/O, homologous chromosomes segregate in meiosis I; each product is haploid but its chromosomes remain replicated. One assortment arrangement is shown; many possible arrangements exist. |
| **II: sisters**, **4 haploid cells: n = 2**; four cells with two rods each; **No replication / between I and II** | B/O, sisters separate in meiosis II without intervening DNA replication. **Simplified:** four symmetric products are a generic diagram, not the unequal viable products/polar bodies of animal oogenesis. Bracketed pairs are products of one meiosis-I cell, not a chain in which one daughter divides into the next. |
| **Crossing over in prophase I**; **Matching segments exchange between non-sister chromatids** | B/O, homologous recombination in paired replicated homologs can exchange corresponding DNA regions between chromatids from different homologs. Sisters derive from replication of one homolog; the two selected inner chromatids here are non-sisters. |
| **One homolog**, **Its partner**, two labels **Two sister chromatids**; **Recombined / chromatid** | One pair contains four chromatids; a single depicted reciprocal event leaves two recombinant chromatids and two unchanged. Ancestry at each segment is conserved across the four products. The drawn small connectors denote sister association at centromeres. |
| **One pair enlarged; two of four chromatids exchange in this example.**; **Separated for clarity; actual exchange occurs in paired homologs.** | **Simplified:** equal distal blocks move between spaced rods to make reciprocal exchange visible. Real DNA is not a detachable macroscopic rod; homologs synapse and recombination uses molecular breakage/repair. Chiasmata, synaptonemal complexes, interference, multiple crossovers and molecular details are omitted. |

## Frames 8–9: ecosystems

| On screen | Claim / basis / simplification |
|---|---|
| **A food web connects feeding paths**; **Arrows point from food to consumer** | B/O, a food web combines feeding relationships; arrows conventionally follow energy/material transfer from resource to consumer. Dots moving with the arrows are symbolic energy transfer, not moving prey bodies or literal photons. |
| **Grass → Grasshopper → Frog → Snake → Hawk** and **Grass → Rabbit → Hawk** | B/O, plausible selected terrestrial feeding paths. **Simplified:** generic organisms, not species, a single verified locality or universal diets. Different frogs, snakes and hawks have different prey. The rabbit–hawk link is routed above the other nodes for legibility, not because that interaction happens at a different time. |
| **Selected links only; decomposers and many other feeding paths omitted.** | B/O, real webs include far more taxa, omnivory, detrital pathways and seasonal interactions. Omitting decomposers does not mean decomposition is absent from the ecosystem. |
| **Energy available declines up the food chain**; **Example production: kJ / m² / year** | B/O, energy transferred as biomass production becomes smaller at successive trophic levels; energy is dissipated, unlike recycled material. Values are area- and time-normalized production, not organism counts, standing biomass or energy content per individual. |
| **Producers**, **Primary consumers**, **Secondary consumers**, **Tertiary consumers** | B/O, successive trophic roles. **Simplified:** discrete trophic levels, no omnivory or alternative feeding paths. Producer input here begins as net production available to this model, not total incident sunlight or gross photosynthesis. |
| **10,000**, **1,000**, **100**, **10**; **≈ 10% transferred per level** | Textbook approximation for trophic transfer efficiency. Each displayed value equals the preceding one × 0.1. **Illustrative:** chosen example, not empirical measurements or a universal 10% rule. Efficiencies vary substantially among systems and pathways. Caller-supplied efficiency changes numbers; it does not become an empirical estimate. |
| **Efficiency varies; heat and uneaten material leave this feeding path.** | B/O, respiration dissipates energy as heat; unconsumed or unassimilated material may enter detrital pathways. The remaining 90% is **not all heat**, is not all destroyed, and is not passed to the next depicted consumer level. |
| Four narrowing rounded bands; **Band widths are schematic** | **Simplified:** band widths are intentionally schematic, not proportional to the 10:1 numerical differences. Read values, not areas, for quantitative comparisons. |

## Frame 10: bacterial cutaway

| On screen | Claim / basis / simplification |
|---|---|
| **A bacterium: a prokaryotic cell**; **Illustrative rod, 2 µm long; a simplified cutaway** | B/O/M, bacteria have prokaryotic organization and many are micrometre-scale rods. **Illustrative:** a 2 µm-long body is a plausible example, not a mean or species measurement; shapes and sizes vary widely. |
| **Cell wall**, **Membrane**, **Cytoplasm** | B/O/M, many bacteria have a wall outside a cytoplasmic membrane surrounding cytoplasm. **Simplified:** no Gram-positive/negative distinction, periplasm, capsule or outer membrane; some bacteria lack walls. Nested rounded contours stand for boundaries, not measured thicknesses. |
| **Nucleoid / DNA; no nucleus** | B/O/M, the bacterial chromosome occupies a nucleoid region without a membrane-bounded nucleus. **Simplified:** a closed wavy loop stands for one circular chromosome; not all bacterial genomes are single or circular. The nucleoid is not a membrane-enclosed organelle. |
| **Ribosomes** | B/O/M, bacterial ribosomes synthesize proteins. Dots are massively enlarged, few and schematic; they are not a measured 70S structure or real count. |
| **Plasmid / optional DNA ring** | B/O/M, bacteria may carry extrachromosomal plasmids, often circular DNA. **Simplified:** one visible ring; not every bacterium carries one, not all plasmids are circular, and no specific gene content is implied. `plasmid:false` removes it. |
| **1 µm** scale bar | Defined calibration: body 480 design units / 2 µm = bar 240 units / 1 µm. One micrometre is 1,000 nm. This is a drawing calibration, not microscope data. |
| **Parts enlarged; envelope types vary. Colours are symbolic.** | Internal molecule and particle sizes, spacing, relative wall thickness, motion and colours are deliberate simplifications. Flagella/pili and many cell components are omitted. |

## Frame 11: virion

| On screen | Claim / basis / simplification |
|---|---|
| **A virus particle**; **Conceptual cutaway; 100 nm body diameter (excluding spikes)** | B/O/M, many virions are nanometre-scale particles. **Illustrative:** one 100 nm example, not the size of all viruses. Body refers to the envelope boundary when present or capsid in the non-enveloped variant. |
| **Lipid envelope / only some viruses**; **Surface proteins** | B/O/M, some virions have a host-derived lipid membrane with viral surface proteins. **Simplified:** two concentric contours and evenly spaced spikes; no particular viral glycoprotein, spike number or bilayer thickness is claimed. Non-enveloped option omits those features. |
| **Capsid / protein shell** | B/O/M, a capsid is a protein coat associated with protection/packaging of the viral genome. **Simplified:** polygon in section with seams, not a measured icosahedron, helical nucleocapsid or universal spatial layout. |
| **RNA genome**; optional **DNA genome** | B/O/M, viral genomes use RNA or DNA depending on the virus. **Simplified:** one wavy strand (RNA example) or paired wavy strands (DNA example), not base sequence, strand count generalizations or complete genome segmentation. Some RNA viruses have double-stranded genomes and some DNA viruses have single-stranded genomes. |
| **50 nm** scale bar | Body 320 units / 100 nm = bar 160 units / 50 nm. Spikes and internal parts are excluded from this body calibration. This is a different magnification from the bacterium view. |
| **Viruses need host cells to reproduce; sizes and structures vary.** | B/O/M, viruses depend on host cell machinery for replication. The picture is a particle, not a cellular organism. It makes no assertion about whether viruses qualify as living under a particular definition. |

## Frames 12–13: fungal examples

| On screen | Claim / basis / simplification |
|---|---|
| **Fungi are eukaryotes**; **Budding yeast: a single-celled fungus** | B/O/M, fungi are eukaryotic; yeasts are unicellular growth forms, many of which reproduce by budding. **Simplified:** one generic budding yeast; not all yeasts bud, and the full fungal life cycle is not shown. |
| **Cell wall**, **Nucleus**, **Growing bud**, **Vacuole** | B/O/M, common yeast cell features. **Simplified:** nucleus/vacuole enlarged and few; organelles, membrane trafficking and DNA replication not modeled. The nucleus remains in the mother in this growth-only drawing, so this cannot demonstrate completion of a budding cell cycle. |
| **2 µm** bar; **Example mother diameter 6 µm; bud growth only, nuclear division omitted.** | Chosen representative dimensions, not measurements of a species: 240 units / 6 µm = 80 units / 2 µm. Bud progress grows an existing small bud; it does not create a cell from nothing. |
| **A septate hypha: a filament in a fungal network**; **Hypha**, **Septum with pore**, **Nucleus**, **Cell wall** | B/O/M, hyphae are tubular filaments; many have cross walls with pores. Collections form mycelia. **Simplified:** a short straight segment with one visible nucleus per compartment, a central pore and no branches. Does not imply every hypha is septate or each compartment always has one nucleus. |
| **5 µm** bar; **Example width 5 µm; septa and nuclear organization vary by fungus.** | Illustrative width perpendicular to the axis: 100 units / 5 µm, with a 100-unit bar. This view has a different calibration from yeast. Fungal widths and septal structures vary. |

## Frames 14–15: adaptive immunity and vaccination

| On screen | Claim / basis / simplification |
|---|---|
| **The adaptive immune response**; **Specific recognition and helper signals activate different cell roles** | B/O/I, antigen specificity and cooperation among immune cells underlie adaptive responses. **Simplified:** one T-dependent response, not every response pathway or a spatial arrangement in a single organ. |
| **Presenter cell / displays antigen** → **Helper T cell / helps B and T cells** | B/O/I, antigen-presenting cells activate helper T cells using presented peptides and additional signals. Helper cells support many B-cell and cytotoxic T-cell responses. **Simplified:** no MHC-II label, co-stimulation, cytokine identities, dendritic-cell licensing or other required priming contacts. The presenter is not claimed to convert into a helper cell. |
| **B cell** with receptor and matching antigen symbol → **Plasma cell** → **Antibodies** | B/O/I, B cells recognize antigen; activated B cells can differentiate into antibody-secreting plasma cells. **Simplified:** proliferation, helper contact specificity, affinity maturation and class switching omitted. Y symbols are antibody icons, not cells; their relative size and release rate are not physical. No claim that all antibodies directly kill microbes. |
| **Killer T cell** → **Infected cell**, **kills** | B/O/I, cytotoxic T lymphocytes can recognize and induce death in infected host cells. **Simplified:** peptide–MHC-I recognition, antigen presentation to prime CD8 cells, co-stimulation and apoptosis mechanisms omitted. They are not drawn killing free viruses; they do not replace antibodies. |
| **One T-dependent response; antigen recognition and signalling simplified.** | Many responses and pathways exist. The diagram is intentionally a role map, not a complete activation mechanism or a claim that helper T cells alone activate every killer T cell. Dashed support arrows mean help/signals; solid B→plasma arrow means differentiation. |
| **Vaccination prepares immune memory**; **Vaccine antigens prime specific B- and T-cell responses**; **Vaccine antigen** | B/O/I, vaccination introduces antigen or instructions from which antigen is produced to prime adaptive responses. **Simplified:** antigen icon stands for the eventual immune stimulus; it does not claim every vaccine contains a whole organism or preformed antigen protein. Responses and T-cell engagement vary by platform. |
| **B cells**, **T cells**, **Recognition + / presentation** → **Memory B cells**, **Memory T cells** | B/O/I, antigen-specific memory lymphocytes can persist after priming. **Simplified:** no claim that every primed cell becomes a memory cell; effector populations and long-lived plasma cells are omitted from the vaccine view. Dashed memory rings are notation, not an anatomical membrane or literal stored picture of a pathogen. |
| **Memory can speed later responses.**; **Priming simplified; protection varies by vaccine and person.** | B/O/I, secondary responses may be faster and more effective, but magnitude, duration and protection depend on the vaccine, pathogen and recipient. Vaccine platforms differ. No numerical efficacy, guaranteed infection prevention or clinical recommendation is made. |

## Frames 16–17: antibiotic resistance

| On screen | Claim / basis / simplification |
|---|---|
| **Antibiotic resistance is evolution in action**; **Resistant bacteria survive and can pass resistance to descendants** | B/O/E/M, antimicrobial exposure can impose selection on heritable variation. The population evolves; an individual does not decide to evolve resistance. **Simplified:** a susceptible/resistant binary for one unspecified antibiotic and condition. |
| **1 Before exposure**, **2 resistant / 12**; coral marked bacteria already present | B/O/E/M, a resistant subpopulation can predate treatment. **Illustrative counts**, not prevalence or a claim that every population necessarily has exactly such a minority. Coral has no natural pigment meaning. |
| **2 During exposure**, **2 survivors**, crosses at ten susceptible positions | Differential survival in this toy example. **Simplified:** no dose, duration, kill kinetics, persistence/tolerance, spatial gradients or actual microbiology data. Real exposure need not kill all susceptible cells or spare all resistant ones. |
| **3 Descendants**, **12 resistant / 12** | Resistant survivors reproduce and descendants can inherit resistance. **Simplified:** fixed sample of twelve with no genotype, growth-rate model, fitness cost, susceptible survivors or further mutation. It does not imply the antibiotic directly turns ten cells into resistant cells. |
| **Coral rings = existing resistance. Exposure selects; cells reproduce.** | Existing marks persist; separate panels distinguish survivors from subsequent descendants. Arrows mean progression of the example, not literal cells moving through a treatment conveyor. |
| **Illustrative counts; mutation and gene transfer can supply variation.** | B/O/E/M, resistance can arise via mutation and spread via horizontal gene transfer as well as vertical inheritance. **Simplified:** only selection and vertical transmission are pictured; conjugation, transduction, transformation and the mutation mechanism are not animated. Mutations are not directed toward what the organism needs. |


## How do chameleons change color?

### Bibliography for this page

All sources below were opened on 21 December 2026.

- [C-T] Teyssier, Saenko, van der Marel and Milinkovitch, Nature Communications 6:6368, 10 March 2015; read 21 December 2026: //www.nature.com/articles/ncomms7368
- [C-SI] Teyssier and colleagues, Supplementary Information, 2015, Figure 1a and Table 1; read 21 December 2026: //static-content.springer.com/esm/art%3A10.1038%2Fncomms7368/MediaObjects/41467_2015_BFncomms7368_MOESM1492_ESM.pdf
- [C-SF] Stuart-Fox and Moussalli, PLoS Biology 6(1):e25, 29 January 2008; read 21 December 2026: //journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.0060025
- [C-Z] Smithsonian National Zoo, Meller's chameleon, undated; read 21 December 2026: //nationalzoo.si.edu/animals/mellers-chameleon

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| C001 | The depicted animal is an adult male panther chameleon. | C-T and C-SI. The full superficial color-shifting iridophore layer is developed in adult males; it is reduced in females and juveniles. This is not a universal chameleon response. |
| C002 | Skin cells hold guanine crystals about 127 nanometers across in a regular triangular grid. | C-T and C-SI: measured diameter 127.4 plus or minus 17.8 nanometers. Alternating rows of five and four circles schematize the triangular lattice; a few crystals stand for many. |
| C003 | Tight crystal spacing reflects blue; blue plus yellow pigment makes the calm skin look green. | C-T and C-SI Figure 1a. Yellow pigment cells are mixed among the superficial crystal cells, not a separate yellow sheet above them. The schematic light arrow stands for the reflected waveband. |
| C004 | Meeting a rival male or a female can trigger an adult male's hue shift. | C-T. The neutral rival enters from the right before the gaps widen. No background is matched and no control mechanism inside the animal is asserted. |
| C005 | Wider gaps shift reflection toward longer wavelengths; green skin becomes yellow or orange and blue stripes become whitish. | C-T. Arrow color follows spacing, then the skin follows the altered reflection. The pigment cells stay in place; pigment motion is not the cause of this hue change. Palette mixtures approximate the sourced colors. |
| C006 | At rest the spacing was on average 30% smaller than when excited; crystal size did not change. | C-T, with C-SI. On screen the crystals are only named farther apart: 30% smaller at rest is about 43% wider when excited (1 / 0.7), so no percentage is drawn. Drawing centre-to-centre spacing grows schematically from 64 to 84 design pixels; all circular crystal diameters remain fixed. The text retains the paper's resting-versus-excited wording. |
| C007 | The hue change takes a couple of minutes and is fully reversible. | C-T. Sixteen seconds compress the biological time; the drawing shows the forward change only. |
| C008 | In skin samples a saltier solution shrank the crystal grid and shifted reflection back toward blue. | C-T. This experiment supports spacing as the cause; no laboratory procedure or advice is given. |
| C009 | A deeper layer of larger, jumbled brick-shaped crystals reflects near-infrared and did not change visible color. | C-T. The band and its bricks stay identical throughout. Dashed pale ink labelled infrared (heat) denotes invisible radiation, not visible red light. |
| C010 | About 45% of near-infrared energy was screened by reflection; the authors suggest a possible heat shield. | C-T, for the measured 700-1,400 nanometer band in panther chameleon skin. The thermal-protection role is potential, not established across all chameleons. No percentage of all sunlight is claimed. |
| C011 | Chameleons mostly do not change color to blend in; in 21 dwarf chameleon lineages, color-change capacity tracked social signals, not background variety. | C-SF, 2008. The lineages are southern African Bradypodion; the result concerns the evolution of color-change capacity. The statement is mostly, never an absolute denial of camouflage. |
| C012 | Resting colors already camouflage chameleons; some species mainly change brightness. | C-Z for resting camouflage; C-SF for variation among dwarf chameleons and strong brightness changes. The depicted panther male is a specific hue-changing example. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| One large skin patch and a permanently visible cut-away grid, labelled inside the skin. | The crystals sit in the skin just below its surface, not outside the animal. Not to scale; a few fixed-size crystals represent many. No camera trip, leaf, branch, colored backdrop, female or juvenile is shown. The rival is a simple neutral animal. |
| Three shared Transformation changes contain the teaching beats. | Light travels at 0.6-1.6 and 1.6-2.6 seconds, then reaches the patch at 2.6-3.6. A stationary pigment-and-skin brightness pulse runs at 3.6-4.8. The rival approaches at 4.8-6.0, and gaps widen continuously at 6.0-10.2 in three 1.4-second color intervals. Skin and stripe change at 10.2-12.2, then dashed infrared travels down and back at 12.2-13.4. Final hold: 13.4-16.0. |
| Palette colors encode physical colors rather than extra selection accents. | Blue reflection, green skin, yellow pigment, yellow-to-orange skin and whitish stripe are schematic FLAT palette mixtures. Amber marks the active mechanism; coral marks only the final gap readout. |
| Every part is retained from the opening. | The 184-pixel neutral rival and its label begin in the lower right corner, inside the frame, and climb together to the grid's corner over 1.2 seconds. Light arrows extend as retained strokes and stay docked at their final positions. The dashed infrared path is always visible; one transient shared motion marker retraces its downward and reflected legs. This marker is not an advertised part. The 64-pixel-tall deep band spans the final grid width and does not change. |
| Species, reflected color, gap and infrared labels sit beside their subjects. | Text is at least 36 design pixels. Shared annotations hide with labels:false; depicted labels remain. The retained 36-pixel color tag names blue, green, yellow and orange at the nearest color in the continuous beam transition, amber while changing. The reflected beam is 18 pixels thick; the dashed infrared arrow is 9 pixels thick, with its label directly beside the downward leg. The note may shorten at wider fallback fonts while the reader note retains the complete limits. |
