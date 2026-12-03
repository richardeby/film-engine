# Facts and simplifications: Earth2 asset pack

Prepared 26 November 2026 for review of `scenes/_assets-earth2.js`, frames 0–15.
This follows FACTS.md's claim/basis/simplification model. **Offline provenance:**
the brief forbids network access. References below identify established textbook,
paper and assessment bases; none was opened or independently checked during
this task. No current 2026 data claim is made. Publication values are explicitly
dated. Source wording, edition-specific page numbers and any later assessment
updates remain unverified. No synthetic series is described as measured data.

## General visual conventions

All titles identify subjects, not additional empirical claims. Teal/blue
structures, amber energy and coral emphasis are the existing FLAT conventions,
not natural colors. Navy ground and drifting motes are ambience, not stars,
air samples or a physical density field. Glows represent energy/UV/heat only;
highlighted structures change color without implying they emit light.

**Simplified / not to scale:** all diagram sizes, times, particle counts, cloud
lobes, air arrows, droplet counts, widths and shape details are illustrative.
Build-on animations reveal a diagram, not the formation history of Earth,
storms or molecules. Slight entrance overshoot and slow secondary motion are
presentation devices. A change of highlight does not change scientific values.
Axes, units, baseline periods and date labels are specified separately below.

## 1. Atmosphere (frames 0–1)

Basis: Wallace & Hobbs, *Atmospheric Science: An Introductory Survey*, 2nd ed.
(2006), atmospheric composition and vertical thermal structure; U.S. Standard
Atmosphere (1976) for the conventional lower/middle-atmosphere profile;
Hartmann, *Global Physical Climatology*, 2nd ed. (2016), radiative heating.
Upper-atmosphere boundaries are variable, not fixed standard-atmosphere walls.

| On screen / motion | Claim and basis | Simplification / limit |
|---|---|---|
| Troposphere: surface to ~12 km | Lowest thermal layer; temperature generally falls with height. Tropospheric weather/clouds are represented by a low cloud. | Mean textbook tropopause height; approximately 8–18 km depending on latitude, season and weather. Not every observed layer has a lapse rate of one sign. |
| Stratosphere: ~12–50 km | Layer above tropopause; warming aloft is associated with solar UV absorption by ozone. | Tropopause variable. The temperature drawing includes a lower near-isothermal section; no actual sounding. |
| Ozone-rich band; most ozone in stratosphere; ~15–35 km | Stratosphere contains most atmospheric ozone. A broad ozone-rich region is conventionally placed about 15–35 km. | Ozone is not confined to a sharp sheet. Peak concentration versus peak mixing ratio are different; this strip represents neither a quantitative profile nor all ozone. |
| Mesosphere: ~50–85 km | Temperature generally decreases above stratopause toward mesopause. | The mesopause can be described as ~80–90 km; 85 km is a rounded teaching boundary. |
| Thermosphere: ~85 to ~500–1,000 km | Temperature increases as sparse gases absorb energetic solar radiation; the exobase varies strongly with solar activity. | Exact exobase/upper boundary is variable. High particle kinetic temperature does not imply ordinary near-surface heat transfer or comfort. |
| Exosphere: above ~500–1,000 km | Very thin collision-poor outer atmosphere above the variable exobase. | No sharp outer edge is drawn. The exosphere is not a finite 94-pixel-thick shell. |
| Cooler/warmer curve: decrease, rise, decrease, rise | Qualitative thermal layer definition and heating patterns. | X has no °C scale; height is deliberately nonlinear/compressed. Numeric values cannot be read from this curve. The curve stops in the thermosphere; no extrapolated exospheric temperature claim. |
| Sparse dots high, more dots low | Atmospheric density generally decreases with altitude. | Counts are symbolic, not a density law; drift is ambience, not molecular speed. |

The layer boundaries, order and label anchors are the same in both views.
The chart's equal-ish band heights must not be interpreted as equal altitude
intervals. The ozone strip is within the stratosphere, never above the whole
atmosphere as a detached protective lid.

