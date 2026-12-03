# Facts: Cells and life asset pack

For Claude's review. Code: `explain/pieces/bio/`; stills: `scenes/_assets-bio.js`. This records the displayed labels, implicit claims in shapes/motion, and deliberate simplifications. There is no narration.

**Source status:** this was an offline task: no network, downloads or textbook pages were opened. The textbook topic references below identify the basis of standard biological claims from established knowledge; exact edition figures/page numbers and correspondence to them are **unverified**. No empirical measurements were inferred from the drawings. Scientific and visual review remain separate from passing code checks.

Textbook bases used throughout:

- **CB:** Urry and colleagues, *Campbell Biology*, 12th edition: cell structure; DNA structure; gene expression; the cell cycle; immune responses; circulation and gas exchange; muscle contraction.
- **MBC:** Alberts and colleagues, *Molecular Biology of the Cell*, 7th edition: membrane-enclosed organelles, DNA, RNA synthesis, translation, cell division and actomyosin.
- **JI:** *Janeway's Immunobiology*, 10th edition: antibody structure, antigen recognition, opsonisation and phagocytosis.
- **GH:** *Guyton and Hall Textbook of Medical Physiology*, 14th edition: the cardiac pump and valves, pulmonary/systemic circulation, diffusion of respiratory gases, skeletal muscle.

## General conventions and numbers

| On screen / in motion | Claim and basis | Qualification |
|---|---|---|
| Navy ground; teal/blue structures; amber/coral emphasis | Diagram colours distinguish parts and events, following the existing kit. | **Simplified:** not the intrinsic colours of organelles, molecules or tissue. Highlights are editorial, not emitted light. Small glows are emphasis at an active site or moving molecule, not measured energy. |
| Rounded cross-sections, leaders and short names | A leader identifies the named structure. | **Simplified:** projections, rearranged positions, sparse organelle numbers and exaggerated interfaces. Callout breathing and build overshoot are presentation motion, not a physiological pulse or growth process. |
| Frame numbers 01–17; 24 fps; `p`, stage progress, seconds | Review indexing and animation controls. | No biological timing is claimed. All speeds, pause lengths, particle counts and layout distances are editorial. |
| 36 px labels and explanatory footnotes; titles naming the asset/process | Categories/identities elaborated below. | Review scale is 1280×720, not a specimen scale bar. No real-world size is encoded. |

## Frames 0–1: cell cutaways

| Label / shape | Claim and textbook basis | Qualification |
|---|---|---|
| **Animal cell; Membrane** surrounding contents | Plasma membrane bounds an animal cell; CB cell structure; MBC membranes. | **Simplified:** one visible boundary stands for a lipid bilayer with proteins; no specific animal cell type. |
| **Cytoplasm** inside membrane, outside nucleus | Cytoplasm includes cytosol and organelles outside the nucleus; CB. | Label points at the background fluid region for legibility, not a separate empty organ. No complete cytoskeleton shown. |
| **Nucleus**, double rim and thread-like marks | Nuclear envelope surrounds chromatin; CB/MBC. | Envelope pores, lamina and chromosome organisation omitted. The nucleus does not belong in every animal cell: mature mammalian red cells are one exception. |
| **Nucleolus**, body inside nucleus | Region of ribosomal RNA production/processing and ribosomal-subunit assembly; CB/MBC. | **Simplified:** a rounded patch; not a membrane-bound organelle. Its visible border is a colour edge, not a membrane. |
| **Rough ER**, folded membranes with small dots | Rough endoplasmic reticulum carries bound ribosomes on its cytosolic surface; CB/MBC. | **Simplified:** a stack-like icon; continuity with the nuclear envelope and a tubular/sheet network omitted. |
| **Smooth ER**, similar membranes without dots | Smooth endoplasmic reticulum lacks bound ribosomes; functions include lipid metabolism and, in specialised cells, Ca²⁺ storage; CB/MBC. | No claim that these functions are being animated; icon morphology simplified. |
| **Golgi**, curved stacked cisternae and nearby vesicles | Golgi apparatus modifies/sorts cargo; CB/MBC. | No explicit cis/trans orientation or cargo trafficking is shown. Count/curvature is illustrative. |
| **Mitochondria**, ovals with internal folds | Inner mitochondrial membrane forms cristae; CB/MBC. | **Simplified:** inner/outer membranes and fold continuity are not fully resolved. Both animal and plant variants contain mitochondria. |
| **Lysosomes**, small enclosed bodies in animal variant | Acidic degradative organelles; CB/MBC. | Internal specks symbolise contents, not counted enzymes. No lysosome digestion sequence. |
| **Ribosomes**, free dots and dots on rough ER | Ribosomes translate RNA; free and ER-bound pools occur; CB/MBC. | **Not to scale:** enlarged and very sparse. No claim that ribosomes are membrane-bound organelles. |
| **Photosynthetic plant cell; Cell wall**, outer rounded rectangle | A cell wall lies outside the plasma membrane; CB. | **Simplified:** cellulose-rich wall without middle lamella/plasmodesmata; not a rectangular rule for all plant cells. |
| **Chloroplasts**, ovals with stacked discs | Chloroplasts contain thylakoid membranes, often stacked into grana; CB/MBC. | Photosynthetic example only. Many plant cells, including many root cells, do not have chloroplasts. Granum counts and membrane topology simplified. |
| **Central vacuole**, large central compartment | Many mature plant cells have a large central vacuole; cytoplasm and nucleus can be displaced toward the periphery; CB. | Vacuole membrane (tonoplast) is represented by its outline but not separately labelled. Developmental/cell-type variation omitted. |
| Plant footer: **Photosynthetic example; lytic vacuole also carries out breakdown** | Plant lytic vacuoles perform major degradative functions analogous to animal lysosomes; CB/MBC. | No extra animal-style lysosome icon is drawn in this plant example. Not all vacuoles have identical functions; not all plant cells have chloroplasts. |
| Gentle compartment gradients, inner shading, membrane marks and drifting specks | Presentation depth cues; no additional physiological claim. | **Decorative:** membrane marks are not counted lipids/proteins, specks are not identified molecules, and drift does not model diffusion or cytoplasmic streaming. |

