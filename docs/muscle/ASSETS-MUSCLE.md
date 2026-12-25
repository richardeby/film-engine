# Muscle asset pack

Built 26 November 2026 from `brief.md`. Eight reusable pieces, shared pack helpers,
and a 16-frame review scene. This is an asset collection, not a narrated video.

All eight are implemented and exercised by offline command checks. **Browser
rendering, real font layout, visual acceptance and watched playback remain
UNVERIFIED.** No browser, app-control tool, network access or install was used.
The scientific basis and deliberate simplifications are in [FACTS-MUSCLE.md](FACTS-MUSCLE.md).

## Load and call

The only existing file changed is `explain/_manifest.js`: nine entries appended
after the original pieces, with `_helpers.js` before the eight new pieces. The
original kit, renderer, pieces and review scene are preserved. No film data or
narration was added. Each piece registers both `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`.

```js
const V = { ox: 0, oy: 0, s: 1 }; // pack coordinates are 1280x720 at scale 1
EXPLAIN.motorUnits.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1), t, labels: true,
  drive: FLAT.seg(t, 2, 6), highlight: 'small'
});
```

All eight calls have the signature `draw(ctx, V, o = {})`. Omit `V` or pass
`undefined` for the identity view. Coordinates obey the kit convention:
screen = origin + local coordinate × scale. Pieces do not clear the ground;
the enclosing scene supplies `FLAT.ground`. Canvas changes are saved/restored.

Shared options:

| Option | Meaning |
|---|---|
| `p` | Build 0–1, default 1. Zero draws nothing. Groups stagger, fade, ease and slightly overshoot. Curves reveal along x without overshooting their values. |
| `t` | Animation time in illustrative seconds, default 0. No wall clock or retained animation state. It is not calibrated physiological time. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `alpha` | Overall opacity 0–1, default 1. Zero draws nothing. |
| `highlight` | A documented part ID, or a map `{id: amount}` with amounts 0–1 (any positive value selects the part). Highlights select structural coral, line emphasis, or a stage heading. They do not add measured physiological information. |

Finite numeric controls are clamped to their documented ranges; non-finite controls
fall back to defaults. Options objects and data must have the documented shapes.
`null` is not an options object. The code uses existing `FLAT` names checked against
their definitions; helpers live entirely in the new pack.

At native scale, labels and notes are 36 px, major headings 46 px, selected headings
42 px. Making an entire board small also reduces its text: use component geometry
with scene-level callouts for inset compositions. Label lanes were planned explicitly;
real font widths and leader/art collisions still need a rendered review.

## 1. Muscle → sarcomere

File: `explain/pieces/muscle/hierarchy.js`; object: `EXPLAIN.muscleHierarchy`.

```js
EXPLAIN.muscleHierarchy.draw(ctx, V, {
  p: 1, t, mode: 'zoom', level: 2.5, labels: true
});
```

| Option / method | Contract |
|---|---|
| `mode` | `'overview'` (default): five nested levels connected by extraction arrows. `'zoom'`: a single level or transition. |
| `level` | Continuous 0–4: muscle, fascicle, fibre, myofibril, sarcomere. Integer endpoints hold; fractions drive the existing `EXPLAIN.zoom.portal`. Drive 0→4 to traverse every level in order. |
| `shorten` | 0–1 on the sarcomere endpoint. Z-disc separation decreases by up to 25% in this illustrative geometry; thin and thick filament lengths stay constant. Not a range-of-motion prescription. Default 0. |
| `highlight` | `muscle`, `fascicle`, `fibre`, `myofibril`, `sarcomere`, `actin`, `myosin`, `z`. |
| `drawLevel(ctx,V,index,o)` | Unlabelled component centred at local (0,0), approximately 600×180 units. Accepts the shared controls and `shorten`. Use this for embedding an anatomical level in other topics. |
| `names` | Copy of the five display names. |

Can show nesting, extraction, every zoom transition, striation, peripheral nuclei,
and filament sliding. Cannot show true scale ratios, connective-tissue layers in
detail, a complete sarcomeric lattice, or force–length/crossbridge kinetics.
The myofibril shows three example sarcomeres, not an anatomical count.

Review frames **0–1**: all five levels; shortened sarcomere endpoint. Intermediate
zooms are exercised offline, but not represented as extra showcase stills.

## 2. Fibre types

