# EXPLAIN.kit

One shared engine component in [explain/kit.js](explain/kit.js), loaded after
`motion.js` and before packs. This is infrastructure, not a registered piece.
The 14 signatures below are frozen for the job111 B1 migration. No positional
overloads or pack presets. New batches use these options; any needed extension
goes through the single foundation writer before dependent migration proceeds.

FLAT owns palette, easing, path geometry and label/callout rendering.
[PARTS.md](PARTS.md) owns semantic capture, selection, transforms and overrides.
[MOTION.md](MOTION.md) owns movers, arrivals and motion envelopes. The kit does
not replace those contracts. Pack models, layout data, artwork and choreography
remain authored locally; common painters do not.

Every callback is synchronous and deterministic, including under parts' repeated
capture. The kit reads options without changing them, paints nothing at load,
and has no DOM, clock, random generator or frame history. State copying is
shallow (label arrays are copied); callers must not mutate shared nested model
data during drawing. `register` intentionally attaches methods to its API object
as required by parts. View/paint restore on thrown callbacks. No scope invents
an owner unless requested; part IDs, order and linked fragments remain explicit.

## Frozen signatures

| Function | One signature | Purpose |
|---|---|---|
| number | `number(value, options={})` | Strict finite-number fallback, rounding and clamp. |
| format | `format(value, options={})` | Explicit numeric text formatting. |
| state | `state(input, options={})` | Copy and normalize common draw state. |
| register | `register(name, api, options={})` | Validate, attach once and publish both names. |
| view | `view(ctx, options, draw)` | Saved origin/scale/alpha and lexical draw lifetime. |
| progress | `progress(p, options={})` | Stagger, resolve native part progress and ease. |
| scope | `scope(ctx, options, draw)` | Delegate semantic ownership to parts. |
| paint | `paint(ctx, options, draw)` | Saved fade, pop, rise and local transforms. |
| hot | `hot(input, options={})` | Decode selection, then defer to native part highlight. |
| text | `text(ctx, options)` | Content/annotation text, layout and row ownership. |
| callout | `callout(ctx, options)` | FLAT callouts and bare required names. |
| box | `box(ctx, options)` | Rounded fill/stroke surface. |
| path | `path(ctx, options)` | Polyline, polygon, trim, smoothing and arrowhead. |
| marker | `marker(ctx, options)` | Circle/ellipse fill/stroke. |

## Short forms

- `num(value, fallback=0)`: finite value or fallback; short forms matching the packs' existing helpers.
- `unit(value, fallback=1)`: `FLAT.clamp(K.num(value, fallback))` to 0..1; short forms matching the packs' existing helpers.

## Options and compatibility rules

All positions are required unless stated. Defaults apply to undefined fields;
zero remains zero. Unknown model validity rules stay in the model.

- `number`: `fallback:0, min:-Infinity, max:Infinity, round:null`. Rounding is
  `floor`, `round` or `trunc`, **before** clamp, including fallback values. No
  numeric strings. Unit is `{fallback:1,min:0,max:1}`; different rounding order
  must be explicit at the caller.
- `format`: `style:'trim', digits:2, scale:1, prefix:'', suffix:'',
  invalid:'undefined', locale:'en-US', sign:'auto'`. Styles are `fixed`, `trim`,
  `locale`, `significant`, `exponential`. `digits` means fraction digits except
  significant (total precision). `minDigits/maxDigits` apply to locale fraction
  digits; `grouping:true`. Optional `exponentialBelow/exponentialAbove` test the
  absolute scaled value (zero is excluded from the lower threshold). Signs:
  `auto`, `always`, `exceptZero`, `never`. Invalid input or scaled overflow
  returns the invalid string without prefix/suffix.
- `state`: merge `defaults:{}` then input; normalize `p:1,t:0,alpha:1` with p and
  alpha in 0..1. `labels:'selector'` preserves arrays and only false disables;
  `labels:'boolean'` converts everything except false to true. Custom fields
  survive. No clock, event or root-progress rewrite.
- `register`: `optionIndex:2, methods:['draw'], prefix:null, collision:'throw'`.
  All requested methods must exist before attach/publication. Reject occupied
  EXPLAIN or EXPLAIN.pieces names (including infrastructure). `collision:'replace'`
  is an explicit legacy exception, never an automatic fallback. Each API object
  is attached once; do not reuse it with different method/index contracts.
- `view`: `view:{ox:0,oy:0,s:1}, origin:[0,0], scaleMin:.001,
  scaleMax:Infinity, invalidScale:'clamp', alpha:1, cap/join:'round', dash:null,
  skip:false`. Origin supplies missing coordinates. Clamp substitutes 1 for
  nonfinite scale then clamps; `skip` rejects invalid/missing/out-of-range scale;
  `fallback` substitutes 1. Null cap/join/dash inherit. Callback has no injected
  arguments; capture normalized state in its closure. Evaluate a root skip
  through `parts.build(parts.progress(p))` if children may override p=0.
