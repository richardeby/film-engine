# Movable parts

The shared contract is `EXPLAIN.parts` in [explain/parts.js](explain/parts.js), loaded after `film.js` and before the pieces by the manifest. All **676 entries** are implemented: 6 base pieces plus 670 entries in 64 packs (including maps). Of these, 675 draw controllable parts; `mapProject` is a projection/data utility with no paint. No piece uses the `parts.clip` fallback.

These are editable drawing scopes: the original drawing commands run under part transforms and paint filters. There are no generated images, new dependencies, network calls or browser automation. Without `parts`, `only` or `except`, and outside a capture, the original context goes directly to the original drawing function. `wrap` adds no canvas calls on that path.

## Query and draw

```js
const P = EXPLAIN.parts;
const V = { ox: 0, oy: 0, s: 1 };

// Scratch measurement; never paints on your real canvas.
const parts = P.capture(scratch =>
  EXPLAIN.peerReview.draw(scratch, V, { p: 1 })
);
const editor = parts.find(part => part.id === 'editor');

// For draw(ctx, V, options), omit the fourth list argument.
const sameParts = P.list('peerReview', V, { p: 1 });
// For draw(ctx, V, data, options), supply both data and options.
const graphParts = P.list('graph', V, graphData, { p: 1 });

EXPLAIN.peerReview.draw(ctx, V, {
  p: 0,
  only: ['editor'],
  parts: { editor: { p: 1, dx: 180, dy: -20, scale: 1.2,
                      rotate: 0.08, alpha: 0.7, highlight: 1 } }
});
P.debug(ctx, parts); // outlines the captured state, not the moved call above
```

`capture(drawFn)` returns an array. It invokes the synchronous callback once with a scratch context and does not return the callback's result. `list(name, V, data, o)` calls `EXPLAIN[name].draw(scratch, V, data, o)`; when `o` is omitted it makes the three-argument call. Use `capture` for methods with other signatures, including `narrator.draw`, `brain.drawHead` and `zoom.portal`. An unknown name or a piece without `draw` throws.

Each record has exactly these public fields:

```js
{ id: 'editor/row-0', kind: 'row', label: 'row-0',
  box: { x: 120, y: 80, w: 240, h: 24 },
  path: [[120,80], [360,80], [360,104], [120,104], [120,80]],
  anchor: [240,92], parent: 'editor', z: 3 }
```

- Coordinates, boxes, paths and anchors are screen pixels after the supplied view and part transforms. Rotation is in radians. Capture starts with the identity transform; reproduce any outer scene transforms inside its callback.
- `box` is axis-aligned. `path` is closed. Boxes aggregate child geometry, including child displacement. `anchor` defaults to the transformed intrinsic box centre; it remains a stable pivot when a child moves.
- Kinds are `card`, `row`, `cell`, `node`, `edge`, `label`, `region`, `bar`, `mark`, `axis`, `legend`, `title`, `group`. Unknown authored kinds normalize to `group`.
- A top-level part has `parent: null`. Child IDs normally use `parent/child`. IDs are strings, case-sensitive and scoped to one piece call. Repeated source stems receive deterministic `~2`, `~3` suffixes. Repeated visual fragments of one semantic part reuse the same record.
- `z` is first drawing-scope encounter order, starting at zero. A part assembled across several painter-order passes has one record at its first encounter; `z` is not a replacement for the original renderer's painter order.
- IDs name semantic identity, not a position or build fraction. For data-driven pieces, keep data keys and array membership stable. Optional parts can be absent in states where the source never enters their scope; declared but unbuilt parts can have zero-area boxes. Query the intended call rather than keeping stale geometry.
- Capture reports declared parts even if hidden, excluded or made transparent by part options. Those records describe their available geometry and remain usable for an entrance or pull-out. They are not a visible-pixel segmentation.

## Options on every retrofitted call

| Option | Meaning and default |
| --- | --- |
| `parts` | Object keyed by exact captured ID. Unmentioned parts retain their ordinary state. `{}` enables the controlled path. |
| `only` | Array of IDs. Paint only those parts and their descendants. Ancestor scopes are traversed to reach a child but do not paint themselves. `[]` paints nothing. |
| `except` | Array of IDs. Suppress these parts and descendants; takes precedence over `only`. |
| `parts[id].alpha` | Multiplier, default `1`, clamped to `[0,1]`. Multiplies source alpha and all ancestor alpha overrides, even when the original drawing assigns `globalAlpha` internally. |
| `parts[id].dx`, `.dy` | Translation, default `0`, in final screen pixels. A child's displacement is not multiplied by a parent's scale. |
| `parts[id].scale` | Uniform scale, default `1`; zero and negative scales are supported. |
| `parts[id].rotate` | Rotation in radians, default `0`. |
| `parts[id].origin` | Pivot as `[x,y]` or `{x,y}`, in screen pixels after ancestor transforms. Default: centre of this part's intrinsic box after ancestor transforms. |
| `parts[id].p` | Independent build progress, clamped to `[0,1]`; nearest explicit ancestor value is inherited. Helpers resolve it before their stagger/build geometry. It also supplies an eased paint fade for static components. A specific child can build while the whole piece's `p` is zero. |
| `parts[id].hide` | Truthy suppresses this part and descendants. Default false. |
| `parts[id].highlight` | Boolean or amount `0..1`. Routes through the piece's existing highlight computation where present; otherwise adds an outer coral outline while preserving all source colours. Inherited unless a child sets its own value. |

