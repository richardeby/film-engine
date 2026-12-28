# Physics explainer assets

Built 26 November 2026, entirely inside `physics-lab`. **17 reusable pieces cover all eight requested topics.**
This is an asset pack and a 30-frame still-review scene, not a narrated film.
Implementation and offline checks are complete. **Rendered appearance, real Canvas execution and visual acceptance remain pending Claude’s review.**

## Files and loading

- `explain/pieces/physics/`: 17 IIFE pieces plus `_helpers.js`.
- `explain/_manifest.js`: physics helpers and pieces appended after the original entries.
- `scenes/_assets-physics.js`: 30 independent review cards; `explain: true`, `fps: 24`, `duration: 30/24`.
- `assets/physics/showcase.json`: frame numbers and descriptive labels, in matching order.
- `FACTS-PHYSICS.md`: label/claim basis, formulas and deliberate simplifications.
- `scripts/check_physics.cjs`: dependency-free offline checks, run with `node scripts/check_physics.cjs`.
- `assets/physics/validation-001.json` through `validation-004.json`: retained, separate check receipts.

Each piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. No asynchronous loading, external images,
fonts, fetches, audio or installs. The kit, renderer, original pieces, original review scene and index were not changed.
No kit changes are requested, so no `KIT-REQUESTS.md` is needed.

For Claude’s existing renderer, the scene name is `_assets-physics`; review integer frames **0–29**.
The existing page route is `index.html?scene=_assets-physics`. Do not interpret its 1.25-second duration as a film:
each adjacent frame deliberately changes the subject. Its fixed simulation times are listed in the scene, not
derived from the frame’s 1/24-second timestamp.

## Shared call and states

```js
FLAT.ground(ctx, 1280, 720, t, {}); // the containing scene owns its background
EXPLAIN.projectile.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: FLAT.seg(t, 0, 1.5), // build, 0..1
  t: Math.max(0, t - 1.5), // physical/illustration time
  labels: true,
  highlight: 'vertical',
  alpha: 1,
  speed: 20, angle: 45
});
```

All pieces use `draw(ctx, V, o = {})`. `V` can be `undefined`; its default is `{ox:0,oy:0,s:1}`.
Coordinates are local **1280×720 design pixels**, so scale 1 is the full review frame. `ox`, `oy` translate;
positive `s` scales the whole piece, including text. This differs from the brain’s unit-sized geometry, but uses
the same view transform convention. To use `FLAT.view`, `FLAT.view(640,360,1)` is the identity view.
Keep scale 1 for the intended approximately 36-pixel readability; smaller insets require their own review.

| Option | Meaning |
|---|---|
| `p` | Default 1; clamped 0–1. At 0 nothing draws. Staggered fade, draw-on and slight arrival overshoot. Build motion does not change the computed physics. |
| `t` | Default 0 seconds, finite numbers only; independent of `p`. Drives the documented simulation, cursor or phase. Static diagrams use breathing callout rings; force arrows do not imply integrated motion. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Part-name string, array of names, or `{part:0..1}`. Mixes the indicated accent toward kit coral; never changes a physical quantity. |
| `alpha` | Default 1, clamped 0–1; composed with caller opacity. |

The helpers use the existing palette, `FLAT.label`, `FLAT.callout`, easing, spline/path helpers and energy glows.
Titles are 44 px, main labels and notes 36 px. Spectrum/prism colours are explicitly symbolic kit colours.
Build overshoot is an entrance effect, not measured motion. Physics has no hidden simulation state; sampling
at the same time produces the same state regardless of prior frames. No real-time integration loop is needed.

Inputs are finite numeric values, not unit strings. Numeric options are bounded for safety; invalid/nonfinite
values use defaults. Call options must be objects; passing `null` instead is not supported. Models expose
`solve`/`sample` functions where useful, so a scene can build its own composition from the same computed values.
Rounded captions can differ in their last digit from the sum of independently rounded readings; internal values
retain full precision. Custom extremes may require rearranging labels; the 30 supplied cards are the layout baseline.

