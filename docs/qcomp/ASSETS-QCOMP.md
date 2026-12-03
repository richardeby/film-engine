# Quantum computing assets

Authored 26 November 2026 inside `qcomp-lab`. Eight reusable pieces cover all eight requested topics. These are assets and review stills: no narrated video, audio, browser rendering, installs, or network activity.

**Every asset is implemented and checked offline. Visual review is pending.** The checker exercises Canvas calls, mathematical results, part geometry, selection, independent builds, transforms, opacity and deterministic drawing. Estimated text bounds do not prove real font layout or artistic quality. Claude must render the supplied stills.

## Files and loading

- Nine plug-in files in [`explain/pieces/qcomp/`](../../explain/pieces/qcomp/), including `_helpers.js`, which exports `EXPLAIN.qcompKit`.
- Eight public APIs, registered as both `EXPLAIN.qcompName` and `EXPLAIN.pieces.qcompName`. Names are listed below.
- Nine entries appended after all existing entries in [`explain/_manifest.js`](../../explain/_manifest.js).
- [`scenes/_assets-qcomp.js`](../../scenes/_assets-qcomp.js): **15** showcase frames, `explain:true`, `fps:24`, `duration:15/24`. Matching [`showcase.json`](../../assets/qcomp/showcase.json).
- [`scenes/_parts-qcomp.js`](../../scenes/_parts-qcomp.js): **9** parts frames, `explain:true`, `fps:24`, `duration:9/24`. Matching [`parts.json`](../../assets/qcomp/parts.json).
- [`FACTS-QCOMP.md`](FACTS-QCOMP.md): claim basis, exact example values, limitations and dated evidence.
- [`scripts/check_qcomp.cjs`](../../scripts/check_qcomp.cjs): Node-only checks with fresh, never-overwritten receipts in `assets/qcomp/`.
- [`assets/qcomp/preflight.json`](../../assets/qcomp/preflight.json): hashes of every original file, original manifest/checker text and storage bound. This is a small record, not a workspace copy.

Required runtime dependencies: `flat.js`, `film.js`, `parts.js`, then this pack's `_helpers.js`, then its eight pieces. No other pack is called. The existing manifest provides these dependencies. `EXPLAIN.motion` can use the ordinary native part adapters without additional wrappers; the review scenes themselves need only `EXPLAIN.parts`.

The original `LIBRARY.md` and parts survey remain the preserved 445-piece baseline. This guide indexes the eight additions: the loaded manifest now has 453 registered pieces, including six base pieces, with 41 packs.

## Shared call

```js
EXPLAIN.qcompBell.draw(ctx, {ox:0, oy:0, s:1}, {
  p: FLAT.seg(t, 0, 1),
  t,
  step: 2,
  labels: true,
  highlight: 'cnot'
});
```

All eight calls are `draw(ctx,V,o={})`. An omitted/null view uses identity. Coordinates are a 1280×720 design plane. Positive `V.s` scales the design including its text; design labels are 36–60 px, with 46 px headings. Preserve scene-size readability when composing a smaller view. Pieces do not draw a background: the scene owns `FLAT.ground`.

| Option | Contract |
|---|---|
| `p` | Default 1; finite construction fraction clamped to 0–1. Fades drawing within each semantic scope. At zero there is no visible paint unless a part has its own build override. No changing probability/quantity is implied by an entrance fade. |
| `t` | Default 0; finite seconds. Breathing highlight or a documented state selector; no retained history. Nonfinite values use zero. |
| `alpha` | Default 1; clamped to 0–1, multiplies caller alpha. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A part name/full path, a map of names/paths to strengths 0–1, or a numeric global strength. Uses kit coral; its gentle breathing is editorial emphasis, not quantum evolution. |
| `parts`, `only`, `except` | The native `PARTS.md` contract. Each part resolves progress and highlight in its own scope. Container transforms carry children; labels belong to their object. All time and state calculation is pure. |

Models clamp finite out-of-range display parameters and use defaults for nonfinite input. `step` is floored and clamped; when omitted, the Bell/Grover/code/Shor selector is `floor(max(0,t)/2)`, held at the last step. This is teaching pacing, not physical execution time. Gate operations switch at completed-step boundaries; no interpolated bar state is presented as a valid unitary evolution. Explicit steps are preferable for an authored timeline.

## Pieces, states and parts

### 1. `qcompBitQubit`

Source: [`bit-qubit.js`](../../explain/pieces/qcomp/bit-qubit.js). Showcase **0–1**.

