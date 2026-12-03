# Quantum theory: claims, equations and simplifications

Prepared 26 November 2026 for source and render review. This records the basis for the eight quantum assets and their 16 showcase states. It is not a record of artistic approval or new experimental evidence. `ASSETS-QUANTUM.md` specifies calls, bounds and parts. Exact text commands for every showcase state are included in the final `quantum-check` receipt referenced by `REPORT.md`.

**Offline basis:** the brief prohibits network access. No source was fetched, no external edition or page was checked, and no quotations are reproduced. The references below identify standard treatments from existing knowledge; they are not claims of a fresh literature search. Local numerical and command checks independently verify the stated formulas, boundary conditions and limits within these models. A future sourced lesson can add page-specific citations after consultation of the originals.

## Reference key

- **QM:** Griffiths & Schroeter, *Introduction to Quantum Mechanics*, 3rd edition (2018): statistical interpretation, stationary states, harmonic oscillator, infinite well, rectangular potentials and spin.
- **QI:** Nielsen & Chuang, *Quantum Computation and Quantum Information*, 10th anniversary edition (2010): pure qubits, projective measurement, entanglement, reduced states and local operations.
- **SPIN:** Sakurai & Napolitano, *Modern Quantum Mechanics*: Stern–Gerlach preparation, sequential spin measurements and angular momentum. Edition/page not asserted.
- **PHOTO:** Einstein's photoelectric relation and standard university modern-physics treatments of the photoelectric effect; e.g. Young & Freedman, *University Physics with Modern Physics*. No real-material work-function table is used.
- **MEAS:** Schlosshauer, *Decoherence and the Quantum-to-Classical Transition* (2007), for environmental decoherence, measurement and interpretive limits; QM and QI for the operational Born rule and textbook projection rule.
- **EVERETT:** Everett, “Relative State” formulation of quantum mechanics (1957), for unitary relative-state accounts. Later many-worlds/decoherence descriptions are a schematic interpretive framing, not an experimentally observed branch geometry.
- **BOHM:** Bohm's 1952 hidden-variable formulation, for guided configurations and agreement with standard predictions in quantum equilibrium. No trajectory is computed here.
- **CONSTANTS:** SI defining h = 6.62607015×10⁻³⁴ J s and elementary charge e = 1.602176634×10⁻¹⁹ C; ħ = h/(2π). The electron mass is **approximately** 9.1093837×10⁻³¹ kg, a rounded adopted constant, not asserted as a newly verified best-fit value.

## Shared visual claims and limitations

| Element | Basis and meaning | Deliberate simplification |
|---|---|---|
| Navy ground, teal/blue structures and complex components, amber probability/energy, coral emphasis | Style conventions from `FLAT.C` | Colors are not physical colors, wave frequencies, temperatures or probabilities. Only explicitly labelled quantities encode values. |
| Titles, panel names, axes and labels | Identify the named mathematical objects or experimental roles | Diagram positions do not generally encode real distances. State/record symbols and glyphs are not photographs of quantum objects. |
| `p` reveals, fade/build, highlighted scopes, ambient motes | Presentation states | They do not alter or interpolate a physical parameter. An incomplete curve during build is not an incomplete wavefunction. |
| `t` motion | Precisely described below per piece | Only wavefunction global phase uses model time. Schematic beam/record icons are not calibrated propagation or detection timing. |
| % labels and bars | Computed probabilities, rounded to 0.1%; bars use unrounded probability | Display rounding can conceal a very small probability. Counts are not experimentally acquired sample frequencies. |
| ψ, Re ψ, Im ψ, \|ψ\|², ħ, Φ, f₀, V₀, E₁, Kmax, ℓ | Standard mathematical notation; Kmax denotes maximum emitted-electron kinetic energy | Plain-text formulas and full-size glyphs replace typeset fractions/subscripts in some labels. Browser font/glyph appearance remains unverified. |
| “outlined”, “exploded”, “pulled out”, debug IDs | Editor review labels | These expose movable diagram parts. Exploding a wave or apparatus does not describe a physical disassembly or quantum process. |

