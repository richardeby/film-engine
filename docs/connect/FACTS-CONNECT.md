# FACTS: Connections and data assets

For Claude's review of `scenes/_assets-connect.js`, frames 0–21. This pack is not a
film and has no narration. The table below records the complete showcase vocabulary,
data, encodings and teaching claims; reusable assets accept author-supplied content,
which must get its own facts review when used for a real topic.

Counts, graph weights, eras, events and measurements in this showcase are **invented
examples**. The learning examples are illustrative qualitative assumptions. Frame 4
now depicts the real, simplified hypothalamic–pituitary–adrenal (HPA) axis requested
for round 1; its physiological claims and omissions are recorded below. The sole current
date marker, 2026, comes from the supplied task date, 26 November 2026. It is explicitly
passed into the scene; the asset does not infer the present from the computer clock.

## Basis and limits of verification

The brief forbids network access. These are textbook-level mathematical/conventional
bases, stated from established knowledge; no web lookup or source-page inspection was
performed. No quotation, page number, measured uncertainty or unsupported precision
is asserted. References identify the relevant subjects for subsequent fact review:

- **G — Graphs:** Kenneth H. Rosen, *Discrete Mathematics and Its Applications*,
  graph theory, directed graphs, paths, weighted graphs and topological ordering.
- **F — Feedback:** John D. Sterman, *Business Dynamics* (2000), causal-loop diagrams,
  link polarity, reinforcing/balancing loops and the role of delays in dynamics.
- **H — HPA axis:** *Guyton and Hall Textbook of Medical Physiology*, endocrine
  regulation of adrenal cortical secretion. Hypothalamic CRH stimulates anterior
  pituitary ACTH release; ACTH stimulates adrenal cortical cortisol secretion;
  cortisol provides negative feedback. This identifies a textbook subject, not an
  inspected edition/page or a quantitative clinical model.
- **T — Year numbering:** Edward M. Reingold and Nachum Dershowitz, *Calendrical
  Calculations*, distinctions between historical/civil and astronomical year
  numbering. The explicit mapping used here is given below, so its interval arithmetic
  is independently checkable without a calendar implementation.
- **D — Data graphics:** William S. Cleveland, *The Elements of Graphing Data*;
  quantitative position, scale and graphical comparison. The actual formulas for
  this pack's encodings are stated below, not attributed as quotations.
- **M — Elementary mathematics:** standard Euclidean geometry, proportionality,
  fractions, linear interpolation and logarithms; also covered by OpenStax
  *Algebra and Trigonometry* for exponent/logarithm properties.
- **S — Symbols:** author-designed visual conventions. Symbol identity is not a
  scientific or quantitative claim; exceptions and risks are listed for the icons.
- **K — Existing kit:** `EXPLAIN.md`, `explain/flat.js`, and the original pieces.
  Palette, motion, view, callout and typography conventions are inherited from them.

## General conventions and simplifications

- **Simplified:** navy ground, teal/blue structures, amber reading signals, coral
  emphasis and pale text are graphic conventions, not real object colours.
- **Simplified:** objects are schematic shapes; inner shading and active glows are
  decorative depth and emphasis, not measured intensity. Stroke thickness conveys
  a quantity only in the weighted graph, whose legend explicitly defines it.
- **Animation:** p reveals an authored diagram. It does not assert that values grew
  in real time. Callout motion, label pops, icon accent changes, breathing rims and
  ambient motes carry no physical meaning. Numeric geometry uses bounded easing;
  a bar, wedge or diameter does not overshoot its data.
- **Not to scale:** causal signal transit times, flow-node dimensions, cluster
  extents and icon dimensions are arbitrary. A reading spark is not a particle,
  measured transfer, neural signal or simulated gain. Diagram labels use leader
  lines where they name external parts; chart axes and node captions label directly.
- **Quantitative exceptions:** graph line-width ratios, timeline intervals,
  chart axes/wedges/stacks, size ratios/scale bar, count fractions and the power
  ladder obey the formulas below. The zoom lens preserves its declared magnification.
- Every drawing is seekable: fixed p/t produces the same command sequence. This has
  been checked offline. Deterministic commands are not proof of identical rendered
  pixels or observed playback.

## Frames 0–7: connections, signs and time

