# Black holes: fact and simplification ledger

26 November 2026. Covers every explanatory label, number, shape and motion in
the eight pieces and their review scenes. Common display labels such as
“Outlined parts”, “Exploded parts” and “Pulled-out part” describe editor actions,
not astronomical claims.

**Evidence boundary:** network use was prohibited. No reference was fetched or
opened outside this folder. Local models consulted: `FACTS.md`,
`docs/astro/FACTS-ASTRO.md`, `docs/astro2/FACTS-ASTRO2.md`, the associated
black-hole and star-life library descriptions, and the physics clock code.
The publication/textbook bases below are established subject-knowledge pointers,
not a fresh source search. Exact wording, page references and bibliographic
details not contained locally are **UNVERIFIED against primary copies**.
No observational pixel or waveform dataset is supplied or invented as data.

## Basis key

| Key | Basis / what it supports |
|---|---|
| GR | Hartle, *Gravity* (2003); Schwarzschild geometry, horizons, static clocks and gravitational redshift. Local Astro2 ledger gives `Rs≈2.953339382 km` per solar mass. |
| STAR | Carroll & Ostlie, *An Introduction to Modern Astrophysics*, 2nd ed. (2007), stellar evolution and compact remnants; Heger et al. (2003), ApJ 591, 288, massive-star fates. Local Astro star-life ledger explains neutron-star alternatives and failed/direct collapse. |
| SMBH | Volonteri (2010), *Astronomy and Astrophysics Review* 18, 279, formation of supermassive black holes; accretion, mergers and uncertain seeds. Local Astro2/galaxy ledgers supply the general galaxy context. |
| KERR | Kerr (1963), *Physical Review Letters* 11, 237; standard stationary Kerr metric as treated in GR textbooks. Horizon and stationary-limit formulas below. |
| JET | Blandford & Znajek (1977), MNRAS 179, 433; Begelman, Blandford & Rees (1984), *Reviews of Modern Physics* 56, 255; accretion-powered active nuclei and relativistic jets. These identify physical mechanisms, not proof of one launch model for every source. |
| LENS | Schneider, Ehlers & Falco, *Gravitational Lenses* (1992), point lens/thin lens and aligned Einstein rings. Also local Astro2 lensing ledger. |
| EHT19 | Event Horizon Telescope Collaboration (2019), *First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole*, ApJL 875, L1. First M87* image publication; April 2017 observations and emission surrounding a central brightness depression. |
| EHT22 | Event Horizon Telescope Collaboration (2022), *First Sagittarius A* Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole in the Center of the Milky Way*, ApJL 930, L12. First Sgr A* image publication; April 2017 observations. |
| GW | Abbott et al. / LIGO and Virgo (2016), *Observation of Gravitational Waves from a Binary Black Hole Merger*, PRL 116, 061102. GW150914 date, original inferred masses and radiated energy. |
| HAWK | Hawking (1975), *Particle Creation by Black Holes*, *Communications in Mathematical Physics* 43, 199–220. Semiclassical black-hole temperature and radiation prediction. |

## Conventions shared by every piece

| Visible choice | Meaning and qualification |
|---|---|
| Navy ground, teal/blue structures, amber light, coral emphasis | Existing FLAT palette. Colours are illustration conventions, not calibrated optical colours, measured thermal spectra or EHT brightness data. |
| Dark circles with teal boundaries | Black-hole/event-horizon **coordinate symbols**, except the separately labeled EHT shadow. A horizon is not a solid luminous surface. No central singularity or material sphere is depicted. |
| Glows and light dots | Luminous gas, source light or annotation. Dot counts, widths and brightness do not encode measured flux or particle number. |
| `p` build and highlights | Presentation animation only; they do not change the underlying mass, time, horizon or measurement. Partial builds are not completed scientific diagrams. |
| `t` and `phase` | Arbitrary display time, never actual astrophysical seconds unless stated as a historical detection date. A host must not infer speed from these markers. |
| “MODEL”, “schematic”, “not to scale” and qualifiers | Deliberate scope labels. Removing all labels removes these too; retain the necessary explanation in the host composition. |
| Parts explosion, pull-out, coral selection and debug outlines | Editing demonstrations, explicitly marked as altered geometry. They are not alternate physical states. All real semantic labels are at least 36 design px. |
| Star motes in the ground | Decoration, not a catalog, simulated stellar density or a count of objects. |

