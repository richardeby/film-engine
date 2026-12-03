# Facts and simplifications: stars, exoplanets and SETI

This ledger covers the **default assets and 18 showcase states**, including their
titles, labels, numbers, shapes and motions. API users supplying different data
must document that data separately. Nothing here claims an observed alien signal,
known alien population or verified habitable exoplanet.

## Evidence and source status

The task explicitly forbids network use. No sources were downloaded, no webpages
visited and no current catalog/count queried. The bibliographic references below
are textbook/historical **basis for a reviewer**, not a claim to have opened those
publications during this offline task. No quotations or unverified page numbers
are supplied. Historical numbers explicitly supplied by `brief.md` are distinguished
from mathematical deductions and selected teaching examples.

| Key | Basis and scope |
|---|---|
| B | Local `brief.md`, read in full: required topic/label list; O–M sequence; rough water-hole band; Wow! date, instrument, duration and code; Arecibo year, bit count and dimensions; Voyager year; Pioneer plaques. These values were supplied by the task, not independently looked up here. |
| A | Fraknoi, Morrison & Wolff, *Astronomy 2e*, OpenStax: sections on analyzing starlight, stellar populations and the H–R diagram, discovery of planets outside the Solar System, and life in the universe. Textbook basis for stellar spectra, transits, Doppler shifts, planetary diversity, habitability and SETI. |
| C | Carroll & Ostlie, *An Introduction to Modern Astrophysics*, 2nd ed.: stellar atmospheres, effective temperature, luminosity, H–R populations, binary orbital motion and spectroscopy. |
| P | Perryman, *The Exoplanet Handbook*, 2nd ed.: transit photometry, radial velocities, direct imaging and planetary properties. Textbook basis for detection mechanisms and selection effects. |
| H | Kasting, Whitmire & Reynolds (1993), *Icarus*, “Habitable Zones around Main Sequence Stars”; Kopparapu et al. (2013), *Astrophysical Journal*, “Habitable Zones around Main-sequence Stars: New Estimates”. Basis for surface-liquid-water climate zones and the dependence on atmosphere and stellar spectrum. **The pack does not implement either paper's climate prescription.** |
| R | Wilson, Rohlfs & Hüttemeister, *Tools of Radio Astronomy*, 6th ed.: antenna optics, line frequencies and radio receiver principles. Basis for the parabolic reflector and H/OH line markers. |
| D | Shklovskii & Sagan, *Intelligent Life in the Universe* (1966), and A's life-in-the-universe discussion: the Drake equation as a factorization of an uncertain galactic expectation. No numerical defaults are attributed to these sources. |
| W | Jerry R. Ehman's retrospective technical accounts of the Big Ear Wow! record and its alphanumeric intensity encoding. Historical source for the code interpretation; B directly supplies date, 72 seconds and “6EQUJ5”. No claim of a fresh investigation into the origin is made. |
| M | Sagan et al., *Murmurs of Earth* (1978), for the Voyager record; Sagan, Sagan & Drake's historical Pioneer plaque descriptions; contemporary Arecibo message descriptions. B directly supplies the Arecibo numerical specification and Voyager year. These are historical/bibliographic anchors, not sources of reproduced artwork. |
| F | Webb, *If the Universe Is Teeming with Aliens … Where Is Everybody?*, 2nd ed., plus A and D: families of proposed answers to the Fermi question. No ranking or acceptance of those proposals is imported. |
| N | Standard nominal solar/planetary quantities: the IAU nominal solar effective temperature 5,772 K; approximate Jupiter/Earth and Neptune/Earth radius ratios ~11.2 and ~3.9. A and C also give the textbook scale. All displayed ratios are rounded examples. |

