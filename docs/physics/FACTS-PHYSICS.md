# Physics: labels, numerical claims and simplifications

This records the basis of the physics pack and every class of on-screen label/claim in
`scenes/_assets-physics.js`. It is an **offline textbook-based record**, not a claim that external references
were fetched or checked in this session. No network was used. Rendered visual correctness remains pending.
UI titles such as “Forces → acceleration” state the relationships explained below; `p` and highlights are
presentation controls, not physical quantities. Option-driven numbers come from the equations below.

Textbook basis, used by topic rather than unverified page numbers:

- **[M]** OpenStax, *University Physics*, Volume 1: motion in one/two dimensions, Newton’s laws, work/kinetic
  energy, potential energy/conservation, oscillations and waves.
- **[E]** OpenStax, *University Physics*, Volume 2: current/resistance, DC circuits, magnetic fields and
  their sources, electromagnetic induction, electromagnetic waves.
- **[O]** OpenStax, *University Physics*, Volume 3: propagation/reflection/refraction, dispersion, geometric
  optics and thin lenses.
- **[H]** Halliday, Resnick & Walker, *Fundamentals of Physics*: corresponding introductory mechanics,
  waves, electromagnetism and optics treatments. A cross-check basis, not a quoted source.

No textbook text is reproduced. All artwork is procedural using the existing kit. No exact edition/page
citations are claimed. `c = 299,792,458 m/s` is the exact SI vacuum speed of light. `g = 9.8 m/s²` is a chosen
near-Earth approximation, not a universal gravitational acceleration. μ₀≈4π×10⁻⁷ H/m is an introductory
approximation (it is not an exact defining constant in the current SI).

## Conventions applying everywhere

| On screen or in motion | Claim / basis | Deliberate simplification |
|---|---|---|
| Navy ground, teal/blue objects, amber energy/current/light, coral emphasis | Visual categories; no intrinsic physical colour implied | **Symbolic colours.** Spectrum and prism explicitly say so; their colours are not measured spectral appearance. |
| Rounded blocks, bob, cart, particles, wires, rays | The indicated idealised system | **Schematic, not microscopic or manufactured geometry.** |
| Leader dots/rings, entrance easing/stagger/overshoot | Annotation and appearance | **Not a physical oscillation, force or energy change.** Physical values are independent of p. Callout breathing and glows are nonquantitative. |
| Units N, kg, m, s, Hz, J, V, A, Ω, T, μT, Wb; prefixes cm, μm, nm, pm, THz, mA | SI quantities and decimal prefixes | Values rounded for display. Frames are illustrations, not empirical measurements. |
| `t`, phase-driven markers and clamped end states | Selected model time | End clamping freezes an illustration, not a model of impact or stopping forces. The review scene picks independent moments; it is not continuous playback. |

## Forces and Newton’s laws — frames 0–1

| Label/shape/motion | Claim and equation | Basis / limits |
|---|---|---|
| “Rightward sliding”, “mass 2 kg”, “g = 9.8 m/s²”; gravity arrow down | Weight W=mg=19.6 N, downward | [M,H], gravity near Earth; horizontal inertial frame. |
| “normal 19.6 N”, arrow up, “ΣFᵧ = 0” | N=W when there is no vertical acceleration or other vertical force | [M,H]. **Assumes horizontal support and no lift/pull angle.** N=mg is not a universal rule. The isolated block symbol omits the support surface to keep a true FBD. |
| “applied 12 N” right, “friction 4 N” left | The prescribed external force and kinetic friction oppose rightward sliding | [M,H]. **Friction magnitude is input**, not μN; it opposes the assumed slip, not necessarily acceleration. |
| “ΣF = ma”, “ΣFₓ = 8 N”, “aₓ = 4 m/s²”, rightward net arrow | 12−4=8 N; 8/2=4 m/s² | Newton II, [M,H]. Force vector lengths use a common scale; the separate acceleration/net illustration is not another force on the block. |
| Optional “Constant velocity”, net=0 | ΣF=0 implies a=0, so velocity is constant (including rest) | Newton I, [M,H]. Not showcased, but available with applied=friction. No trajectory is claimed for the fixed diagram. |
| A/B blocks; “B on A: 12 N”, “A on B: 12 N” | Equal opposite interaction forces act on **different** bodies | Newton III, [M,H]. Arrows vertically offset to distinguish them. **Only the contact pair** is shown; gravity/support forces on these two bodies are omitted. The pair does not cancel in either body’s separate FBD. |

## Motion — frames 2–5

