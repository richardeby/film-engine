# Physics2: labels, claims and simplifications

For Claude's review, 26 November 2026. Scene: `scenes/_assets-physics2.js`; pieces: `explain/pieces/physics2/`.
This is a source-basis record in the style of `FACTS.md`, not a report of visual acceptance.

**Offline basis:** the brief prohibits network access. References below identify standard textbook treatments;
no live edition, page, quote or external table was retrieved in this run. No verbatim external passages are used.
Equations and displayed default results are checked locally. External bibliography/precision review remains open,
especially if these schematic assets are expanded into a quantitative lesson beyond the limits below.

## Source key

- **SR:** Taylor & Wheeler, *Spacetime Physics*, 2nd ed. (1992): light clocks, proper time, Lorentz transformations,
  invariant mass and energy. Also the special-relativity treatment in standard university physics texts.
- **GR:** Hartle, *Gravity: An Introduction to Einstein's General Relativity* (2003): spacetime geometry, geodesics,
  weak-field clock rates. A warped coordinate grid by itself is not proof of intrinsic curvature.
- **GPS:** Neil Ashby, “Relativity in the Global Positioning System,” *Living Reviews in Relativity* 6, 1 (2003):
  gravitational and kinematic frequency shifts, nominal roughly +38 μs/day net, and additional GPS corrections.
- **QM:** Griffiths & Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (2018): statistical interpretation,
  standard deviations, uncertainty, Gaussian states, stationary states and hydrogen.
- **SLIT:** Feynman, Leighton & Sands, *The Feynman Lectures on Physics*, Vol. III, introductory interference and
  which-path discussion; QM's amplitude/probability rules. Partial tagging follows the inner product of detector states.
- **THERM:** Schroeder, *An Introduction to Thermal Physics* (2000): temperature/equilibrium, first and second laws,
  multiplicity and Boltzmann entropy, heat engines, Carnot bound and low-temperature entropy.
- **QI:** Nielsen & Chuang, *Quantum Computation and Quantum Information* (10th anniversary ed., 2010): qubit states,
  Bloch sphere, projective measurement and Born probabilities.
- **CAT:** Schrödinger's 1935 cat thought experiment, discussed in quantum-mechanics measurement/decoherence treatments;
  Schlosshauer, *Decoherence and the Quantum-to-Classical Transition* (2007), for environmental decoherence and its limits.
- **SI:** SI defining constants: c=299792458 m/s; h=6.62607015e−34 J s; elementary charge e=1.602176634e−19 C, all exact.
  Thus hc/e = 1.2398419843320026e−6 eV m to the precision used here.

## Conventions for every asset

- Dark navy ground, teal/blue structures, amber energy, coral highlight and pale labels are **color conventions**.
  They are not measured colors, temperatures, wavelengths, material properties or probability values unless a number says so.
- Construction p, eased entrances, overshoot, highlight colors, callout breathing and ambient motes are presentation effects.
  They are not physical dynamics. Numeric results never count up from fictitious intermediate values.
- Titles name topics; leader lines identify the exact diagram element described. Text values depend on the documented options;
  the formulas below are the basis for every allowed numeric label, not just the showcase defaults.
- Unless explicitly stated otherwise, dimensions, speeds, arrow lengths, atom/particle sizes and energy-bar counts are
  **schematic, not to scale**. Diagrams may be scaled by a view; this does not alter the underlying physical values.
- Unicode subscripts or joined words such as `Sconfig`, `ΔSisolated`, `Eupper`, `Elower`, `Eγ`, `QH`, `QC`, `TH`, `TC`,
  `kB` denote the named quantities, not products of their letters. `e+13` in a numeric readout means ×10^13.
- The exact displayed text of all showcase frames is also retained in each validation receipt's `labels` array.

