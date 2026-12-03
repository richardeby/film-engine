# Black-hole assets

Eight reusable pieces, 14 showcase stills and nine parts stills. No narrated film,
audio, downloaded pictures, browser work, installs or network calls. Built in this
folder on 26 November 2026. **Offline checks pass; rendered appearance and Claude's
visual review remain pending.** Read [FACTS-BLACKHOLES.md](FACTS-BLACKHOLES.md) before
reusing a diagram as an explanation.

## Loading and common contract

The nine new entries are appended to `explain/_manifest.js`, after the previous
493 entries. `_helpers.js` supplies `EXPLAIN.blackholesKit`; the eight public
pieces register in both `EXPLAIN` and `EXPLAIN.pieces`. They depend only on
`FLAT`, `film.js` and `EXPLAIN.parts`, not another topic pack. Existing kit,
pieces, scenes, library index and audit tools are retained unchanged.

```js
EXPLAIN.blackholesSpin.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2, labels:true, spin:0.8,
  highlight:'ergosphere'
});
```

All calls are `.draw(ctx,V,o={})`. Local design coordinates are 1280×720;
omitting `V` uses identity. `ox`, `oy` translate; `s` scales uniformly. Finite
scale clamps to `[.01,100]`; invalid scale defaults to 1. The host draws the
ground. The showcase uses the existing navy ground and palette, original flat
shapes, 44 px headings and 36 px labels. A smaller view also shrinks labels;
use the native scale when teaching at 1280×720.

| Option | Meaning |
|---|---|
| `p` | Presentation build `[0,1]`, default 1. Each leaf fades through the kit ease; edges also draw on. Never physical time or mass growth. |
| `t` | Deterministic display seconds, default 0; no history or simulation state. |
| `alpha` | Whole-piece opacity `[0,1]`, default 1. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `title` | False hides the heading and subtitle only. |
| `highlight` | Local part stem (e.g. `'ergosphere'`), numeric strength `[0,1]`, or map of local stems to strengths. Group selection carries to descendants; emphasis uses coral. |
| `parts`, `only`, `except` | Native `PARTS.md` controls. Use exact full IDs for unambiguous individual control. |

Invalid numeric options fall back or clamp to the bounds below. Unknown mode
strings select the documented default. Unsupported semantic values are not new
science inputs: these are bounded teaching models, not arbitrary simulations.

Parts use real semantic scopes, no clipped full-plate fallback. A group owns its
shapes, text and leaders. `p` and highlight resolve inside the scope. Groups have
no global build gate, so a child can build while the rest is at zero. `alpha:0`
and parent hiding still hide their descendants as specified by the shared kit.

```js
const P = EXPLAIN.parts;
const V = {ox:0,oy:0,s:1};
const parts = P.list('blackholesSpin',V,{p:1,spin:.8});
EXPLAIN.blackholesSpin.draw(ctx,V,{
  p:0,spin:.8,only:['kerr/ergosphere'],
  parts:{'kerr/ergosphere':{p:1,dx:160,dy:-20,scale:1.2,highlight:1}}
});
// Native motion adapters can use this descriptor; motion.js is optional here.
const clockPart = {
  id:'near-clock',base:{p:1,t:2,radiusRs:4/3,labels:true},
  draw:(c,o)=>EXPLAIN.blackholesTime.draw(c,V,o)
};
// EXPLAIN.motion.pullOutPart(ctx, progress, {
//   ...clockPart,to:{x:940,y:330,scale:1.4},shadow:false
// });
```

`heading/title`, `heading/subtitle` and `model-note` are normal parts in every
piece. Other model notes have their baseline appended, e.g. `model-note-641`.
The full captured inventories and boxes for every showcase state are in the
latest `review/blackholes-check-*.json` receipt. Boxes are geometric envelopes,
including labels, not segmentation masks. Bare mode removes annotations but keeps content text. For shape-only
pull-outs, select the exact geometry scope. Some optional part records depend on `spin`, `jets` or `mode`.

## 1. Formation — `formation.js`

```js
EXPLAIN.blackholesFormation.draw(ctx,V,{mode:'collapse',phase:.7,t:2});
EXPLAIN.blackholesFormation.draw(ctx,V,{mode:'scales'});
EXPLAIN.blackholesFormation.radiusKm(10); // 29.53339382
```

- `mode:'collapse'` is the default. `phase` `[0,1]` overrides clamped `t/8`.
  It contracts the illustrated core; `t` also moves infall arrows. Two comparison
  panels show a star and the possible black-hole outcome together, not two
  objects coexisting in one physical scene. No promised explosion or universal
  progenitor mass threshold.
- `mode:'scales'` compares chosen 10-Sun and one-million-Sun examples on a
  logarithmic **mass** ruler. The corresponding Schwarzschild radii are 30 km
  and 3 million km, rounded. The galaxy's centre symbol is enlarged. Seed
  origins are explicitly uncertain; growth by gas accretion and black-hole
  mergers is stated. The galaxy is not a surveyed Milky Way or M87 model.
- `radiusKm(massSolar)` uses `2.953339382 * massSolar`; mass clamps to
  `[.01,1e11]`, default 10. It is an areal coordinate radius, not a shadow radius.

