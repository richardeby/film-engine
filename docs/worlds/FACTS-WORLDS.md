# Facts and invented lore: world building

This ledger separates authored fiction, mathematical guarantees and real teaching concepts. All names, institutional details, dates, coastlines, systems and glyphs in this pack are invented. **Nera is a fictional setting**, not a model of a real people or location. `FICTIONAL WORLD · Nera` is present on every labeled asset. With `labels:false`, the enclosing scene must carry that context.

No outside source was fetched or verified during this task: the brief prohibits network access. The general concepts below are standard introductory geography/language/system-design concepts, not quotations. Bibliographic pointers for later review are Strahler, *Introducing Physical Geography* (solar heating, atmospheric moisture, mountains and biomes), and Daniels and Bright, eds., *The World's Writing Systems* (1996). Only the relevant geography and writing-system concepts are invoked; the pack makes no historical or empirical numerical claims from those books. Mathematical and fictional claims are established by the included source rather than attributed to an external authority.

## Shared visual grammar

| Label, shape or motion | Basis and limit |
| --- | --- |
| `World`, `Nera`, fictional notice, asset titles | Authored naming and topic labels. No assertion that the world exists. Titles describe what the diagram does, not a scientific completeness claim. |
| Navy ground, teal/blue structures, amber reading cues, coral highlight | The unchanged `FLAT.C` kit palette. Colors are conventions, not natural terrain, ethnic identities, political morality or numerical magnitudes. |
| Rounded cards, circles, triangles and arrows | Diagrammatic symbols. Card area, icon size and line width have no quantitative data meaning unless specifically stated below. Arrow direction is semantic; physical scale is not encoded. |
| `p`, alpha, independent parts, highlights, exploded/pulled-out states | Presentation controls. A mountain lifted from a map or a value card pulled out is an editing/teaching move, not a physical or causal claim. Builds do not encode historical development. |
| `t` and moving dots | Symbolic reading cues. Rivers point downstream in the generated model; trade and political links follow their labeled direction. No dot frequency, speed, density or trail measures population, flow, quantity, probability or elapsed fictional time. |
| North up, east right | Authored orientation. No real-world projection, distances, globe parameters or map scale. |

## 1. Invented continent

| On screen | Basis and simplification |
| --- | --- |
| `Build an invented continent`, `Seed 731`, `Seed 2049` | Reproducible seeded construction. Seeds are algorithm inputs, not geographic IDs, dates or measured quantities. Integer coercion is unsigned 32-bit; zero is valid. |
| Coastline and enclosed land | 128 radial samples of periodic seeded value noise on an ellipse. Three noise layers have 12, 28 and 64 control values; amplitudes .13, .065 and .025 keep the radius positive. The filled polygon is simple and star-shaped. **Simplified:** one coast, no archipelago, holes, overhanging bays, tectonics or erosion. Every seed is invented, using no real map dataset. |
| `Coastline`, `North ↑`, `Not to scale` | Coast is the exact boundary of the generated polygon; orientation/scale notice is literal. The nominal ellipse is a design-space scaffold, not a continental size claim. |
| `Highlands`, six mountain triangles | Six schematic markers in a north–south central highland corridor; position jitter is seeded. These exact markers are reused in climate. They are inland on the synthetic elevation surface, not measured peaks or elevations. Their triangle heights are symbolic, and they do not themselves define the drainage surface. |
| `Rivers → sea`, three branching-free blue paths | The model is a radial drainage dome: `height = max(0,1-u)`, with `u` the fraction of distance from center to exact shoreline along that ray. River `u` increases from .18 to 1 in 40 segments; sampled heights strictly decrease and mouths meet the polygon boundary. Meanders vary angle without changing the assigned radial height order. **Simplified:** this is authored downhill drainage, not hydraulic integration, a watershed network, a real elevation model, or proof of realistic river morphology. Heights have no physical unit. |
| `Seeded coastline · schematic highlands and drainage` | Explicit scope label. Rain, lakes, flow accumulation, tributaries, deltas and tectonic history are not simulated. Mountain glyphs and the dome are teaching abstractions. |

