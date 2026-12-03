# Neuro2 reusable asset pack

Built 26 November 2026 from `brief.md`. All eight requested topic groups are covered by **21 reusable pieces**,
one private helper and **30 review stills**. These are assets and a review contact sequence, not a narrated film.
No browser, network, app-control tool, install, video, audio or outside-folder workspace was used.

**State of every piece: implemented; offline execution checked; rendered visual review pending.** The fact ledger
is [FACTS-NEURO2.md](FACTS-NEURO2.md). Claims use established textbook accounts, with source-access limits stated
there. No artistic or scientific expert approval is implied by a passing software check.

## Files and loading

- `explain/pieces/neuro2/`: `_helpers.js` and the 21 named files in the table below.
- `explain/_manifest.js`: only appended entries, after the six original pieces; helper first, chart before its users.
- `scenes/_assets-neuro2.js`: review scene, `explain: true`, `fps: 24`, `duration: 30 / 24`; frames **0–29**.
- `assets/neuro2/showcase.json`: exact frame/label pairs for that scene.
- `scripts/check_neuro2.cjs`: offline Node checker, no dependencies or browser.
- `assets/neuro2/preservation-before.json`: protected-source hashes and storage bound.
- `assets/neuro2/check-*.json`: retained, separate check receipts, including the first layout warnings.
- This guide and `FACTS-NEURO2.md`.

The original `flat.js`, `film.js`, `_films.js`, six original pieces, `EXPLAIN.md`, `FACTS.md`, and
`scenes/_explain-pieces.js` have unchanged SHA-256 hashes (12 files). No kit change was needed.

## Common call and timeline states

Every piece is an IIFE registering both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. Use:

```js
EXPLAIN.visionPathway.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: FLAT.seg(t, start, start + 1.4),
  t,
  highlight: 'nasal',
  labels: true,
  alpha: 1
});
```

Unlike the old brain's normalized anatomical units, **all new pieces use local 1280 × 720 design pixels**.
`V={ox,oy,s}` maps those pixels into the caller's canvas; omitted `V` is identity. `FLAT.view(640,360,1)` is also
identity at 1280 × 720. A smaller `s` also scales type, so compose at `s=1` when full-size 36 px labels matter.

- `p`: 0–1, default 1. Zero draws nothing. Shapes, paths and labels build with the kit's easing/stagger;
  shape and label entrances use slight overshoot. This is reveal progress, **not biological time**.
- `t`: finite seconds, default 0. Drives deterministic signal travel, edge glints, rings or chart reading cursor.
  The pack has no accumulating simulation state. The same time/state always draws the same command sequence.
- `labels`: default true. False keeps content names, values, card bodies, axes and real colour keys; titles, detail/explanation callouts and caveat footers hide. When composing an educational
  scene without these labels, carry the relevant simplification notice into the scene's own labels.
- `highlight`: a named id, array of ids, or map `{id: amount}` (0–1). Highlights are editorial emphasis, not evidence
  that a highlighted region is the only active structure. IDs are listed below. Unknown IDs have no effect.
- `alpha`: 0–1, default 1. Zero draws nothing. Calls balance `save`/`restore` and preserve caller state.
- `animate:false`: stops travelling sparks on shared arrows and the sleep EEG reading cursor. It does **not** freeze
  decorative edge glints or highlight rings; freeze `t` for a completely fixed pose.

Pieces do not paint a background or a title. The scene uses `FLAT.ground` and a 42 px title; pieces use `FLAT.C`,
36 px labels/notes, `FLAT.callout`, easing, paths, arrows, glows and rings. Notes sit near y=679. Layouts reserve the
top title band. Place a piece in a fresh drawing layer or call the ground first; a piece does not erase prior frames.

## Asset inventory, controls and limits

Each row's call is `EXPLAIN.<name>.draw(ctx,V,o)` and its file is `explain/pieces/neuro2/<name>.js`.
All rows share the implementation/check/visual-review state above.