## 2. Keeling curve (frames 2–3)

Basis: Scripps CO₂ Program / Keeling record at Mauna Loa (continuous record
began in 1958); NOAA Global Monitoring Laboratory Mauna Loa CO₂ trends and
annual means; Hartmann, carbon cycle; IPCC AR6 WG1 (2021), carbon-cycle and
historical greenhouse-gas context. Dry-air mole fraction in ppm means molecules
of CO₂ per million molecules of dry air, not percentage by mass.

| Label / feature | Basis | Simplification / limit |
|---|---|---|
| 1958: about 315 ppm | Early Mauna Loa observations were around 315 ppm. | This is an approximate starting concentration, not a complete 1958 annual mean. |
| Rounded internal anchors: 1970 326; 1980 339; 1990 354; 2000 370; 2010 390; 2022 419 ppm | Rounded historical Mauna Loa annual-mean values (2022 about 418.56 ppm). | Rounded values reproduced from established record knowledge, not downloaded in this task. Precision is deliberately limited; verify against source before quantitative use. |
| 2022: about 419; y-axis 420 | Mauna Loa approached 420 ppm in the early 2020s. | Window ends in 2022. Tick 420 is a scale value, not a claim about 2026 or a specific monthly maximum. |
| Preindustrial ≈280 ppm dashed line | Approximate preindustrial atmospheric CO₂, commonly referenced near 1750; established from ice-core air and carbon-cycle assessments. | Global preindustrial context, not Mauna Loa observations before the station existed. The line is a reference across the chart, not a measured flat 1958–2022 time series. |
| Rising curve with seasonal wiggle | Mauna Loa records show increasing CO₂ with seasonal oscillation. | Piecewise interpolation through rounded anchors plus a synthetic seasonal function. It is visibly labeled schematic. No annual variability, sampling gaps or actual monthly residuals are represented. |
| Jan / May / Sep / Jan; ±3 ppm departure from trend | Northern Hemisphere land uptake strongly influences the seasonal cycle; the record typically peaks in northern spring and reaches a minimum in early autumn. | Synthetic 6 ppm peak-to-trough cycle, with approximate extrema in mid-May and mid-September. A fast four-month decline and slow eight-month rise use cosine half-cycles. This is neither a fitted phase nor a universal amplitude; period is one calendar year. |
| Northern growing season: land plants draw down CO₂ | Photosynthesis takes up CO₂; seasonal vegetation activity affects atmospheric concentration. | Ocean exchange and other terrestrial fluxes also contribute. One northern cycle does not describe every station or hemisphere. |
| Respiration/decay return CO₂; fossil fuels drive the long rise | Carbon cycling plus the principal anthropogenic source of the long-term rise. | Land-use change and cement production also contribute; ocean and land absorb part of emissions. The text does not claim seasonal biology alone causes the trend. |

The long-view interpolation plus wiggle is not a measurement dataset. Its
numeric anchors and conceptual seasonal mechanism are separately documented
so a future measured-series replacement can use `earthChart` unchanged.

## 3. Ice ages (frames 4–5)

Basis: EPICA Community Members (2004), “Eight glacial cycles from an Antarctic
ice core,” *Nature* 429:623–628; Jouzel et al. (2007), “Orbital and millennial
Antarctic climate variability over the past 800,000 years,” *Science*
317:793–796; Lüthi et al. (2008), “High-resolution carbon dioxide concentration
record 650,000–800,000 years before present,” *Nature* 453:379–382; Hartmann,
paleoclimate and orbital forcing; Hays, Imbrie & Shackleton (1976), *Science*
194:1121–1132, orbital pacing of ice ages.

