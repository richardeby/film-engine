# Maps: reusable assets from real data

This pack adds seven `map*` APIs and `EXPLAIN.mapsKit` to the existing flat kit. It contains assets and a 13-frame still-review scene, not a film. All work stays in this folder; no network, installs, browser, or app-control tools were used here. The [round-1 review](fix-round-1.md) reports all 13 frames rendered without errors and looked good, and all 40 city coordinates checked within about 0.01°. It identified one Natural Earth I polynomial error, now corrected to x powers 0, 2, 4, 10, 12; formula and citation are in [FACTS-MAPS.md](FACTS-MAPS.md). That visual review predates this correction.

## Load and coordinate contract

The eleven new files are appended to [explain/_manifest.js](explain/_manifest.js). The order is helpers, both data files, cities, projections, world, globe, routes, places, country, locator. Each public API is available through both `EXPLAIN.mapName` and `EXPLAIN.pieces.mapName`. Nothing changes the shared kit, renderer, other pieces, or existing scenes.

Coordinates are `[longitude, latitude]` in degrees, east/north positive. Geographic points must be in ±180° longitude and ±90° latitude. Map views use **projected radians**, not the usual identity design-space view: `{ox, oy, s}` maps projected `[x,y]` to `[ox+x*s, oy+y*s]`. For a globe, `ox/oy` are the centre and `s` is its screen radius. Omit `V` to fit automatically. `rect:[x,y,width,height]` is a screen-pixel viewport; default `[48,154,1184,478]` leaves room for headings and a footer.

Common draw states are `p:1` (build), `t:0` (caller seconds), `alpha:1`, `labels:true|false`, and `highlight:'JPN'|['JPN','CAN']|{JPN:0.7}`. Country labels also accept an array of IDs. `p` and `alpha` clamp to 0–1; no time is read from the clock. Country geometry stays at its true coordinates while it fades in; coastlines draw on. Label and marker entrances use the kit's easing, stagger and slight overshoot. This intentionally avoids overshooting measured areas or geographic positions. Decorative particle/dot speed does not encode a quantity.

All labels use at least 36 screen px. Country labels are priority/collision-filtered, so `labels:true` does **not** promise every country name. The default maximum is six. Explicit IDs select eligible names; off-frame or overlapping labels can still be omitted. `labelOffsets:{JPN:[40,-20]}` adds screen-pixel leaders. Globe labels also have to fit inside the disc. Custom route labels have authored offsets and frame bounds, but no global collision solver across independently drawn pieces.

## APIs and states

