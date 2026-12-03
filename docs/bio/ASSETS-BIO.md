# Cells and life: reusable asset pack

Eight pieces are implemented, registered after the original pieces, and exposed through both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. These are assets and a still-frame review page, not a narrated film. On 26 November 2026 Claude reported successful engine renders of the original 16 frames and reviewed their science. Fix round 1 revises the layout and adds an anatomical heart. The revised engine render, watched animation and final visual acceptance are **pending**. Read `FACTS-BIO.md` alongside this guide.

## Files and loading

- `explain/pieces/bio/_helpers.js`: pack-local drawing, build, highlight and label helpers.
- `cell.js`, `dna.js`, `gene-protein.js`, `division.js`, `immune.js`, `heart.js`, `lungs.js`, `muscle.js` in that directory.
- `explain/_manifest.js`: nine entries appended; DNA loads before gene-to-protein because that piece uses its complement table.
- `scenes/_assets-bio.js`: seventeen review stills; `explain: true`, `fps: 24`, `duration: 17 / 24`.
- `assets/bio/showcase.json`: frame numbers 0–16 and descriptions for the reviewer. Existing frame indices are preserved; frame 16 is the anatomical heart.
- `scripts/check_bio.cjs`: dependency-free offline checks. Run `node scripts/check_bio.cjs` from this folder. Each run retains a separate timestamped JSON receipt under `assets/bio/`.
- `scripts/bio_preview.cjs` and `scripts/bio_preview.py`: optional offline Canvas-command replay using the already-installed Pillow and Windows fonts. Output is an approximation, not an engine render. Round-1 previews and the explicit source checkpoint are in `review/bio-fix-r1/`.

The existing kit, renderer and six original pieces are unchanged. Their SHA-256 hashes are checked against the values read before editing. No browser, network, installs, videos or workspace copies were used. New text files plus receipts were budgeted at **20 MiB peak additional C: usage**, against 309,813,342,208 bytes free before writing and a 53,687,091,200-byte reserve. The Workflow guard is outside this task's permitted folder and absent inside it; a local read-only free-space calculation was used instead.

## Shared calling convention

```js
const V = FLAT.view(0, 15, 1); // geometry origin at (640,345)
EXPLAIN.cell.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.2), t,
  variant: 'animal', labels: true, highlight: { nucleus: 0.8 }
});
```

`V = {ox, oy, s}` maps local pixels to the screen. Omitted `V` defaults to `(640,360)` at scale 1. Pieces draw no ground, title or footer. The review scene supplies those using `FLAT`. Coordinates and callout rows target a **1280×720 frame at scale 1**; use `labels:false` when combining small pieces, then place your own `FLAT.callout`s. The labels' font remains 36 screen pixels, while internal letters/captions scale with the geometry. Large zooms with built-in labels require a new scene layout.

| Common option | Contract |
|---|---|
| `p` | Build from 0 to 1; default 1. Zero draws nothing. Components stagger, fade and gently overshoot with `FLAT` easing. |
| `t` | Seconds; default 0. Pure deterministic input, no accumulated simulation state. Secondary movement includes process particles and breathing callout rings. |
| `alpha` | Overall opacity 0–1; default 1. Zero draws nothing. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list selects helper label IDs. |
| `highlight` | One ID, an array of IDs, or `{id: strength}` with strengths 0–1. Coral emphasis; unknown IDs are ignored. A hidden stage-specific structure stays hidden. |

Non-finite numeric controls fall back to defaults; progress values clamp to 0–1. Missing or unknown variants/modes use the first documented mode. Context must be a real Canvas 2D context; the manifest dependencies must load first. No external textures, fonts, asynchronous loads or DOM calls are required by the pieces.

Pack-local callouts retain `FLAT.callout` text animation but clip its automatic leader and draw explicit routes to the inner edge of the underline. The optional ninth spec field is a list of local waypoints. `EXPLAIN.bio.labelLayout(ctx,V,spec)` exposes the font-measured route and bounds for layout checks. Interior cutaway labels cross the enclosing boundary where necessary; routes avoid unrelated internal parts and text. The original kit is unchanged.

## 1. Cell — implemented; visual review pending

`EXPLAIN.cell.draw(ctx,V,{variant:'animal'|'plant', ...common})`

`EXPLAIN.cell.anchor(id,V,{variant})` returns a completed-build screen point, or `null` for an unavailable/unknown part. Plant means a photosynthetic plant cell, not every plant cell.