General visual conventions: navy ground and drifting background motes come from
`FLAT`; the motes are decoration, **not a mapped star field**. Teal/blue structures,
amber energy and coral emphasis are palette conventions. Colours are not calibrated
stellar spectra, false-colour astronomical observations or material identifications.
Glows, line widths, particles, leader dots and breathing emphasis are presentation
marks. Stagger, small build overshoot, fades and highlight rings are not physical
growth, pulsation or uncertainty intervals. Settled `p=1` is the quantitative state.
The labels-off state is for composition, not a license to omit caveats from teaching.

## 1. H–R diagram and spectral classes

| On screen / geometry | Claim and basis | Simplification or limit |
|---|---|---|
| “Hertzsprung–Russell diagram”, “Surface temperature (K) → cooler”, “Luminosity / Sun” | Stellar luminosity is compared with effective surface temperature; conventional H–R temperature decreases to the right. Luminosity increases upward. A, C. | These are luminosities, not apparent brightnesses; distance/extinction are absent. |
| “Schematic populations • logarithmic axes”; ticks 40,000, 10,000, 2,500 K and 10⁶, 10³, 1, 10⁻³ | Explicit log mappings: x=210+640·ln(40000/T)/ln(16), y=160+38·(6−log10 L). | Selected plotting range is 40,000–2,500 K, luminosity 10⁻⁴–10⁶ Suns. Not all stellar types are covered. Sparse ticks do not change the underlying logarithmic axis. |
| “Main sequence”, descending from hot/luminous to cool/faint | Hydrogen-burning main-sequence populations occupy this band. A, C. | Schematic line/points only; no census, fit, mass scale or evolutionary arrow. Fixed anchors (T,L): (38000,100000), (30000,20000), (18000,1000), (10000,50), (7500,7), (5772,1), (4000,.05), (2800,.001). These are chosen representative positions, not named measured stars. |
| “Giants”, above the cooler main sequence | Cool giants can be far more luminous than cooler main-sequence stars because of their large radii; luminosity is proportional to radius² × temperature⁴. A, C. | Example anchors T=5200,4700,4100,3700,3300 K and L=80,150,300,600,1000. Not a boundary or sequence all giants follow. Other giant populations omitted. |
| “Supergiants”, high on the plot across temperature | Supergiants span a broad temperature range at high luminosities. A, C. | Example T=27000,16000,9000,5500,3600 K with L=100000,150000,110000,170000,100000. The line is a schematic region marker, not an evolutionary trajectory. |
| “White dwarfs”, hot but faint | Small stellar remnants can have high temperature and low luminosity due to small radii. A, C. | Anchors (25000,.04), (18000,.015), (12000,.003), (9000,.001) represent a broad location only. No mass-dependent cooling track is modeled. |
| “Sun”, at 5,772 K and 1 Sun luminosity | Solar effective temperature near 5,772 K; solar-relative luminosity is 1 by definition. N. | Dot size is not the solar radius. The halo is decorative light, not an observed solar corona. |
| “Dot size and number are illustrative; this is not an evolution path” | An explicit limitation of the drawing. | Dots do not encode luminosity by size or the relative population abundance. |
| “Stellar spectral classes”, “Approximate surface temperatures • hot to cool”, O B A F G K M | Standard optical sequence, hot to cool. A, C. | Other classifications (e.g. L/T/Y, peculiar stars) are outside this panel. Boundaries depend on classification convention; they are rounded teaching intervals, not sharp physical transitions. |
| O >30,000 K; B 10,000–30,000; A 7,500–10,000; F 6,000–7,500; G 5,200–6,000; K 3,700–5,200; M 2,400–3,700 | Approximate textbook spectral temperature bands. A, C. | Adjacent endpoints are shared rounded boundaries; the M lower endpoint is approximate. Column widths are equal, not proportional to temperature interval. |
| “Sun: G2 • about 5,772 K”; cool-to-warm palette swatches | Sun is G2, normally G2 V in full classification. A, N. | Blue-white through red/orange is an exaggerated teaching convention. Many stars look close to white to the eye; the Sun is not intrinsically a saturated yellow disc. Equal disc sizes are explicitly not equal stellar radii. |

