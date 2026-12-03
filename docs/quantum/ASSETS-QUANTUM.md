# Quantum theory — reusable assets

Eight assets, all implemented with native movable parts. Source and offline checks are complete; **rendered appearance is pending Claude's review**. No film, narration, audio, browser session, network request or installation was made.

Load `explain/_manifest.js` as usual. The nine quantum entries are appended after the existing entries: the helper, then eight pieces. Each piece is registered as both `EXPLAIN.quantumName` and `EXPLAIN.pieces.quantumName`. Dependencies are only `FLAT`, `film.js` and `parts.js`; no other pack's piece is called. The shared style and motion files are unchanged.

## Common call and states

```js
EXPLAIN.quantumWavefunction.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:0.65, labels:true, alpha:1, mode:'line'
});
```

The view maps a 1280×720 design plane. Omitted view means identity. `s` is clamped to .001–100, invalid finite-number inputs use documented defaults, and numeric options clamp to their stated range. Use ordinary options objects; `null` options, malformed native `parts` objects and arbitrary Canvas2D extensions are outside the API.

- `p:0..1` builds the visual, without changing physical values. Curves draw on; solid structures and text fade on. This construction is a presentation effect, not quantum evolution.
- `t` is a deterministic animation clock. Each entry below states what moves. No accumulated state, simulation side effects or unseeded randomness.
- `labels:false` keeps symbols, values, names, card bodies, axes and real colour keys; titles, caution captions, notes and detached explanations hide. Preserve the corresponding model cautions in a surrounding lesson if you suppress them. Standard labels are 36 design px, headings 46; small composition views also shrink their labels.
- `alpha:0..1` multiplies caller alpha. Drawing restores caller Canvas2D state, including on exceptions.
- `highlight:'density'` or `{density:1}` uses local semantic highlight keys. These name the scope where color is computed, not arbitrary ancestor IDs. Examples below identify useful keys. For exact nested selection, prefer `parts:{'probability/density':{highlight:1}}`.
- Every piece supports `parts`, `only`, and `except` from `PARTS.md`. Native part overrides support inherited `p`, `highlight`, `alpha`, hide, displacement, uniform scale and rotation. Explicit child `p:1` works when piece `p:0`. Parents follow containment, not causal arrows.

`EXPLAIN.quantumKit` contains bounded numeric guards, text, shape and scope helpers. It is a pack helper, not a ninth asset. Canvas colors passed to `FLAT.arrow` remain hex kit tokens; RGBA fills/strokes use the pack's direct shape helpers.

## 1. Wavefunction and probability

**File:** `explain/pieces/quantum/wavefunction.js`  
**Call:** `EXPLAIN.quantumWavefunction.draw(ctx,V,o)`

Options: `mode:'line'` (default) or `'box'`; `n:2` integer 1–4 for the box; `lineInterval:[-1,1]` in line units `u=x/σ`; `interval:[.35,.65]` in box units `u=x/L`. Shading endpoints are sorted and clamped to the visible domain. `t` changes complex phase: line phase `−t`, box phase `−n²t`. It leaves density fixed.

`sample(u,o)` returns `{re,im,density}`. `probability(a,b,o)` gives an interval probability (bounds clamp to ±12 for line integration or 0–1 for box). `model(o)` returns `{box,n,t}`.

Parts: `amplitude/{axis,re,im,label,real-key,imaginary-key}`; `probability/{axis,interval/value,density,label,definition,left-tick,right-tick}`; box-only `walls/{left,right}`; `title/{heading,subtitle}` and `note`. Highlight keys include `re`, `im`, `interval`, `density`. Moving `probability` carries its curve, area, axes and labels together. Moving `probability/interval` carries the area and its numerical caption.

Shows a Gaussian harmonic-oscillator ground state on a line, or one stationary infinite-well eigenstate. Curves and shaded probabilities are computed. The line window crops at ±4σ; the whole state extends beyond it. This is not a freely spreading packet, a position measurement animation, a 2D box, an arbitrary state editor or a particle trajectory. Vertical graph scales are presentation scales, independently chosen for amplitude and density.

## 2. Superposition and measurement