Callout/highlight IDs: `membrane`, `cytoplasm`, `nucleus`, `nucleolus`, `roughER`, `smoothER`, `golgi`, `mitochondria`, `ribosomes`; animal adds `lysosomes`; plant adds `wall`, `chloroplasts`, `vacuole`. The plant vacuole fills the centre and the nucleus sits toward the edge. Rough ER has ribosome dots; smooth ER does not. Mitochondria have folded internal lines; chloroplasts have stacked internal discs. Free ribosomes are also shown. All these parts have independent labels and emphasis.

Round 1 adds gentle radial shading, an inner membrane rim, sparse membrane marks and deterministic drifting cytoplasmic specks. These are decorative depth cues. Built-in callouts use clear perimeter anchors; `anchor()` remains a general identification point for custom scenes.

Can show a simplified cutaway, organelle identification, and animal/plant comparison. Cannot show membrane transport, organelle trafficking, real 3D morphology, all cell types or measured organelle sizes/counts. Plant lysosomal activity is represented by the lytic central vacuole, not an animal-style lysosome icon. Review frames **0–1**.

## 2. DNA — implemented; visual review pending

`EXPLAIN.dna.draw(ctx,V,{sequence:'ATGCCGTA',turn,unzip:0,...common})`

- `sequence`: 4–12 A/C/G/T characters; case and whitespace normalised. Invalid input falls back to `ATGCCGTA`, rather than displaying invented base identities.
- `turn`: projection angle in radians. Default `t*0.45`; set explicitly to hold rotation.
- `unzip`: 0 paired, 1 fully separated. Opens progressively from the right end; backbones stay connected.
- Highlight/callout IDs: `backbone`, `bases`, `unzip` (last callout appears only while unzipping). During opening, the paired-bases callout follows a still-paired rung and disappears when none remain.
- `model(o)` returns each rung's coordinates, base, complementary base and opening fraction. `sequence(value)`, `complement`, and `colors` are available to other pieces.

Can show complementarity, opposite strand directions, a rotating helix projection and separation. Cannot show atomic bonds, exact helical pitch/grooves, helicase, replication machinery or DNA replication. The rung count and turns are layout choices. Base letters are suppressed where a rotating rung becomes too short; the pair legend stays legible. End-direction labels move apart near projected crossings. Review frames **2–3**.

## 3. Gene to protein — implemented as a simpler teaching model; visual review pending

`EXPLAIN.geneProtein.draw(ctx,V,{mode:'transcription'|'translation',progress,example:'short',...common})`

- `progress`: 0–1; otherwise `clamp(t/8)`, one pass. At 1 translation reaches release.
- `example:'short'`: RNA `AUG GCU UUU UGA` → Met, Ala, Phe, stop.
- `example:'glycine'`: RNA `AUG GGU UCU UAA` → Met, Gly, Ser, stop.
- IDs: `template`, `polymerase`, `mrna`, `ribosome`, `trna`, `chain`; only labels for the current mode are shown. At stop, the tRNA callout becomes “Release factor”.
- `model(o)` returns coding/template DNA, RNA, codons, amino-acid identities, active codon, transfer phase, chain length and release state. `examples` exposes the short library.

Transcription advances polymerase over the 3′→5′ template while RNA grows 5′→3′. Translation docks a matching anticodon, transfers an amino acid, fades the departing tRNA and eases to the next codon. The nascent chain grows after transfer. A stop codon gets a release-factor symbol, never a tRNA/amino acid.

Round 1 uses a filled cloverleaf tRNA: the amino acid sits on the upper acceptor end and the anticodon sits in the enlarged bottom loop, separated visually from the ribosome. This spacing is for legibility, not molecular docking distance. Amino-acid beads are wider, with padding around their 36 px names. The chain leader attaches above its oldest bead; the tRNA callout changes after transfer and disappears with the departing tRNA.

Can show sequence relationships and a compact one-codon-at-a-time explanation. Cannot show a full gene, arbitrary protein sequences, RNA splicing/capping/polyadenylation/export, detailed ribosome A/P/E-site choreography, charging of tRNAs, energetic stoichiometry or protein folding. The three-residue products are illustrative peptides, not complete functional proteins. Nuclear transcription and cytoplasmic translation are separate views, with processing omitted. Review frames **4–5**.

## 4. Cell division — implemented; all five stages available; visual review pending

`EXPLAIN.division.draw(ctx,V,{progress,stage,stageProgress:0.5,...common})`

`stage` is `prophase`, `metaphase`, `anaphase`, `telophase` or `cytokinesis`. A named stage takes precedence; `stageProgress` selects 0–1 through that stage. Otherwise `progress` overrides `clamp(t/12)`. Boundaries are 0, .22, .40, .65, .82, 1; these are editorial timing, not cell-cycle duration data.