## 1. Formation and scale

| Label / visible feature | Claim and basis | Simplification / limit |
|---|---|---|
| “From a massive star to a black hole”; “One possible core-collapse outcome” | A sufficiently massive collapsing stellar core can form a black hole. STAR. | This is a possible channel, not the fate of every massive star. Core structure, composition, mass loss, rotation and binary interaction matter. |
| “Core collapses”; “Pressure support fails”; contracting bright core and inward arrows | Loss of effective support allows core collapse. STAR. | No equation of state, fusion shells, neutrino dynamics, shock or realistic collapse timescale. “Pressure support fails” does not mean all pressure vanishes. |
| “Black-hole remnant”; “Event horizon”; arrow to a dark boundary symbol | Collapse can leave a black-hole remnant, bounded by an event horizon. GR, STAR. | The before/after panels are comparison stages. The remnant is already visible alongside the animated input core. No exact stellar-to-remnant radius ratio. |
| “MODEL · sizes and timing arbitrary; explosion optional”; “Other cores leave neutron stars; outcomes vary” | Direct/failed collapse can occur; other cores make neutron stars. STAR and local Astro ledger. | No fixed initial-mass threshold, guaranteed supernova, or two remnants from one star. |
| “Stellar to supermassive”; “Many large galaxies have central supermassive black holes” | Central massive black holes are common in large galaxies. SMBH. | Does not assert every galaxy hosts one or that the black hole supplies the galaxy's total binding force. |
| “Mass in Suns · equal gaps mean equal ratios”; ticks 10, 1,000, 1 million, 1 billion | Mass ruler is `x=140+125(log10(M/Msun)−1)`, with short ticks at every integer decade from 1 to 9. | Log mass scale, not a linear length axis. The smallest illustrated example is 10 Suns; it is not a lower mass bound. |
| “10 Suns”; “Rs ≈ 30 km” | Chosen stellar example: `Rs=2GM/c²≈2.953339382 km × M/Msun`; 10 gives 29.533 km. GR/local Astro2. | Rounded, non-spinning, uncharged Schwarzschild areal coordinate radius. Not an observed object or shadow size. |
| “Galaxy-centre example”; “1 million Suns”; “Rs ≈ 3 million km” | Chosen supermassive example has 100,000 times the mass and Schwarzschild radius of the 10-Sun case: 2,953,339 km rounded. GR, SMBH. | Not Sgr A*'s or M87*'s measured mass. Both the centre icon and stellar icon are independently enlarged for legibility. |
| Spiral strokes around the centre | A galaxy provides context for a central black hole. SMBH. | Invented spiral morphology; no arm count, galaxy type distribution, orbit model or surveyed star positions. Central black hole does not emit the drawn galaxy light. |
| “Seeds grow by accretion and mergers; origins uncertain” | Gas accretion and black-hole mergers build mass; seed channels remain a research question. SMBH. | Does not choose between stellar seeds, direct gas-collapse seeds or other proposals. Does not imply all SMBHs came from one ordinary star. |
| “Rs = 2GM/c² · non-spinning MODEL; icons not to scale” | States the formula and explicitly separates numerical scale from illustrative icon size. GR. | Proper radial distances and Kerr structure are outside this view. |

