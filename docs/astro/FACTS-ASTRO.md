# FACTS: astro assets

This is the claim and simplification ledger for `explain/pieces/astro/` and its 16-frame showcase.
Every scientific label, number, shape convention and motion is accounted for below. UI wording
such as “From above”, mode titles, highlight labels and “OR” is explained with its diagram.

**Source status:** no network was used, as required by the brief. These are established textbook
bases recalled from existing knowledge, not quotations or newly inspected editions. Bibliographic
details and rounded catalog numbers have not been independently checked against primary online
tables in this task. Treat the ledger as the explicit basis for the reviewer to verify, not a claim
of live source retrieval. No page numbers or verbatim quotations are invented.

**Round-1 review, 26 November 2026:** the user relayed Claude's successful render and astronomy
checks for the preceding sixteen-frame candidate. This revision changes presentation, not the
listed numerical data or scientific models. The new colour, lighting and texture conventions
are documented below; their current rendered appearance remains unreviewed.

Reference keys:

- **A:** Fraknoi, Morrison & Wolff, *Astronomy 2e*, OpenStax (2022): chapters on Orbits and Gravity;
  Earth, Moon, and Sky; Other Worlds; Celestial Distances; Birth of Stars; Stars from Adolescence
  to Old Age; Death of Stars; Black Holes and Curved Spacetime; The Milky Way Galaxy; Galaxies.
- **B:** Carroll & Ostlie, *An Introduction to Modern Astrophysics*, 2nd ed. (2007): celestial
  mechanics, stellar structure/evolution, compact remnants, Galactic structure and distances.
- **C:** Standard SI/astronomical conventions: speed of light 299,792,458 m/s exactly; AU
  149,597,870,700 m exactly (IAU 2012 definition); Julian year 365.25 days = 31,557,600 seconds;
  nominal solar radius 695,700 km (IAU 2015 nominal solar conversion constant).

## Common presentation

| On screen / motion | Meaning and basis | Deliberate simplification |
|---|---|---|
| Navy ground; teal/blue bodies; amber light; coral emphasis | The existing FLAT visual vocabulary, not astronomical measurements. | Colours are diagram conventions, not true or false-colour telescope images, surface maps, temperatures or spectral classes. Earth patches are symbolic continents. Background motes are decoration, not mapped stars. |
| Soft lit and shadow sides on planets | The highlight faces the Sun's position in the diagram. | A clipped gradient gives readable spherical form; it is not a quantitative scattering, reflected-colour or photometric model. Enlarged solar-system keys repeat the corresponding map body's lighting direction. |
| Stellar glow, nebula layers and faint background stars | Schematic light-emitting stars and diffuse gas, using the kit's glow vocabulary. | Brightness, apparent halo size and gas structure are illustrative, not physical radiance, a resolved stellar atmosphere or an observational image. |
| Rounded glyphs, breathing highlights, twinkling dots, growth/overshoot during `p` | Attention and entrance effects only. | They do not represent physical expansion, stellar variability, atmospheric scintillation or orbital oscillations. Scientific position functions are not eased. |
| Labels, leader dots, crosshairs and rings | Identify positions or regions. | Annotation size is never a physical size, especially in true-scale solar mode. Labels hidden by a host must be replaced with necessary caveats. |
| All animation timing | Display time. | No animation claims real speed unless an explicit light-time or relative orbital-period value is given. There is no narrated film. |

## 1. Solar system (frames 0–1)

The order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Eight planets,
with the Sun as the central star; no claim that this is every solar-system object. Basis: A,
Other Worlds; standard introductory planetary-property tables, B.

The table column “Orbit (AU)” and direct-label “orbit radius” are **semimajor axis**, represented
by the radius of a circular model. “Diameter (km)” / “Mean diameter (km)” is rounded **mean diameter**, excluding rings and atmosphere extent;
it is not necessarily equatorial diameter. Values are approximate reference values, not a
dated ephemeris. In particular, osculating semimajor axes and compiled mean values differ.