| Frame / on-screen text and geometry | Claim and basis | Simplification / limitation |
|---|---|---|
| **0 — “Flow · nodes and arrows”; “Shapes are diagram symbols; arrows show direction.”** Box “Input / start here” with document icon, active pill “Choose / pick a path” with question icon, circle “End” with check icon; “Direction” callout | Arrows define an ordered direction between diagram elements. G, S. | Shape meanings are defined by this example, not a claim of compliance with a formal flowchart standard. The pill is not asserted to be the standard decision diamond. Sparks and the warm glow are reading guides. |
| **1 — “Flow · branches and a merge”; “A directed acyclic graph; positions are schematic.”** “Observe / collect facts” → “Read / check sources” and “Test / check ideas”, both → “Explain / share findings”; “Branch and merge” | The four edges form a DAG; two paths branch and reconverge. Longest-path rank increases across every edge. G. | An illustrative workflow, not a mandatory method or claim that reading and testing are mutually exclusive. Spacing/order within a rank is authored, not measured. |
| **2 — “Causality · a signed chain”; “Illustrative links; signs mean direction, not good or bad.”** “Practice / time spent” → “Skill / proficiency” (+) → “Errors / frequency” (−); “Same direction” and “Opposite direction” | A positive causal link means an effect in the same direction relative to what otherwise would have happened; a negative link means the opposite direction, all else equal. F. | The practice/skill/error links are illustrative assumptions, not measured effects or universal guarantees. + is not “good” and − is not “bad.” Magnitudes, units, delays, confounders and task difficulty are absent. |
| **3 — “Feedback · reinforcing loop”; “An illustrative learning loop; the spark is a reading guide.”** “Learning / new knowledge” → “Confidence / motivation” → “Practice / time invested” → Learning; three + signs; solid amber circular direction arrow, R, “Reinforcing feedback”; “Illustrative loop; effects depend on context.” | Three positive links give a positive loop product; zero negative links is an even count. The returned influence reinforces change, including decreases. F. | These learning relations are hypothetical and context dependent; confidence and motivation are not identical measured variables. No exponential/unbounded growth, strength or time scale is established. The ellipse and small central arrow show cycle direction only. |
| **4 — “Feedback · the stress response”; “Stress activates the HPA axis; cortisol feeds back.”** “Stress / input” (+) → “Hypothalamus / brain region” (+) → “CRH / hormone” (+) → “Pituitary / anterior lobe” (+) → “ACTH / hormone” (+) → “Adrenal / cortex” (+) → “Cortisol / hormone” (−) → Hypothalamus. Dashed coral circular direction arrow, B, “Balancing feedback”; “Simplified; not to scale. Pituitary feedback omitted.” | Stress can activate the HPA axis. CRH = corticotropin-releasing hormone; ACTH = adrenocorticotropic hormone. Hypothalamic CRH stimulates anterior pituitary ACTH secretion; ACTH stimulates adrenal cortical cortisol secretion. Cortisol inhibits hypothalamic drive. One negative link gives negative loop polarity. H, F. | Stress is an external input, not a seventh node on the closed cycle. Organ names stand for relevant secretory activity, not organ size. Cortisol also feeds back to the anterior pituitary; that link is explicitly omitted. Other pathways, AVP, circadian/pulsatile regulation, delays and measured concentrations are absent. Balancing polarity does not guarantee stability. The drop icon is a generic secretion symbol, not cortisol's molecular form. |
| **5 — “Graph · clusters, weights and a path”; “Thickness encodes a supplied weight; links are undirected.”** Groups “Resources”, “Activities”; nodes Food, Water, Energy, Homes, Travel, Work; “Weight 2”, “Width = 5 px × weight” | Edge width is exactly 5 times its supplied weight in screen px. Food–Water–Homes–Work is a connected highlighted path. G, D. | Groups and weights are invented, not measured resource flows or computed communities. Generic associations establish neither causation nor direction. Node sizes do not encode centrality. |
| **6 — “Timeline · across BCE and CE”; “Illustrative eras; equal spacing means equal elapsed years.”** “Earlier”, “Later” bands; ticks 4 BCE, 2 BCE, 1 BCE, 1 CE, 2 CE, 4 CE; pins “3 BCE”, “3 CE”; “1 BCE → 1 CE: one year” | Civil numbering excludes year zero. Ordinal coordinate is y+1 for y<0 and y for y>0; thus 1 BCE maps to 0 and 1 CE maps to 1. The starts of 4 BCE and 4 CE are seven years apart. T, M. | Eras and events are invented. All coordinates refer to year starts, not day/month chronology. Astronomical year numbering *does* use zero, but is explicitly not the user-facing convention here. No Gregorian/Julian date conversion is attempted. |
| **7 — “Timeline · zoom and now”; “The lower strip preserves the full range while zooming.”** “Earlier”, “Later”, “Example event”; ticks 2024 CE through 2028 CE; “Now: 2026 CE”; overview endpoints 2020 CE, 2030 CE; “Zoom: 2024–2028; overview: 2020–2030.” | At z=1 the selected 2024–2028 range fills the main axis. The context strip remains 2020–2030 and marks the selected interval. 2026 lies halfway through the selected range. M; task date for “Now”. | “Earlier/Later” are invented eras separated at 2026; the 2025 event is hypothetical. “Now” denotes the present *year* at authoring, not the exact position of 26 November within that year. This is a frozen checkpoint, not a perpetual live-current marker. |

