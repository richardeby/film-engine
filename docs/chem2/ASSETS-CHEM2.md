# Chem2 reusable explainer assets

Built 26 November 2026 inside this folder. **All eight requested topic groups are implemented.**
There are 16 registered drawing assets plus one internal helper, and 24 still-review frames.
No narration, audio, video, browser run, network access or installation was made.

Status means **implemented and checked offline**, not visually accepted. Claude must render the
showcase and check fonts, symbol glyphs, geometry, leaders and motion. No frame has been seen here.
Scientific bases and simplifications are in [FACTS-CHEM2.md](FACTS-CHEM2.md).

## Files and loading

- New code: `explain/pieces/chem2/` (listed below).
- Appended registrations, after all existing entries: `explain/_manifest.js`.
- Still-review scene: `scenes/_assets-chem2.js`.
- Matching frame labels: `assets/chem2/showcase.json`.
- Offline check: `scripts/check_chem2.cjs`.
- Storage and protected-source hashes: `assets/chem2/preflight.json`.
- Check receipts: `assets/chem2/qa-01.json`, `qa-02.json`, `qa-03.json`.

`flat.js`, `film.js`, and the six original pieces are unchanged; the check compares their SHA-256
hashes with the preflight record. No source or failed receipt was deleted. No kit change is needed.

Dependencies, in order: existing FLAT/EXPLAIN; `_helpers.js`; `molecule.js`; `functionalGroups.js`;
`isomers.js`; `chart.js`; `polymer.js`; `enzyme.js`; `activationEnergy.js`; `atp.js`; `respiration.js`;
`galvanicCell.js`; `lithiumIon.js`; `nucleus.js`; `decay.js`; `halfLife.js`; `fission.js`; `fusion.js`.
Each asset registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.

## Shared call and states

```js
EXPLAIN.atp.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: 1, t: 2.35, labels: true, alpha: 1,
  u: 0.7, highlight: 'terminal'
});
```

- `V = {ox, oy, s}` maps local coordinates to the destination: screen = origin + local × scale.
  `null` or omitted uses identity. Most pieces use a **1280 × 720 local artboard**; `chem2Molecule` and
  `nucleus` instead have their centre at local `(0,0)`. Use scale 1 to preserve the default 36 px
  annotations; shrinking the whole artboard also shrinks its labels.
- `p` builds on, 0–1, default 1. At zero nothing draws. Parts stagger, fade and slightly overshoot.
- `t` is seconds, default 0. No wall clock, unseeded randomness or state accumulated between frames.
  It drives transport markers, emphasis, detail motion and default reaction progress. Labels' leader
  dots breathe. There is no claimed physical speed. Repeated evaluations are deterministic.
- `labels` defaults true. False hides annotations/captions, **not intrinsic chemical symbols or
  displayed reaction formulas**. Scenes may add their own `FLAT.callout` labels.
- `alpha` is overall opacity, default 1. Finite numeric values are clamped where appropriate.
- `highlight` is a named target, array of targets, or 0–1 overall emphasis. Specific keys are below.
  Not every key changes geometry: some emphasize a callout or a line. Coral is the highlight colour.
- Explicit `u`, `bind`, `cursor` or `elapsed` lets a timeline hold an exact state independently of `t`.
  The showcase uses these controls, fixed `t:2.35`, and `p:1`.
- Full-artboard pieces do not clear the canvas. Use `FLAT.ground` once in the scene, then place pieces.
  All new pieces save/restore canvas state. No DOM, fetch, external fonts, image assets or Path2D.

Headers in every source file document their public calls. `_helpers.js` is the pack's internal
`EXPLAIN.chem2` utility namespace, not an additional standalone teaching asset.

## Assets and limitations