`model(o)` exposes stage, envelope/spindle state, positions, sister separation, furrow and counts. `stages` is the name list. IDs: `chromosomes`, `spindle`, `nucleus`, `membrane`. Nuclear-envelope callouts replace spindle callouts when the spindle is absent; the membrane callout becomes cleavage furrow during cytokinesis.

Can show four duplicated chromosomes aligning, sisters moving centromere-first to opposite poles, re-forming nuclei and animal-cell cleavage. All five stages can be scrubbed with one control. Cannot show DNA replication, checkpoints, meiosis, plant cell-plate formation or a human karyotype. Prometaphase is folded into late prophase. Review frames **6–7** show metaphase and anaphase; the other stages were exercised in offline calls, not visually reviewed.

## 5. Immune response — implemented as one clearance route; visual review pending

`EXPLAIN.immune.draw(ctx,V,{bind,engulf,...common})`

Default `bind=clamp(t/3)` and `engulf=clamp((t-3)/5)`. Explicit values hold either phase. Any `engulf>0` implies fully bound antibodies. Pseudopods extend around the particle and a closed phagosome appears at `engulf>=.88`; it remains visible in cutaway inside the phagocyte. `model(o)` returns coating/enclosure state and the virus position.

IDs: `virus`, `proteins`, `antibodies`, `phagocyte`, `phagosome`. Low-level `virus(ctx,x,y,r,o)` and `antibody(ctx,x,y,angle,scale,o)` draw individual symbols in the current coordinate system; callers supply their own build animation and labels. An antibody's local arm tips face upward, its stem downward; angle is radians.

Can show surface-protein recognition and antibody-assisted phagocytosis of a generic enveloped particle. Cannot show the whole immune system, infection, neutralisation kinetics, complement, receptor signalling, digestion, antigen presentation or memory. The phagocyte is not the source of the depicted antibodies. Review frames **8–9**.

## 6. Heart and circulation — flow map and anatomical cutaway; revised review pending

`EXPLAIN.heart.draw(ctx,V,{style:'map'|'anatomy',mode:'chambers'|'circulation',flow:1,...common})`

`style:'map'` is the default. Its chamber study uses short inlet/outlet stubs so valve leaders have clear access; its circulation study retains the complete lung/body loops. `style:'anatomy'` uses a heart-shaped anterior cutaway, atria above ventricles, a visibly thicker left ventricular wall, an arching aorta, pulmonary trunk and branches, pulmonary venous entry, and separate superior/inferior venae cavae. Both styles keep the four chamber/valve identities and normal net flow direction. Both modes work in either style: `chambers` labels chambers/valves, while `circulation` labels vessels. Anatomy keeps its cutaway in either mode and does not add the map's remote lung/body boxes.

`flow` is 0–1 particle speed; 0 removes travelling particles while keeping arrows. `t` changes particle positions. Four valves are fixed directional gate symbols, not open/closed heartbeat phases. Gradients, vessel highlights and sparse wall marks add depth without simulating tissue mechanics.

IDs: `ra`, `rv`, `la`, `lv`, `tricuspid`, `pulmonary`, `mitral`, `aortic`, `lungs`, `body`, `venaCava`, `pulmonaryArtery`, `pulmonaryVein`, `aorta`. `routes` exports each path's ID, endpoints, oxygenation class and points; `valves` exports symbol positions/directions.

Anatomy adds `superiorVenaCava` and `inferiorVenaCava`; `anatomyRoutes` and `anatomyValves` expose its geometry. `pulmonaryArtery` labels the pulmonary trunk in anatomy. `lungs`, `body` and the combined `venaCava` are map-specific IDs.

Route: body → venae cavae → right atrium → tricuspid valve → right ventricle → pulmonary valve/arteries → lungs → pulmonary veins → left atrium → mitral valve → left ventricle → aortic valve/aorta → body. Right heart is viewer-left. Red/coral and blue are oxygenation conventions; both kinds of real blood are red.

Can show four chambers, four valves, great-vessel relationships and the two circuits' net directions. Anatomy remains a diagram: the posterior left atrium is projected into view, vessel courses and spacing are adjusted for readability, and chamber/wall dimensions are not measured. Cannot show detailed surgical anatomy, valve leaflet mechanics, a cardiac cycle, pressure/ECG data, coronary circulation or fetal circulation. Concurrent moving dots represent ongoing circulation, not all valves opening together. Review frames **10–11, 16**.

## 7. Lungs — implemented; visual review pending

`EXPLAIN.lungs.draw(ctx,V,{mode:'airways'|'exchange',breath,airflow,exchange:1,...common})`