| On screen / motion | Basis | Simplification / limit |
|---|---|---|
| 800,000-year perspective; axis 800, 400, 0 thousand years before 1950 | Antarctic ice cores provide long climate/atmospheric records; conventional “before present” reference is 1950. | Zero does not mean the current year 2026. No instrumental modern warming is appended to this schematic. |
| Ancient air: bubbles hold CO₂ | Trapped gases preserve samples of past atmosphere. | Bubble count/size and cylindrical layers symbolic. Air is younger than surrounding ice because gases are enclosed after snow deposition; gas-age/ice-age offsets are not animated. |
| Ice isotopes infer Antarctic temperature | Stable water-isotope composition provides a temperature proxy, with calibration and additional influences. | A proxy for local/regional Antarctic conditions, not a direct global temperature measurement. Temperature is not inferred from the gas CO₂ alone. |
| Warmer / Colder, irregular glacial-cycle curve | Repeated glacial–interglacial variability, often slow cooling and faster deglaciation over this interval. | Manually constructed qualitative cycles, not a digitization. No numerical vertical units, inferred peak dates, phase relation with CO₂ or exact cycle count is asserted. |
| Typical glacial/interglacial CO₂ ~180–280 ppm | Familiar approximate cold/warm state levels in late Quaternary discussions. | “Typical” is not a bound on all 800,000-year values: the full record includes values below ~180 and interglacials approaching ~300 ppm. No modern concentration is folded into this range. |
| Orbit shape: eccentricity ~100,000 yr | Quasiperiodic eccentricity components near 100 kyr; an additional important ~405 kyr component exists. | “100,000” is a rounded family of cycles, not one exact sinusoidal clock. Orbit eccentricity is hugely exaggerated (about 0.07–0.43 in the display) to be visible, not Earth's actual range. Sun is at an ellipse focus. Earth dot is a fixed illustrative orbital location, not a speed model. |
| Axis tilt: obliquity ~41,000 yr | Earth's tilt varies approximately 22.1–24.5° over roughly 41 kyr. | Animation uses this angular range but an arbitrary seconds scale; projected globe has no geographic map or seasonal illumination model. |
| Climatic precession ~19,000–23,000 yr; axis wobble ~26,000 yr | Axial precession combines with changing orbital orientation to affect perihelion relative to seasons. | The drawing shows axis wobble only. Text explicitly distinguishes axial from climatic periods; apsidal/orbit rotation is not animated. A projected ellipse represents the axis-tip path, not a second orbit around Earth. |
| Season/latitude matter; ice and greenhouse gases amplify change | Orbital changes redistribute insolation, especially seasonal high-latitude forcing; ice-albedo and greenhouse-gas feedbacks amplify response. | No claim that all global annual energy input changes by the same amount, that all cycles act alone, or that orbit alone explains modern warming. |

All three mechanism animations run at presentation speeds, not at their real
relative periods. The ice-core view and orbit view are separate reusable states,
not evidence of a directly calculated forcing/response relationship.

## 4. Hurricanes (frames 6–7)

Basis: Wallace & Hobbs, tropical cyclones; Emanuel, *Divine Wind* (2005),
hurricane structure and heat engine; NOAA/NHC, *Saffir-Simpson Hurricane Wind
Scale* table and tropical-cyclone structure guidance. Classification table is
the standard mph convention recalled offline, not a newly checked advisory.

