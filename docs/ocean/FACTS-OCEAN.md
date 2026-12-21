# FACTS: ocean asset pack

For Claude's scientific and rendered review. Applies to `explain/pieces/ocean/`, `scenes/_assets-ocean.js` and its 15-frame manifest. These are teaching assets, not a narrated film. **Simplified**, **not to scale**, and **UNVERIFIED** below are deliberate limits, not passed review gates.

## Basis and verification limits

The brief requires no network and work only in this folder. No external textbook, website, survey dataset or scientific paper was fetched or inspected. The textbook bases below identify established material underlying the explanations, from retained knowledge; they are **not claims of page-by-page source verification**. No page numbers or direct quotations are invented. The approximate depth and historical pH numbers specifically requested by `brief.md` are retained with their qualifications.

Textbook bases used by topic:

- **OCEAN**: Garrison & Ellis, *Oceanography: An Invitation to Marine Science*; Trujillo & Thurman, *Essentials of Oceanography*: ocean depth divisions, seafloor provinces, seawater properties, currents, waves, tides, marine productivity and food webs.
- **PHYSICAL**: Talley, Pickard, Emery & Swift, *Descriptive Physical Oceanography*, 6th edition: water masses, density, overturning, wind-driven circulation and basin connections.
- **WAVES**: standard linear surface-gravity-wave treatment, as in Kundu, Cohen & Dowling, *Fluid Mechanics*: dispersion, orbital velocities and their depth dependence. Introductory shoaling/breaking explanation also in OCEAN.
- **CHEMISTRY**: Zeebe & Wolf-Gladrow, *CO2 in Seawater: Equilibrium, Kinetics, Isotopes*: the marine carbonate system and pH conventions; standard introductory general chemistry for molecular structures, equilibrium arrows, pH and resonance.
- **BIOLOGY**: Miller & Wheeler, *Biological Oceanography*; Castro & Huber, *Marine Biology*: primary production, trophic connections, chemosynthesis and vent symbioses.

The exact survey provenance and uncertainty of **10,935 m** are **UNVERIFIED here**. This is the approximate Challenger Deep depth supplied by the brief, not a new estimate or a claim to resolve differences among surveys. The historical **8.2 → 8.1** comparison is a rounded teaching comparison supplied by the brief, **not a measurement of the November 2026 global mean**.

## Conventions across every asset

| Visible convention or motion | Meaning / basis | Qualification |
|---|---|---|
| Navy background; teal/blue structures; amber energy/direction; coral highlights | The existing `FLAT.C` visual language, matching `EXPLAIN.md` | **Symbolic colours**, not true ocean, mineral, organism or atom colours. A highlighted object has not physically changed composition. |
| Title, callout dot/leader, labels at least 36 px, entrance stagger/overshoot | Names a part or mechanism; kit style | **Presentation motion**. Build-on is not geological growth, an organism's development or a reaction rate. |
| Moving current dots, glowing energy markers, drifting particulate details, breathing callout rings | Clarifies direction, connectivity, activity | **Not to scale** in number, speed, size or time. Current dots are nonluminous; glow denotes depicted energy/light/heat only. No flux is inferable from the dot count. |
| Text notes saying schematic, ideal, expanded or not to scale | Explicit on-frame simplification notices | Full limits are here; standalone reuse must preserve relevant notes or equivalent explanation. |
| Review titles “Reusable molecule library”, “Reusable chart · pH is logarithmic” | Reusable tools and a mathematical demonstration | The chart examples are calculated scenarios, not extra historical observations. |

## Frames 0–1: ocean depth zones and conditions

| On-screen label / shape / claim | Textbook basis | Qualification |
|---|---|---|
| **Ocean zones by depth**; **Sunlight · 0–200 m** | OCEAN: conventional epipelagic band, commonly associated with the euphotic/sunlit upper ocean | **Simplified:** the euphotic limit depends on clarity, season and location. An ecological light boundary is not a universal fixed isobath. |
| **Twilight · 200–1,000 m** | OCEAN: mesopelagic band; diminishing sunlight, normally insufficient for net photosynthesis | **Simplified:** nominal boundaries. “Twilight” is ambient solar light, not all biological light. |
| **Midnight · 1,000–4,000 m** | OCEAN: bathypelagic division; no sunlight | Deep bioluminescence is possible. “No sunlight” does not mean no possible light source. |
| **Abyssal · 4,000–6,000 m** | OCEAN: abyssopelagic division | These are water-column depth bands, distinct from the seafloor term **abyssal plain**. |
| **Hadal · 6,000–≈11,000 m**; a narrow depression within the deepest band | OCEAN: hadal depths largely restricted to deep trenches | **Simplified:** upper cutoff is conventional; about 11 km is a rounded maximum scale. This is not a global 6–11 km-deep flat layer. |
| **Challenger Deep ≈10,935 m** | Location in the Mariana Trench is standard OCEAN background; numeric value is supplied by the brief | **Approximate; precise survey provenance UNVERIFIED.** The marker uses the same piecewise depth mapping as its band. |
| **Depth bands expanded for legibility; boundaries vary.** Five display bands each 92 pixels tall | Deliberate layout choice to make shallow divisions readable | **Not a linear depth axis.** A 200 m interval and a 5,000 m interval do not have equal real thickness. |
| **Depth changes light and pressure**; **Sunlight fades / with depth**; tapering amber rays | OCEAN: absorption/scattering attenuate sunlight | **Qualitative**, not a calibrated attenuation curve or spectral model. |
| **Too dim for / photosynthesis** anchored in twilight; **No sunlight / below ≈1,000 m** | OCEAN: standard euphotic/dysphotic/aphotic teaching division | **Simplified:** true light levels and euphotic boundary vary. Does not preclude chemosynthesis. |
| **0 m · ≈1 atm**, **1,000 m · ≈100 atm**, **4,000 m · ≈400 atm**, **10,935 m · ≈1,100 atm**; pressure bars | Hydrostatic pressure `Ptotal = Patmosphere + integral(rho*g dz)`; OCEAN | **Approximation:** code uses `1 + depth/10` atm, giving 1, 101, 401, 1,094.5 before display rounding. Constant conversion ignores compressibility, density/gravity variations and weather. Bars are linearly proportional to this **total pressure**, separate from the expanded depth bands. |
| **Pressure: about +1 atm per 10 m; light is schematic.** | OCEAN hydrostatics | Includes roughly 1 atm at the surface. Not a pressure-vessel design or diving calculation. |

