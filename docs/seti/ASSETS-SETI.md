# SETI assets

Built inside `seti-lab` from `brief.md`, after reading the full brief, `EXPLAIN.md`,
`FACTS.md`, `flat.js`, `film.js`, all six existing pieces and the piece review scene.
Reusable assets only: no narrated film, audio, video, render, browser, network or install.

## Files and loading

- `explain/pieces/seti/_helpers.js`: shared pack helpers, registered as `EXPLAIN.seti`.
- Twelve piece files in that directory (table below), registered in **both**
  `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
- `explain/_manifest.js`: the helper and pieces appended after the existing entries.
- `scenes/_assets-seti.js`: 18 independent review frames, `explain:true`, `fps:24`,
  `duration:18/24`; the frame number chooses the asset. This is not a playable teaching film.
- `assets/seti/showcase.json`: matching frame numbers and descriptions.
- `assets/seti/drake.html`: local interactive Drake example with working canvas dials,
  keyboard controls and seven labelled native sliders. All dependencies are relative files.
- `FACTS-SETI.md`: claim ledger, textbook basis and explicit simplifications.
- `scripts/check_seti.cjs`: offline, non-rendering execution and numerical checks.
- `assets/seti/baseline.json`: protected-file hashes and initial space check.
- `assets/seti/check-001.json`, `check-002.json`, and subsequent numbered receipts:
  retained checks; earlier results are not overwritten.

The kit and all six pre-existing pieces retain their original SHA-256 hashes. No kit
change was needed; no `KIT-REQUESTS.md` was created.

## Common call and states

```js
EXPLAIN.transit.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1, t: 2.4, labels: true, alpha: 1, highlight: 'planet', phase: 0.5
});
```

`V` is optional and defaults to identity. Coordinates are local pixels in a 1280×720
panel; `V.ox`, `V.oy` and positive `V.s` translate/scale the **entire** panel, including
labels. To centre this panel with the kit use `FLAT.view(640,360,1)`. Reducing the scale
also reduces text; intended full-size labels are at least 36 px. Every draw balances
its Canvas save/restore and draws no background. The scene supplies `FLAT.ground`.

- `p` defaults to 1, clamped 0–1. At 0, nothing draws. Staggered items and labels build
  with the kit's easing and small overshoot. Intro scaling is presentation motion,
  not a changing scientific quantity; compare settled diagrams at `p:1`.
- `t` defaults to 0 seconds. Orbit/crossing phases, waves, halos, callout rings and
  selected accents are pure functions of time. No random or accumulated simulation state.
- `alpha` defaults to 1, clamped 0–1. It multiplies the caller's alpha.
- `labels:false` keeps depicted content, names, values, card bodies, axes and real colour keys; titles, notes, qualifications and detail/explanation callouts hide.
  The host then takes responsibility for preserving the scientific caveats elsewhere.
- `highlight` accepts one id or an array of ids. Highlights add emphasis; they do not
  change a population, probability or physical measurement.
- Nonfinite common numeric inputs fall back to defaults. Custom arrays and short label
  strings must follow the documented schema. Custom copy is not automatically wrapped.

No DOM event handlers are installed by loading or drawing a piece. Only an explicit
`EXPLAIN.drake.bind(...)` installs interaction; the returned `dispose()` removes it.

## Calls, capabilities and limits

| File / public call | Options and highlights | State and limit |
|---|---|---|
| `hr-diagram.js` / `EXPLAIN.hrDiagram.draw(ctx,V,o)` | `mode:'diagram'` or `'classes'`; highlights `main`, `giants`, `supergiants`, `dwarfs`, `sun`, or class letter | Implemented. Reversed log temperature and log luminosity; four schematic populations and the Sun. Second view shows O–M approximate temperature bands and exaggerated colour swatches. No observed catalogue, density, evolutionary tracks or radius information. |
| `transit.js` / `EXPLAIN.transit.draw(ctx,V,o)` | `phase:0..1`, otherwise `mod(t/8,1)`; `radiusRatio:.02.. .3` (default .15); `star`, `planet`, `dip` | Implemented. Exact projected circle overlap for an opaque planet crossing a uniform stellar disc centrally. Same model drives the position, light curve and marker. The 8-second loop is a presentation window, not an orbital period; reset is off-disc. No limb darkening, grazing impact parameter, noise or inference fitting. |
| `radial-velocity.js` / `EXPLAIN.radialVelocity.draw(ctx,V,o)` | `phase:0..1`, otherwise `mod(t/8,1)`; `star`, `planet`, `barycentre`, `spectrum` | Implemented. A top view of an orbit with the observer below **in its plane**, so that observer sees an edge-on orbit. Stellar velocity arrow, dark absorption line, shift direction and normalized velocity curve agree. Star's orbital displacement is exaggerated independently of the planet's; do not infer a mass ratio. No measured speeds, wavelengths, inclinations or eccentricities. |
| `direct-imaging.js` / `EXPLAIN.directImaging.draw(ctx,V,o)` | `suppress:0..1` (default 1); `mask`, `planet` | Implemented schematic. A generic faint target and suppressible stellar glare; labelled rare. No instrument performance, diffraction pattern or exposure model. |
| `habitable-zone.js` / `EXPLAIN.habitableZone.draw(ctx,V,o)` | `stars:[{id,label,luminosity,color}]`, at most three; highlights star ids, defaults `M`,`G`,`A` | Implemented as a deliberately simpler fixed-flux model. All rows share a linear 0–6 AU axis. Given luminosity, computes the same flux band; no spectrum/climate calculation. More luminous examples have farther zones; temperature alone does not set the zone. Custom zones beyond 6 AU are clipped and labelled clipped. Star icons have symbolic sizes. |
| `planet-types.js` / `EXPLAIN.planetTypes.draw(ctx,V,o)` | `group:'small'` or `'large'`; optional up to three `planets:[{id,label,radius,kind,detail}]`; radius .1–20 Earth radii, kind `rocky`,`gas`,`ice` | Implemented. Rocky, super-Earth, mini-Neptune, gas giant, ice giant, hot Jupiter, using selected example radii. A single linear radius scale per panel and an Earth reference. Small/large panels use **different** pixel scales. Types overlap; surfaces and atmospheric bands are symbolic. No composition inference from radius or claim that ice giants have icy solid surfaces. |
| `drake.js` / `EXPLAIN.drake.draw(ctx,V,o)` | `values:{R,fp,ne,fl,fi,fc,L}`; highlight factor id | Implemented with interaction adapter and local host. Product recomputes from every input. Each displayed number, including N, has `?`, with the legend “Every ? marks uncertainty”. All defaults and control limits are illustrative. No probability distributions, uncertainty propagation, census, forecast or empirical estimate. |
| `radio-telescope.js` / `EXPLAIN.radioTelescope.draw(ctx,V,o)` | `signal:0..1`; `dish`,`feed`,`receiver` | Implemented generic parabola cross-section. Parallel incident ray paths reflect to the focus/feed, with travelling wave symbols and a receiver cable. Not Big Ear or Arecibo; omits diffraction, 3D structure, polarization, noise and electronics. |
| `water-hole.js` / `EXPLAIN.waterHole.draw(ctx,V,o)` | optional `frequency` cursor in GHz, clamped 1.30–1.85; `H`,`OH`,`band` | Implemented physical frequency scale. H and four OH marks, with the close OH pair genuinely close; no invented noise trace. The term is historical and does not imply water/life detection or a universally preferred band. |
| `wow-signal.js` / `EXPLAIN.wowSignal.draw(ctx,V,o)` | optional `cursor:0..72` elapsed seconds; string index `'0'..'5'` or `peak` | Implemented six encoded intensity-bin bars for 6EQUJ5. Date, Big Ear and 72-second record shown. Codes are not decoded text; bar heights are bin lower bounds, not exact raw measurements. Does not identify a source or infer emitted duration. |
| `messages.js` / `EXPLAIN.messages.draw(ctx,V,o)` | `mode:'arecibo'` or `'carried'`; `grid`,`record`,`plaque` | Implemented **simpler representations**. Correct 23×73 Arecibo layout, 1,679 bits and 1974; original payload intentionally not reconstructed. Golden Record and Pioneer plaques use explicitly symbolic icons, with years and carried/broadcast distinction. No facsimile, decoding, audio playback or arbitrary invented historical payload. |
| `fermi.js` / `EXPLAIN.fermi.draw(ctx,V,o)` | up to six `branches:[{id,lines:[line1,line2]}]`; `rare`,`short`,`distance`,`search`,`quiet`,`timing` | Implemented neutral hypothesis tree. Equal branches are unranked, not probability weights; proposals can overlap and are incomplete. No claim that any branch is an established explanation. |

The `planet` highlight in radial velocity is available via its marker ring; the rest
of that piece's annotations follow the same common highlight contract.

## Reuse beyond the default panels

These public helpers return/use local coordinates, not transformed screen points:

```js
EXPLAIN.hrDiagram.point(5772, 1);          // [x,y] on the default log axes
EXPLAIN.transit.sample(0.5, 0.15);         // {separation,flux,depth}
EXPLAIN.radialVelocity.state(0);          // body positions and normalized vr
EXPLAIN.habitableZone.zone(9);            // [innerAU,outerAU]
EXPLAIN.habitableZone.zone(1, {innerFlux:1.1,outerFlux:0.35});
EXPLAIN.planetTypes.drawBody(ctx, 200, 300, 60, 'ice', t, true);
EXPLAIN.waterHole.x(1.42);                // GHz -> local x
EXPLAIN.radioTelescope.surface(320);      // local dish surface y
EXPLAIN.radioTelescope.focus;            // [400,340]
EXPLAIN.messages.grid(ctx, 20, 20, 23, 73, 6, p); // positions only
EXPLAIN.seti.chart(ctx, [[0,2],[1,4],[2,1]], [100,200,600,250], [0,2,0,5], FLAT.C.tealLt, p);
```

The generic chart draws axes and straight data segments with explicit domains;
the caller supplies labels, units, caveats and data provenance. `grid` clamps rows
and columns to 1–100 and cell size to 1–20 px. Planet/branch/star arrays are caller
data, so the caller must supply truthful scientific descriptions and fit the labels.
The default model tables are public for inspection; do not mutate them during a render.

## Drake interaction and meaning

```js
const binding = EXPLAIN.drake.bind(canvas, {
  V: {ox:0,oy:0,s:1}, values: {L:100000},
  onChange(values, N) { /* save host state if wanted */ },
  redraw(values, selectedId) { /* ground + drake.draw with these values */ }
});
binding.getValues();        // a copy, not the live object
binding.setValues({});      // reset all factors to their defaults
binding.dispose();          // removes handlers, restores touch/tab/ARIA state
```

Pointer input accounts for CSS canvas scaling and V. Drag a dial's arc to change it.
Left/Right selects a factor, Up/Down changes its normalized setting by .01, Home/End
chooses its endpoint. The standalone page has native labelled range inputs as an
accessible alternate control and updates the textual result. No animation timer or
narration is attached. Draw remains pure; only this explicit adapter owns UI state.

| Id | Meaning and units | UI range | Default (uncertain example) |
|---|---|---|---|
| `R` | Galactic star formation rate, stars/year | .1–10 logarithmic | 1 |
| `fp` | Fraction of stars with planetary systems | 0–1 linear | .5 |
| `ne` | Habitable worlds per planetary system, conditional on having planets | 0–5 linear | 1 |
| `fl` | Fraction of those worlds where life arises | 0–1 linear | .1 |
| `fi` | Fraction with life that develops intelligence | 0–1 linear | .1 |
| `fc` | Fraction with intelligence developing detectable technology | 0–1 linear | .1 |
| `L` | Years of detectability | 1–1,000,000 logarithmic | 1,000 |

`product(values)` uses normalized/clamped values and is independent of drawing.
`fromUnit(id,u)` and `toUnit(id,value)` convert dial values. All slider limits are
chosen teaching controls, **not** measured confidence intervals. N defaults to .5;
changing only L to 100,000 gives 50. A noninteger expectation is allowed. Product
display uses four significant digits; the internal multiplication is not rounded.

## Review handoff and validation

Review `index.html?scene=_assets-seti`, frames 0–17, using `showcase.json` to identify
each still. The brief assigns rendering/visual review to Claude; no rendering was
attempted here. The interactive host is `assets/seti/drake.html`.

Run the offline contract harness without installing anything:

```text
node scripts/check_seti.cjs --out assets/seti/check-NNN.json
```

Choose an unused receipt number: reports are created exclusively. It executes the
real manifest, kit, pieces and renderer against an explicit Canvas API recorder.
It checks staged builds, labels off, arbitrary time, view transforms, finite drawing
numbers, balanced state, repeatable command sequences, independent transit overlap
integration, Doppler direction, flux scaling, reflected ray geometry, historical
encoding invariants, product updates, pointer/keyboard callbacks and original hashes.
It also estimates text bounds/overlaps without measuring real fonts or drawing pixels.

Receipt 001: 13 groups passed; estimated long footnotes and one Drake text overlap
were reported. Those findings remain in that receipt. Receipt 002: 13 groups passed,
no estimated text violations, before the final absorption-line/baseline refinements.
Receipt 003 is the final check: **14 groups passed, zero failures and no estimated
text violations**, including execution of the standalone host with a mock DOM,
slider update and reset. `assets/seti/STATUS.json` identifies the delivered files.
**No pixel determinism, font-layout, real browser interaction or artistic acceptance
is claimed.** Canvas code passed the recorder, not an actual browser context.

The kit exposes everything used by this pack. Remaining render risks are actual
font metrics/fallbacks (including subscripts and mathematical symbols), leader-line
placement, presentation density and browser-only event/Canvas behavior. No known
missing API or render-time exception remains in the checked cases. Custom strings,
custom data outside the stated schemas, and non-Canvas contexts are not guaranteed.

Storage: initial free C: 310,058,659,840 bytes; bounded additional output/staging
budget 20,971,520 bytes; reserve 53,687,091,200 bytes. Workflow's guard is outside
the allowed folder, so the same reserve arithmetic was performed locally with
`shutil.disk_usage` before any writes and recorded in `baseline.json`. No copy,
deletion, external workspace write, cache generation or bulk transfer was needed.


<!-- PARTS_B -->
## Parts

All 12 pieces support the existing [parts API](../../PARTS.md). Drake factors retain their IDs (`R`, `fp`, `ne`, `fl`, `fi`, `fc`, `L`). HR populations, planet categories, Fermi branches, signal bins and spectral lines own their captions or rows.

```js
const parts = EXPLAIN.parts.list('drake', {ox:0, oy:0, s:1}, {p:1, t:1.75});
EXPLAIN.drake.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0, only:['ne'], parts:{'ne':{p:1, dx:160, highlight:1}}
});
```

Use the IDs returned for the active mode/data. Labels are child parts; decorative strokes stay with their teaching object. No control options means the original command stream. The [review scene](../../scenes/_parts-seti.js) and [frame list](../../assets/seti/parts.json) provide nine stills: outlined, exploded and pulled out for three pieces.

Node checks passed; browser pixels, fonts and visual layout remain pending Claude's review. See the [group B receipt](../../review/parts-final-b.json) and [scoped survey](../../review/parts-survey-b.json).
