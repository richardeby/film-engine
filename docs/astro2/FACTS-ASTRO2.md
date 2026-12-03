# FACTS: Astro2 asset claims and simplifications

For Claude's review, 26 November 2026. Covers the eight files under
`explain/pieces/astro2/`, their shared helper, the default labels, and every plate
of `scenes/_assets-astro2.js`. This follows the fact-ledger convention of `FACTS.md`.

**Evidence limit:** the task prohibits network access. No reference was downloaded,
browsed or opened outside this folder. The textbook/publication bases below are
identified from established subject knowledge; exact page/section references and
the editions' wording have **not** been checked against copies in this workspace.
They are review pointers, not claims of a fresh literature search. No invented
quotations or observation datasets are used. Numerical formulas are independently
exercised by the local validation script; historical/model parameters are rounded
teaching values, not a new measurement or a claim about the latest best fit.

## Basis key

| Key | Textbook / primary publication basis |
|---|---|
| GR | Hartle, *Gravity: An Introduction to Einstein's General Relativity* (2003), Schwarzschild geometry, circular orbits, geodesic deviation. Carroll & Ostlie, *An Introduction to Modern Astrophysics*, 2nd ed. (2007), compact objects and accretion. |
| COS | Ryden, *Introduction to Cosmology*, 2nd ed. (2017), expansion, thermal history, inflation, recombination, cosmic constituents. Dodelson, *Modern Cosmology* (2003), photon decoupling and perturbations. |
| CMB | Fixsen (2009), *The Temperature of the Cosmic Microwave Background*, ApJ 707, 916: mean temperature near 2.7255 K. Rybicki & Lightman, *Radiative Processes in Astrophysics* (1979), Planck function and spectral conventions. |
| PLANCK | Planck Collaboration (2020), *Planck 2018 results. VI. Cosmological parameters*, A&A 641, A6: baseline flat ΛCDM age near 13.8 Gyr, baryon/CDM/dark-energy density parameters near 0.049/0.265/0.685. Used only for rounded teaching values. |
| GAL | Binney & Tremaine, *Galactic Dynamics*, 2nd ed. (2008), circular speed, mass distributions and dark-matter evidence; Carroll & Ostlie, galactic rotation. |
| LENS | Schneider, Ehlers & Falco, *Gravitational Lenses* (1992), thin/point-lens equation and magnification; GR for gravitational light deflection. |
| ROCKET | Sutton & Biblarz, *Rocket Propulsion Elements*, 9th ed. (2017), momentum balance, effective exhaust velocity, ideal rocket equation and staging. Newton's third law is the elementary mechanics basis. |
| ORBIT | Curtis, *Orbital Mechanics for Engineering Students*, 4th ed. (2020), circular/elliptic Kepler orbits, Hohmann transfer, interplanetary phasing and synodic periods. |

## Conventions affecting every shape and motion

- **Simplified:** flat symbols, palette colours, rounded silhouettes, opacity and
  callout glows are visual conventions. Teal/blue structures, amber luminous
  material/light, coral emphasis do not represent measured spectra or false-colour
  observation products unless a colour key is explicitly shown. Background motes
  are decoration, not a measured field of galaxies or a count of cosmic objects.
- **Presentation, not physics:** `p` staggers/eases the assembly of a diagram, with
  slight group overshoot. No interpretation as a physical growing horizon, changing
  density fraction or expanding atom is intended. At p=1 geometry is settled.
- **Not to scale in time:** disk/light marker motion, plasma drift, star brightness
  accents, exhaust specks and the six-second demonstrations have arbitrary durations.
  The transfer's **relative timing** is Keplerian, but its playback seconds are not
  real flight seconds. Decorative luminous flicker does not assert a variability period.
- Callout rings/colour accents signify selection. All semantic text uses at least
  36 px at native size. Every piece's labels-off option deliberately removes its
  warnings too; the composing scene must retain the appropriate qualifications.
- Generic chart/timeline inputs are authored data. The caller must supply their
  provenance and units; these assets cannot validate new scientific claims.

## Frames 0–1: black holes