## Frame 2: seafloor

| On-screen label / shape | Textbook basis | Qualification |
|---|---|---|
| **The seafloor**, **Continental shelf**; a shallow, gently inclined ledge | OCEAN: submerged continental margin, shelf to shelf break | Widths/depths vary; no numeric shelf-break depth is claimed. |
| **Continental slope**; steeper descent | OCEAN: transition from shelf edge toward deep basin | Stylized inclination, no bathymetric scale. |
| **Continental rise**; gentler sediment apron at the slope foot | OCEAN: common at passive continental margins | Not every margin has a rise; trenches can replace it at active margins. Left side is a **passive-margin composite**. |
| **Abyssal plain**; broad nearly flat deep floor, thin parallel layers and speckles | OCEAN: sediment-smoothed deep basin | Layers/speckles are a sediment/rock motif, not sampled strata or grains at scale. |
| **Mid-ocean ridge**; elevated ridge with a small axial notch | OCEAN: divergent plate boundary and oceanic crust formation | **Simplified:** ridge cross sections vary, and a prominent axial valley is not universal. No ridge rate or mantle plume is implied. |
| **Trench**; narrow steep-sided deep depression | OCEAN: deep trenches associated with subduction | Shape alone is shown; no subducting slab or mechanical model. |
| **Composite transect; distances and heights not to scale.** | Layout is deliberately assembled from seafloor provinces | **Not a real surveyed traverse**, not the specific Mariana/Atlantic basin. Vertical exaggeration is not quantified. |

## Frame 3: thermohaline circulation

| On-screen label / motion | Textbook basis | Qualification |
|---|---|---|
| **Thermohaline circulation**; **Cooling + saltier water / Dense water can sink** | PHYSICAL: thermal expansion and salinity affect seawater density, which influences stratification and water-mass formation | Relative to surrounding waters, cooling and increased salinity generally increase density in ocean conditions. Temperature and salinity effects can oppose one another. Not all cold/salty water sinks at every location. |
| **Atlantic**, **Southern Ocean**, **Indian + Pacific** | PHYSICAL: connected basins participating in global overturning | Boxes are **topological**, not geographical outlines or directions. Two basins share one right-hand box for legibility. |
| **Warmer upper return**, **Colder deep flow**, arrows turning downward in Atlantic | PHYSICAL: conventional large-scale overturning schematic, including northern Atlantic deep-water formation | **Simplified:** many water masses/branches and varying temperatures are combined. It is not one uninterrupted pipe, and not all upper-ocean flow is warm. |
| **Sinking also / near Antarctica**; branch joining deep flow | PHYSICAL: Antarctic bottom-water formation | Formation involves cooling and salinity processes, including brine rejection. No sea-ice mechanism or separate bottom/deep layers is drawn. |
| **Mixing + upwelling / Return toward surface** | PHYSICAL: interior mixing and wind-driven upwelling help close the overturning circulation | **Simplified:** return is distributed, especially involving the Southern Ocean; the right-hand turn is symbolic, not a claim that all water rises at one Indo-Pacific location. |
| **Schematic connections; winds and mixing also matter.** Moving dots travel along arrows | PHYSICAL: buoyancy forcing is part of a wind/mixing/buoyancy-coupled overturning system | **Not to scale** in speed, route, water volume, residence time or depth. The visible loop is not a complete mechanical explanation of global overturning. |

## Frame 4: currents and gyres

| On-screen label / motion | Textbook basis | Qualification |
|---|---|---|
| **Surface currents and subtropical gyres**; bounded basin panels | OCEAN, PHYSICAL: wind-driven basin-scale subtropical circulation | Specifically **subtropical**, not a universal statement about every gyre. No real coastlines. |
| **Northern Hemisphere**, **Clockwise**; loop moves clockwise viewed from above | OCEAN, PHYSICAL: ideal northern subtropical gyre sense | The northern loop's top moves east/right and bottom west/left. Subpolar gyres have different senses. |
| **Southern Hemisphere**, **Counterclockwise**; opposite loop | OCEAN, PHYSICAL: ideal southern subtropical gyre sense | North stays up in both diagrams. The southern top moves west/left and bottom east/right. |
| **Coriolis: / turns motion right** and **Coriolis: / turns motion left** | Rotating-frame Coriolis acceleration: to the moving parcel's right in the north, left in the south | **Relative to the motion**, not always screen right/left. Coriolis does not create the wind's energy or act as an eastward/westward force everywhere. |
| **Dashed: winds · Solid: currents · Basins constrain flow.** Opposed zonal wind arrows | OCEAN, PHYSICAL: trades on equatorward sides, westerlies on poleward sides; boundary/pressure-gradient effects close circulation | **Schematic:** wind-stress curl, Ekman transport and geostrophic balance are omitted. Neither western intensification nor an Ekman turning angle is quantified. Coriolis approaches zero at the equator; equatorial currents are outside scope. |

## Frames 5–6: tides

