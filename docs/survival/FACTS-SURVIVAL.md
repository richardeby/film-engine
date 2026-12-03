# Survival facts, claim bases and deliberate simplifications

These assets teach **awareness**, not a substitute for practical survival training. The exposure piece teaches **first steps only**, not diagnosis or a complete first-aid procedure. They are reusable assets; no survival activity, water treatment or medical treatment has been performed or validated by these drawings.

## Evidence status

This task forbids network access. No website, clinical guideline, manual edition or star catalogue was fetched. The references below are **review pointers and remembered subject-matter bases**, not claims of current external verification or verbatim quotation. Exact source wording, current recommendations and guideline applicability are **UNVERIFIED**. The cited public agencies and manuals should be checked by the reviewer before instructional publication. Labels intentionally avoid product doses, construction measurements, clinical temperature thresholds and other details that cannot be responsibly generalized.

The maps exception is local evidence: the supplied map code, data headers, `docs/maps/FACTS-MAPS.md`, and `mapWorld.regions` were inspected. The survival drawing reuses that retained land geometry without inventing continent shapes or downloading data. This does not independently validate the original Natural Earth source provenance.

| Basis ID | Reviewer source / subject | Verification and limits |
|---|---|---|
| R1 | John “Lofty” Wiseman, *SAS Survival Handbook*, survival priorities; widely taught “rule of threes” mnemonic. | Approximate memory aid, not a physiological survival study. The precise edition/page containing this wording is UNVERIFIED. |
| R2 | US National Park Service, trip planning / Ten Essentials / outdoor emergency preparedness; US Army FM 3-05.70, *Survival* (2002), shelter, desert, tropical and cold-weather sections. | Broad shelter/site-selection principles. No construction plan is represented, and an old manual is not proof of contemporary local practice or regulations. |
| R3 | US CDC, *Making Water Safe in an Emergency* and backcountry/drinking-water treatment guidance; US EPA emergency disinfection guidance. | Common rolling-boil guidance: 1 minute, or 3 minutes above 6,500 feet; cool and protect storage. Exact current wording must be checked. No chemical dose is copied or invented. |
| R4 | US CDC, water treatment while hiking/camping/travelling, filter and disinfectant limitations; the actual treatment product's instructions and independently verified pathogen rating. | Microfilter vs purifier matters. Product instructions, water temperature/turbidity and pathogen coverage determine treatment. No particular product or universal treatment combination is certified here. |
| R5 | National Wildfire Coordinating Group / US Forest Service, fire triangle, campfire safety and extinguishment; NPS campfire guidance. | Introductory combustion and campfire awareness. Current bans and site rules cannot be checked offline and are not displayed as live permissions. |
| R6 | International Aeronautical and Maritime Search and Rescue (IAMSAR) ground-air visual signal code; US Army FM 3-05.70 signalling-techniques section; wilderness distress-signal training. | V = require assistance; X = require medical assistance. Repeated threes are common but not universal; some regions use other patterns. No local emergency protocol is guaranteed. |
| R7 | Standard spherical astronomy; US Naval Observatory / astronomical-almanac star positions; SIMBAD identifiers for the seven Big Dipper stars and Polaris; NOAA solar geometry. | Coordinates below are approximate, manually entered J2000 values, not a downloaded catalogue. Exact provenance and current apparent positions are UNVERIFIED. |
| R8 | US CDC/NIOSH, *Heat-related Illnesses*; CDC heat illness signs/first-aid guidance. | Confusion/collapse can indicate heatstroke, including with sweating. Activate emergency response and cool promptly. These are public-awareness first steps, not a full clinical protocol. |
| R9 | US CDC, hypothermia/cold-stress guidance; American Red Cross hypothermia first aid. | Signs can include shivering, exhaustion, poor coordination, slurred speech, confusion/drowsiness. Protect, handle gently, warm core, obtain help. Complete CPR/rewarming protocols are outside scope. |
| R10 | NPS cold-weather clothing/layering guidance; wilderness education on moisture management and cold injury prevention. | Base/insulation/shell functions; wet cotton retains water and is risky in cold conditions. Garment construction, wind, moisture and exertion matter; no universal fabric ranking is measured. |
| R11 | Standard physical geography: tropics, temperate zones, polar circles; NOAA/NASA educational Earth-obliquity and climate material. Local `docs/maps/FACTS-MAPS.md`, `map-world.js`, `map-project.js`, `_data-110m.js`. | Thermal latitude zones are a simplified geographic framework. They are not Köppen climate classes, observed climate boundaries, biome extents or current weather. |