| API / file | Calls and main options | State and scope |
|---|---|---|
| `mapProject` / [map-project.js](explain/pieces/maps/map-project.js) | `forward([lon,lat],V,o)`, `inverse([x,y],V,o)`, `raw([relativeLon,lat],projection)`, `fit([W,S,E,N],rect,o)`; `projection:'equirectangular'|'mercator'|'naturalEarth'|'orthographic'`, `centralMeridian:0`; globe `lon:0,lat:0` | Projection utility, no draw or animation. Inverses return `null` outside the domain; Natural Earth I uses bounded bisection. Mercator excludes latitudes beyond ±85.0511287798066°. `regions()` is empty because the utility draws no countries. |
| `mapWorld` / [map-world.js](explain/pieces/maps/map-world.js) | `draw(ctx,V,o)`, `model(V,o)`, `regions(V,o)`; planar projection options, `bounds`, `resolution:'auto'|'110m'|'50m'`, `ocean`, `borders`, `coastlines`, `graticule`, `coastProgress:1`, `borderWidth:.8`, `coastWidth:1.15`, `only:[ids]`, `exclude:[ids]`, label options, `notice:true` | Filled countries use seven calm FLAT colours selected by `MAPCOLOR7`; borders and independent real coastlines; 30° graticule. `p` staggers land/coasts; `t` is accepted but does not move geography. Auto resolution switches to 50m above `s=320 px/projected radian`. `only/exclude` filter country fills, borders, labels and parts; the independent coastline layer stays global—set `coastlines:false` to isolate a cutout. |
| `mapWorld.choropleth` | `choropleth:{field:'POP_EST'|'GDP_MD',year:2019,thresholds:[1e7,5e7,1e8,5e8],legend:true,legendAt:[880,200]}` on `draw`; `choropleth(o)` exposes thresholds, colours and value lookup | Uses exact stored data and matching source year. Missing, negative or other-year records get “No data for YEAR”. POP_EST units are people; GDP_MD units are million US dollars. Threshold bins are lower-inclusive, upper-exclusive; the top bin has no upper bound. The legend names the field/year/units. Layout is authored: use a narrower map rectangle when placing a right-hand legend. |
| `mapGlobe` / [map-globe.js](explain/pieces/maps/map-globe.js) | `draw`, `model`, `regions`; `lon`, `lat`, `spin:0` (degrees/second), `t`, `atmosphere:true`, `night:false`, `date:'2026-06-21T12:00:00Z'`, `nightAlpha:.52`; `solar(date)` and `nightPath(V,o,solarResult)` | Orthographic globe with far-side culling, horizon-clipped fills, separate open borders/coasts, soft rim. Defaults to 110m; explicitly choose 50m if useful. `p` builds, `spin*t` rotates. Night is optional and approximate, requiring an explicit UTC timestamp or epoch milliseconds; supported years 1900–2100. No live-date default, twilight, clouds, refraction or terrain. |
| `mapRoutes` / [map-routes.js](explain/pieces/maps/map-routes.js) | `draw`, `model`, `sample(from,to,u)`, `regions`; `routes:[{id,from:[lon,lat],to:[lon,lat],name?,labelOffset:[dx,dy]}]`, `progress:1`, `period:5`, `dot:true`, `width:3.5`, `basemap:false`, map projection options | Sphere great-circle shortest arcs, draw-on, leading arrowhead and a symbolic travelling dot. `progress` is angular arc fraction and combines with eased/staggered `p`; `t/period` moves dots. Date-line/horizon cuts do not join across the screen. Exact antipodes need a caller waypoint (readable error); coincident points have no directional arrow. Default route list is empty. No actual transport route, ellipsoid geodesic or travel-time claim. |
| `mapPlaces` / [map-places.js](explain/pieces/maps/map-places.js) | `draw`, `model`, `regions`, `cities`; `places:['london','tokyo']` or `[{id,name,point:[lon,lat],kind:'dot'|'pin',labelOffset:[dx,dy]}]`, `kind:'pin'`, `labelSize:36`, `basemap:false` | Dots and pins keep their exact geographic tip/centre. `p` staggers size/label entrances; highlighted markers gently pulse with `t`. Labels clamp to the viewport and suppress collisions. Unknown place IDs or invalid coordinates are skipped. Defaults: New York, London, Tokyo, Sydney. The 40-point table is approximate/provisional; see facts. |
| `mapCountry` / [map-country.js](explain/pieces/maps/map-country.js) | `draw`, `model`, `regions`, `boundsFor(features)`; `id:'JPN'`, `zoom:1`, `lift:1`, `targetRect:[300,196,680,410]`, `bounds?`, `centralMeridian?`, `liftOffset:[0,-34]`, common states | Fixed-meridian world-to-country fly using `FLAT.zoomView`, automatic detail switch, coral outline, subdued origin silhouette, translated country cutout and shadow. `V` overrides the **start** camera. `zoom/lift` are independent timeline values; `p` controls build. All territories belonging to the selected ID are included unless bounds focus a part. The lift is an illustrative screen offset, never actual geographic motion or altitude. No shape morphing or perspective extrusion. |
| `mapLocator` / [map-locator.js](explain/pieces/maps/map-locator.js) | `draw`, `model`, `regions`; `focus:[139.7,35.7]`, `bounds:[W,S,E,N]`, `label`, `labelAt`, `highlight`; default V `{ox:1100,oy:240,s:100}` | Small 110m globe looking at the focus, a coral point and optional geographic-box outline. `p` builds it; `t` is accepted. Country labels stay off; optional inset caption is 36 px. Bounds are meridians/parallels, not a political boundary. The caller chooses inset placement. |

`mapRoutes` and `mapPlaces` are overlays. With `basemap:false`, their `regions()` is correctly empty: they draw no countries. With `basemap:true`, it delegates to the corresponding world/globe. Pass the resolved `model.V` and `model.options` from a regional map to overlays so they share its automatically chosen central meridian. For a spinning globe, use `mapGlobe.model(...).options`; it contains the effective longitude. Do not apply spin again.

## Examples

