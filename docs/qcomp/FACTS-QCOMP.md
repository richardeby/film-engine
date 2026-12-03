# Quantum computing: label and claim record

Authored **26 November 2026**. Knowledge/evidence boundary for status claims: **June 2024**. The requested offline workflow prohibits network access. The references below are established bibliographic bases, **not sources fetched or freshly reverified during this task**. Mathematical examples are also checked directly in Node. Post-cutoff research and present-day hardware/application performance are **UNVERIFIED**. The speedups image displays both dates.

This record covers all eight plug-ins, their displayed text, their geometry and their animation. The literal label inventory at the end is generated from the same source exercised by the checker; dynamic values follow the formulas below. Captions, selected values and all deliberate simplifications belong to the reusable pieces, not only to their review scenes.

## Bibliographic basis

| ID | Established source and relevant scope |
|---|---|
| R1 | Nielsen & Chuang, *Quantum Computation and Quantum Information*, 10th anniversary edition, Cambridge University Press (2010). Chapters 1–2: qubits, amplitudes, measurement, Bell states; 4: gates/circuits; 5: Fourier transform and factoring; 6: search; 8: noise/channels; 10: quantum error correction. |
| R2 | Grover, “A fast quantum mechanical algorithm for database search”, Proceedings of STOC (1996), pp. 212–219. Amplitude amplification for unstructured search. |
| R3 | Bennett, Bernstein, Brassard & Vazirani, “Strengths and Weaknesses of Quantum Computing”, *SIAM Journal on Computing* 26(5) (1997), pp. 1510–1523. Black-box search lower-bound context; limits on generic speedup. |
| R4 | Shor, “Algorithms for quantum computation: discrete logarithms and factoring”, Proceedings of FOCS (1994), pp. 124–134. Polynomial quantum algorithms and order-finding reduction. |
| R5 | Rivest, Shamir & Adleman, “A Method for Obtaining Digital Signatures and Public-Key Cryptosystems”, *Communications of the ACM* 21(2) (1978), pp. 120–126. RSA arithmetic. |
| R6 | Beals, Buhrman, Cleve, Mosca & de Wolf, “Quantum Lower Bounds by Polynomials”, *Journal of the ACM* 48(4) (2001), pp. 778–797. Polynomial method; parity needs linear quantum queries, including bounded-error computation. |
| R7 | Lloyd, “Universal Quantum Simulators”, *Science* 273 (1996), pp. 1073–1078; Berry, Ahokas, Cleve & Sanders, “Efficient Quantum Algorithms for Simulating Sparse Hamiltonians”, *Communications in Mathematical Physics* 270 (2007), pp. 359–371. Efficient simulation under locality/sparsity/access assumptions; not a general application benchmark. |
| R8 | Krantz et al., “A quantum engineer's guide to superconducting qubits”, *Applied Physics Reviews* 6 (2019), 021318. Superconducting circuit levels, Josephson nonlinearity, microwave control. |
| R9 | Bruzewicz et al., “Trapped-ion quantum computing: Progress and challenges”, *Applied Physics Reviews* 6 (2019), 021314. Trapped ions, internal levels, laser and microwave control. |
| R10 | Flamini, Spagnolo & Sciarrino, “Photonic quantum information processing: a review”, *Reports on Progress in Physics* 82 (2019), 016001. Optical modes, interferometers and photonic encodings. |
| R11 | Henriet et al., “Quantum computing with neutral atoms”, *Quantum* 4 (2020), 327. Neutral atoms, optical trapping/tweezers, internal-level encodings. |
| R12 | Preskill, “Quantum Computing in the NISQ era and beyond”, *Quantum* 2 (2018), 79. Application possibilities and limits; a historical perspective, not verification of present capabilities. |

## Conventions that apply everywhere