Ancestor transforms compose first. The child's scale and rotation then act around its chosen screen pivot, followed by its screen translation. Alpha multiplies; `p` and highlight use the closest explicit value. Child `hide:false` cannot reveal a hidden ancestor. Unknown IDs have no effect. Options should be ordinary objects and arrays; malformed inputs are not a supported interface.

To pull out a card, draw once with `except: ['editor']`, then draw again with `only: ['editor']` and its transform. Its rows and labels follow it. Use the captured geometry of the same view, state and build progress when aligning the result with motion-lab callbacks.

### Readable fallback highlights

When no native `hot` handler has claimed a paint, the fallback leaves its fill, text, strokes, inner drawings and gradient stops exactly as authored. After the controlled draw, it adds a 2 px coral rectangle over a 6 px dark under-stroke, padded 5 screen pixels outside the aggregate painted bounds. The under-stroke's inner edge stays 2 px outside those bounds. There is no colour wash over the content. This also works for text-only and stroke-only parts, named CSS colours, and gradients; it does not guess which fill is a background.

Inherited highlights share one outline per nearest explicit highlight ID. Explicit child overrides can disable the child's contribution or give it a separate outline. Bounds include the actual part transforms and displaced children. Only eligible, nontransparent paint contributes: `only`, `except`, hidden parts, build progress and alpha still apply. Outline opacity is the greatest contributing paint alpha multiplied by its clamped highlight amount. The outline uses screen-space width, preserves canvas state and the current path, and is a conservative bounding rectangle rather than a silhouette. It does not change captured geometry. Source clipping is approximated by its bounds; the caller's outer clip still applies.

The ordinary path is unchanged: no part options means no fallback or extra canvas commands. Native highlights retain their own rules. A native handler must preserve readable foreground ink itself; `markets` now does so for children of its highlighted filled surfaces on the controlled path. `strings` already does this and needed no edits.

The [highlight report](HIGHLIGHT-REPORT.md) distinguishes actual review-frame changes from potential fallback use. The [full part inventory](review/highlight-inventory-final.json) lists every fallback ID found by explicitly highlighting all captured IDs at each entry's first showcase state. It covers those states, not unshown optional states. The [review scan](review/highlight-review-first.json) checks all 648 supplied parts/base/close-out frames; their explicit highlights are native. Only `_parts-markets` frames **2** (`holding`) and **5** (`bids/level-49.9`) change, due to the native helper correction. These are command and colour checks; changed frames still need visual review.

## Labels

`labels: true` is the default and draws exactly as before. `labels: false` is the content-preserving bare mode across all 64 packs.

Bare mode keeps:

- Symbols, letters, digits and values on or beside their marks; every cell of a table, grid or checklist.
- Names of cards, nodes, panels, stages, tiers, small charts, rows, columns, series, tiles, axes and key entries. Names drawn in callout style stay as plain text in the same place, without their leader, underline or dot.
- Card, node and tile text, including body lines, descriptions and examples.
- Chart axes and ticks, and real colour keys.
- The depicted thing: an equation, reaction, state, code line, ballot or example sentence.

Bare mode hides:

- The piece's own title and subtitle, footnotes, caveats and qualifications, including those inside cards, the strings pack's unconfirmed banners and histRegions' schematic disclaimer.
- Callouts pointing to a picture detail (an anatomy part, cross-section layer or globe location) or explaining something, together with their dots and leaders.
- Captions and notes outside cards; readouts, results and summaries apart from their marks; worked-example and commentary panels beside the drawing; step captions apart from the steps.
- Decorative rules, note legends and orphaned footnote markers. A box holding only annotation disappears whole.

Each pack has a bare review scene, `scenes/_bare-<pack>.js`, using the frame list in `assets/<pack>/showcase.json`. These scenes force every piece call to `labels: false`; they are the supplied showcases for reviewing the bare content. Base pieces also have `scenes/_bare-base.js`. The [labels close-out report](LABELS-REPORT.md) records Node checks separately from Claude's render review.

### Bring back one hidden label

Draw the piece bare, then draw it again with `labels: true` and `only: ['<label id>']`. Keep the same view, data, time, build progress and other state on both passes. For example, restore just the peer-review heading:

```js
const V = {ox: 0, oy: 0, s: 1};
const state = {p: 1, t: 2, mode: 'journal'};
EXPLAIN.peerReview.draw(ctx, V, {...state, labels: false});
EXPLAIN.peerReview.draw(ctx, V, {
  ...state, labels: true, only: ['title/row/line-0']
});
```

Find the exact ID with `EXPLAIN.parts.list('peerReview', V, {...state, labels: true})`, or `EXPLAIN.parts.capture(scratch => piece.draw(scratch, V, {...state, labels: true}))`. Supply the data argument too for four-argument drawing APIs. Inspect `id`, `kind`, `label` and `parent`, or use `EXPLAIN.parts.debug` to show IDs. Query **labels on**, in the intended state: hidden scopes may be absent and automatic IDs can shift in bare mode. [LIBRARY.md](LIBRARY.md) lists top-level IDs at the first showcase state; capture gives nested and state-specific IDs. Use the smallest suitable scope; a title scope can own both heading and subtitle, and `only` includes descendants. Clear conflicting `except` or `parts[id].hide/alpha` overrides if intentionally restoring a hidden label.

A `labels` list has a different meaning: **bio, earth and maps helpers select labels by ID; every other pack treats a list, including `[]`, as `labels: true`.** Helper selector IDs need not equal captured part IDs. A labels list does not isolate the second draw from the rest of the artwork; use `only` for this recipe.

The recipe is limited by the existing scope boundaries. If annotation shares a scope with retained content, selecting that scope repaints the content too. The [recall exceptions](review/labels-docs/RECALL.md) list every such scope found in the supplied showcase calls, with exact IDs and reasons; no piece or kit code was changed to fix them. A callout-style name already retained as plain text can also share its scope with its hidden leader/underline/dot, so restoring that decoration may repaint the name. Results cover the supplied frames, not every possible custom or optional state.

## Authoring API

The first group is the integration surface. The second group supports the in-source retrofits and is available for further packs.

| Function | Contract |
| --- | --- |
| `capture(drawFn)` | Scratch query described above. |
| `list(name,V,data,o)` | Shortcut described above. |
| `wrap(ctx,o,meta,drawFn)` | Enter a part, invoke `drawFn(context)`, leave in `finally`. `meta` accepts `id`, `kind`, `label`, `box`, `path`, `anchor`, `parent`; geometry in **screen** coordinates. Omitted geometry is measured from enclosed drawing. Uses the current parent unless explicitly supplied; `parent:null` means root. |
| `debug(ctx,parts)` | Save/restore context, outline paths and print IDs. Debug is an overlay and is not part of the piece. |
| `clip(ctx,o,meta,drawFn)` | Explicit fallback: wrap, install the screen-space outline as a canvas clip, run the full drawing, restore. Requires `meta.path` or `meta.box`. Mark every piece using it in the survey and source. No current retrofit uses it. |
| `run(ctx,o,drawFn)` | Piece-level entry. Direct callback on the dormant path; otherwise measure then draw through the controlled context. Returns the measurement callback's return value on the controlled path. |
| `attach(api,name,optionIndex=2,methods=['draw'])` | Wrap methods on `api` in `run`. Argument indices include `ctx`; use `3` for `(ctx,V,data,o)`. The `name` argument is descriptive. Returns `api`. Attach once after defining methods and before registration. |
| `part(ctx,id,kind,drawFn,label)` | Relative ID under the current parent; inferred geometry. Callback may close over the already-controlled `ctx`. |
| `link(ctx,id,kind,parent,drawFn,label)` | Relative child of an explicit, previously declared parent ID. Useful for labels painted later. |
| `named(ctx,id,kind,parent,drawFn,label)` | Absolute ID with explicit parent (`null` for root). |
| `fragment(ctx,id,kind,parent,drawFn,label)` | Absolute reusable ID: several draw passes share one record and union their bounds. |
| `semantic(ctx,id,drawFn)` | Reuse an enclosing scope of that exact ID; otherwise enter a root region fragment. |
| `items(ctx,id,kind,item,drawFn)` | Root fragment `id` containing relative `item-<item>`. Used for anatomical groups assembled in loops. |
| `leaf(ctx,id,kind,drawFn,label)` | Add a scope when no parent exists; nested labels/titles always get a child record. Other nested primitive marks stay owned by their current part. |
| `begin(ctx,id,kind,label,parent)` / `end(token)` | Explicit scope pair for contiguous code or loop bodies. Always call `end` in `finally`, including early returns. Dormant tokens are null and are safe to end. |
| `unowned(ctx,drawFn)` | Draw intentional temporary ink outside enclosing named scopes. Calls `drawFn(ctx)` and restores scope bookkeeping in `finally`; no added canvas calls on the dormant path. Source canvas state remains; enclosing part transforms, overrides and geometry ownership do not apply. `only` selections suppress unowned ink. Per-paint framing observers can still measure it. |
| `outline(ctx,points)` | Set the current part's authored outline from **local** coordinates, transformed through the source context. Useful for irregular regions. No effect outside a scope. |
| `decorate(object,key,describe,leaf=false,indices={})` | Wrap a shared helper. `describe(args)` returns `[id,kind,label]`; `indices.p` names a numeric build argument and `indices.state` names an options argument whose `p` is resolved in scope. Returns undefined. |
| `progress(p)` | Resolve the nearest scoped build override, otherwise preserve source progress. Use inside the relevant scope before easing/staggering. |
| `build(p)` | Resolve a whole-piece early gate to permit independent part builds. Use for root early-return/global-build gates, not as a substitute for `progress` inside parts. |
| `hot(id,value)` | Resolve part highlight, otherwise preserve the source value. Calling this marks the native highlight path as handled so it is not tinted a second time. |
| `active(o)` | True when non-null `parts`, `only` or `except` is supplied. |
| `enabled(ctx)` | True for a capture/controlled context. Supports active-only decomposition while preserving the dormant source path. |
| `bounds(points)` | Axis-aligned finite-point bounds, or a zero box for no points. |
| `diagnostics(ctx)` | `{unownedPaints,openParts,unresolvedParents}` for a controlled context, otherwise null. Inspect at the end of the capture callback. `unownedPaints` counts accidental unowned paint; intentional `unowned` callbacks are excluded. `unresolvedParents` lists `{id,parent}` for explicit parents absent when the child was declared; this includes `link`, `named`, `fragment`, `begin` and `wrap`. Declare parents first. |
| `original(fn)` | Return the original function behind an attached/decorated function, or `fn`. Used by the library index generator to preserve public signatures. |