| Name | Additional controls / highlight IDs | Shows | Scope limits | Review frame(s) |
|---|---|---|---|---|
| `lobes` | IDs `frontal`, `parietal`, `temporal`, `occipital`; `anchor(name,V)` | Existing lateral brain with four named lobes | Left side only, approximate boundaries; no exclusive function localization | 0 |
| `sensorimotor` | `mode:'strips'` or `'map'`; IDs `motor`, `sensory`, `leg`, `trunk`, `arm`, `hand`, `face` | Pre-/postcentral strips and an unrolled homunculus schematic | Map is deliberately distorted and incomplete; no measured cortical areas, no separate quantitative motor/sensory maps | 1–2 |
| `cerebellum` | ID `cerebellum` | Location, enlarged folia, coordination/balance/motor-learning roles | External view; no internal nuclei, peduncles or microcircuit | 3 |
| `brainstem` | IDs `midbrain`, `pons`, `medulla`; `anchor(name,V)` | Three divisions and selected overlapping roles; spinal-cord continuation | Enlarged side schematic; no individual cranial-nerve nuclei | 4 |
| `deepRegions` | `mode:'midline'` or `'striatum'`; IDs `thalamus`, `hypothalamus`, `callosum`, `caudate`, `putamen`; `anchor(name,V)` | Deep central regions; separate caudate/putamen diagram | Projection onto an outline, not an anatomical section; dorsal striatum is part of basal ganglia, not their entirety | 5–6 |
| `transmitter` | `key`, `mode:'single'` (default) / `'library'`, `page:0/1`; IDs = library keys | Six interchangeable symbolic messenger badges with selected roles | No chemical structures, receptor pharmacology, concentration or happiness-meter claims | 7–8 |
| `monoaminePathways` | `mode:'dopamine'` / `'serotonin-ne'`; IDs `mesolimbic`, `mesocortical`, `nigrostriatal`, `raphe`, `lc` | VTA/NAc/PFC, SNc/dorsal striatum; raphe and LC projections | Selected destinations, not all branches or anatomical axon trajectories | 9–10 |
| `signalChart` | See chart contract below; IDs = series IDs | Arbitrary numeric lines/steps, ticks, domains, reading cursor | No inferred units, smoothing, physiology or data validation beyond finite points/domains | 29; also used internally |
| `rewardCircuit` | IDs `vta`, `nac`, `pfc` | VTA dopamine branching to NAc and PFC; PFC glutamate to NAc; dashed indirect return loop | No false serial VTA→NAc→PFC dopamine chain; intermediate nuclei/signs collapsed | 11 |
| `rewardPrediction` | `mode:'outcomes'` / `'learning'`; IDs `better`, `expected`, `worse`, `before`, `after`; `trace(kind)` | Burst/no-change/pause and learned cue-response shift | Qualitative change from baseline, not negative absolute firing or measured universal responses | 12–13 |
| `memoryConsolidation` | `strength:0–1` (default .7); IDs `hippocampus`, `cortex` | Reciprocal reactivation and stronger cortical associations | No literal file transfer or hippocampal erasure; not all memory types share this dependence | 14–15 |
| `workingMemory` | `items`: up to three short strings; IDs `pfc`, `parietal` | Prefrontal contribution in a frontoparietal network | Three items are an example, not a capacity estimate; no assertion that all storage requires sustained firing | 16 |
| `memoryKinds` | IDs `episodic`, `semantic`, `procedural`; `kinds` data | Three types with concrete examples | Not an exhaustive taxonomy or one-region-per-memory claim | 17 |
| `sleepStages` | `page:0` N1/N2, `page:1` N3/REM, or one `stage`; IDs `N1`, `N2`, `N3`, `REM`; `waveform(stage,seconds=4)` | Theta, spindle/K-complex, slow wave, low-amplitude mixed EEG | Synthetic relative amplitudes; no clinical scoring or REM diagnosis from EEG alone | 18–19 |
| `hypnogram` | `data:[{minute,stage},…]`, `minutes` cursor; ID `sleep`; `example`, `levels` data | Example 450-minute night, five idealized cycles; more N3 early, longer REM late | Real cycles vary; ordinate is categorical. Default biological callouts are automatically omitted for supplied data | 20 |
| `stressPaths` | `progress:0–1` (default 1); IDs `fast`, `hpa`, `medulla`, `cortex` | Sympathetic/adrenal-medullary and HPA/adrenal-cortical chains side by side; cortisol feedback | Selected pathways; decorative travel speeds/progress are not physiological latency or dose | 21 |
| `longTermPotentiation` | `strength:0–1` (default 0), `induction:0–1` calcium entry (default 0); IDs `ampa`, `nmda`, `calcium` | One NMDA-dependent LTP example with greater AMPA contribution and stronger response to the same input | Not every LTP mechanism; strength does not accumulate automatically; calcium-entry state is separate from maintained strength | 22–23 |
| `spineGrowth` | `growth:0–1` (default .7); IDs `new`, `existing` | New spine outgrowth/enlargement and a candidate bouton contact | Candidate formation is not guaranteed stabilization; retraction is described, not animated | 24–25 |
| `visionPathway` | IDs `nasal`, `temporal`, `lgn`, `v1`; `routes` data | Retina, optic nerve, chiasm, optic tract, LGN, radiations, V1 | Selected two-bundle top-view diagram; approximate half-crossing, no visual-field inversion or Meyer's loop | 26 |
| `hearingPathway` | IDs `cochlea`, `brainstem`, `mgn`, `cortex` | Cochlea → auditory nerve → cochlear nucleus → bilateral ascending relays → inferior colliculi → MGN → cortex | One ear, both sides; superior olive and lateral lemniscus collapsed, not denied | 27 |
| `touchPathway` | IDs `receptor`, `cord`, `medulla`, `thalamus`, `s1` | Body fine touch/vibration, same-side dorsal ascent, medullary crossing, VPL, S1 | Does not depict face touch, pain or temperature; DRG/internal capsule omitted | 28 |