- **Palette:** the unmodified FLAT tokens. Navy grounds/cards, teal/blue structures, amber answer/control emphasis and coral highlights. Colors are teaching conventions, not device or wavefunction colors. No visual area encodes qubit count or economic value unless explicitly described below.
- **Probabilities and amplitudes:** percentages are rounded (usually to 0.1 percentage point). Models return unrounded floating-point values. Zero/one analytic endpoints are treated exactly where necessary. Signed amplitudes are never called probabilities. A rounded display of 0.0% may represent a small nonzero probability; caller-chosen near-pole inputs must be interpreted with that rounding convention.
- **Circuit convention:** time/operation order goes left to right. q0 is the upper wire and the most significant/left digit of |q0 q1⟩. CNOT's dot is the control and the circled plus is the target. Wires are logical circuit lines, not literal cables, particles or simultaneous classical values.
- **Build/motion:** `p` fades construction; it does not change a physical number. No bar tween is used as a substitute for unitary dynamics. Completed operations change at discrete steps. Seconds, highlight breathing, control-marker pulses and editorial beat dots are presentation time, not device speed, simulated particles, energy transfer or decoherence measurements.
- **Parts scenes:** outlines/explosion/pull-out are editorial demonstrations of movable drawing scopes. Moving a picture of a qubit does not separate, copy or measure a quantum state. Scaled-down reference views are intentionally smaller than the ordinary teaching view.
- **Labels off:** `labels:false` also removes caveats and data glyphs. A composition using that option must provide the necessary teaching context elsewhere.
- **No hype:** “proved algorithm” and “proved advantage over classical computation” are different claims. Query counts are not total wall-clock runtime, gate count, memory cost, device feasibility or a product forecast.

## 1. Bit versus qubit

| Label/shape/value | Claim and basis | Simplification or limit |
|---|---|---|
| “A bit and a qubit”; “Known classical bit”; bit 0 or 1 | A prepared, known classical bit has one definite Boolean value; its repeated ideal readout is certain. Standard information/circuit model; R1. | This is a known bit, not a claim that classical distributions cannot be uncertain. |
| “Pure qubit”; `|ψ⟩ = α|0⟩ + β|1⟩` | A normalized pure state in a two-dimensional Hilbert space. α=cos(θ/2), β=exp(iφ)sin(θ/2). R1. | A global phase is omitted; mixed states and multi-qubit entanglement are not represented here. |
| “Relative phase” and directional dial | The relative phase is φ between populated basis terms. It affects interference in other bases even when Z probabilities agree. R1. | The dial is abstract, not a spatial orbit/spin trajectory. At θ=0 or π, and after Z projection, only one component is populated; relative phase is marked n/a. |
| `P(0)`, `P(1)` bars | Born rule: P(0)=cos²(θ/2), P(1)=sin²(θ/2), sum 1. Lengths use a fixed 0–100% scale within each card. R1; independent norm checks. | Bars compare probability fractions; card widths differ but each has its own full scale. They are not observed finite-sample frequencies. |
| Default 75.0% / 25.0% | θ=π/3 gives cos²(π/6)=3/4 and sin²(π/6)=1/4. | Displayed percentages round to one decimal place. |
| “One readout yields 0 or 1” | One projective Z measurement returns one eigenvalue, not the whole amplitude vector. R1. | No claim that a single sample reveals θ or φ. |
| “Qubit after readout”, “Selected example”, prior line | On selected outcome j with nonzero probability the state becomes |j⟩, current probabilities δij. Prior chances remain in the separate “Before readout” line. R1. | Chosen branch, no PRNG or claim about a measured real sample. Repeated shots would require repeated preparation. |
| Input correction notice | An outcome with analytically zero Born probability is invalid for the specified ideal pure state. | The function returns `{error}`; it does not silently invent or coerce an outcome. |
| “A superposition carries phase, as well as probabilities” | A coherent pure state and a diagonal classical mixture with the same Z probabilities can produce different X statistics. R1. | It is not “both readable answers at once”. |

## 2. X, H, Z and CNOT

R1, chapters 2 and 4. In the |0⟩,|1⟩ basis:

```text
X = [[0,1],[1,0]]
H = (1/√2) [[1,1],[1,−1]]
Z = [[1,0],[0,−1]]
CNOT |a,b⟩ = |a, b XOR a⟩
|+⟩ = (|0⟩+|1⟩)/√2; |−⟩ = (|0⟩−|1⟩)/√2
```

| Row text / examples | Basis and exact meaning |
|---|---|
| X; “Swap amplitudes”; |0⟩→|1⟩ and |1⟩→|0⟩ | Matrix X exchanges the two amplitudes. |
| H; |0⟩→|+⟩; `P(0) = P(1) = 50%` | H prepares equal real amplitudes +1/√2. |
| H; |+⟩→|0⟩; “H undoes H” | H²=I. Interference recovers the original state; H is not a random classical coin toss. |
| Z; |+⟩→|−⟩; “Same Z probabilities” | The |1⟩ amplitude changes sign while its square stays the same. |
| Z; |−⟩→|+⟩; “Reverse the |1⟩ sign” | Z²=I. A relative sign is important; a global sign alone would be unobservable. |
| CNOT; |10⟩→|11⟩; “Control 1: flip target” | The top/first input is 1 and conditionally flips the lower/second bit. |
| CNOT; |00⟩→|00⟩; “Control 0: target stays” | An inactive control leaves target unchanged. |
| Gate boxes, wire order and dot/circled-plus symbol | Standard circuit notation; four independent snippets, not four sequential stages on one state. |

**Simplified:** ideal, noiseless gates; examples/evaluator use real amplitudes only. No continuous pulse physics, global-phase display, full truth-table page, or arbitrary circuit compilation. X,H,Z,CNOT are not a universal quantum gate set. The generic `evaluate` API returns an error for unknown gates, wrong vector dimensions or nonnormalized/nonfinite input, rather than inventing probabilities. Tests verify basis actions, normalization, all four involutions and H interference.

## 3. Bell preparation

R1. Basis order is 00,01,10,11. The depicted circuit gives:

| Caption / completed state | Amplitudes | Joint Z probabilities |
|---|---|---|
| “Start”, |00⟩ | [1,0,0,0] | [1,0,0,0] |
| “After H”, (|00⟩+|10⟩)/√2 | [1/√2,0,1/√2,0] | [1/2,0,1/2,0] |
| “After CNOT”, (|00⟩+|11⟩)/√2 | [1/√2,0,0,1/√2] | [1/2,0,0,1/2] |

“Only q0 is in superposition; q1 is still |0⟩” is the separable intermediate |+⟩⊗|0⟩. The final state is Φ+, an entangled state. “Random local bits; matching Z results; no instant messaging” summarizes its uniform local marginals, perfect same-basis Z correlation and no-signaling. A local measurement cannot send a chosen bit to the remote party; communication is needed to compare outcomes.

**Simplified:** ideal unitary preparation and statistical probabilities, no noisy channel, measurement apparatus, finite shots, spacelike experiment or Bell test. The same Z histogram can arise from the incoherent mixture ½|00⟩⟨00|+½|11⟩⟨11|; it does not by itself prove entanglement. The coherent equation and preparation circuit, not the bars alone, specify the intended state. The moving cursor marks the explanation's location in the circuit.

## 4. Toy Grover search

R1 chapter 6, R2, R3. Exactly N=8 items and M=1 marked item. Basis labels 000–111 are indices, not eight classical processors. The marked index defaults to binary 101 (decimal 5).