## 2. Kerr and Schwarzschild

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Spin changes the surroundings”; “Same mass · ideal uncharged black holes”; “Non-spinning / Schwarzschild”; “Spinning · Kerr” | Schwarzschild is the zero-spin member; Kerr describes stationary rotating uncharged holes. GR, KERR. | Vacuum equilibrium idealization; no surrounding matter, evolution or charge. Same coordinate scale `72 px/(GM/c²)` in both panels. |
| “Spin a* = 0.80” and supported variable values | `a*=Jc/(GM²)`. Display clamps 0–.98, avoiding extremality. | Positive magnitude only; no negative-spin/retrograde comparison or measurement. |
| Teal horizon, blue ergosphere and outer curve | In `GM/c²` units, `r+=1+sqrt(1−a*²)` and `r_static(θ)=1+sqrt(1−a*² cos²θ)`. θ is from the spin axis. | Drawn as a polar `r–θ` section using Euclidean page coordinates. It is not intrinsic geometry, a true apparent image, or a proper-distance ruler. |
| Blue band pinches to zero at poles; default horizon 1.6, equatorial outer boundary 2 | Direct consequences of the formulas for .8 spin. At zero spin both equal 2 everywhere. | The filled even-odd band is exactly the region between these two coordinate curves. Stroke width is annotation. |
| “Ergosphere: outside horizon; cannot remain stationary” | Outside the horizon but within the outer static limit, a timelike observer cannot stay fixed relative to distant stars; frame dragging requires rotation. KERR. | This is not the no-escape boundary: escape from the ergosphere is possible. No Penrose-process demonstration. |
| Dashed axis; external amber “Spin cue” | Identifies rotation axis and a rotating annotation. | The cue is deliberately outside the black-hole diagram. Its trajectory and speed are not matter/photon motion or frame-dragging rates. |
| “MODEL · r–θ coordinates, not proper distances or a photo” | Explicit coordinate-diagram boundary. | No hidden ray-tracing or ring-singularity claim. |

## 3. Accretion and jets

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Accretion powers an active nucleus”; “Quasar: a very luminous active galactic nucleus” | Quasar emission is powered by accretion onto a supermassive black hole. JET; standard astrophysics. | Selected engine view, not an entire host galaxy or a luminosity threshold. |
| “Accretion disk”; “Hot orbiting gas”; warm elliptical strokes | Dissipation in accreting gas produces radiation. Gas orbits outside the hole. | Illustrative oblique projection; no disk inner-edge/ISCO claim, temperature calculation, radiative transfer or strong-gravity light bending. |
| Orbiting bright dots, angular speed decreasing outward | Qualitative differential rotation; the illustrative law is proportional to `r^(-3/2)`. | Chosen screen radii and speed do not produce a physical mass or period. Inward viscous transport and turbulence are omitted. |
| “Relativistic jets”; “Launched outside / the event horizon”; opposed cones and outward moving plasma markers | Some active nuclei launch relativistic magnetized outflows outside the horizon. JET. | Cones are geometric symbols with arbitrary length and speed. No jet escapes from inside. No magnetic-field or acceleration solution is shown. |
| “Black hole” and its leader | Identifies central horizon symbol. GR. | Not a visible emitting surface. The disk is not a foreground EHT reconstruction. |
| “Only some accreting black holes launch strong jets”; jets-off “A bright disk can shine without strong jets” | Strong jet production is not universal in accreting sources. JET. | Optional jets control a qualitative example, not a parameterized radio-loudness model. |
| “MODEL · jets launch outside; no escape from inside” | Future-directed signals from inside an event horizon cannot reach the outside. GR. | Horizon teal rim remains only an annotation. |

## 4. Gravitational lensing

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Light bent by a black hole”; “Side view · source behind the lens”; “Source”, “Black-hole lens”, “Observer” | Gravitational deflection allows light from behind a lens to reach an observer along multiple directions. LENS. | Point lens and aligned distant source, weak-deflection regime. Icons, angular deflections and lengths are not a shared physical scale. |
| Two amber broken source-to-observer paths, animated light dots | Two paths in a meridional section of the aligned lens geometry. LENS. | Thin-lens approximation puts deflection at one plane; real paths curve continuously. Only two of the azimuthally equivalent paths are drawn. Equal marker speed is presentation timing. |
| “Weak-field thin-lens MODEL: bend at one plane”; “Two of many paths shown; angles and distances exaggerated” | Explicit approximation and layout disclosure. | No near-horizon geodesics, photon sphere, strong-field loop images or deflection values. |
| “Observer sky view · exact source–lens alignment”; “Einstein ring”; “Background source’s image”; “Symmetry makes a full ring” | An ideal axisymmetric aligned point lens forms an Einstein ring image of a background source. LENS. | Chosen radius 157 design px has no specified angular meaning. Ideal thin ring with no finite source structure, shear or occultation. |
| “Cross: lens direction”; cross in otherwise empty centre | Lens direction on the observer's sky. | Cross is an annotation, not a physical emitter or shadow shape. |
| “Off-axis: no full ring” | Breaking exact point-source alignment yields separated images in the ideal point-lens model. LENS. | Does not simulate finite-source arcs or multiple extended lenses. |
| “Ideal aligned point-lens MODEL; no angular size is specified”; “Different from a black-hole shadow or EHT bright ring” | Separates a distant-source Einstein ring from strong-field black-hole shadow/emission morphology. | No conflation with the next asset's bright ring. |