No asset claims that remembered guidance has been independently verified during this task. Fact correctness and suitability for teaching remain a separate review gate from JavaScript execution.

## Shared visual conventions

- FLAT navy, teal and blue identify structure; amber identifies energy/cues; coral highlights a selection or danger. They do not encode measured temperature, contamination, population, skin colour or risk level.
- All shelters, vessels, nets, clothes, fires, mirrors, symbols and thermometers are **schematics, not to scale**. No safe size, strength, angle, distance, duration or capacity can be read from their pixels.
- `p` is a visual entrance, not construction progress, biological progression or completion of a safety task. `t` controls decorative bubbles, rain, wind/heat-flow dots, flame motion and attention pulses. It is **not a treatment timer**.
- Titles identify the lesson. “Awareness only”, “training required”, “illustrative”, “schematic”, “rough heuristic”, “first steps only” and other scope text are intentional restrictions on what the asset asserts.
- Hidden labels and isolated/exploded parts omit context. Their composition must preserve relevant cautions before publication. Parts-review displacement is an editor demonstration, never a safe assembly instruction.

## 1. Priorities and the rule of threes — R1, R2

| On-screen label or shape | Claim / basis | Qualification |
|---|---|---|
| “~3 minutes” / “Without breathable air” | The mnemonic puts lack of breathable air among immediate life threats. | **Rough heuristic.** Not a guaranteed safe breath-hold or deadline for resuscitation. Severe injury/airway obstruction needs immediate action. |
| “~3 hours” / “Without shelter in extremes” | Exposure can become life-threatening quickly. | **Rough heuristic, conditional on extremes.** A comfortable environment is not the same as cold immersion, severe wind or extreme heat. |
| “~3 days” / “Without water” | Lack of drinking water is generally urgent before lack of food. | **Rough heuristic.** Illness, exertion and hot conditions can make dehydration dangerous much earlier. |
| “~3 weeks” / “Without food” | The mnemonic contrasts food with shorter-term threats. | **Rough heuristic.** Health, energy stores, temperature and water access change outcomes. No survival guarantee. |
| Four equal cards | Separates four mnemonic ideas. | Card area does not encode times, probabilities or relative effort. No clock counts down. |
| “Immediate threats first • call or signal for rescue”; danger-can-arrive-sooner and conditions/injury/health notes | Priorities depend on the actual hazard; get help early. | No fixed shelter-water-fire-food order is prescribed. This is not a full triage algorithm. |

## 2. Shelter by climate — R2, R9, R10