**File:** `explain/pieces/quantum/superposition.js`  
**Call:** `EXPLAIN.quantumSuperposition.draw(ctx,V,o)`

Options: `theta:π/2` clamped 0–π, `phi:0` radians wrapped to [0,2π), `basis:'Z'|'X'` (Z default), `measured:false`, `outcome:0|1` (0 default). `model(o)` exposes amplitudes' angle parameters, `p0`, `p1`, basis, outcome, basis-state names and measured flag. A requested zero-probability outcome is replaced by the certain possible result.

Preparation magnitudes and relative phase appear on the left. The right shows Born probabilities in the chosen basis, followed by either “No result yet” or the selected record. The bars retain **prior** chances after recording; they do not claim the postmeasurement state has the prior probabilities. The `t` marker in the center only emphasizes measurement flow; it does not rotate the state or choose a result.

Parts: `preparation/{zero,one,phase,angle,heading}` with amplitude bars owning `basis` and `magnitude`; `measurement/basis`; `outcomes/{result-0,result-1,record,heading,key}` with outcome bars owning `basis` and `probability`; `coherence`, title and note. Highlight local keys `zero`, `one`, `result-0`, `result-1`, or exact native part IDs.

The two showcase states use the **same prepared |+⟩ state**: 50:50 in Z and certain + in X. This distinguishes coherent amplitudes from a Z-basis classical mixture. It does not simulate collapse, noise, continuous measurement, density-matrix dynamics or arbitrary measurement bases. The endpoint caption changes for single Z-basis states.

## 3. Spin and Stern–Gerlach

**File:** `explain/pieces/quantum/stern-gerlach.js`  
**Call:** `EXPLAIN.quantumSternGerlach.draw(ctx,V,o)`

Options: `input:'unpolarized'|'z-plus'` (unpolarized default), `axis:'z'|'x'` (z default). `model(o)` returns input, axis, plus and minus probabilities. `t` moves symbolic ensemble markers along allowed output channels. A zero-probability channel has a faint dashed guide and an explicit 0% label, without a moving atom.

Parts: `source/{label,state}`; `analyzer/{upper-pole,lower-pole,gradient,label,axis}`; `plus/{projection,probability}`; `minus/{projection,probability}`; `spin`, title, note. Highlight keys `source`, `upper-pole`, `lower-pole`, `plus`, `minus`. The analyzer owns both poles and its annotations.

Shows two ±ħ/2 projections for an ideal spin-½ neutral-atom model. A prepared +z state passes a repeated z analyzer into the + channel only; measuring x gives 50:50. The drawing does not rotate the magnet when the abstract measurement axis changes: upper/lower screen positions identify channels. There is no literal spinning sphere, calibrated magnetic-field solution, realistic pole shape, magnetic-moment sign mapping, electron Lorentz trajectory, hyperfine structure or complete historical silver apparatus.

## 4. Entanglement and no signalling

**File:** `explain/pieces/quantum/entanglement.js`  
**Call:** `EXPLAIN.quantumEntanglement.draw(ctx,V,o)`

Option: `angle:0` degrees, 0–180, the relative angle of two spin analyzers. `model(o)` returns `joint:[P(++),P(+−),P(−+),P(−−)]`, `same`, `opposite`, and `localPlus:.5`.

Parts: `alice/{heading,local-0,local-1,random}`, `bob/{heading,local-0,local-1,random}`, `pair/label`, `joint-results/{heading,pair-0,pair-1,pair-2,pair-3}`, `comparison/label`, `no-signal`, title, note. Local and joint bars own numerical labels. Exact IDs distinguish Alice's and Bob's bars; local highlight keys such as `local-0` intentionally affect both. `t` moves an ordinary comparison-message marker, not a remote quantum influence.

Both local distributions stay 50:50 as the angle changes. Same-axis results are opposite; orthogonal axes give four equal joint outcomes. The joint table is a **mathematical ensemble prediction**, not data Bob has received instantly. It requires ordinary communication to compare actual records. No random sample, Bell inequality test, loophole analysis, secret prewritten instructions or hidden message is modeled. Same-axis anticorrelation alone does not prove entanglement; this asset explicitly assumes a singlet preparation.

