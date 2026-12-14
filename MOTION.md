# Shared motion kit — round 2

`explain/motion.js` exports `EXPLAIN.motion`. The manifest loads film, parts, then motion before the pieces. Only the part adapters require `EXPLAIN.parts`; the original boxes, outlines, shots and timing helpers remain available.

Round 2 replaces the brain crop with the native frontal lobe, adds the part adapters, feathers zoom reveals, redraws zooming geometry, keeps real detail through morphs, blends colours in OKLab, and makes unfold/fold meet a full-frame shot. Deliverables: **81 review stills, the existing 40-second silent reel, and a new 36-second silent proof**. Offline checks establish geometry and command determinism, not rendered appearance or watched playback. Claude's earlier approval applies to the round-one results described in the task; these changed results still need rendering.

## Common conventions

```js
const M = EXPLAIN.motion;
```

Coordinates are screen/design pixels. A box is `{x,y,w,h}` with positive width and height. An outline is an array of at least three finite `[x,y]` points, implicitly closed; a repeated closing vertex is allowed. Use `FLAT.sample` for spline control points. Progress clamps to `[0,1]`. Times are seconds. Callbacks must be synchronous, deterministic, and balance their canvas saves/restores. They must not retain or resize a scratch canvas.

`ease` accepts a `FLAT.ease` name, `'linear'`, or `p => number`; default `inOut`. Eased values clamp, and endpoints stay exact. Helpers do not mutate their inputs or retain frame history. Set a fixed piece `t` when comparing stills. Source randomness must be seeded.

Shots draw an opaque full frame, including the background. Part calls draw the underlying piece only; use the adapter's optional `background(ctx,t)` for a background. `W`/`H` default to the canvas dimensions except on APIs that take explicit dimensions. Adapters expect an identity canvas transform and screen-space piece views. They preserve caller state; apply presentation transforms to a finished composition instead of combining an outer transform with native screen-space part overrides.

## Mechanism mover

`EXPLAIN.motion` owns the mechanism token, result pill and arrival emphasis.
Load the ordinary kit (`flat.js`, `film.js`, `parts.js`, `motion.js`); no pack
helpers or additional assets are required. The approved reference is the AI
preference diagram. These calls paint inside the caller's source canvas transform,
preserve canvas state, and never cache frame history or paint a ground.

Movers and arrival glows are transient ink, not lasting diagram parts. By default
they use `EXPLAIN.parts.unowned`: their paint does not contribute geometry to
enclosing named scopes or inherit those scopes' part transforms/highlights.
Source canvas state and explicit colours still apply. A transient-only inferred
scope therefore has zero captured geometry and is omitted by the encyclopedia's
existing advertised-parts filter; scopes containing real artwork keep their IDs.
Framing still measures every paint, including the complete pill and trail.
`only` selections suppress this unowned ink; ordinary playback stays unchanged.

Use `partScope:true` only when the mover painter represents a retained semantic
diagram mark that should belong to the caller's named part. A token in flight or
an arrival glow must not be advertised as its own interactive part. Prefer direct
calls for those effects; adding a part wrapper does not make them lasting parts.
`moverPoint` only computes a position and has no part ownership.

| API | Contract |
| --- | --- |
| `M.mover(ctx, time, options)` | Draw a token or result pill, including deterministic trail samples. |
| `M.moverPoint(points, p, {ease='linear'}={})` | Return `[x,y]` at arc-length progress along a polyline. |
| `M.arrival(ctx, p, target, options={})` | Soft sine-squared emphasis inside a target rect or circle; no ink at either endpoint. |

```js
M.mover(ctx, t, {start:2, end:3.4, path:[[100,250],[500,250],[500,400]]});
M.mover(ctx, t, {start:4, end:5.4, path:[[500,400],[800,400]], label:'+1'});
M.mover(ctx, t, {point:[800,400], echoes:0});
M.arrival(ctx, FLAT.seg(t,5.4,5.7), {x:740,y:360,w:120,h:80});
M.arrival(ctx, FLAT.seg(t,5.4,5.7), {x:800,y:400,r:40});
```

Mover options:

- Exactly one of `point:[x,y]`, `path:[[x,y],...]`, `position(sampleTime)` returning
  `[x,y]`, or `sample(sampleTime)` returning the sample described below. For a
  spline use `FLAT.sample` as the path, or supply the original position function.
- `start=0`, `end` exclusive (default unbounded for point/callback modes; required
  finite for path mode). `end>start`. Each echo before start is omitted. Samples
  after a path's travel endpoint can be held by a position/sample callback with
  a separately clamped travel clock. No automatic looping or exit fade.
