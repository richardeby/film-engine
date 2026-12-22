# BIO2 reusable explainer assets

Implemented 26 November 2026 in `bio2-lab`. All eight requested topics
are covered by 11 pieces. These are diagram assets and a still review scene;
there is no narrated film, audio, video export or browser render.

## Shared contract

```js
const V = { ox: 0, oy: 0, s: 1 }; // 1280 × 720 design units
EXPLAIN.naturalSelection.draw(ctx, V, {
  p: 1, t: 2.25, labels: true, stage: 3, highlight: 'inheritance'
});
```

Every piece exports `EXPLAIN.<name>` and the same object at
`EXPLAIN.pieces.<name>`. Each file is an IIFE, loaded after the existing pieces
and `bio2/_helpers.js` in `explain/_manifest.js`. The kit and original pieces
were not edited.

| Common option | Meaning |
|---|---|
| `V` | `{ox,oy,s}`; optional, defaults to identity. Translate/scale the entire diagram including its labels and scale bar. `FLAT.view(640,360,1)` is also identity at 1280×720. Nonpositive `s` draws nothing. |
| `p` | Build progress, clamped to 0–1, default 1. At 0 the piece makes no drawing calls. Stagger, easing and small overshoot use `FLAT`. |
| `t` | Seconds, default 0; deterministic secondary movement. No elapsed-time accumulator or unseeded randomness. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A named part, or `{part: amount}`. Most parts highlight their callout in coral; some also use a ring or border. Unknown names have no effect. |

Biological progress has a separate explicit option such as `stage`, `exchange`
or `response`. This prevents ambient looping from reversing cell division,
selection or immune memory. Drive these values from the host timeline, e.g.
`{p: FLAT.seg(t,0,1), exchange: FLAT.seg(t,2,4), t}`. These are explanatory
transitions, not measured biological rates. The 1280×720 layouts use 36 px
minimum labels, 40–46 px emphasis and the existing palette. Each asset restores
the caller's Canvas2D state. Custom data and smaller views need a new layout review.

## Calls, states and limits

### Natural selection — `explain/pieces/bio2/natural-selection.js`

`EXPLAIN.naturalSelection.draw(ctx,V,{p,t,labels,highlight,stage:3})`

- `stage`: 0 variation; 1 differential survival; 2 new offspring; 3 later
  generations. Fractional values reveal the next panel. Default 3.
- Highlight ids: `variation`, `selection`, `inheritance`, `time`.
- `snapshots()` returns copies of the illustrative counts: 6 light/6 dark,
  2 light/6 dark, 3 light/9 dark, 1 light/11 dark.
- Fixed colour per individual; new panels represent survivors or different
  generations. Removed positions are crosses, not recoloured animals.
- Can teach the sequence and population change. Cannot infer allele frequencies,
  a real beetle's inheritance system, selection coefficients, or real generation
  times. This is a deliberately hypothetical heritable colour example.

### Phylogeny — `explain/pieces/bio2/phylogeny.js`

`EXPLAIN.phylogeny.draw(ctx,V,{p,t,labels,highlight,mode:'primates'})`

- `mode`: `primates` or `dinosaurs`; first is the default.
- Highlights: `ancestor` (human/chimp node), `human`, `chimp`, `dinosaurs`,
  `birds`; node ids from `topology(mode)` also select node rings.
- `topology(mode)` returns a fresh `{root,edges,nodes,tips}` object.
- Primates: gorilla outgroup and human/chimp common ancestor, annotated
  approximately 6–7 million years ago. Dinosaurs: crocodilians outside the
  dinosaur clade; birds within theropods; Triceratops and T. rex are extinct tips.
- These are **pruned cladograms**, not a dated tree, complete taxonomy or a
  claim that the living tip species were ancestors of one another. Branch lengths
  and equal tip positions do not mean equal age. No arbitrary-tree layout engine.

### Genetics — `explain/pieces/bio2/genetics.js`

`EXPLAIN.genetics.draw(ctx,V,{p,t,labels,highlight,mode:'mono',cross})`

- `mode`: `mono` defaults to `Aa × Aa`; `di` defaults to `AaBb × AaBb`.
- Optional `cross: [parent1,parent2]` overrides mode. Use two `A/a` alleles,
  optionally followed by two `B/b` alleles; parents must have matching loci.
  E.g. `['AA','aa']`, `['AaBb','aabb']`. A malformed cross falls back to the
  selected default in `draw`; computational `square`/`gametes` throw a clear
  validation error instead. Do not pass other loci to those computational APIs.
