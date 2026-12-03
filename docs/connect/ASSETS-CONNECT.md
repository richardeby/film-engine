# Connections and data asset pack

Built 26 November 2026 from `brief.md`, using the existing flat explainer module.
This is a reusable asset library and a **22-still review scene**, not a narrated video.
All eight requested groups are implemented. Round 1 below incorporates Claude's
render review; the revised candidate still needs its next visual review.

## Fix round 1 — 26 November 2026

Inspected `review/connect-sheet.png`, all 22 original `-475` images, and full-size
frames 0, 2, 3, 4, 8 and 9. Claude's original 22-frame render completed without errors;
the reported content and icon consistency were accepted for this correction round.
Those original images and the original receipts are retained unchanged.

- Loops now place nodes on ellipses, with curved arrows trimmed clear of node bodies.
  Polarity signs sit beside arrowheads, outside their paths. R/B sits inside a small
  circular direction arrow; the reinforcing marker is solid amber and balancing is
  dashed coral. Captions occupy the clear centre, not the closing edge.
- Nodes have soft inner shading, a gentle active glow and one subtle rim. Optional
  icons, main labels and 28 px sublabels use separate space. The showcase uses actual
  words throughout, including the six-node HPA cycle with a separate Stress input.
  Cortisol inhibits the hypothalamic drive. Feedback to the anterior pituitary is
  explicitly omitted in this simplified example; see `FACTS-CONNECT.md`.
- Bar/line examples have selected data callouts. Bars retain their height-matched
  counting values and gain restrained shading. Grids are faint and leave gaps behind
  numeric labels. Legends, units, counters and captions have separate rows. Ticks
  remain 36 px; every completed-frame text item is at least 28 px (about 10.4 px at
  475-wide display size). The original phone copies informed these changes; new
  phone renders are still pending.
- Corrected annotation paths in the branch, chain, graph, BCE/CE bracket, logarithmic
  ladder, underline and lens examples. Event pins stop at era-band boundaries, keeping
  the era words clear. Graph captions can be explicitly positioned away from edges.
  Lens connectors can start outside the source drawing without changing magnification.

The frame count and frame IDs remain **22 / 0–21**. Updated descriptions are in
`assets/connect/showcase.json`. The icon drawings, kit, renderer, manifest and original
pieces were not changed. The before-state source subset is preserved in
`assets/connect/round1-before/`, with hashes for retained dependencies and images.

The checker now samples stroke geometry against text bounds, checks ellipse routes
and polarity-sign clearance, and exercises sublabels and chart callouts at different
build/time/label states. Earlier check outputs are retained as
`checks-round1-attempt01.txt` through `attempt03.txt`; attempt02 found three estimated
line/text collisions, all corrected before attempt03. This improves the earlier
text-only check; it is still **not a font-accurate render or visual approval**.
The final candidate receipt is `assets/connect/checks-round1.json`.

## Files and integration

- `explain/pieces/connect/_helpers.js`: pack-local shared helpers, `EXPLAIN.connect`.
- `icons.js`, `flow.js`, `causal.js`, `graph.js`, `chronology.js`, `charts.js`,
  `comparisons.js`, `highlights.js` in the same directory: eight public plug-ins.
