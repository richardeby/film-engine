# History toolkit assets

Built 26 November 2026 for the local `brief.md`. Eight reusable drawing pieces,
including ten individually selectable architectural/artefact icons. This is an
asset pack and a 22-frame review scene, not a narrated film. No maps, downloaded
data, images, packages, audio or video were created.

## Files and review

- `explain/pieces/histkit/_helpers.js`: pack-local helpers and calendar conversion.
- `timelines.js`, `rise-fall.js`, `family-tree.js`, `causes.js`, `icons.js`,
  `population.js`, `inventions.js`, `regions.js` in that same directory.
- `explain/_manifest.js`: nine entries appended after the original entries.
- `scenes/_assets-histkit.js`: independent review frames 0–21, `explain:true`,
  24 fps, duration `22/24`. Every piece is fully built; each frame chooses a
  fixed sample time. Scrubbing a frame is independent of prior draws.
- `assets/histkit/showcase.json`: the frame numbers and descriptions, checked
  against the scene's `reviewFrames` list.
- `FACTS-HISTKIT.md`: default labels, dates, shapes, source basis and limitations.
- `scripts/check_histkit.cjs`, `scripts/check_histkit_layout.ps1`: offline checks.
  Timestamped receipts are retained under `assets/histkit/checks/`.

`explain/flat.js`, `explain/film.js`, the original pieces and other scenes are
unchanged. No kit changes were needed. This pack uses `FLAT.C`, `FLAT.label`,
`callout`, `ease`, `stagger`, `ring`, `spark`, paths and the existing ground.

## Shared drawing contract

```js
EXPLAIN.histTimeline.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: FLAT.seg(t, 0, 1.5), t,
  labels: true, highlight: 'indus', page: 0
});
```

Every piece is an IIFE exposing `EXPLAIN.<name>` and the identical object at
`EXPLAIN.pieces.<name>`. Load `_helpers.js` before the eight pieces; the manifest
already does this. No additional renderer, assets, font download or data loader
is required. Pieces draw foregrounds; the scene owns its ground and vignette.

| Option | Meaning |
|---|---|
| `V={ox,oy,s}` | Maps the authored 1280×720 design frame into the caller's canvas. Omit for identity. It scales labels as well as shapes. |
| `p=1` | Build progress, clamped to 0–1. At zero the piece draws nothing. Entrances fade/ease with stagger and slight overshoot. |
| `t=0` | Seconds; controls callout rings, moving route/causal emphasis and the press mechanism. It does not change historical dates or values. |
| `alpha=1` | Overall opacity, clamped to 0–1. At zero nothing is drawn. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A string id, an array of ids, or `{id: amount}`. Selects marks/features in coral. Structures otherwise use teal/blue; arrows and annotation use amber. |

All default text is 36 px or larger at `V.s=1`. Build-on marks may temporarily
scale slightly smaller. Timeline/data positions settle on their exact scale;
no numerical values are animated through fabricated counts. Secondary motion
is attention/emphasis, not changing territory, population or speed of history.

Calendar fields use **signed historical years**: `-1` means 1 BCE, `1` means
1 CE. **Never pass year zero.** `histkit.year(y)` returns the continuous coordinate
`y+1` for BCE and `y` for CE; invalid years return `null`. Thus 1 BCE to 1 CE is
one year, not two. `date`, `range` and `yearX` use the same convention. The
mathematical coordinate zero is internal and is never labelled “year 0”.

Bad numeric records, missing graph endpoints and paths with fewer than two
valid points are skipped. An empty valid dataset produces an empty-data label
where appropriate. Caller data is not sorted in place or mutated. Options must
be an object; data records must follow the documented schemas. Invalid color
overrides are not supported: this pack uses the established palette.

Layouts are authored, not automatic. Keep custom names short, provide line
arrays where supported, and page dense datasets. Supplying arbitrary long
labels, off-frame node coordinates or very large datasets requires a new review.
The built-in prose belongs to the built-in example: replace it for another topic.