| Label/shape/motion | Claim and equation | Basis / limits |
|---|---|---|
| x (m), v (m/s), a (m/s²); “Position x”, “v = dx/dt”, “a = dv/dt” | For x(t)=Σcᵢtⁱ, v and a are its exact first/second derivatives | [M,H]. Graphs are sampled for drawing only. Values/derivatives are analytical, not calculated from rendered pixels. |
| Frame 2 cursor t=2 s | x=t²: x=4 m, v=4 m/s, a=2 m/s² | Direct substitution. Full interval 0–4 s. |
| Frame 3 cursor t=2.4 s | x=6t−t²: x=8.64 m, v=1.2 m/s, a=−2 m/s² | Direct substitution; rounded display x≈8.6. Negative acceleration can coexist with positive velocity. |
| “Each vertical scale is independent”; min/max tick values and time endpoints | Each y-axis is autoscaled in its own units | **Do not compare apparent curve slopes across differently scaled panels without units.** Polynomial-only trajectories. |
| Projectile curve, +y upward, x right, equal-time dots | x=v₀ cosθ·t; y=h₀+v₀ sinθ·t−gt²/2 | [M,H]. x/y use the same spatial scale; flat ground, point mass, no air drag, spin or bounce. |
| “vₓ”, “vᵧ”, “aₓ=0”, “aᵧ=−9.8 m/s²”; component arrows | vₓ constant; vᵧ=v₀sinθ−gt; downward acceleration continues through apex | [M,H]. Velocity arrows have a separate labelled scale from position. No extra force is implied by component arrows. |
| Frames 4/5 at .8/2.1 s, v₀=20 m/s, θ=45° | vₓ≈14.142 m/s in both; vᵧ≈6.302 / −6.438 m/s; same positive horizontal speed ascending/descending | Range≈40.816 m, flight≈2.886 s at h₀=0. Impact time is the positive quadratic root. Beyond impact the illustration freezes. |

## Energy — frames 6–9

| Label/shape/motion | Claim and equation | Basis / limits |
|---|---|---|
| “Potential”, “Kinetic”, “Heat”, “Total”, J bars; “U=mgh”, “K=½mv²” | Energy partitions; total U+K+Q=initial energy | [M,H]. Heat means **accumulated thermal energy transferred to the bob/support/environment or track**, not an energy substance moving inside an object. Full bar width corresponds to initial energy. |
| “U=0 at bottom”, bob on circular arc | Pendulum height h=L(1−cosθ); v=Lω | [M,H]. Point bob, massless rigid rod, fixed pivot, no support work. Circular arc, not a straight-line or small-angle geometry. |
| Pendulum movement | θ′=ω; ω′=−(g/L)sinθ−bω | [M,H]. Linear angular drag torque −mL²bω is an explicit model. b is s⁻¹. It is not a universal air-resistance law. Fixed-step RK4 is a numerical approximation. |
| Frame 6: released from rest, 35°, L=2 m, m=1 kg | Initial U=mgL(1−cos35°)≈3.54462 J; K=Q=0 | Direct substitution. |
| Frame 7: t=3.6 s, b=.22 | U≈.00950 J, K≈1.61904 J, Q≈1.91608 J; total≈3.54462 J | Integrated model; Q=E₀−U−K. In undamped mode Q=0 and numerical energy error is checked, not hidden by replacing K. |
| Coaster valley and later hill; speed caption | h(u)=H(1−u)cos²(πu), x=Lu; U=mgh, Q=E₀·loss·s/S, K=E₀−U−Q, speed=√(2K/m) | [M,H] energy conservation on a prescribed track. s is travelled arc length, S total arc. The specified loss implies a constant tangential resisting force E₀·loss/S. **Not μN**, no rotational energy or loops. |
| Frame 8: valley u=.5, loss=0 | h=0, U=Q=0, K=E₀=20·9.8·5+½·20·2²=1020 J; v=√102≈10.10 m/s | Track height visually exaggerated relative to length, explicitly labelled. |
| Frame 9: later hill u=.78, loss=.2 | K+U+Q remains 1020 J; Q increases with distance, U increases while climbing the later hill | Cart angle follows displayed track. Time table approximates ∫ds/v with 600 segments; review `progress` intentionally selects a location. No claim of an exact continuous ODE solution. |

## Waves — frames 10–15