- `gametes(parent)` lists equally likely gamete slots; duplicates from homozygous
  loci are intentionally retained. `square(cross)` gives rows, columns, cells,
  genotype and phenotype counts, total combinations and `di`.
- Highlights: mono `dominant`, `recessive`; di `both`, `first`, `second`,
  `neither`; or an exact genotype such as `AaBb`.
- Default mono: 1 AA : 2 Aa : 1 aa and 3:1 phenotypes. Default di:
  9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb. The underscore means either allele.
- Assumes complete dominance, equal segregation, equal fertilization/viability;
  two-locus crosses assume independent assortment. Does not model linkage,
  codominance, incomplete dominance, epistasis, sex linkage or real family sizes.
  Leaders target an actually present phenotype; absent classes get explanatory
  text without a misleading leader.

### Cell division — `explain/pieces/bio2/cell-division.js`

`EXPLAIN.cellDivision.draw(ctx,V,{p,t,labels,highlight,mode:'compare',division:1,exchange:1})`

- `compare`: `division` 0–0.5 reveals mitotic products and meiosis-I products;
  0.5–1 reveals meiosis-II products. Both begin **after DNA replication**.
  This is an endpoint comparison, not chromosome trajectories.
- Model is 2n=4 (two homologous pairs, distinguished by length; parental origin
  by teal/blue). Initial X symbols have two chromatids. Mitosis ends with two
  2n=4 cells; meiosis I has two n=2 cells with replicated chromosomes; meiosis
  II has four n=2 products with one chromatid per chromosome.
- `crossover`: `exchange` 0–1 moves equal distal segments reciprocally between
  two non-sister chromatids in one replicated homologous pair. At 1, two
  chromatids are recombinant and two retain original ancestry.
- `products(exchange)` returns four `[proximalOrigin,distalOrigin]` arrays;
  values below 1 return the before state, 1 the completed exchange state.
- Highlights: `mitosis`, `meiosis`, `exchange`, `homologs`.
- Can teach ploidy, division count and reciprocal recombination. Does not model
  spindles, synaptonemal complexes, chiasma mechanics, molecular repair, oogenesis
  or human chromosome number. Crossover chromatids are spread apart for clarity;
  equal-segment movement is an explanatory device, not literal cellular motion.
  The comparison view omits crossing over and shows one assortment outcome.

### Food web — `explain/pieces/bio2/food-web.js`

`EXPLAIN.foodWeb.draw(ctx,V,{p,t,labels,highlight,nodes,edges})`

- `sample()` returns independent copies of the default nodes and edges.
- `nodes`: `{id,label,x,y,kind}`; `kind` is `plant`, `herbivore` or `predator`.
  `edges`: `[foodId,consumerId]`. Positions are in the diagram's design space.
- Malformed coordinates and missing-endpoint/self edges are skipped. Nodes
  closer than 170 units have their connecting edge omitted to avoid inverted
  arrows. Provide well-separated explicit coordinates for custom webs.
- Highlight any node id. The default has grass, grasshopper, rabbit, frog, snake
  and hawk; amber dots travel food → consumer, a symbolic energy transfer.
- Selected possible feeding links, not a species-resolved ecosystem census.
  Decomposers, omnivory, nutrient cycles, diets and seasonal variation are omitted.
  Icons are generic category symbols; names identify the organisms.

### Energy pyramid — `explain/pieces/bio2/energy-pyramid.js`

`EXPLAIN.energyPyramid.draw(ctx,V,{p,t,labels,highlight,base:10000,efficiency:0.1,unit:'kJ / m² / year',levels})`

- `levels`: one to four labels, **bottom to top**. Defaults to producers,
  primary, secondary and tertiary consumers. Values are `base * efficiency^i`.
- `values({base,efficiency,count})` returns unrounded values; `count` 1–4.
  Base is nonnegative, efficiency clamped to 0–1, labels rounded to 2 decimals.
- Highlights: level indices as strings (`'0'`–`'3'`) or `transfer`.
- Default values: 10,000 → 1,000 → 100 → 10 kJ/m²/year. Approximate 10% efficiency
  is an example, not a law. These are production rates, not standing biomass.
- **Widths are schematic** to keep upper levels legible; they are not a
  quantitative area/width encoding. Text values are authoritative. Does not
  compute food-web budgets, heat fluxes, biomass or recycling.