## Frames 2–3: DNA

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **DNA: complementary strands; Sugar-phosphate backbone** | DNA has two sugar-phosphate backbones with bases directed inward; CB molecular basis of inheritance; MBC DNA. | Larger teal beads symbolise deoxyribose, smaller pale beads intervening phosphates. The connecting curve is covalent backbone continuity, not an atomistic bond diagram. |
| **Paired bases; A pairs with T; C pairs with G** and A/T/C/G letters | Standard DNA Watson–Crick pairs: adenine–thymine and cytosine–guanine; CB/MBC. | Palette is arbitrary. Each coloured half-rung represents one base; no explicit count of two versus three hydrogen bonds is drawn. |
| **5′ / 3′** labels at opposite ends of opposite strands | Strands are antiparallel; CB/MBC. | Prime numbers refer to sugar-carbon numbering/polarity, not strand counts. Direction labels are offset at projected crossings for readability. |
| Rotating double-helix projection | Complementary strands wind around a common axis; CB/MBC. | **Simplified:** pedagogical helix projection, sparse bases, no exact B-DNA pitch, grooves, atomic handedness proof or molecular geometry. No scale is claimed. |
| **DNA: unzipping; Strands separate** | Pairing interactions can be disrupted while covalent backbones remain intact; CB/MBC. | No helicase, ATP use, torsional response, single-strand binding proteins or replication shown. Not a simulation of spontaneous DNA opening. Opening from one end is an explanatory device. |

