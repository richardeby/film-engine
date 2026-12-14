# STYLE pack

`EXPLAIN.style` and `EXPLAIN.pieces.style` (explain/pieces/style/style.js) expose the same pack: measured light and
colour tools for four looks (night, abstract, bright, archival). All paints use 1280x720 design coordinates through
`V={ox,oy,s}`, preserve drawing state, and use only supplied time and seeded randomness. The caller supplies a CPU
context: `canvas.getContext('2d',{willReadFrequently:true})`. The pack creates no canvases. Call `grade` once after
drawing a frame. Showcase: `scenes/_assets-style.js` (44 studies: ten component studies and a composition per look).
`EXPLAIN.cosmos` builds on it.

## API

| Call | Notes |
|---|---|
| `palette(family)` | Fresh `{ground, groundLight, subject1, subject2, subject3, accent}` for night, abstract, bright, archival. |
| `ground(ctx,V,{family,t})` | Ground plus one broad soft pool of `groundLight`. |
| `light(ctx,V,{x,y,size,strength,color,family,pale,body,ring,spread,halo})` | `size` 0..128 = body radius; `strength` 0..2 (body opacity is `min(1,strength)`, keep it 1 for a saturated body); `body` 0..1 = share of the radius in the pure accent (default .4); `spread` 0..2 scales the halo alone (default 1; the abstract look uses .7-1.1); `halo` = halo colour (default the accent mixed 45% toward `#fff1cf`). Dark grounds: additive halo with stops at the body edge .95, +0.2% .85, +0.45% .33, +1% .235, +2% .14, +4% .088, +8% .032 of frame width. Pale grounds (`family:'bright'` or `pale:true`): tint .55 / .32 / .14 / .04 at the body edge / +1 / +2 / +4%, additive lift .16 to +2.5%, ring at `ring` x size (default 1.55, 0 = none). |
| `rim(ctx,V,{path,lightDir,color,width})` | Unchanged: light blended inside the silhouette, no strokes. |
| `haze(ctx,V,{family,band,amount,color})` | `color` defaults to the family's `groundLight` (the cream on bright). |
| `life(ctx,V,t,{kind,density,seed,color,region})` | Unchanged: dust, twinkle, bubbles. |
| `rays(ctx,V,t,{x,y,count,speed,strength,family,ground,lift,chroma})` | Ray colour = the ground's hue at L* + `lift` (-25..25) and C* + `chroma` (0..40). Defaults: dark ground +20 / +0; pale ground (L* >= 70) -10 / +18. |
| `tint(hex,lift,boost)` | New helper: the same Lab hue at L* + lift and C* + boost, chroma reduced only to stay in gamut (the scenes' shades). |
| `archival(ctx,V,t,{family,amount,frame,seed})` | Saturation 1-.3a, warmth .5a, vignette .38a, grain .025a reseeded per frame, scan lines, old-TV frame in the archival ground. |
| `label`, `grade`, `draw` | Unchanged. |