| On-screen label / shape / motion | Textbook basis | Qualification |
|---|---|---|
| **Tides · spring**; **Full or new Moon · larger range** | OCEAN: lunar/solar tidal forcing reinforces at alignment (syzygy) | Frame shows **full-Moon alignment** with Sun and Moon on opposite sides of Earth; a new Moon also gives spring tides. “Spring” is unrelated to season. |
| **Tides · neap**; **Quarter Moon · smaller range** | OCEAN: lunar/solar forcing partly offsets at quadrature | Quarter Moon is drawn at a right angle. The Sun does not eliminate the Moon's tide. |
| **Sun**, **Moon**, **Earth** with two opposed **High water** labels | OCEAN equilibrium-tide model: spatial variation of gravitational acceleration across Earth creates quadrupolar tidal forcing | **Strongly simplified:** global ocean, no continents, uniform response, no dynamics, resonance or friction. Two bulges are a conceptual model, not the actual instantaneous ocean surface. |
| Amber arrows outward along the Earth–Moon axis; **Tidal-force arrows; bulges exaggerated; local tides vary.** | Differential lunar gravitational force relative to Earth's centre stretches the near/far directions; transverse components compress | Far-side arrow is **relative acceleration**, not a claim that lunar gravity itself points away from the Moon. Only lunar axial components are shown; solar and transverse vectors omitted. Forces are static at the displayed alignment. |
| Spring ocean radius 107–183 display units; neap 131–159; solar amplitude 12, lunar amplitude 26 | Quadrupolar `cos(2θ)` contributions qualitatively represent addition/cancellation; solar tide-generating strength is roughly half lunar | **Arbitrary exaggerated units**, no metres or tidal-height prediction. The displayed solar/lunar ratio is illustrative. Sizes/distances and circular Earth grid are not to scale. |
| Small amber marker goes around the Earth with `t` | Earth rotates beneath the ideal forcing pattern | **Not to scale** in speed. Fixed Moon/Sun positions do not model orbital evolution or moonrise. |
| **Most coasts: two highs per lunar day (≈24 h 50 min).** | OCEAN: semidiurnal and mixed regimes commonly produce two highs/lows per lunar day; Earth's rotation relative to the orbiting Moon yields about 24 h 50 min | **Approximate and qualified:** some places are diurnal, mixed highs can be unequal, local timing varies; consecutive highs are roughly 12 h 25 min in the ideal lunar case, not universally. Real spring/neap response can lag alignment. |

## Frames 7–8: waves

| On-screen label / motion | Textbook basis | Qualification |
|---|---|---|
| **Waves carry energy; water moves in orbits**, **Wave energy travels**; rightward arrow and wave crests | WAVES: propagating surface gravity waves transport energy while parcels oscillate | **Simplified first-order model**: does not assert zero real mass transport in all waves. Arrow is a directional indicator, not calibrated phase/group velocity. |
| **Water moves in orbits**; fixed orbit centres and moving dots | WAVES: ideal deep-water particle paths are circular to first order | Position model `x=q-a sin(kq-ωt)`, `y=280+depth-a cos(kq-ωt)`, `a=42 exp(-k depth)`, `k=2π/600`, `ω=1.2`. Crestward horizontal motion is in propagation direction. Arbitrary diagram units. |
| **Orbits shrink with depth**; three progressively smaller rows | WAVES: exponential attenuation `exp(-k depth)` in deep water | Depth, orbit size and time are diagram units. Surface is a corresponding schematic parametric profile, not a numerically solved free boundary. |
| **Ideal deep-water wave; small net drift is omitted.** | WAVES: finite-amplitude waves have Stokes drift and real conditions add currents | Closed-loop particles intentionally omit that drift. The loop closure is tested; it is a model choice, not proof real seawater exactly returns to its starting point. |
| **Waves · shoaling and breaking**, **Waves slow; wavelength shortens.** | OCEAN/WAVES: increasing bottom influence reduces phase speed; frequency is approximately conserved for steady shoaling, so wavelength shortens | **Qualitative:** no depth-dependent dispersion solver, group-velocity curve or numerical shoaling coefficient. Wave height can initially decrease before increasing; no universal monotonic height law is claimed. |
| **Flatter particle orbits**, **Shallower water**; ellipses near the seabed and rising bottom | WAVES: finite-depth particle paths become elliptical and are nearly horizontal near the bottom | Stylized ellipses illustrate the trend only; they are not calculated from the drawn bed. |
| **Crest topples**; curling crest and foam | OCEAN: sufficiently steep/unstable shoaling waves break, transferring energy and causing turbulence/mixing | **Frozen schematic breaker**, with decorative moving foam. It does not show a fully evolving breaking cycle or depict a universal breaker type. |
| **Schematic breaker snapshot; no scale or forecast.** | Deliberate scope | Beach, profile, foam counts and speeds are invented schematic geometry. |

## Frames 9–10: acidification

| On-screen label / equation / claim | Textbook basis | Qualification |
|---|---|---|
| **Ocean acidification · the chemistry**, **Dissolved CO₂**, **Carbonic acid**; `CO₂ + H₂O ⇌ H₂CO₃` | CHEMISTRY: hydration of aqueous CO₂ and formation of carbonic acid | Dissolution/gas exchange precedes this displayed **aqueous** reaction; atmosphere-to-water transport itself is not animated. Equilibrium arrow is reversible, not a one-way consumption process. |
| **Only some dissolved CO₂ becomes carbonic acid.** | CHEMISTRY: most dissolved molecular CO₂ is not hydrated H₂CO₃; often combined as CO₂* in carbonate-system notation | No fraction or kinetic timescale is claimed. Does not imply all dissolved inorganic carbon is molecular CO₂. |
| `H₂CO₃ ⇌ H⁺ + HCO₃⁻` | Carbonic-acid dissociation; CHEMISTRY | H⁺ is conventional aqueous-proton notation. It is hydrated in water, not a bare flying proton. Atom counts and total charge balance. |
| `H⁺ + CO₃²⁻ ⇌ HCO₃⁻`; **More H⁺ shifts carbonate toward bicarbonate.** | Carbonate protonation / reverse of bicarbonate dissociation; CHEMISTRY | Equilibrium depends on the complete carbonate system, alkalinity, temperature, salinity and pressure. This row does not pretend to solve speciation or show the only reaction occurring. Atom counts and total charge balance. |
| **Ocean acidification · pH and shells**, **Average surface pH**, **Pre-industrial 8.2**, **Recent 8.1** | Rounded historical teaching comparison explicitly requested by brief; CHEMISTRY supplies the logarithmic interpretation | **Not a current dataset.** Means vary by definition, location, time and pH scale. No point interpolation or time-axis spacing is implied by the two-category chart. |
| Y ticks **8.0, 8.1, 8.2, 8.3**; **Rounded means; pH axis starts at 8.0.** | Numeric axis definition | Explicit **truncated axis**, a dot comparison, not bars whose lengths falsely encode whole pH values. Tick formatting can omit trailing `.0`. |
| **≈30% more H⁺**; **8.2 → 8.1 gives ≈26% more H⁺, often rounded to 30%.** | `10^(8.2−8.1)=1.258925…`; increased hydrogen-ion activity/concentration on a consistent convention | The brief's “about 30%” is retained **with the exact rounded-endpoint calculation visible**. Strict thermodynamic pH is defined from activity; seawater uses specified pH scales. “More H⁺” is teaching shorthand, not 30% lower pH. |
| **Still alkaline** | Both rounded pH values are above 7 on the usual introductory pH scale | “Acidification” means a shift toward lower pH, not that ocean water has become acidic. Neutrality also depends on temperature and chemical convention. |
| **Less carbonate**, **Shell-building / can become harder**; intact shell with radial ribs | CHEMISTRY/BIOLOGY: reduced carbonate availability and lower CaCO₃ saturation can impair calcification and increase dissolution risk | **Qualified**, not all species respond identically and no instantaneous shell loss is shown. Calcium-carbonate shell icon is symbolic; no calcification rate, shell thickness or saturation threshold is encoded. |