| File / call | Options and useful states | Can show / limits | Review frames |
|---|---|---|---|
| `molecule.js` / `EXPLAIN.chem2Molecule.draw(ctx,V,o)` | `molecule`: library key or custom graph; `atomSize:36`; highlights `group` or atom index as string | Carbon valence, explicit/condensed connectivity, single/double/triple bonds. **No 3D shape**, electron orbitals, formal-charge chemistry or reaction mechanism. | 0 |
| `functionalGroups.js` / `EXPLAIN.functionalGroups.draw` | `page:0` hydroxyl/carbonyl/carboxyl; `page:1` amine/ester; `group` selects one of those five; highlight group key | Five neutral examples, group emphasized coral; single-group mode centres one full-size lane. Does not imply these groups occur only in these examples. | 1–2 |
| `isomers.js` / `EXPLAIN.isomers.draw` | `mode:'structural'` default, or `'geometric'`; highlights `left`, `right` | Butane vs 2-methylpropane; cis vs trans 2-butene. Geometry never rotates around C=C. Not a general stereochemistry engine; no chirality or arbitrary E/Z assignment. | 3–4 |
| `polymer.js` / `EXPLAIN.polymer.draw` | `mode:'addition'` default or `'condensation'`; `u:0..1`, default `clamp((t−1)/4)`; highlights `bond`, `chain` | Ethene units become a short polyethylene segment; a formal glycine + glycine → dipeptide + water example. **The simpler condensation asset stops at one peptide link**, with an extension caption. It does not build a folded protein or simulate ribosomal chemistry. | 5–6 |
| `enzyme.js` / `EXPLAIN.enzyme.draw` | `model:'lockKey'` or default `'inducedFit'`; `bind:0..1`, default `clamp(t/4)`; highlights `site`, `substrate` | Complementary pocket vs pocket adjustment during binding. `bind:0`, `0.5`, `1` are approach, partial approach and bound states. No atom-level protein model, catalysis/release cycle or specificity prediction. | 7–8 |
| `activationEnergy.js` / `EXPLAIN.activationEnergy.draw` | Highlights `catalyzed`, `uncatalyzed`; optional `cursor:0..1` on the catalyzed profile | Lower barrier with unchanged reactant/product free energies. The axis and curves are **qualitative**, not measured kinetics or a specific enzyme mechanism. | 9 |
| `chart.js` / `EXPLAIN.chemChart.draw` | Arbitrary series, axes and ticks; see below; highlight series index as string | Reusable clipped XY plots. Linear interpolation; invalid samples split lines. No statistical inference or smoothing that could change the data. | 10 |
| `atp.js` / `EXPLAIN.atp.draw` | `u:0..1`, default `clamp((t−1)/4)`; highlights `terminal`, `energy` | Three phosphate groups become ADP plus inorganic phosphate. ATP + H₂O → ADP + Pᵢ is biochemical shorthand. Net-energy arrow, not energy released by simply breaking a bond. No complete molecular geometry or coupling mechanism. | 11–12 |
| `respiration.js` / `EXPLAIN.respiration.draw` | Highlights `glycolysis`, `oxidation`, `krebs`, `etc` | Aerobic eukaryotic accounting per glucose, carrier paths, compartments, approximate total. No complete pathway or proton gradient; not a universal yield/location model for all cells. | 13 |
| `galvanicCell.js` / `EXPLAIN.galvanicCell.draw` | Highlights `anode`, `cathode`, `bridge`, `electrons` | Discharging Zn/Cu cell, electron route and KNO₃ bridge-ion directions. No concentration/time evolution, measured voltage, Nernst equation or cell construction procedure. | 14 |
| `lithiumIon.js` / `EXPLAIN.lithiumIon.draw` | `mode:'discharge'` default or `'charge'`; highlights `ions`, `electrons`, `separator` | Graphite/metal-oxide hosts and separate Li⁺/electron routes. Both arrows reverse on charge. Labels remain negative/positive electrode. No detailed intercalation occupancy, actual cell composition or charging protocol. | 15–16 |
| `nucleus.js` / `EXPLAIN.nucleus.draw` | `A:14`, `Z:6`, `r:95`, `symbol`, `excited:false`; highlights `protons`, `neutrons` | Arbitrary valid integer counts up to A=300. For A≤24 exactly A dots; for larger A up to 42 **symbolic** dots. Text counts authoritative; no binding, shell or stability model. | 17 |
| `decay.js` / `EXPLAIN.decay.draw` | `kind:'alpha'` default, `'beta'` (β⁻), `'gamma'`, `'compare'` (alpha + beta); `u:0..1`, default `clamp(t/4)`; highlights `emission`, `daughter` | Balanced example decays and changes in A/Z. `u<0.45`: parent, `u≥0.45`: daughter/emission. Gamma example is one branch of an excited Tc-99 state. No β⁺/electron capture, branching-ratio or random-decay simulation. | 18–19 |
| `halfLife.js` / `EXPLAIN.halfLife.draw` | Positive `halfLife:1`, `n0:100`; `unit:'time units'` (keep short); `elapsed` defaults to t; highlight `curve` | Expected parent population over 0–4 half-lives; percentage ticks. Not exact survivors of a small stochastic sample, age estimation or daughter ingrowth. | 20 |
| `fission.js` / `EXPLAIN.fission.draw` | `u:0..1`, default `clamp(t/6)`; highlights `neutrons`, `fragments` | Before 0.35: incoming neutron; 0.35: first split; 0.82: two further fissions. Each pictured split follows the stated channel; one first-generation neutron escapes. Branching/layout are illustrative, **not a criticality model**. | 21–22 |
| `fusion.js` / `EXPLAIN.fusion.draw` | `u:0..1`, default `clamp(t/5)`; highlights `core`, `helium` | Sun core and net multi-step proton-proton fusion products, with helium revealed by u. Not a direct four-proton collision, intermediate-step animation or solar-timescale model. | 23 |