## 5. Event Horizon Telescope

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Event Horizon Telescope”; “M87* · first image published 2019”; “Giant elliptical galaxy M87” | First EHT M87* result published in 2019, central black hole of M87. EHT19. | Historical result, not a claim about the latest EHT image. |
| “Sgr A* · first image published 2022”; “Milky Way centre” | First EHT Sgr A* image published in 2022. EHT22. | No inferred variability movie or comparison of spin values. |
| “Observed in April 2017” in both views | Both first-image results used the April 2017 EHT campaign. EHT19, EHT22. | Publication years are deliberately distinguished from acquisition year. |
| “Bright ring: light from hot gas”; “Gravity bends its light”; amber thick arc with bright side | Emission from plasma near the hole is shaped by relativistic light propagation, as well as plasma structure and motion. EHT19/22. | Arc intensity, orientation and width are an original sinusoidal design, identical for both examples. Not pixels, a best-fit model, calibrated colour, photon-ring resolution or a spin indicator. |
| “Dark centre: a shadow”; “Not the horizon’s surface”; dark inner disk | The emission depression is associated with the black-hole shadow, influenced by capture and lensing of light. GR, EHT19/22. | The shadow is an apparent feature, not the event horizon itself. Crisp circular fill simplifies a reconstruction with finite resolution and uncertain brightness. |
| “Original schematic”; “Not observation pixels”; “SCHEMATIC · no measured size, spin or brightness” | Provenance of our assets. | No source images were copied. Equal on-screen sizes convey no real size/distance/angular-size ratio. Annotation pulse is not observed variability. |

## 6. Merger, gravitational waves and GW150914

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Two black holes merge”; “GW150914 · detected 14 September 2015” | GW150914 was detected on that date; its signal is consistent with a binary black-hole merger. GW. | Detection date at Earth, not the source's local merger date; announcement was in 2016. |
| “Initial masses ≈ 36 + 29 Suns” | Original source-frame component mass estimates were approximately 36 and 29 solar masses. GW. | Rounded central estimates, not exact values, detector-frame masses or the latest parameter inference. Measurement uncertainties are not plotted. |
| “Waves carry ≈ 3 Suns of energy”; “Energy equivalent: E = mc²” | About three solar masses of mass-energy were radiated as gravitational waves. GW. | “Suns of energy” means mass-equivalent energy, not three stars, ejected matter or a literal subtraction giving an exact remnant mass. |
| “Inspiral: orbit shrinks”; “Merger: one horizon forms”; “Ringdown: remnant settles” | Orbital energy/angular momentum loss drives inspiral; a common horizon forms; the perturbed remnant relaxes. GR/GW. | Circles, equal diagram offsets, radius law and fade are arbitrary; no centre-of-mass orbit, mass-ratio radius scaling or horizon-finder simulation. |
| Increasing orbit phase, two silhouettes blending into one wobbling ellipse | Schematic stages from inspiral to a perturbed remnant. | The ellipse wobble is a visual metaphor for settling, not directly observed horizon deformation. Its timescale/amplitude are arbitrary. |
| Outward expanding faint ellipses | Gravitational waves propagate away and carry energy. GR/GW. | Wavefront symbols do not model tensor polarization or spacetime strain. They are not gas, matter shells or sound waves. |
| “Inspiral”, “Merger”, “Ringdown” above synthetic curve; “Chirp MODEL: rising frequency and amplitude; then damping” | Qualitative chirp and ringdown behavior of a merging binary. GW. | The piecewise waveform is synthetic, not recorded detector strain or a GR template. It is continuous at `.72` but not intended as a calibrated signal. |
| Cursor; “Synthetic strain vs display time; not sound in space” | Identifies the chosen diagram phase along a qualitative strain trace. | No Hz, seconds or strain amplitude calibration. Display duration ten seconds is not GW150914's duration. No audio is generated. |