## Frame 11: hydrothermal vents

| On-screen label / shape / motion | Textbook basis | Qualification |
|---|---|---|
| **Hydrothermal vents · life from chemical energy**, **Vent chimney / Hot vent fluid** | OCEAN/BIOLOGY: seawater circulates through heated crust, reacts with rock and emerges; mineral precipitation builds chimneys | Subsurface plumbing is omitted. Blue particulate plume is suspended mineral material in water, **not smoke**; vent is not depicted as an open flame or boiling at atmospheric pressure. No temperature value. |
| **Reduced chemicals / e.g. hydrogen sulfide**; amber route toward microbes | BIOLOGY: reduced chemical species can fuel chemoautotrophic energy metabolism | One representative **sulfide-based** system; other microbes use other electron donors and acceptors. Glow at the mouth represents heat; the microbial energy path represents chemical reactions, not heat-driven photosynthesis. |
| **O₂**; blue route from surrounding seawater | BIOLOGY: oxygen can serve as an electron acceptor for sulfide-oxidizing vent symbionts | Selected aerobic example, not all vent metabolism. Seawater oxygen ultimately links this system to wider ocean/atmospheric processes. |
| **Chemosynthesis / Microbes make food**; enlarged microbial capsules | BIOLOGY: chemosynthetic microbes use chemical energy to fix inorganic carbon into organic matter | “Food” means synthesized organic matter. CO₂ uptake, complete reaction stoichiometry and metabolic pathways are omitted; particle counts are not stoichiometric. |
| **Tubeworms / with symbionts**; tubes with plumes | BIOLOGY: well-known deep-vent tubeworms host chemoautotrophic bacterial symbionts | Generic schematic of this association, not a species inventory or claim that all tubeworms or all vents share it. Nearby enlarged microbes are explanatory symbols, not a map of symbiont position inside the worms. |
| **Deep vents: primary production without sunlight.** | BIOLOGY: local primary production can be chemosynthetic rather than photosynthetic | Not “all life at vents is independent of the surface.” Oxygen supply and sinking organic matter can provide surface connections. |

## Frame 12: marine food web

| On-screen label / link | Textbook basis | Qualification |
|---|---|---|
| **Marine food web · from producers to predators**, **Sunlight**, **Phytoplankton / Photosynthesis** | BIOLOGY: photosynthetic primary producers use light and inorganic carbon to build organic matter | Five enlarged cell motifs are symbolic, not species anatomy, abundance or stoichiometry. Not all plankton are photosynthetic. |
| **Zooplankton**; phytoplankton → zooplankton | BIOLOGY: many zooplankton graze phytoplankton | Generic copepod-like icon, not all zooplankton diets. |
| **Small fish / e.g. anchovy**; zooplankton → fish and phytoplankton → fish | BIOLOGY: planktivorous fish include species/life stages consuming animal and plant plankton | Selected feeding links, not a claim that every small fish directly eats phytoplankton. Rates and diet composition vary. |
| **Top predators / e.g. tuna**; small fish → tuna | BIOLOGY: tuna commonly consume fish, including small schooling prey | “Top” means the upper node in **this selected web**, not that all tuna are apex consumers with no predators. Species, age and regional diets differ. |
| **Selected links; arrows run from food to consumer.** Moving amber markers | Conventional food-web arrows track transfer of organic matter/energy toward consumers | **Not an exhaustive web or a biomass pyramid.** Omits decomposers, detritus, nutrients, most taxa, respiration and transfer-efficiency losses; equal icon/arrow sizes do not imply equal energy. |
| Branch from phytoplankton directly to fish as well as through zooplankton | More than one feeding path can connect trophic groups | Prevents a misleading universal single chain; still a deliberately small network. |

## Frames 13–14 and reusable primitives

| On-screen / library item | Basis | Qualification |
|---|---|---|
| **Carbon dioxide**, **Water**, **Carbonic acid**; **C: carbon · O: oxygen · H: hydrogen** | General chemistry formulae and element symbols | Colours and atom radii are kit conventions, not CPK colours, masses or real radii. Every atom symbol uses the kit's large type. |
| CO₂ linear with two C=O bonds; H₂O bent; H₂CO₃ central carbon with one double-bonded O and two OH groups | General chemistry conventional structural diagrams | Water bond angle is approximately 104.5° in the drawn 2D arrangement; bond lengths/atom diameters are not to scale. Carbonic acid is one schematic conformation. No 3D stereochemistry or electron density. |
| **Also: bicarbonate, carbonate, ions, O₂ and H₂S.** Library HCO₃⁻, CO₃²⁻, H⁺, Ca²⁺, O₂, H₂S | General chemistry formulae and charge conventions | Bicarbonate/carbonate show **one resonance contributor**; do not read the chosen C=O as a permanently localized unique double bond. Ionic charges appear on formula text. H⁺/Ca²⁺ omit hydration. O₂ is a conventional double-bond drawing, not a molecular-orbital/spin model. H₂S is schematically bent. |
| **Conventional 2D structures; sizes and colours symbolic.** Rigid two-pixel molecular bob | Presentation convention | Bob is not a molecular vibration spectrum, Brownian dynamics simulation or temperature measurement. Bonds do not break or rewire. |
| **Reusable chart · pH is logarithmic**, **H⁺ relative to pH 8.2**; categories **pH 8.2, pH 8.1, pH 8.0** and values **1, 1.259, 1.585** | CHEMISTRY: relative factors `10^0`, `10^0.1`, `10^0.2`, rounded to three decimal places | All are **computed scenarios on a consistent pH convention**. Neither 8.0 nor 8.1 has a forecast date in this chart. |
| Numeric y-axis 0, 1, 2; no connecting line; **Illustrative pH scenarios, not a time series or forecast.** | Linear ratio axis; categorical x positions | Category spacing is not elapsed time. Point-ring motion is a highlight, not uncertainty or fluctuations in concentration. |

