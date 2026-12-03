# Dinosaur and deep-time asset pack

Built 26 November 2026 inside `dino-lab`, following `brief.md`, `EXPLAIN.md`, `FACTS.md`, the existing kit and all six existing pieces. These are reusable drawing assets and a still-frame review scene. No film, narration, audio, new raster images, network requests, installs or browser sessions were made.

**Status, fix round 1:** all eight asset types remain implemented and registered. Claude's supplied contact sheet and all 16 full-size original renders were inspected. His review reports error-free rendering and confirms the periods, selected lengths, posture, feathered Velociraptor and non-dinosaur facts; it rejects the original crude artwork and obstructing leaders. The revised source uses curved animal silhouettes, layered shading and fixed card labels, and passes 648 offline checks. **Fresh rendering, actual font clearance and artistic acceptance of this revision remain pending.** These are stylized teaching reconstructions, not production character rigs or measured anatomical restorations. See [round-1 notes](review/dino-fix-r1/ROUND-1.md) and the factual qualifications in [FACTS-DINO.md](FACTS-DINO.md).

## Files and load order

`explain/_manifest.js` appends these after the existing narrator:

1. `explain/pieces/dino/_helpers.js` — private FLAT adapters.
2. `explain/pieces/dino/geologic-time.js` — `EXPLAIN.geologicTime`.
3. `explain/pieces/dino/dinosaur.js` — `EXPLAIN.dinosaur` and its eight-entry library.
4. `explain/pieces/dino/size-comparison.js` — `EXPLAIN.sizeComparison`.
5. `explain/pieces/dino/not-dinosaurs.js` — `EXPLAIN.notDinosaurs`.
6. `explain/pieces/dino/family-tree.js` — `EXPLAIN.dinoTree`.
7. `explain/pieces/dino/fossil.js` — `EXPLAIN.fossil`.
8. `explain/pieces/dino/kpg.js` — `EXPLAIN.kpg`.
9. `explain/pieces/dino/feathers.js` — `EXPLAIN.feathers`.

Each public piece also registers in `EXPLAIN.pieces`. Shared helpers stay in this pack. `flat.js`, `film.js` and the six pre-existing pieces are unchanged, checked against hashes recorded before editing. No kit changes are requested.

Review files: `scenes/_assets-dino.js`, `assets/dino/showcase.json`. Records: this file and `FACTS-DINO.md`. Offline checker: `scripts/check_dino_assets.cjs`; timestamped, retained reports under `assets/dino/checks/`.

## Common contract

```js
const V = { ox: 0, oy: 0, s: 1 };
EXPLAIN.geologicTime.draw(ctx, V, {
  p: 1, t: 2.4, labels: true, alpha: 1,
  zoom: 1, highlight: 'jurassic'
});
```

- Most `draw(ctx, V, o)` calls use a **1280×720 local plate**. `V` translates/scales the entire plate, including type; use `s:1` for 36 px labels. Pieces do not paint a full-frame ground; the hosting scene calls `FLAT.ground`.
- `p:0..1` builds the asset. Default 1; exactly 0 emits no drawing commands. Groups fade/rise with FLAT easing and stagger, with a small overshoot except in the scale comparison. `alpha:0..1` fades the whole piece. Default 1.
- `t` is seconds, default 0; controls deterministic secondary details, blink, particles, feather sway and callout rings. It does **not** automatically advance a geological age, fossil stage or impact phase. A host timeline explicitly drives those controls.
- `labels:false` keeps panel/card names, values, axes and depicted content; titles, notes and picture-detail callouts with their leaders hide. Default true. Structural tree branches, arrows and measurement-related emphasis can remain.
- `highlight` accepts a string key or `{key: strength}` with strengths 0..1. Coral is emphasis. Teal/blue are structures; amber glows are confined to impact energy.
- Draw calls save/restore their context. They use standard Canvas 2D calls and actual FLAT APIs, with no `Path2D`, offscreen canvases, image loads, font loads, `document` access or asynchronous work.
- Non-finite common numeric controls fall back to defaults. Unknown species produce no animal/comparison; unknown named views use the documented default view. Custom data utilities expect valid, finite coordinates and colours; they are not general-purpose validators for arbitrary untrusted objects.

## Asset calls, states and limits

### 1. Geologic time

`EXPLAIN.geologicTime.draw(ctx,V,{zoom,p,t,labels,highlight,range})`

`zoom:0` shows the full Earth eon context plus an independently expanded Phanerozoic era/period window. `zoom:1` expands that lower window to the Mesozoic; intermediate values interpolate its dated limits with easing. `range:[olderMa,youngerMa]` optionally selects any valid lower window. Top and lower bands have different, explicitly labelled scales. Individual band widths are linear in elapsed time. Early intervals with no relevant Phanerozoic data produce empty lower bands rather than invented eras.