| Visible operation | Mathematical basis |
|---|---|
| “Prepare equal amplitudes” | Every amplitude starts at 1/√8; each probability is 1/8=12.5%. |
| “Oracle: flip the marked sign” | O|x⟩=(−1)^f(x)|x⟩; only f(marked)=1. Each squared magnitude is unchanged. |
| “Diffusion: reflect about the mean” | D=2|s⟩⟨s|−I; for these real amplitudes, aᵢ→2 mean(a)−aᵢ. This preserves normalization. |
| Signed bar, −1/0/+1 labels | Vertical position/height is the real amplitude on one fixed scale. Below-zero bars are negative amplitudes, not negative probabilities. |
| Percentage under a basis state | Its measurement probability aᵢ², rounded to 0.1 percentage point. |
| “Marked … success; completed iterations” | One iteration is oracle plus diffusion. At an odd step, the iteration count excludes that incomplete pair and probabilities still equal the preceding completed iteration. |
| “Stop at the peak” | Amplitude amplification rotates; applying more iterations indefinitely does not monotonically improve success. The local first peak for this toy is at two iterations. |

With θ=asin(1/√8), marked probability after k completed iterations is sin²((2k+1)θ):

| k | Exact marked success | Display |
|---|---|---|
| 0 | 1/8 | 12.5% |
| 1 | 25/32 | 78.1% |
| 2 | 121/128 | 94.5% |
| 3 | 169/512 | 33.0% |

The checker compares this independent formula at every supported step and marked index. It also checks that each oracle call preserves all probabilities. The showcase displays step 3 (negative target amplitude after the second oracle) and step 4 (second diffusion); later degradation is available as step 6.

**Simplified:** only an ideal oracle model. Knowing which bar to annotate is author knowledge, not an algorithm that first classically discovers the answer. Query complexity Θ(√N) versus classical Θ(N) for a unique unstructured marked item is an asymptotic theorem under the oracle model and bounded-error conventions, not an end-to-end database or hardware benchmark. Oracle synthesis, reversible checks, data access/loading, initialization, noise and readout cost are omitted. No interpolated non-normalized “quantum state” appears between the discrete gates.

## 5. Shor and RSA

R1 chapter 5, R4, R5. All integer values are directly checked.

| Label / equation | Basis and qualification |
|---|---|
| “Shor connects periods to factors” | Shor reduces suitable factoring instances to multiplicative order finding, with classical preprocessing/postprocessing and randomized choices. |
| N=15, a=2; gcd(a,N)=1 | gcd(2,15)=1, so multiplicative order exists. Deliberately tiny example. |
| “Find the period of aˣ mod N”; x=0…4; 1,2,4,8,1 | 2⁰,2¹,2²,2³,2⁴ mod 15. x is a nonnegative integer exponent. |
| `2⁴ mod 15 = 1 → period r = 4` | r is the least positive exponent giving 1. No earlier exponent 1,2,3 does so. |
| “r is even; 2^(r/2)=4 is not ±1 mod 15” | The favorable sufficient conditions for extracting nontrivial factors from this order. |
| `gcd(4 − 1,15)=3`, `gcd(4 + 1,15)=5` | Exact Euclidean gcd results. The product is 15. |
| “Other bases may require retries” | A random base can yield an unhelpful odd order or a^(r/2)≡−1 mod N. A nontrivial preprocessing gcd can also directly reveal a factor. This toy does not show the complete randomized algorithm. |
| Public key n=3233,e=17 | n=61×53. Both are distinct odd primes; gcd(17,3120)=1. |
| “Factor n”; φ(n)=3120 | For these primes, φ(n)=(61−1)(53−1)=60×52=3120. |
| Private exponent d=2753; `e·d ≡ 1 mod φ(n)` | 17×2753=46801=15×3120+1. This valid textbook private exponent allows RSA inversion. |
| “Knowing the prime factors lets us recover a private key” | Factoring the RSA modulus is sufficient to compute φ(n) (or λ(n)) and then an inverse of e. This is not a claim that every form of RSA inversion has been proved equivalent to factoring. |
| “Quantum order finding + classical arithmetic” | Describes Shor's hybrid logical structure. It does not mean the particular visible residue table was computed on real quantum hardware. |
| “Polynomial in log N in the ideal quantum model” | A proved efficient quantum algorithm measured in input bit length. Best known classical general factoring methods do not establish a proved classical superpolynomial lower bound. |
| “RSA scale requires large fault-tolerant machines” | Resource qualification: a large reliable implementation would require fault-tolerant quantum computation under the circuit/gate model. No hardware count, deadline, current benchmark or exact error threshold is asserted. |