- `ease=FLAT.smooth` for path travel; accepts the common easing names/functions.
  `moverPoint` defaults to linear so already-eased progress is not eased twice.
- `diameter=28` (26–30 design px), `color=FLAT.C.amber`,
  `outline=FLAT.C.amberCore`, thin 1.5 px head outline. Echoes have no outline/text.
- `label` selects a result pill; undefined/null selects a dot. `size=36` (minimum
  36), `minWidth=0`, `height=size+10` (minimum `size+8`). Width is measured using
  the actual 600-weight FLAT font plus 24 px padding. The preference result uses
  `minWidth:64,height:44`; it expands if a wider font needs more room.
- `echoes=5` (0 disables; otherwise 4–6), `trail=.25` seconds, `alpha=1` clamped.
  Oldest-to-newest echoes use `.12*(count+1-i)/count`, then one full-opacity head.
  If the caller normalizes its clock, scale `trail` by the same clock factor.
- `sample(t)` may return null (no sample), or `{point,label,alpha,scale,textAlpha,
  width,height}`. Alpha/scale/textAlpha default to 1; scale must be 0–1. `label:null`
  explicitly selects a dot. Width/height overrides support the existing ai3
  dot-to-pill/label-to-label interpolation; text is clipped while the shape is
  narrower than its measured text, never shrunk. This lets pack choreography
  retain entrances, exits, label changes and cross-leg history with one painter.

Arrival targets accept `{x,y,w,h}`, `[x,y,w,h]`, or `{x,y,r}`. Options are
`alpha=.55`, `color=FLAT.C.amberCore`, `width=4`, `inset=3`, and rectangle
`radius=min(18,(h-2*inset)/3)`. Insets must contain the stroke and leave positive
geometry. The approved soft emphasis is a fading inset outline, not a blur or
an expanding bounding box. Use `FLAT.seg(t,at,at+.3)` for the normal 0.3 seconds.

Limits: finite coordinates/times, 1–4096 path points, repeated/zero-length
segments supported, clamped progress and exact endpoints. Invalid geometry,
sizes, timing, callbacks and echo counts throw via the motion kit's `fail`.
Callbacks must be pure and synchronous, including repeated or backward seeks.
The caller owns real diagram IDs, annotation visibility, itinerary selection and
keeping the whole measured pill/trail inside its plate. No automatic layout,
physical motion, retained simulation, or pixel/browser proof is implied.

The 17-pack migration map is retained in
[`tools/motion/reviews/job107/migration-map.md`](tools/motion/reviews/job107/migration-map.md).
Only `ai` is migrated in this phase. Review stills append mover cases after
frame 80; reel and proof append a six-second mechanism demonstration after
their existing 40/36-second sequences. Offline regression evidence lives in
[`tools/motion/reviews/job107/`](tools/motion/reviews/job107/).

## Motion types

Three shared, deterministic timeline components complement `mover`. They draw
through caller-supplied callbacks, return the current state, clamp time to the
duration (default **16 seconds**), and preserve canvas state. They never retain
frame history, generate a token, apply an entrance fade, or change a page's final
design. Callbacks must be synchronous and pure, including backward/fresh seeks.
The caller draws the **complete calm picture at t=0**, uses the kit palette, and
keeps labels outside moving geometry. No existing page has been migrated.

### Transformation — `M.transformation(ctx, t, options)`

```js
M.transformation(ctx, t, {
  duration: 16, hold: 2,
  stages: [{label:'Ice', transition:'Melting'},
           {label:'Liquid', transition:'Vaporizing'}, {label:'Vapor'}],
  draw(ctx, s) {
    // Paint the background and the same persistent parts at interpolated poses.
    // s.from, s.to: indices; s.p: eased local progress; s.label: current label.
    // M.morph(ctx, contours[s.from], contours[s.to], s.p, {ease:'linear', ...});
  }
});
```

Requires **2–4 labelled stages**, a positive `hold` (default 2 seconds), and
`draw`. Each stage holds equally; the remaining duration divides equally among
the changes. `ease` uses the kit convention. Returned state is
`{t,duration,from,to,p,phase,index,label}`. During a hold, `from===to`, `p===0`,
`phase==='hold'`; during a change, `to===from+1`, `phase==='change'`, and the
optional departing stage's `transition` supplies the label. `index===from`.
The final hold is the exact last stage. Durations without positive change time
and missing/empty labels throw. Use `morph` **without crossfading drawing
callbacks**, or interpolate retained parts yourself. `morphParts` retains its
older crossfade contract and is not used to dissolve two finished pictures here.