- Airways: `breath` 0–1 holds expansion; otherwise a slow breathing cycle is driven by `t`. `airflow:'in'|'out'|'none'` overrides the airway arrow. Without an override, the arrow follows expansion/contraction; an explicit held breath pose has no arrow.
- Exchange: `exchange` 0–1 sets gas and blood-particle speed; 0 holds positions. O₂ moves from air to blood and CO₂ from blood to air.
- IDs: `trachea`, `bronchi`, `bronchioles`, `alveoli`, `capillary`, `oxygen`, `carbonDioxide`, `barrier`.

Can show airway branching, a greatly enlarged alveolar sac, the thin air/blood interface, and normal net gas exchange. Cannot show measured branching counts, lobes, pleural pressure/diaphragm mechanics, a complete diffusion simulation, haemoglobin binding or gas disease states. Review frames **12–13**.

## 8. Muscle — implemented as a sliding-filament schematic; visual review pending

`EXPLAIN.muscle.draw(ctx,V,{contraction,cycle,...common})`

`contraction` 0–1 holds length; otherwise `clamp(t/6)` shortens once. `cycle` 0–1 holds an illustrative cross-bridge phase; otherwise it repeats with `t`. Heads have offset phases. In the overlap region, attached tips sweep toward the centre on each side, then detach and recover.

IDs: `actin`, `myosin`, `heads`, `zDiscs`, `overlap`. `model(o)` returns Z-disc half-spacing, fixed filament lengths, overlap and cycle. Drawing units: actin 235, thick filament 390, Z-disc half-spacing 380→285; these are **not biological measurements**.

Can show shortening between Z discs with fixed thick/thin filament lengths and more overlap. Cannot show calcium/troponin/tropomyosin regulation, ATP binding/hydrolysis, force/velocity, filament lattice geometry or whole-muscle motion. It is a conceptual cross-bridge illustration, not a mechanochemical simulation. Review frames **14–15**.

## Verification and reviewer handoff

The offline checker loads the real manifest/kit in Node, then uses a strict Canvas API stub. It checks dependency registration, finite arguments and radii, opacity, balanced saves/restores, all process modes and build endpoints, labels off, deterministic draw-command streams, sequence identities, chromosome conservation, circulation connectivity in both heart styles, fixed filament lengths and enclosure states. It also checks showcase text clearance, leaders/underlines against text, the map's valve leaders against chamber rectangles, amino-acid name padding and anticodon/ribosome clearance. Each receipt hashes the bio source, scene, records and checker.

Default text checks estimate glyph widths. The round-1 check can use the preview's measured Bahnschrift widths and approximate Segoe UI fallback: `node scripts/check_bio.cjs --metrics review/bio-fix-r1/proxy-v4/metrics.json`. Text heights remain estimates. This is not browser font shaping or a complete arbitrary-state occlusion proof.

The supplied original 16 engine frames were opened and inspected before editing. Revised previews were inspected across all 17 frames, including a 475 px contact sheet. The Pillow replay approximates gradients, line joins, clipping, font fallback and compositing; it does **not** establish engine pixels, watched motion or browser compatibility. The next engine review is frames **0–16** from `_assets-bio`, followed by process scrubbing, especially helix crossings, transcription/translation transitions, the closing phagocyte membrane, and mitosis envelope/furrow transitions.

The first retained check receipt (`check-2026-11-26T14-58-28-148Z.json`) failed because the checker's expected `film.js` hash was transcribed with one extra `e`; the recorded actual hash matches the pre-edit observation. The checker literal was corrected. That receipt is retained as a failed run, not rewritten. Consult the later receipt(s) for the current result.

The original delivery passed 338 checks and 344 draw calls. Round 1 expands this to **356 checks and 362 draw calls**, with separate retained receipts. Its first check caught footer wrapping, a DNA overlap, immune leaders crossing text, and extra test instrumentation affecting the fresh-load trace comparison; those were corrected without rewriting that failure.

## Fix round 1 — 26 November 2026

- Rerouted leaders throughout the pack; corrected the heart valve and growing-chain crossings, callout end anchors, and additional cell/DNA/transcription/immune/lung/muscle conflicts.
- Enlarged amino-acid beads, replaced the cross-like tRNA with a cloverleaf, and separated its anticodon from the ribosome.
- Added anatomical heart style and showcase frame 16; retained map style and existing frame indices.
- Added restrained cell/heart depth and shortened footer wording where needed to retain edge clearance at 36 px.
- Updated this guide and the fact/simplification ledger. `review/bio-fix-r1/before/receipt.json` identifies the minimal 14-file source checkpoint and hashes the original review PNGs. Original renders and intermediate failures/previews remain intact. Round-1 peak additional disk use was bounded at 20 MiB from 310,498,398,208 bytes free, preserving the 50 GiB reserve.