## 5. Tunnelling

**File:** `explain/pieces/quantum/tunnelling.js`  
**Call:** `EXPLAIN.quantumTunnelling.draw(ctx,V,o)`

Options: `energy:.4`, 0.1–0.9, is E/V₀; `width:2`, .2–5, is physical width divided by `ℓ=ħ/√(2mV₀)`. `model(o)` returns energy, width, k, kappa, transmission T and reflection R. `sample(x,o)` returns the exactly matched complex stationary scattering wave and density, with incident amplitude 1. `t` is V₀×physical time/ħ.

Parts: `potential/{barrier/label,energy/label,width}`; `wavefunction/{axis,incident-reflected,inside,transmitted,label,left,right}`; `flux/{reflection,transmission}`; title and note. Highlight `barrier`, `energy`, `inside`, `transmitted`, `incident-reflected`.

The top is a potential/energy diagram; the lower curve is Re ψ, with the incident-plus-reflected interference on the left, the matched evanescent solution inside and transmitted plane wave on the right. They have distinct vertical scales. Horizontal coordinates are refit to the visible domain when width changes. Equal outside potentials mean T=|transmitted amplitude|². T+R=1, total energy is unchanged, and wider barriers suppress transmission at fixed energy.

This is a stationary flux solution, not a normalized wave packet. It does not depict a particle borrowing energy, tunnelling time, a path through the barrier, above-barrier reflection, resonant multi-barriers or traversal speed.

## 6. Quantised energy in a box

**File:** `explain/pieces/quantum/box-energy.js`  
**Call:** `EXPLAIN.quantumBoxEnergy.draw(ctx,V,o)`

Options: `n:2` integer 1–4, `lengthNm:1` clamped .2–5. The particle is an electron. `energy(n,lengthNm)` gives eV; `model(o)` returns selected n, length, E1 and four `{n,energyEV,ratio}` records. `t` is E1×physical time/ħ; it changes the real-part thumbnail's phase only.

Parts: `levels/{zero,zero-label,n-1,n-2,n-3,n-4,scale}` (each level owns `number` and `ratio`); `eigenstate/{heading,walls,wave,wave-label,length,energy}`; title, note. Highlight keys `n-1`…`n-4` and `wave`. Energy heights share a linear scale, with 1:4:9:16 ratios. The selected eigenstate is emphasized and its numeric energy is shown.

Infinite walls, one spatial dimension, nonrelativistic electron, no interactions or transitions. The “0: no state” caption refers to no n=0 eigenstate of this well, not no zero-energy states in every quantum system. The wave is a scaled amplitude, not a bending string or an orbit. More levels exist than the four displayed.

## 7. Photoelectric effect

**File:** `explain/pieces/quantum/photoelectric.js`  
**Call:** `EXPLAIN.quantumPhotoelectric.draw(ctx,V,o)`

Options: `workEV:2.3` clamped 1–6; `lowRatio:.8` clamped .2–.99; `highRatio:1.4` clamped 1.01–2. Ratios are f/f₀. `lowIntensity:3`, `highIntensity:1`, integers 1–3, are illustrative relative intensity settings for each fixed-frequency beam (inputs are clamped and rounded). Values are not current measurements. `solve(ratio,workEV)` also accepts the exact threshold, returning photon energy, threshold/frequency THz, positive-energy emission flag and maximum kinetic energy (null below threshold, zero at threshold).

Parts: `below` and `above`, each owning `heading`, `frequency`, `metal/label`, `photons/photon-0…`, `electrons/electron-0…`, `electrons/result`, `flux`, `kinetic`; `work`, title and note. Electron marks exist only in the above-threshold panel. Icon membership changes with intensity. Highlight exact photon/electron IDs or local `metal` (both panels). `t` cycles photons toward absorption in the first half of a three-second presentation cycle, electrons outward in the second half. At t=2.25 the guides remain while emitted electrons are visible.

Two identical ideal surfaces contrast bright below-threshold and dim above-threshold light. The second showcase raises the above-threshold intensity while **Kmax remains .92 eV**. Flux icons are qualitative and not calibrated across frequencies; actual photon flux at a given optical intensity is I/(hf). There is no claimed absolute photon count, emission efficiency, current, flight speed, intensity unit, stopping-voltage measurement or specific real material. Below-threshold absorption can heat a surface, which is not drawn. Multiphoton emission and strong-field effects are outside the explicit single-photon model.