| On screen / motion | Claim / basis | Simplification / limit |
|---|---|---|
| Eye, relatively calm | Mature hurricanes often have an eye with lighter winds and subsidence. | Not every tropical cyclone has a well-defined eye. Calm is relative and does not mean hazard-free. |
| Eyewall, strongest winds | Strong winds and deep convection concentrate in the eyewall around the eye. | Wind field is not perfectly symmetric; maximum wind radius and eyewall replacement are not modeled. |
| Spiral rainbands, bands of thunderstorms | Rain/convection organizes into spiral bands. | Four rounded arms are a diagram, not a universal count or actual radar map. |
| NH counterclockwise / SH clockwise circulation | Cyclonic circulation directions in respective hemispheres. | Plan view and slow pattern rotation. Not particle trajectories or a forecast; no equatorial genesis case. |
| Warm ocean; moist air rises; condensation releases heat | Ocean enthalpy fluxes supply heat/moisture; condensation releases latent heat in the storm. | A warm sea alone is insufficient. Humidity, low vertical wind shear, rotation and disturbances also matter. Heat arrows are schematic; no exact SST threshold is claimed. |
| Categories 1:74–95, 2:96–110, 3:111–129, 4:130–156, 5:157+ mph | NHC Saffir-Simpson maximum one-minute sustained surface wind categories. | These are conventional rounded integer mph bins. Not gusts, not ten-minute averages, not an EF tornado scale. No “category 6.” |
| Major on rows 3–5 | Major hurricanes are Category 3 and above in this classification. | Category 1/2 can still cause severe flooding and surge. |
| Wind only; rainfall/flooding/surge separate | Wind classification is not a complete hazard scale. | No estimates of damage, surge depth, flooding or personal safety. |

Selecting a category changes a table row, not hurricane size or ocean heat.
No fictitious relationship between storm diameter and category is encoded.

## 5. Supercells and tornadoes (frames 8–9)

Basis: Markowski and co-author, *Mesoscale Meteorology in Midlatitudes* (2010),
convective storms and tornadoes; Wallace & Hobbs; NOAA/NSSL supercell/tornado
definitions and educational material.

| On screen / motion | Claim / basis | Simplification / limit |
|---|---|---|
| Rotating updraft / Mesocyclone | A supercell's defining persistent rotating updraft; broad storm rotation differs from a tornado. | One side-section/projected view, not a three-dimensional wind field. Rotation arrows and rising dots indicate circulation, not a resolved parcel integration. |
| Anvil / air spreads aloft | Air spreads near the upper stable layer as deep convection reaches the upper troposphere. | Overshooting top, tropopause displacement and detailed microphysics omitted. Cloud lobes not literal cells. |
| Downdraft / rain-cooled air; falling streaks | Precipitation loading and evaporative cooling contribute to downdrafts; precipitation falls alongside updraft. | One combined visible downdraft: distinct forward/rear flank flows are not resolved. Arrows are not a complete circulation budget. |
| Wind shear changes speed and/or direction with height | Standard vertical wind-shear definition, relevant to supercell organization. | Two different-length arrows show speed shear only. Directional shear, horizontal vorticity tilting and storm-relative helicity are not drawn. |
| Tornado: rotating column in contact with the ground | Standard tornado definition in association with convective cloud. | Small vortex is deliberately distinct from large mesocyclone. Full drawn funnel reaches ground, but real condensation funnels need not; this is not an observational diagnosis rule. |
| Most supercells do not produce a tornado | Tornadogenesis is not automatic even in rotating storms. | No universal percentage or predictor. An intermediate visible funnel is not a mandatory precursor sequence. |

No wind speed, severity class, Fujita rating or warning advice is implied.

## 6. Tsunamis (frames 10–11)

Basis: NOAA tsunami science/physics educational material; standard linear
shallow-water wave theory (e.g. Knauss & Garfield, *Introduction to Physical
Oceanography*, 3rd ed., surface gravity waves). “Shallow water” in the equation
means depth small relative to wavelength; a tsunami can satisfy that condition
even in a deep ocean.

