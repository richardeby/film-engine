# World building assets

Nine reusable assets, all clearly fictional. These are teaching pieces and review stills, not a narrated film. Everything was authored offline inside `worlds-lab`. No real map data, outside files, network, packages, images or browser automation were used.

Load `explain/_manifest.js`. It appends the worlds helper and nine pieces after the original 493 entries. Each piece is available at both `EXPLAIN.worldsName` and `EXPLAIN.pieces.worldsName`. Dependencies are the existing `FLAT`, `film.js` and `parts.js`, then `explain/pieces/worlds/_helpers.js` (`EXPLAIN.worldsKit`). **No other pack is called.** The existing kit and all earlier pieces/scenes are unchanged.

## Common call and states

```js
EXPLAIN.worldsContinent.draw(ctx, {ox:0, oy:0, s:1}, {
  seed:731, p:1, t:2.4, alpha:1, labels:true,
  parts:{'land/mountains':{highlight:1}}
});
```

All nine use `draw(ctx,V,o)`. `V` maps a 1280×720 local artboard; omitted view components default to identity. `p` builds from zero to one; `t` is seconds and controls symbolic reading cues, not measured travel speed. `alpha` is opacity; `labels:false` keeps names, card bodies and depicted content; titles, notes, qualifications and the fictional notice hide. When composing unlabeled geometry, supply a fictional-context label in the enclosing scene.

`highlight` accepts a local semantic token, array of tokens, or strength map, for example `highlight:'mountains'`. Use `parts[exactCapturedId].highlight` for unambiguous nested selection. All part transforms and filters from [PARTS.md](../../PARTS.md) work: `only`, `except`, `hide`, `p`, `alpha`, `dx`, `dy`, `scale`, `rotate`, `origin`, `highlight`. Progress and highlight are resolved inside every scope. No parent progress fade gates an independently built child. Children follow their actual containing object; graph connections stay separate from the objects they connect.

Piece paint preserves caller canvas state. There is no opaque full-frame background; review scenes use `FLAT.ground`. Randomness is seeded and regenerated locally. Drawing does not mutate the supplied options or retain frame history. Numeric `p`/`alpha` clamp; nonfinite numeric inputs use defaults; view scale is at least .001. Unsupported enum values use the documented default. Malformed arbitrary objects are outside the contract.

Text uses kit fonts and palette, 36 px body and 48 px titles at identity view. Custom text supports explicit newlines and ellipsizes overlong lines instead of shrinking below 36 px. Keep custom text concise and review it at the final scale. Default/review copy passes the offline no-ellipsis and frame-bounds checks; actual font appearance is still unverified.

## The nine pieces

| Asset / source | Options and additional API | Main parts | State and scope |
| --- | --- | --- | --- |
| `worldsContinent` / `continent.js` | `seed:731`; `model({seed})` returns seed, coast, center, mountains, rivers, `elevation(point)`, `point(angle,u)` | `ocean`; `land/coast`; `land/mountains/peak-1`…`peak-6`; `land/rivers/west`, `east`, `south`; `legend/{seed,coast,highlands,rivers,north,scale}` | Implemented and checked. Noise changes the coast; three rivers run downhill on a synthetic dome. `t` moves downstream dots. This is a single star-shaped continent/island, with no bays that overhang a radial ray, islands, lakes, deltas, erosion or tectonic simulation. |
| `worldsClimate` / `climate.js` | `seed:731`, `wind:'eastward'` or `'westward'`; `model(o)` returns terrain, normalized wind and biome polygons | `biomes/{cool,wet,steppe,scrub}`, `coast`, `ridge/peak-1`…`peak-6`, `latitude/{north,middle,south}`, `wind`, `rain`, `key` | Implemented and checked. Uses the same seeded coastline and mountain markers. Reversal swaps the wet side and dry side. Precomputed polygon fragments can move outside the original map; no canvas clip traps them. Latitude bands and a side-of-ridge moisture rule are explicit simplifications, not climate forecasts or a full biome model. |
| `worldsCultures` / `cultures.js` | `groups:[{id,name,value,ritual,taboo}]`, maximum two groups; defaults exported as `.groups` | `wellkeepers` and `pass-guild`, each owning `name`, `value`, `ritual`, `taboo`, `value-ritual`, `ritual-taboo`; each card owns `heading` and `body` | Implemented and checked. Values, rituals and taboos form linked sets. `t` moves reading cues. Groups are institutions with fictional norms, not an assertion that everyone in a population thinks alike. IDs must match `[a-z][a-z0-9-]*`, be unique, and not be `title` or `note`; invalid records are skipped. Body copy should be at most two short lines. |
| `worldsEconomies` / `economies.js` | `blocked:false` or `true` | `barrier/{north,south}`, `resources/{grain,ore}`, `routes/{grain,tools,coast}`, `gate/{label,status}` | Implemented and checked. Open: grain east, tools west through the pass. Blocked: main-route motion stops; the undirected coastal detour becomes active. Route drawings are geographic schematics, not a map overlay, least-cost solution, capacity, price or volume model. |
| `worldsPolitics` / `politics.js` | `dispute:false` or `true` | `council`, `guild`, `watch`, `appoints`, `funds`, `bargain` | Implemented and checked. Separates law, credit and gate control; a dashed bargain can become a dispute. Equal cards do not measure total power. Connections express specified institutional relations, not a prediction of political outcomes. |
| `worldsHistory` / `history.js` | `cursor:0..1` (otherwise `t` animates a reading cursor); `events:[{id,year,title,detail}]`; `domain:[0,120]`; `.events`, `.model(o)` | `axis/unit`, `founding`, `charter`, `closure`, `accord`, each event owning `date`, `title`, `detail`; `cursor` | Implemented and checked. Dates are positioned linearly, including fictional year zero. Up to four valid unique-ID events are selected, then sorted. Invalid/out-of-domain records are skipped. IDs `axis`, `cursor`, `title`, `note` are reserved. A bad domain falls back to `[0,120]`. Caller must separate custom dates and labels; no automatic collision layout. All events remain visible: the cursor is a reading aid, not a historical reveal. |
| `worldsSystems` / `systems.js` | `mode:'magic'` or `'technology'`; `attempt:'valid'` or `'limit'`; defaults exported as `.modes` | `rule`, `cost`, `limit`, `example`, `rule-example`; cards own `heading/body` | Implemented and checked. Two authored examples demonstrate constraints. An allowed attempt or a blocked attempt can be selected independently of `p`. No arbitrary rule interpreter, combat balance, physics solver or engineering design. |
| `worldsLanguages` / `languages.js` | `mode:'sound'` or `'meaning'` | `concept`, `mapping`, `script/{caption,glyph-1}`, `caution/{distinction,scope}` | Implemented and checked. An original mark illustrates a sound-unit mapping or a meaning mapping. No complete language/script is generated. The `t` cue is a mapping-reading aid, not a chronology of writing. |
| `worldsConsistency` / `consistency.js` | `focus:'trade'`, `'water'`, or `'messages'`; `conflict:false` or `true`; defaults exported as `.cases` | Eight domain nodes, `links/<domain>`, `check/{heading,body}`, `repair` | Implemented and checked. Connects geography, climate, culture, economy, politics, history, system and language to one authored dependency question. A contradiction and suggested repair can be shown. It does not analyze or prove consistency of user lore. |