File: `explain/pieces/muscle/fibre-types.js`; object: `EXPLAIN.fibreTypes`.

```js
EXPLAIN.fibreTypes.draw(ctx, V, { p: 1, t, view: 'properties', highlight: 'IIa' });
```

- `view`: `'properties'` (default) compares shortening speed and fatigue resistance;
  `'metabolism'` compares relative oxidative/glycolytic capacities.
- `shorten`: optional fixed 0–1 illustration. If omitted, `t` drives a small cycle
  with different illustrative rates. Rates and shortening are not measured.
- `highlight`: `I`, `IIa`, `IIx`. `types` exposes copied trait records.

Can show typical adult human limb-fibre tendencies and the existence of hybrid
fibres. Cannot identify someone's fibre mix, predict athletic performance, or
model fatigue quantitatively. The mitochondria are schematic icons, with explicitly
nonquantitative counts. All fibre types use several energy pathways.

Review frames **2–3**: properties; metabolic comparison.

## 3. Motor units and recruitment

File: `explain/pieces/muscle/motor-units.js`; object: `EXPLAIN.motorUnits`.

```js
EXPLAIN.motorUnits.draw(ctx, V, { p: 1, t, drive: 0.8, highlight: 'large' });
```

- `drive`: schematic common excitatory drive, 0–1; default 0. Example units join
  at .12, .46, .78. These are **animation thresholds, not % effort or force**.
- `highlight`: `small`, `medium`, `large`.
- `state(drive)`: three activation booleans. Recruitment is nested: earlier units
  remain active as later ones join.

Can show one motor neuron supplying its fibres, the size principle, and sequential
addition of units. Cannot show rate coding, task-specific departures, intermingled
real territories, force estimates or one-to-one mapping to the three fibre types.
The 3/5/7 fibre counts and separated rows are symbolic. Signals move along all
branches of an active unit; travel rate is illustrative.

Review frames **4–5**: small unit alone; all three example units active.

## 4. Neuromuscular junction and coupling

File: `explain/pieces/muscle/neuromuscular-junction.js`;
object: `EXPLAIN.neuromuscularJunction`.

```js
EXPLAIN.neuromuscularJunction.draw(ctx, V, { p: 1, t, phase: 2.7, highlight: 'calcium' });
```

- `phase`: optional 0–4 override. Otherwise `clamp(t,0,4)`, one sequence, no loop.
- 0 = ready; 0→1 = ACh release and binding; 1→2 = muscle action potential along
  the membrane and T-tubule; 2→3 = calcium leaving the sarcoplasmic reticulum;
  3→4 = filament activation and shortening.
- `highlight`: `ach`, `ap`, `calcium`, `contraction`.
- `state(o)`: `{phase,ach,ap,calcium,contraction}` with cumulative stage progress.

Includes a schematic vesicle opening towards the cleft, ACh trajectories to receptor
gaps, a separate presynaptic calcium-entry cue, membrane signals in both surface
directions, a T-tubule continuous with extracellular space, SR calcium and a shortening
sarcomere. Notes name troponin and ATP. Labels expand ACh, AP and SR.

Cannot show receptor stoichiometry, net ion currents/end-plate potential separately,
DHPR–RyR coupling, membrane voltage, a full triad, calcium reuptake/relaxation,
acetylcholinesterase clearance, or real latency. Molecules remain at their endpoint
for teaching holds; that persistence is not real receptor occupancy.

Review frames **6–7**: muscle AP entering the T-tubule; calcium release and shortening.

## 5. Energy systems

File: `explain/pieces/muscle/energy-systems.js`; object: `EXPLAIN.energySystems`.

```js
EXPLAIN.energySystems.draw(ctx, V, { p: 1, t, seconds: 10, highlight: 'pcr' });
```

- `seconds`: chart cursor 0–300; defaults to clamped `t`. Only this cursor's domain
  is elapsed effort time; the arbitrary rates are not measurements.
- `highlight`: `pcr`, `glycolytic`, `oxidative` changes line emphasis.
- `series`: optional `[{id,color,points:[[seconds,rate],...]}]`, replacing example
  data. Y domain is fixed at 0–1.05 illustrative units; use `muscleKit.chart` for
  other ranges or measured data. Built-in callouts describe the default examples;
  use `labels:false` and your own labels when replacing them.
- `series()` returns fresh default arrays. `plotTime(seconds)` returns `log(1+s)`.