- `explain/_manifest.js`: appended the helper and eight plug-ins after every original entry.
  Icons load before flow; flow loads before causal and graph. Each plug-in registers both
  `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
- `scenes/_assets-connect.js`: independent still frames 0–21, `explain:true`, `fps:24`,
  `duration:22/24`; no narration, audio, clip or film-data generation.
- `assets/connect/showcase.json`: exact frame index and review description.
- `FACTS-CONNECT.md`: labels, numeric examples, mathematical basis and simplifications.
- `scripts/check_connect.js`, `assets/connect/checks-round1.json`: current offline checks
  and their receipt. `checks-01.json` and `storage-01.json` retain the original checkpoint;
  `storage-round1.json` records this correction round.

`flat.js`, `film.js`, the film data, the original six pieces and original scenes were not
edited. No kit change is needed, so there is no `KIT-REQUESTS.md`.

## Shared contract

```js
const V = { ox: 0, oy: 0, s: 1 }; // world pixels -> screen pixels
const state = { p: 1, t: 2.1, alpha: 1, labels: true };
// p can be driven by FLAT.seg(t, buildStart, buildEnd).
EXPLAIN.flow.node(ctx, V, { x: 320, y: 360, label: 'Idea' }, state);
```

`V` is the existing kit view convention; `FLAT.view(...)` is also accepted. Omitting V
uses screen coordinates. `s` must be positive. Geometry scales through V; labels are
normally 36 screen px, headlines 44 px, and leaders use `FLAT.callout`. Node labels
participate in their small entrance pop. Text is not automatically shrunk to fit.

Main labels default to 36 px; sublabels default to 28 px. The pack label helper clamps
requested font sizes to at least 28 px. Common state: `p` defaults to 1, clamps to 0–1,
and is invisible at 0; `t` is seconds,
defaults to 0 and can be sought in either direction; `alpha` defaults to 1; `labels:false`
hides annotations while keeping content names, symbols, values, axes, table cells and real colour keys. Highlight options are specified per API below.
Colour overrides must be six-digit hex; invalid overrides fall back to `FLAT.C`.

Draw calls do not mutate supplied data and retain no animation history. All motion is a
function of p/t. Nodes, icons, pins, callouts and badges ease and pop; repeated elements
stagger. Sparks, breathing rims, icon accents and the showcase's seeded ambient motes
provide secondary motion. **Quantitative geometry deliberately never overshoots**:
bar height, diameter, sector angle, count fraction and plotted samples must remain true.

These are authored diagrams, not general layout software. Provide short labels, modest
data sets, sensible finite coordinates, and space for captions. There is no automatic
collision avoidance, wrapping, font loading, DOM access, asynchronous work or network.
Model validation returns `{error}`; draw validation displays that notice when labels
are enabled. It does not silently repair invalid semantic data. Call with the documented
object/array schemas, not arbitrary malformed objects.

## 1. Flow nodes, arrows and branching layouts — implemented

```js
EXPLAIN.flow.node(ctx, V, {
  id:'input', x:240, y:360, w:260, h:112,
  shape:'pill', icon:'document', label:'Input', sub:'start here', color:FLAT.C.teal
}, { ...state, highlight:1 });

EXPLAIN.flow.arrow(ctx, V, [[390,360],[540,360]], {
  ...state, signal:true, period:3, label:'Next', labelAt:[465,340]
});