## 1. Parallel civilisations — `EXPLAIN.histTimeline`

`draw(ctx,V,{data,domain,ticks,page,pageSize,title,...states})`.

- `data`: `{id,name,scope,start,end,approx}` records; built-ins exposed as `.data`.
- Default domain `[-3500,1600]`; `ticks` are historical years, never zero.
- Five rows per page (maximum), page 0 or 1 for the built-ins. Supplied order is
  retained to support grouping; vertical position is not a ranking.
- Names/scopes occupy x=56–480; bars occupy x=540–1190. Dates sit below each bar.
  Bars outside the domain are clipped; the written dates remain their full dates.
- Select a row using its id (`egypt`, `mesopotamia`, `indus`, `china`, `greece`,
  `rome`, `maya`, `persia`, `aksum`, `inca`).

Can show period overlaps on one linear calendar scale. Cannot turn “Egypt” or
“China” into a single culturally exhaustive lifespan, show changing borders,
or infer continuity/contacts from overlap. A small separate two-year inset
illustrates the BCE/CE transition; it is not placed on the large-scale axis.

Review frames **0–1**.

## 2. Extent and dynasty strips — `EXPLAIN.histRiseFall`

`draw(ctx,V,{mode:'extent',data,domain,max,ticks,cursor,title,unit,note,...states})`.

- `data`: `{id,year,value}`; defaults exposed as `.data`.
- Defaults: domain `[1,500]`, maximum `100`, `cursor=1`. Values outside 0–max
  and years outside the domain are omitted. Supply an appropriate range.
- `cursor` 0–1 reveals by elapsed position on the calendar axis, independently
  of build-on `p`. Lines are piecewise linear. Zero, midpoint and maximum ticks
  are explicit. A callout identifies the largest retained sample.
- **Default numbers are fictional relative extent**, not km², power, population,
  or a claim about a named empire. Supply sourced data and units for real use.

`draw(ctx,V,{mode:'dynasty',bands,domain,ticks,page,title,note,...states})`.

- `bands`: `{id,name,start,end,breaks?:[[start,end],...]}`; defaults in `.bands`.
- Default domain `[550,1300]`, three labels per page. Intervals preserve lengths,
  gaps and optional internal interruptions. Overlapping dynasties require
  separate calls/rows; this strip does not automatically stack them.
- `intervals(band)` exposes surviving intervals in **continuous calendar-axis
  coordinates**, after removing breaks; these are not formatted historical years.
- Defaults show Sui, Tang and Song, with the Tang interruption of 690–705 cut out.
  These are not a complete list of rulers or every contemporary dynasty.

Review frames **2–3**. Use `histTree` for personal succession rather than treating
an empire's extent curve as a dynasty/family tree.

## 3. Relationships — `EXPLAIN.histTree`

`draw(ctx,V,{nodes,unions,links,title,note,...states})`.

- `nodes`: `{id,name,x,y,w=190,h=88}`. `name` can be an array of lines.
- `unions`: `{id,partners:[personId,personId]}` explicitly represents marriage.
  Draws a double line; the midpoint is the origin for children of that union.
- `links`: `{id,from,to,type:'child'|'succession',via?:[[x,y],...]}`.
  Child links start at a person or union; targets are people. They use teal
  orthogonal lines. Succession uses a dashed amber arrow, separately from descent.
- Default data is exposed as `.nodes`, `.unions`, `.links`, with fictional names
  A–F. Highlight any node, union or link id. Unknown endpoints are ignored.

Can express multiple marriages, siblings, descent and a separate succession
sequence when explicitly authored. It does not infer marriage, biological
parentage, legitimacy, inheritance law, dates, gender or succession rights.
Same-generation partner positions are recommended; complex routing belongs
in explicit `via` points. No automatic multi-generation layout is claimed.

Review frame **4**.