Exact graph data (frame 5): Food–Water=1, Food–Energy=3, Water–Energy=1,
Water–Homes=2, Homes–Travel=3, Homes–Work=1, Travel–Work=2.
Their widths are 5, 15, 5, 10, 15, 5, 10 px respectively. Coral path highlighting
changes colour, not width. The callout targets Water–Homes (10 px, weight 2).

## Frames 8–14: data and magnitude

| Frame / all labels and numbers | Claim and formula | Simplification / limitation |
|---|---|---|
| **8 — “Bars · grow from zero”; “Illustrative counts; a shared linear axis starts at zero.”** Notes 12, Sketches 24, Models 18; unit “items”; y ticks 0, 7.5, 15, 22.5, 30; highlighted Sketches with “24 items” callout | Height = plotHeight × value/30 from a shared zero. Sketches is twice Notes; Models is 1.5 times Notes. The counters and callout count with current bar heights. D, M. | Invented counts. Fractional ticks are scale coordinates, not fractional item counts. Faint grid gaps behind labels, shading and the highlight encode no additional quantity. |
| **9 — “Lines · draw along the samples”; “Straight segments interpolate between supplied samples.”** legend “Example series”; y “units”, ticks 0, 5, 10, 15, 20; x “seconds”, ticks 0, 1, 2, 3, 4; highlighted sample (3,15), callout “15 units”; final counter 12 | Samples (0,4), (1,9), (2,6), (3,15), (4,12). Between two samples, y=(1−u)y₀+uy₁. The final endpoint is (4,12). The selected point is a supplied sample. D, M. | Invented data with generic y units. Straight segments are an explicit interpolation assumption, not continuous observations. Reveal speed is not x-axis time. The callout emphasizes the peak sample without changing values. |
| **10 — “Donut · parts of a whole”; “Illustrative data: 50 + 30 + 20 = 100 items.”** Notes “50 items · 50%”, Sketches “30 items · 30%”, Models “20 items · 20%”; centre “100”, “total”; “Sector angle and area encode the same share.” | Fractions are value/100; angles are 180°, 108°, 72°. With constant outer and inner radii, annular-sector area is ½(r²−rᵢ²)θ, so angle and area fractions agree. D, M. | A visual part/whole example, not a measured distribution. The hole omits the same radial fraction for every category. During reveal the legend remains target data; centre reads “revealed” until complete. No Cartesian axes are applicable. |
| **11 — “Stacked areas · parts and total”; “Illustrative data; the upper boundary is the sum.”** legends “Base”, “Added”; y “units”, ticks 0, 4, 8, 12, 16; x “seconds”, ticks 0–4; “Total: 12” | Base=[4,6,5,7,8], Added=[2,3,4,3,4], totals=[6,9,9,10,12], at x=[0,1,2,3,4]. Layer thickness is its value; the top boundary is the cumulative sum. Linear interpolation of the two parts preserves their sum. D, M. | Invented nonnegative quantities. Added's absolute top position is cumulative, not Added alone. It does not claim statistical independence, causality or conservation beyond the arithmetic total. |
| **12 — “Sizes · one shared linear scale”; “Circle diameters share one scale (example lengths).”** “Small”, “Medium”, “Large”; 1 m, 2 m, 3 m; scale bar “1 m”; “Diameter ratio 1:2:3 gives area ratio 1:4:9.” | In this scene scale is 80 px/m. Diameters are 80, 160, 240 px; scale bar is 80 px. Area=π(d/2)² gives squared ratios. M, D. | Flat circles are schematic measured diameters, not spheres or population bubbles. Area is a consequence, not the encoded input. Units are hypothetical metres, not physical screen metres. |
| **13 — “Counts · a key and a fractional dot”; “Illustrative count: 12.5 million people.”** key “1 dot = 1,000,000 people”; “Shown: 12,500,000 people”; callout “Half a dot / 500,000 people” | 12 full dots + one half-area dot = 12.5 × 1,000,000. A half circle has angle π and exactly half the area at fixed radius. M. | This is not a real demographic statistic. Each dot represents a count, not a particular person or a geographic site. A fraction of an aggregate symbol does not imply a fraction of an individual person. |
| **14 — “Powers of ten · logarithmic ladder”; “Equal distances mean equal ratios; zero is not on this axis.”** rungs 10⁻², 10⁻¹, 10⁰, 10¹, 10²; four ×10 labels; “Example A · 0.1 m”, “Example B · 10 m” | Position=(log₁₀(value)−(−2))/4. Examples occur at ¼ and ¾ of the axis. Equal additive steps in log space are equal multiplicative ratios; log₁₀(0) is undefined. M. | Hypothetical lengths. Tick spacing does not represent equal additive increases in metres. This is an abstract numerical ladder, not a to-scale row of objects. Negative inputs are also excluded. |