Parts in collapse: `star/{envelope,core,infall,caption,fuel}`,
`collapse-arrow`, `remnant/{horizon,caption,boundary}`. In scales:
`mass-axis/{ruler,tick-1,tick-3,tick-6,tick-9,unit}`,
`stellar-example/{marker,mass,radius}`, `galaxy/{stars,centre,caption,mass,radius}`,
`growth/seed`. Frames **0–1**. Cannot show stellar hydrodynamics, a measured seed
formation history or true physical relative icon sizes.

## 2. Spin — `spin.js`

```js
EXPLAIN.blackholesSpin.draw(ctx,V,{spin:.8,t:2});
EXPLAIN.blackholesSpin.radii(.8,Math.PI/2);
// {horizon:1.6, staticLimit:2}, units GM/c²
```

`spin` is dimensionless `a*`, clamped `[0,.98]`, default .8. Both diagrams have
the same mass and coordinate scale. The blue ergosphere is the region between
the Kerr horizon and outer stationary-limit boundary. They meet at the poles.
At zero spin the region has zero area. The external rotating annotation is
only a spin cue; it is not a trajectory or a measured rotation period.

Parts: `nonspinning/{horizon,caption,name}`,
`kerr/{ergosphere,horizon,spin-axis,drag,spin-cue,caption,value}`,
`boundary-key/{horizon,ergo,blue}`. Frame **2**, parts frames **0–2**.
The `spin-cue` label is absent at zero spin. `radii(spin,theta)` measures theta
from the spin axis. This is an `r–θ` coordinate section, not proper spatial
geometry, an embedding, a camera view, a singularity drawing or a spin measurement.

## 3. Accretion and jets — `accretion.js`

```js
EXPLAIN.blackholesAccretion.draw(ctx,V,{jets:true,t:3});
```

`jets` defaults true; false removes the jet geometry and labels and changes the
qualification to a disk without strong jets. `t` moves disk markers with faster
angular motion inward, and sends markers outward in both jets. Every jet starts
outside the horizon symbol. The diagram names the quasar engine and explicitly
says only some accreting black holes launch strong jets.

Parts: `disk/{gas,orbiting-gas,caption,heat,leader}`,
`hole/{horizon,caption,leader}`, `jets/{upper,lower,plasma,caption,origin,outside,leader}`,
`quasar`. Frame **3**, parts frames **3–5**. It does not calculate GRMHD,
launching efficiency, speed, beaming, disk temperature, ISCO, lensing or spectra.
The shallow disk ellipse is an illustrative oblique projection, not a measured
inclination. Jet directions/lengths are symbolic, not estimates for M87.

## 4. Lensing — `lensing.js`

```js
EXPLAIN.blackholesLensing.draw(ctx,V,{mode:'paths',t:2});
EXPLAIN.blackholesLensing.draw(ctx,V,{mode:'ring'});
```

`paths` (default) draws two of the many light paths from a distant aligned source
past a black hole to the observer. The broken path is the **thin-lens
approximation**, concentrating weak deflection in one plane. `t` moves luminous
markers from source to observer in arbitrary display time. `ring` shows the
background source's image on the observer's sky, with a cross for lens direction.
No black physical disk is drawn inside this Einstein ring.

Parts: `source/{light,caption}`, `lens/{horizon,caption}`, `rays/{upper,lower}`,
`observer/{detector,caption}`; ring view `image/{ring,caption,lens-position}`,
`alignment/{source,symmetry,cross,offset}`. Frames **4–5**. No lens mass, distance,
angular size or off-axis solution is computed. It cannot show strong-field
photon loops, EHT's emission ring, or numerical geodesics. Alignment is ideal.

## 5. EHT — `eht.js`

```js
EXPLAIN.blackholesEHT.draw(ctx,V,{target:'m87',t:2});
EXPLAIN.blackholesEHT.draw(ctx,V,{target:'sgrA',t:2});
```

Default is M87*. `target:'sgrA'` selects Sgr A*. 2019 and 2022 are the **first
image publication years**, not observation dates; both label April 2017
observations. These are our own arc-and-disk schematics. No published image or
pixel array was copied. Both use the same intentionally generic morphology;
neither implies the sources have equal real or angular size. `t` pulses only a
leader dot, never purported observation data.

Parts: `observation/{bright-ring,shadow,caption,not-data}`,
`identification/{galaxy,observed}`, `explanation/{ring-label,bending,shadow-label,boundary,pointer}`.
Frames **6–7**. The dark region illustrates a shadow, not a visible solid event
horizon. No measured position angle, angular diameter, flux, spin, evolving
structure or instrument-resolution claim.

## 6. Binary merger — `merger.js`

```js
EXPLAIN.blackholesMerger.draw(ctx,V,{phase:.45,t:4.5});
EXPLAIN.blackholesMerger.draw(ctx,V,{phase:.72,t:7.2}); // merger
EXPLAIN.blackholesMerger.draw(ctx,V,{phase:.86,t:8.6}); // ringdown
EXPLAIN.blackholesMerger.wave(.5); // synthetic, dimensionless
```