Every row is implemented. Browser visual review and playback remain pending for **every** row.

### Molecule data and helper APIs

Library keys: `methane`, `ethanol`, `ethanal`, `aceticAcid`, `methylamine`, `methylAcetate`, `butane`,
`isobutane`, `cis2butene`, `trans2butene`, `ethylene`. Their displayed systematic/common names and
formulas are recorded in FACTS-CHEM2. Unknown string keys fall back to labelled methane.

```js
const methanol = {
  name: 'methanol',
  atoms: [
    {e:'C', h:3, x:-120, y:0},
    {e:'O', h:0, x:0, y:0},
    {e:'H', h:0, x:120, y:0}
  ],
  bonds: [[0,1,1], [1,2,1]],
  group: [1,2]
};
EXPLAIN.chem2Molecule.validate(methanol); // [] for a supported neutral valence graph
EXPLAIN.chem2Molecule.draw(ctx, {ox:640,oy:360,s:1}, {molecule:methanol,highlight:'group'});
```

Each atom has a main element `e` (C/H/O/N), attached implicit H count `h`, and local `x/y`. Bond
triples contain endpoint indices and integer order. The validator checks supported neutral valences,
coordinates, self/duplicate bonds and bond order; it is **not** a general chemical-validity or stability
checker. Invalid custom graphs draw nothing. Supply sensible nonoverlapping coordinates.

- `molecule.anchor(keyOrGraph,V,index)` returns an atom centre in screen coordinates; use an edge
  offset for a leader dot so it does not cover the chemical symbol.
- `molecule.symbol(atom)` makes condensed group text; `molecule.library` exposes the definitions.
- `nucleus.valid(A,Z)` and `nucleus.counts(A,Z)` validate/return `{A,Z,N}`. Invalid counts draw nothing.
  `nucleus.particle(A,index,r)` returns a local decorative dot centre for a valid display index.
- `halfLife.remaining(n0,elapsed,halfLife)` returns `n0 × 2^(−elapsed/halfLife)` for valid positive inputs.
  Nonpositive/invalid n0 or halfLife use 100 or 1; negative elapsed is clamped to zero.
- `activationEnergy.energy(x,barrier)` exposes the illustrative curve used by that asset.
- `decay.reactions`, `fission.channel`, `fusion.net`, `functionalGroups.groups` and
  `respiration.stages` expose the fixed educational data. Treat these objects as read-only.

### Arbitrary chart example

```js
EXPLAIN.chemChart.draw(ctx, null, {
  p: 1, t: 2, labels: true,
  box: [170, 210, 960, 320],
  domain: [0,4], range: [0,1],
  xLabel: 'x (arbitrary units)', yLabel: 'y (arbitrary units)',
  xTicks: [[0,'0'],[2,'2'],[4,'4']], yTicks: [[0,'0'],[1,'1']],
  series: [{points:[[0,0.2],[1,0.6],[2,0.4],[3,0.9],[4,0.7]],color:FLAT.C.tealLt}],
  cursor: 2, highlight: '0'
});
```

`chemChart.point(x,y,options)` maps a sample to local plot coordinates. Default box is
`[170,180,950,370]`; domain/range default `[0,1]`. Degenerate/invalid bounds use those defaults.
Points stay in supplied order. A bad/missing sample creates a gap; curves are clipped to the plot.
Callers choose data, labels, physical units and tick density. Long labels, arbitrary custom layouts
or coordinates outside the default artboard need their own review.

## Offline checks and handoff

Run the checker with a **new** receipt name; it refuses to overwrite an existing receipt:

```text
node scripts/check_chem2.cjs assets/chem2/qa-next.json
```

