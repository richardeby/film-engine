# Encyclopedia page kit

`explain/page-kit.js` registers `EXPLAIN.pageKit`. The manifest loads it after
`explain/kit.js` and before the packs. It is infrastructure, not a drawable piece;
it does not register in `EXPLAIN.pieces` or change the frozen `EXPLAIN.kit` API.
It uses the existing kit, FLAT palette and motion utilities without changing them.

The design frame is 1280 x 720. The caller draws the background and supplies
`V={ox,oy,s}`. Drawing is seekable and has no retained frame state.

| API | Behavior |
| --- | --- |
| `DURATION` | 16 seconds. |
| `state(options)` | Fresh kit state: finite, clamped `p` and `alpha` default to 1, `t` to 0; `labels` is false only for `labels:false`. Adds `clock = 16 * clamp(phase ?? p)` using finite-number fallbacks, with `p` defaulting to 1. Supply an options object. |
| `draw(ctx,V,options,paint)` | Calls `paint(state)` inside `kit.view`, with mapped coordinates and multiplied alpha; returns its result. By default skips the callback when alpha is zero. |
| `part(ctx,o,id,kind,paint,index)` | Named `kit.scope`; `paint(hot)` receives coral for a selected part, otherwise null. Uses `kit.hot` with `arrays:'map'`, preserving highlight maps and parts overrides. |
| `text(ctx,text,x,y,extra={})` | Direct kit text, 36 px, weight 500, left aligned, FLAT text color. `extra` overrides the defaults. Kit text preserves its existing minimum size. |
| `title(ctx,o,text)` | Annotation at (64,72), 44 px; text color, coral when highlighted. |
| `stage(ctx,o,text,x=64,y=124,align='left')` | Current-stage annotation, amber unless highlighted. |
| `note(ctx,o,text,y=694)` | Bottom annotation at x=64, dim text unless highlighted. |
| `mix(a,b,p)` | `motion.mixColor(a,b,clamp(p))`. |
| `sub(p,i,n)` | `FLAT.smooth(FLAT.seg(p,i/n,(i+1)/n))`: eased sequential sub-step i of n. |
| `create({indexed=false,skipTransparent=true}={})` | Fresh facade using the same implementations. `indexed:true` supplies part index 0 when omitted; otherwise numeric highlights are not selected without an explicit index. `skipTransparent:false` retains callback execution at zero alpha. |

`title`, `stage` and `note` honor `labels:false`; ordinary `text` remains depicted
content. Options are read without mutation. `phase` overrides the clock without
changing the normalized build progress `p`. Neither `t` nor wall time drives the
page clock. Motion mechanisms belong to `EXPLAIN.motion` and the authored packs.

The old helper names remain compatibility facades:

- `EXPLAIN.craftKit` and `EXPLAIN.synthKit` use `create({indexed:true})`.
- `EXPLAIN.aiworkKit` uses `create()`, retaining its default empty state input and
  fixed stage/note coordinates.
- `EXPLAIN.pqcKit` uses `create({skipTransparent:false})`. Its fixed question title,
  default note, fixed annotation coordinates and `compare(ctx,o,options)` adapter
  remain in `explain/pieces/pqc/_helpers.js`.

Pack customizations affect only their own facade. No page content, geometry,
timing, palette or motion algorithm is defined by this component.