| Label | Orbit (AU) | Mean diameter (km) | Period used in animation (Earth years) |
|---|---:|---:|---:|
| Mercury | 0.387 | 4,879 | 0.24085 |
| Venus | 0.723 | 12,104 | 0.6152 |
| Earth | 1 | 12,742 | 1 |
| Mars | 1.524 | 6,779 | 1.8808 |
| Jupiter | 5.203 | 139,820 | 11.862 |
| Saturn | 9.537 | 116,460 | 29.457 |
| Uranus | 19.191 | 50,724 | 84.017 |
| Neptune | 30.069 | 49,244 | 164.79 |

| On screen / motion | Claim and basis | Simplified / not to scale |
|---|---|---|
| “1 AU = 149.6 million km” | Rounded C definition. | Display rounding only; calculations use 149,597,870.7 km/AU. |
| “TO SCALE: the orbital map uses one common length scale” | At full build, radius = diameter/2 divided by km/AU times px/AU. Sun uses nominal radius from C. Orbital radii use AU times the same px/AU. | Orbits remain circles; no claim of accurate eccentricity or epoch. No enlarged physical disks in the map. Planet disks are all below 0.004 px radius at this view; crosshairs identify their centres. Optional enlarged keys sit separately and are explicitly labeled as enlarged. |
| “NOT TO SCALE: sizes and orbit spacing are expanded” | Readable layout. | Neither schematic disk ratios nor orbit gaps are quantitative. Saturn's ring is an identification glyph, not an accurately inclined/scaled ring model. |
| Direct labels: planet name plus AU or diameter; large table with name plus one value | The same numerical data listed above. | Enlarged glyph sizes do not encode diameter. The three-column full table remains available; the selected value affects presentation only. |
| Jupiter's bands and Great Red Spot; Saturn's tilted rings | Atmospheric banding and the Great Red Spot are identifying Jovian features; Saturn has a prominent ring system. Basis: A, Other Worlds. | Bands, storm size/location and ring dimensions are stylized. The ring display tilt is not an obliquity measurement or an epoch-specific view. |
| Blue Earth with green land and white clouds; rust-red Mars; pale-cyan Uranus and deep-blue Neptune | Familiar identifying colour cues for oceans/clouds/land, rusty Martian terrain, and the ice giants' atmospheres. Basis: A, Other Worlds. | Colours are mixed from kit tokens, not calibrated true-colour values. The Uranus/Neptune contrast is accentuated for identification. Continents, clouds, terrain and polar-cap shapes are symbolic; no exact surface map or quantitative atmospheric claim. Ice giants have faint cloud bands, not craters. |
| Circular orbits, decreasing angular speed outward | Relative periods from the table; counterclockwise from ecliptic north. | Real orbits are eccentric and inclined. The Sun is held fixed rather than moving about the barycentre. Starting angles are arbitrary and stated as illustrative. |

## 2. Moon phases (frames 2–3)

Basis: A, Earth, Moon, and Sky (phases and motions of the Moon); B, elementary illumination geometry.

| Label / image | Claim | Simplification / convention |
|---|---|---|
| “Sunlight illuminates half the Moon; our viewing angle changes” | For a spherical Moon and effectively parallel sunlight, the illuminated hemisphere has nearly half the surface. | Ignore the Sun's finite angular size, lunar relief, Earthshine and scattered light. The dark disk is tinted so its silhouette remains visible. |
| New Moon; waxing crescent; first quarter; waxing gibbous; full Moon; waning gibbous; last quarter; waning crescent | Standard eight named stages in order, shown at increments of 1/8 of the synodic cycle. | Names on the selected view are nearest reference stage; percentage is continuous. “First/last quarter” means quarter of the cycle, not quarter of the visible disk illuminated. |
| Earth-view curved terminator; “50% of disk lit” at first quarter; “15%” at the sampled waning crescent | With phase fraction u from new Moon, illuminated apparent-disk fraction = (1 − cos(2πu))/2. At .875 this is 14.6447%, rounded to 15%. | Orthographic spherical projection; no optical libration or latitude-dependent disk rotation. |
| Waxing illuminated right, waning left | A common north-up northern-sky viewing convention. | Not universal orientation for every observer; southern-sky or camera-rotated views differ. |
| Right-lit overhead Moon disks; Sun on right; counterclockwise orbital arrow | The side facing the Sun is illuminated at every orbital position. | Eight small disks are separate time samples, not eight moons. Their top view is not the Earth-view phase. Diagram is projected into one plane, without lunar orbital inclination. |
| “Phases are not eclipses” | Ordinary phases arise from viewing geometry, not Earth's shadow. | Shadow cones deliberately absent here; eclipse alignment and orbital nodes belong to the eclipse piece. |