## 2. Climate and biomes

| On screen | Basis and simplification |
| --- | --- |
| `Latitude, wind and rain shadow`; `48°N`, `36°N`, `24°N` | Approximate fictional northern latitude reference lines, with `latitude=36+(400-y)/15` degrees in local coordinates. Higher latitude generally receives less annual solar energy per unit area than low latitude on an Earth-like tilted sphere. **Simplified:** a planar diagram with authored latitude spacing; no orbital, seasonal or elevation temperature calculation. |
| `Moist wind →` / `Moist wind ←`, rain marks and mountain ridge | An imposed moist cross-ridge wind. Rising air can cool, condense and precipitate on the windward side; descending leeward air tends to be drier. **Simplified:** this is a rain-shadow teaching rule, not a claim that either selected wind is the globally correct prevailing wind across all shown latitudes, or that all mountains always cause this exact rainfall pattern. No wind speed is measured. |
| `Cool forest` | An authored cool/northern class above `y=294`, approximately 43.1°N. **Simplified:** the cutoff is a toy threshold, not a universal forest boundary. Its moisture is not recomputed under reversed wind. |
| `Wet forest` | The windward side below that line. This combines a latitude proxy with an assumed moist inflow. **Simplified:** it groups multiple possible wet forests and ignores rainfall amount, seasonality, soil, land use and species. |
| `Dry steppe` | The leeward side between `y=294` and `y=440` (approximately 43.1°N to 33.3°N). A dry grassland concept, not an ecological survey or a claim of exact steppe thresholds. |
| `Dry scrub` | Warmer leeward class below `y=440`. **Simplified:** one dry shrubland concept, not a desert boundary or comprehensive biome taxonomy. |
| `Drier leeward / of the ridge`; reversed-wind frame | West is wetter under eastward wind; east is wetter under westward wind. The dry classes swap sides. Relative dryness is the intended concept; the model has no measured precipitation. The central symbolic ridge is idealized as dividing these lower bands; individual peak outlines do not simulate a three-dimensional air barrier. |
| `Idealized bands; seasons and ocean currents omitted` | Literal omission notice. Ocean circulation, pressure belts, monsoons, axial tilt, altitude lapse rates, soil, ecological succession and surface water are not computed. This is a useful schematic for asking design questions, not a physically predictive climate model. |
| Biome areas and boundaries | Each coastline fan triangle is clipped to authored class rectangles. Area checks verify that the fragments tile the continent without missing or multiply counted area. Filled subpaths are combined per class to avoid separate-fill seams. These are mathematical area checks, not browser antialiasing verification. |

## 3. Culture cards

`Cultures: values, rituals, taboos` names a selected design lens, not a complete definition of culture. Here a **value** is an avowed priority, a **ritual** is a repeated formalized practice, and a **taboo** is a strong prohibition in the fictional group's stated norms. These categories may overlap.

| Group and exact labels | Authored relationship |
| --- | --- |
| `Wellkeepers`; `Value: Share water`; `Ritual: Open cisterns`; `Taboo: Never poison / wells` | A fictional water-sharing institution expresses its stated priority through communal cistern opening and prohibits poisoning shared water. The arrow connects associated norms; it does not prove one inevitably causes the other. |
| `Pass guild`; `Value: Trust craft`; `Ritual: Test each tool`; `Taboo: Never hide / a cracked tool` | A fictional craft institution expresses reliability through tool testing and disclosure of faults. No actual guild's beliefs or customs are being represented. |
| `Linked fictional norms; individuals may disagree` | Explicit limit. A card is not a census, a uniform ethnic identity, a claim of universal adherence, or a moral ranking of cultures. |

Custom group text is the caller's invented content; validation checks layout/IDs, not anthropological truth.

## 4. Economy schematic