## Checks and remaining review

Offline executable checks verify zone mapping, the pressure approximation, pH ratio, spring/neap schematic extrema, hemisphere rotation signs, one-period particle closure and depth attenuation, library atom counts, and chart mapping. They also exercise every review frame and common build/label states against a strict Canvas API test double. Receipts are retained under `assets/ocean/validation-*.json`.

These checks **do not verify textbook provenance, actual browser rendering, watched motion, aesthetics, ecological completeness or pedagogical effectiveness**. Claude's rendered review remains pending, particularly: leaders against silhouettes; Unicode subscripts/superscripts/equilibrium arrows in the local fonts; the frozen breaker reading clearly; distinction between tidal-force arrows and water motion; and the conveyor's nongeographic topology. No visual approval is claimed.


## What is El Niño?

### Bibliography for this page

- [N-PMEL] NOAA PMEL, undated; read 18 December 2026: //www.pmel.noaa.gov/elnino/what-is-el-nino/
- [N-JET] NOAA JetStream, updated 26 July 2023; read 18 December 2026: //www.noaa.gov/jetstream/tropical/enso/enso-patterns
- [N-CPC] NOAA Climate Prediction Center, 10 December 2026; read 18 December 2026: //www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml
- [N-REL] National Weather Service, 13 January 2026; read 18 December 2026: //www.weather.gov/media/notification/pdf_2026/pns26-05_Relative_ONI.pdf
- [N-INFO] NOAA Climate Prediction Center, May 2026; read 18 December 2026: //www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/pdf/roni-info-may-2026.pdf
- [N-FAQ] NOAA Climate Prediction Center, updated 26 April 2012; read 18 December 2026: //www.cpc.ncep.noaa.gov/products/analysis_monitoring/ensostuff/ensofaq.shtml
- [N-WINTER] NOAA Climate Prediction Center, updated 20 November 2017; read 18 December 2026: //www.cpc.ncep.noaa.gov/products/analysis_monitoring/ensocycle/nawinter.shtml
- [N-SCHEM] NOAA Climate Prediction Center, updated 19 December 2005; read 18 December 2026: //www.cpc.ncep.noaa.gov/products/analysis_monitoring/ensocycle/enso_schem.shtml
- [N-NOAA] NOAA, updated 10 June 2026; read 18 December 2026: //www.noaa.gov/understanding-el-nino

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| N001 | Normal equatorial Pacific trade winds blow east to west and pile warm surface water in the west. | [N-PMEL], [N-JET]. West is left, Asia; east is right, South America. No wind reversal is depicted. |
| N002 | Normally the sea is about ½ m higher at Indonesia and the western surface about 8 °C warmer than the eastern surface. | [N-PMEL], undated; [N-JET], 26 July 2023. Rounded normal-state differences, not the relative index or current measured basin-wide warming. Sea-level tilt is exaggerated. |
| N003 | The normal warm layer is deep in the west and thin in the east; cold water wells up near South America; rain falls over the warm west. | [N-PMEL], [N-JET]. JetStream gives about 150 m in the west and an eastern thermocline about 30 m deep. Layer depths and rainfall icons are schematic; the tall amber western wedge exaggerates the normal pile-up for legibility. |
| N004 | In El Niño, the trades weaken and the warm layer spreads east as the western pile relaxes. | [N-PMEL], [N-JET], [N-FAQ]. Shape changes in place; no travelling river or calibrated current is shown. Both copies start with identical strong arrows and running westward streaks; the lower arrows shorten at 0.3-2 s and its streaks slow. Wind is the single setting here, not a claim that winds always initiate the coupled process. |
| N005 | The thermocline becomes less tilted and deeper in the east; upwelling weakens and the east surface warms. | [N-PMEL], [N-JET], [N-SCHEM]. The lower warm layer becomes thinner west and thicker east; its bright thermocline retains a slight slope and the upwelling shaft shrinks from a schematic 12 by 95 design pixels to 6 by 50, with a clear head, and remains nonzero. No complete shutoff or perfectly flat boundary is depicted. |
| N006 | Rain moves east with the warm water; a warmer east further weakens the trades. | [N-PMEL], [N-FAQ]. Coupled positive feedback, also called Bjerknes feedback. One 160-by-73-design-pixel cloud and rain symbol shifts toward the central-east Pacific; it is rainfall distribution, not a tracked storm. |
| N007 | NOAA's Climate Prediction Center issued an El Niño Advisory on 10 December 2026; its November Niño-3.4 index was +2.3 °C. | [N-CPC]. A monthly relative Niño-3.4 index, measured against the rest of the tropics, not raw warming of the ocean and not a three-month RONI value. The number stays dated November 2026. |
| N008 | RONI became NOAA's official index on 1 February 2026; the El Niño threshold is +0.5 °C or more. | [N-REL], [N-INFO]. RONI subtracts the tropical-average anomaly and rescales amplitude, using three-month means. A historical episode requires five overlapping seasons; alert conditions also require atmospheric coupling and persistence expectations. The monthly number in N007 is not substituted for those tests. |
| N009 | CPC forecasts a strong-to-very strong El Niño likely through January-March 2027, with more than an 81% chance. | [N-CPC], 10 December 2026. A named forecast, not a promised event or a forecast of individual storms. |
| N010 | Episodes recur at intervals of 2 to 7 years. | [N-FAQ], 26 April 2012. Historical range for El Niño and La Niña episodes together; typically 3-5 years. [N-NOAA], 10 June 2026, describes El Niño as occurring on average every two to seven years. Not a schedule. |
| N011 | El Niño tilts US winter odds toward stormier, wetter conditions across the South and milder conditions across the North. | [N-WINTER], [N-NOAA]. Long-standing tendencies, not a promise for this winter, a local forecast or snowfall amounts. |
| N012 | No single storm is an El Niño; the name means the little boy or Christ child in Spanish, for its arrival near Christmas. | [N-FAQ] says individual storms should not be labelled El Niño events; [N-PMEL] supplies the name and Christmas connection, with no naming century asserted. |
| N013 | Niño-3.4 area: 5°N-5°S, 170°W-120°W. The two copies start alike; only the lower trade winds then weaken. | [N-REL], [N-INFO], [N-PMEL]. Dashed boxes schematically locate the east-central measurement region, not a scale map. Equal normal and initial El Niño index bars begin at zero. |
| N014 | Schematic cross-section; not to scale. +2.3 °C: NOAA index, November 2026. | [N-PMEL], [N-JET], [N-CPC], [N-INFO]. Sea-level tilt and layer depths exaggerated. Bar growth is an unnumbered teaching sequence, not observed intermediate values or a forecast; the fixed zero reference is a schematic normal state. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Two stacked sections, one labelled wind setting | Tall copies of the same ocean and initial rain, surface tilt, warm layer, upwelling and zero index bars; identical strong westward trades at first, then weaker lower trades. Both wind bands run from the opening; only the lower ocean changes; the clear gap separates their name rows. |
| Light amber layer over blue water; a bright thin sloping line | Warm and cold layers separated by the thermocline. Flat palette colors encode no calibrated temperature or depth. The layer reshapes slowly in place, with residual surface and thermocline slopes. |
| Shorter upward arrow and cloud shift | Reduced cold-water supply, then an eastward rainfall shift. No zero upwelling, wind reversal, fast basin current, storm track or US map. |
| One aligned 0-3 °C scale, normal bar empty | Relative index comparison, not raw sea warming. Growing bar has no intermediate numeric readings; final coral +2.3 °C is the November 2026 monthly relative Niño-3.4 value. |
| One clock, sequential changes and final hold | Wind streaks run from 0 s; lower arrows shorten 0.3-2 s; layer 2-4.8 s; upwelling 5-7.8 s; rain 8-10.8 s; wind feedback 11-13.8 s; finished picture 14-16 s. Geometry and its unnumbered index consequence share one cause. Streak speed decreases continuously, with no wind reversal; positions are deterministic and all geometry holds from 14 s. |
| Persistent owned shapes and words | Nothing enters by fading. An empty outlined meter is a retained zero state; its final text replaces index gap in place. Mechanism labels sit inside the upper sea with short attachments; geographic labels remain inside the upper water beside their teal coast wedges. The meter heading stays on one line and the dated note stays below the lower sea. Annotations honor labels:false. |