## Special relativity — frames 0–2

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “A light clock: time dilation”; “Clock's rest frame”; “Lab frame: moving clock” | Two inertial descriptions of one transverse light clock. SR. | Two diagram panels are coordinate descriptions, not two independent clocks or simultaneous split-screen photographs. |
| “Two descriptions of the same emission and return”; “vertical light path”; “longer light path” | Light travels vertically between mirrors at rest; in the lab the moving mirrors are met by diagonal segments. Constant c in both frames gives longer lab travel time. SR. | Constant inertial velocity; transverse mirror separation stays fixed. Paths include guides for the complete trip. |
| Mirror positions and photon | For gap h, lab return time is 2hγ/c; lab displacement is 2hβγ. Photon x follows the moving mirrors, while y makes one transverse up/down cycle. | Diagram uses h=120 design units and two animation seconds per rest cycle. Corresponding phase fractions are equal fractions of different coordinate durations. Repeating animation resets the diagram after each trip. |
| “Δt = γ Δτ”; “γ = 1 / √(1 − β²)”; “β = v/c”; “c is unchanged” | Δτ is proper time between emission and return at the same rest-frame position; Δt is lab coordinate time. β=.6 ⇒ γ=1.25. SR. | No acceleration or reunion story. The caption explicitly states animation is slowed. |
| “T₀: rest round trip”; “Δτ / T₀”; “Δt / T₀” | Normalized elapsed readouts are u and γu for phase u. At the return, they are 1 and 1.25 for β=.6. | Both panels depict corresponding events; their animation phases are synchronized but their coordinate times are not equal. For intermediate events the rest coordinate time is used; Δτ labels the clock's rest-frame time along the mirror worldline. |
| “Length contraction”; “Only the direction parallel to relative motion contracts”; “rest length L₀”; “lab length L”; “L = L₀ / γ” | Proper rod length L0 is measured at rest. A lab measures moving endpoints at one lab time: L=L0√(1−β²). At .6c, 10 m becomes 8 m. SR. | The rod is parallel to motion. Both bars have the same scale and transverse thickness; this is a measured comparison, not changing an object's own rest length. |
| “Both lab endpoints measured at one time”; “Measured length; this is not a photograph...” | Relativity of simultaneity enters the length measurement. Finite light travel time makes optical appearances different. SR. | No optical ray tracing or Terrell rotation; the motion arrow gives direction only, omitted for β=0. |

Derivation check: `(c Δt/2)^2 = h² + (v Δt/2)^2`, whereas `c Δτ/2=h`. Dividing gives γ.
This constrains the drawn path geometry rather than merely attaching a relativistic formula to an arbitrary zigzag.

## Rest energy — frame 3

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Mass and rest energy”; “E₀ = mc²”; c value | Rest energy of a system is invariant mass × c². SR, SI. | E0 explicitly distinguishes rest energy from total lab energy γmc² of a moving object. |
| “1 g = 0.001 kg”; equivalence sign; “rest energy”; J and kWh readouts | `.001*(299792458)^2 = 89875517873681.77 J`; divide by 3,600,000 J/kWh for approximately 24,965,421.63 kWh. | Rounded display `8.988e+13 J`, `2.497e+7 kWh`; numbers are equivalences, not a claimed power or practical yield. |
| Teal mass block and five amber bars with moving highlights | A visual relationship between mass and energy. | No internal atomic structure, packet count, release rate or conversion device is implied. The central ≡ avoids depicting a spontaneous conversion process. |
| “Equivalent energy; ordinary reactions release only a fraction.” | Chemical/nuclear energy changes correspond to differences in the participating systems' rest masses; ordinary reactions do not liberate all rest energy. SR. | No efficiency estimate or particular reaction is asserted. |