**Simplified:** N=15 and RSA n=3233 are two different toys. Their easy classical arithmetic does not demonstrate a useful quantum advantage. No encryption implementation, key generation, padding, cryptographic protocol, QFT circuit, phase-estimation distribution, compiled Shor demo, real attack, or runtime estimate is delivered. The selected beat dot is editorial. Factoring's relevance does not mean symmetric encryption, hash functions, or all cryptography is defeated in the same way.

## 6. Decoherence and physical versus logical qubits

### Pure dephasing panel

R1, noise/channels chapter. Initial |+⟩ density matrix and model:

```text
ρ(τ) = 1/2 [[1, exp(−τ)], [exp(−τ), 1]],  τ = physical elapsed time / T₂
Bloch vector = [exp(−τ), 0, 0]
PZ(0) = PZ(1) = 1/2
PX(+) = (1 + exp(−τ))/2
purity Tr(ρ²) = (1 + exp(−2τ))/2
```

“Decoherence can erase relative phase”, “Coherence”, the shrinking vector and “X readout reveals phase loss” describe loss of off-diagonal coherence, observed through reduced interference contrast in the X basis. The phase here is lost from the reduced qubit description through dephasing, not a hidden phase pointer being measured or literally slowed down. Z populations remain 50/50 in this selected model. At τ=2, coherence≈0.135335 and P(+)=56.8% after rounding. τ=0 is pure |+⟩; τ→∞ is the maximally mixed state. At the supported maximum τ=4 coherence is small but still nonzero.

**Simplified:** exponential, memoryless phenomenology; no energy relaxation, frequency drift, noise spectroscopy, device-specific T₂, or hardware prediction. The displayed τ is dimensionless. When driven from `t`, three animation seconds correspond to one unit of τ by editorial convention. The 2D disk is a Bloch-vector projection, not a physical object. The visual amplitude is not a qubit “strength” or a proof that all types of noise leave populations unchanged.

### Repetition-code panel

R1, quantum-error-correction chapter. Arbitrary normalized unknown α,β are encoded coherently into α|000⟩+β|111⟩ using ideal operations and initially prepared auxiliaries. This is one logical state across three physical qubits; it does not clone the unknown state onto each physical qubit. The code diagnoses at most one X error using parity checks Z0Z1 and Z1Z2, which commute with the encoded logical information.

| Error / visible stage | Encoded basis words | Recorded check Z0Z1 | Recorded check Z1Z2 |
|---|---|---|---|
| None / encode | 000,111 | +1 | +1 |
| X on q0 (left) | 100,011 | −1 | +1 |
| X on q1 (middle, default) | 010,101 | −1 | −1 |
| X on q2 (right) | 001,110 | +1 | −1 |
| Recovery applies X to the indicated qubit | 000,111 again | Prior check record retained | Prior check record retained |

“Parity checks”, question marks before readout, “Recorded syndrome”, “Checks reveal the error location, not α or β”, and the return to the original equation all refer to this exact toy model. A logical qubit is a protected encoding, not synonymous with a fixed hardware count in general. Here three physical data qubits are chosen only because this is the simplest X-error repetition example.

**Simplified and explicit on screen:** corrects one X error, **not phase Z errors**, arbitrary noise or multiple bit flips. It cannot correct the dephasing in the other panel by itself. Check-measurement ancillas and their gates are omitted. Encoding, recovery, measurements and decoder are ideal. Full fault tolerance also protects the correction process and can need much larger overhead, with no universal physical-to-logical qubit ratio. The syndrome shown after recovery is a stored classical record, not freshly measured remaining error. These two panels introduce separate ideas; they do not constitute a demonstrated complete error-corrected computer.

## 7. Hardware families