| On screen / motion | Claim / basis | Simplification / limit |
|---|---|---|
| Some large undersea earthquakes shift seafloor vertically | Rapid vertical seabed displacement can generate tsunamis. | Not all earthquakes do so; strike-slip and weak deformation may not. Landslides/volcanic sources also exist but are outside this asset. |
| Seafloor shifts / vertical displacement; water column displaced | Water responds to changed bottom geometry. | A single stylized uplifted block/fault; no full subduction geometry, friction, rupture model or flexure. Snapshot is not a physically solved initial condition. |
| Waves spread outward, two arrows | Disturbance propagates away from the source; in a section two directions are visible. | Real wavefield is two-dimensional and directional, affected by source geometry and bathymetry. |
| c ≈ √(g × depth) | Long gravity-wave speed with g=9.81 m/s², depth in m. Converted to km/h by ×3.6. | Linear, hydrostatic long-wave approximation. Does not account for currents, dispersion, nonlinear run-up or inundation. |
| 4,000 m → ~710 km/h | sqrt(9.81×4000)×3.6 = about 713.1 km/h, rounded. | Illustrative depth, not an actual ocean-route speed estimate. |
| 10 m → ~36 km/h | sqrt(9.81×10)×3.6 = about 35.7 km/h, rounded. | Near-shore nonlinear effects can matter; simple theory example. |
| Shoaling slows/shortens waves; height often increases | Reduced depth lowers phase speed; wavelength decreases for similar period, and shoaling may increase amplitude. | “Often” accounts for bathymetry, dissipation and breaking. It is not an energy-conserving numerical simulation or universal height rule. |
| Moving packet narrows and grows toward shelf | Qualitative shoaling illustration. | Phase mapping and amplitude envelope are manually designed, all scales exaggerated. Drawing terminates offshore. No overturning breaker, coast flooding, exposed seabed or obligatory first drawdown is implied. |

The displayed speed example depths are **not** the pixel depths of the section.
The source panel's arrow dots describe displacement direction, not a persistent
underwater current or repeated seafloor oscillation.

## 7. Ozone, CFCs and Montreal Protocol (frames 12–13)

Basis: Molina & Rowland (1974), “Stratospheric sink for chlorofluoromethanes:
chlorine atom-catalysed destruction of ozone,” *Nature* 249:810–812;
Seinfeld & Pandis, *Atmospheric Chemistry and Physics*, 3rd ed. (2016),
stratospheric chemistry; WMO/UNEP, *Scientific Assessment of Ozone Depletion:
2022*, executive summary, recovery projections; Montreal Protocol adopted 1987.

| On screen / motion | Claim / basis | Simplification / limit |
|---|---|---|
| Stratospheric ozone absorbs UV | Ozone absorbs biologically harmful solar UV; oxygen also absorbs shorter wavelengths. | Not all UV is blocked. Does not imply ozone alone provides all solar protection or that tropospheric ozone is beneficial. |
| Solar UV; CFC-11 + UV → CCl₂F• + Cl• | CFC-11 is CCl₃F; UV photolysis can release a chlorine radical. | One cleavage channel and representative CFC. Vertical transport, absorption wavelengths, rates and competing channels omitted. Symbol • marks a radical. |
| Cl• + O₃ → ClO• + O₂ | Chlorine atom reaction converts ozone to O₂ and chlorine monoxide. | Chemical equation is stoichiometric; drawn symbols do not imply only one collision per second or a particular molecular geometry. |
| ClO• + O → Cl• + O₂ | Reaction with atomic oxygen regenerates Cl. | An upper-stratospheric catalytic pathway. Atomic oxygen availability is assumed; its production is not shown. |
| Net O₃ + O → 2 O₂; chlorine can be reused | Cl and ClO cancel from this two-step net reaction, so chlorine is catalytic. | Does not mean infinite lifetime: chlorine may enter reservoir species. No quantitative number of ozone molecules destroyed per chlorine atom claimed. |
| One cycle; polar ozone loss involves additional chemistry | Antarctic ozone-hole chemistry involves cold polar conditions, heterogeneous activation, sunlight, ClO dimer and coupled cycles. | The displayed atomic-oxygen pathway is explicitly not a complete Antarctic mechanism. No Antarctic hole-size graphic is shown. |
| 1987 Montreal Protocol / controls ODS | Treaty adopted in 1987; controls ozone-depleting substances including CFCs. ODS acronym expanded in footer. | Entry into force was 1989; adoption is the event shown. Controls/phasing schedules developed through amendments, not all CFCs disappearing in 1987. |
| Projected return to 1980 ozone levels: near-global ~2040, Arctic ~2045, Antarctic ~2066 | Conditional projections in the WMO/UNEP 2022 assessment assuming current policies continue. Near-global is approximately 60°S–60°N. | Assessment vintage is on screen. Not a 2026 update, guaranteed deadline, common recovery speed, uncertainty interval or observation. 1980 is a reference, not pristine preindustrial ozone. |
| CFC controls support recovery | Reduced ODS emissions support long-term recovery, with long atmospheric lifetimes delaying response. | Weather, dynamics, climate change and other substances influence ozone; no observed trend curve is supplied. |

