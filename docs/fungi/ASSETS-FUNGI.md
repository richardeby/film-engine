# Fungi: reusable explainer assets

Built 26 November 2026 inside `fungi-lab`. Nine pieces cover all nine requested
topics. They are reusable diagrams with native movable parts, **not narrated
videos**. The review scenes contain discrete stills, not a playback sequence.
No pixels were rendered here. Claude's visual review remains pending.

Read [FACTS-FUNGI.md](FACTS-FUNGI.md) before teaching from these diagrams.
Every mushroom drawing is schematic and unsuitable for identifying food.

## Load and common call

The ten new scripts are appended to `explain/_manifest.js`, helper first.
Dependencies are only `FLAT`, `film.js` and `EXPLAIN.parts`. No other pack is
called, including the older `EXPLAIN.fungus` in bio2. The shared kit is unchanged.

```js
EXPLAIN.fungiOverview.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1, t: 2.25, labels: true, highlight: 'mycelium'
});
```

Every API also appears at `EXPLAIN.pieces.<name>`. Public draw signatures are
`draw(ctx, V, options = {})`. The helpers live only at `EXPLAIN.fungiKit`.

| Input | Contract |
|---|---|
| `V` | Optional `{ox:0, oy:0, s:1}`; 1280 × 720 design space. Geometry and fonts scale together. Finite positive scale; nonpositive scale draws nothing. Invalid numbers fall back to defaults. |
| `p` | Build 0–1, default 1. Fades shapes/text and draws paths on. It is presentation progress, not elapsed biological development. At zero no ink appears unless a part has an independent build. |
| `t` | Finite seconds, default 0. Direction dots, drifting spores/gas marks or attention pulses. No real rates, accumulated state, randomness, timers or asynchronous drawing. |
| `alpha` | Global opacity multiplier 0–1, default 1. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact semantic part ID, an array of IDs, or `{id:0..1}`. Native colour paths include ancestor matching, e.g. `mycelium` accents its hyphae. Prefer `parts[id].highlight` for arbitrary individual parts, including labels. |
| `parts`, `only`, `except` | The complete [PARTS.md](../../PARTS.md) contract. Parent filters and transforms include children. Independent progress/highlight is resolved inside the part. Child translations remain final screen pixels under parent scale. |

Main teaching labels are 36 design px minimum, headings 46 px, warning emphasis
44–50 px. An identity view is the reviewed layout. Fonts, clipping and collisions
still require browser review. Smaller views reduce font size proportionally.
The parts kit's diagnostic ID overlay uses its existing smaller debug font.

There is no root progress fade enclosing children. Every semantic scope is
traversed, and its own paint resolves progress; this permits a nucleus, gill,
caption or individual hypha to build while the overall piece has `p:0`.
All drawing preserves the caller's canvas state. Captures may execute the
source twice; all functions are deterministic and free of drawing side effects.

## Assets, states and limits

Paths below are relative to `explain/pieces/fungi/`. All pieces include
`title/{heading,subtitle}` and `qualification/{line-1,line-2}`.
The check receipt contains the full captured inventory, including label children.