Three overlapping rate curves, not exclusive time blocks or a 100% stack.
The explicitly labelled nonlinear time axis preserves early detail. Tick positions
are 0, 10, 30, 120, 300 seconds, labelled 0 s, 10 s, 30 s, 2 min, 5 min.
The brief's ~10 seconds and ~2 minutes are rough hard-effort teaching guides,
not cessation times. Cannot predict fuel use, lactate, recovery or duration to failure.

Review frames **8–9**: cursor at 10 seconds; at two minutes.

## 6. Hypertrophy

File: `explain/pieces/muscle/hypertrophy.js`; object: `EXPLAIN.hypertrophy`.

```js
EXPLAIN.hypertrophy.draw(ctx, V, { p: 1, t, view: 'balance', hour: 13.5 });
EXPLAIN.hypertrophy.draw(ctx, V, { p: 1, t, view: 'cells', fusion: 1 });
```

- `view`: `'balance'` (default) or `'cells'`.
- `hour`: 0–24 chart cursor, default clamped `t`.
- `tension`: 0–1 force-arrow extension, default .7; no load units or tissue tearing.
- `fusion`: 0–1 lineage progression, default `clamp(t/4)`. The staged diagram
  retains the originating satellite-cell icon as a lineage reference.
- `highlight`: `synthesis`, `breakdown`, `satellite`, `nuclei`.
- `series()` returns fresh example daily synthesis and breakdown curves.

Can show mechanical tension, differing instantaneous synthesis and breakdown,
the need for net gain over time, a peripheral-nucleated existing fibre, basal
lamina, and possible satellite-cell activation/division/fusion. Cannot equate one
meal, one day or an acute MPS peak with hypertrophy, quantify growth, establish
that extra nuclei are required for every early gain, or depict new-fibre formation.
The daily meal-like pulses at illustrative hours are authored curves, not a study.

Review frames **10–11**: daily turnover; satellite-cell contribution.

## 7. Protein and MPS

File: `explain/pieces/muscle/protein-synthesis.js`; object: `EXPLAIN.proteinSynthesis`.

```js
EXPLAIN.proteinSynthesis.draw(ctx, V, { p: 1, t, view: 'response', hours: 2 });
```

- `view`: `'response'` (default) or `'daily'`.
- `hours`: 0–6 curve cursor, default clamped `t`.
- `highlight`: `mps`, `meal`, `daily`.
- `series`: optional replacement `[[hours,relativeRate],...]`; default via `response()`.
  The same labelling restriction as the energy chart applies to replacement data.

Can show a transient illustrative MPS response to a protein-rich meal and meals
contributing to a daily total. The visible **~20–40 g common study range** is qualified
by person, body size, age, exercise and meal. It is not a universal optimum, absorption
limit, protein-dose calculator or individual nutrition advice. Daily view has three
example meals with no grams assigned and explicitly no required eating schedule.
It cannot infer muscle growth from the response curve.

Review frames **12–13**: meal response; daily total.

## 8. Soreness and adaptation

File: `explain/pieces/muscle/soreness-adaptation.js`;
object: `EXPLAIN.sorenessAdaptation`.

```js
EXPLAIN.sorenessAdaptation.draw(ctx, V, { p: 1, t, repeated: true, hours: 48 });
```

- `repeated`: false (default), or add the later-similar-bout curve.
- `hours`: 0–168 cursor; default `clamp(t*24,0,168)`.
- `highlight`: `first`, `repeat`.
- `series`: optional replacement `[{id,color,dash,points:[[hours,soreness],...]}]`.
  `series(repeated)` returns fresh example arrays. Custom data needs custom labels.

Can show typical delayed onset (~12–24 h), a broad usual peak window (~24–72 h),
easing over days, and a smaller response to a later similar bout. The two curves
are aligned at each bout's own onset; the interval between bouts is **not specified**.
Cannot prescribe recovery, diagnose injury, infer damage or growth from soreness,
or promise a fixed reduction. The 48-hour example peak and week-long axis are
illustration choices, not universal deadlines.

Review frames **14–15**: DOMS timeline; repeated-bout comparison.

## Shared reusable building blocks

`explain/pieces/muscle/_helpers.js` exposes `EXPLAIN.muscleKit` without drawing at load.