`anchor(name,V)` returns a screen point and uses a safe default for an unrecognized ordinary name. Anchors use the
pack's design coordinates. For the original normalized brain, continue using `EXPLAIN.brain.anchor` separately.

### Messenger library

Keys are `dopamine`, `serotonin`, `norepinephrine`, `acetylcholine`, `gaba`, `glutamate`.
`EXPLAIN.transmitter.library[key]` exposes `{name,short,roles,detail}`; `keys` gives stable display order.
`drawToken(ctx,x,y,r,key,o)` draws just the symbolic unlabelled token in the caller's coordinates. The six small
decorative dots are **not atoms or a molecule count**. Use the library data for matching labels in another layout.

### Chart contract

```js
EXPLAIN.signalChart.draw(ctx, V, {
  p: 1, t, labels: true, highlight: 'trial',
  rect: [205,205,980,320],
  xDomain: [0,4], yDomain: [0,1],
  series: [{id:'trial', points:[[0,.2],[1,.4],[3,.8],[4,.5]],
            color:FLAT.C.amber, step:false}],
  xTicks: [{value:0,label:'0'}, {value:4,label:'4'}],
  yTicks: [{value:0,label:'0'}, {value:1,label:'1'}],
  xLabel: 'Time (caller-specified units)', yLabel: 'Relative response',
  cursor: 2.4
});
```

`axes:false` suppresses axes/ticks/titles for embedding. `project(x,y,o)` returns local coordinates before `V`.
`step:true` holds the previous y until the next x. Supplied order is preserved; sort ordinary line data yourself.
Invalid point rows are discarded; empty and single-point series are safe; equal domain endpoints expand by one.
Data are clipped to the plot. A caller must choose valid hex palette colours, sensible domains and nonoverlapping
tick labels. Arbitrarily long user labels/data are not covered by the showcase layout guarantee.

