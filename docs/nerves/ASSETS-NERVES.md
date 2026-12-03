# Nervous-system asset pack

Nine reusable Canvas2D pieces, 15 independent showcase stills and nine parts-review stills. No film, narration, audio, network resources or new dependencies. Load `explain/_manifest.js`; the ten nerves entries follow all existing entries. Each piece is registered at both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`; the helper is `EXPLAIN.nervesKit`.

## Shared call

```js
EXPLAIN.nervesOverview.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:1.75, alpha:1, labels:true,
  highlight:'cns'
});
```

The view maps 1280×720 design pixels. Omitted view is identity; nonfinite view values fall back to identity components. Positive scale defaults to 1 and is bounded below by .001. Each call restores the caller's canvas state. Shapes use FLAT palette tokens and helpers. Main teaching labels are 36–42 design pixels; scaling the entire piece also scales its labels.

`p` is clamped build progress, `alpha` is a clamped fade, `t` is finite seconds (default 0). Nonfinite values use defaults. `labels:false` keeps symbols, values, names, card bodies, axes and real colour keys; titles, notes, qualifications and detail/explanation callouts with their leaders hide. `highlight` accepts a local semantic token, a token array, a map of token to amount, or a numeric amount. For exact hierarchical selection use `parts[fullId].highlight`. `animate:false` stops illustrative route signals where present. The knee-reflex's explicit phase takes precedence over time; the fibre animation uses time quantitatively. Decorative emphasis rings are not biological oscillation rates.

Every piece supports the native `parts`, `only`, and `except` contract. Every named semantic group declares its scope before resolving its paint progress/highlight. A group does not fade its children wholesale: a selected child can build independently at whole-piece `p:0`. Parent transforms move contained components. Captures retain declared zero-area parts; query the intended page/mode before selecting.

```js
const V = {ox:0,oy:0,s:1};
const P = EXPLAIN.parts;
const inventory = P.list('nervesSpinalCord', V, {p:1,labels:false});
EXPLAIN.nervesSpinalCord.draw(ctx,V,{
  p:0, labels:false, only:['cord/grey-matter'],
  parts:{'cord/grey-matter':{p:1,dx:180,dy:-30,scale:1.2,highlight:1}}
});
```

Capture uses geometric approximations and offline text metrics in Node. It is not a pixel segmentation. Exploded/pulled-out review states are editing exercises, not anatomical dissections. Review-scene debug IDs use the existing parts kit's small diagnostic font; they are not teaching captions.

## Assets and states

| Piece / source | Options and timeline states | Main parts | What it shows / limits |
|---|---|---|---|
| `nervesOverview` / `overview.js` | Common options. `highlight:'cns'` gives a time-driven emphasis ring; `animate:false` stops it. | `body`; `cns/{brain,spinal-cord,emphasis}`; `pns/{image-left,image-right,ganglion}`. Each side contains `cranial-branches`, `arm-nerves`, `trunk-nerves`, `lower-roots-and-leg-nerves`; labels stay with their group. | Anterior CNS/PNS map; illustrative peripheral branches, one representative ganglion. Cord ends in torso; lower roots continue. No individual nerve atlas, vertebral alignment, true branch counts or depiction of all ganglia. Optic nerve/CNS special case is not drawn. |
| `nervesDivisions` / `divisions.js` | Common options; `t` advances illustrative arrows, `animate:false` freezes them. | `somatic/{cns,motor-neuron,skeletal-muscle}`; `autonomic/{cns,preganglionic,ganglion,postganglionic,targets}`; headings and captions are children. | Somatic versus autonomic **motor output**. One somatic versus a typical two-neuron autonomic chain. Sensory divisions and adrenal-medulla exception omitted, explicitly described in facts. |
| `nervesAutonomic` / `autonomic.js` | `page:0` pupil/heart/airways/gut; `page:1` bladder/saliva/sweat/vessels. A highlighted row has a time-varying underline. Other values use page 0. | One row per organ ID, owning `organ-label`, `sympathetic/effect`, `parasympathetic/effect`, `emphasis`. `column-headings` and `qualification` separate. | Selected effects for eight organs/tissues; not every autonomic target. Airway adrenaline exception and missing parasympathetic supplies stated. No false binary on/off states or physiological rates. Exported `.organs` holds the displayed data. |
| `nervesSpinalCord` / `spinal-cord.js` | Common options; `t` advances sensory-in / motor-out signals. | `cord/{white-matter,grey-matter,central-canal}`; `dorsal-root/{sensory-in,ganglion}`; `ventral-root/motor-out`; `mixed-nerve`; `orientation`. | Dorsal at top, ventral below; one side's roots join a mixed spinal nerve. White matter has an actual grey-matter-shaped hole for pull-outs. No exact segment, tract subdivision, meninges, dorsal/ventral rami or level-specific proportions. |
| `nervesKneeReflex` / `knee-reflex.js` | `phase:0..1`; default `clamp(t/4)`. Rest 0; tap/stretch around .12; sensory transit .16–.43; motor transit .44–.66; extension .62–.88. Hold .9–1 for completed response. No automatic looping. | `leg/{outline,lower-leg,quadriceps/spindle,hamstrings,patellar-tendon,tap}`; `cord/{quadriceps-motor-neuron,excitatory-synapse,inhibitory-interneuron,hamstrings-motor-neuron,collateral,inhibition}`; `sensory-route/ganglion`; `motor-route`; `hamstrings-output`. | Quadriceps stretch reflex plus reciprocal inhibition. The direct excitatory connection has one synapse; antagonist branch has an interneuron. Fixed wires are a circuit diagram, not physical axon motion. Lower-leg rotation is illustrative, not biomechanical inverse kinematics. No measured latency, tendon-force model, descending modulation or diagnosis. |
| `nervesCranial` / `cranial-nerves.js` | `page:0` I–VI; `page:1` VII–XII; highlighted row underline responds to `t`. | `nerve-I` … `nerve-XII` on their respective pages; each owns `number`, `name`, `function`, `emphasis`. | All 12 correctly named nerve pairs, with short function cues. No nerve-course/nucleus/foramen atlas, full modality table or assertion that each nerve is unpaired. `.nerves` supplies ordered names and cues. |
| `nervesDermatomes` / `dermatomes.js` | `page:0` eight upper/trunk/inguinal landmarks; `page:1` five lower-limb landmarks. `t` pulses highlighted points. | `body`, `hands`, `view`, segment IDs `C5,C6,C7,C8,T1,T4,T10,L1` or `L2,L3,L4,L5,S1`, each with marker/label; `qualification`. | **Simpler selected-landmark schematic**, not a full dermatome atlas. Points denote representative locations, never exclusive territory boundaries. Posterior/perineal regions omitted; overlap and variation stated. `.landmarks` exposes the point/label data. Not a clinical chart. |
| `nervesEnteric` / `enteric.js` | `mode:'wall'` (default) or `'circuit'`; `t` animates symbolic network traffic, `animate:false` disables traffic. | Wall: `longitudinal-muscle`, `circular-muscle`, `submucosa/submucosal-plexus`, `mucosa`, `lumen`, `myenteric-plexus`; plexuses own ganglia and connections. Circuit: `sensory`, `interneurons`, `muscle-output`, `secretory-output`, connecting edges, `extrinsic-modulation`. | Generic gut-wall cutaway and a local neural-circuit view. Myenteric plexus lies between muscle layers; submucosal plexus is contained in submucosa. Serosa, vessels, immune cells, fine mucosal subdivisions and regional differences omitted. No physical peristalsis model. |
| `nervesFibres` / `fibres.js` | `page:0` Aα/Aβ/Aγ; `page:1` Aδ/B/C. Example signal position `u=clamp(speed*t/100)` over a labelled 1 m path. At t=1, a 100 m/s example arrives; a 1 m/s example arrives at t=100. `animate:false` hides comparison dots. | `base-neuron/{illustration,label,scope}`; `headings`; class IDs `A-alpha,A-beta,A-gamma,A-delta,B,C`, owning `class,role,axon,sheath,signal,range,example`. | Approximate ranges and selected roles; A/B myelinated, C unmyelinated. Paths have equal drawn lengths; diameters and sheath geometry are symbolic. Exported `.types` records ranges and example speeds. The familiar base neuron is reused, not redrawn; it is not representative morphology for all classes. |

For each piece's full IDs, including labels, see the source, `P.list`, and the `layouts` array in the final nerves check receipt. Page changes keep the identity of a segment/nerve/class, but only the selected page's records exist.

## Dependencies and the neuron inset

All pieces require FLAT, film and parts. `nervesFibres` also calls **the existing `EXPLAIN.neuron.draw`**. Other packs were reviewed for conventions but are not runtime dependencies.

The base neuron's explicit absolute internal parent IDs cannot be safely nested in another piece. A pack-local forwarding context therefore treats that reused illustration as one movable `base-neuron/illustration` region: paint is still owned by that region, while the base piece's internal scopes are dormant. Its labels are separate contained children. This is neither a raster layer nor `parts.clip`. To manipulate the original neuron's individual dendrites, myelin or soma, use `EXPLAIN.neuron` directly with its published part IDs. The comparison rows separately expose axon, sheath and signal.

## Review and validation

- `scenes/_assets-nerves.js`, `assets/nerves/showcase.json`: 15 independent stills, 24 fps, duration 15/24. Each has a fixed subject time/state.
- `scenes/_parts-nerves.js`, `assets/nerves/parts.json`: three examples × outlined/exploded/pulled-out, 24 fps, duration 9/24. Examples are overview, spinal cord and enteric wall.
- `scripts/nerves_check.cjs <unique-tag>`: native ownership and hierarchy, finite geometry, independent builds, selection, actual affine paint movement and alpha, descendant motion under scaled parents, label suppression, approximate text boxes, showcase/parts commands, frame-order determinism, load order, original-frame parity and input-file hashes.
- Required merge audit checks names and load-time mutations. The standard trace script is run and its new-pack baseline limitation is preserved, not patched. See `KIT-REQUESTS.md` and `REPORT.md`.

No browser was started and no pixels or video were rendered. Claude's review must establish real font fit, leader clarity, anatomical readability, contrast and appearance of the requested stills. Offline command success is not visual or artistic acceptance.
