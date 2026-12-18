# Physics2 reusable assets

Implemented 26 November 2026 inside `physics2-lab`. Thirteen pieces cover all eight topics in `brief.md`.
These are assets and a still-review page; no narration, film, audio, raster exports, network access or installs.
**Status for every piece: implemented and exercised with a non-rendering Canvas command spy; visual review pending.**

## Files and loading

- `explain/pieces/physics2/_helpers.js`: shared construction, labels and primitives built on `FLAT`.
- Thirteen sibling files listed below, registered as both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
- `explain/_manifest.js`: appended helpers and pieces after every original entry, in dependency order.
- `scenes/_assets-physics2.js`: 22 still-review frames, `explain: true`, `fps: 24`, `duration: 22/24`.
- `assets/physics2/showcase.json`: one description per scene frame, numbered 0–21.
- `FACTS-PHYSICS2.md`: claims, equations, source basis and simplifications.
- `scripts/check_physics2.cjs`: dependency-free, browser-free execution and numerical checks.
- `assets/physics2/preflight.json`: storage bound and original protected-file hashes.
- `assets/physics2/validation-*.json`: separate retained validation runs, source hashes and displayed-label inventories.

`flat.js`, `film.js`, the original six pieces, `index.html`, and the original piece-review scene are unchanged.
No kit changes are needed, so there is no `KIT-REQUESTS.md` request for this pack.

## Shared call and timeline contract

```js
const V = FLAT.view(640, 360, 1); // identity: design coordinates are 1280 x 720
EXPLAIN.lightClock.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.2),
  t,
  beta: 0.6,
  highlight: { path: 1 },
  labels: true
});
```

Every piece takes `draw(ctx, V, o)`; `V` may be `undefined` for identity. A view is `{ox, oy, s}`;
screen = origin + design coordinate × scale. Use `labels:false` and a view to compose diagrams in other scenes.
These pieces do not paint a ground; the scene owns its ground and can use `FLAT.ground` and `FLAT.vignette`.

| Common option | Default and meaning |
|---|---|
| `p` | 1; clamped 0–1 construction progress. At 0 the entire piece is invisible. Parts stagger, ease, rise and slightly overshoot into place. Physical measurements are not eased or overshot. |
| `t` | 0; finite animation time in seconds. Absolute-time functions only. No frame-to-frame state or unseeded randomness. Some static diagrams use only the callout's breathing ring as secondary motion. |
| `alpha` | 1; clamped 0–1, multiplied into the caller's Canvas alpha. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | `{}`; named strength map, e.g. `{path:.8}`, or one string name, e.g. `'path'`. Highlights mix the selected palette color toward coral. |

Options must be objects. Numeric options accept finite numbers; missing, nonnumeric or nonfinite values use defaults;
out-of-range finite values are clamped to the documented range. Integer choices round to the nearest integer.
An unknown `mode` falls back to the primary view. Boolean states use the exact values documented below.
No piece mutates the caller's options or view. Canvas state is saved/restored. No asset fetches, canvases, timers or audio
are created. Shapes use the kit palette, leader labels use `FLAT.callout`, and all design-plane labels are at least 36 px.
Scaling a whole piece below 1 also scales its lettering; preserve legibility in the final composition.

The showcase pins `t=2.4`, `p=1`, and selected explicit states. It intentionally cuts between assets every frame;
it is a **review index, not a playable explainer video**. Its `SCENE.assets` array exposes the exact selections.

## Piece inventory

### 1. Special relativity

**`light-clock.js` → `EXPLAIN.lightClock`**, showcase 0–1.

- Options: `beta=.6` (0–.9); `phase` optionally 0–1 for one round trip in the lab frame; highlights `path`, `mirrors`.
- Without phase, one lab cycle lasts `2*gamma` animation seconds. The rest-clock period is defined as two animation
  seconds. With explicit phase, both views depict corresponding events, not equal coordinate times in the two frames.
- `model(o)` returns `{beta,gamma}`. Light-path geometry uses a 120-unit transverse mirror gap and a lab displacement
  `2*120*beta*gamma`. Path lengths and elapsed times have ratio gamma; the mirrors translate with the light's horizontal component.
- The two elapsed-time readouts use the same unit T0 (rest-frame round-trip period): proper time/T0=phase,
  lab time/T0=gamma*phase. Thus synchronous illustration phases explicitly have different coordinate times.
- Shows transverse light-clock time dilation, the same emission/reflection/return events in both descriptions, and gamma.
  Does not show acceleration, clock synchronization across a lattice, simultaneity derivations, or the twin paradox.

**`length-contraction.js` → `EXPLAIN.lengthContraction`**, showcase 2.