- `progress`: `i:0,n:1,spread:.5,resolve:'after',ease:'linear'`.
  `resolve:'before'|'after'|'both'|'none'` describes parts.progress relative to
  FLAT.stagger. No stagger means **spread:0**; n=1 alone still changes progress.
  Ease accepts FLAT.ease names, `linear`/`none`, or a pure callback; `back:1.1`
  sets the back-ease overshoot parameter. No implicit parts.build recovery.
- `scope`: required `id`, `kind:'group',mode:'part',label:undefined,
  reference:null,naming:'literal'`. Modes map directly to P.part/leaf/link/fragment;
  reference is the parent ID for link/fragment. `naming:'legacy'` sanitizes names,
  expands slash paths, suppresses same-name nesting, reuses references and
  case-folds detached label matches. Legacy reference:true reuses a prior name.
  Use one enclosing `view` for sequential legacy scopes so name lookup lasts
  exactly one drawing. Standalone scopes have only their lexical session.
  Convert old begin/end loops to callbacks. Legacy reference labels that used
  kind='region' must still pass kind='region'. No retained context/part registry.
- `paint`: `p:1,alpha:1,ease:'out',alphaMode:'multiply',baseAlpha:1,
  anchor:[0,0],offset:[0,0],scaleFrom:1,rise:0,back:1.1,local:false,
  skipZero:true`. Alpha is eased p times alpha; `set` uses baseAlpha instead of
  inherited alpha. Scale is scaleFrom to 1 via back easing; rise is
  rise*(1-eased p). Local=true leaves the callback at anchor+offset+rise;
  otherwise coordinates remain global around the anchor. With no transform
  requested no extra translate/scale commands are issued. Returns draw result.
- `hot`: `id:null,index:undefined,path:undefined,numeric:false,fallback:0,
  caseFold:false,arrays:'selectors'`. Strings and explicit index/path aliases
  select; arrays select their members; maps contain finite numeric weights.
  `numeric:true` allows a global amount. Clamp 0..1 then P.hot remains
  authoritative. `arrays:'map'` reproduces B1's old numeric-array-property
  behavior. Boolean map values are not numbers; normalize them explicitly if
  the old helper treated them as booleans. No colour conversion or tint.
- `text`: `p:1,size:36,weight:600,color:FLAT.C.text,align:'left',
  base:'alphabetic',shadow:false,enter:'label',role:'content',labels:true,
  leading:44,maxWidth:Infinity,maxLines:Infinity,wrap:false,ellipsis:'…',
  minSize:36,isolate:false`. Required text/x/y. Arrays and newlines become rows;
  wrap uses measured words; overlong rows truncate with the chosen ellipsis.
  Size is at least minSize; keep minSize >=36. `enter:'none'` delegates to
  FLAT.text. **`enter:'direct'`** uses literal canvas ink and FLAT.font, retaining
  B1's original font/fill/alignment/baseline postconditions without RGBA
  conversion or animation. Direct ignores p/alpha/shadow (use paint for fades).
  For FLAT none/label, alpha passes through as FLAT's ink alpha. Optional
  `rowPart:{id,...}` appends the row index; `rowPart:(index,text)=>descriptor`
  supplies exact authored IDs. `part` wraps the whole text group. Annotation
  roles hide at labels:false; arrays recall only selector (or part.id).
  Content stays visible. `isolate:true` saves/restores the whole text call.
- `callout`: required text/x/y/lx/ly; `p:1,t:0,side:'right',size:36,subSize:36,
  color:C.amber,labels:true,role:'annotation',out:0`. Visible decoration delegates
  to FLAT.callout (including sub/subP). With annotations hidden, role:'name'
  or 'content' paints bare text at lx/ly. `bare:{timing:'callout',sub:false}`:
  callout uses seg(p,.42,1); `progress` uses p; `immediate` uses FLAT.text directly.
  bare.sub enables subtext with original offset 14+subSize+8 and subP or
  seg(p,.6,1). Optional textColor applies to the bare name. Same selector rule
  and optional part descriptor as text. Preserve custom route compositions
  explicitly with path/marker/text instead of inventing a second callout.
- `box`: required x/y/w/h; `radius:18,fill:C.indigo,stroke:null,width:2,
  fillAlpha:1,strokeAlpha:1,p:1,isolate:true`. p<=0 skips; otherwise p multiplies
  fill/stroke opacity. Null fill or stroke disables that pass. One rounded path,
  fill then stroke. No pop, accent, hot colour, caption or implicit ownership.
- `path`: required points; `stroke:C.blueLt,width:3,fill:null,closed:false,p:1,
  trim:false,smooth:false,samples:8,arrow:false,head:10,headStyle:'filled',
  headAngle:.5,dash:null,cap:null,join:null,alpha:1,isolate:true,resetDash:false`.
  Smooth via FLAT.sample, then optionally trim via FLAT.sub/poly. Without trim,
  p does not fade or shorten the path (use paint). Fill precedes stroke;
  arrowhead follows the final segment. `headStyle:'open'` preserves B1's
  three-vertex chevron and `head:12` preserves its arithmetic. Optional
  dashOffset sets phase. `resetDash:true` clears dash *after* restoration.