| Piece / labels | Claim and visual basis | Simplifications / exclusions |
|---|---|---|
| Desert: shade, airflow, reduce heat exposure, rest in shade, allow air to circulate | Blocking direct sunlight reduces solar heat load; airflow can assist heat exchange. | The air arrow is not a measured cooling effect. Shade is not air conditioning and does not guarantee a safe ambient temperature. No universal shelter design. |
| Desert: avoid flash-flood channels, check falling hazards, protect against cold nights | Site and overnight conditions matter independently of daytime heat. | Not every desert is hot; this is a daytime shade example. No solar orientation, tarp material or anchoring specification. |
| Snow: concept cutaway, shell/chamber, insulated pad | Snow shelters can provide insulation; insulating bedding limits contact heat loss. | Diagram is an upper dome section with a sleeping pad, not dimensions, snow-depth or roof-load guidance. It cannot certify roof safety. |
| Snow: keep vent open, entrance clear, breathable air; snow can block ventilation | Occupied snow shelters need ventilation and an accessible entrance; drifting snow changes these openings. | Vent/entrance sizes and airflow rates are **not** specified. A drawn vent is not proof of adequate oxygen, safe CO levels or structural safety. |
| Snow: no flame or stove inside; collapse/suffocation hazards; trained assessment; avoid avalanche terrain | Carbon monoxide, oxygen depletion, burns, collapse and avalanche exposure are serious hazards. | The warning remains even when a vent is shown. No instruction to dig into an arbitrary drift or avalanche slope. |
| Humid tropics: hammock, rain fly, insect net, raised bed | A suitable fly reduces direct rain exposure; a net can reduce insect contact; a hammock lifts the bed from wet ground. | All attachment and mesh geometry is schematic. No knot, rating, mosquito-proof mesh specification or wildlife-exclusion claim. |
| Jungle: check supports/branches, avoid flood paths, insulation underneath when cool | Tree and overhead safety, flooding and convective heat loss still matter. | Raising a bed does not eliminate cold or wildlife risk; tropical elevations/nights can be cool. Rain animation is symbolic. |
| Temperate: sloping tarp, back toward wind, runoff away, ground insulation | A lean-to can block some wind/rain; bedding needs ground insulation. | Open side remains exposed; a lean-to is not a storm-rated building or universal cold-weather shelter. No fire is shown near it. |
| Temperate: avoid dead overhead limbs, ground above likely floodwater | Campsite hazards can outweigh shelter form. | No site is declared safe merely because it appears in the drawing. |

## 3. Finding and treating water — R3, R4

| Piece / labels | Claim and basis | Simplifications / exclusions |
|---|---|---|
| Find water: carry water; map + local information; mapped sources; hygienic rain collection | Preparation and local information can help locate or carry water; collection hygiene matters. | The map is an invented schematic with no real location. A mapped source may be absent, seasonal, polluted or unsafe to reach. Rainwater is not declared automatically safe. |
| Clear/flowing water can carry pathogens; collect → treat → cover | Visual clarity or movement does not establish microbiological safety; treated water can be contaminated again. | Animated river is not a purity indicator or a guaranteed water source. |
| Avoid sewage, agricultural runoff and chemical pollution; do not drink seawater | Dissolved chemicals/salts are not solved by the shown routine pathogen treatments. | Do not infer that boiling/filtering makes suspected chemical pollution safe. No desalination process is shown. |
| Boiling: rolling boil 1 minute; above 6,500 ft, 3 minutes; “~2,000 m elevation” | Common CDC emergency-water guidance. `6,500 ft × 0.3048 = 1,981.2 m`, rounded to approximately 2,000 m. | Times start once the full rolling boil begins. No temperature gauge or altitude estimator. Local guidance may differ; current wording is unverified offline. |
| Cloudy water: settle or strain through clean cloth first | Clarification removes suspended material and precedes treatment. | **Straining is not disinfection.** No pathogen removal is promised by cloth. |
| Cool before drinking; clean container; cover; avoid recontamination | Cooling avoids scalding; protected storage reduces recontamination. | The optional lid indicates subsequent storage, not a requirement to seal a vessel while heating. Boil/cool are separately selected states, not an elapsed-time sequence. |
| Bubbles, flame, blue water | Symbolic boiling/heat illustration. | Flame is not a stove construction plan. Bubble motion is not a clock, boiling-temperature measurement or proof of sterilization. |
| Filtering: rated filter; many microfilters remove protozoa/bacteria; most do not remove viruses | Typical membrane/pore-size limitations. Purifiers and products with verified virus removal are a distinct case. | No pore size, specific filter, certification, flow rate or clean output guarantee is asserted. Drawing is not a DIY filter. Inlet and outlet pass through the filter position, not around it. |
| Add disinfection when virus protection is needed; follow product instructions | Combining appropriate filtration and disinfection can address remaining biological hazards. | Exact adequacy depends on actual product capabilities and source risks. The label is not a claim that any chemical/filter combination handles all pathogens or chemicals. |
| Chemical: read label; known volume; dose icon only; match dose to volume; full label time | Product concentration, water volume and specified contact time control treatment. | One circular tablet is **an icon, not “one tablet per bottle.”** No dose, volume, universal wait or completion state is specified. |
| Cold/cloudy water may need longer time; clarify first; check parasite coverage | Turbidity, temperature and disinfectant choice affect effectiveness. | Follow validated product instructions, not a guessed extension. Some treatments are unsuitable for particular users or hazards; those decisions are outside the asset. |
| Cryptosporidium resists some chemical treatments | Especially important for routine chlorine/iodine methods; approved chlorine-dioxide approaches require their full validated conditions/contact time. | “Some” is deliberate; the image does not imply that every disinfectant works or that none can work. |