## Asset calls, capabilities and limits

Every row’s state is **implemented; offline checks passed; rendered review pending**.

| File / call | Options beyond shared states (defaults) | Can show / limits | Review frames |
|---|---|---|---|
| `forces.js` — `EXPLAIN.forces.draw(ctx,V,o)` | `mode:'body'` or `'pair'`; `mass:2` kg, `g:9.8`, `applied:12` N, `friction:4` N. Highlights `gravity`, `normal`, `friction`, `applied`, `net`. | Four-force horizontal snapshot; normal balances weight; net force and acceleration. `applied:4,friction:4` demonstrates constant velocity. Pair mode shows third-law forces on **different objects**, not a complete FBD of each. Rightward sliding is assumed; friction magnitude is supplied, not inferred from a coefficient. No incline/contact solver or moving block. | 0–1 |
| `motion-graphs.js` — `EXPLAIN.motionGraphs.draw(ctx,V,o)` | `coefficients:[0,0,1]`, `duration:4` s. Coefficients are increasing powers of time, up to degree 5. Highlights `position`, `velocity`, `acceleration`. | Exact analytical derivatives of one position polynomial, full interval and shared cursor. Automatic **independent** vertical scales, labelled units, endpoint values. Any bounded polynomial trajectory; no discontinuities or noisy measured data. | 2–3 |
| `projectile.js` — `EXPLAIN.projectile.draw(ctx,V,o)` | `speed:20` m/s, `angle:45` degrees above horizontal, `height:0` m, `g:9.8`. Highlights `horizontal`, `vertical`. | Same-scale x/y trajectory, equal-time dots, velocity components, constant gravity. Time clamps at impact. No drag, spin, bounce, terrain or negative launch angle. Velocity arrows have a separate scale. | 4–5 |
| `pendulum.js` — `EXPLAIN.pendulum.draw(ctx,V,o)` | `mass:1` kg, `length:2` m, `angle:35` degrees from downward vertical, `g:9.8`, `damping:0` s⁻¹. Highlights `potential`, `kinetic`, `heat`. | Nonlinear pendulum released at rest; optional damping and heat accumulation. Point bob on massless rigid rod, no driving or initial angular speed option. Numerical RK4, maximum 1/240 s step, time clamped 0–60 s; very small numerical conservation error, not a symbolic exact solution. | 6–7 |
| `coaster.js` — `EXPLAIN.coaster.draw(ctx,V,o)` | `mass:20` kg, `height:5` m, `length:30` m, `speed:2` m/s at start, `g:9.8`, `loss:0.2`. Optional `progress:0..1` selects position and overrides `t`. Energy highlights as above. | Valley and later hill on prescribed track; energy including friction heat. `loss` is the fraction of **initial energy** dissipated across the whole path, **not μ**. Constant tangential resisting force. One forward pass, clamped at end; no loops, rotation, arbitrary track or stall solver. Height is visually exaggerated. | 8–9 |
| `waves.js` — `EXPLAIN.waves.draw(ctx,V,o)` | `mode:'transverse'` or `'longitudinal'`; `amplitude:0.35` m, `wavelength:2` m, `frequency:0.5` Hz. Highlights `amplitude`, `wavelength`, `particle`. | Right-travelling sinusoid, particle motion, λ/A/f/v readings and dimensions. Longitudinal A automatically capped to λ/(4π); caption reports the actual value. Finite schematic section of an infinite wave; no boundaries, attenuation, nonlinear shocks or molecular dynamics. | 10–11 |
| `interference.js` — `EXPLAIN.interference.draw(ctx,V,o)` | `amplitude:1` relative unit, `phase:0` radians, `frequency:0.5` Hz, `wavelength:2` m. Highlight `sum` (also `a`, `b`). | Two equal-amplitude, equal-frequency, co-propagating waves and their exact sum on the **same vertical scale**. `phase:Math.PI` gives cancellation. No claims that cancellation destroys energy; no unequal-frequency beats. | 12–13 |
| `standing-wave.js` — `EXPLAIN.standingWave.draw(ctx,V,o)` | `length:3` m, `speed:6` m/s, `harmonic:2` (integer 1–5), `amplitude:0.4` m at antinode. Highlights `nodes`, `antinodes`. | Fixed ends, exact nodes, antinode envelope, instantaneous phase and f/λ. Ideal sum of equal counter-propagating waves. No driven buildup, damping, free ends or pipes. | 14–15 |
| `spectrum.js` — `EXPLAIN.spectrum.draw(ctx,V,o)` | `mode:'overview'` or `'visible'`; `selected:'Visible'` highlights a row. `highlight` uses exact band names, e.g. `'Radio'`. | Seven representative wavelength/frequency/use rows, plus the approximate visible window. `library` exposes the records; `at(wavelength)` calculates f. Examples are not exclusive band boundaries; no full log-axis classification or medical advice. Visible strip is linear in wavelength and colours are symbolic. | 16–17 |
| `circuits.js` — `EXPLAIN.circuits.draw(ctx,V,o)` | `topology:'series'` or `'parallel'`; `voltage:12` V, `resistance:4` Ω, `bulbResistance:8` Ω, `closed:true`. Highlights `battery`, `resistor`, `bulb`, `current`. | Battery, labelled switch, resistor, fixed-resistance bulb, numerical V=IR, total/branch currents, bulb voltage, conventional-current and electron directions. `closed:false` stops carriers and gives zero steady current. Ideal steady DC, two loads only; no transient, capacitance, battery internal resistance or temperature-dependent filament. Dot speed and brightness are illustrative. | 18–19 |
| `bar-magnet.js` — `EXPLAIN.barMagnet.draw(ctx,V,o)` | `reverse:false`; highlight `field`. | Exterior N→S curves and interior S→N arrow, reversed together. Static field, closed-loop topology indicated schematically. Not a calibrated field solution, force field, domain animation or magnetic monopoles. | 20 |
| `wire-field.js` — `EXPLAIN.wireField.draw(ctx,V,o)` | `current:5` A signed, `radius:0.05` m. Highlight `field`. | End-on right-hand rule, circular field directions, B at chosen physical r. Positive I is out of page (dot); negative in (cross); zero I hides circles. Infinite thin wire in vacuum/air; drawn circle radii are schematic and not tied to numerical r. | 21 |
| `induction.js` — `EXPLAIN.induction.draw(ctx,V,o)` | `period:4` s, `phase:0` radians, `turns:20`, `resistance:10` Ω, `flux:0.004` Wb peak model flux per turn; `northFacing:true`, `stationary:false`. Highlights `coil`, `current`. | Oscillating magnet, signed flux derivative, emf, meter current and explicit current sense viewed from magnet. Reversal and zero-current stationary state. A prescribed exponential flux profile and resistive-coil model; not a Maxwell solution or complete industrial generator; no self-inductance/load back-reaction. | 22–23 |
| `reflection.js` — `EXPLAIN.reflection.draw(ctx,V,o)` | `angle:40` degrees from normal. Highlights `incident`, `reflected`, `normal`. | Plane-mirror rays, normal, equal-angle arcs/readings. No rough reflection, phase or polarisation. | 24 |
| `refraction.js` — `EXPLAIN.refraction.draw(ctx,V,o)` | `n1:1`, `n2:1.5`, `angle:40` degrees from normal. Highlights `incident`, `transmitted`, `normal`. | Snell’s law, normal, angle arcs, partial reflected ray, critical angle and total internal reflection. Nonabsorbing homogeneous media; no Fresnel amplitudes, evanescent field or wavelength-dependent n here. Faint reflected ray is a qualitative cue, not intensity. | 25–26 |
| `prism.js` — `EXPLAIN.prism.draw(ctx,V,o)` | Shared states; highlight `'450'`, `'550'`, `'650'`. `trace(index)` traces a ray through the fixed geometry; built-in `library` supplies indices. | True two-face Snell geometry through a 40° prism, three illustrative normal-dispersion indices. Rays have their computed separation; the separate colour key is explicitly not to scale. No arbitrary geometry, measured glass catalogue, continuous spectrum or reflected rays. Kit colours are symbolic. | 27 |
| `lenses.js` — `EXPLAIN.lenses.draw(ctx,V,o)` | `focal:3` signed length units, `distance:8` positive object distance, `height:1.5`. Highlights `image`, `lens`. | Thin-lens equation, focal points, object/image arrows, parallel and central rays, virtual extensions. Positive f converges, negative diverges. Converging virtual images (`distance<focal`) and image-at-infinity state supported. No thick lens, aberrations, real glass surface tracing or off-axis perspective. | 28–29 |

