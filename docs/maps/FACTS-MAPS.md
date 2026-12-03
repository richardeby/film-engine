# Maps: facts, provenance and simplifications

This record covers the map assets and the 13-frame review scene, not a narrated film. Source files were supplied locally. **No network lookup was performed or permitted in this workspace task.** External links below identify reference material; they are not download receipts from this run. Data identity is established by local hashes, not by an unverified repository tag. The [round-1 review](fix-round-1.md) reports that all 40 city coordinates were checked and each is within about 0.01°; this is reviewer-supplied verification, not a new lookup here.

## Source data, version and terms

The [brief](brief.md) records an approved download from the official [Natural Earth vector repository](https://github.com/nvkelso/natural-earth-vector), version 5, on 26 November 2026. The four local GeoJSONs identify their coordinate reference system as geographic WGS 84 longitude/latitude. No release manifest, exact version-5 patch number, commit or license file accompanies them. We therefore record **“Natural Earth v5, as supplied in the brief”**, not a newly verified release or current boundary date.

Natural Earth's [terms of use](https://www.naturalearthdata.com/about/terms-of-use/) place its raster and vector map data in the public domain. Attribution is retained for provenance and accuracy review. The supplied files, generated files and their source hashes are preserved; the converter downloads nothing.

| Local source | Features | SHA-256 |
|---|---:|---|
| `data/natural-earth/ne_110m_admin_0_countries.geojson` | 177 | `6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f` |
| `data/natural-earth/ne_110m_coastline.geojson` | 134 | `851f581ff5ffb844deed8ae1a9ce22e3c4bb3d74fa342cadb5d8e39b41ae7c3c` |
| `data/natural-earth/ne_50m_admin_0_countries.geojson` | 242 | `3e458fc036ad0a66411f2c1e6cac49c5d7bfb81cb1123bc513b22511a2b7fdeb` |
| `data/natural-earth/ne_50m_coastline.geojson` | 1,428 | `271f1c4c1908312bac6b29d158ea1356544beafc129f260005300913aa5ea283` |

“110m” and “50m” denote intended map scales of approximately **1:110 million** and **1:50 million**, not metre-resolution ground pixels. Countries and coastlines are independently generalized layers, so exact coincident edges are not guaranteed. The 50m coastline has 1,428 features but 1,429 line strings because one feature is multipart. Feature counts are not counts of universally recognized sovereign states.

## Boundaries and disputed areas

Natural Earth's [admin-0 country documentation](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/) describes a default **de facto** representation: generally following control on the ground rather than all de jure claims. The pack preserves the supplied geometry; it does not resolve or endorse territorial claims, change political labels to reflect news, or reconstruct historical borders. “Modern de facto boundaries” on the review frames describes that dataset convention, not a claim of currency on the task date.

The following disputed/indeterminate features are named directly in the supplied metadata. Flags are retained as `type` and `disputed`; they are not an exhaustive geopolitical classification.

| Source name | IDs / local evidence | Qualification |
|---|---|---|
| W. Sahara (Western Sahara) | `id:ESH`, `featureId:SAH`; `TYPE:Indeterminate`, `BRK_DIFF:1`, both scales | A distinct source feature; not a settlement of competing claims. |
| Falkland Is. (Falkland Islands / Malvinas) | `FLK`; `TYPE:Disputed`, `BRK_DIFF:1`, both | Preserve source outline/name; the dispute is not represented as multiple overlapping claims. |
| Israel | `ISR`; `TYPE:Disputed`, `BRK_DIFF:1`, both | The geometry alone cannot explain all disputed borders or control lines. |
| Palestine | `id:PSE`, `featureId:PSX`; `TYPE:Indeterminate`, both | Separate source feature; no claim that the outline describes all current control or legal positions. |
| Kosovo | `KOS`; `TYPE:Disputed`, both | `KOS` is a Natural Earth fallback code, not an ISO 3166-1 alpha-3 assignment. |
| Br. Indian Ocean Ter. (British Indian Ocean Territory / Chagos Archipelago) | `IOT`; `TYPE:Disputed`, `BRK_DIFF:1`, 50m | Stored source name and status only. Later legal/administrative developments were not checked. |
| Siachen Glacier | `KAS`; `TYPE:Indeterminate`, `BRK_DIFF:1`, 50m | This small disputed-area feature is absent at 110m. `KAS` is not an ISO code. |
| Antarctica | `ATA`; `TYPE:Indeterminate`, both; source note “By treaty” | Not treated as an ordinary sovereign-country ownership claim. The treaty/claim sectors are not drawn. |

The sources also contain **Taiwan**, **N. Cyprus (Northern Cyprus)** and **Somaliland** as separate features. Their presence is a source cartographic choice; a zero `BRK_DIFF` flag is not proof of undisputed status. `CYN` and `SOL` use the ADM0 fallback. Contested segments embedded within larger country polygons are not all separately tagged or named by these four files. The task did not include a disputed-boundary-lines layer. Historical or dispute-focused teaching needs additional dated sources and a deliberate boundary convention.

## Data fields and labels

| On screen / API | Claim | Basis and limits |
|---|---|---|
| Country name at a label point | Identifies a source country/territory feature | `NAME`, `LABEL_X`, `LABEL_Y` are retained. Label points are cartographic placements, not capitals, centroids or measurements. Source abbreviations such as “Falkland Is.” remain. |
| Calm default country colours | Distinguishes adjacent regions | `MAPCOLOR7` chooses one of seven FLAT-derived colours. Colours do not encode population, wealth, recognition, alliances or continent. |
| Frame 3, “Population by country · 2019” | Classes of stored 2019 estimated population | `POP_EST` with `POP_YEAR===2019`. 170 of 177 110m features and 222 of 242 50m features have that stored year; records from other years are not silently mixed in. These are dataset estimates, not current populations or a same-day world census. |
| Choropleth legend | Shows bin boundaries and measurement year | Default population thresholds: 10M, 50M, 100M, 500M people. Bins are `<10M`, `10M–<50M`, `50M–<100M`, `100M–<500M`, `≥500M`; “No data for 2019” includes other-year records and missing/sentinel values. Country area is not proportional to population. |
| Optional GDP choropleth | Classes of stored GDP estimates | `GDP_MD`, in millions of US dollars, with matching `GDP_YEAR`. Source years vary. This is not GDP per capita, an exchange-rate calculator, PPP, a forecast or a synchronized current-year comparison. |
| Highlighted countries | Caller selection | Coral is an annotation, not a data value. If combined with a choropleth it overrides that feature's data colour; avoid doing so when the quantitative colour must remain readable. |
| IDs | Requested ISO/extended/fallback selection | Uses `ISO_A3`, else `ISO_A3_EH`, else `ADM0_A3` where unavailable (`-99`). `idSource` records the choice. See duplicate-AUS and non-ISO fallback details in [ASSETS-MAPS.md](ASSETS-MAPS.md). |

No population or GDP value is interpolated during build. Shapes fade at their final location; numeric classification stays fixed. The default source data is not rewritten by draw calls.

## Projections

All formulas use a sphere and radians internally. `λ` is longitude relative to the central meridian; `φ` is latitude. Canvas y points downward, so the mathematical northing is negated. The sphere/ellipsoid distinction and map distortion matter: no flat projection preserves shape, area, distance and direction everywhere.

| Projection | Formula / reference | Distortion and omitted scope |
|---|---|---|
| Equirectangular (plate carrée) | `x=λ`, `y=φ`; standard parallel 0° | Uniform angular spacing. Neither equal-area nor conformal; east–west shapes/areas become increasingly exaggerated away from the equator. Distances in pixels are not geographic distances. |
| Mercator | `x=λ`, `y=ln(tan(π/4+φ/2))` | Conformal on the sphere (local angles), not equal-area or equidistant. Area increases strongly toward the poles. Clip at `atan(sinh(π)) = 85.0511287798066°`; the polar caps are omitted, not drawn as zero-area land. Great-circle routes generally curve here; rhumb lines are a different construction. |
| Natural Earth I | Šavrič, Jenny, Patterson, Petrovič and Hurni (2011), *A polynomial equation for the Natural Earth projection*, **Cartography and Geographic Information Science 38(4): 363–372**; reference implementation [d3-geo naturalEarth1Raw](https://github.com/d3/d3-geo/blob/main/src/projection/naturalEarth1.js). Formula and citation verified in the supplied [round-1 review](fix-round-1.md). | A pseudocylindrical compromise world map, neither conformal nor equal-area. Curved meridians and straight parallels. Its attractive world outline is not an area-preserving population display. |
| Orthographic | `x=cosφ sinλ`; `y=cosφ₀ sinφ−sinφ₀ cosφ cosλ`; visible when `sinφ₀ sinφ+cosφ₀ cosφ cosλ≥0` | View from infinitely far away: a globe's near hemisphere. Strong foreshortening at the limb, far hemisphere hidden. Not a finite-altitude satellite camera, equal-area map or perspective globe with terrain. |

Natural Earth I is implemented explicitly as:

```text
x = λ (0.8707 − 0.131979 φ² − 0.013791 φ⁴ + 0.003971 φ¹⁰ − 0.001529 φ¹²)
y = φ (1.007226 + 0.015085 φ² − 0.044475 φ⁶ + 0.028874 φ⁸ − 0.005916 φ¹⁰)
```

Controls include equatorial width, the corrected polar x coefficient `0.47923348378620045`, unchanged 45° northing `0.7930513944125287`, independent expanded-polynomial x checks through ±90°, and forward/inverse round trips including both poles and shifted central meridians. The corrected x powers are 0, 2, 4, 10, 12. Results are in [review/maps-check-fix-round-1.json](review/maps-check-fix-round-1.json). Earlier receipts are historical: the advice in `review/maps-check-attempt-2-note.json` and the pre-fix checks also used the wrong x powers. That advice is explicitly superseded; the original note and pre-fix files are preserved in `review/maps-fix-round-1-before/`. See [review/maps-fix-round-1.json](review/maps-fix-round-1.json) for current evidence.

Planar cuts follow the selected central meridian ±180°. Longitudes are unwrapped before clipping; both Fiji and Russia can occupy pieces on either side. Holes remain evenodd rings. Source GeoJSON closing edges at ±180° and the poles are not drawn as political borders. No line is drawn between the two ends of a route at the map cut.

## Globe, routes and sunlight

| On screen | Claim | Basis / marked simplification |
|---|---|---|
| Globe turns, land disappears at its edge | Only the visible hemisphere is shown | Analytic orthographic visibility plus clipped ring paths. Visible boundary runs are joined by horizon arcs selected using source-ring containment; concave polygons and holes are handled separately. The atmosphere is a soft decorative rim, not an atmospheric-thickness measurement. |
| Night shading on 21 June 2026 at 12:00 UTC | Approximate geometric day/night division | NOAA's [general solar-position equations](https://gml.noaa.gov/grad/solcalc/solareqns.PDF): fractional-year Fourier approximation for declination and equation of time. Subsolar longitude is `180° − (UTC_minutes + equation_of_time_minutes)/4`, wrapped. Sun normal dot surface normal `<0` marks night. An explicit UTC date avoids local-time ambiguity. |
| A sharp day/night boundary | Geometric terminator | **Simplified:** spherical Earth, Sun treated as a distant point, no solar-disc size, atmospheric refraction, twilight, terrain, clouds or physically computed illumination. Supported date years 1900–2100. This is not a precise sunrise/sunset calculator. Numerical tests check solstice declination and shaded-side membership. |
| Great-circle New York–London / Tokyo–Los Angeles arcs | Shortest spherical surface route between the chosen city points | Unit-vector spherical interpolation. **Simplified:** sphere, not WGS-84 ellipsoid geodesics; route geometry only, not an actual flight plan, border crossing or historical journey. Exact antipodes are rejected because the shortest arc is not unique. |
| Arrowheads and moving dots | Direction and a reading cue | **Not to scale:** symbolic dot size, arrow width and period. They are not vehicles, route capacity, distance, speed or duration. At partial build a dot is hidden until its angular position is revealed. Far-side dots/arrows stay hidden on globes. |
| Japan moves up from its location | An isolated country part is being emphasized | **Illustrative offset:** screen translation, no change in country geometry. The faded origin and caption distinguish the pull-out from geographic movement. It does not claim altitude or historical territorial change. |
| Globe locator box | The selected lon/lat region's location | A box made of parallels/meridians; not a country's border. The central focus marker is intentionally enlarged for legibility. |

## City coordinates: what was and was not checked

No city gazetteer was included with the four supplied files, and no network access was allowed. The small table is therefore a **manually compiled, approximate city-centre reference table**, rounded to 0.01°. It is not represented as a Natural Earth populated-places download or a verified extract from a particular website. The city-page links below are explicit review pointers, **not claims that those pages were fetched or their current coordinates checked**. The exact external provenance of each manually entered coordinate is **UNVERIFIED**.

Each row was checked offline for valid longitude/latitude, uniqueness, and containment in its expected 50m country feature. For coastal points, a small distance from the generalized country edge is allowed and reported below. That verifies coarse geographical placement only: **a correct country is not proof of a correct city centre**. Separately, the [round-1 review](fix-round-1.md) reports all 40 coordinates checked within about 0.01°; its external checking sources were not supplied. Values remain approximate illustrative markers. Pins do not represent airports, municipal boundaries, exact addresses or a city's population centroid.

The distance check uses a local equirectangular distance approximation with 111.195 km/degree and longitude scaled by cosine(latitude); it is a diagnostic, not a measured geodesic distance. “Inside” includes no independent city-source validation.

| ID / city | Longitude | Latitude | Expected country | Offline 50m check | External reference pointer |
|---|---:|---:|---|---|---|
| `new-york` / New York | -74.01 | 40.71 | USA | 2.166 km from generalized edge | [New York](https://en.wikipedia.org/wiki/New_York_City) |
| `los-angeles` / Los Angeles | -118.24 | 34.05 | USA | Inside expected feature | [Los Angeles](https://en.wikipedia.org/wiki/Los_Angeles) |
| `mexico-city` / Mexico City | -99.13 | 19.43 | MEX | Inside expected feature | [Mexico City](https://en.wikipedia.org/wiki/Mexico_City) |
| `toronto` / Toronto | -79.38 | 43.65 | CAN | Inside expected feature | [Toronto](https://en.wikipedia.org/wiki/Toronto) |
| `vancouver` / Vancouver | -123.12 | 49.28 | CAN | Inside expected feature | [Vancouver](https://en.wikipedia.org/wiki/Vancouver) |
| `bogota` / Bogotá | -74.07 | 4.71 | COL | Inside expected feature | [Bogotá](https://en.wikipedia.org/wiki/Bogotá) |
| `lima` / Lima | -77.04 | -12.05 | PER | Inside expected feature | [Lima](https://en.wikipedia.org/wiki/Lima) |
| `santiago` / Santiago | -70.67 | -33.45 | CHL | Inside expected feature | [Santiago](https://en.wikipedia.org/wiki/Santiago) |
| `buenos-aires` / Buenos Aires | -58.38 | -34.60 | ARG | Inside expected feature | [Buenos Aires](https://en.wikipedia.org/wiki/Buenos_Aires) |
| `rio` / Rio de Janeiro | -43.17 | -22.91 | BRA | 3.073 km from generalized edge | [Rio de Janeiro](https://en.wikipedia.org/wiki/Rio_de_Janeiro) |
| `sao-paulo` / São Paulo | -46.63 | -23.55 | BRA | Inside expected feature | [São Paulo](https://en.wikipedia.org/wiki/São_Paulo) |
| `london` / London | -0.13 | 51.51 | GBR | Inside expected feature | [London](https://en.wikipedia.org/wiki/London) |
| `paris` / Paris | 2.35 | 48.86 | FRA | Inside expected feature | [Paris](https://en.wikipedia.org/wiki/Paris) |
| `madrid` / Madrid | -3.70 | 40.42 | ESP | Inside expected feature | [Madrid](https://en.wikipedia.org/wiki/Madrid) |
| `rome` / Rome | 12.50 | 41.90 | ITA | Inside expected feature | [Rome](https://en.wikipedia.org/wiki/Rome) |
| `berlin` / Berlin | 13.40 | 52.52 | DEU | Inside expected feature | [Berlin](https://en.wikipedia.org/wiki/Berlin) |
| `moscow` / Moscow | 37.62 | 55.75 | RUS | Inside expected feature | [Moscow](https://en.wikipedia.org/wiki/Moscow) |
| `istanbul` / Istanbul | 28.98 | 41.01 | TUR | 1.635 km from generalized edge | [Istanbul](https://en.wikipedia.org/wiki/Istanbul) |
| `cairo` / Cairo | 31.24 | 30.04 | EGY | Inside expected feature | [Cairo](https://en.wikipedia.org/wiki/Cairo) |
| `lagos` / Lagos | 3.38 | 6.52 | NGA | Inside expected feature | [Lagos](https://en.wikipedia.org/wiki/Lagos) |
| `kinshasa` / Kinshasa | 15.31 | -4.32 | COD | Inside expected feature | [Kinshasa](https://en.wikipedia.org/wiki/Kinshasa) |
| `nairobi` / Nairobi | 36.82 | -1.29 | KEN | Inside expected feature | [Nairobi](https://en.wikipedia.org/wiki/Nairobi) |
| `johannesburg` / Johannesburg | 28.05 | -26.20 | ZAF | Inside expected feature | [Johannesburg](https://en.wikipedia.org/wiki/Johannesburg) |
| `dubai` / Dubai | 55.27 | 25.20 | ARE | Inside expected feature | [Dubai](https://en.wikipedia.org/wiki/Dubai) |
| `riyadh` / Riyadh | 46.68 | 24.71 | SAU | Inside expected feature | [Riyadh](https://en.wikipedia.org/wiki/Riyadh) |
| `mumbai` / Mumbai | 72.88 | 19.08 | IND | Inside expected feature | [Mumbai](https://en.wikipedia.org/wiki/Mumbai) |
| `delhi` / New Delhi | 77.21 | 28.61 | IND | Inside expected feature | [New Delhi](https://en.wikipedia.org/wiki/New_Delhi) |
| `dhaka` / Dhaka | 90.41 | 23.81 | BGD | Inside expected feature | [Dhaka](https://en.wikipedia.org/wiki/Dhaka) |
| `karachi` / Karachi | 67.01 | 24.86 | PAK | Inside expected feature | [Karachi](https://en.wikipedia.org/wiki/Karachi) |
| `bangkok` / Bangkok | 100.50 | 13.76 | THA | Inside expected feature | [Bangkok](https://en.wikipedia.org/wiki/Bangkok) |
| `singapore` / Singapore | 103.82 | 1.35 | SGP | Inside expected feature | [Singapore](https://en.wikipedia.org/wiki/Singapore) |
| `jakarta` / Jakarta | 106.85 | -6.21 | IDN | Inside expected feature | [Jakarta](https://en.wikipedia.org/wiki/Jakarta) |
| `beijing` / Beijing | 116.41 | 39.90 | CHN | Inside expected feature | [Beijing](https://en.wikipedia.org/wiki/Beijing) |
| `shanghai` / Shanghai | 121.47 | 31.23 | CHN | Inside expected feature | [Shanghai](https://en.wikipedia.org/wiki/Shanghai) |
| `tokyo` / Tokyo | 139.69 | 35.68 | JPN | Inside expected feature | [Tokyo](https://en.wikipedia.org/wiki/Tokyo) |
| `seoul` / Seoul | 126.98 | 37.57 | KOR | Inside expected feature | [Seoul](https://en.wikipedia.org/wiki/Seoul) |
| `manila` / Manila | 120.98 | 14.60 | PHL | Inside expected feature | [Manila](https://en.wikipedia.org/wiki/Manila) |
| `sydney` / Sydney | 151.21 | -33.87 | AUS | Inside expected feature | [Sydney](https://en.wikipedia.org/wiki/Sydney) |
| `melbourne` / Melbourne | 144.96 | -37.81 | AUS | Inside expected feature | [Melbourne](https://en.wikipedia.org/wiki/Melbourne) |
| `auckland` / Auckland | 174.76 | -36.85 | NZL | Inside expected feature | [Auckland](https://en.wikipedia.org/wiki/Auckland) |

The review scene uses only New York, London, Los Angeles, Tokyo, Sydney, Paris, Berlin and Rome from this table. “Approximate city centres” is on the place-review frames. Route examples inherit the same city-centre approximation. The full table lives in [explain/pieces/maps/_cities.js](explain/pieces/maps/_cities.js).

## Remaining simplifications and review limits

- **Data generalization:** 1:110m/1:50m source detail, not surveyed boundaries. The 50m swap adds detail but is discrete; no morph is claimed. Modern data cannot teach a historical empire's extent without another dataset.
- **Encoding:** 0.001° grid with at most 0.0005° error per axis; one microscopic 110m ring uses 0.000001°. All source polygons, holes and vertices are retained in decoded data. No topology repair, de facto policy change, smoothing or invented land is applied to source data.
- **Curve approximation:** geographic edges use straight lon/lat interpolation between source vertices, sampled as needed at up to 2°; orthographic/horizon arcs are sampled. The routes alone use great-circle interpolation. These approximations can become visible at extreme zoom. Coastline source detail, projection and quantization are separate limits.
- **Labels and composition:** 36+ px text, deterministic collision suppression and explicit showcase placement. Some names are intentionally omitted to remain legible; source spelling/abbreviations are retained. Labels do not scale like geographic distance. Actual font metrics have not been seen.
- **Colour and lighting:** FLAT's navy/teal/blue/amber/coral are graphic conventions. Source MAPCOLOR7 is categorical; the choropleth uses explicit data bins. The rim and pin glow are illustrative effects.
- **Technical proof versus visual proof:** source/geometry/math tests and Canvas command checks passed in the recorded final run. No browser, raster frame, real font measurement, watched playback or artistic acceptance is claimed. Tests ignore a 0.2° band around geographic boundaries when comparing independently sampled projection containment; this is a test tolerance, not an accuracy guarantee.

Failed converter/clipping/projection checks and their corrections remain in separate receipts. [review/maps-final.json](review/maps-final.json) links the final run and preserved attempts. [ASSETS-MAPS.md](ASSETS-MAPS.md) describes exact API calls and reproduction.