| Label / visible feature | Claim and basis | Simplification / limit |
|---|---|---|
| “Black holes: anatomy”; “10 solar masses: Rs ≈ 30 km” | Rs = 2GM/c². Solar-mass conversion used is ≈2.953339382 km per solar mass; 10 gives 29.533 km, displayed rounded. GR. Other supplied masses use the same linear law. | Mass is a chosen example. Diagram normalized to Rs; changing mass does not change screen size. |
| “Event horizon” / “No escape to outside”; black filled disk bounded by a teal circle | In the stationary Schwarzschild model the horizon is the null boundary at r=Rs; future-directed signals from inside cannot reach the outside. GR. | Circle depicts the spherical horizon in a coordinate diagram. It is not a material surface, visible photograph, or apparent black-hole shadow. No singularity is drawn. |
| “Schwarzschild radius” / “Rs = 2GM / c²”; center-to-boundary segment | G is the gravitational constant, M the mass, c light speed. The segment represents the areal coordinate radius. GR. | This is not a measured Euclidean ruler distance through curved spacetime. Only the nonrotating, uncharged solution is shown. |
| “Photon sphere” / “r = 1.5 Rs; unstable”; dashed coral circle, traveling light marker | Null circular geodesics at r=3GM/c² = 1.5Rs are unstable in Schwarzschild geometry. GR. | Equatorial trace of a sphere, not a luminous shell or a stable store of photons. Marker is a symbolic circular null orbit; no perturbation/lensing simulation. |
| “Accretion disk” / “Hot orbiting gas”; warm annulus | Gas can orbit, dissipate energy and emit light outside a black hole. Circular coordinate angular frequency decreases with radius as r^−3/2. GR. | Selected thin-disk picture; no relativistic beaming, radiative transfer, inward drift, lensing or temperature calculation. Not every hole has a disk. |
| “Disk starts at 3 Rs”; annulus inner edge at 156 px for Rs=52 px | Schwarzschild innermost stable circular orbit is 6GM/c² = 3Rs. GR. | This is an ideal disk edge at the ISCO, not a statement that all gas stops there; plunging gas is omitted. |
| “Nonrotating, uncharged model; coordinate radii”; “Face-on schematic, not a camera image” | Explicit scope of the geometry. | Apparent shadow size differs; spin changes the orbit/horizon structure. No photographic claim. |
| “Tidal stretching: spaghettification”; “Unequal gravity stretches an extended object” | Tidal gravity is the spatial variation of gravitational acceleration. Radial stretching and transverse compression are the standard local tidal pattern for radial free fall about a spherical mass. GR. | The extended object is a featureless deformable symbol. No material equation, survival threshold or fluid simulation. |
| “Far side” / “Weaker pull”; “Near side” / “Stronger pull”; both arrows toward hole, near arrow longer | Newtonian intuition: a=GM/r², so acceleration is larger nearer the mass. In the weak-field small-object limit Δa≈2GM L/r³ radially. GR/classical limit. | Arrow lengths are qualitative, not a calculation at those screen radii. The separate `tidalRatio` helper returns the Newtonian acceleration ratio, not a relativistic stress. |
| “Before”; “Stretches lengthwise” / “Squeezes sideways”; “Black hole” | Initial circular symbol, increasing radial extent and decreasing transverse extent, central attractor. | The ellipse is an illustrative cross-section. Its radius law is chosen for legibility; it does not assert area conservation. Initial symbol is a comparison, not a second physical object. |
| “Deformation and arrows exaggerated; not to scale” | Explicit qualification. | This plate does not determine whether disruption occurs outside a particular horizon; that depends strongly on mass and object properties. |

