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


## How does a heat pump work?

### Bibliography for this page

All sources below were opened on 20 December 2026. Archive dates identify the accessible copies of undated consumer pages; the live DOE consumer addresses were unavailable that day. The PNNL item supplies its abstract only. Drawing values are a labelled example, not a measurement of a particular unit.

- [H-OS22] OpenStax, College Physics 2e, section 15.5, 13 July 2022; read 20 December 2026: //openstax.org/books/college-physics-2e/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators
- [H-OS16] OpenStax, University Physics Volume 2, section 4.3, 6 October 2016; read 20 December 2026: //openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps
- [H-DOE-AIR] DOE Energy Saver, Air-Source Heat Pumps, undated, archived 20 June 2026; read 20 December 2026: //web.archive.org/web/20260620214127/www.energy.gov/energysaver/air-source-heat-pumps
- [H-DOE-SYSTEM] DOE Energy Saver, Heat Pump Systems, undated, archived 30 June 2026; read 20 December 2026: //web.archive.org/web/20260630092046/www.energy.gov/energysaver/heat-pump-systems
- [H-NREL] NREL, Winkler and Ramaraj, NREL/TP-5500-84745, May 2023, full report via OSTI; read 20 December 2026: //www.osti.gov/servlets/purl/1973090
- [H-TARGET] DOE, Cold Climate Heat Pump Technology Challenge Specifications, version 1.2, 24 September 2021; read 20 December 2026: //www.energy.gov/sites/default/files/2021-10/bto-cchp-tech-challenge-spec-102521.pdf
- [H-COLD] DOE, Residential Cold Climate Heat Pump Challenge, updated 28 October 2024; read 20 December 2026: //www.energy.gov/cmei/buildings/residential-cold-climate-heat-pump-challenge
- [H-PNNL] PNNL, PNNL-37127, 21 January 2025, abstract; read 20 December 2026: //www.pnnl.gov/publications/performance-results-doe-cold-climate-heat-pump-challenge-field-validation
- [H-PS] Penn State EGEE 102, Air-Source Heat Pump or Air-to-Air Heat Pump, undated, archived 22 January 2026; read 20 December 2026: //web.archive.org/web/20260122162506/courses.ems.psu.edu/egee102/node/2090

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| H001 | A heat pump moves heat from cooler outdoors into a warmer room using electricity, rather than generating all the delivered heat. | H-DOE-SYSTEM, H-OS22, H-OS16. No flame or resistance element is depicted in the refrigerant loop. Compressor work is part of the delivered energy. |
| H002 | Outdoor refrigerant colder than outdoor air absorbs heat and evaporates, even below freezing; this coil is the evaporator in heating mode. | H-PS, H-OS22. Heat arrows point from air into the coil, never a flow of cold. Liquid becomes gas here. |
| H003 | The electrically driven compressor squeezes the gas, raising its pressure and temperature until it is hotter than the room. | H-OS22, H-PS. The work arrow arrives before the hot tag; the tag flips at the compressor exit on both laps. The entering work arrow represents compression schematically, without assigning a temperature or pressure. |
| H004 | The indoor coil transfers heat to room air; the gas condenses to liquid, so this coil is the condenser in heating mode. | H-OS22, H-PS. The room heat arrows follow the parcel's arrival; the enclosed marks gather during condensation. |
| H005 | The expansion valve reduces pressure and temperature, readying the refrigerant to absorb outdoor heat again. | H-OS22, H-PS. The valve adds no heat and has no work input. The cold tag returns exactly at the expansion-valve exit on both laps. |
| H006 | Room heat equals outdoor heat plus electricity input. | H-OS22 gives Qh = Qc + W; H-OS16 gives the equivalent first-law relation. No energy is created. |
| H007 | Typical delivered heat is about 2 to 4 units per unit of electricity. | H-DOE-AIR, archived June 2026, and H-OS22, 2022. A typical range, not a fixed rating or a promise for every outdoor condition. |
| H008 | Electric resistance heat supplies 1 unit of heat per unit of electricity. | H-NREL, May 2023, explicitly gives resistance COP 1; H-DOE-AIR gives the equivalent heat-per-electricity example. |
| H009 | The ideal heat-per-electricity limit falls as the outdoor-to-indoor temperature gap grows. | H-OS22, H-OS16: reversed Carnot limit Th/(Th-Tc), absolute temperatures, with the indoor temperature held fixed. The ideal ceiling is not a real unit's output. No ideal example above the typical range is drawn. |
| H010 | DOE's 2021 cold-climate challenge targeted a COP of at least 2.4 at 5 °F, with a lower target for the largest units. | H-TARGET, September 2021: 2.4, or 2.1 above 48,000 Btu/h. This is a challenge target, not typical performance; COP means delivered heat per electricity input. The temperature is outdoor test air, never refrigerant. |
| H011 | It works below freezing, with less heating output and a lower heat-per-electricity ratio as it gets colder. | H-OS22, H-COLD, H-PS and H-PNNL abstract. This is a general performance trend, not an assertion of operation at every temperature. The loop continues in the depicted below-freezing air. |
| H012 | Many homes use backup heat for the coldest hours when the unit's output does not cover the building's heat need. | H-DOE-AIR, H-PS, H-NREL. No single balance-point temperature applies to every home or unit. Backup equipment is outside this picture. |
| H013 | A reversing valve lets the same loop cool in summer, extracting heat indoors and rejecting it outdoors. | H-DOE-AIR, H-PS. Only heating mode is animated; coil roles exchange in cooling mode. |
| H014 | One parcel represents continuous refrigerant flow; fans, defrost and controls are omitted. This is an air-source schematic, not a ground loop. | H-DOE-AIR, H-PS and H001-H005. Diagram scale, parcel size and travel time are drawing conventions, not measurements. |
| H015 | Example tally: 2 heat from outside plus 1 electricity equals 3 heat into the room, within the typical about-2-to-4 range. | H006-H007. Two incoming outdoor arrows, one work arrow and three outgoing heat arrows encode equal energy units. The repeated lap does not add another cycle's energy to this per-unit example. Zero readouts are the opening tally, not a unit's operating ratio. |
| H016 | Relative parcel tags read colder than outside air and hotter than the room; heating-mode components remain named. | H002-H005. No refrigerant degrees, pressures, product rating or actual unit specifications are implied. The completed tally and arrows preserve the energy explanation. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Complete wall, pipe loop, coils, compressor, valve, arrows, tag and tally exist at the opening. | Flat Night lab palette; 36-pixel labels, 44-pixel title, 64-pixel tally and a 56-pixel parcel. No background is painted by the piece. Start-state arrows are retained 88-pixel marks with 10-pixel strokes, not new arrivals from nothing. Cold and warm air zones fill y=160–600; the labelled wall divides them and the loop crosses it twice. Compressor placement beside the wall is schematic. |
| Shared Flow movers, path sampling and arrivals supply the mechanism. | Heat arrows move one at a time, then the parcel travels, then work squeezes it, then indoor heat arrows leave. Heat-arrow travel takes 1.0–1.2 seconds; parcel journeys take 1.0–1.4 seconds. The final faster lap is two connected 1.4-second journeys. All times are reading conventions. |
| The parcel's tag has a dark backing centred over or under its position, clamped inside the frame; a short stem touches the backing and parcel rim. | Component names stay beside their objects with short local attachments. The tag names relative temperature only and flips at the compressor and valve exit vertices, including on the second lap. The parcel fill switches from cool blue to amber on those same hot/cold changes, independently of the enclosed phase marks. Stage wording states a hot or cold result only after that exit. Its enclosed marks represent liquid-to-gas and gas-to-liquid changes, not molecules counted to scale. |
| Amber identifies the current mechanism; coral identifies only the outside heat share in the final example. | Tally numbers change in place when heat arrows arrive; work input changes at the work-arrow arrival. All three numbers share one baseline and size, reading 2 from outside + 1 electricity = 3 into the room, with example beside the sum. Each room arrow lights on its own journey and remains amber after arrival. Outside arrows plus work equal the three room arrows, preserving the first-law bookkeeping. |
| The final state holds from 13.4 to 16 seconds. | Parts, parcel outdoors, completed arrows and 2 + 1 = 3 example retain the explanation. The bottom note identifies the schematic and typical range; the reader note expands the limits. No claim about costs, emissions or universal low-temperature operation is made. |