| Label/shape/motion | Claim and equation | Basis / limits |
|---|---|---|
| Transverse curve; “Particles move perpendicular”; “particle” marker | y(x,t)=A sin(kx−ωt), k=2π/λ, ω=2πf | [M,H]. Wave phase travels right, a medium particle oscillates vertically. **Ideal linear sinusoid**, not a literal snapshot of a water surface including orbital motion. |
| Longitudinal lines/compressions; “Particles move parallel” | x_actual=x_rest+A sin(kx_rest−ωt); compression near negative displacement gradient | [M,H]. Lines are material markers, not rays. Density increases where spacing decreases. A≤λ/(4π) ensures 1+∂ξ/∂x≥.5, so markers never cross. No shocks or nonlinear gas model. |
| “λ=2 m”, “A”, “f=.5 Hz”, “v=λf=1 m/s” | λ is same-phase spacing; A is maximum displacement from equilibrium; f is cycles per second | [M,H]. Transverse default A=.35 m. Longitudinal actual A≈.15915 m after cap, displayed .16 m. Displacement enlarged relative to other diagram elements. The A dimension shows maximum excursion, not current displacement. |
| Particle velocity arrow | ∂ξ/∂t=−ωA cos(kx−ωt) | Arrow only indicates the instantaneous sign; its fixed length does **not** encode speed. A zero arrow is omitted at turning points. |
| “Wave 1”, “Wave 2”, “Sum”, relative phase and result amplitude | y=y₁+y₂; resultant amplitude 2A|cos(φ/2)| | Linear superposition, [M,H]. Equal amplitude/frequency, same direction; same y-scale in all three rows. Default amplitude in **relative units**. |
| Frame 12 phase 0°, amplitude 2; frame 13 phase 180°, amplitude 0 | Constructive addition doubles displacement; opposite phase cancels displacement | “Zero displacement ≠ lost energy” is explicit. This schematic alone is not a full source/boundary energy budget; it does not claim permanent destruction of energy. |
| “Standing wave”, “fixed ends”, harmonic n, f=nv/(2L), λ=2L/n | y=A sin(nπx/L)cos(2πft), sum of equal opposing waves | [M,H]. A denotes resultant antinode amplitude; the individual travelling-wave amplitudes would be A/2. Ideal nondispersive string. |
| “node: stays still”, “antinode: largest motion”, dashed envelope | Nodes x=jL/n have zero displacement for all t; antinodes x=(j+.5)L/n have maximal amplitude | Every point passes through zero together at some instants; those transient zeros are **not all nodes**. Dashed curves show ±A sin(nπx/L), not two extra physical strings. |
| Frame 14 n=2,t=0; frame 15 n=3,t=1/12 | With L=3 m and v=6 m/s, f₂=2 Hz, λ₂=3 m; f₃=3 Hz, λ₃=2 m. Frame 15 cos(π/2)=0 | Whole string is straight at the selected zero-crossing instant while fixed nodes remain identified. No damping/driving buildup. |

## Electromagnetic spectrum — frames 16–17

The overview explicitly says **examples, not boundaries**. Band naming is conventional; microwave is part of
radio in broad classifications. Infrared/visible/UV edges are approximate. X-rays and gamma rays overlap in
wavelength and are often distinguished by production mechanism. The rows are separated for teaching,
not as seven mutually exclusive wavelength intervals. Basis [E,O,H].

| On-screen band / wavelength / use | Computed vacuum frequency | Claim and qualification |
|---|---|---|
| Radio / 1 m / broadcasts | 2.99792458×10⁸ Hz | Radio wavelengths include broadcast transmission. The illustrative 1 m row does not claim all broadcast services operate there. |
| Microwave / 1 cm / radar | 2.99792458×10¹⁰ Hz | Microwave radar is a common use. Radar also operates in other bands. |
| Infrared / 10 μm / thermal cameras | 2.99792458×10¹³ Hz | Long-wave IR thermal imaging; thermal radiation is broadband. |
| Visible / 550 nm / vision | 5.45077196×10¹⁴ Hz | An example inside the human-visible window, not the only light seen. |
| Ultraviolet / 100 nm / UV spectroscopy | 2.99792458×10¹⁵ Hz | Short UV/extreme-UV spectroscopy; not a claim about ordinary visible optics or atmospheric transmission. |
| X-ray / .1 nm / medical imaging | 2.99792458×10¹⁸ Hz | X-rays are used in medical imaging; devices use spectra, not necessarily this sample wavelength. |
| Gamma / 1 pm / radiotherapy | 2.99792458×10²⁰ Hz | Gamma photons are used by some radiotherapy systems; many others use X-rays/particles. Example use only. |
| Visible strip 380,450,550,650,750 nm; ≈789 THz and ≈400 THz | c/380 nm≈788.928 THz; c/750 nm≈399.723 THz | Approximate human-visible endpoints; response varies continuously and between observers. The leftward arrow means increasing f as λ decreases. |
| “In vacuum c=λf”, exact c caption | λf=c | In a medium phase speed changes; the listed **vacuum** wavelengths/frequencies remain an explicit assumption. No ultraviolet exposure or medical-use guidance is given. |