## How do tsunamis form?

### Bibliography for this page

- [T-FAQ] NOAA/NWS tsunami.gov, undated; read 19 December 2026: //www.tsunami.gov/?page=tsunamiFAQ
- [T-GEN] NOAA JetStream, updated 27 September 2023; read 19 December 2026: //www.noaa.gov/jetstream/tsunamis/tsunami-generation-earthquakes
- [T-PROP] NOAA JetStream, updated 10 April 2023; read 19 December 2026: //www.noaa.gov/jetstream/tsunamis/tsunami-propagation
- [T-LIFE] USGS Pacific Coastal and Marine Science Center, undated; read 19 December 2026: //www.usgs.gov/centers/pcmsc/science/life-a-tsunami
- [T-QUAKE] USGS, undated; read 19 December 2026: //www.usgs.gov/faqs/what-it-about-earthquake-causes-a-tsunami
- [T-HUMB] Cal Poly Humboldt, Redwood Coast Tsunami Work Group, undated; read 19 December 2026: //rctwg.humboldt.edu/about-tsunamis/faq
- [T-NWS] National Weather Service, undated; read 19 December 2026: //www.weather.gov/safety/tsunami-about
- [T-UW] University of Washington Earth and Space Sciences, undated; read 19 December 2026: //earthweb.ess.washington.edu/tsunami/general/physics/transform.html

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| T001 | A tsunami begins with a large, sudden displacement of the ocean, usually a big, shallow undersea earthquake on a thrust fault in a subduction zone. | [T-FAQ], [T-GEN], [T-QUAKE]. Most, without an earthquake-share percentage. |
| T002 | The seafloor rises or drops and the whole water column above it moves, from floor to surface. | [T-LIFE], [T-HUMB], [T-GEN]. One vertically rising block stands for a fault that may lift some areas and drop others. The arrow is upward, with no sideways motion. |
| T003 | Gravity lowers the hump; the disturbance splits seaward and coastward, spreading as a series of waves. | [T-LIFE], [T-NWS]. Sequential block and column motions separate the cause from its effect for teaching; they are coupled in nature. |
| T004 | Speed = √(gravity × depth). Almost 475 mph (765 km/h) at 15,000 ft. | [T-PROP], updated 10 April 2023; [T-FAQ], undated, read 19 December 2026. A depth-dependent long-wave speed rule and its worked example. |
| T005 | Over 500 mph (800 km/h) in deep ocean water. | [T-PROP], updated 10 April 2023; [T-FAQ], undated, read 19 December 2026. Deep-ocean capability, not the speed at every depth. On-screen mph and km/h readings carry the qualifier over. |
| T006 | Deep-ocean height rarely exceeds 3 ft (1 m); wavelengths can be hundreds of miles. | [T-PROP], [T-FAQ]. The drawn deep-water wave is low and wide, with exaggerated height. |
| T007 | In shallow water the wave slows to about 20-30 mph (30-50 km/h), shortens and grows taller. | [T-PROP], updated 10 April 2023; [T-NWS], undated, read 19 December 2026; [T-UW]. Nearly constant wave energy flux as depth and speed fall. The fixed shelf readout is a typical range, not an exact local measurement. |
| T008 | Most tsunami-producing earthquakes have magnitude over 7.0 and depth less than 100 km (62 miles). | [T-FAQ], undated, read 19 December 2026; [T-GEN], updated 27 September 2023. These are common conditions, not a rule that every such earthquake makes a tsunami. |
| T009 | Tsunamis are not tidal waves. | [T-FAQ]. No Moon or tidal cause is drawn. |
| T010 | Most arrive like very strong, fast-moving tides; the coast-bound wave is shown as a rising surge rather than a curling breaker. | [T-LIFE]. A schematic gentle beach, without danger or damage imagery. |
| T011 | A tsunami is a series of waves; later crests can be minutes to hours apart. | [T-NWS], [T-FAQ]. A smaller second crest follows. Drawing spacing and the clock are compressed, not a real period or a claim that later waves are smaller. |
| T012 | The sea pulls back first only sometimes, when a trough arrives first. | [T-LIFE], [T-NWS], [T-HUMB]. This drawing shows a crest-first arrival, without initial retreat. |
| T013 | Landslides, volcanoes and some weather systems can also cause tsunamis. | [T-FAQ], [T-NWS]. One clause, without percentages. |
| T014 | Schematic cross-section: heights exaggerated, distances squashed. | [T-PROP], [T-LIFE], [T-HUMB]. The real wavelength is hundreds of miles against an ocean a few miles deep. The raised outline records the initial whole-column lift; a wave shape moves across the surface, with no tracked water parcel. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| One deep section and rising shelf | A schematic source-to-coast section, not a geographic map, bathymetric measurement or stacked temperature comparison. The solid sea surface is at y=300, deep floor at y=640, broad slope beneath the shallow-shelf name, and normal shoreline at x=1000 before a gentle beach and low land. |
| Vertical block and full-depth band | The source and its displaced water. Horizontal marks inside the band move upward together and stop; the retained outline records that displacement after gravity lowers the surface hump. |
| Blue water with rounded, amber-edged surface profiles | The shared Flow mover fills each bulge with the same blue as the sea beneath it. A continuous solid surface follows the water, without a baseline through a crest. The seaward branch leaves through the left edge; the coast-bound branch covers 480 design pixels in deep water, then 140 over shallower water as its height grows from 18 to 108 pixels. No water parcel is tracked. |
| One speed readout, mph above km/h | A dash before travel, then a qualified deep-water capability and a typical shallow-water range; neither reading specifies every ocean depth. No interpolated speed numbers are observations. All three lines share a fixed left edge in the clear sky beside the taller coastal profiles. |
| Second crest and beach sheet | A smaller rounded second crest remains behind the leading surge. At 11.4-13 seconds the leading hump spreads as a blue sheet with an amber surface and rounded wetting front, reaching 220 design pixels inland and remaining through the final hold. This is a flood of rising water without a curling breaker. Heights, widths, shelf slope, inland distance and the time clock are schematic. |
| Complete calm opening and 13-16 second hold | Flat crests, column, terrain, labels, readout and shore sheet exist at the start. One causal event occupies each slot. The split and following profiles are one evolving wave disturbance. |