Highlights are lowercase interval ids: `hadean`, `archean`, `proterozoic`, `phanerozoic`, `paleozoic`, `mesozoic`, `cenozoic`, or any period id in `periods`. Exposed data: `eons`, `eras` (Phanerozoic only), `periods` (Phanerozoic only). Narrow labels are intentionally omitted when they cannot fit at 36 px; zoom or select `range` to inspect them. Precambrian eras/periods, epochs and ages are not supplied.

Reusable utility: `band(ctx, items, [x,y,w,h], [older,younger], o)`, where items are `{id,name,older,younger,color}`. It clips interval endpoints numerically to the displayed age window. `xAt(age,range,x,w)` exposes the mapping. No equal-width substitution is used for unequal periods.

Dates follow a **frozen, rounded educational convention**, including the brief's requested 145.0 Ma Jurassic/Cretaceous boundary. This is not advertised as the latest ICS chart. The full date ledger and limitations are in FACTS-DINO.

### 2. Dinosaur gallery and individual animals

`EXPLAIN.dinosaur.gallery(ctx,V,{page:0|1,p,t,labels,highlight})`

Page 0: T. rex, Triceratops, Stegosaurus, Brachiosaurus. Page 1: Velociraptor, Spinosaurus, Ankylosaurus, Parasaurolophus. Portraits use independent fits and are **not at common scale**. Each card has a fixed name at the top, period at the lower left and approximate adult length at the lower right, without leaders through the animal.

`EXPLAIN.dinosaur.draw(ctx,V,{species,p,t,labels,highlight,scaleBuild,color})`

Individual animal coordinates differ from the plate contract: **tail x=0, snout x=1000, ground y=0**, with negative y above ground. Use `V.s = wantedLengthPx / 1000`. For example, a 12 m T. rex at 40 px/m uses `{ox:100,oy:550,s:0.48}`. Its built silhouette spans precisely the chosen horizontal length. At small scales use `labels:false` and fixed screen-space text outside the animal. The built-in individual labels are below the feet, in local animal coordinates.

Species ids: `trex`, `triceratops`, `stegosaurus`, `brachiosaurus`, `velociraptor`, `spinosaurus`, `ankylosaurus`, `parasaurolophus`. `library` exposes each name, period, selected length, palette colour and drawing geometry. Round 1 replaces polygon rendering with `outline` Bézier commands and `legs` definitions; `body` retains the outline endpoints for inspection. Draw calls and options are unchanged. `height` is a conservative approximate silhouette envelope used for layout, **not a measured species maximum**.

Each animal has a species-specific curved outline, shaded near/far limbs, a lighter belly, clipped rim light and an eye. Distinguishing features include the deep T. rex skull and two-fingered arms, Triceratops frill/beak/three horns, two alternating Stegosaurus plate rows and four tail spikes, Brachiosaurus high shoulders and longer forelegs, Velociraptor feathered wings and raised sickle claw, Spinosaurus narrow snout/sail/short hindlimbs, Ankylosaurus armour and club, and Parasaurolophus curved tubular crest.

Species-id highlights underline the animal. `plates`, `sail` and `feathers` accent the corresponding parts. `scaleBuild:false` preserves physical scale during build. `t` supplies blink and a small interior breathing mark; feet, tail and snout do not move. Supported, elevated tails; no tail-dragging stance. Velociraptor has body fringe, forelimb feathers, tail feathers and a raised second-toe claw. Hands and feet have separate geometry.

**Cannot show:** walking, feeding, turns, skeletal articulation, soft-tissue certainty, validated gait, specific specimens or exact body-volume comparisons. Spinosaurus posture and ecology remain disputed; its image cannot resolve those questions. Colour and small flank marks are design conventions.

### 3. Size comparison

`EXPLAIN.sizeComparison.draw(ctx,V,{species:'brachiosaurus',length,p,t,labels,highlight})`

One dinosaur, a **1.75 m adult human reference**, and a **12 m × 3.2 m selected bus reference** share one isotropic metres-to-pixels scale and one baseline. No perspective or separate magnification. `length` can override the selected dinosaur estimate in metres; its approximate body proportions scale uniformly. `layout(species,length)` returns the chosen length, `s` (px/m), origins and ground. Highlights: `dinosaur`, `human`, `bus`.