- Options: `beta=.6` (0–.95), `restLength=10` metres (.001–1e6); highlights `rod`, `ends`.
- `model(o)` returns `{beta,gamma,restLength,length}`. Shared bar scale; moving length is `restLength/gamma`.
  Large labels use scientific notation. Timeline changes to beta directly change the measured ratio.
- Shows contracted length parallel to motion and the need for simultaneous lab endpoints. It does not simulate a
  photograph, optical rotation, acceleration, or physically squeezing a material rod. The two rows use aligned origins for comparison.

### 2. Mass and energy

**`mass-energy.js` → `EXPLAIN.massEnergy`**, showcase 3.

- Option: `massKg=.001` (1e-12–1e6); highlights `mass`, `energy`.
- `model(o)` returns `{massKg,joules,kWh}`; exported `c=299792458` m/s is exact SI.
- Default worked example: `1 g = .001 kg`, `E0 = .001*(299792458)^2 = 8.987551787368177e13 J`,
  approximately `2.496542163e7 kWh`. Displayed numbers are rounded scientific notation.
- Energy bars are symbolic, not a scale or emission spectrum. This is a rest-energy equivalence, not a conversion
  process or available electrical output. Ordinary reactions release a small fraction of total rest energy.

### 3. General relativity

**`spacetime.js` → `EXPLAIN.spacetime`**, showcase 4.

- Options: `curvature=1` (0–1), optional `phase` (0–1); highlights `mass`, `path`.
- Warps a grid as a visual analogy; a marker traverses a schematic path. Without phase it loops once per roughly 7.14 s.
- This is deliberately the simpler, qualitative asset: geometry includes time and freely falling test bodies follow
  geodesics. It is **not** a spacetime metric, embedding solution, gravity simulator, or computed geodesic.
  The warp strength and marker speed have no physical units. See the explicit caveats in the facts record.

**`gps-clocks.js` → `EXPLAIN.gpsClocks`**, showcase 5.

- Options: `altitudeKm=20200` (16000–26000), `speedMps=3874` (3000–5000); highlights `gravity`, `motion`, `net`.
- `model(o)` returns both inputs and signed `{gravity,motion,net}` in microseconds/day. Bars use 10 px per μs/day.
- Nominal weak-field example: roughly +45.7 gravitational, −7.2 kinematic, +38.4 net; compensate the fast rate with
  approximately −38 μs/day. Custom altitude and speed are independent inputs, not constrained to a circular orbit.
- Reference is an ideal nonrotating surface clock. Earth rotation, geoid detail, eccentricity, Sagnac delay,
  synchronization and operational steering are outside this approximate asset.

### 4. Double slit

**`double-slit.js` → `EXPLAIN.doubleSlit`**, showcase 6–7.

- Options: `distinguishability=0` (0–1), `slitRatio=.18` (.05–.45, slit width/separation), `fringes=4` (2–8 cycles
  per positive screen coordinate unit), `phase=0` radians, `count=260` (0–400), `seed=71`.
  Here **phase is optical relative phase**, not animation progress. Highlights: `slits`, `screen`.
- `model(o)` returns D, visibility, slitRatio, fringes and phase. Ideal pure path tagging uses `V=sqrt(1-D²)`.
- `intensity(u,o)` gives unnormalised far-field intensity for screen coordinate u. `hits(o)` returns seeded `[u,jitter]`
  samples over −1…1. Increase count on a timeline to accumulate a stable prefix of detections.
- Shows fringes, individual screen detections, full fringe loss when path records are perfectly distinguishable,
  and intermediate visibility. The surviving sinc² diffraction envelope is not erased by path tagging.
- Equal slits, coherent illumination, paraxial far field, ideal tagging. No determined particle paths, detector recoil
  solver, delayed-choice eraser, environment model, or human-observer mechanism. Colored wave arcs are symbolic amplitudes.

### 5. Quantised energy

**`energy-levels.js` → `EXPLAIN.energyLevels`**, showcase 8–9.

- Options: `mode='levels'|'spectrum'`, `upper=3` (integer 3–6), optional emission-animation `phase` (0–1);
  highlight `transition`. Lower level is 2 (Balmer family).
- `energy(n)` returns a Bohr-model level in eV (n clamped/rounded 1–100).
  `transition(n)` returns `{upper,lower,energyEV,wavelengthNm}` for the selected Balmer transition.
- Levels 2–6 have expanded display spacing. Spectrum positions are linear in vacuum wavelength; heights, thicknesses,
  and colors are symbolic. n=1 is omitted only from the drawing. No orbit or electron trajectory is drawn.