## Curved spacetime and GPS — frames 4–5

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Gravity and curved spacetime”; “Mass and energy affect geometry” | Stress-energy sources Einstein's field equations; spacetime geometry affects motion. GR. | Stress, pressure and momentum also contribute; a lone sphere is a simple mass symbol, not the complete stress-energy tensor. |
| “free fall follows geodesics”; “free-fall path”; moving blue marker | Neglecting nongravitational forces and self-force, freely falling test bodies follow spacetime geodesics. GR. | The curve and its motion are schematic; they are **not computed from a metric**. There is no claim about orbital shape, speed or acceleration. |
| Warped grid; “Curvature includes time, not just space”; “Grid and path are analogies; no rubber sheet or external pull” | Spatial diagrams can introduce the concept, but gravity cannot generally be reduced to a bent 2D sheet in an external gravitational field. GR. | The Gaussian grid warp is only an explicitly labelled visual analogy. It is not an embedding, a coordinate-invariant curvature measurement, or a physical surface pulling matter downward. |
| “Why GPS needs relativity”; “Satellite clock rate relative to a surface clock” | Satellite atomic clock rates differ from reference Earth rates. GPS. | Ideal nonrotating spherical Earth surface reference; nominal GPS-scale parameters. |
| “gravity: +45.7 μs/day” nominal | A clock higher in the gravitational potential runs faster: `GM/c²*(1/R−1/r)`. GR, GPS. | Weak field; GM=3.986004418e14 m³/s², R=6378137 m, r=R+20200000 m. These geodetic model constants are adopted inputs, not freshly verified observations. |
| “motion: −7.2 μs/day” nominal | Orbital motion slows clock rate: approximately `−v²/(2c²)`, with v=3874 m/s. SR, GPS. | Expansion valid for v≪c; comparison surface clock treated as nonrotating. |
| “net: +38.4 μs/day”; “runs faster”; “Uncorrected: ≈ +38 μs/day” | Add the two rates and multiply by 86400×10^6 μs/day. Nominal net ≈+38.4. GPS. | Bar lengths share a linear signed scale; right positive, left negative. Values update with parameters. |
| “Offset ≈ −38 μs/day; orbit and rotation also need corrections.” | A compensating clock-frequency pre-offset has the opposite sign to the positive satellite rate excess. GPS. | This describes a frequency offset's daily equivalent, not a command to subtract 38 μs in daily jumps. Eccentricity, Sagnac, geoid/reference rate and operational corrections remain necessary. |

## Double slit — frames 6–7

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Two slits, one detection at a time”; “two slits”; “screen hits”; “intensity” | Individual localized detections build a statistical distribution. Coherent indistinguishable alternatives add as amplitudes. SLIT, QM. | No hidden chosen path is assigned. Wave arcs are amplitude cues; hit marks are an ensemble, not continuous particle paths. |
| “Indistinguishable paths: interference remains” | For equal coherent slits the probability contains a cross term. | Far-field/paraxial scalar model with uniform rectangular slit illumination. The screen mapping is schematic; no particular apparatus dimensions are asserted. |
| “Distinguishable paths: no interference cross term”; “path tags” | Orthogonal path-record states make the cross term vanish when records are ignored. SLIT, QI. | Ideal tagging without changes to the common diffraction envelope. Detecting which path need not involve conscious awareness. |
| “Partial path information reduces fringe visibility” (intermediate D option) | For ideal pure equally weighted path tags, `V=|⟨d1|d2⟩|`, optimal distinguishability `D=√(1−V²)`. | Equality `V²+D²=1` is this ideal family; the general complementarity statement permits inequality. No claim that every detector obeys this exact interpolating model. |
| Intensity curve and sampled detections | `I(u) = sinc²(π a/d * f*u) * [1 + V cos(2π f*u + phase)]`. Here sinc(x)=sin(x)/x, f=`fringes`, a/d=`slitRatio`. | Curve is unnormalised. Hits are sampled from its normalized restriction to −1≤u≤1, with a fixed-bin CDF and seeded jitter. Samples are illustrative, not measured experimental data. |
| “Far-field model; path information matters, not human awareness” | A physical correlation carries which-path information whether or not anyone reads it. | Removing path tagging restores this model's cross term. Erasure/postselection, recoil, noise and finite-distance propagation are not modeled. |