## 2. Finding exoplanets

| Asset / label or motion | Claim and basis | Simplification or limit |
|---|---|---|
| Transit: “A planet blocks part of the star’s light”; star, planet, “View toward the star” | A transit is the planet passing in front of its host as seen by the observer. A, P. | Central straight projected crossing; the horizontal line marks its path, not a stellar equator. The image is the observer's view of the stellar disc. |
| “Depth ≈ (Rp / Rstar)²”, “Central dip: 2.25%” in the showcase | For a small opaque planet fully inside a uniformly bright disc, blocked area / stellar area is the squared radius ratio. .15²=.0225. A, P plus arithmetic. | Rp is planet radius; Rstar is stellar radius. For this uniform model the full-depth expression is exact. Real transits include limb darkening and other complications. .15 is an invented teaching example, not an observed system. |
| Bright disc and dark planet; light curve and moving time marker | The code calculates projected overlap of two circles of radii 1 and r. Flux=1−overlap/π. Outside the disc flux=1; full-overlap flux=1−r²; ingress/egress use the analytic lens-overlap area. Geometry. | Star is intentionally uniform, with no spots or limb darkening. Planet is opaque and contributes no light. Model ignores noise, stellar variability and dilution. Vertical curve extent is enlarged and labelled as such. |
| “Relative light”, baseline “1.00”, “Time →” | Light normalized to out-of-transit flux, against time. | Phase parametrizes a constant-speed crossing window, not an orbital cycle; no time units or period are inferred. The repeating eight-second presentation window is arbitrary. Radius slider changes the tick position and curve together. |
| Radial velocity: “Star and planet orbit their shared centre of mass”, “Shared centre” | Both orbit the barycentre; stellar line-of-sight velocity can be detected spectroscopically. A, C, P. | Orbit shown from above, observer situated below in the orbital plane. Star radius in the orbit is exaggerated independently: apparent 35:210 orbit-radius ratio must not be interpreted as a planet/star mass ratio. |
| Stellar arrow, “Observer below ↓”, “Top view of orbit” | The stellar position is (35 cos θ,35 sin θ); tangent is proportional to (−sin θ,cos θ). Toward the below-screen observer is positive screen-y. | Positive **astronomical** radial velocity is receding, so plotted vr=−cos θ. No radial-velocity amplitude in m/s is claimed. The loop duration is not a real period. |
| “Absorption line”, thin rest reference; “Shorter λ”, “Longer λ” | Absorption removes light at a spectral line; Doppler motion shifts its wavelength. A, C. The observed line is drawn as a dark thick gap in a bright continuum; a thin reference is the rest position. | Generic single line with no named transition, calibrated continuum or physical wavelength scale. The bright small underline is a selection/direction marker, not an emission line. |
| “Toward us → blueshift”; “Away from us → redshift”; zero-shift caption | Approaching gives shorter wavelength; receding gives longer, to first order Δλ/λ≈vr/c. A, C. | Wavelength displacement is exaggerated and proportional to normalized vr. The red/blue markers identify shift direction, not the visible colour of the whole star. |
| “Radial velocity vs time” | Circular-orbit radial velocity varies sinusoidally. | Normalized amplitude ±1 with arbitrary presentation time; no measurement or eccentric orbit. Motion, curve cursor and shifted line are computed from the same phase. |
| Direct imaging: “Rare”, “a faint planet beside a much brighter star”, “Planet light” | Direct imaging separates planet light from stellar light; contrast and angular separation make it difficult. A, P; rarity also requested by B. | No current occurrence percentage or discovery count is asserted. Planet's brightness/contrast and separation are illustrative. |
| “Suppress starlight”, “Symbolic coronagraph mask”; `suppress` removes glare | Coronagraphy can reduce stellar light to expose faint nearby sources. A, P. | The dark disc is a symbolic starlight blocker; actual instruments use pupil/focal-plane optics. Residual glare, diffraction, speckles, PSF and instrument limits are omitted. |
| “Favours wide, bright planets” | Large apparent separation and brighter planetary emission make direct imaging easier. P. | Simplified observational selection effect; not a claim that all such planets are imageable or that other cases never occur. The decorative ring around the scene/selected planet carries no orbital scale. |

