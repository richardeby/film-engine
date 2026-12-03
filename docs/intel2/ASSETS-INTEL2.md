# Intelligence-history asset pack

Built in `intel2-lab`, 26 November 2026. Eight reusable pieces; no narrated film,
audio, browser session, installs or network access. Historical content is public and conceptual.

The pieces follow the existing `FLAT` palette, rounded paths, staggered build, slight overshoot,
callout leaders, energy glows and time-based secondary motion. All default instructional text
is at least 36 design pixels on a 1280×720 canvas. The kit and original pieces are unchanged.

## Loading and shared contract

`explain/_manifest.js` appends `_helpers.js`, then the eight files in this pack, after the original
entries. Each piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
`EXPLAIN.intel2` is the pack's shared helper namespace, not an extra teaching asset.

```js
const V = { ox: 0, oy: 0, s: 1 }; // identity for the 1280×720 design
EXPLAIN.intel2Timeline.draw(ctx, V, {
  p: FLAT.seg(t, 0, 2), t,
  labels: true,
  highlight: { venona: 1, u2: 0.5 }
});
```

Every `.draw(ctx, V, options)` supports:

| Option | Default | Meaning |
|---|---|---|
| `p` | `1` | Build 0–1, staggered across elements. Exactly 0 draws nothing. |
| `t` | `0` | Local seconds. Pure deterministic phase for rings, outline breathing and illustrative packets. No timers or retained playback state. |
| `labels` | `true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | none | An id string, array of ids, or `{id: 0..1}`. Coral emphasis; some components treat any positive amount as selected, while timeline rings use the amount continuously. |
| `alpha` | `1` | Whole-piece opacity, multiplied by the caller's current alpha. Exactly 0 draws nothing. |
| `V` | identity | `{ox,oy,s}` maps design coordinates to the caller's canvas. Use `FLAT.view(640,360,1)` for identity, **not** `FLAT.view(0,0,1)`. |

The pieces do not paint their own ground. The caller can compose them over `FLAT.ground` or another
scene. Coordinates, labels and line widths scale together. At reduced scale, text will be smaller
than 36 screen pixels. Default views were designed for the full frame.

`p`, `t`, alpha and scale have finite fallbacks. Unknown highlight ids are harmless. Empty data
arrays are allowed. Invalid graph edges are skipped. These are drawing APIs, not full schemas:
custom strings, coordinates, dates and historical claims remain the caller's responsibility.
Array limits keep the built-in layouts bounded; extra entries are intentionally not drawn.

## 1. Cold War timeline

File: `explain/pieces/intel2/timeline.js`.

```js
EXPLAIN.intel2Timeline.draw(ctx, V, { p: 1, t, highlight: ['venona', 'cuba'] });
```

Default events: WWII ends (1945); first Venona breaks (1946); U-2 shot down (1960);
Cuban photo evidence (1962); USSR dissolves (1991). Venona's 1943 start is explicitly noted.

Extra options: `start=1945`, `end=1992`, `events=EXPLAIN.intel2Timeline.EVENTS`, `title`, `subtitle`,
`note`. The end is the **exclusive boundary after the complete year 1991**, not a 1992 event.
Events have `{id, year, text, sub, lx, ly, side}`; up to six. Supply `lx,ly` callout slots for custom
events. `side` is `right` (text extends right) or `left` (extends left). Years outside the axis range
are clamped, so supply a range that contains the intended dates.

Highlight ids: `wwii`, `venona`, `u2`, `cuba`, `ussr`. The horizontal positions encode dates;
nearby markers alternate above/below the axis with short stems to stay distinguishable.
Undated-within-year events are placed at their year coordinate. Whole-year minor ticks are
unlabelled. Highlight rings breathe; no moving signal claims one historical event caused another.

Can show other dated histories with custom data. Cannot show a complete Cold War history, infer
causality, or automatically lay out a dense chronology. Labels are independently positioned so
the close 1945/1946 and 1960/1962 events remain legible.

## 2. Cambridge Five network

File: `explain/pieces/intel2/cambridge-five.js`.

```js
EXPLAIN.cambridgeFive.draw(ctx, V, {
  p: 1, t, defections: 1, highlight: ['burgess', 'maclean']
});
```

Extra options: `defections=1` (0–1 badge reveal), `nodes=NODES`, `hub='Soviet intelligence'`,
`title`, `subtitle`, `note`. `NODES` is exposed as `EXPLAIN.cambridgeFive.NODES`.
Up to five nodes: `{id, first, last, defection?}`. Each is a symbolic bust, not a portrait.

Highlight ids: `burgess`, `maclean`, `philby`, `blunt`, `cairncross`, `hub`.
Burgess and Maclean carry 1951 badges; Philby carries 1963. Badges mean defections to the USSR.
The unbadged names do not assert that they were inactive or uninvolved.

Can show a small affiliation network with different people and hub text; use `defections:0` to
omit the defection legend for unrelated topics. Cannot depict actual handler routes, a full
person-to-person contact graph, simultaneous service or a joint five-person operation. Edges
have no travelling packets, because they indicate affiliation rather than a delivery route.

## 3. Venona / one-time-pad reuse

File: `explain/pieces/intel2/venona.js`.

```js
EXPLAIN.venona.draw(ctx, V, { p: 1, t, mode: 'reused', reveal: 0.85, highlight: 'pad' });
EXPLAIN.venona.draw(ctx, V, { p: 1, t, mode: 'unique' });
```

Extra options: `mode='reused'` (`'unique'` for the control), `reveal=0.75` (0–1), `title`, `subtitle`.
Highlight ids: `messages`, `pad`, `reading`. Two illustrative ciphertext sheets lead through a
comparison of pad material to one partial-reading sheet. Matching pad patterns show the reuse
condition. Amber pulses mean conceptual analysis flow, not a network transmission.

The recovered fragments appear as `reveal` increases. Even `reveal:1` leaves gaps; this is not a
recovery percentage. Unique-pad mode **forces recovery to zero** regardless of `reveal`.
Its caption states the necessary random/secret/never-reused conditions.

Can explain the distinction between correct one-time-pad use and dangerous reuse in several
topics. Cannot decrypt anything, reconstruct Soviet messages, model codebooks, teach a practical
cryptanalytic procedure, or claim pad reuse alone makes every message readable. Pad patterns
are visible to the viewer for teaching; this does not assert analysts possessed those pads.

## 4. Midway evidence sequence

File: `explain/pieces/intel2/midway.js`.

```js
EXPLAIN.midway.draw(ctx, V, { p: 1, t, step: 3, highlight: 'confirm' });
```

Extra options: `step=3` (continuous 0–3), `steps=STEPS`, `title`, `subtitle`, `note`.
Up to four steps `{id, lines:[up to two strings], sub}`. `STEPS` is exposed.
Clockwise order: partial JN-25 recovery → Midway's unencrypted water-shortage story → intercepted
Japanese “AF” report → reinforced identification of AF as Midway.

Highlight ids: `partial`, `ruse`, `reply`, `confirm`. All card text is visible when fully built;
`step` indicates the current explanation stage and draws the preceding arrows. Fractional steps
draw the next connector proportionally. Earlier completed connectors carry illustrative pulses.

Can be reused for other four-step evidence chains. Cannot show the full cryptanalytic campaign,
battle tactics, a complete JN-25 break, or a literal transcript. Later cards in an early-step
still remain visible as context; only connector completion is staged.

## 5. Reconnaissance assemblies

File: `explain/pieces/intel2/reconnaissance.js`.

```js
EXPLAIN.reconnaissance.draw(ctx, V, { p: 1, t, mode: 'u2', exposure: 1 });
EXPLAIN.reconnaissance.draw(ctx, V, { p: 1, t, mode: 'corona', returnProgress: 1 });
```

Extra options: `mode='u2'`, `exposure=1` (0–1), `returnProgress=1` (0–1), `title`, `subtitle`.
U-2 ids: `wings`, `camera`, `film`. CORONA ids: `satellite`, `capsule`, `recovery`.

U-2: schematic plan-view long-wing aircraft, an underside camera marker, a symbolic photographic
footprint and a film strip. `exposure` draws the footprint border. The amber arrow denotes
recording imagery on film, **not** a radio/downlink path.

CORONA: camera vehicle → released film capsule → parachute/mid-air recovery station.
`returnProgress` moves the middle capsule along the release segment. The last station repeats
the capsule at a later stage in the sequence. `t` animates callout rings; it does not independently
advance recovery. The drawing is a deliberately simpler sequence, not an orbital-flight simulation.

`airplane(ctx,x,y,scale,longWings)` and `capsule(ctx,x,y,scale)` are exposed for composition. They
draw the same simplified shapes, without built-in labels or build state; use the main `.draw`
for the full asset contract.

Can explain photographic reconnaissance and physical film return. Cannot supply engineering
dimensions, accurate attitude/orbit geometry, a specific CORONA version, exact recovery-aircraft
details, geography, resolutions, routes, altitudes or speeds. There are no solar panels on the
symbolic early CORONA vehicle. The drawn canopy/capsule/pickup line is a schematic of recovery,
not an engineering illustration of the snagging equipment. Alternative water recovery is not drawn.

## 6. Ames and Hanssen public timelines

File: `explain/pieces/intel2/agent-timeline.js`.

```js
EXPLAIN.agentTimeline.draw(ctx, V, { p: 1, t, person: 'ames', highlight: 'arrest' });
EXPLAIN.agentTimeline.draw(ctx, V, { p: 1, t, person: 'hanssen', highlight: 'plea' });
```

Extra options: `person='ames'`, `data`, `title`, `subtitle`, `note`.
`EXPLAIN.agentTimeline.CASES` exposes the two presets. `data` replaces a preset with
`{title,subtitle,start,end,events}` using the timeline event schema above.
Highlight ids: `began`, `arrest`, `plea`.

Ames: 1985 first spying; 21 February 1994 arrest; 28 April 1994 guilty plea.
Hanssen: 1979 first spying; 18 February 2001 arrest; 6 July 2001 guilty plea.
The axis is date-proportional. Arrest and plea markers have vertically separated circles because
those events are close together. The long line is an axis, **not a claim of uninterrupted spying**.

Can show other public biographies. Cannot show tradecraft, recruitment instructions, a detailed
counterintelligence investigation or a complete service history. The requested “double agents”
are presented more precisely as insiders who spied for an adversary; these assets do not depict
controlled double-agent operations. The caption makes that distinction on screen.

## 7. SIGINT basics

File: `explain/pieces/intel2/sigint.js`.

```js
EXPLAIN.sigint.draw(ctx, V, { p: 1, t, mode: 'direction', highlight: 'a' });
EXPLAIN.sigint.draw(ctx, V, { p: 1, t, mode: 'traffic', highlight: 'd' });
```

Extra options: `mode='direction'`, `source=[640,330]`, `receivers=RECEIVERS`, `nodes=NODES`,
`edges=EDGES`, `title`, `subtitle`, `note`. Preset arrays and `bearing(receiver,source)` are exposed.

Direction: up to three receivers `{id,x,y,lx,ly,text}`; their straight bearing lines intersect at
`source`. Highlight `a`,`b`,`c`,`source`. A faint ellipse is explicitly illustrative uncertainty;
there is no precision, confidence or range inference. The grid has no geographic coordinates.
Can reuse the geometry for an introductory bearing-intersection diagram. Cannot locate a real
transmitter, model propagation/multipath, resolve front/back ambiguity, or calculate an error ellipse.

Traffic: up to six nodes `{id,x,y,label}` and twelve directed edges `{from,to,count}`. Default ids
`a`–`e`; select an edge with e.g. `'a:c'`. Line width and illustrative packet rate increase with
count, clamped to 1–12. No numerical counts are printed. The label “Connected node” points to a
node with the largest number of drawn incident edges (not necessarily the largest traffic volume).
Can show synthetic communication patterns and other small directed networks. Cannot recover
message text, identify actual people, infer intention, or estimate real communication volume.

## 8. Defensive cyber kill chain

File: `explain/pieces/intel2/kill-chain.js`.

```js
EXPLAIN.killChain.draw(ctx, V, { p: 1, t, active: 2 });
EXPLAIN.killChain.draw(ctx, V, { p: 1, t, active: 2, blockedAt: 3 });
```

Extra options: `active=2` (zero-based 0–6), `blockedAt=null` (zero-based 1–6, interrupt **before**
that stage), `stages=STAGES`, `title`, `subtitle`, `note`. Up to seven `{id,lines:[up to three strings]}`.
`EXPLAIN.killChain.STAGES` exposes the canonical order.

Ids/order: `recon` Reconnaissance; `weapon` Weaponization; `delivery` Delivery; `exploit`
Exploitation; `install` Installation; `c2` Command and Control; `objectives` Actions on Objectives.
Numbers run left-to-right on the top row, then right-to-left on the bottom row, connected by arrows.

`active` selects the current stage and permits one illustrative packet on its outgoing connector.
`blockedAt:3` places a coral shield between Delivery (index 2) and Exploitation (index 3).
Later stages remain readable in muted styling; no downstream packet is drawn. This is a conceptual
interruption opportunity, not proof a particular defense blocks a particular attack.

Can be reused as a small ordered process with custom stages. Cannot cover all attack patterns or
serve as an operational procedure, security guarantee, or replacement for a broader defensive model.
The screen notes that real attacks can skip or repeat stages. No offensive implementation is included.

## Showcase and verification

`scenes/_assets-intel2.js`: `explain:true`, `fps:24`, `duration:15/24`. It is a **review page**:
frame 0–14 selects a different still, with `p:1`, labels on and fixed local `t:2.4`.
`assets/intel2/showcase.json` names every frame. This is not a half-second educational movie;
render individual frames for Claude's review. Neither file needs external imagery or JSON loading
at draw time. The JSON is a review index only.

| Frames | Asset state |
|---|---|
| 0 | Cold War timeline; three central intelligence events highlighted |
| 1–2 | Cambridge Five; 1951 pair, then Philby highlighted |
| 3–4 | Reused-pad partial reading; fresh-pad control |
| 5–6 | Midway ruse stage; completed confirmation chain |
| 7–8 | U-2 exposure; CORONA film-return sequence |
| 9–10 | Ames; Hanssen |
| 11–12 | Direction finding; traffic analysis |
| 13–14 | Seven-stage model; interruption before Exploitation |

Run the dependency-free offline check:

```text
node scripts/check_intel2.cjs
```

The checker loads **the actual manifest, original modules and new scene** in a Node VM. A strict
Canvas command recorder rejects unknown methods/properties, non-finite arguments, invalid radii,
unbalanced context saves and leaked state. It exercises build, time, label suppression, opacity,
highlight variants, custom data, finite fallbacks, subtype/phase states and independent command
repeatability. It checks that the three bearings actually cross the source and that unique-pad
mode cannot reveal recovered fragments. It also tests all 15 showcase text layouts using
estimated font advances, and compares protected-file hashes from `assets/intel2/baseline.json`.

Each run saves a separate `assets/intel2/check-<UTC timestamp>.json`; failures would remain beside
later runs. Baseline hashes are identity evidence, not visual or historical acceptance.

**Not established:** raster rendering, actual installed-font metrics, screenshot quality, watched
animation, browser pixel determinism, or source-page verification. The brief prohibits browsing and
rendering here. Claude should render all 15 frames, paying particular attention to leaders crossing
structures, crowded event markers, the U-2 camera/terrain teaching abstraction, and the CORONA
recovery silhouette. No known throwing path was found in the executed cases; arbitrary malformed
custom data or a missing script dependency is outside that assurance.

`FACTS-INTEL2.md` is the claim/simplification ledger and lists the bibliography for editorial checking.
No changes to `FLAT` or `film.js` were needed, so there is no kit-change request.

## Storage and scope

No workspace copy or backup tree was made. A local free-space check reserved 50 GiB against a
16 MiB bound for new source, records and checks. The external Workflow helper was outside the
explicitly permitted folder, so it was not accessed. The local check and original-file hashes are
recorded in `assets/intel2/baseline.json`. Everything written for this task is inside this folder;
there are no downloads, generated media, package installs or caches to clean up.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. Timelines use event IDs; chains use stage IDs; reconnaissance exposes aircraft, exposure, film, satellite, capsule and recovery. Callouts are fragments of their identified feature.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.reconnaissance.draw(ctx, V, {p:1, parts:{'aircraft':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/intel2/parts.json) and [review scene](../../scenes/_parts-intel2.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `reconnaissance:aircraft`, `sigint:source`, `killChain:delivery`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