Default ideal intensity is 2 at u=0 and zero at u=1/8. At D=1 that former dark fringe becomes positive,
while the shared single-slit envelope remains. The two showcase frames use equal detection counts and the same seed.

## Hydrogen — frames 8–9

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Hydrogen: quantised energy levels”; n=2…6 and negative eV values | Nonrelativistic Coulomb energy levels are approximately `En=−13.5983/n² eV` including reduced-mass hydrogen correction. QM. | Lines are energies, **not electron orbits**; no orbital shape or classical electron motion is shown. |
| “Photon energy: Eγ = Eupper − Elower = hf = hc/λ”; downward arrow; “3 → 2 emission” | The emitted photon's energy equals the positive level-energy difference. QM, SI. | Levels are expanded to separate labels. Photon-wave motion is a cue, not a speed or wavelength scale. |
| “656.5 nm”; “Eγ ≈ 1.889 eV” for default n=3→2 | `1/λ=RH*(1/2²−1/3²)`, RH=10967758.340 m^-1; multiply wavenumber by hc/e for eV. | Vacuum and reduced-mass Bohr approximation. It omits fine structure, Lamb shifts, transition selection rules and precision spectroscopy. |
| “Bound states have E < 0; ionisation is E = 0”; “n=1 omitted” | Energy zero is a free electron/proton at rest at infinite separation. Bound levels are below this continuum threshold. QM. | The ground state still exists even though the level panel shows only n=2…6 for Balmer transitions. |
| “Hydrogen: the Balmer spectrum”; 656.5, 486.3, 434.2, 410.3 nm | Transitions n=3,4,5,6 to n=2 give these rounded vacuum wavelengths. | Positions follow a linear 400–700 nm axis. Not the often quoted air values near 656.3, 486.1, 434.0, 410.2 nm. |
| “Vacuum wavelengths; colors and line brightness are symbolic.” | The same amber/coral kit colors do not identify wavelength; highlighting identifies selection. | Uniform line heights do not assert equal physical intensities, populations or oscillator strengths. Only four Balmer lines are supplied. |

## Uncertainty — frames 10–11

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Uncertainty: a trade-off in spreads”; “Δx Δp ≥ ℏ/2”; “Δ means standard deviation” | Canonical position/momentum commutator yields the Robertson bound on standard deviations of an ensemble prepared in one state. QM. | Not a claim about instrument precision or an observer's knowledge alone. x and p refer to one Cartesian component. |
| “position spread”, “momentum spread”; Gaussian curves | A minimum-uncertainty Gaussian wavefunction has Gaussian position and momentum probability densities. | These are **probability densities**, not signed amplitudes, physical wave heights or two simultaneous measurements on one particle. |
| `σ`, “x / x₀”, “p x₀ / ℏ” | Dimensionless widths satisfy σx=exp(s), σp=.5/exp(s). Physical widths are x0σx and (hbar/x0)σp, giving ΔxΔp=hbar/2. | x0 is an arbitrary reference length. Both horizontal scales and density scales stay fixed as s changes. A bracket spans ±σ, total width 2σ. |
| “Gaussian example: equality holds. Fixed axes; tails extend beyond view.” | Each full Gaussian integrates to 1; squeezing position broadens momentum and vice versa. QM. | General states can have a larger product; finite plot windows omit tails. No automatic time evolution or squeezing Hamiltonian is claimed. |