```js
EXPLAIN.qcompBitQubit.draw(ctx,V,{
  theta:Math.PI/3, phi:Math.PI/4, bit:0,
  measured:false, outcome:1, p:1, t:2.4
});
const state = EXPLAIN.qcompBitQubit.model({theta:Math.PI/3});
```

`bit` is 0 or 1 (default 0). `theta` defaults to π/3, clamps to [0,π]. `phi` defaults to zero and wraps modulo 2π. Before measurement, α=cos(θ/2), β=exp(iφ)sin(θ/2). `measured:true` displays the selected Z eigenstate and its **post-measurement** probabilities; a separate line preserves the prior probabilities. `outcome` defaults to 0; an impossible outcome returns `{error}` and draws a correction notice. A tiny but nonzero probability is not rejected. Measurement is a chosen example, not random sampling. `t` only breathes highlighting.

Top-level parts: `classical`, `quantum`, `measurement`, `title`, `note`. `classical/state` owns the selected classical bit. Both cards own `prob-0` and `prob-1`; the qubit owns `state` and `phase`. Labels, probability values and formulas are child parts. The phase dial disappears as a directional arrow at basis poles or after measurement, where relative phase between two populated basis terms is undefined.

Can show pure-state preparation, relative phase, Born probabilities and selected Z readout. Cannot show arbitrary mixed states, other measurement bases, hidden simultaneous classical values, or multi-qubit states.

### 2. `qcompGates`

Source: [`gates.js`](../../explain/pieces/qcomp/gates.js). Showcase **2–3**.

`draw(ctx,V,{example:0|1})` chooses two sets of four **separate** circuit snippets. Page 0: X|0⟩=|1⟩, H|0⟩=|+⟩, Z|+⟩=|−⟩, CNOT|10⟩=|11⟩. Page 1: X|1⟩=|0⟩, H|+⟩=|0⟩, Z|−⟩=|+⟩, CNOT|00⟩=|00⟩. No other `example` value selects page 1. `t` breathes highlights only.

`evaluate(gate,realAmplitudes)` accepts X/H/Z with two real normalized amplitudes or CNOT with four in order 00,01,10,11. Returns `{amplitudes,probabilities}`; invalid gate/vector returns `{error}`. The upper CNOT wire is the first/MSB qubit. This small evaluator deliberately rejects complex amplitudes; the displayed examples need only real vectors.

Top-level rows `x`, `h`, `z`, `cnot` contain `wire`, `input`, `gate`, `output`, `name`, `effect`. `cnot/gate` contains independently movable `control`, `link`, `target`. `definition` and `note` explain |±⟩ and wire order. These four gates do not form a universal gate set; no general circuit simulator is claimed.

### 3. `qcompBell`

Source: [`bell.js`](../../explain/pieces/qcomp/bell.js). Showcase **4–5**; parts **0–2**.

`draw(ctx,V,{step:0|1|2})` and `model(o)` expose |00⟩, (|00⟩+|10⟩)/√2 after H, and (|00⟩+|11⟩)/√2 after CNOT. Model fields include `step`, `equation`, `amplitudes`, `probabilities`. Bars show the **joint** Z distribution, not marginal probabilities. At the Bell endpoint each marginal is 50/50, while the pair agrees.

`circuit` owns `wire-q0`, `wire-q1`, `h`, `cnot`, and `cursor`; `circuit/cnot` owns `control`, `link`, `target`. `state` owns the equation. `outcomes` owns `outcome-00`, `outcome-01`, `outcome-10`, `outcome-11` and their values. `correlation` owns the current explanation. The cursor is a location in a circuit explanation, not a particle.

Shows a coherent ideal Bell preparation. The Z histogram alone cannot distinguish it from an incoherent mixture; no Bell-inequality experiment, signaling channel, hardware timing, or complete entanglement witness is shown.

### 4. `qcompGrover`

Source: [`grover.js`](../../explain/pieces/qcomp/grover.js). Showcase **6–7**; parts **3–5**.

`draw(ctx,V,{marked:5,step:0..6})` / `model(o)`. Eight basis states, one marked index `marked` clamped/floored to 0–7. Step 0 is uniform. Steps 1,3,5 flip the marked amplitude sign. Steps 2,4,6 apply inversion about the mean. The model returns real `amplitudes`, `probabilities`, `mean`, `success`, `iterations`, `operation`, `marked`, `step`.