All native labels are authored at least 36 px on the 1280×720 design plane. Reduced views and diagnostic debug overlays can produce smaller screen text. Parts transforms deliberately let an author make unphysical arrangements; those edits do not change the mathematical model.

## Wavefunction — frames 0–1

| On-screen label, shape or motion | Claim and basis | Scope / simplification |
|---|---|---|
| “Wavefunction → probability”; “ψ”; “Re ψ”; “Im ψ”; “\|ψ\|²”; “Probability density” | The Born position density is modulus squared of a normalized complex wavefunction. QM. The real and imaginary parts add in quadrature, not arithmetically. | The plot uses dimensionless coordinate u. Its ψ denotes the normalized amplitude in u: √σ ψphysical on the line or √L ψphysical in the box. Probability in physical x is the same interval integral after changing variables. |
| “Gaussian ground state; coordinate u = x/σ”; smooth bell-shaped density | `ρ(u)=exp(−u²/2)/√(2π)`, with amplitude `(2π)^(−1/4) exp(−u²/4) exp(−it)`. This is a harmonic-oscillator ground state with position standard deviation σ. QM. | The confining oscillator potential is not drawn. The line state is not a free particle packet and therefore is not shown spreading. `t` is a dimensionless phase clock, equivalent to Eground×physical time/ħ. |
| Real/imaginary curves change with `t`, density does not | Global phase drops out of \|ψ\|² for a stationary eigenstate. QM. | One animation second is one model phase unit, not an asserted laboratory timescale. Plot heights are not energies or particle tracks. |
| “Stationary density; total area = 1; tails extend off-screen.”; ticks −4, 4 | Normalization is over the whole real line. Tails outside ±4σ have nonzero, small probability. | The visible chart is cropped without renormalizing the distribution. Interval calculation uses bounded Simpson quadrature, with external query bounds clamped to ±12σ. |
| “Infinite box: n = 2; coordinate u = x/L”; two walls; endpoint zeros | `ψ_n(u)=√2 sin(nπu) exp(−in²t)`, 0≤u≤1, zero outside. Density `2 sin²(nπu)`. QM. | Ideal infinite walls, one dimension, one eigenstate n=1…4. The box's t is E₁×physical time/ħ. This is not the square of the real component at an arbitrary phase. |
| “Area gives chance; ψ = 0 at both infinite walls.”; shaded interval | `P(a≤u≤b)=∫a^b ρ(u)du`. Exact box antiderivative `u−sin(2nπu)/(2nπ)`. QM. | Shading is an integration region, not a detected spread-out particle or a “fraction of the particle”. |
| “Shaded area = 68.3%” on line; “14.9%” in n=2 box | Defaults: line −1…1 ⇒ 0.682689492137; box .35… .65 ⇒ 0.148634654272. | Both numbers are calculated then rounded. Amplitude and density have independent vertical drawing scales. |

Checks: normalized Gaussian integral, central interval, `re²+im²=density`; all n=1…4 box norms and nodes. The first check's box expected value had a wrong trigonometric argument; the implementation was correct. That failed receipt remains preserved.