## 3. Seasons (frames 4–5)

Basis: A, Earth, Moon, and Sky (seasons); B, axial obliquity and solar geometry.

| On screen | Claim | Simplification / derivation |
|---|---|---|
| “23.4° tilt / From the orbit normal” | Approximate current obliquity, measured from the perpendicular to Earth's orbital plane, not from the plane itself. | Rounded and held constant. The dashed reference and arc are on the June glyph. Axis vector `[-sin(23.4°), -cos(23.4°)]` is identical for every Earth; no precession. |
| June / September / December / March around the orbit | Solstices and equinoxes in those months, with fixed axial direction. June has northern summer/southern winter; December reverses them. | Four glyphs are seasonal samples. The circular orbit is projected to an ellipse for an oblique layout; this displayed ellipse does not assert orbital eccentricity. Axis glyphs are schematic; no projected terminator is drawn in orbit mode. |
| “Same distance here; tilt changes Sun height and daylight” | Seasons occur even on a circular orbit because obliquity changes incidence and day length. Thus changing distance is not their cause. | This mode deliberately keeps equal Sun–Earth distance. Day lengths are not numerically calculated or drawn. |
| “Earth is nearest the Sun in January” | Present-era perihelion occurs in early January, during northern winter. | No exact annual date or distance claimed; the real orbit's small eccentricity affects irradiance but does not explain opposite hemispheric seasons. |
| “Solstice noon at 45° N”, June “68.4° Sun height”, December “21.6° Sun height” | Noon altitude h = 90° − abs(latitude − solar declination). Use latitude 45°, declination +23.4° in June and −23.4° in December. | Geometric solar centre, no refraction or local horizon/elevation. The corresponding coral arcs from surface normal to Sun direction are 21.6° and 68.4° respectively, explicitly labelled as angles from the normal. |
| “More direct sunlight” / “More oblique sunlight” | A beam spreads its energy over more surface area at lower solar altitude, consistent with the cosine projection factor. | Three rays are diagram samples, not quantitative irradiance or atmospheric attenuation. Sizes and beam separations are illustrative. |
| “Opposite seasons in the Southern Hemisphere” | The axial direction favours the opposite hemisphere six months later. | Not a claim that local weather, seasonal lag or tropical wet/dry seasons follow this simple temperature pattern. |

## 4. Eclipses (frames 6–7)

Basis: A, Earth, Moon, and Sky (eclipses); B, ray geometry. The calculation is exact for the
chosen spherical source/blocker cross-section; those chosen sizes and distances are not Earth's
actual solar-system configuration.

| Label / geometry | Claim | Simplification |
|---|---|---|
| Solar eclipse: Sun–Moon–Earth | Moon obstructs sunlight reaching part of Earth. | Central aligned example; lunar radius, solar angular size and all separations exaggerated. No global darkening of Earth or entire visible surface claimed. |
| Lunar eclipse: Sun–Earth–Moon | Moon enters Earth's shadow. | Default Moon lies completely inside the illustrated umbra. Vertical `lunarOffset` can move it into partial/penumbral alignment; this is a controlled cross-section position, not a computed inclined orbit. |
| “Umbra / Sun fully hidden” | All of the solar disk is geometrically occluded. | Very dark rather than atmospherically reddened. Refraction/scattering through Earth's atmosphere, which colours many lunar eclipses red, is omitted. |
| “Penumbra / Sun partly hidden” | Only part of the solar disk is geometrically occluded. | Uniform translucent fill substitutes for a continuous intensity gradient. Boundary rays are common tangents, not parallel hard-shadow lines. |
| Converging umbral cone, diverging outer penumbral cone | Let source radius R, blocker radius r, separation d. External tangent parameter a=(R−r)/d; internal tangent parameter b=(R+r)/d. At distance x behind blocker centre, umbral half-width is (r−ax)/sqrt(1−a²), penumbral half-width (r+bx)/sqrt(1−b²). Umbra apex x=dr/(R−r). | Source and blocker spherical; central 2D section. Boundaries behind the receiving body are geometric construction lines. No antumbra/annular eclipse is drawn. |
| “Alignment near an orbital node is required” | Lunar orbit is inclined by about 5° to the ecliptic; eclipses need new/full alignment near a node, so they do not happen every lunation. | The roughly 5° inclination is background basis, not a measured visual angle in this flat diagram. Node locations/timing are not drawn. |