```js
const P = EXPLAIN.parts;
const widget = {
  draw(ctx, V, o = {}) {
    ctx.save();
    try {
      ctx.translate(V.ox, V.oy);
      ctx.scale(V.s, V.s);
      P.part(ctx, 'editor', 'card', () => {
        const q = P.progress(o.p ?? 1);
        ctx.globalAlpha = q;
        ctx.fillStyle = P.hot('editor', false) ? '#ff6b57' : '#43c6b3';
        ctx.fillRect(0, 0, 240, 100);
        P.part(ctx, 'row-0', 'row', () => {
          ctx.fillStyle = '#fff1cf';
          ctx.fillText('Review the evidence', 12, 32);
        });
      });
    } finally { ctx.restore(); }
  }
};
P.attach(widget, 'widget');

// Standalone wrap: use its callback parameter, not a closed-over real context.
P.wrap(ctx, { parts: { note: { dx: 40 } } },
  { id: 'note', kind: 'card', box: {x:0,y:0,w:200,h:80} },
  partCtx => partCtx.fillRect(0, 0, 200, 80)
);
```

Controlled drawing executes the source callback twice: first on a geometric scratch context, then on the canvas proxy. Callbacks must be synchronous, deterministic and free of external side effects. Do not advance simulation state, consume unseeded randomness, mutate shared data, fetch, or close over a real canvas context in them. Capture and nested scopes restore their bookkeeping even if a callback throws.

## Geometry and render limits

The supplied views and paths are measured from drawing commands. Bézier extrema are measured analytically; arcs are sampled; stroke bounds include a width allowance. Most multipart records use closed rectangular envelopes around their drawing, not exact silhouette contours. Brain lobes, cell cytoplasm/membrane/nucleus/nucleolus and the neuron soma/nuclear details have authored curved outlines. Linked labels or displaced children can expand a parent to an aggregate envelope. Complex clipping is approximated by intersecting clip bounds for measurement. Arc-to corners, miters, text ink and glow extents can therefore be conservative or approximate. Displaced children can expand a parent's outline to a rectangular envelope.

Browser capture reuses one 1×1 text-metrics canvas per kit instance, requesting `{willReadFrequently:true}`. Offline Node capture uses estimated metrics; fonts must be ready before browser capture for reliable text bounds. The outline is a geometric layout aid, not a claim of pixel-perfect shape segmentation. Exact silhouette matching for arbitrary complex shapes remains a limitation of this implementation.

Existing authored clips remain where their visual design requires them. Controlled periodic-table zoom and stacked-chart builds avoid their original shared reveal clips so independently moved cells/series can escape. Other source clipping (brain surface, internal anatomy, portal lens) may still constrain a displaced child. Review those movements in the browser before approving a choreography.

The context implements the Canvas2D operations used by these pilots. Unsupported operations fail with `parts: unsupported Canvas2D member ...`; image drawing, `Path2D`, arbitrary patterns, async drawing and external renderer extensions are not supported. Supported original sources and all review stills are checked in Node; this does not prove browser font appearance, clipping appearance, performance or pixel equality. Older browsers lacking the original sources' canvas methods are outside this check.

## Coverage and review