```js
// Whole world. No fetch or asynchronous resource is needed.
EXPLAIN.mapWorld.draw(ctx, null, {
  p: build, t, labels: ['CAN', 'BRA'], highlight: 'BRA'
});

// A box across the date line auto-selects a suitable meridian.
const m = EXPLAIN.mapWorld.draw(ctx, null, {
  bounds: [165, -45, -170, 5], rect: [80, 170, 1120, 450],
  resolution: '50m', labels: ['FJI'], highlight: 'FJI'
});
EXPLAIN.mapPlaces.draw(ctx, m.V, {
  ...m.options, labels: true,
  places: ['auckland']
});

// Fly between two regions using the SAME projection and central meridian.
const projection = {projection:'naturalEarth',centralMeridian:20};
const A = EXPLAIN.mapProject.fit([-20,-35,55,65], [80,160,1120,470], projection);
const B = EXPLAIN.mapProject.fit([10,35,30,55], [80,160,1120,470], projection);
EXPLAIN.mapWorld.draw(ctx, FLAT.zoomView(A,B,FLAT.ease.inOut(fly)), {
  ...projection, p:1, t, labels:['ITA']
});

EXPLAIN.mapGlobe.draw(ctx, {ox:640,oy:390,s:225}, {
  lon:20, lat:15, spin:8, t, p:build, highlight:'IND',
  night:true, date:'2026-06-21T12:00:00Z', labels:['IND']
});

EXPLAIN.mapCountry.draw(ctx, null, {
  id:'JPN', p:1, t, zoom:fly, lift:lift, labels:true
});
```

`mapProject.fit` returns `cx/cy` for `FLAT.zoomView` as well as `ox/oy/s`. When explicitly fixing a central meridian that cuts through the target box, fit spans both sides of the cut; choose a central meridian inside the target to fill the frame efficiently. The default world-map bounds handling does this automatically. A manual projection/meridian change during a fly is not interpolated; keep them fixed.

## Regions as editable parts

```js
const parts = EXPLAIN.mapWorld.regions(V, {projection:'naturalEarth', p:1});
// Each: {id,name,featureId,box:[x,y,width,height],path:[ring,...],fillRule:'evenodd'}
// Each ring is [[screenX,screenY], ...]. Holes and split islands remain rings.
ctx.beginPath();
for (const ring of parts[0].path) {
  if (!ring.length) continue;
  ctx.moveTo(...ring[0]);
  for (const point of ring.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
}
ctx.fill('evenodd');
```

The screen paths match each piece's current projection, camera, viewport, build visibility and country lift. Boxes describe clipped filled geometry. Labels/atmosphere/routes are not included. These are portable arrays, not DOM `Path2D` objects. Subpixel zero-area fragments are culled during projection, not removed from the decoded data. They are ready for a later parts API but do not provide that API, hit-testing, tween correspondence or morph topology.

Use `featureId` as the unique part key. The requested ISO fallback gives `AUS` to Australia, Indian Ocean Territories and Ashmore and Cartier Islands in the 50m source. `id` is preserved exactly; `mapsKit.data['50m'].byId.AUS` is an array of three records. `byFeatureId` is unique. Source fallback codes `CYN`, `SOL`, `KOS`, and 50m `KAS` are **Natural Earth codes, not ISO 3166-1 codes**. Highlights accept either identifier. The pack does not manufacture recognition status.

## Data build and precision

[scripts/maps_build.py](scripts/maps_build.py) uses only Python's standard library. It reads the four supplied GeoJSONs and writes `_data-110m.js` and `_data-50m.js`. Source feature/polygon/ring/vertex counts, source SHA-256s, and output size are printed and embedded. Country fields retain ID provenance, ADM0 feature key, source name/continent/subregion, exact label point, LABELRANK, MAPCOLOR7, population/GDP and years, plus source political-type metadata.

| Dataset | Countries | Coastline features / decoded lines | Country polygons / rings / holes | Country / coastline vertices | JS bytes |
|---|---:|---:|---:|---:|---:|
| 110m | 177 | 134 / 134 | 288 / 289 / 1 | 10,654 / 5,128 | 106,530 |
| 50m | 242 | 1,428 / 1,429 | 1,620 / 1,632 / 12 | 99,613 / 60,416 | 655,051 |

The main grid is **0.001°**, maximum rounding displacement 0.0005° per axis (about 56 metres north–south at the equator, up to about 79 metres combined). Natural Earth's scale generalization is far larger than this. One tiny 110m North Korean source triangle uses **0.000001°** to prevent grid collapse; all 50m rings fit the normal grid. Any ring that would collapse or reverse winding receives this higher precision. All source vertices, closure points, island polygons and holes remain represented; no Douglas–Peucker simplification or vertex dropping is performed.

Coordinates are delta/zigzag-encoded into a 64-character, 5-bit-payload varint alphabet. The helper decodes them once as each script loads. The two JS files total about 762 KB, within the requested ~300 KB / ~1.2 MB budgets. This is raw script size, not a gzip claim. Decoded JS arrays consume more memory than file size. Both datasets load up front because `file://` pages cannot fetch JSON.

## Limits and verification