## 5. A star's life (frames 8–9)

Basis: A, Birth of Stars, Stars from Adolescence to Old Age, Death of Stars, Black Holes;
B, stellar evolution and compact remnants.

| On screen | Claim | Simplification / limit |
|---|---|---|
| Nebula → Main sequence; “Core hydrogen fusion” | Stars form in collapsing gas, then spend their main sequence fusing hydrogen in their cores. | Protostellar contraction and the distinction between a molecular cloud and an emission nebula are omitted. Cloud flecks are not a star-formation simulation. |
| Sun-like: Main sequence → Red giant → Shed outer layers → White dwarf | After core hydrogen exhaustion, Sun-like stars expand, pass through later burning stages, lose envelope gas and leave an exposed compact remnant. | Single red-giant glyph compresses red-giant branch, core helium burning and asymptotic giant branch. Gas rings symbolize envelope loss/planetary nebula, not a fixed shell geometry for every star. |
| “Outer gas disperses, exposing the white-dwarf core” | White dwarf remnant cools, without sustained main-sequence core fusion. | Actual dimensions, temperatures, cooling time and long-term fate not shown. No black-dwarf outcome asserted. |
| Massive: Main sequence → Supergiant → Supernova → Neutron star OR Black hole | A familiar massive single-star core-collapse pathway and alternative compact remnants. | Not a universal mass-only decision rule. Evolution depends on composition, rotation, binaries, mass loss and final core structure; some stars collapse directly or with faint/failed explosions. Explicit on-screen qualification retained. |
| “Remnant depends on the final core and mass loss” | Remnant properties depend on the evolved core, not just a decorative starting radius. | No numerical progenitor mass threshold, guaranteed explosion, or two remnants from one star claimed. |
| Black-hole dark disk with boundary; neutron-star dot | Symbolic compact remnants. | Boundary is not a solid or luminous black-hole surface; no obligatory accretion disk, jets or pulsar beams. Sizes/colours and all stage lengths are not to scale. |

## 6. Milky Way (frames 10–11)

Basis: A, The Milky Way Galaxy; B, Galactic structure. Values in the brief are intentionally
rounded teaching estimates; literature definitions and modern measurements vary.

| On screen | Claim | Simplification |
|---|---|---|
| “Barred spiral”, central bar and curved arms | Milky Way has a stellar bar and spiral structure. | Four illustrative arm strokes are not a claim that there are exactly four equally important, complete surveyed arms. Bar dimensions, pitch angles and star counts are invented layout geometry, explicitly schematic. |
| “Sun / ~26,000 light-years out” | Approximate Sun–Galactic-centre distance. | A small local-spur arc locates the Sun qualitatively. No exact longitude, arm assignment geometry, Galactic orbit or Sun height above the plane claimed. Face-view radius is 26,000/50,000 = .52 of adopted disk radius. |
| “~100,000 light-years across the stellar disk” | Familiar approximate stellar-disk diameter. | Disk has no sharp edge; faint stars/gas and halo extend farther. This is not the diameter of the total dark-matter halo or the entire gravitationally bound Galaxy. |
| Edge view, “Stellar disk / Stars, gas and dust”; “Diffuse dots: stellar halo” | Flattened disk plus central bulge and more diffuse stellar halo. | Height is exaggerated; halo extent/star density not quantitative. The Sun is placed on a chosen radial section to communicate distance, not on an independently observed external photograph. |
| Glowing disk, central concentration, arm underlighting and dark dust lanes | Integrated starlight and obscuring interstellar dust, schematically. Basis: A, The Milky Way Galaxy. | Glow represents many unresolved stars, not light emitted by the central black hole. Dust-lane paths and opacity are illustrative, not a surveyed extinction map. |

## 7. Distance ladder (frames 12–13)

Basis: A, Earth–Moon system, Celestial Distances, Milky Way and Galaxies; B; C for unit conversions.
This is a size/distance comparison, not the technical sequence of astronomical distance-calibration methods.