| Pack | Pieces | Implemented | Low / medium / high effort | Drawing strategies | Bare-only IDs at first state |
| --- | ---: | ---: | --- | --- | ---: |
| base | 6 | 6 | 0 / 4 / 2 | bespoke drawing | 0 |
| connect | 8 | 8 | 3 / 3 / 2 | map-like; helper with IDs; helper without complete IDs; chart | 0 |
| bio | 8 | 8 | 5 / 2 / 1 | helper with IDs; map-like | 0 |
| chem | 8 | 8 | 0 / 6 / 2 | helper without complete IDs | 0 |
| astro | 8 | 8 | 0 / 5 / 3 | map-like; helper without complete IDs | 0 |
| intel | 18 | 18 | 12 / 6 / 0 | helper with IDs; helper without complete IDs | 3 |
| dino | 8 | 8 | 4 / 1 / 3 | chart; helper with IDs; map-like | 0 |
| seti | 12 | 12 | 8 / 2 / 2 | helper with IDs; map-like; helper without complete IDs | 3 |
| ai | 8 | 8 | 0 / 8 / 0 | helper without complete IDs | 0 |
| research | 21 | 21 | 17 / 2 / 2 | helper with IDs; helper without complete IDs; map-like; chart | 10 |
| code | 12 | 12 | 10 / 0 / 2 | helper with IDs; map-like | 0 |
| lang | 19 | 19 | 6 / 11 / 2 | helper with IDs; bespoke drawing; map-like; helper without complete IDs | 0 |
| gov | 8 | 8 | 7 / 1 / 0 | helper with IDs | 20 |
| story | 12 | 12 | 10 / 0 / 2 | map-like; helper with IDs | 37 |
| physics | 17 | 17 | 0 / 16 / 1 | helper without complete IDs; map-like | 0 |
| cipher | 13 | 13 | 0 / 13 / 0 | helper without complete IDs; chart | 0 |
| coin | 8 | 8 | 6 / 2 / 0 | helper with IDs; chart | 0 |
| econ | 11 | 11 | 11 / 0 / 0 | helper with IDs | 7 |
| strength | 17 | 17 | 2 / 12 / 3 | map-like; helper with IDs; bespoke drawing; chart; helper without complete IDs | 0 |
| muscle | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| vegan | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| neuro2 | 21 | 21 | 13 / 5 / 3 | map-like; helper with IDs; chart; helper without complete IDs | 0 |
| people | 9 | 9 | 0 / 8 / 1 | helper with IDs; helper without complete IDs | 0 |
| hardware | 11 | 11 | 6 / 3 / 2 | helper with IDs; helper without complete IDs; map-like | 0 |
| nutrition | 8 | 8 | 4 / 4 / 0 | helper with IDs; helper without complete IDs; chart | 6 |
| robot | 9 | 9 | 0 / 8 / 1 | helper without complete IDs; map-like | 0 |
| lingo | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| ocean | 11 | 11 | 6 / 1 / 4 | helper with IDs; chart; map-like | 0 |
| earth | 8 | 8 | 3 / 3 / 2 | map-like; helper with IDs; helper without complete IDs | 0 |
| math | 17 | 17 | 0 / 17 / 0 | helper without complete IDs | 0 |
| histkit | 8 | 8 | 6 / 0 / 2 | helper with IDs; map-like | 5 |
| intel2 | 8 | 8 | 0 / 6 / 2 | helper without complete IDs; map-like | 11 |
| astro2 | 8 | 8 | 0 / 7 / 1 | map-like; bespoke drawing; chart | 3 |
| bio2 | 11 | 11 | 1 / 10 / 0 | helper without complete IDs; helper with IDs | 0 |
| chem2 | 16 | 16 | 12 / 2 / 2 | map-like; helper with IDs; chart; helper without complete IDs | 0 |
| physics2 | 13 | 13 | 0 / 12 / 1 | helper without complete IDs; map-like | 0 |
| earth2 | 10 | 10 | 8 / 1 / 1 | chart; helper with IDs; helper without complete IDs | 0 |
| ai2 | 8 | 8 | 6 / 0 / 2 | helper with IDs; map-like | 0 |
| econ2 | 8 | 8 | 0 / 7 / 1 | map-like; helper without complete IDs | 3 |
| story2 | 8 | 8 | 7 / 0 / 1 | map-like; helper with IDs | 22 |
| maps | 7 | 7 | 0 / 0 / 7 | utility; no painting; map-like | 0 |
| blackholes | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| quantum | 8 | 8 | 6 / 1 / 1 | helper with IDs; map-like; chart | 0 |
| qcomp | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| strings | 8 | 8 | 7 / 1 / 0 | helper with IDs; chart | 0 |
| models | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| algo | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| workpsych | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| survival | 15 | 15 | 14 / 0 / 1 | helper with IDs; map-like | 0 |
| mresearch | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| dreams | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| worlds | 9 | 9 | 3 / 0 / 6 | map-like; helper with IDs | 0 |
| research2 | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| body | 9 | 9 | 9 / 0 / 0 | helper with IDs | 0 |
| longevity | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| electronics | 12 | 12 | 12 / 0 / 0 | helper with IDs | 0 |
| markets | 12 | 12 | 12 / 0 / 0 | helper with IDs | 0 |
| gamedesign | 10 | 10 | 8 / 0 / 2 | map-like; helper with IDs | 0 |
| fungi | 9 | 9 | 9 / 0 / 0 | helper with IDs | 0 |
| startup | 10 | 10 | 9 / 1 / 0 | helper with IDs; chart | 0 |
| comedy | 8 | 8 | 6 / 0 / 2 | map-like; helper with IDs | 0 |
| nerves | 9 | 9 | 6 / 1 / 2 | helper with IDs; map-like; chart | 0 |
| music | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| audio | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| prompting | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |

All pack scenes are `scenes/_parts-<pack>.js`, with matching `assets/<pack>/parts.json` frame lists. The base scene has 18 frames; the 64 pack scenes total 576, for **594 pack/base review stills**. [Close-out stills](scenes/_parts-closeout.js) add 54 focused frames (648 total). The current brief records Claude's review of the supplied packs; changed highlight frames still require rendering. Node checks are separate evidence.

## Recipe for future packs

1. Read its guide, helper, every piece and showcase. Use the per-piece survey record (source hash, header, helper calls, existing IDs, clips, natural parts and effort) to locate actual drawing blocks. Reuse highlight IDs and input data keys; do not infer identity from sorted draw order.
2. Start with one representative piece. Attach its public method at the correct options index. Wrap ID-bearing helper entry points first; keep all source commands and arithmetic in the dormant path untouched.
3. Enclose each teacher-addressable group. Cards own rows and labels; nodes own captions; axes/legends are separate from data; titles and decorations must be owned too. Use explicit parent links for labels drawn after their object. Split semantically different shapes that share a source loop or one fill/stroke call.
4. Resolve local progress and native highlight **inside** that scope. Replace root early gates with `build` where they would prevent an independently built child. For a shared clipped reveal, decompose actual geometry on the controlled path instead of clipping a full drawing into parts.
5. Query the same piece at different views, build fractions, states and times. IDs must retain meaning; all paths must be finite and closed; parents must exist; no accidental unowned paints or open scopes should remain. Draw temporary tokens and arrival glows through `unowned`, as the shared motion kit does by default; do not advertise transient-only scopes as interactive parts. Use authored outlines for geometry that a rectangular envelope cannot describe usefully.
6. Exercise `only:[]`, a deep child, `except` on a parent, hidden/faded/moved/scaled/rotated parts, explicit pivots, and a single part built while the whole piece is at zero. Check actual paint positions, not just metadata. Verify child screen-pixel translation under a scaled parent.
7. Retrofit every remaining piece in the pack, filling helper gaps in bespoke sections. Mark any necessary `parts.clip` use in the source and survey; it requires a specific visual review and is not equivalent to authored decomposition.
8. Create outlined/exploded/pulled-out stills with the same scene conventions. Run default traces against the original lab, test all showcase variants, and inspect the moving result in the browser. Do not treat an unrendered frame or a hash as visual approval.
9. Regenerate the survey and library index. Record each failure and rerun separately. Keep the preserved source and old receipts. Do not rerun the pilot source generators over later hand edits without reviewing their replacement scope.

`scripts/parts_retrofit.cjs`, `parts_refine.cjs` and `parts_base.cjs` record how this pilot was authored; the first two run in that order, while the base generator is independent. They rebuild only the targeted sources from retained originals. They are not automatic migrations for new packs. The recipe above is the contract for those packs.

## Survey

The labels close-out refreshed source hashes and first-showcase IDs/counts from the rebuilt library index. One piece inventory changed relative to the supplied survey: `chemMolecule` now records one symbol child for each of its three atom roots. [The exact delta](review/labels-docs/survey-changes.json) retains the old and current records. Pack/piece totals remain unchanged. Both coverage tables now count the 130 IDs found only in bare mode across 36 first-showcase pieces; these include automatic-ID differences and do not mean this task added runtime IDs. The survey records exact IDs, parents and kinds in both modes for all 675 drawing pieces under `parts.labelModes`; [mode deltas](review/labels-docs/survey-label-modes.json) list the affected pieces.

The [machine-readable survey](review/parts-survey.json) covers **676 entries: all implemented, none remaining**, across 64 packs and 6 base pieces. It retains prior effort/strategy estimates and adds source-derived estimates for the new packs. Current totals: 383 low, 216 medium, 77 high. Every piece includes current source hashes and its first-showcase top-level IDs, kinds and direct/total child counts. The one non-drawing utility is identified explicitly.

<!-- SURVEY_TABLE -->