## 7. Hawking radiation

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Hawking radiation”; “THEORETICAL · not observed from black holes” | Semiclassical radiation prediction; no established direct detection from astrophysical black holes. HAWK. | The task explicitly requests this status. No current literature search was possible; analogous laboratory phenomena are not claimed as black-hole detections. |
| “Temperature (K)”; “T ∝ 1/M”; “More mass → colder” | For an uncharged nonrotating hole, `T_H=ℏc³/(8πGMk_B)≈6.17×10^-8 (Msun/M) K`. HAWK. | Rounded coefficient; spin/charge change the law. Temperature here is referenced to infinity. |
| “M = 1.0e+1 Suns”, “T ≈ 6.17e-9 K”; million-Sun example `1.0e+6`, `6.17e-14 K` | Substitution in the same formula. | Chosen examples, not observed temperatures. `e` notation is scientific powers of ten. |
| Mass ticks 1, 1,000, 1 million, 1 billion; temperature ticks `6.17e-8`, `6.17e-11`, `6.17e-14`, `6.17e-17` | Corresponding inverse-law values. | All four are reference ticks, not measurement points. |
| Descending straight line, pulsing cursor; “Mass in Suns · both axes logarithmic” | An inverse relation is a straight line of slope −1 on log-log axes. Cursor is the supplied mass and computed temperature. | Pulse denotes selection; no varying radiation strength, observed thermal glow or physical mass oscillation. |
| “Non-spinning, uncharged MODEL; no particle-pair cartoon” | States the Schwarzschild scope and avoids literal pair-creation imagery. | No claim that particle pairs form at a precise surface or that a positive-energy particle emerges from inside. No net mass-loss timescale, ambient-accretion balance or evaporation endpoint. |

## 8. Gravitational time dilation and redshift

| Label / feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Gravity changes clock rates and light”; “Schwarzschild MODEL · clock positions schematic” | Clock rates at different gravitational potentials differ; gravitational redshift connects static measurements. GR. | Fixed nonrotating, uncharged background, supported clocks. Screen separation is not the printed coordinate radius. |
| “Horizon”; dark symbol | Schwarzschild event horizon at `Rs`. | Not a place where a static clock can sit; no observer at or inside it is illustrated. |
| “Supported near clock”; “Far-away clock”; “Reference rate = 1” | Compare a static clock outside the horizon with the ideal distant reference at infinity. GR. | Holding the near clock requires acceleration. No free-fall observer or Doppler effect; infinity is represented symbolically on a finite page. |
| “r = 1.333 Rs”, rate `.500 × far-clock rate`; `r=1.050 Rs`, rate `.218` | `dτ/dt = sqrt(1−Rs/r)`. At exact `4/3 Rs` it is .5; at `1.05 Rs` it is approximately .21821789. | Radius labels round the underlying exact chosen input. The source retains full precision when computing ratios. |
| Clock hands advance at differing rates | Near hand has phase `t×rate`; reference phase is `t`. | Both start synchronized for the illustration. Their four-second full-turn reference period is an arbitrary display period, not a clock's specified accuracy or gravitational experiment. |
| “Rate = √(1 − Rs/r) · wavelength × 2.000” (or `4.583`) | For photons emitted by the static near source and received at infinity, `νfar/νnear=rate`, `λfar/λnear=1/rate`, `z=1/rate−1`. GR. | Ideal same spectral feature in vacuum; no source motion, finite receiver radius, cosmological redshift or spin effects. |
| “Light received farther away: longer wavelength”; separated wave samples and rightward arrow | Gravitational redshift lowers received frequency and lengthens the measured wavelength. GR. | The two sinusoids compare local samples, not a numerical photon journey. They have equal arbitrary display propagation speed and differing temporal frequencies. They do not claim changing locally measured light speed. |
| “Far reference at infinity; clocks supported, not falling” | Essential scope reminder. | No time-stopping claim for an infaller; the helper never evaluates a static observer exactly at the horizon. |

## Review status

Equations, option bounds and geometry relationships have local numerical checks.
Those checks do not verify textbook wording or observational metadata against
primary copies. Rendered type, image composition, motion legibility, scientific
review and artistic acceptance remain separate gates. See `ASSETS-BLACKHOLES.md`
and `REPORT.md` for reproducible commands and receipt identities.