### Zoom — `M.zoom(ctx, t, options)`

```js
M.zoom(ctx, t, {
  from: {id:'cell', base:{p:1,t:16}, draw:(c,o)=>source.draw(c,V,o)},
  background: ground,
  inside: (c,s)=>drawInnerMechanism(c,s.p),
  overlay: (c,s)=>drawFixedLabels(c,s),
  soft: 0
});
```

Uses `zoomIntoPart` for one in/out trip. The normal part-source contract applies;
`inside(ctx,s)` draws an opaque complete inner shot. `overlay(ctx,s)` is optional
and remains in screen coordinates. `W/H` default to canvas size. `soft`, `zoom`,
and `ease` pass to the existing adapter. Optional six `stops` specify enter,
arrival, mechanism start/end, departure and home; default `[2,5,6,11,12,15]`,
scaled with duration. Stops must be strictly increasing inside duration. The
mechanism is pinned at zero during entry and at one during exit: **camera and
mechanism never run together**. The source clock is fixed at zero; source
`base` owns any desired fixed pose. State is `{t,duration,p,innerTime,camera,phase}`;
phases are `read/in/settle/run/out/hold`, `camera` is raw adapter progress and
`p` is linear mechanism progress. There is no second camera level. The final
outer picture uses the exact original source callback.