`West farms`, `Grain surplus`, `East forges`, `Ore → tools`, `Gate Pass`, `Pass open` and `Pass blocked` are authored setting facts/states. West supplies grain; east uses ore and other unspecified inputs to make tools. `Ore → tools` is a production shorthand: extraction, fuel, processing, labor and waste are omitted.

`Grain east` and `Tools west` label the **direction** of the two pass routes. The mountain barrier has a gap at the drawn pass. The pass is a chokepoint for the depicted road, not the only imaginable route in the world. `Coastal detour` explicitly preserves an alternative. With `blocked:true`, no moving cue crosses the pass; a cue follows the undirected detour. The drawing does not specify ocean shipping versus a coastal road, travel time or cargo proportions.

`Resources, routes and chokepoints` and `Transport schematic · dots do not measure trade volume` state the scope. General geographic connectivity can constrain transport; the particular resources, exchanges, gate and detour are fictional. **Simplified:** no calibrated distance, actual coastline overlay, supply/demand equilibrium, currency, prices, migration or behavioral prediction. The open state is compatible with years before 73 or after the year-120 accord; the blocked state illustrates the authored closure interval. The piece does not automatically synchronize to the history cursor.

## 5. Political power map

| Label/link | Authored meaning |
| --- | --- |
| `Council` / `Makes law` | The council has formal lawmaking authority in the example. |
| `Pass guild` / `Holds credit` | The guild controls a source of credit. This is economic influence, not an assertion of constitutional supremacy. |
| `Pass watch` / `Guards gate` | The watch controls access at the gate. |
| `appoints`, directed council → watch | The council appoints the watch's leadership in this authored institutional arrangement. |
| `funds`, directed guild → watch | The guild supplies funding; the diagram does not assert exclusive funding or an amount. |
| `Toll bargain` / `Toll dispute`, dashed undirected link | Negotiation or dispute between council and guild, selectable states, not automatic outcomes. It is not a military alliance or a measured conflict intensity. |
| `Who holds which kind of power?`; `Fictional relationships · card size is not a power score` | Explicit teaching question and scale disclaimer. **Simplified:** three institutions; omitted actors may exist. No power index, voting, legitimacy, territory or faction simulation. |

## 6. Fictional history

| Exact event labels | Authored lore, not real history |
| --- | --- |
| `0`, `Wells founded`, `Shared water` | The setting's relative calendar begins with founding shared wells. |
| `28`, `Pass charter`, `Toll bargain` | A charter and toll bargain are placed 28 years later. |
| `73`, `Pass closes`, `Coastal trade` | Closure shifts the depicted trade to the coastal alternative. |
| `120`, `New accord`, `Pass reopens` | An accord reopens the pass. |

`Years since founding (year 0 exists)` is an explicit fictional elapsed-year convention, independent of BCE/CE. Event positions are `140 + 1000*(year-start)/(end-start)`; separations encode 28, 45 and 47 years, not four equally spaced cards. Alternate label lanes are for readability. `A history that leaves consequences` is the design goal; `Invented dates · horizontal spacing is elapsed time` identifies both invention and the numerical encoding. The moving cursor is only a reading marker. **Simplified:** four selected milestones, not complete history, a dated Earth calendar, or evidence that sequence by itself proves causation.

## 7. Magic and technology constraints

`Rule`, `Cost`, `Limit`, `Allowed attempt`, `Blocked attempt` are system-design categories. Their selection does not assert that every conceivable system fits exactly three boxes.

| Mode and exact copy | Basis and limits |
| --- | --- |
| `Lantern magic: rules, costs, limits`; `Light a held / crystal`; `One salt bead / per minute`; `No light across / sealed stone` | Original fictional rules. Each held crystal consumes one salt bead for a minute of light. Sealed stone blocks that light. The number is authored lore, not a physical constant or measured conversion efficiency. |
| `Held crystal + salt: light for one minute`; `Sealed stone: the light cannot pass` | Worked consequences of those rules. **Simplified:** no complete spell language, resource inventory, range or energy accounting. Magic is not represented as a real phenomenon. |
| `Signal towers: rules, costs, limits`; `Relay visible / shutter codes`; `One operator / per tower`; `No link through / opaque fog` | An invented staffed optical-relay protocol. A visible light-based link requires adequate visibility. Staffing level is an authored assumption, not a historical semaphore specification or an engineering requirement for every optical system. |
| `Clear view + staffed towers: message relayed`; `Opaque fog: no optical link` | Explicit allowed/blocked cases in this toy protocol. Clear line of sight, adequate illumination and compatible codes are assumed; no actual codebook, reliability, range or timing is provided. |
| `Invented rules · not real technical specifications` | Literal disclaimer. The two modes are independent authored examples, not evidence of a real technological or magical transition. |

