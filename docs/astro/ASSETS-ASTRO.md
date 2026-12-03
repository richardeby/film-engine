# Astro assets

Eight reusable drawing pieces, sixteen independent showcase stills, no narrated film or media export.
The pack follows `EXPLAIN.md`, uses `FLAT` palette/easing/callouts, and is appended to
`explain/_manifest.js`. The existing kit, renderer and six pieces are unchanged.

## Fix round 1 — 26 November 2026

Before editing, inspected `review/astro-sheet.png`, all sixteen `-475` phone-width renders,
and the full-size solar-system and face-on Milky Way frames. Claude's review of that original
candidate reported all sixteen frames rendering without errors and confirmed the listed
astronomy. Those renders remain the evidence for the original candidate, not these revisions.

- **Phone readability:** enlarged titles to 48 px and normal labels to 40–44 px. Supporting text
  is 36–40 px; only the two small north-pole `N` labels use 32 px. Added direct planet labels
  beside enlarged planet glyphs, with one selected value, and a large two-column table.
- **Planet character:** Jupiter bands and Great Red Spot, tilted layered Saturn rings, blue Earth
  with green land and white clouds, rust-red Mars, pale-cyan Uranus and deep-blue Neptune.
  Planet shading points toward the Sun; enlarged keys repeat the corresponding map lighting.
  Surface and cloud shapes are symbolic, and the ring tilt is a display choice.
- **Spacing:** removed long leaders across the solar orbits, galaxy and gravity sheet. Moved Moon
  headings clear of the orbit; routed remaining callouts through open space; reserved a separate
  eclipse caption column; moved solstice captions below the globes and Kepler leaders outside
  the ellipse. Larger captions have explicit frame margins.
- **Depth:** added softly graded stellar disks, brighter Sun and star glows, diffuse nebula layers,
  faint background stars, a luminous Galactic disk and bar, and restrained dust lanes. These use
  the existing kit's palette, gradients and glow helpers.

The showcase still has sixteen frames. Frames 0–1 now demonstrate direct AU labels and the
large mean-diameter table; their descriptions are updated in `assets/astro/showcase.json`.
Physical values, phase geometry, fixed tilt, eclipse cones, stellar pathways, Galactic scale,
light times and Kepler sectors are unchanged. A comparison against the preserved reviewed
source is included in the checks. The revised candidate has **not yet been raster-rendered**.

The fourteen reviewed source/doc/check files were preserved with hash readback before editing
in `assets/astro/revisions/round1-reviewed-source/` (85,893 bytes plus its preservation receipt).
The supplied renders and all earlier check receipts were retained in place.

## Common call and states

```js
const V = FLAT.view(640, 360, 1); // identity view for a 1280 x 720 frame
EXPLAIN.solarSystem.draw(ctx, V, {
  p: 1, t: 3, labels: true, highlight: 'Earth', scale: 'schematic',
  labelMode: 'direct', value: 'au'
});
```

Every piece is an IIFE registering both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
Every `draw(ctx, V, options)` accepts:

| Option | Meaning |
|---|---|
| `V = {ox, oy, s}` | Maps local pixels to screen pixels; omitted/null is identity. Local drawing area is 1280 x 720. Scale the complete composition to reuse it in a panel. |
| `p = 1` | Build from 0 to 1. At 0 the piece draws nothing. Components stagger; glyphs ease in with slight overshoot. Physical motions use their mathematical models, without motion easing. |
| `t = 0` | Display seconds. Drives orbital/phase progress where explicit state is absent, plus restrained secondary motion. Pure function of supplied state. |
| `labels = true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A string key, array of keys or object with truthy keyed values. Coral emphasis, independent of the build. Keys are case-sensitive. |

Showcase text is 32–48 local px: titles 48, normal labels 40–44, supporting text 36–40,
and the two north-pole `N` labels 32. At smaller view scales the text scales too.
The pieces draw no ground: the scene supplies `FLAT.ground`. They save/restore Canvas state.
Finite numeric defaults are defensive; positive periods have a 0.1-second minimum. This is a
documented drawing API, not a validator for arbitrary hostile option objects.

Shared code lives only in `explain/pieces/astro/_helpers.js` (`EXPLAIN.astro`). The helpers include
phase-disk projection, Kepler's equation and finite-source shadow-cone geometry. No new kit API
was needed; there is no `KIT-REQUESTS.md`.

## Pieces

| File and call | Options / states | What it can and cannot show |
|---|---|---|
| `solar-system.js` — `EXPLAIN.solarSystem.draw` | `scale:'schematic'` or `'true'`; `yearsPerSecond:.05`; `labelMode:'direct'` or `'table'`; `tableMode:'large'` or `'full'`; `value:'au'` or `'diameter'`; `highlight` any capitalized planet name. Defaults: direct labels for schematic, large table for true scale, AU value. `geometry(options)` returns positions, orbit radii and body radii. `data`, `AU_KM`, `SUN_R` exposed. | Direct mode replaces the table with eight enlarged planet keys, each labeled with name plus one real value. Large table has two columns: name and selected value; full table retains name, AU and diameter. True mode uses one length conversion for Sun, planets and orbital radii, without a minimum disk radius. Crosshairs, highlight rings and separately labeled enlarged keys are annotations, not physical bodies. Planets really are subpixel in the true-scale map, and inner orbits crowd together. Schematic mode expands bodies and orbit spacing. Orbits are circular and coplanar; starting longitudes are illustrative, never current positions. Planet patterns and tilted Saturn rings are identification cues, not mapped surfaces or measured orientation. No moons, dwarf planets, inclination or eccentricity. |
| `moon-phases.js` — `EXPLAIN.moonPhases.draw` | `phase` 0..1 cycles, or `t/period` with `period:12`; 0 new, .25 first quarter, .5 full, .75 last quarter. Highlights: an exact name in `names`, or `'Moon'`. `phaseAt`, `illuminated` exposed. | Overhead Sun/Moon geometry, continuous matching Earth-view disk and all eight named reference phases. The eight overhead disks are position samples; the larger marked disk is the selected position. The Sun is on the right, motion is counterclockwise from orbital north. Earth view uses a northern-sky north-up convention; waxing is right-lit. No libration, texture map, orbital tilt or eclipse shadow. Sizes and speed are schematic. |
| `seasons.js` — `EXPLAIN.seasons.draw` | `mode:'orbit'` or `'sunlight'`; `phase` (0 June, .25 September, .5 December, .75 March), otherwise `t/period`, `period:20`. Highlights: `'June'`, `'September'`, `'December'`, `'March'` in orbit; June/December in sunlight. `north`, `tilt`, `phaseAt`, `noonAltitude` exposed. | A fixed axis at four seasonal positions plus a movable Earth marker; opposite hemispheric seasons at equal orbital distance. Earth glyphs in orbit are symbols, not physically lit spheres in that projected view. Sunlight mode compares solstice noon at 45° N with true 23.4° tilt and surface normals; the coral arcs are zenith angles, while the labels give complementary Sun heights. No day-length calculator, precession, weather or changing tilt. |
| `eclipses.js` — `EXPLAIN.eclipses.draw` | `kind:'solar'` or `'lunar'`; `lunarOffset:0` (vertical local px, clamped ±140). Highlights: `'Sun'`, `'Earth'`, `'Moon'`, `'umbra'`, `'penumbra'`. `geometry(options)` exposed, including `at(x)` shadow widths. | Central cross-section of finite-source umbra and penumbra; aligned total examples, plus a movable Moon through Earth's shadow. Light packets animate only the incoming unobstructed segment. All sizes/distances are deliberately altered; this does not predict eclipse timing, surface tracks, contact times or sky appearance. No annular example, 3D orbital nodes, limb topography, atmospheric reddening or diffraction. Solar rays end at the umbral apex; no antumbra is drawn beyond it. |
| `star-life.js` — `EXPLAIN.starLife.draw` | `track:'sunlike'` or `'massive'`; `stage` 0..1 focuses a displayed main-path node (default cycles with `t/18`); `remnant:'both'`, `'neutronStar'`, `'blackHole'` for the massive path. Highlights: `nebula`, `main`, `giant`, `shell`, `dwarf`, `supergiant`, `supernova`, `neutronStar`, `blackHole`. `tracks` exposed. | Sun-like and massive-star pathways, gas shedding, and explicit alternative massive remnants. `p` builds the diagram; `stage` changes attention, not physical elapsed time. Full timelines, stellar masses, binary evolution, protostar contraction and intermediate burning stages are omitted. A black-hole circle is a symbolic horizon boundary; no mandatory accretion disk or luminous surface. No claim that all massive stars make a bright supernova. |
| `milky-way.js` — `EXPLAIN.milkyWay.draw` | `view:'face'` or `'edge'`; highlights `'Sun'`, `'bar'` (face), `'disk'`. Constants `radiusLY:50000`, `sunRadiusLY:26000`. | Barred spiral, local spur, Sun radius and approximate stellar-disk diameter. Face-view radial ratio is .52. Edge view exaggerates thickness and places the Sun in a selected radial section. Stellar halo dots are symbolic; the halo extends beyond the stellar disk and has no numerical boundary here. Arms, star counts, colours and bar dimensions are illustrative; no surveyed map, galaxy rotation law or dark-matter mass profile. |
| `distance-ladder.js` — `EXPLAIN.distanceLadder.draw` | `mode:'ladder'` or `'journey'`; `step:0..4` indexes `data`; `progress:0..1` or `t/period`, `period:8`. Highlights: exact `data[i].name`. `axisX`, `YEAR`, `data` exposed. | Five real distance estimates, a logarithmic light-travel-time axis and a reusable single-rung light journey. Steps are Moon, Sun, Proxima, Milky Way width, Andromeda. Milky Way width is explicitly not distance from Earth. Axis starts at 1 second, not zero. Journey endpoints are symbolic; displayed pulse timing is compressed and indicated. No relativistic spacecraft journey or cosmological distance ladder calibration. |
| `orbits-gravity.js` — `EXPLAIN.orbitsGravity.draw` | `mode:'kepler'` or `'well'`; `eccentricity:.65` clamped 0.. .85; `period:12`; `phase` orbital time fraction (otherwise `t/period`); `interval:1/12` of a period, clamped .02.. .2. `depth:1` in well mode, clamped .4..1.3. Highlights `'near'`, `'far'`, `'Sun'`, `'mass'`, `'grid'`. `geometry` exposes `at(meanAnomaly)`, `sector`, focus and exact sector area. | Correct focus, variable orbital speed and equal areas from equal mean-anomaly intervals. Circle limit is separately worded as constant speed. Orbit scales to fit without altering eccentricity. The gravity sheet is explicitly a gravitational-potential analogy, not spacetime geometry or a literal downward force; only an emphasis ring moves on it. No rolling marble, many-body perturbations, GR solver or orbit computed on the sheet. |

## Review handoff

`scenes/_assets-astro.js` uses `explain:true`, `fps:24`, `duration:16/24`. It is a review
page: frame 0..15 is one independent fully built diagram, not a 2/3-second teaching film.
`assets/astro/showcase.json` and `SCENE.info()` carry the same frame/label records.

| Frames | Asset | Comparison |
|---|---|---|
| 0–1 | Solar system | Schematic with direct AU labels / true common scale with large diameter table |
| 2–3 | Moon phases | First quarter / waning crescent |
| 4–5 | Seasons | Orbit / solstice sunlight angles |
| 6–7 | Eclipses | Solar / lunar |
| 8–9 | Star life | Sun-like / massive with both alternative remnants |
| 10–11 | Milky Way | Face / edge |
| 12–13 | Distance ladder | Log axis / Proxima light journey |
| 14–15 | Orbits and gravity | Kepler sectors / sheet analogy |

## Verification and limits

Run `node scripts/check_astro.cjs` from this folder. It uses only Node built-ins. It loads the
real manifest and all existing pieces, executes every showcase frame through a strict Canvas
command recorder, samples build/time/mode combinations, checks label hiding and deterministic
command sequences, and independently checks phase areas, ray tangency, orbital areas/speeds,
scale ratios and light-time conversions. It checks text sizes, estimated bounds/overlaps,
routed-leader clearance from text, and all eight solar label-mode combinations. These estimates
do not replace pixel review or prove clearance from every drawn shape. It also verifies the original eight protected files by
SHA-256. Each run retains a new receipt in `assets/astro/checks/`, including earlier warnings
and failures; a later pass does not erase earlier evidence.

**All eight: revised; current candidate awaiting a new render review.** Claude's successful
render review applies to the preceding candidate. Canvas command traces do not prove actual
pixels, font layout, perceived motion or artistic quality. No browser, computer-use tool,
network, install, new image render, narrated video or upload was used here. The supplied review
PNGs were opened with the image-viewing tool. No known render-time throw was found in the
exercised revised paths. The next render review should inspect all sixteen full-size and phone
stills, especially planet identification, dense true-scale locator marks and caption clearance.

Latest code-check result: **554 checks passed, 0 failed**, including **480 sampled piece
executions** and all sixteen showcase frames, with no approximate text-bound/overlap warnings
or routed-leader/text intersections. Showcase minimum font size is 32 px; fifteen frames have
a 36 px minimum. Receipt:
[check-2026-11-26T15-39-24-098Z.json](assets/astro/checks/check-2026-11-26T15-39-24-098Z.json).
Earlier receipts remain separate: the initial candidate passed 480 checks across 420 executions;
the first round-1 check retained
17 approximate layout warnings before the title margin and solar footer were corrected.

Round-1 storage preflight: 310,372,687,872 bytes free on C:, planned peak additional usage bounded at
8,388,608 bytes, leaving 310,364,299,264 bytes, above the 53,687,091,200-byte reserve. The
external Workflow helper is outside the allowed folder and was not accessed; the same reserve
calculation was checked locally with Python's disk-usage query. No full-workspace copy, backup
tree, bulk transfer, deletion or modification outside this folder was performed.
End-of-round observation: 310,065,840,128 bytes free on C:, still above the reserve. The
current astro source, docs, checker, showcase, receipts and preserved source together occupy
about 225 KB; unrelated volume activity is not attributed to this task.


<!-- PARTS_B -->
## Parts

All 8 pieces support the existing [parts API](../../PARTS.md). Planet roots carry their orbits, body, enlarged key and captions. Body and key can also be selected separately (for example, `Earth/body`). Star-life stages and named phases own their rows.

```js
const parts = EXPLAIN.parts.list('solarSystem', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.solarSystem.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['Earth'], parts:{'Earth':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-astro.js) and [frame list](../../assets/astro/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).