## 4. Historical causes — `EXPLAIN.histCauses`

`draw(ctx,V,{nodes,edges,flow,title,subtitle,note,footer,...states})`.

- `nodes`: `{id,lines:[...],x,y,w,h}`.
- `edges`: `{id,from,to,points:[[x,y],...]}`. Both endpoint ids must exist.
- `flow=1` controls the strength of moving arrow emphasis; `0` stops the packets.
- Defaults exposed as `.nodes`, `.edges`. Highlight a node/edge id, such as
  `trigger`, `crisis`, `militarism`, `spark` or `escalation`.

The WWI example connects militarism, alliances, imperialism and nationalism to
the July Crisis and decisions. The assassination is a trigger. The graph is
qualitative: no causal weights, probabilities, automatic inevitability, equal
blame or exhaustive explanation. It is not an animation of physical signals.

Review frame **5**.

## 5. Ten icons — `EXPLAIN.histIcons`

`draw(ctx,V,{kind,x=640,y=380,size=340,phase,...states})`.

`size` is the nominal width of a 220-unit geometry box (the sword is intentionally
narrower). For a prop in another scene, use `labels:false`, `x`, `y`, `size`.
The ten kinds, metadata and feature anchors are in `.kinds` and `.library`.

| `kind` | Principal highlight ids | Review frame |
|---|---|---:|
| `pyramid` | `apex`, `face`, `courses` | 6 |
| `parthenon` | `pediment`, `columns`, `entablature`, `frieze`, `steps` | 7 |
| `colosseum` | `attic`, `arches` | 8 |
| `castle` | `battlements`, `gate`, `towers`, `wall` | 9 |
| `cathedral` | `rose`, `portal`, `spire`, `tower` | 10 |
| `pagoda` | `finial`, `eaves`, `storeys` | 11 |
| `ziggurat` | `shrine`, `stairs`, `platforms` | 12 |
| `scroll` | `roll`, `sheet`, `marks` | 13 |
| `sword` | `blade`, `guard`, `grip`, `pommel` | 14 |
| `press` | `screw`, `type`, `platen`, `frame` | 15 |

`phase` moves only the press platen between raised/lowered states. Without it,
`t` drives a slow cycle; no print production rate is implied. Other structures
remain still once built; their callout rings provide secondary motion. The
Parthenon has eight front columns; the Colosseum has three arcaded tiers and
an attic. The rest are identified types, not replicas or archaeological plans.

No materials, archaeological reconstruction confidence, exact scale or full
operating mechanism is inferred from these icons. See each on-screen note.

## 6. Population — `EXPLAIN.histPopulation`

`draw(ctx,V,{mode:'history',data,domain,max,ticks,callouts,title,note,...states})`.

- `data`: `{id,year,value,low?,high?,approx?}`, values in billions. Both bounds
  are required for a range and must contain `value`. Defaults exposed as `.data`.
- Default domain `[1,2022]`, max `8`. Records outside the axes are omitted.
- `callouts`: `{id,lx,ly,text,sub?}` for custom data. Built-in callouts are used
  only for the built-in dataset, avoiding incorrect labels on new datasets.
- `value:0.25` for 1 CE is **only the midpoint drawing anchor** of the selected
  rounded 0.2–0.3 range; no label claims that 250 million is a measured estimate.
- Linear calendar axis and straight milestone joins. No fit, extrapolation,
  annual estimates, population counter, or uncertainty over all intervening years.

`draw(ctx,V,{mode:'range',data,index=0,rangeMax=0.4,title,note,footer,...states})`
enlarges one range on a value axis. It is explicitly a selected estimate bracket,
not a statistical confidence interval or an exhaustive bound from every source.

Review frames **16–17**. The historical estimates and UN 2022 milestone basis
are separate and described in the fact ledger.

## 7. Inventions — `EXPLAIN.histInventions`

`draw(ctx,V,{data,page,pageSize,title,note,...states})`.