## 8. Interpretations

**File:** `explain/pieces/quantum/interpretations.js`  
**Call:** `EXPLAIN.quantumInterpretations.draw(ctx,V,o)`

Options: `stage:'before'|'after'` (after default), `outcome:0|1` (0 default). `t` gives a small emphasis pulse to the selected observer branch in the many-worlds card. It sets no physical frequency.

Parts: `copenhagen`, `many-worlds`, `pilot-wave`, each owning `heading`, `state/label`, `alternative-0`, `alternative-1`, `line-1`, `line-2`, `scope`; alternatives own their number labels when shown. Title and note are separate. Moving a card moves all its branches, records and text. Highlight `state` or `alternative-0/1`, or an exact native ID.

The Copenhagen card is explicitly **textbook shorthand** for the collapse/record rule, not a complete account of the historically diverse Copenhagen views. Many-worlds retains two decohered branches, with an underline identifying the pictured observer's branch. Pilot wave retains the wave alternatives and adds one configuration/position marker in the selected record channel; these are symbolic configuration channels, not computed Bohmian trajectories. The pilot-wave comparison assumes ordinary nonrelativistic quantum equilibrium.

All three recover the Born predictions for this ordinary setup under their usual assumptions; this is not a claim that all conceivable versions or modifications are empirically equivalent. No interpretation is declared correct, no collapse dynamics is simulated, and there is no claim that decoherence alone resolves the measurement problem. The overview intentionally omits many other interpretations.

## Review scenes and checks

- `scenes/_assets-quantum.js`: 16 frames, 24 fps, duration 16/24; exact descriptions in `assets/quantum/showcase.json`.
- `scenes/_parts-quantum.js`: 9 frames, 24 fps, duration 9/24; exact descriptions in `assets/quantum/parts.json`. Wavefunction probability group, Stern–Gerlach analyzer and pilot-wave card each have outlined/exploded/pulled-out states.
- These durations are frame-index conventions for still review, not watchable educational clips. Timeline authors drive each piece's p/t/options directly. `EXPLAIN.motion` can use their native IDs; no changes to the motion kit are needed.
- `node scripts/quantum_check.cjs <fresh-tag>` checks the model equations, all showcase variants, native parts, strict Canvas2D API use, deterministic review frames and approximate text bounds. Its receipt records every rendered text command and captured part tree.
- Run the required audit and trace with a fresh `quantum-<tag>`. `merge_trace.cjs` was narrowly extended for additive packs: an entirely new pack is counted separately from retained comparisons, but still tested for execution and order independence. Missing frames in retained packs still fail. Its original source is preserved under `review/quantum-before/`.

The first syntax failure, later color/layout failures and the incorrect first test expectation are retained separately. Read `FACTS-QUANTUM.md` for claim-level scope and `REPORT.md` for final receipts and file-change proof. **No offline result establishes real font metrics, Unicode glyph coverage, rendered appearance or watched motion.**

## Native manipulation example

```js
const V = {ox:0,oy:0,s:1};
const opts = {p:1,t:.16,mode:'box',n:2,labels:true};
const parts = EXPLAIN.parts.list('quantumWavefunction',V,opts);
EXPLAIN.quantumWavefunction.draw(ctx,V,{
  ...opts,p:0,only:['probability/density'],
  parts:{'probability/density':{p:1,dx:80,dy:-20,highlight:1}}
});
// A whole probability group carries its shaded interval and captions.
EXPLAIN.quantumWavefunction.draw(ctx,V,{
  ...opts,except:['probability']
});
EXPLAIN.quantumWavefunction.draw(ctx,V,{
  ...opts,only:['probability'],parts:{probability:{dx:140,dy:-100,scale:.8}}
});
```

Capture the exact same view, options, labels and time as the intended composition. Part boxes are measured envelopes, not pixel masks. Debug ID captions may overlap in the densely outlined review frames; they are diagnostic overlays from the unchanged kit.