Bars and signed chart variants use linear axes that contain every data point and zero.
Invalid domains are rejected, not silently clipped. Donut negative values/zero totals,
negative stacks, unsorted x, mismatched stack x arrays, zero/negative logarithmic values
and excessive dot counts are rejected with readable notices. Text counters are rounded
to the configured digits; the underlying shapes retain the supplied numeric geometry.

## Frames 15–16: 30 icon labels and what the shapes mean

Both pages say **“Original symbolic pictograms; not scientific models.”** Titles are
“Icons · set 1 of 2” and “Icons · set 2 of 2”. Labels identify the following authored
symbols (S), not measured or technical depictions:

| Labels / symbols | Meaning and explicit simplification |
|---|---|
| person, group | One human-shaped glyph and several human-shaped glyphs. No claim about anatomy, sex, ethnicity, age or the population represented. |
| house, factory, building | Familiar shelter, industrial sawtooth-roof and multi-window building symbols. Not construction plans, equipment layouts or a classification of every such structure. |
| money | A generic banknote-like rectangle with a central oval. No currency, denomination, purchasing power or financial claim. |
| clock | A circular dial and two static hands. It means time; it does not report current time or an exact appointment. |
| energy bolt | A lightning-shaped symbol for energy/power in a diagram. Not an electric field, waveform, electron path or assertion that all energy is electrical. |
| heart | Conventional heart symbol. **Not anatomical:** not the actual shape, chambers or vessels of a human heart. |
| brain | Rounded outline with several groove-like strokes. **Not anatomical:** no named lobes, tracts, counts or functions are asserted. |
| sun | Disk and radial strokes symbolize the Sun/light. Not the Sun's physical outline or scale, radiation spectrum or number/direction of rays. |
| water drop | Conventional teardrop. Not the physical shape of every droplet; free small drops are approximately spherical. No H₂O molecular structure is depicted. |
| leaf | A generic blade with vein-like lines. Not a botanical species identification or complete venation model. |
| car, ship, plane | Generic transportation silhouettes. Not engineering designs, scale dimensions, performance data or a claim about all vehicles. |
| book, document | Generic bound pages and a sheet with text-like strokes. No actual title, document wording, page count or document status. |
| gear | Generic toothed wheel. Tooth number/profile is decorative, not a meshing/involute specification. |
| lock | Generic closed padlock. It can label security as a topic but does not certify any product or data as secure. |
| warning, check, cross, question | Conventional caution, confirmation, rejection and uncertainty marks. Their meaning depends on author-supplied context; they do not automatically assert a test result or safety status. |
| globe | Circular globe symbol with abstract latitude/longitude-like ellipses. No continents, borders, projection accuracy, longitude count or route is shown. |
| food | Plate with utensil-like strokes. Generic food/meal symbol; no nutrition or diet claim. |
| phone, computer | Generic handheld-screen and desktop-display shapes. No manufacturer, operating system, specifications or application state. |
| atom | Crossed elliptical orbit-like lines and a centre. **Strongly simplified conventional symbol:** electrons do not follow these classical planetary paths; no actual element, orbital, electron count or atomic structure is claimed. |
| DNA | Two wavy strands with crossbars suggest a double-stranded helix. **Strongly simplified:** a flat symbol, not an atomistic structure, base sequence, base pairing diagram, helical handedness proof or specified pitch/width. |