## Model/data calls

```js
EXPLAIN.forces.solve(o);                // mass, g, applied, friction, weight, normal, net, a
EXPLAIN.motionGraphs.coefficients(o);   // sanitised polynomial
EXPLAIN.motionGraphs.sample(o, t);      // x, v, a (analytic, not time-clamped)
EXPLAIN.projectile.solve(o);            // g, height, vx, vy0, flight, range, peak
EXPLAIN.projectile.sample(o, t);        // plus time, x, y, vy, ax, ay (clamped at ground)
EXPLAIN.pendulum.sample(o, t);          // theta, omega, U, K, Q, total and parameters
EXPLAIN.coaster.solve(o);               // 601-point arc/time/energy table and duration
EXPLAIN.coaster.sample(o, t);           // selected u, x, h, arc, t, speed, U, K, Q, total
EXPLAIN.waves.sample(o, x, t);          // displacement, velocity, amplitude, wavelength, frequency, speed
EXPLAIN.interference.sample(o, x, t);   // a, b, sum, resultAmplitude, phase
EXPLAIN.standingWave.sample(o, x, t);   // y, length, speed, n, amplitude, frequency, wavelength
EXPLAIN.spectrum.at(wavelength);        // vacuum wavelength in m, frequency in Hz
EXPLAIN.circuits.solve(o);              // voltage,R,B,parallel,closed,equivalent,I,IR,IB,VR,VB,power
EXPLAIN.wireField.solve(o);             // current, radius, B in tesla
EXPLAIN.induction.sample(o, t);         // x,dxdt,distance,flux,dFlux,emf,I,turns,resistance,polarity
EXPLAIN.reflection.solve(o);            // incident, reflected in radians
EXPLAIN.refraction.solve(o);            // n1,n2,thetaI,thetaT,tir,critical (angles in radians)
EXPLAIN.prism.trace(index);             // entry,exit,end,inside,incidence,angle,tir,n
EXPLAIN.lenses.solve(o);                // f,distance,height,di,m,hi,kind
```