`phase` `[0,1]` defaults to clamped `t/10`: inspiral below .65, merger .65–.78,
ringdown above .78. It advances the binary, blend to one remnant and waveform
cursor together. `t` also moves outward wave symbols. The waveform is synthetic
strain versus display time, labeled as a model; its late oscillations damp.
The original GW150914 estimates are rounded to initial masses 36 and 29 Suns,
about three Suns' mass-energy in waves, and the 14 September 2015 detection date.

Parts: `binary/{primary,secondary,remnant}`, `waves`,
`event/{masses,energy,units,phase}`, `chirp/{axis,signal,cursor,inspiral,merger,ringdown}`.
Frames **8–9**. All three stage names remain on the chart. The orbit radii,
glyph radii, interpolation, wavefront rings and remnant wobble are illustrative,
not numerical relativity, detector strain, a barycentre calculation or sound.
No unlabelled numerical time/frequency axis or exact merger time is claimed.

## 7. Hawking prediction — `hawking.js`

```js
EXPLAIN.blackholesHawking.draw(ctx,V,{massSolar:10,t:2});
EXPLAIN.blackholesHawking.temperatureK(1e6); // 6.17e-14 K
```

`massSolar` defaults to 10 and clamps `[1,1e9]`. Both plot axes are logarithmic;
temperature ticks are in kelvin, masses in Suns. `T = 6.17e-8 / massSolar` K
gives the cursor and labels. `t` changes only the cursor's annotation pulse.
Theoretical status and lack of black-hole detection are always explicit with
labels on. No virtual-particle pair cartoon or claim of radiation from inside.

Parts: `temperature-plot/{axes,law,cursor,temperature-unit,temp-0..3,mass-1,mass-1000,mass-1000000,mass-1000000000,unit}`,
`prediction/{value,temperature}`, `formula/{inverse,comparison}`.
Frames **10–11**. Schwarzschild temperature only; not spin/charge corrections,
observed flux, evaporation history, radiation spectrum or laboratory analogue data.

## 8. Time dilation and redshift — `time-dilation.js`

```js
EXPLAIN.blackholesTime.draw(ctx,V,{radiusRs:4/3,t:3});
EXPLAIN.blackholesTime.model(4/3);
// {radiusRs:4/3,rate:.5,redshift:1,wavelengthRatio:2}
```

`radiusRs` defaults to `4/3`, clamps `[1.05,10]`. `rate = sqrt(1-1/radiusRs)`
is for a **supported, static** clock compared with a static ideal clock at
infinity. `wavelengthRatio = 1/rate`, `redshift = wavelengthRatio-1`.
The reference hand turns once in four display seconds; the near hand advances
at `rate` times that rate. Light samples move with the same display phase speed
but the received wavelength is larger by `1/rate`, so its frequency is lower.
Those samples compare local measurements, not coordinate speeds along a path.

Parts: `hole/{horizon,caption}`, `near-clock/{face,hand,caption,rate}`,
`far-clock/{face,hand,caption,rate}`, `light/{emitted,received,caption,direction}`,
`formula/{radius,relation}`. Frames **12–13**, parts frames **6–8**.
Positions, clock sizes and wavelength scales are schematic. It does not show
free fall, Doppler shifts, finite-radius receiver corrections, spin, an observer
held at the horizon, or a person's own time stopping. Support is essential.

## Review and validation

| File | Purpose |
|---|---|
| `scenes/_assets-blackholes.js` + `assets/blackholes/showcase.json` | 14 stills; `explain:true`, 24 fps, duration `14/24`. Each still has fixed internal model time. |
| `scenes/_parts-blackholes.js` + `assets/blackholes/parts.json` | Three fixtures × outlined, exploded, pulled-out; duration `9/24`. Debug overlay uses kit ID font. Reduced overview labels are navigation aids, not teaching plates. |
| `scripts/check_blackholes.cjs <tag>` | New pack runtime, finite geometry, hierarchy/ownership, text bounds, selection, build, visibility, highlights, actual paint displacement, nested child translation and equation checks. Runs all 23 review frames forward/reverse. |
| `scripts/blackholes_legacy_check.cjs <tag>` | Existing 769 showcase frames with new pack loaded in three orders; comparison to the pre-edit trace; hash preservation of every original file except the append-only manifest and live tool log. |

The first check receipt preserves two conservative text-overlap failures. The
later passes correct them; the failure is not erased. All receipts use unique
tags. The existing standalone `merge_trace.cjs` has no baseline for a new pack
and therefore aborts at `blackholes:0`; its captured output is retained and the
additive companion supplies the full legacy comparison. See `REPORT.md` for
the exact final receipts. No existing baseline was changed or new result blessed
as a prior baseline. The original 16 expected legacy differences remain 16.

Node cannot prove real Bahnschrift metrics, glyph fallback, final silhouettes,
label/shape collisions, visual quality or watched playback. Claude should review
all 23 stills, especially the Kerr sliver, EHT ring, waveform and near-clock
spacing. There are no known render-time exceptions from the tested Canvas2D API.
Native motion adapters needing scratch canvases were not rendered or claimed as
visually tested. No kit modifications were needed.