## Frames 4–5: from gene to protein

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **Transcription: DNA to RNA; RNA polymerase; Template DNA** | Polymerase reads a DNA template 3′→5′ and makes complementary RNA 5′→3′; CB gene expression; MBC reading the genome. | Two straight separated DNA rows symbolise the open region; the enzyme is a rounded icon. Promoters, transcription factors and termination are omitted. Only one DNA strand is used as the template. |
| **mRNA: U replaces T; mRNA grows 5′ to 3′** | RNA uses uracil instead of thymine; RNA matches the DNA coding strand except U/T and complements the template; CB/MBC. | “U replaces T” describes alphabet/sequence correspondence, not conversion of a DNA thymine into uracil. No claim that the template itself is copied with T→U alone. |
| Short example rows | Coding DNA 5′-ATG GCT TTT TGA-3′; template 3′-TAC CGA AAA ACT-5′; RNA 5′-AUG GCU UUU UGA-3′. | Deliberately tiny coding sequence. Untranslated regions, introns, RNA processing and nuclear export omitted. Synthesised letters appear sequentially. |
| Alternate example rows | Coding DNA 5′-ATG GGT TCT TAA-3′; template 3′-TAC CCA AGA ATT-5′; RNA 5′-AUG GGU UCU UAA-3′. | Same short-example limitations; selectable through `example:'glycine'`. |
| **Translation: RNA to a chain; Ribosome; mRNA codons; Ribosome reads mRNA 5′ to 3′** | A ribosome reads successive three-base codons in the 5′→3′ direction; CB/MBC. | Two lobes stand for large/small subunits. A/P/E sites, initiation details and multiple bound tRNAs are compressed into one delivery position. Ribosome translocation is eased between codon centres. |
| **tRNA + amino acid**, cloverleaf symbol, matching three letters; **tRNA** after transfer | A charged tRNA carries an amino acid at its acceptor end; its anticodon loop pairs with mRNA; CB/MBC. | Round-1 silhouette is a 2D cloverleaf, not the folded 3D L shape. Amino acid is at the top acceptor end; anticodon letters are in the bottom loop, **3′→5′ left-to-right**, antiparallel to mRNA. The loop is enlarged and visibly spaced above the ribosome for legibility; this does not depict molecular docking distance. Wobble, charging enzymes and atomic structure are omitted. |
| **Met / Ala / Phe**, default chain; **Met / Gly / Ser**, alternate chain | Standard genetic code: AUG→methionine, GCU→alanine, UUU→phenylalanine, GGU→glycine, UCU→serine; CB genetic-code table. | Short abbreviations are amino-acid names. Only three amino acids, not a complete functional protein. N-terminal Met is the oldest bead, farthest from the delivery site; additions extend the C terminus. |
| **Growing chain**; amino acid leaves tRNA as a bead is added | Translation forms a polypeptide by sequential addition; CB/MBC. | Peptide-transfer chemistry, peptidyl-tRNA positions and GTP-dependent steps are omitted. Chain shape is decorative, not folding data. |
| **Stop codon: release factor, no tRNA; Release factor; RF; Released chain** | UGA/UAA are stop codons in the standard code; release factors trigger chain release, not an amino-acid-bearing stop tRNA; CB/MBC. | RF is the symbol's abbreviation. Shown when progress reaches the final codon; release completes at progress 1. Genetic-code variants and later ribosome recycling omitted. |

The scene title's “gene to protein” names the broader process; the asset draws only the simplified coding segment and peptide. The transcription and translation views are separated, not simultaneous within an animal-cell nucleus.

## Frames 6–7 and other division states

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **Mitosis; Prophase; Nuclear envelope** | Replicated chromosomes condense and the mitotic apparatus develops; the nuclear envelope breaks down before metaphase; CB cell cycle; MBC mitosis. | Replication has already happened in S phase. Early chromatin condensation is abbreviated: the asset starts with condensed chromosomes. **Prometaphase is included in late prophase**, though it is a separately named stage in many textbooks. |
| **Metaphase; Sister chromatids; Spindle fibres** | Duplicated chromosomes align at the metaphase plate; sister kinetochores connect toward opposite poles; CB/MBC. | Four duplicated chromosomes, eight chromatids; **not the human chromosome count**. Red dots indicate centromeric attachment regions, not resolved kinetochores. One line stands for a microtubule bundle. |
| **Anaphase; Daughter chromosomes** moving to opposite poles | Sisters separate and become individual chromosomes; centromeric regions lead poleward; CB/MBC. | Four chromosomes go toward each pole; eight total in the not-yet-divided cell. Chromosome arms trail. Colour alternation distinguishes examples, not homologous chromosome pairing. No meiosis/crossing-over claim. |
| **Telophase; New nuclei** | Nuclear envelopes re-form around daughter chromosome sets and chromosomes decondense; CB/MBC. | Chromosomes remain partly visible for tracking; thin wavy marks cue decondensation. The spindle fades instead of depicting microtubule disassembly. |
| **Cytokinesis; Cleavage furrow; Cell membrane** | An animal cell divides through a contractile furrow, producing two cells; CB/MBC. | Geometry is a schematic pinch. Actomyosin ring, membrane traffic, abscission and midbody omitted. This is **not** plant cell-plate formation. |
| Footer: **each future daughter receives four chromosomes** | Equal segregation in this correctly modelled mitosis preserves the starting chromosome complement; CB/MBC. | A chosen illustrative count, not a species-specific or human count. Failures of segregation are not included. |