## 8. Language and script concept

`Language and script: a concept sketch`, `Sound unit`, `Example: /m/`, `Meaning`, `Gloss: water`, `maps to` and `Invented mark` describe two toy mappings. `/m/` uses ordinary phoneme-slash notation for the m sound as an explanatory example. `water` is an **English gloss**, not a claimed word from an invented language. The angular open mark and the diamond-like closed mark are original geometry, not copied from any existing script.

`A script represents aspects of language.` is the teaching distinction: writing systems represent linguistic content, and different systems use different mappings. `Toy mappings; not a complete writing system.` prevents the two examples from being mistaken for an exhaustive classification. `Toy mappings only · invented marks, not a real script` records the actual scope. **Simplified:** no claim that a sound corresponds universally to a single symbol, that meanings are language-independent, or that languages require writing. No alphabet, grammar, pronunciation inventory or complete logographic system is inferred. The arrow is correspondence, not historical evolution.

## 9. Consistency web

`Geography`, `Climate`, `Culture`, `Economy`, `Politics`, `History`, `System`, `Language` are design domains. Their equal nodes are categories, not measured variables. Amber connections select the domains worth checking for the chosen example; other connections are muted. The web does not claim all relationships are causal or that the chosen list is exhaustive.

| Focus / exact central copy | Why the proposed check follows |
| --- | --- |
| Trade: `Pass shut in 73. / Trade by coast.` versus `Pass shut in 73. / Trade uses the pass.`; `Repair: route trade by coast.` | Given that the pass is completely closed for this trade in year 73 and the shown coast remains usable, routing that trade through the same pass contradicts the stated condition. The coast is one possible repair. |
| Water: `Dry leeward farms. / Cisterns store rain / from the wet season.` versus `No water supply. / Yet cisterns refill / every day.`; `Repair: add a water source.` | Storage needs an input under the example's ordinary water accounting. A dry area can have seasonal rain; “dry” does not mean permanently rainless. Seasonal rainfall here is **additional authored lore**, not a prediction from the deliberately season-free climate piece. The contradictory case explicitly excludes all water supply, including hidden magical creation. |
| Messages: `A shared code. / Clear views connect / the tower relays.` versus `Fog blocks vision. / Relay still works.`; `Repair: wait for clear views.` | This checks the exact optical visibility limit specified in the technology example. A different communication mechanism would require changing the premise, not silently ignoring it. |
| `Dependency check`, `Contradiction`, `Ask what else this changes.`, `Keep the world consistent`, `Authored checks connect domains; no automatic proof` | Authored question, diagnosis and prompt. These are not outputs of a general theorem prover or a validator of user-supplied lore. The selected labels are chosen by `focus` and `conflict`, with no hidden inference. |

## Evidence and verification limits

The procedural guarantees are checked in `scripts/worlds_check.cjs`: finite geometry, reproducible seeds, strictly falling sampled river heights with coast endpoints, and exact biome polygon area coverage. Node command checks also verify states, movable parts, namespaces and review scenes. Exact text strings captured during those probes are appended below as a review aid.

These checks do **not** certify browser font layout, antialiasing, aesthetics, visual legibility at video compression sizes or watched playback. The geographic teaching model is deliberately simpler than a real physical world. All numeric thresholds and lore dates must retain their fictional/schematic context when reused. Any new custom copy or new relationship requires its own factual review.