| Title / labels / graphic | Basis | Deliberate limits |
|---|---|---|
| “Superconducting”; “Circuit levels”; “Microwave control”; capacitor and junction loop | R8. Selected quantized circuit energy levels act as a qubit; Josephson junctions provide nonlinearity; microwave fields are common controls. | Symbolic circuit, not a complete transmon schematic, wiring diagram, refrigerator, fabrication geometry or temperature claim. |
| “Trapped ions”; “Ion levels”; “Laser / microwave”; trap rails and three dots | R9. Electromagnetically confined ions encode qubits in internal levels; laser and/or microwave operations depend on the chosen encoding. | Three enlarged dots are illustrative. Motional modes, electrodes, vacuum, optical access and entangling-gate implementation are omitted. |
| “Photonics”; “Light modes”; “Optical networks”; two rails, splitter and photon | R10. Optical modes can encode qubits; interferometers and other components process them. | One illustrative path-mode encoding. Other encodings include polarization/time bins. The fixed photon is before the splitter; it is not an asserted definite path after a coherent beam splitter. Sources, detectors, loss and universal-gate resources are omitted. |
| “Neutral atoms”; “Atom levels”; “Optical tweezers”; four traps and dots | R11. Neutral atoms can be optically trapped, with qubits encoded in internal levels; tweezers are a representative architecture. | Four illustrative sites, not a performance/count claim. Rydberg-mediated interactions, addressing details and other neutral-atom architectures are omitted. |
| “No ranking”; “Symbols, not device blueprints”; “Controls and encodings vary” | These panels classify physical families, not maturity or measured quality. | No inference from the size or count of dots about fidelity, capacity, speed, temperature, cost or advantage. |

`t` changes control-marker width/size gently. That is editorial motion only; it neither simulates emitted energy nor compares gate rate. Real hardware has many implementation variants and additional components absent here.

## 8. Proven, suspected and absent speedups

**Evidence boundary June 2024; authored November 2026.** The date label is part of the image. “UNVERIFIED / 2026 status” means no current-source/benchmark verification was performed. The following are deliberately different claim types:

| Displayed badge / scope / claim | Basis and exact scope |
|---|---|
| PROVEN / oracle model / “Search: Θ(√N) oracle queries”; “Best classical: Θ(N) queries” | R2, R3 and R1. One marked item in an unstructured black-box problem, with bounded-error success. This is a proved quadratic query advantage. Full cost outside oracle calls is not claimed. |
| PROVEN / algorithm / “Factoring: polynomial in log N”; “Classical hardness remains unproved” | R4, R1. Polynomial-time quantum factoring is proved. A superpolynomial classical lower bound is not known within this evidence scope, so a proved exponential separation is not asserted. This does not deny trivial input-reading or other weak lower bounds. |
| PROVEN / algorithm / “Efficient Hamiltonian simulation”; “For specified models and precision” | R7. Efficient algorithms exist under local/sparse Hamiltonian and efficient-access assumptions, with cost depending on simulated time, norms/sparsity and accuracy. This does not prove efficient preparation of every input/ground state or useful advantage for all observables or chemical tasks. |
| SUSPECTED / task-specific / “Chemistry / optimization / ML”; “No general useful speedup established” | R12, qualified by R1/R7 algorithm assumptions. These are application areas with task-dependent proposals; broad useful end-to-end superiority over the best classical methods is not established as a general theorem. Some individual problems can have theoretical advantages under specified assumptions. The badge does not deny those results. |
| ABSENT / asymptotic / “Black-box parity: Θ(N) queries”; “A constant-factor saving is possible” | R6. Parity of N oracle bits has degree/approximate degree N, forcing at least N/2 quantum queries; exact pairwise algorithms can use ceil(N/2), versus N classical queries. Both are linear, so there is **no asymptotic query speedup**, while a constant factor may improve. This is not a lower bound for every structured representation of parity. |
| UNVERIFIED / 2026 status / “This is not a current benchmark”; “Refresh evidence before publication” | Audit boundary: no live evidence checked during this task. Do not use the author's date as a literature-review date. |
| “Not faster at every task; setup and readout costs matter” | Query lower bounds and end-to-end resource accounting. State preparation, oracle construction, fault tolerance, data loading and measurement can determine practical cost. | 