## Frames 8–9: immune response

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **Virus; Surface proteins**, round enclosed particle with spikes and an internal strand | Enveloped viruses can have surface proteins accessible to antibodies; CB immunity; JI antigen recognition. | **Generic enveloped-virus icon**, not a named pathogen. Not all viruses are enveloped, spherical or have this genome organisation. Internal squiggle means genetic material, without claiming DNA versus RNA. |
| **Antibodies; Antibodies bind surface antigens**, Y shapes attach by arm tips | Antibodies bind specific epitopes through antigen-binding regions at their arm tips; JI antibody structure. | Five Y symbols and ten spikes are layout choices. One Fab tip per shown antibody binds one spike; bivalent crosslinking, affinity and concentration are not modelled. The Fc/stem points away from the antigen. |
| **Phagocyte / white blood cell** | Phagocytic white cells, such as macrophages/neutrophils, can engulf opsonised material; CB/JI innate immunity. | Not every white cell phagocytoses. This generic phagocyte is **not** shown producing antibodies; antibodies are made by B-cell-lineage plasma cells. |
| **Pseudopods surround the particle; Phagocytosis** | Phagocyte membrane extensions enclose material; antibody coating can facilitate uptake through Fc receptors; JI phagocytosis/opsonisation. | Fc receptors, signalling and complement omitted. This is one possible clearance pathway, not the sole response to every virus or proof of killing an infection. |
| **Phagosome; Particle enclosed in a phagosome** | Engulfed material enters a membrane-enclosed compartment; JI/MBC. | Cutaway reveals particle inside the cell. Subsequent phagosome maturation, lysosome fusion, degradation and antigen presentation are omitted. The continuous cartoon membrane changes to a closed outline at the closure threshold. |

## Frames 10–11 and 16: heart and circulation