## Exact captured label inventory

The 139 distinct strings below were captured from the nine defaults, all showcase frames, the additional system modes, and all consistency cases. Each is covered by the topic ledger above. Line breaks in cards yield separate strings. Debug IDs are diagnostics rather than factual labels. Custom input labels are not asserted by this ledger.

- `0`
- `120`
- `24°N`
- `28`
- `36°N`
- `48°N`
- `73`
- `A history that leaves consequences`
- `A script represents aspects of language.`
- `A shared code.`
- `Allowed attempt`
- `Ask what else this changes.`
- `Authored checks connect domains; no automatic proof`
- `Blocked attempt`
- `Build an invented continent`
- `Cisterns store rain`
- `Clear view + staffed towers: message relayed`
- `Clear views connect`
- `Climate`
- `Coastal detour`
- `Coastal trade`
- `Coastline`
- `Contradiction`
- `Cool forest`
- `Cost`
- `Council`
- `Culture`
- `Cultures: values, rituals, taboos`
- `Dependency check`
- `Drier leeward`
- `Dry leeward farms.`
- `Dry scrub`
- `Dry steppe`
- `East forges`
- `Economy`
- `Example: /m/`
- `FICTIONAL WORLD · Nera`
- `Fictional relationships · card size is not a power score`
- `Fog blocks vision.`
- `Gate Pass`
- `Geography`
- `Gloss: water`
- `Grain east`
- `Grain surplus`
- `Guards gate`
- `Held crystal + salt: light for one minute`
- `Highlands`
- `History`
- `Holds credit`
- `Idealized bands; seasons and ocean currents omitted`
- `Invented dates · horizontal spacing is elapsed time`
- `Invented mark`
- `Invented rules · not real technical specifications`
- `Keep the world consistent`
- `Language`
- `Language and script: a concept sketch`
- `Lantern magic: rules, costs, limits`
- `Latitude, wind and rain shadow`
- `Light a held`
- `Limit`
- `Linked fictional norms; individuals may disagree`
- `Makes law`
- `Meaning`
- `Moist wind ←`
- `Moist wind →`
- `Never hide`
- `Never poison`
- `New accord`
- `No light across`
- `No link through`
- `No water supply.`
- `North ↑`
- `Not to scale`
- `One operator`
- `One salt bead`
- `Opaque fog: no optical link`
- `Open cisterns`
- `Ore → tools`
- `Pass blocked`
- `Pass charter`
- `Pass closes`
- `Pass guild`
- `Pass open`
- `Pass reopens`
- `Pass shut in 73.`
- `Pass watch`
- `Politics`
- `Relay still works.`
- `Relay visible`
- `Repair: add a water source.`
- `Repair: route trade by coast.`
- `Repair: wait for clear views.`
- `Resources, routes and chokepoints`
- `Ritual`
- `Rivers → sea`
- `Rule`
- `Sealed stone: the light cannot pass`
- `Seed 2049`
- `Seed 731`
- `Seeded coastline · schematic highlands and drainage`
- `Share water`
- `Shared water`
- `Signal towers: rules, costs, limits`
- `Sound unit`
- `System`
- `Taboo`
- `Test each tool`
- `Toll bargain`
- `Toll dispute`
- `Tools west`
- `Toy mappings only · invented marks, not a real script`
- `Toy mappings; not a complete writing system.`
- `Trade by coast.`
- `Trade uses the pass.`
- `Transport schematic · dots do not measure trade volume`
- `Trust craft`
- `Value`
- `Wellkeepers`
- `Wells founded`
- `West farms`
- `Wet forest`
- `Who holds which kind of power?`
- `Years since founding (year 0 exists)`
- `Yet cisterns refill`
- `a cracked tool`
- `appoints`
- `crystal`
- `every day.`
- `from the wet season.`
- `funds`
- `maps to`
- `of the ridge`
- `opaque fog`
- `per minute`
- `per tower`
- `sealed stone`
- `shutter codes`
- `the tower relays.`
- `wells`