These are modern, generalized country outlines. **Historical borders need other data.** They do not establish contemporary legal sovereignty, complete disputed-boundary coverage, administrative subdivisions, bathymetry, terrain or city boundaries. A source “country” feature can be a territory, dependency or disputed unit. Borders represent the supplied snapshot, not live events. See the named disputed entities and data-year rules in the facts record.

Clipping uses unwrapped longitude plus rectangular cuts for planar maps. Globe clipping joins visible runs along sampled horizon arcs whose inward midpoint is inside the source ring. Concave rings, multiple crossings, holes, source seam closures and polar tangencies have numerical checks. Source seam/pole closures are suppressed as borders; the real coastline dataset is drawn separately. Curved geographic edges and horizon arcs are sampled at up to 2°; this is a spherical approximation, not a general-purpose GIS topology engine. At extreme zoom, 50m generalization and straight sampled segments become visible. Resolution switching is discrete, not a morph.

The showcase is [scenes/_assets-maps.js](scenes/_assets-maps.js), with matching [assets/maps/showcase.json](assets/maps/showcase.json): 13 independent frames, `explain:true`, 24 fps, duration `13/24`. Frame 3 colours only 2019 POP_EST. Captions name projection distortion, approximate sunlight, approximate city centres and illustrative lift. Still review does not prove smooth playback.

Reproduction, inside this folder only:

```text
python -B scripts/maps_build.py --check
node scripts/maps_check.cjs fresh-tag
node --expose-internals scripts/merge_audit.cjs maps-fresh-tag
node scripts/merge_trace.cjs maps-fresh-tag
node --expose-internals scripts/build_library.cjs
```

Receipts refuse overwrite; use unique tags. `maps_check.cjs` tests original-data fidelity, independent geographic coverage, inverses, cuts, holes, city country/proximity checks, route and sunlight math, every showcase frame, states, label bounds under mock metrics, save/restore balance and frame-order determinism. It does **not** rasterize. Errors found during development are preserved separately, not replaced by passing reruns.

The old trace tool depended on sibling labs, which this task forbids reading. [review/maps-baseline.json](review/maps-baseline.json) instead captures all **756 existing merged-library frame traces before maps were registered**, along with all loaded source and showcase hashes. `merge_trace.cjs maps-*` now uses that local baseline, verifies protected hashes, then compares all 756 frames with maps loaded, including reversed/rotated pack orders. This proves local non-regression under mocked metrics, not a fresh comparison with original labs or pixel equality. Other tags retain the original tool behavior.

The library index generator now calculates counts and lists data-only scripts without assuming 39 packs/477 source files. The pre-edit generator, trace script and library index text are preserved in `review/maps-before/`; the protected pieces/scenes themselves were not modified. No full-workspace copy was made, no source data was downloaded or deleted. The 64 MiB peak additional-space bound and 50 GiB reserve check are recorded in `review/maps-preflight.json`; the external Workflow helper was not accessed because it lies outside the authorized folder.

Current round-1 result receipts and hashes are collected in [review/maps-fix-round-1.json](review/maps-fix-round-1.json); [review/maps-final.json](review/maps-final.json) preserves the initial closeout. The corrected Natural Earth I formula has independent numerical controls and inverse checks through both poles. Earlier Natural Earth checks are superseded, with original evidence retained. No known runtime exception remains in the exercised options. The supplied review covers pre-fix stills and city accuracy; this offline fix does not include a new raster render or motion review. Unexercised custom input combinations and the city table's exact external source provenance remain unverified.


<!-- parts-d -->
## Parts

All 7 APIs in this pack are covered by the group D retrofit. Country parts use source ISO IDs (kind region); source fallback codes such as KOS are retained where ISO is unavailable. Multipart AUS features share one part. Country labels are children; routes and pins own their labels. Graticule, ocean, coastlines, legend bins, atmosphere, night shading, rim and locator features are separate. mapProject is a pure projection utility and has no paint to wrap.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.mapWorld.draw(ctx, V, {p:1, parts:{'BRA':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Compatibility: a lone `only` keeps its pre-existing geographic-filter meaning. For parts isolation, pass `parts:{}` together with `only`; use `countryOnly` to combine a geographic selection with parts controls. Existing `exclude` remains a geographic filter. Controlled geometry is already viewport/horizon-clipped; shared viewport clips are omitted during parts operations so lifted features can leave the map frame. Independent coastline strokes remain their own layer.

Review: [parts frame list](../../assets/maps/parts.json) and [review scene](../../scenes/_parts-maps.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `mapWorld:BRA`, `mapRoutes:atlantic`, `mapPlaces:london`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