const flow = EXPLAIN.flow.layout({
  nodes:[{id:'a',label:'Input'}, {id:'b',label:'Path A'}, {id:'c',label:'Path B'}],
  edges:[{from:'a',to:'b'}, {from:'a',to:'c'}]
}, {x:200,y:200,w:800,h:320,direction:'right',nodeW:220,nodeH:100});
if (!flow.error) EXPLAIN.flow.draw(ctx, V, flow, {...state, highlight:['b']});
```

Node shapes: `box` (default), `pill`, `circle`. Circle diameter is the smaller of w/h.
Icon is optional; an icon-bearing circle puts its label below the circle. Default box
size is 220×104. `sub` adds a second line; `labelSize:36` and `subSize:28` are screen
font sizes (minimum 28). Icon-bearing boxes/pills left-align their text after the icon;
other nodes centre it. A node's scalar `highlight` is 0–1 and controls its warm halo/rim.

Arrow: points are a polyline, deliberately unsmoothed to avoid wandering across nodes.
Options include `color`, `width:5`, `highlight:0`, `signal:false`, `period:3`, `label`,
`labelAt`. Progress draws the arrowhead at the current endpoint. Signal starts only
after full build. `labelAt` is a world point; baseline is 20 screen px above it.

Graph: nodes need unique IDs; edges need existing `from`/`to` IDs. Optional edge
`points` authors a route; otherwise routes meet node boundaries with a small gap.
Edges can carry arrow options, including `id`. `flow.draw` highlight is an array of
node/edge IDs (or one ID). Node and edge builds are staggered.

Layout accepts branches, merges and disconnected components of a DAG; ranks use the
longest path from roots. `direction:'down'` rotates the rank convention. x/y/w/h specify
the rectangle of **node centres**, so reserve half a node beyond its edges. Returns
copies, never edits source objects. Cycles produce an error; use explicit positions
for loops. The helper does not minimize crossings, move long captions, or infer branch
conditions. Review frames **0–1**.

## 2. Causal chains and feedback — implemented, qualitative

```js
EXPLAIN.causal.draw(ctx, V, {
  nodes:[{id:'a',label:'A',x:300,y:270}, {id:'b',label:'B',x:980,y:270}],
  edges:[
    {from:'a',to:'b',sign:1},
    {from:'b',to:'a',sign:-1,points:[[980,340],[640,540],[300,340]]}
  ], loop:true, center:[640,360], radius:52
}, {...state, period:5, signal:true, highlight:['a']});
```

Uses flow node options. Each link requires `sign:1` or `sign:-1`;
optional `signAt:[x,y]` places a chain sign. `loop:false` is a signed diagram/chain.
`loop:true` requires one directed cycle covering all nodes; disconnected or incomplete
cycles are rejected. `causal.polarity(edges)` returns +1, −1, or null for invalid signs.

`causal.layout(graph,{cx:640,cy:400,rx:420,ry:185,start:-90,direction:1,
nodeW:240,nodeH:104})` returns a copy with ellipse positions, trimmed sampled-arc edges
and `ellipse` metadata. start is degrees; direction is +1 clockwise or −1 anticlockwise
in screen coordinates. The order follows the actual directed cycle, not arbitrary
node input order. A too-small ellipse returns an error instead of drawing through
nodes. `causal.draw` automatically calls layout for loops without ellipse metadata;
pass `o.layout` to configure it. Thus old explicit loop coordinates/edge routes are
replaced by the ellipse; chain coordinates/routes are preserved. The returned layout
can be prepared once and reused. Default signs use a 32 px normal offset from each
arrowhead, chosen outward for loops; `.signPosition(path,centre)` exposes that position.

The sign product selects the appearance, never a caller-supplied decorative label:
positive = solid amber circular arrow with **R / Reinforcing feedback**; negative =
dashed coral circular arrow with **B / Balancing feedback**. The centre arrow follows
the ellipse direction. Signs mean same/opposite effect, all else equal. A fixed-size
spark travels edges in cycle order with duration `period`; it crosses node interiors
instantaneously. It does not imply a measured delay, gain, oscillation or response.
Balancing feedback can oppose change but does not guarantee stability. There is no
differential-equation solver or quantitative stabilization demonstration. Frames **2–4**.

## 3. Concept graph — implemented

```js
EXPLAIN.graph.draw(ctx, V, {
  nodes:[{id:'a',x:300,y:320,label:'A'}, {id:'b',x:900,y:320,label:'B'}],
  edges:[{from:'a',to:'b',weight:2}],
  clusters:[{x:180,y:200,w:240,h:260,label:'Group'}]
}, {...state, weightUnit:5, path:['a','b'], highlight:['b'], period:4});
```

Nodes take `r:34`, `color` and optional `icon`; captions sit below them unless
`labelAt:[x,y]` gives an explicit world-coordinate baseline. Links are
undirected. Positive finite weights map to **weight × weightUnit screen px**. No
normalization or minimum thickness changes their ratio; choose usable weights.
`path` must follow existing links; the coral path retains each link's quantitative
width, and an amber reading spark follows it. `highlight` selects node IDs.
Clusters are authored rounded rectangles `{x,y,w,h,label,color}`; their placement and
membership meaning belong to the author. No force layout, clustering algorithm, edge
labels, directed semantics, self-links or causal inference. Frame **5**.

## 4. Timeline — implemented as `chronology`

The name avoids overwriting the existing narration API `EXPLAIN.timeline`.

```js
EXPLAIN.chronology.draw(ctx, V, {
  range:[2020,2030], ticks:[2024,2025,2026,2027,2028], now:2026,
  eras:[{start:2020,end:2026,label:'Earlier'}, {start:2026,end:2030,label:'Later'}],
  events:[{year:2025,label:'Example',lane:-1,labelX:170}]
}, {...state, x:150,y:350,w:980,zoom:[2024,2028],z:1,overview:true});
```

Civil integer years: −1 = 1 BCE, +1 = 1 CE, and **0 is invalid**. `toOrdinal`,
`fromOrdinal`, `yearLabel` and `model(data,o)` are public. Internally BCE years map to
year+1, CE years to year, so the gap from 1 BCE to 1 CE is one year. Coordinates refer
to year starts, not exact dates or different calendar systems.

`p` builds the diagram; **`z` independently drives range zoom**. The zoom must be inside
the full range. `overview:true` shows the full-range context strip and the current
window. Era bands clip to the visible range. Events/now outside it are omitted. No
wall-clock date is read: the caller explicitly supplies `now`. Default ticks are up to
five rounded civil years; supply ticks for a carefully composed frame.

Event `lane` is −1 above (default) or +1 below. `labelX` is optional world x;
`side:'left'|'right'` controls the callout. `highlight` is the event's zero-based index.
Event stems attach to the nearer era-band boundary rather than crossing the band and
its caption. Era colours alternate teal/blue unless overridden. No historical facts are built in,
no sub-year dates, no automatic lane allocation. Frames **6–7**.

## 5. Charts — four implemented variants

```js
EXPLAIN.charts.draw(ctx,V,{
  type:'bars',unit:'items',values:[{label:'Notes',value:12},{label:'Sketches',value:24}]
},{...state,x:160,y:280,w:960,h:260,yDomain:[0,30],highlight:1,
  callout:{index:1,x:825,y:230}});