`EXPLAIN.physics` exposes shared helpers, including `plot(ctx,box,data,domain,range,color,p)`, which takes an
arbitrary array of finite `[x,y]` data and explicit strictly increasing axis domains. It draws grid/axes and clips
the data path to its box, returning the coordinate mapping. It does not infer units, repair malformed data,
smooth discontinuities, or add labels. All public asset calls use only valid bounded data with it.

Important input bounds: forces mass .1–1000 kg, g 0–30, applied ±1000 N, friction 0–1000 N;
polynomial coefficients ±10000, graph duration .1–60 s; projectile speed 0–100, angle 0–85°, height 0–100, g .1–30;
pendulum mass .1–100, length .2–20, angle ±65°, damping 0–2; coaster height .5–30, length 5–200,
initial speed .2–30, loss 0–.6; travelling-wave λ 1–4, f .1–3, A .02–.7 before longitudinal cap;
interference A 0–1.5; standing-wave length 1–10, speed .1–100, A .01–1;
circuits V 0–100, both R .1–1000; wire I ±100, r .001–10;
induction period 1–20, turns 1–1000, R .1–1000, flux 10⁻⁶–1;
reflection angle 5–75°, refraction angle 0–80°, n 1–3; prism trace n 1.01–1.7;
lenses |f| .2–20, distance .5–30, height .1–4. Near-zero f is replaced by ±.2.