## Superposition and measurement — frames 2–3

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| `|ψ⟩ = cos(θ/2)|0⟩ + exp(iφ) sin(θ/2)|1⟩`; “Prepared amplitudes”, |0⟩, |1⟩, magnitude bars, “Phase φ”, θ | A normalized pure two-state family: coefficient magnitudes a=cos(θ/2), b=sin(θ/2); φ is relative phase. QI. | Magnitude bars are nonnegative magnitudes; phase has its own label. This does not represent a classical mixture or literal two objects. A global phase is omitted because measurement probabilities do not depend on it. |
| “Z basis”, “Born probabilities”, results |0⟩/|1⟩, 50.0%/50.0% | Z probabilities are cos²(θ/2) and sin²(θ/2). Default θ=π/2 gives equal chances. QI. | Ideal projective measurement, pure state, no detector noise. |
| “X basis”, results |+⟩/|−⟩, 100.0%/0.0% | `|±⟩=(|0⟩±|1⟩)/√2`; `P(+)=½[1+sinθ cosφ]`, `P(−)=1−P(+)`. Default φ=0, θ=π/2 prepares |+⟩. QI. | X and Z are abstract orthonormal measurement bases, not necessarily spatial coordinates. Only these two bases are implemented. |
| “No result yet”; “One selected result”; “Recorded …”; “Bars: prior chances” | One record can be shown alongside probabilities assigned before measurement. QI, MEAS. | Caller selects the pictured outcome; there is no sampled stochastic collapse. Impossible endpoint selections are remapped to the certain allowed outcome. The right bars never claim to display postmeasurement chances. |
| “Phase matters in X”; “A coherent superposition retains relative phase.” | Off-diagonal coherence in the Z basis matters for measurements in other bases. A 50:50 incoherent Z mixture gives 50:50 in X, unlike the default pure |+⟩ state. QI. | A density-matrix mixture is discussed in the guide but not drawn as another calculated state. At θ=0 or π the caption changes to “At a pole, this is a single Z-basis state.” No physical relative phase exists between a nonzero and zero amplitude. |
| “Ideal measurement; displayed result selected by caller.”; moving center dot | Discloses the display mechanism | The dot is presentation emphasis, not information physically traversing an instrument or a state turning into a classical bead. |

Checks: Z/X default probabilities, phase π and π/2, normalized probabilities, and impossible endpoint results.

## Stern–Gerlach — frames 4–5

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Spin: Stern–Gerlach splitting”; “Spin ½: two projections along the chosen axis”; ±ħ/2 | A spin-½ observable along an axis has two eigenvalues. SPIN, QM. | An ideal effective spin-½ neutral-atom beam is used. The historical silver atom experiment measures magnetic-moment/angular-momentum structure; detailed atomic and hyperfine physics is omitted. This is not an electron-beam deflection calculation. |
| “Atom beam”; “Unpolarized”; 50.0% in both channels | An unpolarized spin-½ ensemble has equal probabilities along any axis. SPIN. | Markers symbolize an ensemble. Two visible markers do not mean an individual atom splits into two atoms. Marker density and size are uncalibrated. |
| “Prepared +z”; “Measure Sz”; + channel 100.0%, − channel 0.0% | Repeating an ideal measurement along z for a prepared +z state is certain. SPIN. | The prepared state is an input, not a complete depicted preparation apparatus. The zero channel is retained as a dashed reference, without a travelling atom. |
| “Measure Sx”; prepared +z gives 50.0% each | Orthogonal spin bases have squared overlaps ½. SPIN. | The axis option changes the mathematical analyzer basis. The fixed drawing is a channel schematic rather than a physically rotated magnet. |
| Pole shapes, gap arrows, “Uneven B field”, separated channels | A magnetic-field gradient couples to the magnetic moment and resolves projections in Stern–Gerlach analysis. SPIN. | Pole geometry, field-arrow widths and channel trajectories are schematic. No field equation is solved, no force calibrated, no pole polarity or magnetic-moment sign assigned to screen up/down. |
| “Intrinsic angular momentum; no spinning ball model.” | Spin is an intrinsic quantum property, not the classical rotation of an extended ball. QM. | The atom marker is only a position symbol. |
| “Neutral atoms; channel paths and speeds are schematic.” | Explicit scope note | Paths are not real trajectories for a specified gradient, atom mass or flight time. |

Checks: unpolarized, repeated z, and orthogonal x cases. The intended visual lesson is the discrete channels and basis dependence.