```

Shared: `charts.model(data,o)` validates data. `x/y/w/h` are the plotting rectangle
(default 160/280/960/260), leaving room above for legend, units and callouts.
`unit` labels y or the donut values; `xUnit` labels continuous x. Supply real units
when authoring; absent units are explicitly generic. Optional `xDomain`/`yDomain`
must contain every sample, and y includes zero. There are five numeric ticks per
axis. Small/large tick labels use scientific notation. `digits` (0–6, default 0)
controls **counter rounding**, so use enough digits for fractional quantities;
`counters:false` hides counters. Labels never imply added measurement precision.

- **Bars:** `values:[{label,value,color}]`, signed finite values. Height is measured
  from zero and uses a bounded eased build with a stagger. Each counter matches its
  current displayed height (rounded); category names remain below the plot.
- **Line:** `series:[{name,color,values:[{x,y},...]}]`. At least two samples per series;
  finite values and strictly increasing x. Straight line segments avoid spline
  overshoot. Each line reveals by path length; its counter is the current visible
  endpoint's y value. Completed sample markers appear as the reveal reaches them.
- **Donut / pie:** `values` as for bars, all nonnegative, positive total. `cx:410`,
  `cy:380`, `r:170`, `hole:0.54` (0 makes a pie), `legendX:730`, `legendY:250`.
  Wedges reveal around their fixed final angles; the centre counts the revealed sum.
  Legend values and percentages describe the **target data**, not partial reveal.
  Equal radial spans preserve sector-area shares. Zero-valued categories get no wedge.
- **Stacked areas:** series format as for line, nonnegative values with identical x
  samples in every series. Boundaries are cumulative sums with linear interpolation.
  A horizontal clip reveals the existing exact shapes, rather than growing layers
  through each other. The counter sums interpolated series at the reveal position.

Optional `callout:{index,x,y,text?,side?}` targets a bar's upper-right edge; the default
caption is its current counted value and unit. For lines use
`callout:{series:0,point:3,x,y,text?,side?}` to select a sample; its marker is emphasized
only after the reveal reaches it. Default caption is that sample's value/unit. x/y
author the caption baseline in world coordinates; choose an empty margin. The showcase
does not put these labels inside the plot. There is no automatic obstacle routing.

`highlight` is a zero-based category/series index. Geometry stays put; colours, boundary
strokes or an endpoint ring emphasize the selection. Colours come from kit tokens.
Bars are frame **8**, line **9**, donut **10**, stacked areas **11**.

No statistical inference, errors/confidence bands, gaps, dates, smoothing, log chart
axes, dual axes or negative stacks. A pie has no Cartesian axes because its measure is
share of one total. Dense legends and arbitrary long category names need an authored
layout. Build progress is a reveal, not new measured observations.

## 6. Comparisons — three implemented variants

`EXPLAIN.comparisons.draw(ctx,V,data,stateAndOptions)` and `.model(data,options)`:

- **Size:** `{type:'size',items:[{label,value}],unit,shape:'circle'|'square'}`.
  Values mean circle **diameter** or square **side length**, not area or volume.
  Shared linear scale; all figures share a baseline. Options: `x:140,y:520,w:1000`,
  `maxHeight:270`, `scaleValue:1`, `scaleX:900`, `scaleY:195`. w spans the layout;
  scale fits the largest length within its cell and maxHeight. Scale bar uses the
  same conversion. `highlight` selects an item. Zero length has no visible shape.
- **Count:** `{type:'count',value,perDot,unit,shape:'dot'|'block'}`. Options:
  `x:170,y:260,columns:10,gap:52,r:16,maxMarks:400` (hard ceiling 2,000). There is
  one mark per perDot units; final fractions use proportional **area** for circular
  sectors and proportional width for blocks. Counter sums current revealed fractions.
  `highlight` selects a mark. Key reads e.g. `1 dot = 1,000,000 people`; the caller
  supplies its meaning. Excess marks produce a notice, never a truncated total.
- **Powers:** `{type:'powers',range:[minExponent,maxExponent],unit,
  items:[{value,label,lane}]}`. Options: `x:140,y:390,w:1000`. Horizontal log ladder,
  one rung per power of ten, equal intervals for ×10. Values must be positive and
  inside the range; −300..300 exponents, at most 12 intervals. This is a numeric
  contract, not a guarantee that 13 labels fit: use fewer rungs at 1280 px. `lane:1`
  places an item below, otherwise above. `highlight` selects an item.

Review frames **12–14**. There is no perspective, area/volume encoding, 3D comparison,
automatic physical object model or negative logarithm input.

## 7. Icons — all 30 implemented

`EXPLAIN.icons.draw(ctx,V,name,{x,y,size:100,p,t,alpha,labels,label,highlight,color,accent})`.
`EXPLAIN.icons.names` is the read-only name list. Unknown names draw the question glyph
while retaining the supplied label; validate names when composing a factual scene.

`person`, `group`, `house`, `factory`, `money`, `clock`, `energy` (energy bolt), `heart`,
`brain`, `sun`, `water` (water drop), `leaf`, `car`, `ship`, `plane`, `book`, `gear`,
`lock`, `warning`, `check`, `cross`, `question`, `globe`, `building`, `food`, `phone`,
`computer`, `document`, `atom`, `dna` (DNA).

Size is the nominal 100-unit glyph box scaled into world units. Labels sit below;
`labels:false` makes a bare glyph. Highlight is a scalar ring; accent luminance subtly
breathes with t. Flat geometry is original and uses kit colours. These are symbols,
not anatomical drawings, true continents, electron trajectories or molecular structure.
Review frames **15–16**, fifteen icons each.

## 8. Highlights — five implemented variants

`EXPLAIN.highlights.draw(ctx,V,data,o)` takes the shared states. `o.color` defaults to
coral. Data:

- `{kind:'circle',x,y,r:80}`: stroke draws around the point; `highlight:1` adds a
  breathing second rim.
- `{kind:'underline',x,y,w:240}`: left-to-right sweep along the baseline.
- `{kind:'lens',x,y,r:80,source:[sx,sy],connectorStart:[x,y],zoom:2,draw(ctx,newView)}`: clipped redraw of
  the **same source**, source point centred in the lens at exact zoom magnification.
  `lensView(V,data)` exposes its transform. The label shows ×zoom; the callback must
  use the passed V, draw only source content, and not call the lens recursively.
  Optional connectorStart moves only the leader's source end outside source artwork;
  it does not change the lens transform or focus point.
- `{kind:'step',x,y,r:36,number:1}`: positive integer badge.
- `{kind:'tag',x,y,text:'Not to scale'}`: kit caption chip.

Frames **17–21**. Circle/underline positions and extent are explicit; they do not
automatically inspect the target. Lens callbacks execute synchronously and can throw
if caller code throws; context is restored even then. There is no pixel capture,
offscreen buffer or image magnification API. `labels:false` hides the detached zoom readout/tag text;
the whole tag disappears because the tag itself is a caption.

## Verification and review boundary

Run `node scripts/check_connect.js` locally. No install, network or browser is needed.
The recorder loads the **actual manifest order and original kit**, checks public
registrations and all 30 glyphs, exercises build/time/labels/view combinations,
validates semantic edge cases and quantitative Canvas geometry, and compares showcase
command hashes in different frame orders. It also checks estimated text bounds and
overlaps; those estimates are not real Bahnschrift metrics.

Original receipt: `assets/connect/checks-01.json`: 17 checks and 4,161 draw calls.
Round 1 receipt: `assets/connect/checks-round1.json`: **18 checks passed, 4,407 draw
calls, 22 showcase frames, 30 icons**, with zero estimated frame-bound, text/text or
line/text warnings. The loop-clearance checks also pass.
Syntax checks also passed for the nine
pack JS files, manifest, scene and checker. No known throw remains in the tested
documented calls. The main remaining uncertainty is visual: actual glyph legibility,
font metrics, callout crossings, balance, line thickness and motion of the **revised
candidate have not been rendered or watched**. The original supplied renders were
inspected before these edits. A Canvas command recorder cannot certify pixels, browser
compatibility or artistic quality. Claude should render frames 0–21 using the existing
review workflow and report fixes against the exact receipt/source hashes.

No files were deleted and no full-workspace copy was made. A minimal before-state
backup of the 13 edited files was reopened and hash-verified; unchanged dependencies
and review images are retained in place and referenced by hash. All task outputs
stay inside this folder. Peak planned additional storage was bounded at 16 MiB. The
Workflow space helper was not available inside this folder, and the brief forbids
working outside it; a local `shutil.disk_usage('.')` reserve check was used instead,
with the original 50 GiB floor. The byte-level before/after record is in the storage
receipt; no cleanup was performed.