No “tries every answer and reads them all” claim, no universal exponential speedup, no assertion of efficient solutions to all NP-complete problems, no claim that Grover makes ordinary indexed lookup quadratic faster, and no forecast of when RSA can be broken. These exclusions describe the limits of the teaching claims, not an assessment of the current market.

## Review-frame labels and verification

[`showcase.json`](../../assets/qcomp/showcase.json) names each chosen state; [`parts.json`](../../assets/qcomp/parts.json) names the editorial part manipulations. The exact data supporting showcase percentages, basis words and factors is listed above. Titles like “outlined”, “exploded” and “pulled-out” describe image editing operations, not scientific processes.

The Node checker verifies normalization, analytic Grover rotations, exact toy arithmetic, dephasing positivity, all four repetition-code syndromes, literal frame-list agreement, and Canvas/part contracts. Source identities and pass/fail history live in [`CHECKS-QCOMP.md`](CHECKS-QCOMP.md). None of these checks is a watched render or a substitute for updated scientific evidence where a claim is time-sensitive.

<!-- LABEL INVENTORY -->


## Literal labels from checked asset variants

These are literal strings drawn in the numerical/state variant checks. Each group is governed by the corresponding claim section above. Parameter-dependent numbers, phase angles and percentages follow its formulas; selected showcase values are also exercised by the scene checks. The receipt additionally retains review-overlay/debug strings in its combined label inventory.

### qcompBitQubit

```text
0
A bit and a qubit
A superposition carries phase, as well as probabilities.
Before readout: P(0) 75.0%; P(1) 25.0%
Input needs correction
Known classical bit
One readout yields 0 or 1
P(0)  0.0%
P(0)  100.0%
P(0)  75.0%
P(1)  0.0%
P(1)  100.0%
P(1)  25.0%
Probabilities are |α|² and |β|²; they sum to 1.
Pure qubit
Qubit after readout
Readout shown in the computational (Z) basis
Relative phase: 0°
Relative phase: 180°
Relative phase: n/a
Selected example: read 1
That selected outcome has zero probability in this state.
|ψ⟩ = |1⟩
|ψ⟩ = α|0⟩ + β|1⟩
```

### qcompGates

```text
CNOT
CNOT: top wire is the control; bottom wire is the target.
Control 0: target stays
Control 1: flip target
Four separate circuits • left to right • ideal operations
Gates change amplitudes
H
H undoes H
P(0) = P(1) = 50%
Reverse the |1⟩ sign
Same Z probabilities
Swap amplitudes
X
Z
|+⟩
|00⟩
|0⟩
|10⟩
|11⟩
|1⟩
|±⟩ = (|0⟩ ± |1⟩)/√2
|−⟩
```

### qcompBell

```text
00   100.0%
00   50.0%
01   0.0%
10   0.0%
10   50.0%
11   0.0%
11   50.0%
After CNOT
After H
Both qubits start in the definite state |0⟩.
Build a Bell pair
H
Joint Z probabilities after ideal coherent preparation.
Only q0 is in superposition; q1 is still |0⟩.
Random local bits; matching Z results; no instant messaging.
Start
Start |00⟩ → H on q0 → CNOT, controlled by q0
q0  |0⟩
q1  |0⟩
|ψ⟩ = (|00⟩ + |10⟩)/√2
|ψ⟩ = (|00⟩ + |11⟩)/√2
|ψ⟩ = |00⟩
```

### qcompGrover