## 3. Habitable zone

| Label / number / geometry | Claim and basis | Simplification or limit |
|---|---|---|
| “The habitable zone”, “possible surface liquid water”, “Liquid-water zone” | Conventionally a circumstellar region where liquid water could exist on a rocky planet's surface with a suitable atmosphere. A, H. | A zone is potential, not a detection, a guarantee of habitability, or evidence of habitation. Ocean moons below ice and other subsurface environments are outside this definition. |
| “Main-sequence examples”; cool M, Sun-like G, hot A | In these selected main-sequence examples, a hotter/more luminous star's flux zone is farther out. A, C, H. | Temperature alone is insufficient: a hot white dwarf can have low luminosity. The API uses luminosity, not temperature. This is not a universal monotonic rule for every star type. |
| 0.04, 1, 9 “× Sun light” | Chosen luminosities in solar units. | Deliberately selected examples, not means for spectral classes or measured named stars. Equal star icon radii are symbolic. “Sun light” here means luminosity, not flux at a fixed nearby point. |
| Shaded intervals: ~.19–.34, .95–1.69, 2.86–5.07 AU | Inverse-square flux: S=L/d² when L and S are solar-relative and d is AU. For chosen constant flux limits Sinner=1.1 and Souter=.35, d=[√(L/1.1),√(L/.35)]. Algebra. | **Illustrative flux limits**, not evaluated Kasting/Kopparapu boundaries. Fixed flux limits omit wavelength-dependent atmospheric absorption, clouds, greenhouse response, water inventory, stellar activity and atmospheric loss. Exact displayed labels come from this formula to two decimals. |
| 0–6 AU axis; “same linear scale”; three bands placed away from the star | AU is the Earth–Sun distance unit; all three rows use 130 local px/AU. A. | Strip is radial distance, not a drawn orbital annulus. Band thickness is just a marker. The same-distance comparison is valid; icon sizes are not. A custom zone outside the axis is clipped and flagged. |
| “Flux model only; needs suitable air. Star sizes symbolic.” | Explicit model limitation; “air” is plain-language atmosphere. H. | Not a prediction of habitable planets in the band. No planets are asserted to exist there. |

## 4. Planet types and relative size

Every number is a **selected example radius**, not a class average, cutoff or observed
catalog entry. The view computes px per Earth radius as min(34,108/max radius in panel).
Thus ratios are geometrically true **within** each panel, and each panel includes an
Earth reference at that same scale. The large and small panels must not be compared
pixel-for-pixel without their reference. At `p=1`, no breathing changes the radii.