## Why is the ocean salty?

### Bibliography for this page

- [S-NOAA] NOAA Ocean Service, updated 23 September 2026; read 21 December 2026: //oceanservice.noaa.gov/facts/whysalty.html
- [S-RIVER] NOAA Ocean Service, updated 23 September 2026; read 21 December 2026: //oceanservice.noaa.gov/facts/riversnotsalty.html
- [S-USGS] USGS, updated 8 December 2026; read 21 December 2026: //www.usgs.gov/faqs/why-ocean-salty
- [S-WATER] USGS Water Science School, 23 May 2019; read 21 December 2026: //www.usgs.gov/special-topics/water-science-school/science/why-ocean-salty
- [S-EPA] EPA, updated 13 February 2026; read 21 December 2026: //www.epa.gov/acidrain/what-acid-rain
- [S-PH] USGS Water Science School, 24 August 2026; read 21 December 2026: //www.usgs.gov/special-topics/water-science-school/science/ph-and-water
- [S-WHOI] Woods Hole Oceanographic Institution, 23 December 2020; read 21 December 2026: //www2.whoi.edu/site/nhcsb/is-all-the-water-in-the-ocean-the-same-saltiness/
- [S-NASA] NASA Earth Observatory, 12 June 2012; read 21 December 2026: //science.nasa.gov/earth/earth-observatory/a-measure-of-salt-78250/
- [S-UW] University of Washington, Oceanography 101, Lecture 22, 2006; read 21 December 2026: //courses.washington.edu/ocean101/Lex/Lecture22.pdf
- [S-RES] Chamberlin, Shaw and Rich, Our World Ocean, section 8.9, updated 16 August 2024; read 21 December 2026: //geo.libretexts.org/Bookshelves/Oceanography/Our_World_Ocean%3A_Understanding_the_Most_Important_Ecosystem_on_Earth_Essentials_Edition_(Chamberlin_Shaw_and_Rich)/03%3A_New_Page/08%3A_The_Water_Cycle_and_Ocean_Salinity/8.09%3A_Residence_Time
- [S-RUBEY] W. W. Rubey, Geological Society of America Bulletin, September 1951; read 21 December 2026: //courses.seas.harvard.edu/climate/eli/Courses/EPS281r/Sources/Origin-of-oceans/2-Robey-1951.pdf
- [S-SEGAR] Douglas Segar, Introduction to Ocean Sciences, section 5.6, updated 28 August 2026; read 21 December 2026: //geo.libretexts.org/Courses/American_Meteorological_Society/Introduction_to_Ocean_Sciences_6e_(Segar)/05%3A_Water_and_Seawater/5.06%3A_Dissolved_Chemicals_in_Seawater
- [S-LAKE] USGS Utah Water Science Center, 16 January 2018; read 21 December 2026: //www.usgs.gov/centers/utah-water-science-center/science/great-salt-lake-fifty-years-change-through-satellite

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S001 | Rain picks up carbon dioxide and is slightly acidic; normal rain has pH about 5.6. | [S-EPA], February 2026; [S-PH], August 2026; [S-USGS], December 2026. A typical value for normal rain, not every raindrop. The CO2 tag joins a rounded teardrop, rides inside it and shrinks into rock with the rain. |
| S002 | Over very long times rain breaks down rock and frees dissolved ions such as sodium, carried by rivers to the sea. | [S-NOAA], [S-USGS], [S-WATER]. The long-time clock accompanies seepage before the lighter grain cracks into rubble and sodium comes free; one drop does not dissolve a hillside. Na+ denotes sodium, never chloride from rock. |
| S003 | Rivers carry a little dissolved salt; their water keeps flowing through and rain refills them, so they stay fresh rather than pure. | [S-RIVER], [S-WATER]. Fresh is not a claim of zero dissolved ions. The water arrow continues after the sodium reaches the sea. |
| S004 | Evaporation removes water and leaves dissolved salts behind. | [S-WHOI], [S-NASA]. Only water-labelled teardrops rise about 195-204 schematic pixels straight up from the sea surface before drifting left into the cloud; sodium remains in the sea. New rain then refills the river. |
| S005 | Average ocean salinity is about 35 parts per thousand, or 3.5%: about 35 g of salt per kg of seawater. | [S-NOAA], September 2026; [S-USGS], December 2026; [S-NASA], June 2012. The 35 is fixed, qualified by about, and changes emphasis in one fixed three-line panel without counting upward. |
| S006 | Sodium and chloride make up about 85% of the dissolved salt by weight. | [S-NOAA], September 2026; [S-SEGAR], August 2026; [S-UW], 2006. A mass share; the different over-90% ion-count measure is not used. |
| S007 | Estimates put sodium and chloride residence times at tens of millions of years or more; water at thousands of years. | [S-RES], August 2024; [S-UW], 2006. Estimates differ by method. No exact residence times, observed journey duration or residence-time counter is shown. |
| S008 | Seafloor vents and undersea volcanoes add salts; most chloride first came from volcanic gases over Earth's history. | [S-NOAA], [S-WATER], [S-UW], [S-RUBEY]. Vents also remove some ions, so they are not pure salt pumps. These additional processes remain in the text. |
| S009 | Salt also leaves into sediments and salt deposits, keeping ocean salinity roughly steady over geological time. | [S-UW], [S-SEGAR], [S-RUBEY]. A separate already-dissolved salt pill enters sediment; it is not the sodium just delivered by the river. Generic removal, not a claim that every dissolved sodium ion directly sinks. Inputs and exits balance approximately, not constant salinity forever. |
| S010 | About 35 is an average; water is fresher near river mouths. | [S-WHOI], [S-NASA]. No single local salinity is assigned to the schematic river mouth. |
| S011 | Lakes with no outlet, such as Great Salt Lake, turn salty as evaporation leaves dissolved minerals behind. Whales and fish do not make the sea salty. | [S-LAKE]; [S-NOAA], [S-WATER] identify the geological sources and removal processes. No lake salinity number or marine-life source is asserted. |
| S012 | One sodium ion represents many dissolved ions. Schematic; sizes and times not to scale; 35 is an average. | Teaching convention for [S001]-[S010]. All carriers exist from the calm opening. No salt cubes, salt in vapor, chloride from rock, vents, volcanoes or animals are drawn. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Full hillside, wide river, sea and sediment layer | One schematic landscape, with the river surface descending from y=380 to a mouth at y=420. The wavy sea begins level with that mouth, fills the right side to the frame edge, and has about 195 pixels of water above sediment. No wall rises above the mouth. No geographic or time scale. |
| Large Na+ pill and a lighter rock grain | Dissolved sodium starts dim inside a roughly 110-pixel grain. After the long-time clock the grain cracks into three small uneven rock-colored fragments with lighter edges in a shallow notch, and sodium follows the original river path. There is no dark backing or empty dashed outline. The pill is symbolic, not a solid cube or measured ion size. |
| CO2, teardrop rain and three water drops | Carbon dioxide joins the drop, rides inside it and seeps into rock with it by 3.8 seconds. Three 40-pixel teardrops start dim with their bottoms touching the sea surface. They rise together about 195-204 schematic pixels vertically before turning left into the cloud; one water label travels beside the first. Another teardrop refills the river afterward. The sun has no arrow to the gauge. |
| Fresh readout and continued river water arrow | Fresh water carries some dissolved ions. Flow continues after sodium arrives in the sea. Fresh and its water keeps flowing through each occupy one line immediately above the river middle, away from the clock; wide fonts use the shorter water flows on qualifier. The time caption sits below the clock. |
| Separate dissolved salt pill and seafloor layer | A dim salt pill starts in the water near the river mouth, then sinks into the labelled sediment and stays there. It represents a general salt exit, separate from the tracked sodium, without claiming that every sodium ion settles immediately. |
| One panel: about, 35, g of salt per kg | Three centered lines at 36, 64 and 36 pixels form one fixed approximate average above the sea under the sun, clear of sodium and the rising drops. The panel is dim initially, lights amber in place at 12.2-13.4 seconds, then coral remains only on 35. No hooked arrow, accumulating counter or line to the number. |
| Calm opening, sequential Flow movements, final hold | CO2 joins rain at 0.6-1.6 seconds; the combined drop falls at 1.6-2.6; seepage and the long-time clock run at 2.6-3.8; the grain cracks and sodium releases at 3.8-5, then reaches the sea at 5-6.3; river water flows at 6.3-7.6; water drops rise vertically at 7.6-8.25, then drift left to the cloud at 8.25-8.9; new rain falls at 8.9-10.2; salt enters sediment at 10.2-11.5; arrival emphasis runs to 12.2; the fixed panel changes emphasis at 12.2-13.4; the finished picture holds to 16. Movers, traveling drops and arrival emphasis remain unowned; retained parts use named scopes. |