- `marker`: required x/y; `rx:6,ry:rx,rotation:0,fill:C.tealLt,stroke:null,
  width:3,p:1,radiusEase:'none',alpha:1,isolate:true,clampRadius:false`.
  None leaves radii unchanged; other eases multiply them. Negative radii skip;
  clampRadius explicitly clamps to zero first. Omitting ry uses arc for a
  circle; explicit ry uses ellipse, even if equal. Fill then stroke.

Box/path/marker accept `part` descriptors like text. `isolate:false` explicitly
preserves legacy style/alpha postconditions, so use it only where the old painter
did so. They use FLAT.rrect/line/sample/poly/sub/TAU for geometry and literal
colours for ink. No function silently turns labels off for required content.

## Migration recipes

Use `const K=window.EXPLAIN.kit`; call K at the piece site. Remove private
registration, guard, view, text, primitive, title/note and ownership mechanics.
Retain a local composition only for authored artwork, models or choreography;
its primitives and ownership must still delegate to K/FLAT/parts/motion.

| Old family | Mechanical mapping |
|---|---|
| N finite guards: num(v,d), unit, int | K.number(v,{fallback:d}); unit adds min:0,max:1; int supplies explicit rounding and bounds. |
| N fmt/pct/money/scientific num | K.format with explicit style/digits/scale/prefix/suffix/invalid and thresholds; econ2.num is formatting, not a guard. |
| R register(name,api), factory | K.register(name,api,{optionIndex,methods,prefix}); convert factories into explicit draw using K.state/view. connect/people retain documented option positions. |
| V state/begin/end/stage/run | K.state(o,{labels:'boolean' or 'selector',defaults}); K.view(ctx,{view:V,alpha,skip,...},()=>body). Keep custom clock fields and authored timing locally. |
| S part(p,i,n), q/st/step | K.progress(p,{i,n,spread,resolve,ease}); preserve parts.progress order exactly. Explicit part-only resolution uses spread:0. |
| P part/scope/leaf/link/reference/fragment | K.scope(ctx,{id,kind,mode,reference,label,naming},callback); eight legacy adapters use naming:'legacy' within view. Convert loop begin/end to scopes, retain exact parent rules. |
| S fade/pop/item/card transform | K.paint(ctx,{p,alpha,ease,alphaMode,baseAlpha,anchor,offset,scaleFrom,rise,back,local,skipZero},callback). Electronics/qcomp set-alpha remains explicit. |
| C on/active/hi/hot | K.hot(input,{id,index,path,numeric,caseFold,arrays}); convert booleans if required. Colours stay FLAT.mix/mixHex/rgba with exact prior values. |
| T text/words/lines | K.text(ctx,{text,x,y,p,size,weight,color,align,base,shadow,enter,leading,...}). Preserve row IDs, wrapping/truncation policy and style postconditions. |
| H title/note/footer/warning | Same K.text plus layout data and existing title/label scope. Preserve hide/recall policy and exact coordinates; no separate heading painter. |
| T content/annotation | Same K.text with role:'content' or 'annotation', labels and selector. Required content is never suppressed globally. |
| T call/nameCall/plainName/leader | K.callout with role, bare timing/sub, side and size options; custom routes compose K.path/marker/text and existing FLAT easing. |
| B box/card/panel | K.box with exact radius/fill/stroke/width/alphas/isolate. Compose K.paint/text for pop/caption; keep authored clipped fills/arrivals separate. |
| L line/stroke/poly/arrow/edge/growLine | K.path with exact stroke/width/dash/resetDash/cap/join/alpha, trim/ease order, samples and head geometry. Quiet rails are paths with explicit alpha. |
| D dot/circle/ellipse/disc/ring | K.marker with exact radii/rotation/fill/stroke/width/radiusEase/clampRadius/isolate. Existing FLAT glow/spark/ring effects remain FLAT calls. |
| G/A/Q/M/E | Keep subject geometry, models, artwork and event schedule; replace embedded common mechanics above. Shared charts/complex geometry and FIGURE provenance need separately evidenced extraction, not private kit copies. |

For B1 specifically: direct text uses weight 500, size 36 (titles 44), alphabetic
baseline, no isolation; boxes use navy fill, radius 14, 3px border, no isolation;
lines use blueLt/3, arrows amber/4 with open 12px heads; dots use tealLt and arc,
no isolation. Aihiring arrows are headless 2px rails at .28 alpha with isolation.
Decipher lines use leading 42. Others use 44. Title/note positions and highlight
indices remain data at the call sites. The migration source and receipts live
under [job111](tools/motion/reviews/job111/); no receipts belong in pieces.

The freeze establishes API and Node compatibility; it does not claim every
unused option has a raster proof. Before changing another helper's behavior,
verify its explicit option mapping against that batch's before-state. Unmatched
legacy geometry or timing is a gap to resolve with the foundation writer, not
permission to add a per-pack switch or change the frozen API privately.