Bars are **signed amplitudes** on a fixed −1 to +1 scale; labels under them are squared-amplitude probabilities. Amber marks the target, teal/blue distinguish other positive/negative amplitudes. Oracle sign flips preserve probabilities. Two iterations give 94.53125% marked success; three reduce it to 33.0078125%. No off-screen answers are read in parallel.

Parts: `operation`, `amplitudes/axis`, `amplitudes/item-0` through `item-7`, `success`. Each item owns `amplitude`, `basis`, `probability`. Title/note are separate. Does not model oracle construction, database loading, circuit depth, measurement trials, or hardware overhead. A supplied marked index describes the oracle's hidden answer for teaching; it is not a free classical solution to a real search problem.

### 5. `qcompShor`

Source: [`shor.js`](../../explain/pieces/qcomp/shor.js). Showcase **8–9**.

`draw(ctx,V,{mode:'period'|'rsa',step:0..3})`. Default mode is `period`. Step selects a small editorial beat dot only. `model()` returns two fixed, exact examples; number changes are not accepted options.

Period mode: N=15, a=2, residues 1,2,4,8,1, period r=4, gcd(4−1,15)=3 and gcd(4+1,15)=5. Parts: `cycle/power-0`…`power-4`, `order`, `factors/minus`, `factors/plus`, `beat`.

RSA mode: public n=3233,e=17; factors 61 and 53; φ(n)=3120; private d=2753, with ed≡1 mod φ(n). Parts: `public`, `factors`, `private`, `links`, `algorithm`, `beat`. The fixed RSA example is distinct from the N=15 factoring toy.

Can explain order finding, favorable-base factor extraction and why factoring RSA moduli is sufficient to recover a private key. It does not implement Shor, QFT, phase estimation, modular-exponentiation circuits, randomized retries, cryptographic padding or a real attack. Polynomial quantum complexity is in input bit length log N, not evidence of a proved superpolynomial classical lower bound. The diagram supplies no present-day resource or runtime estimate.

### 6. `qcompErrorCorrection`

Source: [`error-correction.js`](../../explain/pieces/qcomp/error-correction.js). Showcase **10–11**.

`draw(ctx,V,{mode:'dephase',tau:2})` shows pure dephasing of |+⟩. `tau` is dimensionless t/T₂, clamped 0–4; when omitted, animation time/3 sets it, capped at 4. This is an illustrative clock, not a measured T₂. Model fields: coherence e^−τ, purity (1+e^−2τ)/2, `pz:[.5,.5]`, `pxPlus:(1+e^−τ)/2`. Parts: `coherence/disk`, `coherence/vector`, captions and `readout/z-0`, `readout/x-plus`. The disk is a 2D Bloch projection, not a literal physical sphere. Full loss occurs only as τ→∞. No energy relaxation is included.

`draw(ctx,V,{mode:'code',step:0..3,errorQubit:1})` shows the ideal three-qubit repetition code. Steps: encode, error, record syndrome, recovery. `errorQubit` is −1 (none), 0,1,2 (default 1); q0 is the left/MSB bit. The model returns `words`, `hasError`, `errorQubit`, `syndrome`, `syndromeRead`, `step`. The syndrome panel keeps the recorded pre-recovery checks at step 3, explicitly labeled “Recorded syndrome”; it does not claim freshly remeasured −1 checks after correction.

`logical` contains `physical-0`…`physical-2`, each with labels and an `error` scope; the X symbol exists only when that error is present. `syndrome` contains `check-01` and `check-12`; `state` contains the full encoded equation; `procedure` contains the step and explanation. α and β stay symbolic and unknown. One logical qubit is distributed across three physical qubits, not copied into three independent states. This code corrects **one X** error, not Z errors, arbitrary noise, or two X errors. Ancillas, noisy checks, faulty gates and resource overhead are omitted. It is not a complete fault-tolerant architecture.

### 7. `qcompHardware`

Source: [`hardware.js`](../../explain/pieces/qcomp/hardware.js). Showcase **12**; parts **6–8**.

`draw(ctx,V,o)` shows four schematic families. There are no performance/count options. `t` breathes control markers and a photon marker; marker timing is decorative and does not compare operating rates.

- `superconducting`: `circuit` (owns `junction`), `control`; circuit levels and microwave control. A capacitor/Josephson-junction symbol, not a fabrication layout.
- `ions`: `trap` (owns `ion-0`…`ion-2`), `control`; ion levels and laser/microwave control. Representative three-ion drawing, not a device count claim.
- `photonics`: `rails`, `splitter`, `photon`; light modes and optical networks. A path-mode example, not the only encoding.
- `neutral-atoms`: `trap-0`…`trap-3` each own an `atom` child, plus card-level `control`; atom levels and optical tweezers. Internal-level qubits, not literal classical balls holding bits.