| File / call | Options and review frames | Meaningful parts | What it can and cannot show |
|---|---|---|---|
| `overview.js` — `EXPLAIN.fungiOverview.draw(ctx,V,o)` | Common inputs; showcase 0. `t` pulses a magnification attention outline. | `substrate`, `mycelium/{hypha-main,hypha-0..4,caption}`, `connection`, `fruiting-body/{stipe,gills,cap,caption}`, `kingdom`, `hypha/{wall,septa,nuclei,label,detail}`, `attention`. | A mushroom as part of a fungus, hypha versus network, and a nucleus-containing hyphal cutaway. Cannot imply all fungi have mushrooms or septa, or show a complete classification tree. Enlarged inset has no physical scale. |
| `anatomy.js` — `EXPLAIN.fungiAnatomy.draw(ctx,V,o)` | `ring:true`, `volva:true`; only literal `false` removes each. Frames 1–2 show present and absent. `t` pulses a decorative base mark. | `mushroom/{stipe,volva,gills,cap,ring}`; each present structure owns its leader/label. `attention`. | One gilled form. Ring/volva are optional veil remnants. Cannot identify species or edibility. Ring/volva parts are absent when disabled. |
| `life-cycle.js` — `EXPLAIN.fungiLifeCycle.draw(ctx,V,o)` | Common inputs; frames 3–4, overview and hypha/mycelium emphasis. `t` drifts spore marks and moves arrow dots. | `spores/{spore-0..5,label}`, `hyphae/{hypha-main,hypha-0..4,caption}`, `mycelium/{hypha-main,hypha-0..4,caption}`, `fruiting-body/{stipe,gills,cap,caption}`, `germination`, `growth`, `fruiting`, `release`. | Gross sequence for a mushroom-forming fungus. Mating, nuclear states, meiosis and species differences are explicitly omitted. Does not model a universal fungal cycle or elapsed growth time. |
| `decomposition.js` — `EXPLAIN.fungiDecomposition.draw(ctx,V,o)` | Common inputs; frame 5. `t` animates selected material routes. | `litter`, `fungus/{hypha-main,hypha-0..4,caption}`, `enzymes`, `dissolved-food/{molecule-0..3,label}`, `breakdown`, `uptake`, `soil`, `mineral-return`, `plant/{roots,trunk,canopy,caption}`, `root-uptake`, `litter-return`. | External digestion and absorption; mineral recycling, plant uptake and litter return. Does not model masses, chemical species, carbon budgets, all decomposers or energy recycling. |
| `mycorrhiza.js` — `EXPLAIN.fungiMycorrhiza.draw(ctx,V,o)` | `mode:'exchange'` (default) or `'network'`; unknown mode falls back to exchange. Frames 6–7. | `ground`, `plant-a/{roots,trunk,canopy}`, optional `plant-b/*`, `fungus/{hypha-main,hypha-0..4,caption}`, `root-contact`, `carbon`, `nutrients`, `evidence`. `carbon`/`nutrients` only in exchange mode. | Root–fungus exchange and the possibility of connected roots. Network mode visibly marks “wood wide web” claims as contested. No tree-to-tree transport/message animation, purposeful gifting, universal benefit, resource quantity or specific mycorrhizal interface. |
| `lichen.js` — `EXPLAIN.fungiLichen.draw(ctx,V,o)` | Common inputs; frame 8. `t` moves a light-direction dot. | `thallus/{upper-cortex,photobionts/cell-0..5,medulla,lower-cortex,rhizines}`, owned layer labels, `light`. | A layered foliose lichen with green algal photobionts. Cannot represent all lichen forms or the full microbial community. The fungal partner supplies structure/shelter; photosynthetic partner supplies sugars. |
| `yeast.js` — `EXPLAIN.fungiYeast.draw(ctx,V,o)` | `bud:0..1`, default `.6`; frames 9–10 use `.25` and `.85`. `t` moves symbolic gas bubbles. Bud size is explicit and independent of `t`. | `yeast/{bud,wall,nucleus,vacuole,label}`, `glucose`, `fermentation`, `ethanol`, `carbon-dioxide/bubble-0..2`, `to-co2`, `to-ethanol`. | Bud growth plus the selected net products of alcoholic fermentation. The attached bud remains connected as it grows. At `bud:0` its scope remains but has no paint. Nuclear division/separation, ATP yield, concentrations and rates are omitted. No brewing recipe. |
| `penicillin.js` — `EXPLAIN.fungiPenicillin.draw(ctx,V,o)` | Common inputs; frame 11. `t` pulses the inhibition boundary, not bacterial death. | `dish/{agar,inhibition-zone,mould,bacteria/colony-0..17}`, inhibition-zone caption, `history/{year,name,effect-1,effect-2,development}`. | Fleming's 1928 observation and a conceptual region without susceptible bacterial growth. Not a reconstruction, susceptibility measurement, culture method or assertion that all moulds produce penicillin. Development into medicine happened later. |
| `warning.js` — `EXPLAIN.fungiWarning.draw(ctx,V,o)` | Common inputs; frame 12. `t` gently pulses the warning symbol. | `warning-symbol`, `example/{stipe,volva,gills,cap,ring}`, `message/{never,wild,pictures,apps}`, `expert/{line-1,line-2}`. | Explicit death-cap danger and a strong prohibition against eating a wild mushroom identified from pictures. No edible comparison, field checklist, diagnostic colour or inference of safety. In-person expert examination is required for identification. |