## Frames 2–3: cosmic history

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “History of the universe”; “Early hot state ≈13.8 billion years ago”; “Today” / “≈13.8 billion yr” | Rounded age in the baseline cosmological model. COS, PLANCK. | Age since the early hot Big Bang, not the age of a pre-Big-Bang state, nor proof that a singular t=0 is physically understood. |
| “Inflation” / “Proposed early era”; expanding grid | An inflationary phase is a proposed period of accelerated expansion before the hot plasma era in many models; reheating leads to a hot Big Bang. COS. | The grid illustrates increasing separations and has a display boundary only. No finite universe edge, mechanism, duration or precise start time is claimed. “Inflation is proposed” remains visible. |
| “Hot Big Bang” / “Hot, dense plasma”; warm particles | Early universe was hot and dense, with ionized matter and radiation. COS. | Not an explosion from one point into pre-existing empty space. Dots do not count particles; colours/motions are symbolic. |
| “Neutral atoms” / “≈380,000 years”; nucleus plus cloud and outgoing light arrows | Hydrogen recombination and photon last scattering occurred around this epoch; the falling free-electron density lets CMB photons propagate largely freely. COS. | Extended transition, not instantaneous. Helium recombines earlier; this is not literally the first bound atom anywhere. Cloud stipple symbolizes the probability distribution of one hydrogen electron, not many electrons or a classical orbit. |
| “Atoms let CMB light travel freely” | Pedagogical condensation of recombination/decoupling. COS. | Atoms do not create the CMB at that moment; the radiation already exists. No later scattering, reionization or finite visibility width shown. |
| “Approximate ages since the hot Big Bang”; “First stars” / “≈100–200 million yr” | First star formation is expected in roughly the first few hundred million years; this is a conventional model-dependent teaching estimate. COS. | Not a precisely observed start date. The on-screen note explicitly calls the timing estimated. Glowing dots are not an observed stellar population. |
| “Early galaxies” / “In first billion yr”; irregular clumps | Galaxies form early, within the first billion years. COS. | Deliberately broad interval. No claim that galaxies all began at once or followed a clean star-then-galaxy division; their assembly overlaps. Early galaxies are not forced to be modern spirals. |
| Today's spiral-galaxy symbol | A galaxy symbolizes the mature universe. COS/GAL. | Not all galaxies are spiral; not a picture of the whole universe. |
| “Sequence schematic; spacing is not elapsed time”; “First-star timing is estimated; symbols are illustrative” | Explicit time/geometry qualifications. | Six chosen landmarks are not an exhaustive thermal/structure history. No nucleosynthesis, dark ages detail or dark-energy transition shown. |

## Frames 4–5: cosmic microwave background

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “Cosmic microwave background”; “A nearly perfect thermal spectrum”; “≈2.7 K” / “Blackbody spectrum” | The CMB monopole closely follows a blackbody at about 2.725 K. CMB, COS. | Default temperature 2.725 K is rounded. Curve is the theoretical Planck function, not observed instrument samples. A changed temperature is labeled generically as thermal radiation. |
| “Relative intensity Bν”; “Frequency (GHz)”; y=0,1; x=0,200,400,600 | Bν = 2hν³ / [c²(exp(hν/kT)−1)] with ν in Hz. Divide by peak Bν for plotted y. CMB. | Relative height removes the SI amplitude. The public helper retains SI units W m⁻² sr⁻¹ Hz⁻¹. A changed T rescales the x axis. |
| “Peak ≈160 GHz” / “For intensity per Hz” | hν_peak/kT ≈2.821439372; ν_peak≈58.7893 GHz/K ×T, giving ≈160.2007 GHz at 2.725 K. CMB. | A wavelength spectrum peaks elsewhere. This does not claim λ_peak=c/160 GHz for Bλ. |
| “Planck-law curve; normalized height, not observed data” | Explicit data provenance. | No error bars, residuals, instrument response or foreground model. |
| “CMB: tiny temperature fluctuations”; “Typical fractional variations: ΔT/T ~ 10⁻⁵” | CMB anisotropies are of order tens of microkelvin relative to a mean near 2.7 K, with scale-dependent variation. COS, CMB, PLANCK. | Order of magnitude, not an exact amplitude at every point or angular scale. Dipole and foregrounds are not represented. |
| “Warmer” / “Above the mean”; “Cooler” / “Below the mean”; colour key −100 μK, 0, +100 μK | Positive and negative temperature deviations, with an illustrative microkelvin-scale key. COS. | A bounded trigonometric field, not a Planck/WMAP image or a statistical realization with the measured angular power spectrum. User-selected amplitude changes the key, not the underlying CMB fact. |
| Oval sky, fixed cell pattern; “Synthetic sky pattern; contrast greatly exaggerated” | All-sky-style display of small temperature differences. | A simple oval projection/resampling, not a named equal-area map or real celestial coordinates. Colours are exaggerated. The field is fixed with t; only the reveal and selection rings move. No rapid evolution is implied. |