Molecule library: O is one oxygen atom; O₂ has two; O₃ has three with bent
schematic connectivity; CO₂ has linear O–C–O connectivity; Cl is chlorine;
ClO links Cl and O; CFC-11 contains C, three Cl and F; CCl₂F fragment plus Cl
contains exactly the same atoms as the precursor. The flat cross for CFC-11
is a connectivity diagram, **not its real tetrahedral geometry**. Lines do not
encode single/double bonds or ozone resonance. Element colors are arbitrary
kit conventions. Elementary valence/geometry basis: standard general chemistry
(e.g. Brown et al., *Chemistry: The Central Science*).

## 8. Global temperature anomalies (frames 14–15)

Basis: IPCC AR6 Working Group I, *Summary for Policymakers* (2021), A.1.2;
WMO, *State of the Global Climate 2023* (published 2024). These are historical
assessment estimates, not the newest temperature release as of November 2026.

| Label / values | Basis | Simplification / limit |
|---|---|---|
| Temperature anomaly (°C) relative to 1850–1900 | Difference between a global surface-temperature estimate and a reference-period average. | Not absolute temperature, local weather, uniform warming everywhere or per-year warming rate. 1850–1900 is the conventional assessed preindustrial proxy, not an untouched climate. |
| 2001–2020: +0.99°C; whisker 0.84–1.10 | IPCC AR6 WG1 SPM A.1.2, 20-year mean and very likely range. | This interval contains 2011–2020, so the two bars are not independent consecutive periods. |
| 2011–2020: +1.09°C; whisker 0.95–1.20 | Same IPCC section, decade mean and very likely range. | +1.09 rounds to about +1.1°C, satisfying the brief's approximate long-term warming context without claiming it is a current annual value. |
| 2023: +1.45°C; whisker 1.33–1.57 | WMO 2023 annual estimate +1.45 ±0.12°C relative to 1850–1900. | One year; not the same averaging period as the decade. The WMO uncertainty and IPCC assessed “very likely” range are source-specific, not assumed identical confidence conventions. |
| Decade mean vs single year; one year not a long-term level | Annual variability can differ from an assessed multi-year warming level. | Does not alone determine long-term Paris temperature threshold status. No future warming projection or attribution estimate. |
| Colored bars / uncertainty whiskers | Bar top is the central estimate, whiskers the source interval. | No artificial annual series is drawn. The vertical scale is linear with zero baseline. Build effect does not interpolate scientific values through fictitious warming amounts. |

The brief's loose “1.1–1.3°C in recent years” is replaced with the explicit
period/source values above. This avoids treating a dated multi-year estimate
as a live annual observation. Refreshing these values requires obtaining and
checking an appropriate new source, not merely changing the display year.

## Review priorities

1. Confirm wording/values against the named original sources before producing
   a factual teaching film, especially any replacement measured dataset or
   updated assessment. This pack carries an explicit offline-source limit.
2. Render the exact 16 review frames; verify every callout targets its intended
   feature, typography, shape layering and whether diagrams teach the intended
   relationship. Offline text metrics are not visual approval.
3. Inspect motion separately, particularly cyclone handedness, funnel states,
   shoaling packet movement and the source snapshot's process arrows. These
   are illustrative mechanisms, not validated physical simulations.