## Why is the sky blue?

### Bibliography for this page

The sources listed here were opened on 21 December 2026. Undated items are identified as such. The wavelength factor is a computed comparison, and the horizon air mass is a model value, not a measurement of every sky.

- [B-NASA] NASA Space Place, Why Is the Sky Blue?, updated 3 December 2026; read 21 December 2026: //spaceplace.nasa.gov/blue-sky/en/
- [B-NWS] National Weather Service Flagstaff, Why is the sky blue?, undated; read 21 December 2026: //www.weather.gov/fgz/SkyBlue
- [B-BAIRD] Christopher S. Baird, West Texas A&M University, Why is the sky blue?, 28 March 2013; read 21 December 2026: //wtamu.edu/~cbaird/sq/2013/03/28/why-is-the-sky-blue/
- [B-GIBBS] Philip Gibbs, Physics FAQ, Why is the sky blue?, 1997, hosted on the UC Riverside mathematics server (math.ucr.edu); read 21 December 2026
- [B-EBSCO] EBSCO Research Starters, R. Sheposh, Rayleigh Scattering, 2020; read 21 December 2026: //ebsco.com/research-starters/chemistry/rayleigh-scattering
- [B-YOUNG] Andrew T. Young, Airmass, copyright 2007-2020; read 21 December 2026: //aty.sdsu.edu/explain/extinction/airmass/intro.html
- [B-HYPER] HyperPhysics, R. Nave, Georgia State University, Blue Sky and Rayleigh Scattering, undated; read 21 December 2026: //hyperphysics.gsu.edu/hbase/atmos/blusky.html
- [B-UCAR] UCAR Center for Science Education, The Colors of the Sky, copyright 2026; read 21 December 2026: //scied.ucar.edu/kids/sky-wonders/colors-sky
- [B-SEA] NOAA National Ocean Service, Why is the ocean blue?, updated 23 September 2026; read 21 December 2026: //oceanservice.noaa.gov/facts/oceanblue.html

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| B001 | Sunlight looks white and contains every visible color. | B-NASA, B-UCAR. Sunlight crosses the air as parallel red, yellow, green and blue stripes; it is not a prism or a creation of new colors. Violet is omitted from the picture. |
| B002 | Air is mostly nitrogen and oxygen molecules, far smaller than a light wave. | B-BAIRD, B-NWS, B-EBSCO. Small neutral dots represent gas molecules; they never turn blue or glow. Molecule sizes and spacing are not to scale. |
| B003 | Tiny scatterers redirect shorter wavelengths much more strongly: Rayleigh scattering. | B-GIBBS, B-EBSCO, B-HYPER. The rays carry the motion; molecular dots are deliberately small. |
| B004 | Scattered blue reaches the eye from all over the sky. | B-NASA, B-UCAR. Six blue arrows at each of four molecular locations point up, down and along four diagonals, including backward directions, with none along a stripe. Four large sky arrows begin at widely separated points on sunlight rays and reach the eye from upper left, above, upper right and right. The blue sky deepens in place on each arrival. |
| B005 | Scattering redirects light without changing its color. | B-HYPER describes elastic scattering. Blue remains blue and red remains red; there is no absorbing surface or mirror. |
| B006 | Red scatters too, just much less; most longer-wavelength light carries on. | B-NWS, B-NASA. One short red side-arrow grows at the third molecule. Red, yellow and green stripes continue straight to the far edge throughout the close-up. Arrow counts are schematic, not photon statistics. |
| B007 | The scattered amount varies with the inverse fourth power of wavelength. | B-GIBBS (1997), B-EBSCO (2020). Applies to scatterers much smaller than the wavelength; no fixed wavelength defines the whole color blue or red. |
| B008 | About 9 to 10 times more scattering at 400 nm than at 700 nm. | B-EBSCO gives 9.4; B-GIBBS gives approximately 10 from the fourth-power ratio. 400 nm is the violet edge, 700 nm deep red; for a middle blue near 450 nm the same fourth-power ratio is (700/450)^4, about 6. The factor always carries both wavelengths. The readout always says 9-10x with both wavelengths directly underneath: dim before scattering, amber during its beat, white afterward. No intermediate ratios are displayed. |
| B009 | Light from a sun on the horizon crosses about 38 times as much air as light from overhead; most blue scatters away, leaving red and orange sunsets. | B-YOUNG, copyright 2007-2020, gives about 38 at the horizon at sea level for a molecular atmosphere. This is a model value for clean air; aerosols and water vapor can make effective air mass larger. B-NASA supplies the longer-path sunset mechanism. No sunset is drawn. |
| B010 | Violet scatters even more than blue, but sunlight contains less violet and our eyes are less sensitive to it. | B-NWS, B-GIBBS, B-UCAR. The picture omits violet rather than showing it passing straight. Upper-atmosphere violet absorption is not used as an explanation. |
| B011 | The sky does not reflect the ocean; the sea's color has its own cause. | B-NASA explains atmospheric scattering; B-SEA explains water absorbing red light. No ocean is depicted. |
| B012 | Clouds are white because large droplets scatter visible colors about equally. | B-HYPER, B-GIBBS. Molecules rather than dust or droplets produce the blue-sky mechanism here; no cloud or dust is drawn. |
| B013 | Space looks black because it has almost no air to scatter sunlight toward the eye. | B-NWS. This does not claim the sun is absent or that the atmosphere looks black from every viewpoint in space. |
| B014 | The drawing shows a few rays where real sunlight is continuous. | B-HYPER and B001-B006. Schematic arrows indicate direction and relative scattering, not individual countable photons, true speeds or measured intensities. |
| B015 | The sun remains whitish, and the final sky is blue with rays directed toward the viewer. | B-NASA, B004. The diagram holds its completed outside view; the on-screen factor retains its wavelength comparison. The viewer is a neutral schematic person. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Complete calm outside view at the opening: three pale warm white sunlight rays cross above the viewer to the right edge, and four scattering points sit on those rays. | Shared Night lab palette, 44-pixel title, 36-pixel labels, 64-pixel readout, 10-pixel outside sunlight rays, 16-pixel colour stripes, 14-pixel blue spray strokes and 36-40-pixel blue arrowheads. Close-up gas dots are 20 pixels across with light outlines and sit at the beam center, with arrows hidden beneath them at rest. The three 10-pixel patch dots share their fill and outline. Sunlight remains lighter than every sky tint; the viewer near x=820 faces up and right. The sky region is depicted air, not a painted page background. |
| Shared direct Zoom into a 240 by 220 air patch, then back out. | Camera trips take 0.6 seconds. The close-up fills the drawing area. Shared path sampling carries a white light front across parallel colour stripes from 3.0 to 4.8 seconds. Four six-direction blue sprays grow left to right, each over 0.85 seconds from 4.8 to 8.2 seconds; one shorter red side-arrow accompanies the third spray. Camera and close-up mechanism do not move together. |
| The readout is fixed at 9-10x; only its emphasis changes when the first blue spray starts. | Amber identifies that mechanism. Red is a semantic light color, not an extra warning. The 9-10x result is about scattering at 400 nm versus 700 nm, not a universal blue/red factor. |
| Four blue sky arrows travel one at a time from 8.8 to 13.2 seconds, starting beneath four dim dots spread from near the sun through the patch and high center-right to beyond the viewer on sunlight rays. | Each journey takes 1.1 seconds. The sky tint deepens only when a journey finishes. Each growing arrow reaches the eye from a different part of the sky before the next starts; sunlight passes above the head. Light in reality is continuous. |
| Labels stay beside the object they name, with short attachments where needed. | Red and blue labels sit at the left ends of their own stripes. The molecular group name sits below the row with a short leader touching the nearest dot. The air label sits outside the patch at its upper-left corner. The bottom schematic note uses two lines so its type stays at least 36 pixels. The completed outside state holds from 13.2 to 16 seconds. |