Build fades/rises each group without individual scaling; resting contacts are aligned at p=1. Ruler is in metres. Human and bus are reusable via `human(ctx,x,ground,pxPerM)` and `bus(...)`. The bus is a schematic design reference, not a specific make/model. Comparisons teach **length**, not mass, volume or a population average.

### 4. Not dinosaurs

`EXPLAIN.notDinosaurs.draw(ctx,V,{page:0|1,p,t,labels,highlight})`

Page 0: pterosaurs and plesiosaurs. Page 1: mosasaurs and Dimetrodon. Name, identifying feature and relationship explain each exclusion. Highlights: `pterosaur`, `plesiosaur`, `mosasaur`, `dimetrodon`. Exposed `library` and `icon(ctx,id,x,y,s,o)` allow reuse elsewhere; glyphs occupy roughly 400 local units in length.

Silhouettes are curved, shaded schematic exemplars, not identifications of all members of a diverse group; marine/flier images are not to common scale. Names and descriptions occupy fixed card positions without body-crossing leaders. The family relationships, rather than swimming/flying or a sail, are the reasons for exclusion.

### 5. Family tree

`EXPLAIN.dinoTree.draw(ctx,V,{view:'tree'|'birds',p,t,labels,highlight})`

`tree`: traditional Ornithischia/Saurischia split, then Sauropodomorpha/Theropoda with birds inside theropods. `birds`: branches from theropods to an abbreviated Paraves fork with dromaeosaurids and the bird lineage. Velociraptor is an example cousin, not a direct bird ancestor. The second view's omitted branches include troodontids.

Highlights: `ornithischia`, `saurischia`, `sauropodomorpha`, `theropoda`, `birds`; the detail view also supports its node ids `other`, `paraves`, `raptors`. `nodes`, `edges` expose the main topology. `drawTree(ctx,nodes,edges,o)` accepts `{id,x,y,label}` nodes and `[parentId,childId]` edges; missing endpoints are skipped. `bird(ctx,x,y,s,t)` is a reusable bird glyph, also used in the survivors plate.

**Limits:** selected kinship relationships only; no time, divergence dates, branch lengths, ladder of progress or named ancestors. Early dinosaur branching is debated. No inference of birds descending from the traditionally “bird-hipped” ornithischian group.

### 6. Fossil formation

`EXPLAIN.fossil.draw(ctx,V,{stage:0..4,p,t,labels,highlight})`

`0` death/remains; `1` sediment burial; `2` mineral-filled pores, with possible replacement distinguished in text; `3` uplift and erosion; `4` exposure/discovery with excavation brush. Fractions interpolate burial height, mineral filling, uplift and exposure. The five-step rail stays available in every view; the explanatory text names the active integer stage. `t` moves symbolic sediment/groundwater particles. Highlight: `burial`, `minerals`, `uplift`, `discovery` (also `death`).

`bone(ctx,x,y,s,color)` is an anonymous long-bone diagram reusable for other body fossils. The cutaway shows the bone through sediment; it is not an empty underground cavern. Mineralization retains the original shape and may change composition; pore filling and replacement are different processes. This is a **solid simpler pathway**, not a sedimentary/taphonomic simulator. Processes may overlap and occur over highly variable times; this is not how every fossil forms.

### 7. K–Pg extinction

`EXPLAIN.kpg.draw(ctx,V,{view:'effects'|'survivors',phase:0..1,p,t,labels,highlight})`

`effects` has a globe/impact symbol and a causal chain: debris aloft, reduced sunlight/photosynthesis, cooling, disrupted food webs. `phase` advances the incoming object and debris illustration independently of build `p`; the causal explanation cards remain a diagram. `t` breathes the impact emphasis. The globe has a grid, **no invented continents**; its labelled point is not a geographic map projection.

`survivors` shows representative birds, small mammals, crocodilians and turtles, and states that all non-avian dinosaurs became extinct. These are selected surviving lineages, not a claim that every member survived or a complete survivors list. `survivor(ctx,id,x,y,s,t)` reuses each symbol. Highlights match `impact`, `debris`, `darkness`, `cooling`, `food`, and the four survivor ids.

No impact-size estimate, exact timeline, numerical climate model, global-fire certainty or species-by-species extinction probability is depicted. Deccan volcanism and other contemporary changes are omitted; see FACTS-DINO for scope.

### 8. Feather forms and structure

`EXPLAIN.feathers.draw(ctx,V,{view:'forms'|'detail',p,t,labels,highlight})`

`forms`: filament, downy tuft, vaned feather, asymmetric flight feather. **Dashed links signify a simplified inferred model**, not an observed universal progression. No scale physically morphs into a feather. `detail`: enlarged shaft, barbs, barbules and hooklets, with asymmetry qualified as occurring in many wing flight feathers.