## Entanglement — frames 6–7

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Entanglement: correlated, locally random”; “Spin singlet”; “Singlet” source | Preparation is `(|+−⟩−|−+⟩)/√2`. QI, QM. | This preparation is assumed, not certified by merely observing same-axis opposite outcomes. Source icon and arrows indicate distribution of pair members, not instructions carried by hidden classical labels. |
| “Alice: fixed axis”; “Bob: chosen axis”; analyzer angle | θ is relative analyzer angle, here 0° or 90°. | Only angle difference matters for the rotationally invariant singlet. Spatial distance, laboratory timing and losses are not modeled. |
| Local +/− 50%; “Cannot choose result” | Each reduced spin state is I/2, with equal local outcomes on every axis. QI. Neither party chooses the outcome of a standard local measurement. | Mathematical ensemble predictions; finite experimental samples fluctuate. The bars are not a particular observed run. |
| “Joint chances”; ++, +−, −+, −− bars and percentages | `P(++ )=P(−−)=(1−cosθ)/4`; `P(+−)=P(−+)=(1+cosθ)/4`. QI, QM. | Joint table is a global theoretical description. The table's presence on an explanatory screen does not grant either observer instant access to it. |
| 0°: 0%,50%,50%,0%; 90°: 25% each | Same axes are perfectly anticorrelated; perpendicular axes have zero correlation. | “Correlated” in the topic title refers to the entangled family's angle-dependent joint statistics, not nonzero correlation for every axis pair. |
| “Bob’s axis changes joint chances; Alice still sees 50:50.” | Sum either partner's result from the joint distribution and the other marginal is ½, independent of θ. QI. More generally, local trace-preserving operations cannot change the remote reduced state. | No selection/postselection information is given to Alice. Conditional subensembles require communicating which trials to keep. |
| “Compare later”; “Compare records by ordinary signals (≤ c).”; moving arrow marker | Actual record comparison uses ordinary causal communication, which cannot transmit usable information faster than c. QI and special relativity. | Arrow length and travel duration are not a laboratory speed. There is no arrow representing instantaneous collapse transmission. |

Checks: all integer angles 0…180°, every joint norm and both marginals; endpoints and perpendicular axes. Bell nonlocality, Bell-inequality violations and their experimental loopholes are not demonstrated by this asset.

## Tunnelling — frames 8–9

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Tunnelling through a barrier”; “E < V₀”; barrier outline and E line | A stationary particle incident on a finite rectangular potential can transmit despite E below its height. QM. | Potential is V₀ inside 0<x<a, zero outside. Single particle, elastic nonrelativistic scattering, same mass and outside potential on both sides. No packet trajectory. |
| Width label in ℓ; “ℓ = ħ/√(2mV₀)” | Define dimensionless x=xphysical/ℓ, d=a/ℓ, r=E/V₀. Then k=√r and κ=√(1−r). QM. | No numerical material mass or barrier height is implied. The drawing refits the x window to −6…d+6 for each width. |
| “R = …”; “T = …” | `T=[1+sinh²(κd)/(4r(1−r))]⁻¹`, `R=1−T`. QM. | These are reflected/transmitted probability-current ratios, not probabilities integrated over an unnormalizable stationary wave. Equal external k values make transmitted amplitude squared equal T. |
| “Re ψ”; “Incident + reflected”; “Transmitted”; wave shape inside | A continuous complex wave and its derivative are matched at both finite potential steps. QM. | The finite-barrier interior contains both decaying and growing exponential terms. It is not replaced by a lone exponential that would violate the second boundary condition. |
| Oscillating real wave under `t`; “Stationary state”; “height is amplitude” | Multiply the entire matched spatial wave by `exp(−irt)`, with t=V₀×physical time/ħ. Density and flux coefficients remain stationary. | Neither upper E/V diagram nor lower Re ψ is a time-resolved position track. The two panels' vertical scales have different meanings. |
| “Transmitted particles keep the same total energy” | Elastic scattering conserves total E; the potentials are equal on both exterior sides. QM. | There is no borrowing of energy, climbing over the barrier, classical acceleration path inside it or superluminal timing claim. |