## How does the Doppler effect work?

### Bibliography for this page

The two sections below were opened on 24 December 2026 for the supplied research. Section dates were not stated in that material. Drawing counts and pixel spacings are our own arithmetic, not measured sound data.

- [D-UP] OpenStax, University Physics Volume 1, section 17.7, The Doppler Effect; section date not stated; read 24 December 2026: //openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect
- [D-CP] OpenStax, College Physics 2e, section 17.4, Doppler Effect and Sonic Booms; section date not stated; read 24 December 2026: //openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| D001 | A steady siren sends squeezes of air, called sound waves, at a steady rate; each spreads outward. | D-CP, D-UP. A circle is a two-dimensional section of a spherical compression front. The bottom note defines every arc as one squeeze of air. |
| D002 | Each circle stays centered on the spot where it was made. | D-UP, D-CP. Its emission position is fixed in still air, including after the source has moved. Circles never slide with the van. |
| D003 | A parked siren has evenly spaced circles and the same arrival rate on both sides. | D-UP, D-CP. Both listeners are still, with equal ear-to-source distances in the top lane. |
| D004 | A moving siren starts each new circle farther along; the fronts are closer ahead and farther apart behind. | D-UP, D-CP. Uniform subsonic motion; circles are nested and never touch or cross. The van remains between both listeners throughout the count. |
| D005 | All sound fronts travel at the same speed through the air. | D-UP, D-CP. Still air is assumed. Both lanes use the identical radius-per-second equation, stroke width and brightness. Higher pitch is never shown as a thicker or brighter wave. |
| D006 | More waves arriving each second mean higher pitch ahead; fewer mean lower pitch behind. | D-UP, D-CP. The two stationary listeners compare arrival counts over equal time windows. Frequency is waves per second, written Hz. Moving listeners are outside this picture. |
| D007 | Textbook example: a 150 Hz train horn at 35 meters per second is heard as 167 Hz coming and 136 Hz going. | D-UP, D-CP, opened 24 December 2026. The textbook assumes sound speed 340 meters per second; 150 times 340 divided by 305 is about 167.2, and divided by 375 is 136.0. These are rounded example values, not the drawing's counts or a historical attribution. |
| D008 | The siren itself never changes its note because of this motion. | D-UP, D-CP. This explanation assumes a steady emitted note rather than a real siren deliberately changing its sound. |
| D009 | At steady speed, pitch does not keep rising as the siren gets closer; loudness does. Pitch is highest far off on a nearly direct approach, then slides down as it passes. | D-UP supplies the directional Doppler relation and passing-source change; the supplied research distinguishes rising loudness from pitch in the usual unobstructed passing-siren example. The drawing isolates ahead and behind and does not depict a pass or claim every real acoustic environment has the same loudness curve. |
| D010 | The drawing exaggerates the siren's speed to one third of the speed of its waves, far faster than any fire engine. | Drawing choice identified in the supplied research, using the D-UP and D-CP relation. The depicted words moving, speed exaggerated stay visible with labels off. The exact ratio is stated in the page text and reader note; playback seconds and pixels are schematic. |
| D011 | The top listeners count 4 and 4; bottom left counts 3 and bottom right counts 6 over equal 5.8-second windows. | Our own arithmetic, not measurements. Period 1.45 seconds with half-period emission phase, wave speed 102/1.45 pixels per second. Parked source x=640; moving source x=538 plus wave speed times elapsed/3, ending at x=674. Ears x=130 and x=1150. Crossings are emitted time plus ear-to-emission distance divided by wave speed. Parked spacing 102 pixels, ahead 68, behind 136. Counts come from those same drawn circles at their exact ear intersections; no interpolated counts. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Both complete lanes, vans, listeners, wave fields, settings and zero counters exist in the opening. | The sources have emitted for long enough to fill both panels already. Recurrent fronts originate beneath each van's roof light; individual fronts and arrival glows are not advertised parts. Both retained wave fields have persistent geometry. |
| Shared Comparison uses two copies of the same lane painter and one clock, differing only in source motion. | The requested sequential windows are 0.6-6.4 seconds parked and 6.7-12.5 seconds moving. Before each window its lane is frozen at the start; after it, at the end. Every radius grows linearly at the same speed while its lane runs. Shared arrivals mark analytic ear intersections. |
| The drawing is a schematic with exaggerated speed, not a real vehicle measurement. | Equal panel sizes, identical vans and listeners, fixed ear positions and one common count scale keep the comparison aligned. The moving lane's short arrow points right. Every label has an opaque local backing clear of its source and ear; waves are clipped behind these backings. |
| Amber identifies the wave mechanism; the completed right-hand 6 is the sole coral emphasis. | All fronts retain identical line widths and brightness. Counters use 60-pixel type; words use at least 36, title 44. A selected counter gains an underline, including the coral 6. |
| Pitch words and the hold stage change together at 12.5 seconds. | Both pitch words remain pitch ? during the count, then lower pitch on the left and higher pitch on the right. The last actual crossings occur earlier inside the window. No source, front, glow or counter moves during the 12.5-16-second hold. |
| The note says Each arc is one squeeze of air, spreading out. | Title, stage and note are annotations; labels off hides only those. Settings, exaggeration wording, counts and pitch words remain depicted content. Only wave counts change numerically during playback, and every value is true at that instant. |