- `data`: `{id,name,detail,year,end?,approx?,dateLabel?}`; defaults in `.data`.
- Chronologically sorted without changing caller data, maximum five per page.
- Dates occupy x=55–330, leader dots x=365, name/detail x=430–1224.
  `dateLabel` is caller-owned wording (e.g. `1940s CE`), not an inferred date.
- Page 0: wheel, writing, Gutenberg, Newcomen, Watt. Page 1: telephone, flight,
  electronic computers, ARPANET, Web. Highlight the matching data id.

The vertical intervals are **not proportional to elapsed time**, prominently
marked. This avoids collapsing the modern inventions into an unreadable cluster.
Names describe milestones and contexts, not a universal priority or lone-inventor
claim. Computers are a decade and the Web is a multi-stage date range.

Review frames **18–19**.

## 8. Movement — `EXPLAIN.histRegions`

`draw(ctx,V,{regions,routes,kinds,flow,progress,title,...states})`.

- `regions`: `{id,name,points:[[x,y],...],label:[x,y]}`; closed schematic shapes.
- `routes`: `{id,kind,points,returnPoints?}`. `kind` is `trade`, `migration` or
  `campaign`. A trade return direction is drawn only with explicit `returnPoints`.
- `kinds` filters route types. `progress=1` controls path draw-on; `flow=1`
  controls moving emphasis. Both are 0–1. No trail is drawn beyond revealed path.
- Default data exposed as `.regions` and `.routes`. Ids `a`, `b`, `c` select
  regions; `trade`, `migration`, `campaign` select the example routes.

Fictional A/B/C regions, no geographic coordinates, projection or map data.
Migration is one-way in the example, trade has two explicitly drawn directions,
campaign is dashed coral. Directions, timing, volume and success cannot be
inferred for real events. The schematic disclaimer is an annotation and disappears with `labels:false`.

Review frames **20–21**.

## Validation and remaining review

Run `node scripts/check_histkit.cjs --report`. It executes the actual manifest
and all pieces in Node's VM against a strict Canvas API double, checks common
states, empty/custom/malformed datasets, BCE/CE arithmetic, dynasty gaps, state
restoration, data immutability and repeated/reversed draw-command identity.
Receipts include exact source hashes, protected-file hashes and text positions.

For a generated receipt, run:

```powershell
powershell -NoProfile -File scripts/check_histkit_layout.ps1 -Receipt assets/histkit/checks/contract-<timestamp>.json
```

This uses local Bahnschrift GDI+ font metrics to check text box overlaps and
frame margins. It does not draw the assets or produce frame images. Canvas
shaping, underlines, leader/shape intersections, compositing and perceived
balance still need Claude's actual rendered-frame review. No pixel determinism,
watched playback, artistic approval or publication readiness is claimed.

The most useful visual review targets are the dynasty gap/leader routing,
Colosseum tier silhouette, the four crowded modern population milestones and
all architectural feature leaders. No known missing method or runtime exception
remains in the exercised paths; real-browser execution is still unverified.