## Verification and remaining review

Latest receipt at writing: `assets/physics/validation-004.json`: **PASS, 2,913 assertions, 480 draw calls,
zero estimated text-overlap/bounds warnings**. The prior `validation-001.json` also passed and is retained;
later edits added amplitude dimensions, circuit labels, and bounded lens ray extents before the second run.
The third run covers callout highlight composition, zero-velocity arrow thresholds and explicit protected-hash
assertions, and stores source hashes for the pack. The fourth run confirms the delivered source after a prism
comment clarification. All delivered code hashes match that receipt; the usage guide was then updated to name it.
The new JavaScript files and showcase also passed Node syntax checks.

Checks load the **real manifest**, kit and all pieces in Node’s VM. The mock Canvas only exposes methods actually
used and rejects unknown calls, nonfinite coordinates, negative radii, invalid colour strings, unbalanced
save/restore, leaked opacity, text when labels are hidden and drawing when p=0. Checks cover all showcase cards,
build phases, scaled views, alternate modes, open switch, zero quantities, reversed magnet/wire polarity,
stationary induction and virtual/infinite lens images. Numerical checks independently compare derivative,
energy, circuit, wave and optical identities. Selected repeated frames produce identical **command streams**;
that is not pixel determinism proof.

Protected files’ SHA-256 hashes match the values read before editing. Every validation receipt stores these
hashes. No full copy or backup tree was created, and no files were deleted. Planned peak extra disk usage was
bounded at **32 MiB** for text/code/check records. Initial free C: was **309,604,663,296 bytes**; the next preflight
was **309,451,755,520 bytes**, both far above the 53,687,091,200-byte reserve. The external Workflow guard was
not read or run because this task explicitly restricts work to this folder; a local `shutil.disk_usage` check
enforced the same floor and bounded-growth arithmetic. No task copies exceeded 1 GB; there were no task copies.
Final space observation after checks: **309,405,110,272 bytes free**. The 27 pack/registration/record files at that
point totalled **122,602 bytes** (including the existing manifest in that total); final prose adjustments remain
well within the 32 MiB bound. Changes in volume free space also include unrelated activity outside this task.

Still **UNVERIFIED**: actual browser execution, font glyph coverage/metrics, label-versus-geometry interference,
small-scale readability, visual pacing and final artistic quality. The mock’s text metrics are estimates, so
zero warnings are not proof of typography. No browser, computer/app control, network, rendering or narrated
video generation was used. There is no known throw in the checked code paths; normal real-Canvas/renderer
integration and custom parameter layouts remain for review. A missing kit or physics helper would fail load,
as with the existing module convention; the registered manifest order provides those dependencies.


<!-- PARTS_B -->
## Parts

All 17 pieces support the existing [parts API](../../PARTS.md). Circuit components have separate scopes. Battery signs and voltage are children of `battery`; resistor and bulb callouts follow their components. Motion-graph rows and energy bars keep their labels.