Construction used in code, before setting incident amplitude phase to one:

```text
ψright = sqrt(T) exp[ik(x−d)]
ψinside = sqrt(T) [cosh κ(d−x) − i(k/κ) sinh κ(d−x)]
A = sqrt(T) [cosh κd + (i/2)(κ/k−k/κ) sinh κd]
B = −(i/2) sqrt(T) (k/κ+κ/k) sinh κd
ψleft = A exp(ikx) + B exp(−ikx)
```

Divide all regions by A (whose magnitude is 1), then apply the time phase. Checks verify T+R, transmitted density, continuity and derivative matching at both steps, and decreasing T with increasing width. No exponentially scaled visual envelope is substituted for this solution.

## Quantised box energy — frames 10–11

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Quantised energy: a particle in a box”; `Eₙ = n²h²/(8mL²), n=1,2,3,…` | Infinite-well boundary conditions give discrete energy eigenvalues. QM. | One-dimensional nonrelativistic electron, with an ideal zero-potential interior. |
| n=1,2,3,4; 1 E₁,4 E₁,9 E₁,16 E₁; “Linear energy scale” | Energy ratios are 1:4:9:16. Vertical coordinate is `550−21n²`, so adjacent gaps grow in proportion to the energy differences. | Plot uses E/E₁, so changing L changes numerical energies without changing relative y positions. Four displayed levels are not the whole spectrum. |
| “0: no state”; dashed zero baseline | There is no nontrivial n=0 wavefunction satisfying both infinite-wall conditions. Ground energy is positive. QM. | Not a universal claim that quantum systems cannot have zero energy; energy zeros are convention-dependent. |
| “Selected n”; “Re ψₙ (scaled)”; two walls and n half-waves | Selected eigenfunction is proportional to sin(nπx/L), with phase exp(−in²t). QM. | Thumbnail amplitude is scaled independently from the energy plot. It is not a string, a charge density curve or an electron orbit. |
| L in nm; E in eV | For an electron and L=1 nm, E₁≈0.376030162 eV; n=3 gives ≈3.38427146 eV, displayed 3.384 eV. CONSTANTS, QM. | Electron mass is rounded; no high precision is claimed beyond the displayed three decimals. |
| “Electron; infinite walls; wave is not a physical bend.” | States the particle and idealization | Real confining barriers are finite; boundary leakage, degeneracy in higher dimensions, interactions and driven transitions are omitted. |

Checks: ground-state energy, ninefold n=3 ratio, fourfold decrease on doubling L, and normalized wavefunction/node checks in the companion wavefunction asset.

## Photoelectric effect — frames 12–13

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Photoelectric effect: frequency first”; `f₀ = Φ/h`; `Kmax = hf − Φ` | One photon contributes hf; escaping from the ideal surface requires the work function Φ. Maximum excess kinetic energy is hf−Φ. PHOTO. | Weak, monochromatic, single-photon regime. Intense multiphoton or strong-field emission is outside the model. The note explicitly says “Single-photon model.” |
| “Below threshold”; f=.80 f₀; “Metal”; “None emitted”; hf<Φ | Below threshold, increasing single-photon intensity cannot supply the missing energy per photon. PHOTO. | Absorbed photons may deposit heat; no below-threshold electron is drawn. Thermal emission, surface inhomogeneity and multiphoton effects are not included. |
| “Above threshold”; f=1.40 f₀; “Electrons”; blue outward marks | Above threshold, photoelectrons can escape. PHOTO. | Symbolic electron marks show availability of emission, not 100% measured quantum efficiency or the full kinetic-energy distribution. Kmax is a maximum, not the speed of every pictured electron. |
| “Intensity ×3”, “Intensity ×1”; more photon/electron icons at higher above-threshold setting | At a fixed frequency, higher intensity gives greater photon flux and can increase photoelectron rate without changing Kmax. PHOTO. | Multipliers are qualitative per-panel settings, rounded/clamped to integer 1…3. Each frequency has its own reference; counts do not compare absolute intensity or photon flux across unequal frequencies. Real photon number flux is I/(hf). Icon count, length, size, straight guides and three-second presentation cycle are not calibrated physical data. |
| “Kmax 0.92 eV” in both review states | Φ=2.30 eV, f=1.4 f₀ ⇒ hf=3.22 eV, Kmax=.92 eV, independent of the changed above-threshold intensity. | The work function is a chosen example, **not a claim about a named metal**. |
| “Same surface: Φ = 2.30 eV; f₀ ≈ 556 THz” | Identical surface Φ in both panels; f₀=Φ/h using h in eV s. CONSTANTS. | Rounded to nearest THz. Panels do not depict a full vacuum apparatus, collector or stopping-voltage measurement. |
| “Fixed f: intensity adds flux.” | Names the held-fixed variable | Changing frequency at fixed intensity would also change photon flux; that comparison is not quantified by these icon counts. |