## Circuits — frames 18–19

| Label/shape/motion | Claim / numerical example | Basis / limits |
|---|---|---|
| Battery, + above −; labelled switch; resistor; cross-in-circle bulb | Conventional schematic DC supply and resistive loads | [E,H]. Battery long plate is positive. Open switch shows a visible gap. Decorative bulb symbol is not a realistic filament. |
| “V=IR”, “R eq”, “I total”, “I resistor”, “I bulb”, “V bulb” | Ohmic steady-state relationships; equivalent resistance depends on topology | [E,H]. **Bulb has fixed resistance** here; real incandescent resistance changes substantially with temperature. |
| Frame 18: 12 V, 4 Ω + 8 Ω in series | R_eq=12 Ω, I=1 A through both; V_R=4 V, V_bulb=8 V, bulb power 8 W | Kirchhoff loop rule and Ohm’s law. W value is used internally for the glow, not displayed as a calibrated brightness. |
| Frame 19: 4 Ω and 8 Ω parallel at 12 V | R_eq=8/3≈2.67 Ω; I_R=3 A, I_bulb=1.5 A, I_total=4.5 A; V_bulb=12 V, bulb power 18 W | Kirchhoff junction rule; both branches share the supply voltage. |
| Amber arrows/markers labelled “conventional I”; blue “electrons” opposite | Conventional current is direction of positive-charge flow; electrons drift oppositely in metal | [E,H]. Carrier dots are only on uninterrupted wire sections. **Not literal drift speed/spacing or propagation delay.** No claim electrons travel through battery electrolyte by the same mechanism. |
| Optional open switch, no moving markers, dark bulb, I=0 | No steady DC current in the ideal broken loop | Ignores switching transients, leakage and capacitance; omitted from the two-card showcase but exercised in checks. Zero-voltage state also gives zero current. |

## Magnetism and induction — frames 20–23

| Label/shape/motion | Claim / equation | Basis / limits |
|---|---|---|
| Bar labelled N/S, “outside N→S”, “inside S→N”, “closed loops”, “No isolated poles” | Standard field-line direction convention; magnetic flux lines close rather than begin/end at isolated bar-magnet poles | [E,H]. **Schematic curves**, not a numerical B solution; line density is explicitly not calibrated. The internal arrow indicates the continuation within the magnet. “No isolated poles” refers to this ordinary bar magnet/classical model, not a proof excluding all proposed monopole theories. |
| Reversing bar option | Swaps both pole labels and every field arrow | No rotating-domain or demagnetisation dynamics implied. |
| Wire dot/cross; counterclockwise/clockwise circle arrows | Right-hand rule; out of page gives CCW as seen by viewer, into page CW | [E,H]. Circle geometry is end-on, not helical flow. Static field lines are not material particles orbiting the wire. |
| I=5 A, r=.05 m, B≈20 μT; B=μ₀|I|/(2πr) | (4π×10⁻⁷)·5/(2π·.05)=20×10⁻⁶ T | Infinite thin-wire approximation, vacuum/air; circles are not scaled to numerical r. I=0 hides field circles; signed I reverses arrows but not |B|. |
| Moving N-facing magnet, coil + meter, “positive flux →”, “ε=−N dΦ/dt” | Faraday’s law plus Lenz’s law | [E,H]. **Prescribed model**: x=320+90 sin(2πt/T+phase) diagram px; d=600−(x+100); Φ=polarity·Φ₀e^(−d/160) Wb/turn. Distance dependence is illustrative, not measured bar-magnet flux. |
| Emf/current readings; 20 turns, 10 Ω | dΦ/dt=Φ·x′/160; ε=−N·dΦ/dt; I=ε/R | The displayed coil has six illustrative loops while the numerical winding count is 20; **drawn turns are not a count scale**. Ideal resistive winding; neglect self-inductance and mechanical back-reaction. |
| Frame 22 approaching north at t=0 | Positive rightward flux increases; ε≈−.0229483 V, I≈−2.29483 mA | Positive I is clockwise viewed **from the magnet toward the coil** (positive rightward normal). Negative I is counterclockwise, generating opposing leftward flux. |
| Frame 23 receding north at t=2 | Same position but opposite velocity: ε≈+.0229483 V, I≈+2.29483 mA | Current reverses to oppose the reduction in positive flux. Meter deflection and text use the same sign; field reversal option also reverses it. |
| Optional stationary state, I=0 | A static prescribed flux produces no emf/current here | “Motion supplies electrical energy” names the mechanical energy input. No perpetual generation from a stationary magnet or magnetic force alone is claimed. This is a simple magnet/coil generator demonstration, not a rotary generator model. |