```js
EXPLAIN.muscleKit.chart(ctx, { x: 100, y: 250, w: 1060, h: 240 }, {
  p: 1, t, labels: true, xDomain: [0, 10], yDomain: [0, 100],
  series: [{ id: 'example', color: FLAT.C.tealLt, points: [[0, 10], [5, 70], [10, 40]] }],
  xTicks: [{ value: 0, label: '0' }, { value: 10, label: '10' }],
  yTicks: [{ value: 0, label: '0' }, { value: 100, label: '100' }],
  xLabel: 'Your units', cursor: 5, highlight: 'example'
});
```

The chart handles arbitrary ordered/unsorted finite data, optional dashed lines,
empty series, domains, ticks, labels, curve reveals and cursors. It drops invalid
points, sorts copies, uses straight-segment interpolation, and clips line geometry.
It extends the first/last value to the domain edges; use matching data/domain
bounds or explicit endpoint values to avoid unintended extrapolation. Duplicate x
values are allowed but a function-like series with unique x values is preferable.
It never implies units, causes, probabilities, uncertainty or scientific validity.

`token(ctx,name,x,y,r,o)` draws a labelled symbolic disc from `ATP`, `ADP`, `PCr`,
`ACh`, `Ca`, `AA`; unrecognised names fall back to `AA`. `Ca` displays `Ca2+`, `AA`
means amino acid. All are tokens, **not molecular structures**. Use radii at least
45 for a 36 px token label. `p`, `t`, `labels`, `highlight` control entry, drift,
labels and emphasis. The helper does not create a second colour system.

`fibre(ctx,x,y,w,h,o)` draws a generic striated cell centred vertically at y;
`o.color` and `o.nuclei:false` customise it. `sarcomere(ctx,x,y,w,h,o)` uses a left
x origin and centre y; `shorten`, `highlight`, `t` drive it. The sarcomere returns
`{left,right,mid,thin,thick}` for a caller's anchors. These low-level geometry calls
do not themselves save/restore or build; wrap them in `begin/end` and `part`, as
the eight assets do. Helper `header`, `footer`, `call` implement the shared lanes.

## Review and validation

- Scene: `scenes/_assets-muscle.js`, `explain:true`, `fps:24`, `duration:16/24`.
  Each integer frame is a fully built teaching still at a fixed demonstration time.
  The duration is a frame index container, not a 0.67-second educational video.
- Matching frame list: `assets/muscle/showcase.json`. `SCENE.review` also exposes
  each piece and its exact review options. Out-of-range frame indices clamp.
- Offline check: `node scripts/check_muscle_assets.cjs`. It writes separately
  numbered receipts in `assets/muscle/`; earlier runs are retained. Checks include
  actual manifest load order, syntax/API execution, build/label/opacity controls,
  all zoom transitions, causal junction order, monotonic recruitment, fixed filament
  lengths, arbitrary draw order and hashes of protected source files.
- `preservation-before.json` records protected hashes and the storage estimate.
  Peak additional bound: 4 MiB for source/docs/receipts; no copies, caches from
  installs, browser profiles, images or videos planned. The outside Workflow guard
  was unavailable under the folder-only constraint; an equivalent free-space check
  was used without reading or writing outside the folder. The 50 GiB reserve held.
- **Text extents/overlaps are heuristic only.** A command recorder is not a real
  canvas, actual font check, screenshot, watched animation or science review.
  Claude should inspect stills at full and intended scene size, then transitions,
  before accepting this pack. Review long captions, curve callout leaders, the
  NMJ T-tubule/SR distinction, the satellite-cell lineage and zoom continuity.

No kit changes were needed, so no `KIT-REQUESTS.md` was created. None of the current
checks found a known render-time exception. Real Canvas/browser behaviour is still
unverified; the pack requires its manifest dependencies, including `EXPLAIN.zoom`.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Hierarchy levels, motor units, nerve terminal, muscle fibre, sarcomere filaments and chart series are separate. Fibre nuclei and striations are children of the fibre.