| Label / route | Claim and textbook basis | Qualification |
|---|---|---|
| **Heart: four chambers and valves; Right atrium; Right ventricle; Left atrium; Left ventricle** | Human/mammalian heart has two atria and two ventricles with separated right/left pathways; CB circulation; GH cardiac pump. | Anatomical right appears viewer-left. `style:'map'` uses rounded boxes and a simplified septum. `style:'anatomy'` uses an anterior cutaway with atria above ventricles. The posterior left atrium is projected into view; chamber positions/areas are simplified, not measured sections. |
| **Tricuspid valve** between RA and RV | Right atrioventricular valve permits normal net RA→RV flow; GH. | Gate chevrons are directional symbols, not three resolved leaflets. |
| **Pulmonary valve** on RV outflow | Normal net RV→pulmonary trunk/arteries flow; GH. | Map outlet is rerouted left for legibility. Anatomy puts the symbolic valve at the pulmonary root above the RV; no resolved cusps or measured outflow-tract geometry. |
| **Mitral valve** between LA and LV | Left atrioventricular valve permits normal net LA→LV flow; GH. | Two leaflets are not anatomically modelled. |
| **Aortic valve** on LV outflow | Normal net LV→aorta flow; GH. | Map outlet is rerouted right. Anatomy puts the symbol at the ascending aortic root, with the pulmonary trunk in front; spacing is enlarged for annotation and cusp anatomy is omitted. |
| **Lungs; Pulmonary arteries; Pulmonary veins** | Pulmonary arteries carry oxygen-poor blood from right heart to lungs; pulmonary veins return oxygen-rich blood to left heart; CB/GH. | Bundled paths stand for multiple vessels. “Artery” and “vein” mean away from/toward the heart, not oxygen content. Gas exchange is represented by the lung compartment, not a chamber changing blood colour. |
| **Body; Aorta; Venae cavae** | Aorta/systemic arteries deliver oxygen-rich blood; systemic venous blood returns through venae cavae to right atrium; CB/GH. | Body box represents systemic tissues/capillary beds. Coronary, portal, regional and fetal circuits omitted. |
| **Circulation: lung and body loops; Right heart → lungs → left heart → body → right heart** | Pulmonary and systemic circuits are connected in series; CB/GH. | Paths are deliberately rerouted and not to scale; no real vessel length/transit time. |
| **Blue = oxygen-poor, red = oxygen-rich**, moving dots and fixed arrows | Colour distinguishes relative oxygenation; arrows show normal net direction; CB/GH. | **Real oxygen-poor blood is dark red, not blue**, and is not oxygen-free. Coral is the kit's red convention. Dots are flow tracers, not cell counts. All routes are visible concurrently as a circulation map: no claim of all valves simultaneously opening or cardiac-cycle timing. |
| **Heart: anatomical cutaway; thicker left ventricle**, thicker continuous LV wall | The left ventricular myocardium is normally thicker than the right because it pumps against systemic rather than pulmonary resistance; CB/GH. | Wall widths are a visual comparison, not a normal-range measurement or a diagnostic image. The coloured cavity outline and teal wall separate cavity from myocardium. Small internal strokes symbolise wall texture, not mapped muscle bundles. |
| **Superior vena cava; Inferior vena cava** | Major systemic veins return blood from upper/lower body regions to the right atrium; CB/GH. | Separate blue entry vessels; posterior courses are partly hidden by the cutaway. Their projected bends and lateral spacing are adjusted to keep chamber callouts clear. Coronary sinus and tributaries are omitted. |
| **Aorta**, ascending segment, arch, descending segment and three small arch stubs | The aorta leaves the LV, arches, and continues as the descending aorta; the usual human arch has three major branches; CB/GH. | Branch stubs are unlabelled and not detailed brachiocephalic/carotid/subclavian anatomy. Normal variants are omitted. Arch/descending course is spread out in the drawing; no surgical orientation or scale claim. |
| **Pulmonary trunk**, bifurcating blue outflow; **Pulmonary veins**, red entries | RV outflow enters the pulmonary trunk, which rises anterior and anatomically left of the aortic root (viewer-right in this front view) and divides into right/left pulmonary arteries; pulmonary veins return oxygen-rich blood to the LA; CB/GH. | Round 2 makes the blue trunk continuous from the top of the RV, with its valve at the base and two branches at a common bifurcation. Two separate red venous entries are visible. The RV outflow bend, vessel spacing and projected crossings are exaggerated for clarity; these two entries symbolise the venous return and do not resolve all four pulmonary venous ostia. Overlapping projected vessels are not vascular connections. Blue/red remain oxygenation conventions, including when these vessels are highlighted. |
| Chamber-study inlet/outlet stubs; circulation-study full loops | Both map views preserve the same normal connectivity; CB/GH. | Round 1 isolates the chamber study to avoid crossing its valve leaders. Complete remote lung/body loops remain in the map circulation study. Anatomy shows local vessel relationships in both modes, with vessel callouts selected by `mode:'circulation'`. |

## Frames 12–13: lungs

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **Lungs: branching airways; Trachea; Bronchi; Bronchioles; Alveoli** | Trachea branches into bronchi, then smaller airways leading to alveolar regions; CB respiratory exchange; GH respiratory physiology. | Branch generations, lung lobes, airway counts and right/left anatomical asymmetry are omitted. Terminal bunches stand for alveolar clusters, not five-alveolus anatomical units. |
| **Airway branching: alveoli enlarged; Inhalation example** | Air can flow down the airway during inhalation; lung expansion accompanies inhalation; CB/GH. | Slow outline movement is illustrative. No pleura, diaphragm, pressure generation or actual tidal-volume calculation. Default arrow changes with expansion/contraction; review frame holds an explicit inward-arrow pose. |
| **Alveolus: gas exchange; Alveolar air; Thin exchange barrier; Capillary** | Gas crosses a thin interface formed by alveolar epithelium and capillary endothelium with intervening basement-membrane/interstitial components; CB/GH. | **Greatly exaggerated thickness and spacing.** Two boundary strokes stand for tissue layers, not a measured gap. Capillary is straightened; the inset is one sac/interface, not the whole lung. |
| **O₂; O₂ into blood** with downward dots/arrows | Under normal pulmonary gas-exchange conditions, oxygen's net diffusion is from alveolar air into blood down its partial-pressure gradient; CB/GH. | O₂ is oxygen gas. Dots/arrow depict net transfer, not directed motor transport or deterministic individual molecule paths. |
| **CO₂; CO₂ into alveolus** with upward dots/arrows | Normal net carbon-dioxide diffusion is from blood into alveolar air; CB/GH. | CO₂ is carbon dioxide. Later exhalation is not shown in the inset. Bicarbonate conversion and blood transport chemistry omitted. |
| **Net diffusion down partial-pressure gradients** | Each respiratory gas diffuses according to its own partial-pressure gradient; GH. | Not a concentration/pressure graph; no numerical gradient, flux or permeability. Individual molecules actually move randomly in both directions. |
| Blood-cell symbols travel left→right and change blue→red | Passing blood becomes more oxygenated across pulmonary capillaries; CB/GH. | Disc-shaped icons are sparse red-cell symbols. Colour is conventional and interpolation is an explanatory cue; haemoglobin binding and oxygen saturation are not modelled. |