`feather(ctx,x,y,size,{kind,p,t,highlight})` draws any of the four `kinds` (`filament`, `tuft`, `vaned`, `flight`) from a base at x,y. Size is a nominal local height; silhouettes and stroke ends can exceed it slightly. Highlights accept these kind names, `shaft`, or `barbs` for the vaned forms. `t` gives a subtle sway, not an aerodynamic simulation. The hooklet inset is schematic and not at a common scale with the full feather.

**Limits:** morphology and evidence/model distinction only. No proof of a single evolutionary path, exact ancestral functions, dates, taxon assignments for each form or literal transformation from a flattened reptile scale. Detailed evolutionary origin remains a research topic.

## Review and checks

The review scene has **16 frames**, two per asset, `explain:true`, `fps:24`, `duration:16/24`. Frame descriptions in `assets/dino/showcase.json` exactly match the scene's `info().labels`. It is a set of stills, not a 0.67-second teaching video. External review entry: `index.html?scene=_assets-dino`. Each frame sets its own fixed illustrative time, independent of render history.

Run the local non-rendering checker:

```text
node scripts/check_dino_assets.cjs
```

It loads **the actual manifest** in Node's VM, including the original libraries, then calls the pieces and scene against an explicit Canvas API recorder. It checks registrations, required dates and continuity, proportional age mapping, every species/view, fractional stages, build endpoints and intermediates, hidden labels, alpha, non-finite common controls, unknown species, positive geometry, save/restore balance, reverse-order command determinism and unchanged protected files. An additional bounds check verifies every fully built dinosaur has tail x=0, snout x=1000 and feet y=0, including limb stroke caps. It is not a renderer and cannot establish artistic or anatomical acceptance.

The first retained report passed 612 checks but did not test limb endpoints. Manual code review then found the shared limb helper incorrectly treating forelimbs as feet and using thick caps below ground. The correction separates hands, tapers ankles, keeps feet on the baseline and adds the missing silhouette bounds checks. That history is retained rather than treating the first pass as visual approval.

The original pre-review receipt is retained: [26 November 16:00:31 UTC](assets/dino/checks/2026-11-26T16-00-31-399Z.json), 644 passing checks. It did not establish visual quality, as Claude's renders demonstrated.

Current round-1 receipt: [26 November 16:15:59 UTC](assets/dino/checks/2026-11-26T16-15-59-902Z.json): **648 checks passed, zero failures, zero approximate text warnings**. Additional checks protect the periods/length estimates, require curved outlines, prevent large FLAT callouts from returning to the revised animal/detail plates, and catch the geological date-formatting defect. Bounds checks account conservatively for clip rectangles; they do not rasterize curves or prove visible clearance. Zero text warnings do **not** prove real font layout. No known runtime exception remains in the exercised API contract.

Round 1 also revises the non-dinosaur and survivor silhouettes, bird glyph, comparison labels, fossil caption, impact caption and feather leaders; the full-time overview caption and Mesozoic date formatting are corrected. The 16-frame scene, facts, public calls and original kit remain unchanged. A fresh Claude render should check the new silhouettes at display size, card/footer clearance, the human/bus labels, impact caption and feather-detail leaders. Watched playback has not been tested.

## Storage and preservation

Initial build: no workspace copy, backup tree, deletion or external write was performed. Before writing, free C: was **310,068,682,752 bytes**; bounded planned additional use was **16,777,216 bytes**, leaving far more than the **53,687,091,200-byte** reserve. Its final storage check reported **309,811,113,984 bytes free**. Other system activity can change free space independently. The external Workflow helper was not accessed because this task explicitly restricts work to this folder; the equivalent byte calculation used Python `shutil.disk_usage('.')`.

Round 1: the 13 relevant source/record files were preserved before editing under `review/dino-fix-r1/before/`, totaling **103,189 bytes**, with reopened hashes checked in [preservation.json](review/dino-fix-r1/preservation.json). This is a minimal explicit preservation set, not a workspace copy. The supplied review images remain untouched. Free C: before the revision was **309,778,599,936 bytes**, with **33,554,432 bytes** bounded additional use and the same reserve. No deletions, external writes, new render caches or dependency downloads occurred. No more-than-1-GB copying occurred. All check reports remain separate.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Gallery cards own each animal and its limbs, continuous body surface and distinctive features. Fossil strata and bone belong to the cutaway. Tree edges use parent-to-child names.

Use the existing options argument: `only: ['stegosaurus']`, `except: ['stegosaurus']`, or `parts: {'stegosaurus': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.dinosaur.gallery(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-dino.js), [nine stills](../../assets/dino/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.