## Frames 6–7: expansion

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “The expanding universe: Hubble’s law”; “Recession speed grows with distance”; “v = H₀ × d” / “Nearby Hubble flow” | Present-day Hubble-flow relation between recession velocity and proper distance. COS. | The illustrated low-distance regime avoids treating observed redshift as a general v/c conversion. Peculiar motion and bound systems are excluded. |
| “Distance (Mpc)”; “Recession speed (km/s)”; d=0,100,200, v=0,7000,14000; four points on a line | With illustrative H₀=70 km/s/Mpc, v=H₀d; 50/100/150/200 Mpc give 3500/7000/10500/14000 km/s. COS. | Synthetic exact trend, not a fitted galaxy dataset. Distances and velocities are linear coordinates, not a map. |
| “Farther → faster” / “Ideal trend”; “H₀ = 70 km/s/Mpc is illustrative; local motions omitted” | The Hubble-flow trend for chosen H₀. | No claim to resolve the Hubble tension or cite a current best estimate. Supplied H₀ changes numerical ticks and labels by the same relation. |
| “Expansion stretches light”; “Raisin-bread analogy: galaxies are the raisins” | The expanding dough illustrates growing separations between comoving systems. COS. | Bread has an edge and is embedded in a room; those features do not imply a cosmic edge, outside space, or preferred center. Two slices compare epochs. |
| “Space expands” / “Bound galaxies do not”; raisins keep size | On large scales the scale factor grows; gravitationally bound galaxies do not simply follow the Hubble expansion internally. COS. | Real galaxies can change size by other processes. Fixed-size raisin symbols illustrate only separation from large-scale expansion. |
| “Emitted light”; “Observed light”; two sinusoids and one-cycle rulers | Cosmological redshift stretches wavelength: λobs/λemit = aobs/aemit = 1+z. COS. | Side-by-side wave trains are comparison samples, not a photon movie across an expanding metric. Colours/amplitudes arbitrary. Their illustrated phase speed is equal; observed frequency decreases as wavelength increases. |
| “λobs / λemit = aobs / aemit = 1 + z = 2.00” | At chosen scale-factor ratio 2, wavelength doubles and z=1. Other options show the corresponding ratio. COS. | No assertion that observed light at all distances has this same z. |
| “Analogy: bread has an edge; the universe need not” | The analogy's boundary is not a cosmological claim. | No topology, curvature or global finite/infinite-space conclusion. |

## Frames 8–9: dark matter and lensing

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “Dark matter: galaxy rotation curves”; “Outer stars often orbit faster than visible mass predicts” | Flat or slowly varying outer rotation curves often require additional gravitating mass in standard dynamics compared with luminous-mass estimates. GAL. | Not all curves are exactly flat, and gas often probes farther than stars. No individual galaxy is identified. |
| “Orbital speed (relative)”; “Radius (relative units)”; ticks v=0,1 and r=0,2,4,6 | For spherical mass, v_c²=GM(<r)/r. Chosen uniform-density core gives v∝r within r=1; fixed enclosed mass beyond it gives v∝r^−1/2. GAL. | Unit choices are dimensionless. Real luminous disks are not uniform-density spheres with abrupt edges. The joins are intentionally idealized. |
| “Typical outer curve” / “Stays nearly flat”; coral plateau | A flat outer curve can be represented by roughly M(<r)∝r under a spherical gravity approximation. GAL. | Drawn observed-style curve is min(r,1), not observational data or a universal profile. |
| “Visible-mass model” / “Speed falls outward”; dashed teal curve | Beyond concentrated/enclosed luminous mass the Keplerian trend is declining speed. GAL. | This is a toy luminous-mass expectation, not a mass-to-light fit. |
| “Schematic curves; unseen mass inferred using gravity” | Dark-matter inference uses a dynamical model. GAL. | The diagram does not by itself resolve modified-gravity alternatives or identify the dark-matter particle. |
| “Dark matter and gravitational lensing”; “All mass bends light, including dark matter” | Gravitational deflection responds to total mass-energy along a line of sight. GR, LENS. | Not only dark matter lenses; explicit footer prevents this misconception. |
| “Unlensed source” / “Position without bending”; blue outlined marker with slash | The source position β that would be inferred without the lens. LENS. | Counterfactual angular position superposed on the observed image plane; it is not a third observed image. |
| “Two apparent images” / “Of one background source”; two coloured markers | Point-lens equation in Einstein-angle units: β=θ−1/θ, θ±=(β±sqrt(β²+4))/2. LENS. | Positive β range 0.1–1; no aligned ring. Point-source image positions are exact for this ideal model. Marker size is symbolic. |
| Image areas vary with magnification | μ_total=(β²+2)/(β sqrt(β²+4)); positive flux magnitudes μ±=(μ_total±1)/2. Marker radius∝sqrt(μ). LENS. | Point-source flux is encoded as marker area. Finite-source shapes and the negative image's parity inversion are not illustrated with these circular symbols. |
| “Foreground mass”; galaxy icon; “Einstein angle θE”; dashed circle/ruler | θE is the lens's characteristic angular scale; source/images are measured from the lens direction. LENS. | The galaxy icon is a location symbol. The dashed circle does not draw a halo, a physical ring, or an observed Einstein ring for this offset source. |
| “Ideal point lens; projected sky angles exaggerated”; “Lensing measures total mass, not its composition” | Explicit model and inference limits. | No distance/redshift/lens-mass fit or measured lens image; no light-ray trajectories claimed. |