Every piece also owns `title/{name,fiction}` and `note`. Exact captures with boxes, paths and parents are in `review/worlds-check-final.json`. Capture the **actual** state/view before choreography; labels and custom records change geometry. IDs denote semantic identity and remain stable across time/build fractions. Pieces with empty custom data still show their title/note or timeline axis.

## Independent part examples

```js
const V={ox:0,oy:0,s:1};
// A child builds even when the whole asset is at zero.
EXPLAIN.worldsCultures.draw(ctx,V,{
  p:0,only:['wellkeepers/ritual'],
  parts:{'wellkeepers/ritual':{p:1,dx:80,dy:-30,highlight:1}}
});

const parts=EXPLAIN.parts.capture(c=>
  EXPLAIN.worldsContinent.draw(c,V,{seed:731,p:1,t:2.4})
);
EXPLAIN.parts.debug(ctx,parts);

// Compatible with the existing motion adapter (not required by the stills).
const crystalRule={
  id:'rule',base:{mode:'magic',p:1,t:2.4,labels:true},
  draw:(c,o)=>EXPLAIN.worldsSystems.draw(c,V,o)
};
// EXPLAIN.motion.pullOutPart(ctx,progress,{...crystalRule,
//   to:{x:850,y:360,scale:1.3},shadow:false});
```

The review scenes demonstrate the native `only`/`except` pull-out recipe directly, requiring no raster compositing layers. A parent pull-out carries its labels. An individual river is a sibling of the other rivers, and a culture's cards are children of that culture rather than children of a connecting arrow.

## Review files

- [Showcase](../../scenes/_assets-worlds.js): 18 stills, two per asset; exact labels in [showcase.json](../../assets/worlds/showcase.json). `explain:true`, `fps:24`, `duration:18/24`.
- [Parts](../../scenes/_parts-worlds.js): nine stills, outlined/exploded/pulled out for continent, cultures and consistency; [parts.json](../../assets/worlds/parts.json). `duration:9/24`. Overview art is scaled to .94 so the review header does not cover the asset title. Diagnostic IDs use the shared kit's debug formatting; the left context in a pull-out is intentionally a thumbnail.
- [Facts](FACTS-WORLDS.md): claim basis, authored lore, simplifications and exact visible-label inventory.
- [Kit requests](KIT-REQUESTS.md): no required kit changes.

These durations index stills; do not play them as an explainer video. There is no narration, generated soundtrack or audio cue list.

## Verification and remaining review

`node scripts/worlds_check.cjs <fresh-tag>` exercises ownership, closed finite paths, per-part progress/highlight/filtering, real paint displacement under scaled/rotated ancestors, zero-build/zero-alpha/labels-off, deterministic random frame access, all review frames, all enum states, seeded drainage and climate polygon coverage. Tests use the existing strict Canvas mock with approximate metrics. It also verifies original source hashes and namespace/manifest expectations.

`node --expose-internals scripts/merge_audit.cjs worlds-final` reports no overwrites, added globals or load errors. `node scripts/merge_trace.cjs worlds-final` retains checks for every old baseline frame and explicitly distinguishes new frames. Its small extension permits new packs with no historical trace; it still rejects a missing old frame and checks new frames in both reordered loads. This does not manufacture a historical baseline for worlds.

**Browser rendering and visual approval are pending.** Check actual font widths; highland/river separation; coastline and biome fill edges; mountain and latitude overlays; rain readability; route and faction labels; and all exploded/pulled-out compositions. No unsupported Canvas API or runtime throw is known from the covered calls. Actual font fallback, antialiasing and debug-outline clutter cannot be certified by Node.