Symbol caveats involving anatomy, droplets, atoms and DNA distinguish the pictograms
from textbook models. Standard background: introductory anatomy/biology (heart, brain,
double-stranded DNA), elementary surface tension (droplets), and introductory quantum
physics (atomic orbitals, not classical electron trajectories). None of those scientific
models is taught or quantified by this icon sheet itself.

## Frames 17–21: emphasis vocabulary

| Frame / exact text | Claim / basis | Simplification / limitation |
|---|---|---|
| **17 — “Highlight · circle”; “An emphasis mark; no size or causal claim.”** “Focus” node with brain glyph, “Circle highlight” callout | A drawn circle can direct attention to a target. S, K. | Radius is an authored emphasis region, not a physical measurement or evidence boundary. |
| **18 — “Highlight · underline”; “A sweep that can follow the timing of any label.”** “A connection worth noticing”; “Underline sweep” | The underline's p state can be driven by the same timeline as a caption. K. | Editorial emphasis only; it does not assert that this generic sentence is a factual discovery. |
| **19 — “Highlight · zoom lens”; “Redraws the same source at 2.5× scale.”** “Original”, “×2.5” | The redraw view's scale is source scale ×2.5 and its translation puts source world point (300,370) at the lens centre (850,360). Every source length, including this callback's stroke widths, scales by 2.5. M, K. | Three connected dots are an abstract source diagram, not a molecule. Clipping hides outside content. Lens outline/handle/connector are UI decoration, not optical ray tracing. |
| **20 — “Highlight · step numbers”; “Numbered badges can organize any sequence.”** 1 “Observe”, 2 “Connect”, 3 “Explain” | A sample ordering of three editorial steps. S. | Not a mandatory scientific method, dependency proof or claim that all explanations require exactly three steps. |
| **21 — “Highlight · not to scale”; “Make schematic proportions explicit.”** “Atom symbol”, “Globe symbol”, “Not to scale” | Equal-sized symbols explicitly do not encode the real relative size of atoms and Earth. S. | The atom/globe caveats above apply. No actual size ratio, scale gap or transition between physical levels is asserted. |

## Other text produced by reusable APIs

For completeness, the API can produce contextual labels absent from the showcase:
“revealed” for a partly revealed donut; “units”/“x units” when units are omitted;
“Series 1”, etc. when series names are omitted; “Shown:” for count totals; “Total:”
for stack totals; “1 block = …” for block keys; and BCE/CE year labels derived from
input. These describe the rendering or supplied data, not external factual claims.
User-provided node labels, era names, captions, units and tag text have no built-in
truth guarantee. Notices such as “Use an increasing range without year zero” or
“Stacked series must share x samples” describe software input requirements.

## What is established and what is pending

`assets/connect/checks-01.json` retains the original checkpoint. Claude rendered that
candidate's 22 frames without errors. For round 1, the supplied sheet, all 22 phone
copies and full-size frames 0, 2, 3, 4, 8 and 9 were inspected before editing.

`assets/connect/checks-round1.json` records the revised offline numeric/contract
checks, glyph calls, strict Canvas-command execution, ellipse/sign clearance,
estimated text/line placement and frame-order determinism. Its hashes identify the
checked sources. The revised candidate's rendered appearance, font-specific
legibility, actual callout clearances, playback and artistic acceptance remain
**UNVERIFIED**. Estimated geometry and deterministic commands are not pixel review.