- The supplied reusable library is four hydrogen transitions, not arbitrary atoms or validated spectroscopy data.
  No fine structure, selection rules, relative line intensities, or line broadening. Rounded vacuum wavelengths:
  656.5, 486.3, 434.2, 410.3 nm; do not compare directly with the familiar rounded air values without converting.

### 6. Uncertainty

**`uncertainty.js` → `EXPLAIN.uncertainty`**, showcase 10–11.

- Option: `squeeze=0` (−1…1); highlights `position`, `momentum`. Drive squeeze on a timeline for the trade-off.
- `model(o)` returns `{sigmaX:exp(squeeze),sigmaP:.5/exp(squeeze),product:.5}` in dimensionless conjugate coordinates.
  `density(x,sigma)` is a normalized Gaussian PDF and expects finite x and positive sigma.
- Both plots have fixed horizontal and density scales. Brackets span ±one standard deviation. The horizontal unit x0
  is arbitrary: x/x0 and p*x0/hbar. Curves extend beyond the drawn interval; their full integrals are 1.
- Shows a minimum-uncertainty Gaussian family, which attains equality. Does not claim every state is Gaussian,
  every state attains the bound, or uncertainty results from an instrument disturbing an otherwise definite value.

### 7. Thermodynamics

**`thermo-laws.js` → `EXPLAIN.thermoLaws`**, showcase 12–13.

- Options: `law=1` (integer 0–3) for one full card; `overview=0` for laws 0+1, `overview=1` for laws 2+3.
  Overview takes precedence. Highlight: `law`. Exported `laws` holds the four card texts.
- Covers equilibrium, energy conservation, macroscopic isolated-system entropy, and the equilibrium perfect-crystal
  third law. Work sign convention is work **by** the system. Does not present every equivalent law formulation,
  microscopic fluctuation theory, or a low-temperature cooling simulation.

**`entropy.js` → `EXPLAIN.entropy`**, showcase 14–15.

- Options: `particles=8` (integer 2–10), `leftCount=floor(N/2)` (integer 0–N); highlight `macrostate`.
- `model(o)` returns `{N,k,multiplicity,total,probability,entropyOverKB}`; `choose(n,k)` is the combinatorial helper
  for small integer 0≤k≤n. Inputs to this helper are not independently sanitized.
- Two equal halves, independent equiprobable particle-location labels. Ω=C(N,k), total=2^N, configuration S/kB=ln Ω.
  Bars share a linear count scale, normalized to the largest bin for the selected N. Compare `leftCount=8` and 4:
  one versus 70 arrangements. Small motion stays within the chosen halves.
- This counts coarse location arrangements; it is not absolute gas entropy, a trajectory simulation or a claim that
  small systems never fluctuate. The dotted divider is a counting boundary, not a physical wall.

**`heat-engine.js` → `EXPLAIN.heatEngine`**, showcase 16–17.

- Options: `hotK=600` (200–2000), `coldK=300` (1…hotK−1), `heatJ=1000` (1–1e6),
  `efficiency` default `1-coldK/hotK` and clamped to 0…that bound. If hotK is changed without coldK,
  coldK defaults to min(300, hotK/2). Highlights: `heat`, `work`, `cold`.
- `model(o)` returns inputs, `carnot`, efficiency, `workJ`, `coldJ`. QH=W+QC per cycle.
  Flow shaft widths are proportional to energy fractions; arrowheads/markers have readable symbolic sizes.
- Includes ideal reversible and lower-efficiency examples. Does not simulate a piston cycle, finite-power operation,
  a refrigerator, reservoir depletion or material limits. Zero-work arrows are omitted.

### 8. Superposition and measurement

**`schrodinger-cat.js` → `EXPLAIN.schrodingerCat`**, showcase 18–19.

- Options: `measured=false`; when exactly true, show selected `outcome='alive'|'dead'` (default alive).
  Highlights: `box`, `record`.
- Before measurement: two symbolic correlated branches, with ↔ marking correlation within each branch and +
  between alternatives. After: one caller-selected record. The box border frames a conceptual diagram, not an
  illustration of looking through a closed box.
- Explicitly a thought experiment, with rapid real-world decoherence noted. No physical cat protocol, random
  collapse algorithm, claim of consciousness causing collapse, or solution to the measurement problem.

**`qubit.js` → `EXPLAIN.qubit`**, showcase 20–21.

- Options: `theta=pi/2` (0–pi), `phi=0` radians (wrapped modulo 2pi), `measured=false`, `outcome=0|1` (default 0).
  Highlights: `state`, `probability`. Animate theta/phi to move the state direction; no unitary is inferred automatically.
- `model(o)` returns theta, phi, P0, P1, `before` (unit Bloch vector), outcome and displayed `vector`.
  With measurement selected, the arrow goes to the selected Z pole, but bars retain premeasurement Born probabilities.
  A requested zero-probability outcome at a pole is changed to the certain result (numerical threshold 1e-14).