| Label and selected radius | Claim and basis | Simplification or limit |
|---|---|---|
| “Rocky”, “Earth-sized example”, 1× Earth | A rocky terrestrial planet can have Earth's radius. A, P. | Symbolic Earth-sized sphere, not a map of Earth. Land-like patches are arbitrary palette marks. |
| “Super-Earth”, “Composition can vary”, 1.5× Earth | Super-Earth commonly denotes worlds above Earth's mass/size and below ice giants; terminology varies and does not guarantee Earth-like composition or habitability. A, P. | 1.5 radii is one plausible teaching size, not the definition. Rocky-looking surface is an assumed illustrative member, not an inference from the radius. |
| “Mini-Neptune”, “Gas-rich example”, 2.5× Earth | A smaller-than-Neptune planet may retain a substantial volatile/gas envelope. A, P. | No unique size cutoff; overlap with other classifications is intentional. Bands are conceptual atmospheric motifs, not resolved images. |
| “Gas giant”, “Jupiter-sized example”, 11.2× Earth | Jupiter is approximately 11.2 Earth radii; hydrogen/helium dominated gas giant example. A, N. | Rounded radius ratio; not a universal gas-giant size or a representation of Jupiter's observed cloud features. |
| “Ice giant”, “Neptune-sized example”, 3.9× Earth | Neptune is roughly 3.9 Earth radii. “Ice giant” refers to a different bulk composition family from Jupiter/Saturn. A, N. | Does not mean a frozen solid exterior. Blue palette and bands are illustrative, not spectral chemistry measurements. |
| “Hot Jupiter”, “Gas giant, close orbit”, 11.2× Earth | A giant planet close to its star is hot due to irradiation; the category concerns orbit/temperature as well as giant size. A, P. | Same example radius as the gas giant deliberately shows overlap. Some hot Jupiters are inflated; no universal radius is asserted. This comparison does not draw a physical orbit or calculate heating. |
| “Types overlap; size ≠ composition. Surface details symbolic.” | Radius alone does not uniquely identify composition; category axes overlap. A, P. | Does not imply size and composition are statistically unrelated. Neither mass, density nor atmospheres are measured here. |

## 5. Drake equation and the interactive values

`N = R* × fp × ne × fl × fi × fc × L` is the displayed relationship (with suitable
subscripts except `f_c` for broad font compatibility). D and A provide its textbook
basis. N is an expected number of detectable/communicating civilizations in our
galaxy under the chosen assumptions; it is not the total number of living worlds.

| Dial label / complete meaning | Units / condition | Displayed default and status |
|---|---|---|
| `R*`, “New stars / per year” | Galactic rate, stars/year | 1 **?**, invented, uncertain |
| `fp`, “Fraction with / planets” | Fraction of stars with planetary systems | .5 **?**, invented, uncertain |
| `ne`, “Habitable / worlds/system” | Number per planetary system, conditioned on having planets | 1 **?**, invented, uncertain |
| `fl`, “Fraction with / life” | Fraction of suitable worlds where life arises | .1 **?**, invented, uncertain |
| `fi`, “Life → / intelligence” | Fraction of life-bearing worlds developing intelligence | .1 **?**, invented, uncertain |
| `f_c`, “Detectable / technology” | Fraction with intelligence developing technology detectable across space | .1 **?**, invented, uncertain |
| `L`, “Detectable / years” | Mean duration of detectability in years | 1,000 **?**, invented, uncertain |
| `N = .5 ?` / “Example only” | Product of those values, number expectation | 1×.5×1×.1×.1×.1×1000=.5. A fractional expectation is allowed. It is not a fractional physical civilization. |
| Second frame: L=100,000 ?, N=50 ? | Only L increases by 100; product increases by 100 | Arithmetic illustration, not an optimistic/best-fit forecast. |
| “Every ? marks uncertainty”; captions/ARIA “uncertain illustration” | Every selected value including the product is explicitly uncertain | No uncertainty width/distribution or joint likelihood is provided. The question marks do not assign all factors equal uncertainty. |

The model implicitly uses a rate × lifetime approximation; stationarity and the
meaning of detectability matter. The UI does not model changing galactic history,
dependencies, selection functions or propagation/contact times. It simply multiplies
conditional factors. No result establishes an actual population.

Control limits .1–10 stars/year, 0–5 worlds/system, 0–1 fractions, and 1–1,000,000 years
are **invented UI bounds**, not observational limits. R and L use logarithmic dials;
other dials are linear. Values are clamped to these bounds before multiplication.
Zero is supported for every fraction and ne. Numeric display is rounded to four
significant digits but product computation uses unrounded selected values. All
pointer/keyboard motion is control behavior, not physical change over time.

## 6. Listening