### Bacterium — `explain/pieces/bio2/bacterium.js`

`EXPLAIN.bacterium.draw(ctx,V,{p,t,labels,highlight,plasmid:true})`

- Parts/highlights: `wall`, `membrane`, `cytoplasm`, `dna`, `ribosomes`, `plasmid`.
  `plasmid:false` removes that optional feature and label.
- Representative rod body 2 µm long = 480 units; 1 µm scale bar = 240 units.
  `scale` exposes those dimensions. Internal structures are enlarged symbols.
- Basic prokaryotic organization, not an identified species, Gram stain or
  universal envelope plan. Outer membrane, capsule, pili and flagella omitted.

### Virus — `explain/pieces/bio2/virus.js`

`EXPLAIN.virus.draw(ctx,V,{p,t,labels,highlight,envelope:true,genome:'RNA'})`

- `envelope:false` removes lipid membrane and surface spikes and expands the
  capsid to the 100 nm example body diameter. `genome:'DNA'` draws a paired-strand
  symbol; other values default to the RNA symbol. These are example designs,
  not claims that all RNA is single-stranded or all DNA viruses are double-stranded.
- Highlights: `envelope`, `capsid`, `genome`, `spikes`.
- Body diameter excluding spikes 100 nm = 320 units; 50 nm bar = 160 units.
  `scale` exposes the calibration. Envelope-to-capsid ratio is schematic.
- A generic cutaway, not a particular virus, replication cycle or exact capsid
  symmetry. No assertion that all viruses have envelopes or that viruses are cells.

### Fungus — `explain/pieces/bio2/fungus.js`

`EXPLAIN.fungus.draw(ctx,V,{p,t,labels,highlight,kind:'yeast',bud:0.65})`

- `kind:'yeast'`: 6 µm mother diameter = 240 units; 2 µm bar = 80 units. `bud`
  0–1 grows a pre-existing small bud; it does not divide the nucleus or detach it.
- `kind:'hypha'`: 5 µm width = 100 units; 5 µm bar = 100 units. A short septate
  hypha with pores and nuclei. Width is measured perpendicular to its axis.
- `scales.yeast` and `scales.hypha` expose independent calibrations.
- Highlights: `wall`, `nucleus`, `vacuole`, `bud`, `septum`, `hypha` as applicable.
- Examples of unicellular and filamentous fungi, not their full life cycles or
  universal dimensions. No claim that every hypha is septate or uninucleate.

### Adaptive immunity — `explain/pieces/bio2/adaptive-immune.js`

`EXPLAIN.adaptiveImmune.draw(ctx,V,{p,t,labels,highlight,mode:'response',response:1})`

- `response` 0–1 explicitly reveals priming followed by effectors or memory.
- `mode:'response'`: antigen-presenting cell → helper T cell; helper support to
  antigen-recognizing B cells and killer T cells; B → plasma cell → antibodies;
  killer T → infected cell. Dashed arrows are helper signals, not cell conversion.
- `mode:'vaccine'`: vaccine antigen → recognition/presentation and B/T priming →
  memory B and T populations. Faster later responses are possible; no promise of
  complete or permanent protection.
- Highlights: `presenter`, `helper`, `b`, `plasma`, `killer`, `infected`,
  `memoryB`, `memoryT`, `antigen`. Only relevant ids appear in each view.
- `drawAntibody(ctx,x,y,size,color,angle)` also exports the reusable Y symbol.
- Intentionally simple T-dependent response. Omits MHC classes, co-stimulation,
  clonal expansion detail, lymphoid organs, innate immunity, affinity maturation,
  antibody neutralization mechanics and precise timing. Antigen recognition on
  B cells is shown; T recognition is represented by presentation, not free-antigen
  binding. Memory dashed rings are diagram notation, not real cell anatomy.

### Antibiotic resistance — `explain/pieces/bio2/antibiotic-resistance.js`

`EXPLAIN.antibioticResistance.draw(ctx,V,{p,t,labels,highlight,treatment:2})`

- `treatment`: 0 before; 1 during exposure; 2 descendants. Fractional values reveal
  the next panel; default 2. Resistant organisms carry coral markings from the start.
- Highlights: `variation`, `selection`, `inheritance`; `snapshots()` returns
  copies of counts 10 susceptible + 2 resistant → 2 resistant → 12 resistant.