## 4. Fire triangle and lay — R5

| Labels / shapes | Claim and basis | Qualification |
|---|---|---|
| Heat, fuel, oxygen joined by a triangle; flame disappears when one is removed | Introductory model for ordinary combustion. | **Simplified:** a fire tetrahedron also describes chemical chain reactions. Not all industrial fires can be handled by generic methods. |
| Cooling removes heat; separating fuel; smothering limits oxygen | Explains the three conceptual ways to interrupt the triangle. | Not instructions to approach or fight a dangerous fire; training and evacuation decisions are outside scope. |
| Tinder, kindling, larger fuel; prepare before ignition; add larger fuel gradually; leave air gaps | Small dry tinder and progressively larger material help establish a small campfire with airflow. | Teepee lay is one illustration, not the only lay. Geometry is not a size/clearance prescription, and no ignition technique is taught. |
| Fires only where allowed and safe; water nearby; never unattended | Rules, weather, surroundings and extinguishing capability matter. | No current permission or ban status is asserted. No promise that water is the correct extinguisher for every kind of fire. |
| Drown, stir and check until cold; never burn indoors | Common ordinary campfire extinguishment advice; indoor burning has serious poisoning/fire risks. | Ordinary campfire context, not electrical/chemical/firefighting instruction. No test suggests touching active embers. |

## 5. Signalling — R6

| Labels / shapes | Claim and basis | Qualification |
|---|---|---|
| Three • pause • repeat; whistle blasts or light flashes | A common wilderness distress convention. | **Not universal.** Three icons do not imply three of any random object will be recognized. Regional protocols can use six or other patterns. Displayed timing is illustrative. |
| Phone, radio or distress beacon if available | Dedicated communication devices can directly request rescue. | Availability, reception, subscription/device operation and response are not guaranteed. |
| Signal mirror, sunlight, rescuers; use sighting aid/practise | A mirror redirects sunlight toward a target using an appropriate sighting method. | Rays have equal incidence/reflection angles about the drawn mirror normal. Sun and target icon are enlarged and close for readability, not real scale/range. No laser, glare safety certification or technical aiming lesson. |
| V = require assistance; X = require medical aid | International survivor ground-to-air visual-code meanings. | V and X are not swapped. They are symbols, not inferred from gestures or alphabet mnemonics. |
| Large, contrasting, visible from air; recognition not assured | Symbol visibility and recognition matter. | No numeric symbol size or contrast/visibility threshold is claimed. Materials and site selection are unspecified. Never start a wildfire to signal. |

## 6. Sun and stars — R7