## Native parts examples

```js
const P = EXPLAIN.parts, V = {ox:0, oy:0, s:1};
const parts = P.capture(c =>
  EXPLAIN.fungiAnatomy.draw(c, V, {p:1, labels:false})
);
// Exactly one real component, built independently from a zero-built piece.
EXPLAIN.fungiAnatomy.draw(ctx, V, {
  p:0, labels:false, only:['mushroom/gills'],
  parts:{'mushroom/gills':{p:1, dx:240, dy:-40, scale:1.4, highlight:1}}
});
// A full parent owns all the anatomical children and their labels.
EXPLAIN.fungiLichen.draw(ctx, V, {
  p:1, labels:true,
  parts:{thallus:{dx:30, scale:.9}, 'thallus/photobionts':{highlight:1}}
});
```

`EXPLAIN.motion` can use these IDs with its native part descriptors. The pack
does not call layer-dependent motion APIs, so its offline review scenes need no
DOM canvas, OffscreenCanvas or cached bitmap. Most part outlines are measured
envelopes. Mushroom caps have authored spline outlines. Labels can expand a
parent's bounds; `labels:false` removes anatomical callouts but retains content text. Select the exact shape scope when a structure-only outline is needed.

## Review fixtures

- `scenes/_assets-fungi.js` and `assets/fungi/showcase.json`: **13 stills**,
  frames 0–12, 24 fps, duration `13/24`. One piece/state per frame; subject time
  frozen at `2.25`. These are not a motion montage or a narrated film.
- `scenes/_parts-fungi.js` and `assets/fungi/parts.json`: **9 stills**,
  frames 0–8, 24 fps, duration `9/24`. Anatomy, lichen, yeast, in that order;
  each has outlined (`EXPLAIN.parts.debug`), exploded, and pulled-out states.
  Outlined states retain labels. Exploded/pulled-out geometry hides teaching
  labels to avoid moving callout lines across the page. Display captions name
  the selected gills, algal cells and bud. Disassembly is explicitly artificial.

## Verification and preservation

Run with **new tags**, preserving old receipts:

```text
node scripts/check_fungi.cjs <unique-tag>
node --expose-internals scripts/merge_audit.cjs fungi-<unique-tag>
node scripts/merge_trace.cjs fungi-<unique-tag>
```

The focused checks cover finite canvas inputs, scope ownership, closed capture
paths, default/optional states, every individual part building from `p:0`,
empty selection, labels off, parent exclusions, hidden parts, highlights,
actual painted translation, scale/rotation/opacity, child translation under a
scaled parent, label ownership, input immutability, frame order and fresh-load
determinism. Layout assertions use mock font metrics, not browser glyphs.

`BASELINE.json` hashes all 1,718 pre-existing regular files except the live Codex
JSONL log. Only **two existing files** change: the manifest (ten appended entries)
and `scripts/merge_trace.cjs` (new-pack support). That trace extension reports new
frames separately, continues every old baseline comparison, rejects missing old
frames and missing frames inside old packs, and tests shuffled load order.
It never fabricates a historical fungi trace. The baseline trace run before
registration is retained as `review/merge-trace-fungi-before.json`.

Byte-identical originals of the two changed files are retained in
`source-before/`, checked by SHA-256 and by reading them back. No workspace copy,
deletion, network transfer or install was performed. Existing scenes, other packs,
shared kit and prior receipts are unchanged. New total writes were bounded at
25 MiB against the 50 GiB reserve; the external Workflow helper could not be used
under the user's folder-only instruction. See the baseline and completion records.

The first focused receipt remains a failure: 81/82, solely the detected line
ending beside the manifest insertion. The exact original line ending was restored;
the later receipt is a separate run. No failure was overwritten or relabelled.

See [REVIEW.md](REVIEW.md) for final check totals and the review handoff.
No known render-time exception remains under tested calls. Real font appearance,
layer overlap, leaders, colours, educational clarity and watched motion remain
unverified until Claude renders the exact files.