```text
+1
0
0 / 6   Prepare equal amplitudes
0.8%
000
001
010
011
1 / 6   Oracle: flip the marked sign
100
101
110
111
12.5%
2 / 6   Diffusion: reflect about the mean
3 / 6   Oracle: flip the marked sign
3.1%
33%
4 / 6   Diffusion: reflect about the mean
5 / 6   Oracle: flip the marked sign
6 / 6   Diffusion: reflect about the mean
78.1%
9.6%
94.5%
Grover search: eight possibilities
Marked 101: 12.5% success; completed iterations: 0
Marked 101: 33.0% success; completed iterations: 3
Marked 101: 78.1% success; completed iterations: 1
Marked 101: 94.5% success; completed iterations: 2
One marked answer • ideal oracle model
Signed amplitudes; chance = amplitude². Stop at the peak.
−1
```

### qcompShor

```text
1
2
2⁴ mod 15 = 1 → period r = 4
4
61 × 53
8
A favorable toy choice; other bases may require retries.
Factor n
Find the period of aˣ mod N
Knowing the prime factors lets us recover a private key
Polynomial in log N in the ideal quantum model.
Private exponent
Public key
RSA scale requires large fault-tolerant machines.
Shor connects periods to factors
Shor: quantum order finding + classical arithmetic
Tiny textbook RSA; no practical attack or runtime shown.
Why factoring matters for RSA
Worked toy: N = 15, a = 2, with gcd(a, N) = 1
d = 2753
e = 17
e·d ≡ 1 mod φ(n)
gcd(4 + 1, 15) = 5
gcd(4 − 1, 15) = 3
n = 3233
r is even; 2^(r/2) = 4 is not ±1 mod 15.
x = 0
x = 1
x = 2
x = 3
x = 4
φ(n) = 3120
```

### qcompErrorCorrection

```text
0: Encode
1: An X error occurs
1: No error in this example
2: Read syndrome
3: Apply recovery
Bloch-vector projection
Checks reveal the error location, not α or β.
Coherence shrinks; Z populations stay 50/50 here.
Coherence: 0.018
Coherence: 0.135
Coherence: 1.000
Corrects one X error; phase (Z) errors are unprotected.
Decoherence can erase relative phase
Not read yet
One encoded state, not three copies
One logical qubit, three physical qubits
P(+)  100.0%
P(+)  50.9%
P(+)  56.8%
P(0)  50.0%
Parity checks
Pure dephasing of |+⟩ • simplified exponential model
Recorded syndrome
The same unknown α and β are preserved.
Toy repetition code • protect against one bit-flip (X) error
X
X readout reveals phase loss
Z readout: P(0) = P(1)
Z0Z1 = +1
Z0Z1 = ?
Z0Z1 = −1
Z1Z2 = +1
Z1Z2 = ?
Z1Z2 = −1
physical
q0
q1
q2
|ψ encoded⟩ = α|000⟩ + β|111⟩
|ψ encoded⟩ = α|001⟩ + β|110⟩
|ψ encoded⟩ = α|010⟩ + β|101⟩
|ψ encoded⟩ = α|100⟩ + β|011⟩
τ = t / T₂ = 0.00
τ = t / T₂ = 2.00
τ = t / T₂ = 4.00
```

### qcompHardware

```text
Atom levels
Circuit levels
Four ways to build qubits
Ion levels
Laser / microwave
Light modes
Microwave control
Neutral atoms
Optical networks
Optical tweezers
Photonics
Representative encodings and controls • no ranking
Superconducting
Symbols, not device blueprints. Controls and encodings vary.
Trapped ions
```

### qcompSpeedups

```text
2026 status
A constant-factor saving is possible
ABSENT
Best classical: Θ(N) queries
Black-box parity: Θ(N) queries
Chemistry / optimization / ML
Classical hardness remains unproved
Efficient Hamiltonian simulation
Evidence cutoff: June 2024 • authored November 2026
Factoring: polynomial in log N
For specified models and precision
No general useful speedup established
Not faster at every task; setup and readout costs matter.
PROVEN
Quantum speedups: qualify the claim
Refresh evidence before publication
SUSPECTED
Search: Θ(√N) oracle queries
This is not a current benchmark
UNVERIFIED
algorithm
asymptotic
oracle model
task-specific
```