| Pack | Pieces | Implemented | Low / medium / high effort | Drawing strategies | Bare-only IDs at first state |
| --- | ---: | ---: | --- | --- | ---: |
| base | 6 | 6 | 0 / 4 / 2 | bespoke drawing | 0 |
| connect | 8 | 8 | 3 / 3 / 2 | map-like; helper with IDs; helper without complete IDs; chart | 0 |
| bio | 8 | 8 | 5 / 2 / 1 | helper with IDs; map-like | 0 |
| chem | 8 | 8 | 0 / 6 / 2 | helper without complete IDs | 0 |
| astro | 8 | 8 | 0 / 5 / 3 | map-like; helper without complete IDs | 0 |
| intel | 18 | 18 | 12 / 6 / 0 | helper with IDs; helper without complete IDs | 3 |
| dino | 8 | 8 | 4 / 1 / 3 | chart; helper with IDs; map-like | 0 |
| seti | 12 | 12 | 8 / 2 / 2 | helper with IDs; map-like; helper without complete IDs | 3 |
| ai | 8 | 8 | 0 / 8 / 0 | helper without complete IDs | 0 |
| research | 21 | 21 | 17 / 2 / 2 | helper with IDs; helper without complete IDs; map-like; chart | 10 |
| code | 12 | 12 | 10 / 0 / 2 | helper with IDs; map-like | 0 |
| lang | 19 | 19 | 6 / 11 / 2 | helper with IDs; bespoke drawing; map-like; helper without complete IDs | 0 |
| gov | 8 | 8 | 7 / 1 / 0 | helper with IDs | 20 |
| story | 12 | 12 | 10 / 0 / 2 | map-like; helper with IDs | 37 |
| physics | 17 | 17 | 0 / 16 / 1 | helper without complete IDs; map-like | 0 |
| cipher | 13 | 13 | 0 / 13 / 0 | helper without complete IDs; chart | 0 |
| coin | 8 | 8 | 6 / 2 / 0 | helper with IDs; chart | 0 |
| econ | 11 | 11 | 11 / 0 / 0 | helper with IDs | 7 |
| strength | 17 | 17 | 2 / 12 / 3 | map-like; helper with IDs; bespoke drawing; chart; helper without complete IDs | 0 |
| muscle | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| vegan | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| neuro2 | 21 | 21 | 13 / 5 / 3 | map-like; helper with IDs; chart; helper without complete IDs | 0 |
| people | 9 | 9 | 0 / 8 / 1 | helper with IDs; helper without complete IDs | 0 |
| hardware | 11 | 11 | 6 / 3 / 2 | helper with IDs; helper without complete IDs; map-like | 0 |
| nutrition | 8 | 8 | 4 / 4 / 0 | helper with IDs; helper without complete IDs; chart | 6 |
| robot | 9 | 9 | 0 / 8 / 1 | helper without complete IDs; map-like | 0 |
| lingo | 8 | 8 | 0 / 8 / 0 | helper without complete IDs; chart | 0 |
| ocean | 11 | 11 | 6 / 1 / 4 | helper with IDs; chart; map-like | 0 |
| earth | 8 | 8 | 3 / 3 / 2 | map-like; helper with IDs; helper without complete IDs | 0 |
| math | 17 | 17 | 0 / 17 / 0 | helper without complete IDs | 0 |
| histkit | 8 | 8 | 6 / 0 / 2 | helper with IDs; map-like | 5 |
| intel2 | 8 | 8 | 0 / 6 / 2 | helper without complete IDs; map-like | 11 |
| astro2 | 8 | 8 | 0 / 7 / 1 | map-like; bespoke drawing; chart | 3 |
| bio2 | 11 | 11 | 1 / 10 / 0 | helper without complete IDs; helper with IDs | 0 |
| chem2 | 16 | 16 | 12 / 2 / 2 | map-like; helper with IDs; chart; helper without complete IDs | 0 |
| physics2 | 13 | 13 | 0 / 12 / 1 | helper without complete IDs; map-like | 0 |
| earth2 | 10 | 10 | 8 / 1 / 1 | chart; helper with IDs; helper without complete IDs | 0 |
| ai2 | 8 | 8 | 6 / 0 / 2 | helper with IDs; map-like | 0 |
| econ2 | 8 | 8 | 0 / 7 / 1 | map-like; helper without complete IDs | 3 |
| story2 | 8 | 8 | 7 / 0 / 1 | map-like; helper with IDs | 22 |
| maps | 7 | 7 | 0 / 0 / 7 | utility; no painting; map-like | 0 |
| blackholes | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| quantum | 8 | 8 | 6 / 1 / 1 | helper with IDs; map-like; chart | 0 |
| qcomp | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| strings | 8 | 8 | 7 / 1 / 0 | helper with IDs; chart | 0 |
| models | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| algo | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| workpsych | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| survival | 15 | 15 | 14 / 0 / 1 | helper with IDs; map-like | 0 |
| mresearch | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| dreams | 8 | 8 | 8 / 0 / 0 | helper with IDs | 0 |
| worlds | 9 | 9 | 3 / 0 / 6 | map-like; helper with IDs | 0 |
| research2 | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| body | 9 | 9 | 9 / 0 / 0 | helper with IDs | 0 |
| longevity | 10 | 10 | 9 / 0 / 1 | helper with IDs; map-like | 0 |
| electronics | 12 | 12 | 12 / 0 / 0 | helper with IDs | 0 |
| markets | 12 | 12 | 12 / 0 / 0 | helper with IDs | 0 |
| gamedesign | 10 | 10 | 8 / 0 / 2 | map-like; helper with IDs | 0 |
| fungi | 9 | 9 | 9 / 0 / 0 | helper with IDs | 0 |
| startup | 10 | 10 | 9 / 1 / 0 | helper with IDs; chart | 0 |
| comedy | 8 | 8 | 6 / 0 / 2 | map-like; helper with IDs | 0 |
| nerves | 9 | 9 | 6 / 1 / 2 | helper with IDs; map-like; chart | 0 |
| music | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| audio | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |
| prompting | 10 | 10 | 10 / 0 / 0 | helper with IDs | 0 |