Every card owns its heading/encoding/control caption. No other pack, photograph, logo or external asset is used. No family is ranked, and no universal fidelity, temperature or qubit-count claim is made.

### 8. `qcompSpeedups`

Source: [`speedups.js`](../../explain/pieces/qcomp/speedups.js). Showcase **13–14**.

`draw(ctx,V,{page:0|1})`; `cutoff` is the fixed string `2024-06`. The image itself says “Evidence cutoff: June 2024 • authored November 2026”. This is a historical knowledge boundary, not a claim of fresh literature review.

Page 0 parts: `search`, `factoring`, `simulation`. Their PROVEN badges are qualified respectively as “oracle model”, “algorithm”, “algorithm”. Page 1 parts: `applications` (SUSPECTED, task-specific), `parity` (ABSENT, asymptotic), `current-status` (UNVERIFIED, 2026 status). Each card owns `status`, `scope`, `claim`, `caveat`.

The search separation is a proved query result. The factoring algorithm is proved polynomial quantum time; a classical lower bound is not proved. Hamiltonian simulation is efficient under specified model/access/precision assumptions, not an unconditional useful advantage for every chemistry problem. Parity has no asymptotic quantum query advantage, though a factor-of-two saving is possible. Broad application hopes are not sold as general proven acceleration. **Current practical advantage and post-June-2024 evidence must be refreshed before publication.** No benchmark, deployment forecast, or current vendor claim is supplied.

## Native parts and motion example

```js
const V={ox:0,oy:0,s:1};
const parts=EXPLAIN.parts.capture(c=>
  EXPLAIN.qcompBell.draw(c,V,{step:2,p:1,labels:true}));

// Build one subtree while the whole asset starts at zero.
EXPLAIN.qcompBell.draw(ctx,V,{
  step:2,p:0,parts:{'circuit/cnot':{p:1,highlight:1}}
});

// Pull the actual CNOT and its child control/target out of the circuit.
EXPLAIN.motion.pullOutPart(ctx,progress,{
  id:'circuit/cnot',
  base:{step:2,p:1,t:2.4,labels:true},
  draw:(c,o)=>EXPLAIN.qcompBell.draw(c,V,o),
  to:{x:1000,y:350,scale:1.7},shadow:false
});
```

The last snippet requires the existing motion kit/browser canvas; it is an integration example, not a claim of rendered playback. All controls use exact captured IDs. Recapture when mode or labels change. Hidden/zero-size error scopes may exist without visible geometry. The parts scene intentionally decomposes diagrams for editorial review; pulling out a qubit illustration does not mean physically separating a quantum state.

## Preservation, checks and remaining review

The only edited pre-existing source files are **the manifest** and **`scripts/merge_trace.cjs`**. The latter previously threw at `qcomp:0` because new packs have no retained baseline. Its small extension records added frames with `equal:null`, still checks all their draws and alternate load orders, and keeps a hard failure for missing frames in established packs. Historical receipts/expected-change lists are untouched. Original checker text is retained in preflight. No kit file, existing piece or existing scene changed; no kit request is needed.

The host's live `codex-log-*.jsonl` also grows while work proceeds. The checker proves the original logged bytes remain a hash-matching prefix and records that separately; it does not count the host append as an authored source edit.

Run with fresh tags:

```text
node scripts/check_qcomp.cjs review-next
node --expose-internals scripts/merge_audit.cjs qcomp-review-next
node scripts/merge_trace.cjs qcomp-review-next
```

Receipts retain earlier failures and reruns separately. The first validation caught long captions and the live host log. The second exposed a test regex consuming a CR before the appended manifest lines. Those checks were corrected; no original manifest content was changed. The initial unmodified trace failure is retained as `assets/qcomp/merge-trace-r1.log`.

Current source checks and receipt identities are recorded in [`CHECKS-QCOMP.md`](CHECKS-QCOMP.md). The existing 769-frame trace has 753 identical frames and 16 already-recorded expected differences, with **zero unexpected differences**. All new review stills execute without a known render-time exception in the supported Canvas mock. Browser font glyphs, real text metrics, anti-aliasing, visual balance, parts-debug crowding and motion feel remain unverified. No pixel render or watched playback is claimed.