```js
const parts = EXPLAIN.parts.list('circuits', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.circuits.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['battery'], parts:{'battery':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-physics.js) and [frame list](../../assets/physics/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).


## How does a heat pump work? — physicsHeatPump

Flow, 16 seconds, using the shared page kit, mechanism mover, path sampling and arrivals directly. Cold outdoor air and a warm room fill y=160–600, divided by a labelled vertical house wall. The loop crosses that wall twice. The compressor sits beside the wall; its position, like the component spacing, is schematic. Both coils are about 160 pixels tall. Short attachments connect the component names to their objects. A 56-pixel refrigerant parcel is cool blue when colder than outside air and amber when hotter than the room. Its dark-backed relative temperature tag stays centred over or under the parcel, clamped inside the frame, with a short stem touching both its backing and the parcel rim. Its enclosed marks spread as liquid becomes gas outdoors and gather as it condenses indoors. The tag changes at the exact path vertex where the parcel leaves the compressor or expansion valve, on both laps.

Two 88-pixel, 10-pixel-stroke heat arrows enter the outdoor coil in sequence. One thick work arrow enters the compressor, then three heat arrows travel from the indoor coil into the room. All arrows are retained marks present at their sources from the opening. Each room arrow lights amber when its own journey starts and retains that light on arrival; the three marks are the delivered units, not a separate idle row. Their counters increment only at arrival, at 1.8, 3.0, 5.2, 7.2, 8.2 and 9.2 seconds. The single baseline sum is “example 2 from outside + 1 electricity = 3 into the room”, with all three numbers in 64-pixel type. Only the outside share becomes coral during the final hold. Wider fallback fonts use shorter outdoor and tally wording while retaining the quantities and electricity term. Showcase frames 30, 31 and 32 show p=1, p=0 and p=0.5; the existing 30 entries remain in order.

Parts: title, stage, outdoor-air, room-air, wall, outside-name, room-name, wall-name, wall-leader, refrigerant-loop, outdoor-coil, indoor-coil, compressor, expansion-valve, compressor-name, compressor-leader, evaporator-name, valve-name, condenser-name, evaporator-leader, valve-leader, condenser-leader, electricity-arrow, parcel-tag-link, parcel-tag, example-name, outside-count, outside-share, energy-plus, electricity-count, electricity-name, energy-equals, heat-count, heat-name, outside-heat-1, outside-heat-2, room-heat-1, room-heat-2, room-heat-3, note. The parcel and arrival outlines are transient ink and are not selectable parts. All advertised parts have persistent geometry. The parcel-tag is a lasting name on a dark backing. Standard p, phase, alpha, labels, highlight, only, except and parts controls use the shared components. labels:false hides title, stage and note while leaving depicted names and values.

A film scene can reuse the full heating-mode loop or isolate a zone, coil, valve, work input or energy tally. Preserve the relative tags, heating-mode coil names, example qualifier and typical range. The second lap does not count another batch of energy: the sum describes a per-unit example. The final state holds from 13.4 to 16 seconds. Facts H001–H016 and this page's bibliography delimit reuse.


## Why is the sky blue? - physicsSkyBlue

Zoom, 16 seconds, using EXPLAIN.pageKit and EXPLAIN.motion directly. Three 10-pixel pale warm white sunlight rays cross the sky from a 140-pixel whitish sun at upper left to the right edge, above the viewer. Their light color remains brighter than every sky tint. The viewer stands near x=820, facing up and right. The 240 by 220 air patch sits on the middle ray. An 82-pixel bright white pulse travels along that ray into the patch from 0.6 to 2.4 seconds, starting behind the sun. Four dim scattering dots sit on the sunlight rays: near the sun, at the air patch, high at center-right and far beyond the viewer. No blue arrows protrude from them at the opening. The air label sits outside the patch at its upper-left corner.

The shared 0.6-second direct zoom fills the drawing area with the close-up. Four straight 16-pixel parallel stripes cross its width: red, yellow, green and blue. A white front crosses the bundle from 3.0 to 4.8 seconds without focusing it. Red and blue labels sit at the left ends of their own stripes. Four neutral 20-pixel molecule dots with light outlines sit along the center of the beam, 220 pixels apart, present before any scattering. The three patch dots use the same fill and outline at 10 pixels across. Their group name sits below the row, with a short leader touching the nearest dot. Six blue arrows grow up, down, up-left, down-left, up-right and down-right around each molecule, with none along a stripe, sequentially from left to right in four 0.85-second portions of the 4.8-8.2-second beat. The arrows start hidden under the dots. One shorter red side-arrow accompanies the third spray. All four colour stripes continue straight across the view. Violet is omitted from the drawing and explained in the text.

The 64-pixel factor always says 9-10x. Its one-line wavelength qualifier sits directly underneath. Both sit in the upper right of the close-up, at least 24 pixels from its border; outside they sit beside the patch above the rays. The factor starts dim, lights amber at the first blue spray, then becomes white after the scattering beat. After the 0.6-second return zoom, four 10-pixel blue arrows with 36-pixel heads grow from the sky dots to the viewer's eye, each over 1.1 seconds. Their directions at the eye are upper left, above, upper right and right; the sunlight continues above the head. Each arrival deepens the sky tint one step; the sun stays whitish. No ocean, dust, cloud or sunset is drawn. The schematic note retains its two lines and 36-pixel type. The final outside picture holds from 13.2 to 16 seconds. Showcase frames 33, 34 and 35 are p=1, p=0 and p=0.5; the earlier 33 entries retain their command streams.

Parts: air-patch, sky, ground, sun, sunlight-1, sunlight-2, sunlight-3, viewer, patch-name, outer-factor, outer-wavelengths, factor, wavelengths, molecule-name, molecule-link, molecule-1, molecule-2, molecule-3, molecule-4, blue-spray-1, blue-spray-2, blue-spray-3, blue-spray-4, red-scatter, red-name, blue-name, note, scattering-point-1, scattering-point-2, scattering-point-3, scattering-point-4, sky-ray-1, sky-ray-2, sky-ray-3, sky-ray-4, colour-red, colour-yellow, colour-green, colour-blue, title, stage. The travelling white fronts are unowned transient light. Standard p, phase, alpha, labels, highlight, only, except and parts controls use shared components. labels:false hides title, stage and note, preserving depicted names and wavelength values.

A film scene can use the full camera trip, isolate the air patch or reuse the sequential molecular scattering fields. Keep the wavelength qualifier with the factor, the not-to-scale molecular label and the red side-arrow. Arrow counts represent directions, not measured photon counts. Timing is a reading convention. Facts B001-B015 and the page bibliography bound reuse.


## How does the Doppler effect work? - physicsDoppler

Comparison, 16 seconds, using EXPLAIN.pageKit and EXPLAIN.motion directly. Two equal 1200 by 245 rounded lanes contain identical 110-pixel plain vans and still neutral listeners at x=130 and x=1150. Parked and moving, speed exaggerated are depicted settings; the latter has a short rightward arrow and remains visible with labels off. The roof light is the schematic sound source. Every circle keeps its own emission center in still air. Both fields share one radial growth speed, brightness and line width. The van stays between the ears for the full window; source positions, speeds and circles are schematic.

The top lane runs from 0.6 to 6.4 seconds and counts four arrivals at each ear. The bottom runs from 6.7 to 12.5 seconds over the same 5.8-second interval, moves the source from x=538 to x=674 and counts three behind and six ahead. Both fields are already full in the opening. Each lane freezes outside its own window; neither ripples during the final 3.5-second hold. Shared arrivals mark exact ear crossings. Counts use the very same circle records as the painter; the 60-pixel readouts never interpolate. The pitch words and hold stage change together at 12.5 seconds. Only the completed right-hand 6 is coral; selection adds an underline. All words have dark local backings, and all circle fields are clipped to their panels. Showcase frames 36, 37 and 38 are p=1, p=0 and p=0.5; the earlier 36 frames retain their commands.

Parts: title, stage, parked-panel, parked-waves, parked-siren, parked-name, parked-left-listener, parked-left-count, parked-right-listener, parked-right-count, moving-panel, moving-waves, moving-siren, moving-name, moving-left-listener, moving-left-count, moving-right-listener, moving-right-count, moving-left-pitch, moving-right-pitch, note. Each has persistent geometry. Individual propagating fronts are not separately advertised; shared arrival glows are transient unowned ink. Standard p, phase, alpha, labels, highlight, only, except and parts controls use shared components. labels:false hides title, stage and bottom note while preserving every depicted setting, count and pitch word.

A film scene can call draw for the full comparison or isolate a retained lane, field, siren, listener or counter. The exported pure sample(elapsedSeconds, moving=false) clamps lane time to 0-5.8 seconds and returns sourceX, velocity, speed, period, circles, crossings and counts. Circle records include their emission index, emittedAt, immutable x center, current radius and both analytic ear-crossing times. Negative emission times establish the prefilled air; only arrivals strictly after zero and within the window count. Keep the speed-exaggeration setting and reader qualification with any reuse. The wave field is a section of spherical sound fronts. Facts D001-D011 and the page bibliography bound reuse.


## How do pulleys work? - physicsPulley

Comparison, 16 seconds, using EXPLAIN.pageKit and EXPLAIN.motion.comparison. The setting is whether a second wheel rides with the load. The shared two-tone beam spans x=40 to 1240 at y=150 to 170. The divider is at x=624. Each 150 by 96 block says load and rises from bottom y=614 to 504. The fixed wheels have radius 56 at (260,236) and (912,236). A straight central link joins the lower wheel at x=800 to its block. Its center rises from y=438 to 328 and its anchored contact stays stationary. The free end hangs clear of the load.

Each 9-pixel rope has vertical runs and exact semicircles. Its length is constant at 342 + 56 pi pixels on the left and 530 + 112 pi on the right. The 60-pixel handles start at y=296 and descend 110 and 220 pixels. Shared 30-pixel movers trace both ropes from 0.6 to 3.6 seconds. Force arrows start as quiet outlines except for the identical 84-pixel weight arrows. The supports grow from 3.6 to 5 seconds to 84 on the left and 42 each on the right. Pulls grow from 5 to 6.4 seconds to 84 and 42. Weight and support colors recede during the lift. The amber pulls remain strong.

Both loads rise from 6.4 to 10 seconds at constant speed except for 0.216-second endpoint ramps. A light core shortens on each supporting run as a 16-pixel coral piece grows at the same lost heights. Dashed outlines stay at y=408 to 518 on the left and y=328 to 438 on the right. From 10 to 12.8 seconds all pieces curve under the loads, each keeping 110 pixels of length. They fit the rulers at x=368 and 1020 from y=296 to 406 and y=296 to 516. The middle tick marks the join. Pull names use 42 pixels on baseline 348. Question marks on baseline 423 change to 1 step and 2 steps in 60-pixel type when the pieces land. The columns fit text to 214 pixels. The final hold runs through 16 seconds. The stage and ideal note retain their shorter options for wider fonts. Showcase frames 39, 40 and 41 use p=1, 0 and 0.5.

Parts: title, stage, ceiling, divider, starting-level, one-hanger, one-fixed-wheel, one-rope, one-load, one-load-word, one-weight, one-supports, one-hand, one-pull, one-pull-name, one-travel-scale, one-distance, one-lost-1, two-hanger, two-fixed-wheel, two-rope, two-load, two-load-word, two-weight, two-supports, two-hand, two-pull, two-pull-name, two-travel-scale, two-distance, two-lost-1, two-lost-2, two-moving-wheel, note. Each lost-length part owns the light core, growing piece and retained outline. The travelling pulses are transient and unowned. Standard p, phase, alpha, labels, highlight, only, except and parts controls use shared components. labels:false hides title, stage and note while leaving the depicted words, length marks, rulers and results. Selection thickens the coral pieces and underlines the result labels.

A film scene can reuse the whole comparison, one rope assembly, its force relation or its conserved-length transfer. The exported pure sample(p=0) uses normalized page progress and returns t, rise, loadTop, loadBottom and two copies with supports, handY, handTravel, wheelY, straight runs, exact arcLength and ropeLength, steady arrow lengths, lostLengths and pathLength. It uses precisely the same geometry as draw. Keep the ideal steady qualifications with any reuse, and preserve both lost spans and their matching free-end travel. The endpoint ramps do not assert balanced-force acceleration. Facts P001-P010 and this page's bibliography bound reuse.