| Label | Value used | Meaning / rounding |
|---|---|---|
| Moon: ~1.3 light-seconds | 384,400 km / 299,792.458 km/s = about 1.2822 s | Mean centre-to-centre Earth–Moon distance; actual distance and surface-to-surface light time vary. |
| Sun: ~8.3 light-minutes | 149,597,870.7 km / c = about 499.005 s = 8.31675 min | One AU; approximate Earth–Sun light time, varies over Earth's orbit. |
| Proxima Centauri: 4.24 light-years | 4.24 × 31,557,600 light-seconds | Rounded distance to the nearest stellar system member beyond the Sun; no precision/epoch beyond the displayed rounding claimed. |
| Milky Way (width): ~100,000 light-years | 100,000 Julian light-years | Distance across the adopted stellar disk, explicitly not Earth-to-Galaxy-centre distance. |
| Andromeda: ~2.5 million light-years | 2,500,000 Julian light-years | Rounded Earth-to-Andromeda-galaxy distance. No exact individual star endpoint or cosmological correction implied. |

“Logarithmic axis: equal spacing means equal ratios” refers to x proportional to log10(light
travel seconds). Ticks “1 s”, “1 yr”, “1 M yr” mean one second, one Julian year and one million
Julian years. The graph starts at 1 second; it is not a zero-origin linear ruler.

“A light-year is a distance: how far light travels in one year” uses C. “Light travel time” in
journey mode is the equivalent listed seconds/minutes/years. The light pulse moves uniformly
along a symbolic line in *display* time; the on-screen compressed-time caveat is essential.
There is no spacecraft or faster-than-light travel claim. Earth/Moon/star/galaxy endpoints are
icons; the Milky Way width uses two boundary marks rather than two physical objects.

## 8. Orbits and gravity (frames 14–15)

Basis: A, Orbits and Gravity, Black Holes and Curved Spacetime; B, Kepler's laws and gravity.

| Label / motion | Claim / calculation | Simplification |
|---|---|---|
| Sun at ellipse focus, moving body | A bound two-body Keplerian orbit; for small orbiting mass the Sun can be fixed at a focus. Eccentric anomaly solves M=E−e sin E; M grows uniformly with time. | No barycentric Sun motion, perturbations or relativity. Eccentricity is a teaching parameter, not Earth's. |
| “Near Sun: faster” / “Farther: slower” | Keplerian speed increases nearer the focus, decreases farther away. Ratio of periapsis to apoapsis speed is (1+e)/(1−e). | At e=0 the labels instead say first/second interval and explicitly constant speed. Arrow is a direction marker, not an independently calibrated velocity vector. |
| Two filled sectors; “Same time / Same swept area”; default “8.33% of one period” | Each sector spans 1/12 of the orbital period around periapsis or apoapsis. Equal mean-anomaly intervals sweep equal area A=πab Δt/T; default 8.33% is display rounding of 100/12. | Curved boundaries are sampled polylines; physical analytical areas are equal, polygon approximations differ by a small numerical error. No claim of equal angular span or equal path length. |
| “A gravity-well sheet: an ANALOGY”; “visual metaphor for gravitational potential” | Height can depict an attractive potential as lower near a mass. | Grid uses a softened expression proportional to −1/sqrt(r²+constant), projected in perspective; it is not an exact Newtonian point-mass potential or Schwarzschild embedding. Depth is illustrative. |
| “Not a literal surface or a downward force”; “Real gravity acts in three spatial dimensions”; “not a model of spacetime geometry” | The drawn sheet must not be mistaken for an object causing attraction or literal spacetime. | No external downward gravity, rolling balls, friction, spacetime dynamics or quantitative orbits on the sheet. GR relates gravitation to curved spacetime; this particular diagram teaches only a potential analogy. |

## Acceptance boundary

The numerical checks are recorded separately in `assets/astro/checks/`. They do not constitute
source verification, scientific peer review, rendered-pixel inspection, watched playback or final
artistic approval. Claude's reported checks and the inspected supplied PNGs establish review of
the preceding candidate only; the revised candidate still needs its render review. Simplifications
should travel with the pieces whenever reused; removing labels transfers that responsibility to
the host composition.