### Authored biological states

Drive the biological state independently from reveal and animation time:

```js
EXPLAIN.longTermPotentiation.draw(ctx,V,{
  p:1,t, strength:FLAT.seg(t,5,9),
  induction:FLAT.env(t,3,7,.5,.8), labels:true
});
// After induction ends, strength can remain 1 while calcium-entry arrows stop.
```

The sample timing is presentation timing, not a measurement of synaptic kinetics. The same distinction applies to
`strength` in consolidation, `growth` in spines and `progress` in stress paths. No hidden learning state persists
between frames. The showcase freezes `t=2.35` and supplies explicit states so each still has a useful result.

## Verification and review handoff

Run `node scripts/check_neuro2.cjs` inside this folder. It loads the **real manifest**, all original/new JavaScript,
and the actual scene into a Node VM with a strict Canvas 2D command recorder. Unknown canvas calls throw. Checks:

- All 21 names are registered and the helper/chart load before users.
- The 12 protected files match the recorded pre-edit hashes.
- `showcase.json` matches the scene's 30 frames and timing contract.
- 1,840 calls spanning 46 variants, five build values, four times and labels on/off: finite canvas geometry,
  nonnegative radii, valid alpha, balanced state, blank `p=0`, the then-current no-words assertion for `labels:false` (superseded by the content-preserving contract in [PARTS.md](../../PARTS.md#labels)); additional zero-alpha calls.
- Every review frame executes; all text is at least 36 px; estimated text bounds/overlap checks.
- Forward and reverse frame orders produce equal canvas command streams.
- Nasal bundles cross and temporal bundles do not; prediction-error signs agree; the example night lengthens REM
  episodes and keeps deep sleep in its early half; synthetic EEG samples are finite.

First receipt `check-2026-11-26T17-18-30-889Z.json`: execution passed, **five estimated margin warnings**. Retained.
Second receipt `check-2026-11-26T17-19-55-941Z.json`: execution passed, **zero estimated layout warnings** after
shortening captions and correcting the N2 feature anchors.
Final source receipt `check-2026-11-26T17-26-52-729Z.json`: the same checks passed with **zero estimated layout
warnings**, after suppressing default biological callouts on custom hypnogram data and enabling spinal-cord
highlighting. `assets/neuro2/completion.json` records the delivered file hashes and final space observation.
An initial inventory receipt had a null byte total from a PowerShell dictionary/property mismatch; it is retained
as `assets/neuro2/completion-incomplete-metadata.json`. The corrected receipt sums dictionary values explicitly.

These checks do **not** render pixels, establish actual font metrics, inspect leader-line crossings, watch animation,
or certify anatomical/scientific quality. Claude's requested review should inspect all frames 0–29 from
`scenes/_assets-neuro2.js`, especially the deep-region projection, homunculus, pathway junctions and 36 px footers.
The JavaScript/Canvas calls exercised here have **no known throwing path for the documented valid options**.
Browser loading, actual type layout and image quality remain unverified. There is no claim that UI playback passed.

## Storage / preservation

Before writing, C: free space was checked through `System.IO.DriveInfo`; the reserve was 53,687,091,200 bytes and
the peak additional bound was **16 MiB** for source, records and checks. No large copy, temporary render, install
cache or backup tree was planned or created. The external Workflow `space_guard.py` was not accessed because the
current task restricts all work to this folder; no copy of it exists here. The equivalent arithmetic check passed.
No source files or failed check receipts were deleted. No full-workspace copy was made.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Anatomical nodes, relay sides, receptors, chart series and their linked captions are addressable. Series keep their caller IDs; chart clips move with the selected series.

Use the existing options argument: `only: ['postsynaptic-cell']`, `except: ['postsynaptic-cell']`, or `parts: {'postsynaptic-cell': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.longTermPotentiation.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-neuro2.js), [nine stills](../../assets/neuro2/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.