## Frame 10: cosmic inventory

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “What is the universe made of?”; “Today’s cosmic mass–energy density”; “Today” | Present-epoch density budget in a flat ΛCDM model. COS, PLANCK. | Fractions of mass-energy density, not volume, atom counts or only matter. |
| “Ordinary matter ≈5%” / “Atoms and their particles” | Baryonic component near 5% of total present density. COS, PLANCK. | Includes ionized gas, not just neutral atoms. The phrase is an introductory description, not a particle taxonomy. |
| “Dark matter ≈27%” / “Gravitates; nature unknown” | Nonbaryonic dark-matter density near 27%; its microscopic identity is not established. COS, PLANCK, GAL. | Inferred parameter in the model; no particle visualization or direct detection claimed. |
| “Dark energy ≈68%” / “Accelerated expansion” | In ΛCDM a cosmological constant supplies the dominant present density component and drives late acceleration. COS, PLANCK. | Not a luminous substance or visible gas. The chart does not identify a fundamental mechanism. |
| Three annular sectors, 5/27/68 of full circumference | Rounded percentages sum to 100; angular area/arc length at fixed radius encodes those fractions. | Chosen rounded teaching partition rather than independently rounded high-precision fitted values. The actual tiny radiation contribution is not separately drawn. |
| “Rounded ΛCDM estimates; tiny radiation share omitted” | Explicit model/rounding qualification. | Fractions differ at earlier epochs. Build animation is reveal, not cosmic evolution. |
| Custom “Composition”, “Proportions of the supplied total”, “Total”, dynamic labels/percentages, “User-supplied proportions; total normalized” | Arithmetic: fraction=value/sum(values), evaluated with scaled values to prevent overflow. | These are caller-supplied proportions, not automatically sourced cosmological quantities. |

## Frames 11–12: rockets

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “Rockets: action and reaction”; “Equal, opposite forces act on different bodies”; “Force on exhaust”; “Force on rocket” | Newton's third-law interaction pair: rocket pushes exhaust backward, exhaust pushes rocket forward. ROCKET. | Equal-length arrows denote equal magnitudes; they do not cancel on the rocket because they act on different bodies. Not a complete vehicle free-body diagram. |
| “Δv = ve ln(m₀ / mf)”; “ve: exhaust speed”; “m₀: initial mass”; “mf: final mass” | Ideal Tsiolkovsky equation for constant effective exhaust velocity, positive mass ratio and no external-force loss during the burn. ROCKET. | ve includes effective pressure-thrust treatment; mass endpoints include dry hardware/payload and remaining propellant. Δv is ideal velocity-change capability, not instantaneous acceleration or guaranteed mission speed. |
| Warm plume particles, nozzle and fuel band | Backward exhaust flow, carried propellant. ROCKET. | No nozzle flow solution, exhaust temperature, particle count or quantitative fuel mass. Plume glow is an illustrative energy cue. |
| “The rocket carries propellant; no air to push against”; “Ideal burn equation: no gravity or drag losses” | Rockets work in vacuum; ideal equation qualification. ROCKET. | No atmosphere, gravity, pressure variation or steering-loss computation. |
| “Staging and the rocket equation”; “Dropping empty hardware helps the next stage”; “Empty lower stage”; “Upper stage” / “Carries remaining fuel” | Jettisoning spent dry mass means subsequent propulsion accelerates less inert mass and can improve total ideal Δv. ROCKET. | Already-empty stage shown; no burn sequence, trade study or full multi-stage mass budget. Hardware sizes/fuel band do not supply the equation's input masses. |
| “Mass ratio 2 → Δv ≈ 0.69 ve”; “Mass ratio 4 → Δv ≈ 1.39 ve” | ln(2)=0.693147…, ln(4)=1.386294…. Same ve gives diminishing returns as mass ratio increases. ROCKET. | Rounded examples, not separate measured rocket performances. |
| “Example: ve = 3000 m/s; ratio 4 → 4159 m/s” | 3000 ln(4)=4158.883… m/s. User-supplied bounded ve/ratio use the same calculation. | Independent ideal example; not an estimate from the drawn stages. |
| “Ideal Δv; separation motion is schematic, not a trajectory” | Explicit motion limit. | Illustrated pieces separate for readability; no momentum-conserving separation impulse or gravitational fall is claimed. |