## How do pulleys work?

### Bibliography for this page

- [P-UCSB] UC Santa Barbara, demonstration 20.09, Small pulleys; source date not stated; read 2026-12-28: //web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html. Read: first two assemblies, balance, travel, work and lower-wheel weight.
- [P-WES] Wesleyan, demonstration 1M20.11; source date not stated; read 2026-12-28: //physicsdemos.site.wesleyan.edu/home/mechanics/1m/1m20-11-pulley-advantage/. Read: scale and load arrangements; the loop illustrates two supports. The added redirect uses P-UCSB.

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| P001 | A fixed overhead wheel turns a downward pull into a lift; one rope length supports the load and the pull equals its weight. | P-UCSB, first assembly; P-WES, scale and load arrangements. Ideal steady motion, negligible rope and wheel weight, no friction or stretch. |
| P002 | Adding a wheel that rides with the same load gives two upright supporting lengths of the same rope; the pull is half as strong. | P-UCSB, second assembly, balance and lower-wheel weight; P-WES, two supports. Uniform tension makes two equal upward forces balance the same weight. The fixed redirect changes direction only. |
| P003 | Each supporting length gets one step shorter when the load rises one step; both lost lengths add up to two steps at the hand end. | P-UCSB, travel. Constant rope length requires the free end to gain the total length lost above the moving wheel. One lost length gives one step at left. |
| P004 | Half the force over twice the distance is the same amount of work. | P-UCSB, work. Ideal steady comparison of equal loads rising equal heights. No energy saving is implied. |
| P005 | This comparison assumes steady speed and leaves out friction, rope stretch and the weight of the rope and wheels. | P-UCSB, balance and lower-wheel weight; P-WES, scale and load arrangements. These are model assumptions, not readings from a real machine. |
| P006 | Friction and a moving wheel with appreciable weight require a pull greater than half the load weight; starting from rest takes extra force. | P-UCSB, lower-wheel weight and balance. The supplied research distinguishes steady balance from starting acceleration. Short start and stop ramps are a timing convention; arrows represent the steady segment only. |
| P007 | Equal sharing depends on both supporting lengths hanging vertically; the free end is not a third support. | P-UCSB, second assembly and added redirect; P-WES, two-support loop. The downward free end leaves the fixed wheel and never contacts the moving load. Slanted spans are outside this drawing. |
| P008 | Both blocks rise 110 drawing pixels. The left hand moves down 110 and the right 220. | Each 150 by 96 block starts at top y=518 and finishes at y=408. The fixed wheels have radius 56 at y=236. A straight link joins the moving wheel to its block as the center rises from y=438 to 328. Both handles start at y=296. |
| P009 | Each rope keeps its length. Both weight arrows measure 84 pixels. The left support and pull arrows measure 84 each. Each right support and pull arrow measures 42. | P001-P004 give the steady force ratios. The left runs and semicircle total 342 + 56 pi pixels. The right runs and two semicircles total 530 + 112 pi pixels. Arrow lengths encode relative forces without units. |
| P010 | Two solid coral pieces of 110 pixels fit end to end beside the right 220-pixel path. One fits the left 110-pixel path. | P003 shown at the heights lost by the supporting runs. The pieces bend under the loads together, keeping their full lengths. Dashed coral outlines remain at the sources. The middle tick divides the right pair at y=406. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| The complete calm comparison is present at zero, with one shared ceiling beam and starting-level line. | The block, word load, downward weight arrow and load rise are identical on each side. The single changed setting is a wheel that rides with the load. Titles, current stage and ideal note are annotations; labels off leaves depicted words and scales. |
| Both copies share a 16-second Comparison clock. Pulses trace both ropes from 0.6 to 3.6 seconds. | The pulses are transient. Quiet full-size outlines show where the supports grow from 3.6 to 5 seconds and the pulls grow from 5 to 6.4. A light core marks the part of each supporting run that will shorten. |
| Lift runs from 6.4 to 10 seconds, linearly except for the first and last 0.216 seconds. | The moving wheel and load share exactly one translation. Its rotation keeps the anchored strand stationary; the fixed wheel rotates by the free-end travel divided by radius. Arrows encode steady balance, not the acceleration ramps. |
| Weight and support arrows become quieter during the lift. Both pull arrows and their names stay amber. | Solid 16-pixel coral strokes grow beside the lost heights. They travel together from 10 to 12.8 seconds, leaving dashed outlines beside the loads through the hold. |
| Both rulers start at y=296 with a 110-pixel tick interval. The pull names and distances share baselines across the two sides. | The 42-pixel pull names sit above 60-pixel results beside the paths. The question marks change to 1 step and 2 steps at 12.8 seconds. The answer holds through 16 seconds. |
| The bottom note says Ideal: steady lift, no friction, weightless wheels.; wider fonts use Ideal: steady, frictionless, weightless. | The drawing is schematic, and the text and reader note additionally exclude rope weight and stretch. No real force reading, efficiency or practical procedure is claimed. |