## Checks and evidence

Use Node already installed; no package installation is required. Supply a **new receipt tag** for each check; existing receipts are never overwritten.

```text
node scripts/parts_contract.cjs contract-<unique-tag>
node scripts/parts_check.cjs pilot-<unique-tag>
node scripts/parts_base_check.cjs base-<unique-tag>
node scripts/parts_review_check.cjs review-<unique-tag>
node scripts/merge_trace.cjs parts-<unique-tag>
node scripts/parts_review.cjs
node scripts/refresh_parts_survey.cjs
node --expose-internals scripts/build_library.cjs
```

The contract checks use analytic paint-position and alpha assertions. The pilot check covers 154 showcase calls and control variants; the base check reopens preserved original JS, verifies its hashes and compares 18 additional animated calls. The older pilot review check executes 72 stills and checks 24 fixture captures for ownership and scope balance. The current full trace comparison covers all **1,185 showcases** (769 earlier frames plus 416 from the 24 new packs) and two reordered pack-load runs, against the supplied pre-highlight state. Older comparison receipts remain historical evidence. These are command/runtime proofs with mocked text metrics; browser pixels and visual quality remain separate.

Current highlight checks (use a fresh tag; preserve existing receipts):

```text
node scripts/highlight_check.cjs <tag>
node scripts/highlight_review.cjs <tag>
node scripts/highlight_inventory.cjs <tag>
node scripts/highlight_motion_trace.cjs <tag>
node scripts/motion_check.cjs <tag>
node scripts/merge_trace.cjs <tag>
node --expose-internals scripts/build_library.cjs
node scripts/refresh_parts_survey.cjs
```

`review/highlight-baseline.json` extends the default baseline to all 64 packs and retains pre-change parts and motion frame hashes. `scripts/highlight_baseline.cjs` created it once before editing; do not replace it with post-change hashes. Only the small files changed by this close-out were preserved in `review/highlight-before/`, with hashes and byte counts in that receipt. The 100 MiB peak disk allowance includes backups, JSON receipts and generated documentation, without raster outputs or temporary frame copies.

Original targeted sources are retained under `review/parts-before-sources/`, identified by `review/parts-source-preservation.json`. They are a small scoped source preservation set, not a full-workspace backup. The original merge notes and merge receipts remain unchanged. New parts receipts, including failed attempts, are separate. The [earlier pilot receipt](review/parts-final.json) records that revision. Current close-out checks and source identities are in [CLOSEOUT-REPORT.md](CLOSEOUT-REPORT.md) and [the final audit](review/closeout-audit-final.json).

## Close-out behavior

Brain fissures and rim strokes are children of each lobe, clipped to that lobe; a frontal pull-out no longer needs decoration exclusions. Cell nucleus directly owns nucleolus (the redundant `nucleus/item-2` scope was removed). Neuron nuclear parts are `soma/nucleus` and `soma/nucleus/nucleolus`. Earth crust/mantle/outer-core shells, the earthquake mantle/outer-core, plant wall, bacterial wall/membrane and viral envelope/membrane/capsid use even-odd rings on the controlled path. Cell membranes draw as perimeter strokes. Atmosphere layers are separate rectangular bands, so no disc needs cutting there.

Graph clusters use an explicit `id` or `cluster-1`, `cluster-2`, etc. Nodes retain their own IDs and become children of their explicit `node.cluster`, or the first cluster rectangle containing their centre. Edges remain independent. Reaction cards are `step-1` through `step-3`, with atoms and breaking bonds keyed by atom identity. The [ID migration record](review/closeout-id-migrations.json) records the source-wide scan and renames. Historical receipts/source generators retain the prior names as evidence.

Motion uses controlled option `partTextAlpha` (default 1) to fade text ink at paint time, including labels inside a region; ordinary calls still bypass the proxy. No browser, network, installs, sibling reads or rendering were used for this close-out.