| Label / depiction | Claim | Qualification |
|---|---|---|
| Big Dipper, Merak → Dubhe → Polaris; extend roughly five gaps beyond Dubhe | The two outer bowl stars are useful pointers toward Polaris. | Approximate visual aid. The line need not hit the exact star centre and is not a precision azimuth measurement. Other stars are not labelled to keep the drawing readable. |
| Polaris close to north celestial pole; face it for roughly north | Polaris lies near the north celestial pole; its horizontal direction is a rough north cue for many northern observers. | Not true at all latitudes/conditions: near the equator it is very low; at the North Pole compass direction is degenerate; it is generally unavailable south of the equator. It is not exactly at the pole. |
| Not the brightest star; clouds/terrain/latitude can hide stars | Counters the common Polaris-brightness misconception and names observational limits. | Star dot sizes/pulses mark the teaching target, not actual brightness or scintillation. Connecting lines are imaginary. |
| Sun path: equinox, 40° N, facing south; East at left, West at right; South at solar noon | Correct broad cardinal relationships for the explicitly named northern midlatitude example. | Arc height/shape and screen speed are schematic, not a calculated sky projection, altitude axis or sunrise prediction. The model is daylight only. |
| Generally rises eastward/sets westward; due east/west near equinoxes; seasons/latitude change path | General solar-direction awareness in the example's context. | Polar day/night, tropics where noon Sun can be north, refraction, terrain and seasonal variation preclude a universal arc. No “Sun always south” claim. |
| Solar noon is not necessarily 12:00; confirm with map/compass | Civil time depends on zone, longitude, daylight saving and the equation of time. | No watch-navigation recipe, declination correction or route recommendation is provided. |

Approximate star inputs in `navigation.js`, degrees, rounded to 0.01°:

| Star | Right ascension | Declination |
|---|---:|---:|
| Dubhe | 165.93 | 61.75 |
| Merak | 165.46 | 56.38 |
| Phecda | 178.46 | 53.69 |
| Megrez | 183.86 | 57.03 |
| Alioth | 193.51 | 55.96 |
| Mizar | 200.98 | 54.93 |
| Alkaid | 206.89 | 49.31 |
| Polaris | 37.95 | 89.26 |

The diagram uses a pole-centred equidistant radial layout: `r=(90−declination)*6.2`, `angle=(RA−170°)`, screen `x=350+r*sin(angle)`, `y=200+r*cos(angle)`. The arbitrary rotation changes no star identity. It does **not** compute local horizon orientation or sidereal time. The bowl connects Dubhe–Merak–Phecda–Megrez–Dubhe; the handle connects Megrez–Alioth–Mizar–Alkaid. No precise five-gap ratio is encoded as a measurement.

## 7. Heat illness and hypothermia — R8, R9

| Labels / shapes | Claim | Qualification |
|---|---|---|
| Heat: heavy sweating, weakness, dizziness | Common possible heat-exhaustion signs. | Symptoms overlap other illness. Not sufficient for self-diagnosis; not every sign must occur. |
| Confusion or collapse: suspect heatstroke; skin can be sweaty | Altered mental state/collapse in heat is an emergency; sweating does not rule it out. | No “must have dry skin” rule or required thermometer threshold. |
| Heatstroke: call emergency help now; shade/cool air; cool rapidly; wet skin/fan; cold-water immersion if safe and supervised | Activate emergency response and start cooling while help is arranged. | Immersion needs airway/safety supervision; do not leave a confused person unattended in water. The asset is not an immersion protocol. Do not delay the call while trying to complete cooling. |
| If confused: no drinks; milder illness: sip only if alert and able to swallow | Avoid giving oral fluids to someone unable to protect the airway; cautious hydration can help milder heat illness. | Not for vomiting, deteriorating consciousness or other inability to swallow safely. No fluid dose is prescribed. Seek help if not recovering; the asset already ends with medical-help instruction. |
| Cold: shivering, exhaustion, clumsy/slurred speech, confusion/drowsiness; shivering may stop | Possible hypothermia signs; loss of shivering is not evidence of recovery. | Symptoms and severity vary. Thermometer icon has no scale, measured temperature or diagnostic threshold. |
| Shelter; gentle handling; replace wet clothing; insulate body/head/ground; warm core gradually | Reduce heat loss and support warming while arranging care. | Avoid unnecessary exposure during changing. Protect the person from wind and ground, and use trained assistance. No invasive rewarming or exact heat-source temperature. |
| No rubbing/direct heat; no alcohol; monitor breathing; emergency services for confusion/collapse | Prevent injury and prioritize urgent response for severe signs. | Full resuscitation, checking pulse, CPR/AED use and transport procedures are intentionally outside this first-steps asset. Follow emergency-dispatch/trained first-aid directions. |
| Both frames: “First steps only”; “get medical help” | The aid is limited and escalation is necessary. | These are not optional footnotes: each fully labelled state ends with this instruction. |