## Thermodynamics — frames 12–17 and individual law-card states

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “The laws of thermodynamics”; “Equilibrium and energy accounting”; “Direction and the zero-temperature limit” | Topic/organizational headings. | Two overview pages, also reusable as four individual law cards. |
| “0 • Thermal equilibrium”; “Zeroth law: temperature”; A, B, C; “A with C, B with C ⇒ A with B”; “same equilibrium T” | If A and B each are in thermal equilibrium with C, A and B are in mutual thermal equilibrium. Defines a common temperature. THERM. | “with” explicitly means thermal equilibrium, not mere contact. Connecting lines indicate the relation, not heat flowing at equilibrium. |
| “1 • Energy conservation”; “First law: energy is conserved”; “ΔU = Q − W”; “Q in; W done by the system”; “system: U”; “energy accounting” | For a closed system, change in internal energy equals net heat input minus work done by the system. THERM. | Assumes changes in bulk kinetic/potential energy are absent or separately accounted for. Arrow widths in the law icon are symbolic. |
| “2 • Total entropy”; “Second law: total entropy”; “ΔSisolated ≥ 0”; “isolated whole” | Macroscopic isolated-system entropy does not decrease; reversible changes can attain equality. THERM. | Does not prohibit local entropy decrease, or microscopic fluctuations in a small system. |
| “hot”, “cold”; hot-to-cold arrow | Spontaneous heat flow from hotter to colder yields nonnegative total entropy change. THERM. | No temperature values or rate asserted in the law icon. The dark surrounding box indicates the whole isolated system. |
| “3 • Zero-temperature limit”; “Third law: the zero-temperature limit”; “Perfect crystal: S → 0 as T → 0 K”; “0 K is a limit” | Planck form of the third law for a perfect equilibrium crystal with a unique ground state. THERM. | Ground-state degeneracy, disorder and residual entropy excluded explicitly. The lattice is an icon; static dots do not assert that quantum zero-point motion ceases. No finite cooling procedure is modeled. |
| “Diagrams show relationships; arrows carry heat and work, not matter” | Q and W are modes of energy transfer. THERM. | Icons do not establish flow rates or particle transport. |
| “Entropy and multiplicity”; “Count the arrangements that fit one description”; “arrangement count Ω”; “number on left” | A macrostate k counts how many of N independent particle-location labels are in the left half: Ω=C(N,k). THERM. | Two equal-volume halves give equiprobable binary labels; dotted divider is a counting boundary, not a wall. |
| “8 left / 0 right”, “Ω = 1 of 256”; “4 left / 4 right”, “Ω = 70 of 256” | 2^8=256 binary assignments; C(8,8)=1, C(8,4)=70. The balanced macrostate is individually more probable under these assumptions. | This is not a claim that exactly half is certain or that all nonbalanced macrostates together have lower probability. Every individual binary assignment has equal probability. |
| “Sconfig / kB = ln Ω” → 0.00 or 4.25 | Boltzmann counting assigns kB ln Ω to the coarse configuration multiplicity. THERM. ln70≈4.2485. | **Not full gas entropy**; uncounted position resolution and momenta contribute. The all-left toy macrostate's zero count entropy is not absolute zero thermodynamic entropy. |
| “Toy location states, not full gas entropy; fluctuations are possible”; moving particle dots | Small systems can explore atypical macrostates. THERM. | Decorative motion stays within the selected macrostate. No diffusion, gas expansion, collisions or ergodicity proof. |
| “Heat engines and the Carnot limit”; “A cycle: QH = W + QC” | Net ΔU=0 over an engine cycle: heat received equals net work plus heat rejected. THERM. | QH and QC are positive magnitudes, W is net delivered work. A closed working substance returns to its original state. |
| “hot reservoir”, “cold”, “engine”, “work output”; kelvin and J readouts | Two thermal reservoirs supply/receive heat; engine outputs work. At 600 K/300 K with QH=1000 J and η=.5: W=500 J, QC=500 J. At η=.3: W=300 J, QC=700 J. | Energies are per cycle, not watts. Temperature labels are reservoir temperatures. Pulses are energy cues, not literal photons in a mechanical engine. |
| “η ≤ 1 − TC/TH”; η values; “temperatures must be in kelvin” | η=W/QH. Reversible two-reservoir engine satisfies QH/TH=QC/TC, giving Carnot efficiency 1−TC/TH; no such engine exceeds it. THERM. | Ideal reservoirs held at positive temperatures, conventional cyclic heat engine. Celsius ratios are invalid. Inputs are restricted/clamped to this physical regime. |
| “Ideal reversible limit; real engines fall below it”; “Below the reversible limit...” | Finite irreversibilities reduce efficiency. THERM. | No promise of finite power at the reversible limit; no hardware efficiency claim. Arrow shaft widths scale with energy fractions; fixed heads/glows do not. |