| Asset / label or geometry | Claim and basis | Simplification or limit |
|---|---|---|
| “Radio waves are electromagnetic waves, not sound” | Radio is electromagnetic radiation. A, R. | Moving amber dots represent propagation, not audible pressure waves or literal visible radio photons. |
| “Reflecting dish”, “Feed / Collects focused waves”, “Receiver” | An ideal parabolic reflector focuses parallel incident rays at its focus; the feed conveys received energy to electronics. R, elementary geometrical optics. | The dish is shown as a 2D cross-section, not a physical solid bowl profile in perspective. Struts/cable/receiver box are symbolic. Not a drawing of Big Ear or Arecibo. |
| Dish y=465−(x−400)²/500; feed at (400,340) | Parabola with focal distance 125 px, focus 125 px above the vertex. The drawn rays from x=245,320,480,555 obey equal-angle reflection toward the focus. Geometry. | Local pixels are arbitrary, not metres; wavelength and real beam width absent. Reflection checked numerically. Parallel incoming rays illustrate a distant source along the axis. |
| Downward amber arrows, moving packets, “travel slowed” | Direction of reception and reflection. | Speeds and packet appearance illustrative; no measured waveform, modulation, signal strength or decoded information. The receiver's five bars are decorative instrumentation, not data. |
| “The radio ‘water hole’”, “A historically proposed SETI search band”, ~1.42–1.72 GHz | Historic radio SETI nomenclature between the hydrogen line and OH transitions. B, A, R. | Approximate band; not a legal allocation, current interference survey or uniquely optimal search policy. No noise curve is invented. |
| “Hydrogen (H) / About 1.42 GHz” and its line marker | Neutral hydrogen's ~21 cm hyperfine line is ~1.4204 GHz. R. | Rounded frequency; frequency-axis illustration, not a measured spectral spike. |
| “Hydroxyl (OH) / Lines to ~1.72 GHz” and four marks | Ground-state OH radio transitions occur near 1.6122, 1.6654, 1.6674, 1.7205 GHz. R. | Values rounded. The central pair is only about 3.4 px apart at this scale and is not artificially spread. Marker height is arbitrary, not relative intensity. |
| “Frequency (GHz) →”, ticks 1.3–1.8 and shaded H-to-OH band | Frequency increases left-to-right on a linear axis (extent 1.30–1.85 GHz). | Optional cursor is a chosen frequency, not a detection. Shading is a named band, not received power. |
| “H + OH suggests ‘water’; no water or life detection implied.” | The name evokes constituents of water. A, R. | It does not identify a water spectral line or infer a chemical reaction/detection from the visual combination. |
| “The Wow! signal”, “15 August 1977 • Big Ear radio telescope”, “6EQUJ5” | Historical identification specified directly in B. W is the historical basis. | No portrait of the telescope, original printout facsimile or new observation is claimed. |
| “Intensity codes, not a decoded message” | Characters encode successive received signal-strength bins. W. | The text is not an alien alphabet or transmitted phrase; quotes identify the printed code string. |
| Six bars, code heights 6,14,26,30,19,5 | Base-36-like character values: digits 0–9, A=10, … E=14, Q=26, U=30, J=19. W plus arithmetic. | Bars display integer **lower bounds** of strength-code bins, not exact measured intensities or a raw continuous waveform. U is a bin value of 30, not a known exact peak of 30.000. Y axis is intentionally not labelled calibrated flux. |
| “Six 12-second bins recorded”, 0 and 72 s | Six successive 12-second reporting intervals span the 72-second record. B, W. | Reporting cadence is not a claim of uninterrupted 12-second integration in each bin. The record length does not prove that the source emitted for exactly 72 s. No extrapolation beyond the recorded window. |
| “Encoded strength bins; this is not proof of alien origin.” | A single record does not establish extraterrestrial technology. | This asset neither resolves the origin nor claims to summarize all subsequent research. |

## 7. Messages sent or carried

