# Astro2 reusable explainer assets

Built 26 November 2026 inside `astro2-lab`, following `brief.md`, `EXPLAIN.md`,
`FACTS.md`, the existing kit/pieces, and the review-scene convention. This is an
asset pack and a still-frame catalogue. No narrated film, audio, browser session,
network access, install, or video export was made.

**State of all eight families: implemented; nonvisual checks passed; visual review
pending.** The code uses the existing palette, easing, glows, callouts and seeded
detail. The kit, renderer, existing pieces and film data are unchanged. Only new
entries were appended to `explain/_manifest.js`.

## Common contract

```js
// The manifest loads _helpers.js before these pieces.
// The scene owns the background. The piece draws only its local plate.
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.blackHole.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1, t: 2.4, labels: true, mode: 'structure', highlight: 'photon'
});
```

Each piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>` and exposes
`draw(ctx, V, options)`. Local units are pixels on a 1280×720 plate; `V` maps them
as `screen = origin + local * scale`. Omit `V` for identity. The equivalent kit
view is `FLAT.view(640, 360, 1)`. Scale the whole plate or draw it without text and
compose your own callouts. Text is 36 px, titles/formulas 38–44 px at native scale;
scaling the plate down also scales the text.

| Option | Default and behavior |
|---|---|
| `p` | 1. Build-on progress, clamped 0–1. At zero the piece emits no drawing. Groups reveal with stagger/easing and slight overshoot; plotted values and final fractions do not overshoot. |
| `t` | 0. Seconds of illustrative animation, a pure function of time. No wall clock, timers, unseeded randomness, assets fetched, or cross-frame state. |
| `alpha` | 1. Whole-piece opacity, clamped 0–1. Zero emits no drawing. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `title` | true. False suppresses title/subtitle while retaining callouts and notes. |
| `highlight` | A named key or a strength map, e.g. `{warm: 1, cool: 0.5}`. Highlighting changes accents, not physical values. |
| `mode` | The first mode listed below. Unknown strings fall back to that mode. |
| `phase` | For tides, inflation, staging and transfer: explicit 0–1 illustrative progress; otherwise clamped `t / 6`. It never resets automatically. |

`p` is presentation assembly, not physical time. All examples are schematics;
time, colours, luminous particles, object symbols and drawing transitions are
explained in [FACTS-ASTRO2.md](FACTS-ASTRO2.md). Null options and nonfinite common
numbers receive defaults. The intended dependency is the existing Canvas 2D
renderer and manifest; these scripts are not standalone modules.

## Pieces

### 1. Black holes — `EXPLAIN.blackHole`

File: `explain/pieces/astro2/black-hole.js`. Showcase frames **0–1**.

- `mode: 'structure'`: coordinate diagram of horizon, Schwarzschild radius,
  photon sphere and accretion disk. `massSolar` defaults to 10, bounded
  0.01–10 billion solar masses. Physical radius labels change; diagram sizes are
  normalized in units of Rs. `t` circulates symbolic disk/light markers.
- `mode: 'tides'`: initial round object plus a deforming, radially stretched
  object; two inward acceleration arrows make the near/far difference explicit.
  `phase` controls its approach/deformation. Transverse arrows indicate compression.
- Highlight keys: `horizon`, `photon`, `disk`, `radius` (structure); `tides` (tides).
- `radii(massSolar)` returns `{horizonKm, photonKm, iscoKm}`.
  `tidalRatio(near, far)` returns `(far/near)^2` with positive, ordered distances,
  for a Newtonian acceleration comparison, not strong-field tidal integration.
- **Can:** reuse the normalized anatomy for other masses and tidal teaching.
  **Cannot:** show Kerr rotation, charge, apparent shadows, ray-traced disk images,
  jets, an observer's clock, breakup thresholds or material strength. The disk is
  a chosen thin-disk example, not a claim that every black hole has one.

### 2. Cosmic history — `EXPLAIN.cosmicHistory`

File: `explain/pieces/astro2/cosmic-history.js`. Frames **2–3**.

- `mode: 'early'`: proposed inflation → hot plasma → neutral atoms/CMB escape.
- `mode: 'late'`: estimated first stars → early galaxies → today.
- Highlight keys: `inflation`, `plasma`, `atoms`, `stars`, `galaxies`, `today`.
  Inflation's symbolic grid expands with `phase`; `t` moves plasma markers and
  modulates luminous star/galaxy accents. The sky/galaxy population is not evolved.
- `events` exposes the six default entries. Supply 1–3 custom
  `{key, label, sub, kind}` entries plus `heading`, `subtitle`, `note` to reuse the
  timeline. `kind` chooses a default symbol; an unknown kind uses a galaxy symbol.
  Empty input uses the default list; invalid entries in a nonempty list are skipped.
- **Can:** show chronology with a compact symbol library, not proportional time.
  **Cannot:** establish inflation's mechanism, the exact first-star date, or show
  a simulated universe. Early galaxies are irregular light clumps, not modern spirals.

### 3. CMB — `EXPLAIN.cmb`

File: `explain/pieces/astro2/cmb.js`. Frames **4–5**.

- `mode: 'spectrum'`: the Planck function **per frequency**, normalized to its own
  peak. `temperature: 2.725` K; bounded 0.1–20 K. A nondefault temperature changes
  the heading to a generic thermal-radiation diagram. The frequency axis rescales.
- `mode: 'sky'`: a deterministic synthetic spherical field in an oval projection.
  `fluctuationMicroK: 100` (1–1000) sets the **illustrative** colour-key amplitude.
  The field does not change with `t`; highlighted rings breathe.
- Highlight keys: `spectrum`, `warm`, `cool`. Warm/cool anchors are selected from
  the very field being drawn rather than guessed coordinates.
- `planckNu(frequencyGHz, temperature)` returns SI spectral radiance per Hz per sr.
  `peakGHz(T)` returns the Bν maximum. `field(lon, lat)` returns a bounded synthetic
  value in −1..1 for finite radian inputs, useful in other illustrative maps.
- **Cannot:** replace a measured CMB map, plot actual instrument points, recover a
  power spectrum, identify the dipole/foregrounds or simulate evolving anisotropies.
  The displayed peak is not the Bλ peak. Changing key amplitude does not change
  the stated order-of-magnitude CMB observation into a new measurement.

### 4. Expansion — `EXPLAIN.expansion`

File: `explain/pieces/astro2/expansion.js`. Frames **6–7**.

- `mode: 'hubble'`: linear recession-speed/distance plot. `H0: 70` km/s/Mpc,
  bounded 1–200, is an illustrative parameter, not a precision estimate.
- `mode: 'analogy'`: two bread slices with fixed-size raisins, plus emitted and
  observed waveforms. `scaleFactor` is **aobs/aemit**, bounded 1–2; if absent it
  becomes `1 + phase` (phase defaults to clamped t/6). Wavelength rulers have this
  exact ratio. Waves travel at equal schematic screen speed, so the longer wave
  has lower temporal frequency. Arbitrary absolute speed and amplitude.
- Highlight keys: `law`, `space`, `wave`. `speed(distanceMpc, H0)` and
  `redshift(scaleFactor)` expose the bounded teaching calculations.
- **Can:** show a Hubble-flow trend and the relation λobs/λemit = aobs/aemit = 1+z.
  **Cannot:** describe all recession velocities through observed redshift alone,
  peculiar velocities, bound-system expansion, a universal edge, high-z distance
  conversions or a fitted expansion history. Bread is explicitly an analogy.

### 5. Dark matter — `EXPLAIN.darkMatter`

File: `explain/pieces/astro2/dark-matter.js`. Frames **8–9**.

- `mode: 'rotation'`: two dimensionless illustrative curves. `rotation(r)` returns
  `visible = r` inside r=1, `1/sqrt(r)` outside, and `observed = min(r,1)`.
  The visible-mass case represents a constant-density core with all its mass
  enclosed beyond the core. These are deliberately idealized, not fitted data.
- `mode: 'lensing'`: an ideal point lens with two images of one source.
  `beta: 0.35` is the unlensed angular offset in Einstein-angle units (0.1–1).
  `pointLens(beta)` returns signed image positions `plus`, `minus` and positive
  flux magnifications `muPlus`, `muMinus`. Image marker **areas** scale with those
  magnifications. The dashed circle is an angular ruler, not a dark-matter halo.
- Highlight keys: `observed`, `visible`, `lens`, `images`.
- **Can:** teach the extra-gravity inference and why lensing measures total mass.
  **Cannot:** identify the matter type from one lens, show a measured galaxy,
  extended arcs, an Einstein ring, cluster mass reconstruction or particle physics.
  The foreground galaxy icon denotes mass, not the extent of a point lens.

### 6. Cosmic inventory — `EXPLAIN.cosmicInventory`

File: `explain/pieces/astro2/cosmic-inventory.js`. Frame **10**.

- Default three exact displayed shares: 5/27/68, explicitly rounded present-day
  ΛCDM mass–energy density estimates. Keys: `ordinary`, `darkMatter`, `darkEnergy`.
- Reusable proportional chart: pass 1–6 `{key, label, value, color, sub}` entries.
  Only finite positive values with string labels are retained. `normalize(data)`
  returns fresh entries with `fraction`; invalid/empty lists fall back to defaults.
  Very large finite values are scaled before summing to avoid overflow.
- `heading`, `subtitle`, `note` customize the context; custom data automatically
  removes the default cosmological claims. Hex colours can be supplied, otherwise
  kit colours are selected. With more than three items the secondary text is omitted.
- `p` reveals arc length; `t` only modulates the selected outline. Fractions remain
  fixed. No physical expansion, history or change in the budget is implied.
- **Cannot:** show volume fractions, particle-number fractions or today's values
  as a budget at every earlier epoch. Radiation is explicitly omitted.

### 7. Rockets — `EXPLAIN.rocket`

File: `explain/pieces/astro2/rocket.js`. Frames **11–12**.

- `mode: 'thrust'`: equal-length opposite arrows on rocket/exhaust, labeled as
  forces on **different bodies**; ideal rocket equation and variable definitions.
- `mode: 'staging'`: an already empty lower stage separates from a fueled upper
  stage. `phase` controls separation. `t` moves illustrative exhaust particles.
  Mass-ratio examples compare 2 and 4 at the same exhaust speed.
- `exhaustSpeed: 3000` m/s (1–1,000,000), `massRatio: 4` (1–20) set the independent
  numerical example. `deltaV(ve, ratio)` returns ve × ln(ratio) in m/s. These values
  are not inferred from the drawing's fuel bar or the arbitrary stage geometry.
- Highlight keys: `forces`, `equation` (thrust), `stage` (staging).
- **Can:** reuse the basic engine, staging and mass-ratio ideas.
  **Cannot:** predict real vehicle performance, compute multi-stage masses from
  the illustration, account for drag/gravity/steering losses, or model nozzle
  thermodynamics. ve is constant **effective** exhaust speed; m₀/mf includes the
  same vehicle's full initial/final masses over the chosen ideal burn.

### 8. Orbital transfer — `EXPLAIN.orbitalTransfer`

File: `explain/pieces/astro2/orbital-transfer.js`. Frames **13–14**.

- `mode: 'transfer'`: a Sun-focused ellipse tangent to circular inner/outer orbits.
  `phase` is elapsed **time fraction**, not angle or arc length. Kepler's equation
  drives the ship; each planet advances at its own circular angular speed.
  Frame 13 uses phase 0.45 to keep the bodies and spacecraft distinguishable.
  At endpoints the ship and rendezvous planet intentionally coincide.
- `mode: 'window'`: inner planet held at angle zero; `days` (default 0) changes
  the **relative** phase. The dashed ray/arc marks the required launch phase;
  the planet marker shows the chosen day's relative phase. This is a rotating
  coordinate convention, not a planet kept physically stationary.
- `innerAU: 1` (0.1–20), `outerAU: 1.524` (clamped to 1.05–3 × innerAU).
  Both refer to solar orbits; nondefault radii use generic planet labels.
- Highlight keys: `transfer`, `departure`, `arrival`, `window`.
- `solution(innerAU, outerAU)` returns radii, semimajor axis, eccentricity, periods,
  angular rates, flight time (Julian years and days), launch phase, synodic period,
  and the two **heliocentric** prograde impulses in km/s. `state(phase, r1, r2)`
  returns that solution plus ship/planet positions in AU (positive y up).
- **Cannot:** provide calendar launch dates, an ephemeris, actual launch-window
  width, interplanetary injection from a parking orbit, capture into Mars orbit,
  aerobraking, inclinations, perturbations or optimal real mission designs.

## Shared helpers and reuse limits

`explain/pieces/astro2/_helpers.js` registers `EXPLAIN.astro2`. It wraps FLAT's
labels, leaders, stagger/easing and paths; no kit changes were needed.
`astro2.chart(ctx, state, spec)` accepts arbitrary finite `[x,y]` series, linear
axis extents, ticks, labels, colours and dashes. It clips data to the plot rectangle.
Supply positive finite `xmax/ymax`, valid rectangle dimensions, and arrays as
documented in its header. `galaxy` is a reusable decorative light-distribution
symbol, not a gravitational simulation.

The default plates have explicit label positions and 36 px text. Custom text is
not automatically wrapped or ellipsized: fit it into the available label column
(about 400 px, or 320 px in a three-event timeline), or use part selection and author external text. Bare mode keeps constituent names at their authored positions. Additional data and smaller views need fresh visual QA.

## Review and validation

- `scenes/_assets-astro2.js`: `explain:true`, `fps:24`, `duration:15/24`. Each
  integer frame has fixed options and fixed local t. This is not a timed film.
- `assets/astro2/showcase.json`: exactly 15 matching frame descriptions.
- Scene route for the rendering reviewer: `index.html?scene=_assets-astro2`.
  The existing still-render interface is `python -I scripts/render.py stills
  _assets-astro2 <review-output-directory> 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14`.
  This command was **not run**; the brief assigns rendered review to Claude.
- `scripts/check_astro2.cjs`: local Node VM loads the actual complete manifest
  and review scene; a strict Canvas API recorder catches unsupported calls,
  nonfinite coordinates, invalid radii/alpha and unbalanced save/restore.
  It checks 552 state calls, registration, labels-off behavior, p=0, custom data,
  finite defaults, formula relationships and command-order determinism.
- `scripts/measure_astro2_text.ps1`: local Bahnschrift GDI width measurements,
  with a conservative 3% width margin. It measures text only; it draws no frame.
  Missing metrics use character estimates. These are **not browser font metrics**.
- All original kit/piece hashes are checked against `assets/astro2/preflight.json`.
  Receipts are create-only. Keep failed/earlier runs separate; the final receipt
  and limitations are recorded in `assets/astro2/VALIDATION.md`.

**Remaining uncertainty:** actual rendered shape/leader intersections, font glyph
fallback (Greek letters, subscripts, arrows), small-screen legibility, pixel
determinism, perceived motion and browser performance are unverified. No known
throw remains in the exercised states. The recorder is not a real Canvas/browser;
passing it does not establish visual or artistic acceptance.


<!-- PARTS_B -->
## Parts

All 8 pieces support the existing [parts API](../../PARTS.md). Examples include `disk`, `photon`, `horizon`, cosmic inventory categories, and orbital-transfer `spacecraft`. Chart series have their own scopes; controlled series use geometric trimming so they can leave the original plot box.

```js
const parts = EXPLAIN.parts.list('blackHole', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.blackHole.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['horizon'], parts:{'horizon':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-astro2.js) and [frame list](../../assets/astro2/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).