## Superposition and measurement — frames 18–21

| On-screen label/shape/motion | Claim and basis | Scope / deliberate simplification |
|---|---|---|
| “Schrödinger’s cat — a thought experiment”; “An ideal quantum description correlates atom and cat” | Schrödinger's scenario connects a microscopic decay alternative with macroscopically distinct outcomes. CAT. | Conceptual thought experiment only; the intervening detector/mechanism is omitted. |
| Two cat icons; “undecayed ↔ alive”; “decayed ↔ dead”; plus sign between branches; “correlated alternatives” | Symbolic correlated terms of an ideal joint state, e.g. α|undecayed,alive⟩+β|decayed,dead⟩. | ↔ marks correlation within a term, not causal reversal. Two icons do not mean two physical cats, half a cat, a classical unknown choice, or specified equal probabilities. Coefficients are not provided by this asset. |
| “One recorded outcome in this selected example”; one remaining branch | A selected measurement record is represented by one alternative. QM, CAT. | Caller chooses the branch; no random outcome generation or microscopic collapse dynamics. No interpretation of quantum mechanics is asserted. |
| “Symbolic branches; real cats rapidly decohere in their environment” | Environmental coupling suppresses observable coherence between macroscopic alternatives. CAT. | Decoherence is not claimed to explain why one individual outcome occurs, nor is it equated with consciousness. No decoherence timescale is asserted. |
| “A qubit on the Bloch sphere”; `|ψ⟩ = cos(θ/2)|0⟩ + exp(iφ) sin(θ/2)|1⟩` | A normalized pure qubit, up to global phase. QI. θ is polar angle, φ azimuth. | Pure states on surface only. The formula refers to the prepared state, including when a selected measurement result is displayed. |
| “state vector”; |0⟩ and |1⟩ poles; sphere/meridian/equator | Bloch vector `(sinθ cosφ, sinθ sinφ, cosθ)` has unit length. | A state-space representation, not a physical ball, trajectory or classical spin orientation. Orthographic projection hides depth; guides are projected great circles. |
| “Z measurement probabilities”; “P(0)”, “P(1)” | Born rule: P0=cos²(θ/2), P1=sin²(θ/2), sum=1. QI. | Measurement basis is fixed to {|0⟩,|1⟩}. φ changes relative phase but not these Z probabilities; it can affect measurements in other bases, which are not shown. |
| “recorded |1⟩” / “recorded |0⟩”; arrow to selected pole | Ideal projective Z measurement leaves the recorded eigenstate. QI. | Outcome is explicitly selected, not sampled; impossible pole outcomes are guarded numerically. |
| “Bars show prior probabilities; arrow shows the selected result” | Distinguishes prepared-state probabilities from the postmeasurement state. | Postmeasurement repeated Z measurements would give the recorded result with certainty; the bars intentionally do not depict those subsequent probabilities. |

## Open review items

No rendered frames were produced or viewed. Typography, glyphs, line-label intersections, scientific readability at
scene size and animation appearance require the requested render review. The spacetime asset is deliberately a
qualitative analogy; it must not be reused as a quantitative gravitational model. The hydrogen constants and GPS
parameters support the stated rounded classroom examples, not precision metrology or operational navigation.
Nothing in this file records artistic acceptance or a completed video.


## Why do you get shocked more in winter?

### Bibliography for this page

All sources below were opened on 18 December 2026. Dates identify the source, rather than a measurement of the depicted person. ESDA gives typical examples without a stated method or footwear. NBS's humidity calculation is a worked example from 1942.