## Frames 14–15: muscle

| Label / motion | Claim and textbook basis | Qualification |
|---|---|---|
| **Muscle; One sarcomere: Z disc to Z disc; Z discs** | A sarcomere is the contractile repeat between adjacent Z discs; CB animal movement; GH skeletal muscle; MBC actomyosin. | One skeletal-muscle sarcomere, not a whole muscle fibre or smooth-muscle architecture. Centre line cues the midline; no full A/I/H-band labelling. |
| **Actin (thin)** attached at Z discs | Thin filaments anchored at Z discs extend toward the centre; CB/GH/MBC. | Two schematic rows with bead texture, not a resolved actin double helix or filament lattice. Regulatory proteins omitted. |
| **Myosin (thick); Myosin heads** | Thick filaments have projecting motor heads that can bind actin and produce sliding; CB/GH/MBC. | Central rod and offset heads are an icon. Bound heads are amber, unbound heads pale blue; this is an editorial state key, not real molecular colour. |
| Heads attach in overlap, sweep toward centre, detach and recover | Opposite halves of a bipolar thick filament pull their thin filaments toward the sarcomere centre; GH/MBC. | **Simplified mechanochemistry:** no ATP/ADP/Pi, calcium, troponin or tropomyosin. Cycle phase and shortening are separate illustration controls, not a force/energy simulation. |
| **Longer sarcomere; Shorter sarcomere; Overlap** | Shortening increases actin–myosin overlap over the range shown; CB/GH. | The longer state is not guaranteed to be physiologically relaxed; it can have active cross-bridges. Overlap bars identify the overlap on each half, not a length measurement. |
| **Filaments keep their length; overlap increases** | Sliding-filament model: thick and thin filaments retain their lengths as Z discs approach; CB/GH/MBC. | Geometry preserves fixed 235-unit thin/390-unit thick lengths; these are layout units, **not nanometres or micrometres**. Does not model extreme shortening, force-length curves, fatigue or isometric tension. |

## Checks versus unresolved review

The offline tests verify concrete complement/codon mappings, equal daughter complements, route direction/connectivity in both heart styles and unchanged filament lengths. They also check the reviewed layouts for text/leader conflicts and the specified translation/valve clearances. They do not turn a schematic into anatomical evidence.

On 26 November 2026 Claude reported that all original 16 frames rendered without errors and that chamber/valve placement, codon/anticodon matching and mitosis stages read correctly. Those original images were inspected before round-1 edits. Revised 17-frame Pillow previews were inspected separately; they approximate Canvas drawing and are not revised engine-render evidence. Source-page verification, revised engine pixels, watched playback and final scientific/visual acceptance remain **pending**.

Round 1 changes annotation routes, label spacing, bead size, tRNA silhouette and decorative cell/heart shading, and adds anatomical heart frame 16. Codon sequences, chromosome counts/stages, filament lengths and the normal circulation sequence are unchanged. Shorter footer wording and line breaks (for example “Pulmonary / arteries”, “Thin exchange / barrier” and “Myosin / (thick)”) preserve their meanings. Amino-acid bead dimensions and all new vessel/wall details are illustrative, not biological measurements. The single-tRNA cycle, phagocyte closure, projected heart anatomy and cross-bridge motion still require engine playback review before use in a teaching film.

**Fix round 2, 26 November 2026:** Claude's round-1 engine render of frame 16 was inspected before editing. This correction changes only the anatomical heart's pulmonary vessels, their flow cues and directly affected leader endpoints. The pulmonary-valve leader follows its relocated base; the left-atrial leader moves slightly upward to clear the red venous entries. Chamber geometry, other assets, map style and showcase remain unchanged. The revised offline preview is separate from the next engine render and does not establish browser playback or final visual acceptance.