- Orthographic projection of a unit sphere, not a physical ball. Pure states only; no mixed states, global phase,
  multi-qubit entanglement, sampled outcomes or hardware implementation. Formula always names the prepared state.

## Verification and review boundary

Latest completed check: [validation-2026-11-26T19-00-23-260Z.json](assets/physics2/validation-2026-11-26T19-00-23-260Z.json):
**451 assertions, 499 draw invocations, zero exceptions, zero estimated text-bound/overlap warnings; all 10 protected
files unchanged.** The earlier run's long-caption warning is retained in its own receipt; it was shortened before
the later checks. No run is being represented as a render or visual approval.

Run locally, without any browser or install:

```text
node scripts/check_physics2.cjs
```

The checker loads the actual manifest and original prerequisites, executes every showcase frame through
`EXPLAIN.Renderer` with a strict Canvas command spy, verifies finite coordinates/radii, balanced save/restore,
registration and scene/catalog parity. It checks p/alpha/labels, nonidentity views, all primary modes and selected
parameter extremes; compares repeated command traces; checks numerical identities and preserved source hashes.
Each run writes a separate receipt; prior warnings or failures remain.

**No frames have been rendered or seen.** Text bounds use approximate glyph advances, and command-trace determinism
is not pixel determinism. Font availability, Greek/superscript glyphs, real font widths, leader-line collisions,
actual gradients, line weights, visual pacing and artistic quality remain for Claude's requested render review.
There are no known runtime exceptions in tested calls. The runtime still requires the existing FLAT/EXPLAIN
manifest prerequisites and a real standard Canvas2D context; the command spy cannot certify browser-specific behavior.

Storage preflight bounded all new source, records and validation output at 16 MiB against the 50 GiB reserve.
The external Workflow helper was outside the current folder-only scope; a local DriveInfo reserve check is recorded.
No workspace copy or deletions were performed.


<!-- PARTS_B -->
## Parts

All 13 pieces support the existing [parts API](../../PARTS.md). Reservoirs, engine, work output and heat/work paths are separately controlled. Energy-level IDs such as `level-3` include the level caption; probability bars and uncertainty distributions retain their own labels.

```js
const parts = EXPLAIN.parts.list('heatEngine', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.heatEngine.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['engine'], parts:{'engine':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-physics2.js) and [frame list](../../assets/physics2/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).


## Why do you get shocked more in winter? — physics2StaticShock

Flow, 16 seconds, with shared mechanism movers and a shared transformation for the retained arm. The complete calm drawing starts at zero: a 463-pixel side-view person on carpet, distinct rubber soles, a neutral 68-pixel metal knob on a narrow door edge, dim matching charge marks, a typical voltage readout with 60-pixel digits and a three-row ladder to the right of the arm sweep. Three electron tokens, one per step beat, travel from carpet through sole to body. Their arrivals select only about 1,500 V, about 3,000 V and about 35,000 V; the corresponding ladder row lights. Body and leg minus strokes are 26 pixels wide and turn amber in groups. Three arm marks gather toward the hand during its approach. A full-size coral mover crosses the gap in 1.4 seconds; a 52-pixel jagged coral mark retains the discharge and the readout returns to zero. The final state holds from 11.9 seconds. Showcase frames 22, 23 and 24 are respectively p=1, p=0 and p=0.5.

Parts: title, stage, winter-air, voltage-name, voltage, ladder-row-1, ladder-row-2, ladder-row-3, ladder, ladder-marker, door, knob, knob-name, knob-leader, person, rubber-soles, sole-name, sole-leader, carpet, carpet-name, direction, carpet-charge, sole-charge, body-charge, arm, hand-charge, spark-mark, carpet-electrons and note. Tokens in transit are transient ink rather than selectable parts. Standard p, phase, alpha, labels, highlight, only, except and parts controls use the shared kit. labels:false removes the title, stage and bottom note while keeping depicted names and values.

A film scene can reuse the full cause-to-discharge timeline, isolate the person and charge parts, or hold the final carpet/knob relationship. Retain the common-case direction qualifier, typical-value wording and schematic note. The ladder is not to scale; its one-line labels read 35,000 V dry air, 3,000 V you feel it and 1,500 V humid air, with shorter approximate captions only when a wide fallback font leaves no room. The three sourced examples are not per-step measurements; zero idealizes completed discharge. The spark travel is slowed for legibility, with its final mark retained as a record. The carpet direction caption is separated from the positive marks, and heated winter air is named above the readout. No specific material pairing, gap length, bodily current or real measurement is supplied. Facts E001-E018 and this page's bibliography delimit reuse.