- [E-ESDA] ESD Association, Fundamentals of Electrostatic Discharge, Part One, copyright 2020; read 18 December 2026: //www.esda.org/esd-overview/esd-fundamentals/part-1-an-introduction-to-esd/
- [E-NBS] National Bureau of Standards, Circular C438, Static Electricity, 10 June 1942, pages 2, 9-10, 13-14, 18, 28; read 18 December 2026: //nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular438.pdf
- [E-NASA18] NASA Office of Safety and Mission Assurance, 10 January 2018; read 18 December 2026: //sma.nasa.gov/news/articles/newsitem/2018/01/10/esd-wireless-wrist-straps-the-shocking-truth
- [E-NASA20] NASA Spinoff, originally published 2020; read 18 December 2026: //spinoff.nasa.gov/node/11061
- [E-UK] University of Kentucky Physics and Astronomy, undated, server last modified 25 August 2015; read 18 December 2026: //www.pa.uky.edu/sciworks/THE/heat/static.htm
- [E-PULSE] ESD Association, Fundamentals of Electrostatic Discharge, Part Five, copyright 2024; read 18 December 2026: //www.esda.org/esd-overview/esd-fundamentals/part-5-device-sensitivity-and-testing/

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| E001 | Each step contacts the carpet and separates; electrons are transferred, never made. | E-ESDA, E-NBS page 9: friction is incidental to contact and separation. The foot stays still while the moving token represents the transfer. |
| E002 | The common case shown is carpet to person; the carpet keeps the opposite positive charge. | E-NASA20, E-ESDA, E-NBS pages 9-10: direction depends on the materials and surface conditions, and can change sign. The caption names a common case, not a universal rule. |
| E003 | Rubber soles insulate, so charge stays on the person and spreads over the body's surface. | E-NBS page 18, E-ESDA: an isolated conductor retains charge, distributed across its surface. The sole-to-leg-to-body route is a schematic, not a microscopic account of transfer through an insulating shoe. |
| E004 | In humidity a thin water film on surfaces drains charge; dry heated winter air lacks that film, letting charge build. | E-NBS pages 13-14, E-UK: the slightly conducting surface moisture is the path. No water or charge carrier in the open air is drawn. |
| E005 | Near a grounded metal knob, the small air gap breaks down and the charge jumps as a spark into metal. | E-ESDA, E-NBS pages 10 and 28, E-NASA20. Metal conducts; the person holds the charge beforehand. No gap length or air-breakdown field is assigned. |
| E006 | Typical carpet examples: about 35,000 V at 10-25% relative humidity and about 1,500 V at 65-90%. | E-ESDA, copyright 2020, typical-voltage table. No measurement method or footwear is supplied. About and typical qualify both the drawing and prose. |
| E007 | Typical vinyl-tile examples: 12,000 V versus 250 V in the same dry and humid bands. | E-ESDA, copyright 2020: walking across vinyl tile, respectively 10-25% and 65-90% relative humidity. These are examples rather than predictions. |
| E008 | Feeling a shock typically takes a discharge of more than 2,500 to 3,500 V; the ladder says about 3,000 V. | E-NASA18, 10 January 2018. The ladder uses a rounded point within the reported range, not an exact boundary for every person. Feeling is possible on discharge; no pain or reaction occurs while charge builds. |
| E009 | Saturated 32 °F air heated to 70 °F has about 25% relative humidity. | E-NBS page 14, 10 June 1942: a worked example, not a current general indoor humidity measurement. The drawing names heated winter air as dry above the readout, without assigning a humidity number to the scene. |
| E010 | Cold itself does not make static; dryness allows accumulation. | E-NBS pages 13-14, E-UK: warming winter air lowers relative humidity and removes the surface-film drainage path. |
| E011 | It is not friction, and the doorknob does not supply the shock; it lets the person's charge leave. | E-NBS page 9, E-ESDA, E-NASA20. The knob stays neutral before discharge; no shoe heat or shoe spark is shown. |
| E012 | Humid air is not the conductor in this explanation; the surface water film is. | E-NBS page 14 rejects water vapor making air conducting; E-UK identifies the film on surfaces. No bulk-air drainage is depicted. |
| E013 | Voltage is high but charge and energy are small, and the pulse is brief; the everyday spark is harmless. | E-UK for small charge and energy; E-NBS page 2 and E-NASA20 for harmlessness in the everyday case; E-PULSE for the brief test-model pulse. No current magnitude, safety advice or injury is asserted. |
| E014 | The readout starts at 0 V; after each of three token arrivals the ladder marker climbs to about 1,500 V, about 3,000 V and then about 35,000 V; discharge returns it to 0 V. | E006 supplies the humid and dry carpet examples; E008 supplies the rounded feel-range example. These are sourced illustrative levels, not measured increments or a prediction for three actual steps. Zero idealizes completed discharge to ground, not a residual-voltage prediction. |
| E015 | Three ladder rows remain present; each arrival selects the matching humid, feel or dry row, which lights as the number changes. | E006, E008. Row labels read 35,000 V dry air, 3,000 V you feel it and 1,500 V humid air; a narrower fallback font uses shorter approximate captions. The ladder is not to scale; rows retain the highest example after discharge. No literal leakage ceiling at exactly 1,500 V is claimed. |
| E016 | One token stands for countless electrons; positive carpet patches accompany each of three transfers, and dim negative marks over legs, torso and arm turn amber in groups on arrival. | E001-E003: schematic populations, not an electron count or material-specific sign law. Matching patch groups express conservation; source positions remain dim afterward. The large marks make surface charge visible without a body glow. |
| E017 | The hand approaches the neutral metal knob, three arm marks gather near the fingertip, and a visible coral spark travels into the metal before its jagged mark remains in the gap. | E005, E-ESDA. Charge remains spread over the body beforehand and the knob is never lit first. The slowed travel and retained spark record make direction legible, not physical duration or gap length. The person is unhurt. |
| E018 | Reader note: schematic; direction depends on materials; typical examples are not a measurement of any one person. | E002, E003, E006, E014-E017. No physical scale, electron speed, pulse duration or per-step voltage is inferred from the drawing. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Whole person, carpet, rubber soles, neutral metal knob, dim charge marks, ladder and readout exist at the opening. | Flat Night lab shapes and 36-pixel labels; voltage digits are 60 pixels. The person is 463 pixels tall, knob 68 pixels across, negative strokes 26 pixels wide and held spark 52 pixels across. These are drawing dimensions only. The narrow door edge and arm stay clear of the right-hand ladder. No background is painted by the piece. |
| Three sequential carpet-to-body Flow journeys and one arm transformation precede a short-gap spark. | Only one mechanism moves at a time. Transfers take 1.4 seconds each; after each arrival the ladder marker climbs for 1 second to the next sourced example, which then shows in place; the arm takes about 1.4 seconds and the slowed spark 1.4 seconds. Arm marks gather as part of the same arm transformation. These timings are for reading, not physical durations. |
| Every lasting mark has a named part; travelling tokens are transient. | Dim source dots and positive and negative marks encode start states. Nothing fades into existence as a new diagram object. The source dots lose their electron emphasis after the corresponding transfer. |
| Typical examples and a deliberately non-linear ladder sit to the right of the arm's full path, with heated winter air named above the readout. | Short one-line captions keep every label at least 36 pixels at both font widths. Charge and arrival changes use amber; coral names the single discharge, including its moving spark, retained mark and zero readout. Reached rows retain cool light afterward. |
| Finished hand, visible jagged spark, separated positive carpet patches and direction caption, zero readout and reached rows hold from 11.9 to 16 seconds. | The final state preserves cause and outcome together; the hold is about 4 seconds. The real spark is brief; the held mark is a schematic record, not continuous arcing. |