- Shows selection and inheritance; does not give treatment advice, doses, kill
  rates or actual sample data. No mutation in response to a bacterium's need is
  depicted. Mutation and horizontal gene transfer are acknowledged as variation
  sources but their mechanisms are outside this piece.

## Review and verification

- `scenes/_assets-bio2.js`: 18 still cards, `explain:true`, `fps:24`,
  `duration:18/24`. Labels and build are on, time frozen to 2.25 s. Frames 0/16
  deliberately show a key intermediate stage. The remaining cards show completed
  diagrams. `assets/bio22/showcase.json` contains the exact frame descriptions.
- `FACTS-BIO2.md`: labels, claims, textbook bases and simplifications.
- `node scripts/check_bio2.cjs --report`: offline manifest execution, arithmetic
  and scale invariants, strict Canvas2D recording stub, API/finite-number checks,
  caller-state restoration, label toggles and repeated command traces.
- `assets/bio22/checks.json`: latest check result. `check-run-01.txt` preserves
  the initial run with six text-layout warnings; later runs are retained separately.
  Approximate text bounds use estimated glyph widths; they are not font measurements.
  `check-run-04.txt` is partial: PowerShell's `Select-Object -First` stopped the
  output pipeline (wrapper exit 1). Run 05 was captured in full and exited 0;
  the partial run remains retained and is not the final verification receipt.
- Final verification: 442 variant draw calls and all 18 showcase cards pass;
  zero approximate text bounds/overlap warnings. Actual beetle draw inputs retain
  survivor positions, ids and colours. These checks do not replace rendering.
- `assets/bio22/preflight.json`: 10 MiB peak additional disk budget, observed
  initial free space and an interim output inventory. `final-receipt.json` in
  the same directory records the final source hashes and bounded output size.
  No workspace copy or deletion.
  Workflow's external `space_guard.py` was unavailable within the permitted folder;
  a local read-only `shutil.disk_usage('.')` check preserved the 50 GiB reserve.
- **All 11 pieces are implemented; render/visual acceptance is pending for all.**
  No browser, app-control tool, network call, install, video or audio generation
  was used. The checker does not establish pixel determinism or watched motion.
- Main review targets for Claude: callout/branch intersections, actual Bahnschrift
  metrics, chromosome separation at scene size, contrast of dark beetles, and
  whether the immune role diagrams read clearly. No shared-kit change is needed,
  so no `KIT-REQUESTS.md` was added.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Cell walls, membranes, genomes, ribosomes and plasmids belong to their cell; mitosis and meiosis own their daughter cells. Food-web edges use food-to-consumer names.

Use the existing options argument: `only: ['cell/dna']`, `except: ['cell/dna']`, or `parts: {'cell/dna': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.bacterium.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-bio2.js), [nine stills](../../assets/bio2/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.


## How do chameleons change color?

`bio2ChameleonColor` is a sixteen-second Transformation using the shared page kit and motion service directly. One retained skin patch and its triangular crystal grid explain structural hue change in an adult male panther chameleon. The patch fills the left side; the grid fills the right. A neutral 184-pixel rival and its label wait in the lower right corner and climb together to the grid's corner over 1.2 seconds. All artwork exists at the opening.

Parts: `skin`, `stripe`, `species`, `inside-name`, `crystal-<row>-<column>`, `pigment-0` through `pigment-2`, `gap-ruler`, `gap-name`, `incoming-light`, `reflected-light`, `reflection-name`, `rival`, `rival-name`, `deep-layer`, `infrared`, `infrared-name`, and the shared `title`, `stage`, `note`. Eighteen circular crystals stay 44 design pixels across while their centre spacing grows from 64 to 84 pixels; pigment cells are mixed among them and stay in place. The reflected beam is 18 pixels thick with a retained 36-pixel color name, amber during the shift. Bigger jumbled deep-layer bricks fill a 64-pixel band across the final grid width and stay unchanged. The 9-pixel dashed infrared arrow has its 36-pixel label beside the downward leg, above the note. Dashed dim ink means invisible infrared, not red light.

Film scenes can place this piece with an ordinary view, seek with `p` or `phase`, hide shared annotations with `labels:false`, and select or transform its named parts through the usual parts options. Showcase frames 18, 19 and 20 are final, calm and midway states respectively. The last 2.6 seconds hold the finished picture. Bio2 claims C001-C012 give the scope and schematic limits.