## Light — frames 24–29

| Label/shape/motion | Claim / equation | Basis / limits |
|---|---|---|
| Mirror, normal, incident/reflected arrows, angle arcs; θᵢ=θᵣ=40° | Specular reflection angle equals incidence angle, both from normal | [O,H]. Smooth plane surface, geometric optics. Angles are not measured from the surface. |
| Boundary, n₁/n₂, normal, θ₁/θ₂; n₁sinθ₁=n₂sinθ₂ | Snell’s law | [O,H]. Uniform nonabsorbing media and ordinary refractive indices; no polarisation, diffraction or metamaterials. |
| Frame 25: n₁=1,n₂=1.5,θ₁=40° | θ₂=asin(sin40°/1.5)≈25.374°; bends toward normal | “Frequency unchanged” across a stationary boundary; wavelength/phase speed change. Faint reflected ray indicates possible partial reflection; its brightness does not encode a Fresnel coefficient. |
| Frame 26: n₁=1.5,n₂=1,θ₁=50°; θc≈41.8°, “No transmitted ray”, θ₁>θc | θc=asin(n₂/n₁), TIR for θ₁>θc when n₁>n₂ | [O,H]. “No transmitted ray” means no propagating refracted ray; **evanescent field is omitted**, not claimed absent. At the critical limit the ray would graze the interface. |
| White incident prism ray, three separated sample rays, shorter λ bends more | Wavelength-dependent n produces dispersion at **both** prism faces | [O,H]. A 40° prism, horizontal incident beam, outward left/right face normals set by geometry; Snell tracing at entry and exit. Normal dispersion in the chosen illustrative glass, not a law for all frequencies/materials. |
| Prism key 450,550,650 nm | Chosen indices respectively 1.54,1.52,1.51 | **Illustrative indices**, not a named material. Exit angles below horizontal ≈24.682°,23.628°,23.109°. The ray geometry uses these actual angles. Three samples stand for a continuous spectrum; no newly created wavelengths. Reflection losses/absorption omitted. Separate coloured key is explicitly not to scale and kit colours are symbolic. |
| Converging/diverging lens shapes, focal points F, object/image arrows, parallel/central rays | Ideal thin-lens paraxial diagram, 1/f=1/dₒ+1/dᵢ, m=−dᵢ/dₒ, hᵢ=mhₒ | [O,H]. f>0 converges; f<0 diverges; dᵢ>0 real on outgoing side, dᵢ<0 virtual on object side. Lens silhouette is symbolic; no tracing through its finite curved glass thickness is claimed. |
| Frame 28 f=3,dₒ=8,hₒ=1.5 | dᵢ=4.8, m=−.6, hᵢ=−.9: real inverted reduced image | Unit-consistent arbitrary distances; plot x/y scale matches. Two principal rays intersect at the same computed image tip. |
| Frame 29 f=−3,dₒ=8,hₒ=1.5 | dᵢ=−24/11≈−2.18182, m=3/11≈.27273, hᵢ=9/22≈.40909: virtual upright reduced image | Dashed backward extensions intersect, not the forward physical rays. The dashed image arrow also flags virtual status. |
| Optional converging virtual state and “Image at infinity” | dₒ<f gives upright virtual image; dₒ=f produces parallel outgoing rays and no finite image | Tested edge states, not extra review cards. Near-infinite/extreme image positions can be labelled beyond view. Paraxial idealisation omits aberrations, finite aperture and intensity; custom large object angles are still a formal paraxial construction. |

## Verification boundaries

`scripts/check_physics.cjs` verifies these governing equations, selected numerical examples, derivatives,
energy conservation, no negative energy in the supported coaster examples, Kirchhoff relations, optical
intersections, manifest loading and finite drawing arguments. Receipts separately identify the checks run.
Node command checking does **not** establish watched animation, real browser execution, pixel identity,
glyph support or artistic acceptance. Typography and geometry still need the specified rendered review.
No scientific-source download or external citation verification was performed during this offline task.