At the exact threshold the solver returns Kmax=0 and `emits:false` for **positive-energy** escape. Drawn panels intentionally stay strictly below/above threshold. Below threshold it returns `kineticEV:null`, avoiding a fictitious negative outgoing kinetic energy. Tests check these distinctions and the default numeric values.

## Interpretations — frames 14–15

| On-screen element | Claim and basis | Scope / simplification |
|---|---|---|
| “Interpretations, side by side”; “Different accounts of measurement — not settled science” | The cards are interpretive accounts of the same ordinary measurement setup. MEAS, EVERETT, BOHM. | They are not three experimentally observed mechanisms or an exhaustive list. No one card is labeled correct. |
| “Copenhagen”; “Collapse rule: one result.”; “Textbook view”; before two dashed alternatives, after one record | Textbook projection-rule language keeps one recorded outcome. QM, MEAS. | “Copenhagen” is a family of historically diverse positions. The card is expressly textbook shorthand, not a unique mechanistic theory or objective-collapse model. It does not specify a physical collapse speed. |
| “Many-worlds”; “Unitary law; both branches.”; “Decohered”; two after branches, one underlined | Everett-style unitary description preserves correlated alternatives; decoherence suppresses their accessible interference. EVERETT, MEAS. | Branch lines are symbolic observer-record components, not worlds in ordinary space. The underline identifies a pictured observer branch and never deletes the other. The number and geometry of realistic branches and the derivation of Born weights are not resolved here. |
| “Pilot wave”; “Guiding wave; one position.”; “Equilibrium”; two wave channels, one amber point | Bohmian mechanics adds an actual configuration guided by the wave; quantum equilibrium recovers the ordinary Born statistics. BOHM. | Here a point denotes a single schematic configuration/record position; a real many-particle state has a configuration. The lines are wave alternatives, **not computed paths**, and the point is not a photograph of a hidden variable. No hidden-variable nonequilibrium signalling model is asserted. |
| ψ, record 0 or 1, before/after options | Labels one two-alternative measurement example | No Born weights or collapse dynamics are drawn; the caller chooses the illustrative record. Before-stage records are alternatives, not two completed observed outcomes. |
| “Symbolic records; matching Born predictions in this setup.” | Under their ordinary assumptions, these accounts reproduce the standard measurement statistics of this setup. QM/QI, MEAS, BOHM. | Not a claim that every modification, interpretation or nonequilibrium theory is identical in all experiments. Decoherence alone does not settle the measurement problem. |

The interpretation asset has a deliberately limited scope: a reusable conceptual comparison, not a quantum solver or a verdict on an unresolved foundational question.

## Acceptance limits

Numerical checks establish the authored model equations, not the validity of an unmodeled experimental apparatus. Command checks establish callable APIs, finite geometry and reproducibility under a Canvas2D mock. Approximate font metrics catch obvious overlaps but cannot prove real-font appearance. No browser render, watched playback, new source consultation or external review occurred. The final report keeps these open gates explicit.