## 8. Clothing — R10

| Labels / shapes | Claim | Qualification |
|---|---|---|
| Base: manage moisture; middle: trap insulating air; shell: resist wind/rain | Functional layering concept. | Cutaway nested shirt outlines are not three transparent real garments. Colour keys connect roles to layers, not temperature. Some garments combine functions. |
| Wool or suitable synthetics useful in cold weather; vent/remove before heavy sweating | Moisture management and adjustable insulation help control heat loss and sweat accumulation. | Suitability depends on material, garment construction and conditions; not every synthetic or wool garment is adequate. |
| Cotton absorbs water; can stay wet a long time in cold weather | Cotton's moisture retention and drying behaviour can increase cold-exposure risk. | No measured drying rate, comparison ratio or claim that all cotton is dangerous in every setting. |
| Wet clothing insulates less/promotes cooling; change into dry layers; keep insulation dry | Wetness can reduce trapped-air insulation and enhance heat transfer; evaporation also cools. | Arrows combine mechanisms qualitatively; no heat-flow magnitude, exact skin temperature or guarantee of safety. Wind, activity and wetness all matter. |

## 9. World climate context — R11

The simpler deliverable is explicitly a **latitude-zone schematic**, because the folder contains real map outlines but no verified global climate raster or polygons. Painting invented desert, rainforest or Köppen boundaries would be misleading. Deserts and rainforests are shown only as named example points.

| Label / shape | Claim and basis | Qualification |
|---|---|---|
| Tropical, temperate and polar bands; ±23.44° / ±66.56° | Conventional thermal zones based on approximate axial tilt 23.44° and its complement 66.56°. Bands span both hemispheres; the equator is 0°. | Geographic thermal context, **not measured climate classes**. Boundaries are rounded; real climate transitions do not follow these parallels exactly. Bands include ocean to show latitude, not vegetation coverage. |
| Natural Earth land; equirectangular projection | Original 110m generalized land rings are projected with the maps pack's `mapWorld.regions` and `mapProject.fit` / `forward`. | Same source generalization and encoding limits as `FACTS-MAPS.md`. Land is one neutral group; political borders/claims and country labels are not displayed. Equirectangular distorts area/shape toward poles. |
| 1 • Sahara, hot desert, [13° E, 25° N] | Selected point in the central Sahara, representative of a hot desert environment. | Approximate illustrative point, not an assessed campsite, boundary or current conditions. |
| 2 • Amazon, humid tropical, [62° W, 3° S] | Selected Amazon-basin example. | Does not claim that the entire tropical band is rainforest or that every place in the basin has identical weather. |
| 3 • Central Europe, temperate, [10° E, 50° N] | Broad temperate example. | No Köppen subtype, seasonal forecast or exclusion of cold/wet extremes. |
| 4 • Greenland, polar, [40° W, 75° N] | Interior Greenland polar/ice environment example. | Greenland includes different coastal conditions; one marker does not classify the entire landmass. |
| Rainfall, elevation and currents change climate; not today's weather/survival risk | Latitude is only one factor; climate is long-term statistics, while weather is time-specific. | Snow shelter and hot-desert shelter are environment examples, not instructions selected automatically by map colour. |

## Exact teaching-label inventory

The companion [LABELS-SURVIVAL.json](LABELS-SURVIVAL.json) lists every distinct teaching label painted in the 23 fully built showcase states, grouped by API and linked to basis IDs/sections above. All public mode states have showcase coverage. Removing a fire-triangle element or lighting the optional lay changes geometry, not text. Caption IDs are available in the focused-check receipt's captured part inventory. Parts-debug identifiers are implementation labels, not additional scientific claims.

Review frame-list titles and scene diagnostic headings are asset identifiers or paraphrases of these same claims. API option names and part IDs are editing metadata, not additional survival instructions. A label's inclusion in this inventory proves coverage in the code; it does not prove its medical correctness or visual legibility.