| Label / shape | Claim and basis | Simplification or limit |
|---|---|---|
| “The Arecibo message”, “1974 • a radio transmission” | A radio message was transmitted from Arecibo in 1974. B, M. | No animated travelling speed, present distance, receiver or successful reception is shown. |
| “1,679 bits”, “23 × 73 = 1,679”, “23 columns”, “73 rows” | Supplied bit count and conventional display dimensions; 23×73=1679. B, arithmetic. | An arrangement of serial bits into a pictorial grid; not 1,679 simultaneously separate radio beams. |
| All 1,679 equal faint squares, “A grid can turn bits into a picture” | Shows bit positions in a 23-wide, 73-high layout. | **No original bit pattern.** Same-colour squares denote slots only, not a stream of all ones or all zeroes. There is no invented DNA/person/solar-system payload. This is a deliberate simpler reusable layout asset. |
| “Layout only”, “Original bit pattern not reproduced”, “Grid positions only; these are not transmitted zeroes.” | Explicit drawing limitations. | Does not teach how to decode the actual message. A future exact payload needs verified source data. |
| “Messages carried into space”, “Physical artifacts aboard spacecraft” | Voyager records and Pioneer plaques are physical spacecraft payloads. B, M. | They were carried, not broadcast as radio messages. No claim anyone has found or interpreted them. |
| “Voyager Golden Record”, “1977 • sounds and images”; gold disc with grooves | Voyager missions launched in 1977 with records containing encoded sounds/images. B, M. | Symbolic phonograph record, not the exact cover, groove content or a digital optical disc. Stylized grooves are not recoverable audio; no playback generated. |
| “Pioneer plaques”, “Pioneer 10 and 11”, “Launched 1972 and 1973”; rectangular plaque with two figures | The two Pioneer spacecraft carried illustrated plaques, launched in those respective years. M. | Generic human marks only: no facsimile, no encoded pulsar-map periods, no hydrogen-transition diagram or precise spacecraft-relative scale. Etchings are icons, not accurate copies of the people/gestures in the original. |
| “Symbolic icons, not facsimiles • carried, not broadcast” | Explicit representation/transport distinction. | No historical artwork is silently approximated as exact. |

## 8. Fermi question and neutral branches

“The Fermi paradox” and “Where is everybody?” name the tension between some arguments
for widespread extraterrestrial civilizations and the lack of established evidence
of them in this framing. A, D, F. The phrase is the conventional shorthand requested
by B, not a claim to reproduce a verified word-for-word transcript of a conversation.

| Equal branch label | Proposed idea, not an established answer |
|---|---|
| “Life or intelligence / may be rare” | One or more biological/evolutionary steps may be uncommon. A, D, F. No probability supplied. |
| “Detectable phases / may be brief” | A civilization's detectable technology may persist only briefly; this is not necessarily extinction. D, F. |
| “Distances may / limit contact” | Distances and travel/communication times may impede contact. A, F. No claim that light-speed constraints alone settle the paradox. |
| “Our search may / be too limited” | Coverage of directions, frequencies, times or signal forms may be insufficient. A, F. No current quantitative survey completeness asserted. |
| “Others may / remain quiet” | Possible absence, suppression or low detectability of transmissions. F. No claim to know motives or behavior of actual aliens. |
| “We may not / overlap in time” | Detectable epochs may not coincide. D, F. Conceptually overlaps the brief-lifetime branch. |

The root question mark, connectors and identical boxes form a **hypothesis tree**,
not a causal demonstration, decision rule or probability graph. “Proposals, not
findings • unranked, overlapping, incomplete” explicitly applies to every branch.
Highlighting a branch is editorial attention only; no branch is accepted or rejected.

## Verification boundary

Offline numerical/API checks establish algebra, consistent geometry and executable
calls against a Canvas recorder. They **do not** independently verify astronomical
source texts, historical authenticity, rendered labels, observed playback or artistic
quality. No original messages are falsely claimed as reproduced. The renderer review
and font/leader-line checks requested for Claude remain pending.