Use the existing options argument: `only: ['fibre']`, `except: ['fibre']`, or `parts: {'fibre': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.muscleHierarchy.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-muscle.js), [nine stills](../../assets/muscle/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.


## 9. Why do we get goosebumps?

`EXPLAIN.muscleGoosebumps.draw(ctx, V, {p:1, labels:true})` supplies a 16-second
Zoom page through the shared page kit and direct motion zoom. `phase` optionally
sets the normalized clock; `p` defaults to one. No other muscle piece is called.
This is smooth muscle in skin, drawn without stripes.

A gently curved forearm spans the drawing, about 260-280 design pixels deep,
with eight 104-pixel hairs, 5-pixel strokes and 44-by-20-pixel raised mounds.
The palette-mixed skin is neutral tan. Cold air moves at 0.6-2 seconds; the
camera enters the first hair at 2-2.6. Its inside fills the drawing without an
outlined container: air above a horizontal surface, a 40-pixel outer skin layer,
and deeper skin below. A 50-pixel follicle tube descends down and left; its
partway-down bulge joins a smooth 40-pixel muscle to an anchor 40 pixels below
the surface. A nerve enters from the lower edge and ends on that muscle.

A 90-pixel signal follows the nerve at 2.6-4, then three separated messenger
marks leave the ending at 4-5. Norepinephrine sits immediately above the dots
with a leader under 60 pixels. At 5-7.6 one coupled pull shortens the band by
about a quarter and thickens it to 58 pixels, swings the follicle and its
200-pixel exposed shaft from 28 to 84 degrees, and raises the 104-pixel-wide
surface mound. The local result holds for 0.6 seconds. The camera returns at
8.2-8.8 to hair 1, already raised. One travelling wave lifts the other seven
hairs and their own bumps at 8.8-13, then the finished arm holds to 16.

Parts: `forearm`; `cold-air`; `hair-1` through `hair-8`; `bump-1` through
`bump-8`; `skin-patch` during the camera trip; `skin-section`;
`outer-skin-layer`; `skin-surface`; `tiny-muscle`; `follicle`; `inside-hair`;
`inside-bump`; `sympathetic-nerve`; `messenger-1` through `messenger-3`;
`hair-name`; `surface-name`; `muscle-name`; `nerve-name`; `messenger-name`;
the short `hair-link`, `surface-link`, `muscle-link`, `nerve-link` and
`messenger-link` leaders; and shared `title`, `stage`, `note`. The signal in
flight is transient and is not an advertised part. Inside parts belong to the
close-up; the outside forearm and its row belong to the opening and final view.

Showcase frames 16, 17 and 18 are p=1, p=0 and p=0.5. A film can use the complete
draw call at any mapped view, seek its clock, or select native named parts.
Dimensions, angles, counts, magnification, thickness and timing are schematic;
they are not anatomical measurements. Hair length stays fixed, bumps occur only
at hair bases, and the left-to-right order is teaching sequence rather than
signals travelling between follicles. Raised fur's insulation applies to furry
animals. No other muscle piece or private page or motion helper is used.


## 10. Why do fingers wrinkle in water?

`EXPLAIN.muscleFingerWrinkle.draw(ctx, V, {p:1, labels:true})` supplies a
16-second Transformation with the shared page kit, transformation and mover.
The single large side cutaway keeps its bone, nail, upper contour and bounding
dimensions. Only four valleys in the lower pad sink inward between fixed ridges.

At 0.6-2.6 seconds one drop crosses a short pore beside the nerve ending, with
probably through a sweat pore always visible. A signal follows the nerve at 2.6-4.8; the vessel
narrows at 4.8-7.4; seven separate fluid spaces shrink at 7.4-10, keeping their
centers and reaching half their original area. Skin and its adjoining pulp edge
fold at 10-13; the result holds to 16. Fluid has no depicted destination.
All dimensions, counts and time intervals are schematic.

Parts: `water`, `fingertip`, `upper-edge`, `bone`, `nail`, `blood-vessel`,
`nerve`, `fluid-1` through `fluid-7`, `pad-skin`, `fold-1` through `fold-4`,
`sweat-pore`, `water-drop`, `probably`, `bone-name`, `nail-name`, `nerve-name`, `vessel-name`,
`fluid-name`, `skin-name`, `skin-link`, and shared `title`, `stage`, `note`.
The signal is unowned transient ink and is not offered as a named part.
Every named part exists in the opening picture. Coral fold edges thicken
when selected. Depicted names and probably remain with annotations hidden.

Showcase frames 19, 20 and 21 are p=1, p=0 and p=0.5. A film can seek the
same native draw call at any view, use `phase` to set its normalized clock,
or isolate and transform the named parts. No other piece or pack helper is
called. The uncertain pore trigger stays qualified in a reused scene too.