**Page mode (added 2026-12-14 for the craft pack).** `direct:true` paints on the
caller's own canvas in its current coordinates, so it works inside an
encyclopedia page view, with no scratch layers: semantic parts, highlights and
the site's page framing keep working (the layered path hides all paint from part
capture). Options: `from:{draw(c,base),focus(c),base}`, `focus:{x,y,w,h}` (the
part, in the caller's coordinates), `frame:{x,y,w,h}` (default `0,0,W,H`),
`ground` (default ink), `lit`/`border` (the card edge at the part, default
amber, and at full frame, default blue) and `dim` (default 1). The camera trip
runs in sequence on the linear camera progress: the rest of the picture steps
back (0 to .2), then an opaque card grows from the part's box to the frame,
carrying the part alone (`from.focus`, else the source clipped to the part)
scaled whole to fit; at .4 to .6 of the growth the part steps back and at .6 to
.85 the inner shot, scaled whole into the card, steps in. Nothing is drawn
through a moving clip or mask, so no element is cut by the frame edge, and the
two shots never overlap as a double exposure. At camera 0 only `from.draw` runs,
so the opening and final pictures are the exact source drawing; at camera 1 only
the full-frame card and inner shot show. Timing, state and the camera/mechanism
separation are the same as the layered mode. Used by `craftTimeSignature` and
`craftFrameRate`.

### Comparison — `M.comparison(ctx, t, options)`

```js
M.comparison(ctx, t, {
  steps: 5, setting: {label:'Interest earns interest', values:[false,true]},
  sample: (year,compound)=>compound ? 1000*1.1**year : 1000*(1+.1*year),
  drawCopy: (c,s)=>drawAccount(c,s.index,s.value,s.settingValue),
  drawGap: (c,s)=>drawGap(c,s.gap)
});
```

Exactly two calls use **the same `drawCopy` callback and clock**, with a single
labelled setting. Positions, labels and a common numerical scale belong to
that callback; only the difference should use accent ink. `sample(integerStep,
settingValue)` must return a finite number. Shared values are sampled at integer
step boundaries and interpolated, so annual interest is not presented as
continuous compounding. `steps` is an integer 1–1000; default 5. Default `start=2`
and `end=14` scale with duration and must leave initial/final holds. Each step
holds for its first 25%, changes from 25–90%, then holds; `ease` controls the
change. State is `{t,duration,step,p,year,setting,values,gap,phase}`. `year=step+p`
is the displayed fractional step; phases are `read/run/hold`. Each member of
`values` is `{before,after,value}`. Copy state adds those fields plus `index` and
`settingValue`. `gap=values[1].value-values[0].value`; signed differences are
preserved. `drawGap` is required so the caller explicitly draws/states the gap.
Equal settings, invalid timing, nonfinite samples and missing callbacks throw.

### Demos and verification

`scenes/_mt-transform.js`, `_mt-zoom.js`, `_mt-compare.js` are standalone
1280×720, 16-second, 24 fps scenes. They reuse the water molecule library's
geometry, the brain drawing, and the DNA model. No pack-private helper is called.
Showcase frames **87–98** append four samples per type; **0–86 stay unchanged**.

Run `node scripts/mt_check.cjs` for type contracts, numerical results, every demo
frame in forward/reverse order, fresh seeks, opening holds, final holds, and
before/after showcase command parity. The retained pre-change sources are in
`../kitredo/mt1/before/`. `node scripts/motion_check.cjs <unique-tag>` restores the
documented legacy check from the retained body-lab copy, with support for the
current manifest's nested loader and additional registered packs. Its old
445-piece count becomes a minimum, not a claim about the current inventory.
`node scripts/merge_trace.cjs <unique-tag>` remains the broader historical
library comparison. Its historical `review/highlight-baseline.json` is absent
in this checkout. Use `node scripts/merge_trace.cjs <unique-tag> --before-motion
../kitredo/mt1/before/motion.js` for explicit task-before parity across the current
library instead. Both dependency-preserving alternate pack orders are tested;
the FIGURE loader dependencies and the movers/places/camera/reactions chain stay
in authored order. Scene registration in `EXPLAIN.data` remains writable while
piece APIs stay frozen. This mode does not create or replace a historical baseline.

`python -B scripts/mt_render.py transform` (likewise `zoom`, `compare`) renders
using the **existing `EXPLAIN.Renderer`** with `offline-svg-canvas.cjs`, installed
GIMP librsvg/Cairo, and installed ffmpeg. It writes videos, 12-frame strips,
sample PNG/SVGs and opening-frame hashes into `../kitredo/mt1/`, without a browser,
network or install. Optional `stills-<revision>` renders just the 12 samples.
This offline backing has approximate measurement metrics and polygonal arcs;
it uses native SVG text, gradients, clips and alpha masks. It does not emulate
raster downsample blur (the demo uses `soft:0`) or additive glows (the brain's
decorative halo is excluded). It is not Chromium pixel-parity or watched-playback
evidence. Unsupported operations throw. Final raster strips must be inspected.

## Shot transitions

```js
M.transition(ctx, W, H, p, {
  kind: 'zoom-into', from: firstShot, to: nextShot,
  box: {x: 260, y: 180, w: 200, h: 150}, t,
  soft: 44, ease: 'inOut'
});
```

At `p=0` only `from(ctx,fromTime)` runs; at `p=1` only `to(ctx,toTime)` runs. Both times default to `t`, then `0`. The transition clips to the frame. Shot opacity is applied outside its callback so a piece cannot reset it accidentally. `M.kinds` lists all eleven names.

| Kind | Behaviour and options |
| --- | --- |
| `cut` | Switch at raw progress `at`, default `.5`. Only the selected shot runs. |
| `crossfade` | Outgoing full frame with incoming full frame faded over it. |
| `dip` | Fade through `ground`, default `FLAT.C.ink`, at `.5`. |
| `wipe` | `direction` is the reveal direction: right (default), left, up, down. `soft` defaults to 64 px; zero gives a hard edge. |
| `iris` | Circular reveal from `focus:[x,y]`, default centre, reaching all corners. |
| `push` | Both shots move; `direction` defaults to left, also right/up/down. |
| `slide` | Incoming shot slides over a stationary outgoing shot; same directions. |
| `zoom-into` | Outgoing geometry is redrawn through a `FLAT.zoomView`; incoming shot stays full-frame and is revealed through a feathered lens. `focus` defaults to centre, `box` overrides focus with its centre and derives a fit zoom, `zoom` overrides it (default 4 without a box). Reveal starts at `.08`; `soft` defaults to 44 px. |
| `zoom-out` | Exact reverse of zoom-into, swapping shots and using `1-p`. Focus/box belong to the destination piece. |
| `lens` | The original circular lens transition: incoming shot starts magnified (`magnify`, default 1.65), settles to 1, with a fading `ring` (default teal-light). |
| `focus-pull` | CPU downsample/upscale softening, outgoing dim (`dim`, default .5), incoming sharpening and fading in. `ground` defaults to ink. |

Zoom no longer enlarges a pre-rendered outgoing bitmap or shrinks the destination into a dark rectangle. The source callback is rerun under the current zoom transform. For explicit piece-view composition supply `redraw(ctx,V,t)`; it runs at identity instead of the transformed `from` callback. `V` maps source screen coordinates with `{ox,oy,s}`. For example, compose a source piece view as `{ox:V.ox+old.ox*V.s, oy:V.oy+old.oy*V.s, s:old.s*V.s}`. The callback should also paint the background. Ordinary Canvas2D geometry remains crisp; source bitmap images still have their native resolution.

Optional `path` supplies an outline for the lens. Without it the lens is circular. The soft mask uses bounded CPU fills; late coverage fades to a fully opaque mask so concave/off-centre outlines cannot leave an endpoint hole. `zoomIntoPart` additionally uses the actual selected part's painted alpha for its lens, avoiding rectangular capture envelopes. Softening is a downsample approximation, not an optical blur.

## Camera and timing

```js
const V = M.camera([
  {t:0, cx:0.5, cy:0.34, s:650, ease:'inOut'},
  {t:2, V:closeView, mode:'pan'},
  {t:4, V:wideView}
], t);
const q = M.build(t, {at:1, in:.8, hold:2, out:1, off:'fade-drop', drop:32});
piece.draw(ctx, V, {p:q.p, alpha:q.alpha});
```

`camera(keys,t,{W=1280,H=720,mode,ease})` sorts copied keys, rejects duplicate times, clamps outside them, and returns a `FLAT` view. Keys accept `V`, `{cx,cy,s}`, or `{ox,oy,s}`. The departing key's `mode`/`ease` govern the segment. Mode defaults to `pan` for equal scales and `zoom` otherwise, using `FLAT.panView` and `FLAT.zoomView` respectively. Scales must be positive.

`build(t,o)` returns `{p,alpha,y,phase,active}`. Options: `at=0`, `in=1`, `hold=Infinity`, `out=1`, `ease`, `off='reverse'` or `'fade-drop'`, `drop=32`. Reverse decreases build progress; fade/drop keeps the completed drawing and returns fading alpha and downward offset. Before onset alpha is zero; after a finite exit alpha is zero. Durations are nonnegative; zero is an immediate boundary.

- `buildOn(t,at=0,dur=1,o)` builds and holds.
- `buildOff(t,at=0,dur=1,o)` starts built, then exits.
- `stagger(items,t,o)` returns each timing state plus `{item,index}`. Adds `step=.15` and `reverse=false`; remaining options are build options. Apply returned `y` yourself.
- `beats([{at,dur,what,ease}],t)` returns `{what,at,dur,p,phase,active}` for every beat. Beat easing defaults to linear; durations default to 1. Intervals are `[at,at+dur)`; zero-duration beats are active only at their exact time. Overlaps remain independent.
- `beatSheet(sheet)` copies the sheet and returns `t => beats(copy,t)`.

## Morphs and colour

```js
M.morph(ctx, A, B, p, {
  fillA: FLAT.C.teal, fillB: FLAT.C.amber, via: FLAT.C.amberCore,
  strokeA: FLAT.C.tealLt, strokeB: FLAT.C.amberCore,
  drawFrom: drawOriginal, drawTo: drawDestination,
  samples:96, width:3, alpha:1
});
```

`morphPoints(A,B,p,{samples=96,ease})` returns arc-length-resampled, winding/start-matched interpolated points. `resample(A,n=96)` exposes resampling. Sample count must be an integer from 3 to 512. Degenerate point-like contours remain finite. Matching minimises squared travel; it does not infer anatomical or semantic correspondence.

`morph` returns the same points and paints the contour. Fill defaults to teal at both ends; `strokeA`/`strokeB` default to none, `width=3`, `alpha=1`. Each real drawing is redrawn, mapped from its original outline's box into the interpolated outline's box, clipped to the moving contour, and crossfaded over the entire duration. At both endpoints only the corresponding real callback draws. The old `edge` handoff is removed: there is no long silhouette-only middle. The box mapping may stretch artwork; use `morphParts` when inner part identity and uniform part scaling matter. Callbacks must paint the subject without an opaque background.

`mixColor(a,b,p,{via})` returns an RGBA CSS colour. Fill and stroke interpolation use **OKLab**, with alpha-weighted components to avoid dark fringes from a transparent endpoint. `via` is the fill's exact colour at eased midpoint; `strokeVia` provides the stroke waypoint. Accepted formats: hex RGB/RGBA (short or long), numeric `rgb(...)`/`rgba(...)`, null, and `transparent`. Results clip to the sRGB gamut. OKLab alone cannot guarantee every chosen pair has a vivid midpoint; teal/amber demos explicitly route through `amberCore`.

`morphMany(As,Bs,p,{samples,ease})` returns outlines, not painted pixels. Accepts 1–32 outlines per end. Position-based minimum-cost assignment pairs them; unequal counts partition a source/target into strips for splitting/merging, with deterministic ties. It preserves a bounded geometrical correspondence, not named children or physical mass for arbitrary concave shapes. Paint the returned polygons yourself; the reel uses `mixColor` here too.

`M.shapes` exposes `circle(cx,cy,r,n=96)`, `ellipse(cx,cy,rx,ry,n=96)`, `box(x,y,w,h)`, `roundedBox(x,y,w,h,r=16,n=96)`, `polygon(cx,cy,r,sides=6,rotation=-PI/2)`, `star(cx,cy,outer,inner=outer*.45,tips=5,rotation=-PI/2)`, and `capsule(ax,ay,bx,by,r,n=96)`.

## Native part adapters

A descriptor is a deterministic piece call, its ordinary base options, and one captured ID:

```js
const nucleus = {
  id: 'nucleus',
  base: {p:1, t:2, labels:false},
  draw: (ctx,o) => EXPLAIN.cell.draw(ctx, {ox:640,oy:350,s:1.03}, o)
};
M.pullOutPart(ctx,p,{
  ...nucleus, background:drawGround,
  to:{x:900,y:350,scale:2.1}, dim:.74,
  shadow:{blur:24,y:16,alpha:.38}
});
```

Adapters call `EXPLAIN.parts.capture` on the underlying piece, validate the ID and nonempty box, and follow the actual `parent` graph. Children with absolute IDs, such as `nucleolus`, follow their parent. Selection uses `only:[id]`; the remaining drawing uses `except:[id]`. Existing `except` exclusions remain effective. The selected draw replaces `base.only` with the selected subtree; the remaining/full source retains `base.only`. Source `parts` options are copied. Screen-space native transforms are composed with existing ancestor and descendant transforms, including child `dx/dy`; inputs stay unchanged. A collapsed base transform fails explicitly.

| Function | Contract |
| --- | --- |
| `pullOutPart(ctx,p,{...descriptor,to,dim,shadow,background,...})` | Also accepts `{from:descriptor,...}`. `to.x/y` are the selected captured box's target centre; default current centre. `to.scale=1.8`, uniform, interpolated geometrically. `dim=.72` is the amount removed from the rest at full lift. At zero the complete source is drawn directly. Later, `except` leaves the real gap and `only` draws the moved part. Returns `{x,y,scale,restAlpha,part,options}`. |
| `putBackPart(ctx,p,o)` | Exact pull-out in reverse. |
| `unfoldPart(ctx,p,{from,to:shot,background,dim,ease,...})` | Starts at the complete source, with the selected real part as the growing container. An authored outline morphs to the full-frame rectangle. When capture supplies only a rectangular envelope, the initial mask comes from the real part's painted alpha, then blends into the expanding frame contour. Selected pixels move using native part transforms while the incoming full shot is revealed inside the mask. At one it directly invokes only the full-frame shot, with no old page, border or clipping window. Returns `{box,points,options?}`. |
| `foldPart(ctx,p,o)` | Exact unfold in reverse. At zero it directly draws the full-frame shot. |
| `zoomIntoPart(ctx,W,H,p,{from,to:shot,background,zoom,soft,ease,...})` | Derives the focus/zoom from the selected part. Redraws the outgoing piece with native part transforms at the zooming view. The lens uses the selected part's real painted alpha, softened on CPU, so a rectangular capture envelope does not create a box-shaped reveal. |
| `zoomOutPart(ctx,W,H,p,o)` | Reverse of the same descriptor-to-shot zoom. It starts on `o.to`, ending on the descriptor's complete piece. |
| `morphParts(ctx,p,{from,to,background,ease,samples,alpha,...})` | Morphs selected subtree to selected subtree. Root boxes follow the interpolated captured outline; each real side is uniformly fitted and crossfaded throughout. Children pair first by kind and relative ID, then by kind and final ID segment. Matched child centres travel together; unmatched details follow their parent and crossfade. Returns `{points,pairs,fromOptions,toOptions}` for inspection. |

Part shadow options: `false` disables; otherwise `{color:'#000000',alpha:.32,blur:24,x:0,y:16}`. The shadow comes from the actual isolated part's painted alpha, recoloured and softened, never a box fill. Thus a frontal lobe casts a lobe-shaped shadow even if a different part reports only a bounding envelope. The `blur` value controls the approximate downsample softness, not a Gaussian radius.

The proof's animal/plant comparison pairs `nucleus` and its child `nucleolus`. Neuron anatomy now exposes `soma/nucleus` and `soma/nucleus/nucleolus`, allowing real nuclear-child correspondence. `morphParts` keeps the existing centre/scale fitting and fades the outgoing ink to zero by eased progress .42, reducing doubled outlines between similar shapes. Both generic and native-part morphs fade outgoing text to zero by eased progress .4; incoming text begins at .6. These are detail-preserving drawing blends with moving parts, not topology-aware mesh warps.

**Geometry limits:** cell cytoplasm, membrane, nucleus and nucleolus, the neuron soma/nuclear details, and brain lobes have authored curved outlines. Linked labels or displaced children can expand a parent to its aggregate bounds; use `labels:false` when an anatomical contour is required. Other pieces may still report conservative envelopes. Pull-outs, masks and shadows use actual isolated paint. Brain fissures and rims now belong to their lobes, so the review fixtures need no shared-decoration exclusions.

A short shot chain, with an invisible cut at the unfold endpoint:

```js
const card = {
  id:'review', base:{p:1,t:2,labels:true},
  draw:(c,o)=>EXPLAIN.peerReview.draw(c,{ox:128,oy:72,s:.8},o)
};
const cellShot = c => {
  drawGround(c);
  EXPLAIN.cell.draw(c,{ox:640,oy:350,s:1.03},{p:1,t:2,labels:false});
};
if(t<3) M.unfoldPart(ctx,t/3,{from:card,to:cellShot,background:drawGround});
else if(t<6) M.pullOutPart(ctx,(t-3)/3,{from:nucleus,to:{x:900,y:350,scale:2},background:drawGround});
else M.putBackPart(ctx,(t-6)/3,{from:nucleus,to:{x:900,y:350,scale:2},background:drawGround});
```

At the boundary the selected card has become exactly `cellShot`, which is also the nucleus pull-out's source at zero.

## Original box helpers

`unfold(ctx,p,{fromBox,drawFrom,drawTo,ground,radius,ease,W,H})` now ends on the whole frame by default. `drawFrom(ctx)` draws the source at its original coordinates; `drawTo(ctx,build)` is a full-frame shot at build 1. The source fades early; the destination builds from raw progress `.16` to `.9`. The container interpolates from `fromBox` to the frame; radius defaults to 18 and ends at zero. At one, `drawTo(ctx,1)` is called directly. `fold` reverses it. Return: `{box,radius,p,fromAlpha}`. An intentional inset window requires **`window:true` plus `toBox`**; this opt-in retains the old window behaviour and radius endpoint (`radius` may be `[start,end]`). Supplying `toBox` alone no longer makes a window.

`pullOut(ctx,p,{box,to,drawRest,drawPart,dim=.72,shadow,radius=16,clip=true,ease,W,H})` remains for genuinely rectangular assets or custom callbacks. `drawRest(ctx,alpha)` is responsible for its own gap and dimming; `drawPart(ctx)` draws at original screen coordinates. Destination centre and default scale 1.8 match the part adapter. The legacy shadow is an expanded box approximation. Return: `{x,y,scale,restAlpha}`. `putBack` reverses it. Use the native adapters for anatomy and other nonrectangular pieces; the review scenes now do so.

## Review files and timing

`scenes/_assets-motion.js` now has 99 stills at 24 fps; `assets/motion/showcase.json` lists every frame/label. The motion-types addition preserves every existing frame 0–86 and appends 87–98. Earlier history: original indices 0–64 remained stable, with affected drawings updated during round 2. Frames 65–78 added `.5` and `1` for pullOutPart, putBackPart, unfoldPart, foldPart, zoomIntoPart, zoomOutPart and morphParts. Frame 79 is fold's full-frame start; 80 is the OKLab-via midpoint. Frames 81–86 show the mechanism mover at 0, 1, 2.15, 3, 4.15 and 5.5 seconds. Captions are review overlays, not part of the endpoint shot equality contract.

`scenes/_motion-reel.js` is 46 seconds, 24 fps, 1104 frames, silent. The original 40 seconds retain their timing; the shared mover is appended:

| Seconds | Beat |
| --- | --- |
| 0–2 | Brain camera out-and-back |
| 2–4 | Zoom brain → cell |
| 4–6 | Lens cell → chart |
| 6–8 | Push chart → timeline |
| 8–10 | Slide timeline → cards |
| 10–12 | Focus-pull cards → brain |
| 12–14 | Iris brain → cell |
| 14–16 | Wipe cell → chart |
| 16–18 | Dip chart → timeline |
| 18–20 | Crossfade timeline → cards |
| 20–21 | Cut cards → brain |
| 21–23 | Zoom-out brain → cell |
| 23–26 | Cell → soma, both real drawings carried through the morph |
| 26–28 | Soma → star, retained detail and OKLab via colour |
| 28–30 | Star splits into three; OKLab colour change |
| 30–32 | Shapes → research cards |
| 32–34 | Real review card unfolds to the full-frame cell |
| 34–36 | Full-frame cell folds back to the card |
| 36–38 | Review card pull-out |
| 38–40 | Put-back, resting by 39.65 |
| 40–46 | Token travels to a circle, arrival emphasis, result pill returns to a rect, arrival emphasis, stationary point token |

`scenes/_motion-proof.js` is **42 seconds, 24 fps, 1008 frames**, silent, using native parts across **connect, bio and research**, followed by the shared mechanism mover:

| Seconds | Beat / actual parts |
| --- | --- |
| 0–3 | Individual connect nodes `a`, `b`, `c` and edges build through their own `parts[id].p` |
| 3–5 | Node `a` highlight rises and settles |
| 5–9 | Node `a` unfolds to a full cell shot |
| 9–11 | Cell `nucleus` highlight rises and settles |
| 11–14 | Nucleus and its children pull out; matching gap remains |
| 14–17 | Nucleus returns |
| 17–20 | Zoom into nucleus, revealing a larger isolated nucleus |
| 20–24 | Animal nucleus → plant nucleus; nucleoli paired and travelling with the shape |
| 24–27 | Nucleus lens reveals research cards |
| 27–30 | `review` card highlight rises and settles |
| 30–33 | Review card and child row pull out |
| 33–36 | Review card returns, resting by 35.65 |
| 36–42 | Shared mechanism mover, custom route sampling, result pill and circle/rect arrivals |

Captions are “Node”, “Cell”, “Nucleus”, “Card”, and “visual comparison”. The sequence claims no cortisol pathway, cell transformation or other causal biological story. Subject clocks are fixed and both scenes return no audio cues.

## CPU resources, checks and limits

Motion uses a reusable pool of at most eight cleared CPU Canvas2D layers, always requesting `{willReadFrequently:true,alpha:true}`. It uses no `ctx.filter` blur. Each surface is capped at 16,777,216 pixels; eight 1280×720 RGBA layers are about 28.1 MiB before browser overhead. Nested compositions may exhaust the bound and throw a descriptive error. Layer leases are released on errors; `layerStats()` reports `{count,busy,max,pixels}`. Excessively large dimensions, unsupported colours, missing part IDs, empty selected boxes and collapsed base transforms fail explicitly. Parts capture now reuses one 1x1 text-metrics context per kit instance and requests `{willReadFrequently:true}` on both OffscreenCanvas and DOM fallback.

Run from this folder, using a fresh receipt tag each time:

```text
node scripts/motion_check.cjs <tag>
node scripts/merge_trace.cjs <tag>
```

Motion checks exercise every still, reel and proof frame forward and backward, plus fresh contexts, endpoint callback selection, full-frame unfold/fold trace equality, OKLab reference values, zoom redraw transforms, real-detail continuity, native only/except selection, nested transform composition, child matching, invalid inputs, exception recovery and layer bounds. Canvas command mocks use approximate text metrics; they do not establish pixel equality, real font layout, rendered edge softness, playback or artistic acceptance. Render the changed stills and both silent clips before visual approval.

Round-one source and receipts are preserved. `assets/motion/round1-source/receipt.json` records the six small source backups and protected input hashes. The check receipts in `review/` remain distinct from visual review. The trace script now discovers 769 frames in this folder: the requested original 756 and 13 additional maps frames. That statement describes the earlier motion-only round; this library close-out also changes the parts kit and selected pieces.

## Earlier round-two evidence

The prior document cited 27/27 checks and unchanged showcase traces under the tags `motion-check-round2-verified` and `merge-trace-motion-round2-verified`. Those two receipts are absent from this supplied folder, so those are historical reported results, not locally reverified receipts. The unedited document is retained in [closeout-before](review/closeout-before/MOTION.md).

## Library close-out

The four [kit requests](docs/motion/KIT-REQUESTS.md) are implemented in this folder. [Current focused checks](review/closeout-check-final.json) verify the CPU metrics cache, anatomical contours, lobe ownership, child transforms, shell fills and text timing. [Motion checks](review/motion-check-closeout-final.json) cover all 1,905 still/reel/proof frames forward and backward, with 34 fresh-context probes. The first close-out receipt is preserved: its sole failure was the obsolete assertion that soma nuclear children must be absent.

The [still comparison](review/closeout-motion-frames-final.json) identifies these changed motion showcase frames: **34, 47, 48, 49, 65, 66, 67, 68, 69, 73, 75, 76, 77, 78**. There are no added/reordered motion showcase frames. The 40-second reel and 36-second proof keep their timing and beats; review their altered morphs and anatomical pull-outs in playback. [The close-out report](CLOSEOUT-REPORT.md) separates command checks from visual review. No pixels were rendered here; font layout, shading, edge softness, artistic quality and watched playback remain for Claude.