It loads the actual manifest, original pieces, new pieces and scene in a Node VM. A strict Canvas2D
recording double rejects unknown drawing calls, nonfinite arguments, negative radii and unbalanced
save/restore. It sweeps build/animation/labels/highlight states, including p=0, and checks exact
repeatability of showcase drawing commands after a different frame. It also checks graph valences,
molecular formulas, isomer pairs, nuclear conservation, half-life arithmetic, energy endpoints,
registrations, frame-list agreement and original-source preservation.

- `qa-01.json`: **46 passed / 1 failed**. Tiny-nucleus rim radius failed; text estimate also found the
  isobutane title over its top CH₃. Both corrected, and the original failure retained.
- `qa-02.json`: **47 passed / 0 failed**; no heuristic text overlap/overflow.
- `qa-03.json`: **47 passed / 0 failed**, with no heuristic text overlap/overflow, after refining
  carrier routes, leader locations and highlight controls. It records the final source hashes.

The layout check uses approximate character widths, **not browser font metrics**. It cannot prove
that a leader avoids every shape, that a glyph exists in the installed browser font, or that animation
looks good. `ν̄ₑ`, superscripts/subscripts, ΔG and other symbols especially need visual inspection.
No remaining render-time exception is known for the documented calls after the offline checks.

Claude's review entry is `_assets-chem2`, frames **0–23**, each at 1280×720. Scene contract is
`explain:true`, `fps:24`, `duration:24/24`. The scene itself uses no JSON fetch (compatible with the
existing file:// loader); `showcase.json` is an external review index, not a runtime dependency.
The page is a one-frame-per-state catalogue, not a video timeline. Motion needs a separate local
review that varies p/t/u/bind and holds the relevant asset on screen.

Storage: the preflight bounded additional usage at 16 MiB with 50 GiB reserved, well below free
space. No in-folder copy of Workflow's space_guard.py was available; the newer instruction to work
only here was followed using a direct disk free-space assertion. No workspace copy or cleanup occurred.


<!-- PARTS_B -->
## Parts

All 16 pieces support the existing [parts API](../../PARTS.md). The mitochondrion owns oxidation, Krebs and ETC stages and their rows. Molecules expose atoms and bonds; nuclei expose proton/neutron groups. Lithium-ion hosts contain their layers, and the separator belongs to the electrolyte region.

```js
const parts = EXPLAIN.parts.list('respiration', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.respiration.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['mitochondrion'], parts:{'mitochondrion':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-chem2.js) and [frame list](../../assets/chem2/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).


## How does soap work?

`chem2Soap` uses the shared page kit and direct Zoom motion, with a 16-second build clock.
A large three-quarter shallow plate has an elliptical rim band, visible thickness, a lighter inner surface and a foot; translucent water runs across a flat brown grease patch and follows the curved rim without a projecting rectangular band. The soap drop waits clear above the water on the left; the amber grease edge opens into the attached layer.
Water passes the spot, soap arrives, six molecules settle tails-first into individual slots among eight already at the boundary; a scrub
pries out a retained section, leaving a dent, then a second follows; each retains the same seven separate molecules, with 38 px heads on 56 px centres and parallel tails before lifting. The second section rounds rapidly at release into a radial coating; the first follows a higher, shorter path clear of the remaining grease and the second piece. The camera returns to a clean
plate and coated droplets staying inside the rinse as it crosses the right rim; the selected edge dims. The finished picture holds from 13.8 to 16 s.

Parts: `plate`, `water-band`, `water-current`, `soap-drop`, `grease-edge`, `rinse-drop-1`
through `rinse-drop-2`, `water-name`, `soap-name`, `grease-name`; inside: `inner-water`,
`inner-grease`, `inner-plate`, `molecule-leaders`, `reference-molecule`, `head-name`, `tail-name`, `scrub`, `scrub-name`,
`rinse-arrow`, `inner-drop-1`, `inner-drop-2`, `molecule-1` through `molecule-14`;
shared annotations: `title`, `stage`, `orientation-caption`, `note`.

A film scene can hold or seek the build with `p` or `phase`, select named parts, or hide the
title, stage and note with `labels:false`. The orientation caption remains depicted content.
Showcase frames 24, 25 and 26 show the finished, opening and halfway states respectively.
Molecules are enlarged and few; each droplet stands for grease held by many more soap molecules.

The outside coatings are separately selectable as `outer-coating-1` through `outer-coating-2`.