Operations were confined to this folder, with no copies, deletions or installs.
Before writing, a native disk-space check found 308,778,127,360 bytes free on C:;
the bounded planned additional allocation was 16 MiB (source plus small JSON
receipts), leaving over the required 50 GiB reserve. The external Workflow
helper was not accessed because the brief restricts all work to this folder.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. Rows, eras, rulers and routes retain their data IDs. Historical icons reuse names such as columns, arches, blade and screw across all painter passes and their feature callouts. Extent/population curves have their own reveal scopes.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.histIcons.draw(ctx, V, {p:1, parts:{'face':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/histkit/parts.json) and [review scene](../../scenes/_parts-histkit.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `histIcons:face`, `histRiseFall:extent`, `histRegions:a`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.


## How did the Black Death spread?

`histkitBlackDeath` is a 16-second Flow using the shared page kit, mover,
path sampling and arrival. Showcase frames 22, 23 and 24 show p=1, p=0 and p=0.5.
The four enlarged stations run east to west, from right to left without borders.
One token travels from a wild rodent through a flea and a person, via dotted
possible trade routes to a harbor, onto a ship in a fleet, then into towns.
The town panel gives three possible carriers equal drawing space and equal
travel time. Each chain has large distinct icons and a 42 px mover; its caption sits
beside it. The trade label is one two-line part above the dotted paths. Ships
start at least 35 px left of the harbor. The last beat emphasizes the estimated 30-60% band in coral.

Parts: title, stage, note, year; europe-name, sea-name, ports-name, asia-name;
trade-routes, trade-name, origin, harbor, fleet, carrier-ship; asia-date,
asia-place, ports-date, ports-place, constantinople-date, messina-date,
europe-date; italy-town, france-town, england-town, norway-town;
town-heading, debate; rat-route, human-route, cough-route; rat-label,
human-label, cough-label; toll-range, toll-name, toll-scale, toll-band,
scale-zero, scale-hundred, toll-qualifier. Tokens and arrival glows are transient.

A film can use the entire journey, isolate a station by part ID, or hold the
finished picture while explaining the uncertainties. Distances, clock speed,
icons and town sizes are schematic, and the toll is a range of estimates.


## How did the printing press work?

`histkitPrintingPress` is a 16-second Flow using `EXPLAIN.pageKit` directly
and the shared motion path sampler. Showcase frames 25, 26 and 27 hold p=1,
p=0 and p=0.5. Four 96-pixel metal blocks start in a divided case. Each
76-pixel glyph is mirrored. R, E, A and D travel into the bed from right to
left, leaving mirrored D A E R. A leather ink ball crosses the faces before
every press. The connected screw, bar, plate and paper come down and lift, and
the sheet turns over to show READ. A second copy uses the same standing type.
Then R steps back to the case, D crosses above the row and R returns to the
other end, leaving mirrored R A E D, and the same four blocks print DEAR.

Parts: title, stage, note; frame, type-case, type-name, bed; block-R,
block-E, block-A, block-D; ink-ball, screw, platen; pile-read, pile-dear;
sheet-1, sheet-2, sheet-3; copies-name, copies. The sheets and type persist from
the opening, so they stay selectable at rest and in transit.

A film can place the entire press, isolate a block, hide the annotations,
or hold the finished picture to explain reuse. The four-letter examples,
three sheets, front-facing type, visible transfer and single pull are
schematic, with no measured speed or output implied. The bottom note
shortens to "Schematic hand press. Example words." only with a wide fallback font.

## How did Roman aqueducts work?

`histkitAqueduct` is a 16-second Flow. It uses `EXPLAIN.pageKit` directly and
`EXPLAIN.motion.moverPoint` and `mover` for one bright patch of spring water.
Showcase frames 28, 29 and 30 show p=1, p=0 and p=0.5. The patch crosses
above three rows of arches. The small arches brighten in sequence. The same
patch crosses a distance break, runs along the floor of a cutaway tunnel
and passes behind the near edge of its rounded mouth. At the basin it splits
three ways. The bracket compares the basin water with the spring level.
The three marks and bracket stop at 13.7 seconds. The picture holds until 16.

Parts include title, stage, note, terrain, spring, spring-name, channel,
bottom-arches, middle-arches, top-arches, river, river-name, break, tunnel,
tunnel-name, basin, basin-name, pipe-1, pipe-2, pipe-3, level, level-name,
difference and difference-name. Only the moving trace is unowned.

A film scene can play the full cutaway, hold the crossing to contrast the
two waters, or isolate the level and bracket with the two endpoints.
Use `labels:false` to hide the title, stage and note. Keep the shortened
distance and exaggerated slope clear in narration or a caption. The arch
counts within rows and the three equal outlet marks are illustrative.