## Frames 13–14: orbital transfers

| Label / shape | Claim and basis | Simplification / limit |
|---|---|---|
| “Earth → Mars: Hohmann transfer”; “Ideal circular, coplanar heliocentric orbits”; Earth/Mars/Sun labels | Hohmann transfer between two circular coplanar solar orbits, r₁=1 AU and r₂=1.524 AU. ORBIT. | Circular approximations to real planetary orbits, no launch date. Symbols' colours are the kit convention. Other radii switch to “Inner planet”/“Outer planet”. |
| “Transfer ellipse”; Sun-focus half ellipse | a=(r₁+r₂)/2, e=(r₂−r₁)/(r₂+r₁), perihelion r₁, aphelion r₂, tangent to both circles. ORBIT. | Two-body solar gravity, instantaneous impulses, no planet-sphere-of-influence or atmosphere model. The Sun is at a focus, not the ellipse center. |
| “≈259 days in flight” | Half transfer period: t=π sqrt(a³/μ☉); in AU/Julian-year approximation t=0.5 a^1.5 years. With a=1.262 AU this is about 258.9 days. ORBIT. | Rounded ideal travel time, not a promised real Mars mission duration. A year is 365.25 days in the numerical conversion. |
| Moving ship and planet markers | Mean anomaly M=π·phase, solve E−e sinE=M; position a(cosE−e), a sqrt(1−e²) sinE. Planets advance at n=2π/P. ORBIT. | Time compressed to a six-second illustrative parameter; uniform phase means uniform elapsed time, not uniform true anomaly. Arrival positions coincide by construction. |
| “Two prograde burns” / “Departure and arrival”; upward arrow at inner right, downward at outer left | Outward transfer needs a prograde impulse to raise aphelion and another to circularize at the outer radius. Vis-viva gives positive Δv₁ and Δv₂ (roughly 2.95 and 2.65 km/s for this solar-orbit example). ORBIT. | These are heliocentric velocity matching, **not** launch from Earth's surface/parking orbit or insertion into orbit around Mars. Arrows enlarged and not a speed scale. |
| “Orbital transfers: launch windows”; “≈44° ahead” / “Outer planet at departure” | Mars must start ahead by φ=π−n_Mars t_transfer, about 44.36° in this ideal geometry. ORBIT. | Circular, coplanar relative phase. Earth is held fixed only by the chosen rotating display convention in window mode. Supplied `days` changes relative angle at rate n₂−n₁. |
| Dashed radial lines and amber arc | Required launch phase measured at the Sun from inner-planet direction. ORBIT. | Dashed target ray is a reference; when `days` differs from zero the actual outer-planet marker need not lie on it. No true launch-window tolerance is implied. |
| “≈26 months” / “Between alignments” | Synodic period 1/abs(1/P_Earth−1/P_Mars), about 2.135 years or 25.6 months, rounded. ORBIT. | Similar opportunities, not a scheduled calendar date or fixed real launch-window width. Months here are years ×12. |
| “Orbits share a distance scale; bodies and burns enlarged”; “Ideal geometry only; real missions need ephemerides” | Explicit scale and operational limits. | Planet eccentricities/inclinations, Earth escape, Mars capture, perturbations and optimization omitted. |

## Label completeness and reviewer evidence

The latest validation JSON lists every actually emitted showcase string under
`showcase[].texts`, with coordinates, measured/estimated widths and font sizes.
Its `textCatalog` additionally records strings encountered in exercised custom
states. This ledger covers the default claims, symbols and all dynamic formula
families; custom caller-authored text requires its own fact record.

This is scientific/design documentation and nonvisual validation, **not** evidence
that the moving or still result was watched or accepted. Rendered layout, art and
playback review remain pending.
