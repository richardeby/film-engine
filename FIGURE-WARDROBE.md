# FIGURE wardrobe

Pass optional wardrobe fields in the same style argument used by `F.draw` and `F.drawLite`:

```js
F.draw(ctx, F.pose('walk', phase), F.CAST.builder, view);
F.draw(ctx, pose, {...F.CAST.student, topCol: '#a74ee8', bagCol: '#ffba42'}, view);
const look = F.person(33, {wardrobe: true});
const people = F.crowd(33, 72, {wardrobe: true});
```

| Field | Values / default |
|---|---|
| `top` | `tee` (default), `hoodie`, `jacket`, `vest`, `labcoat`, `apron`, `sweater` |
| `bottom` | `pants` (default), `shorts`, `skirt`, `dress`, `overalls` |
| `hat` | `none` (default), `cap`, `beanie`, `hardhat`, `brim` |
| `bag` | `none` (default), `backpack`, `crossbody` |
| `topCol` | Main top colour; defaults to `shirt`. Vest defaults to lime, apron to gold. For these overlays, `shirt` still colours the underlying tee. |
| `top2` | Opening, pocket or rib accent; defaults to `pants`. |
| `bottomCol` | Defaults to `pants`. Dress uses `topCol`, then `bottomCol`, then `shirt` for its single colour. |
| `hatCol` | Defaults to `top2` / `pants`; hardhat defaults to gold. |
| `bagCol` | Defaults to `top2` / `pants`. |

Colours are `#rrggbb`. Hoodie, jacket, labcoat and sweater use long sleeves. Explicit `bottom` overrides the old `legs` choice; omitted `bottom` retains it. Skirt/dress expose the legs below the hem. Overalls add a bib and straps over the tee. Jackets reveal a second-colour tee down the open front; coats have independent thigh-following tails. The hoodie has a folded rear hood and a front pocket. The safety vest is sleeveless, with plain reflective bands and no lettering. Its underlying tee keeps `shirt` and `sleeves`; the builder wears a blue tee beneath a lime `topCol` vest.

All fields are optional. With none supplied, `F.LOOKS`, `F.person(seed)` and drawing calls keep their historical output. Seeded wardrobes use independent hash slots; existing skin, hair, build and size choices do not change. `palette`, `pants` and `glass` options still work.

`F.CAST` contains 24 plain style objects, including all eight skin tones and three children. Use `F.CAST.name` directly or spread it before changing fields. Cast names are listed in the review grid, in object order. Clothing has no faces, text, logos or brands.

Garments share the full and lite depth-sorted renderer, outer halo and inner rim. The inner rim subtracts each garment's shifted silhouette; a coat/dress joins the torso silhouette, while pockets and bag straps do not create extra rim seams. Overall shoulder straps belong to the bib silhouette. Garment shading and accents are clipped to their own silhouette, including reflective bands, apron pockets and beanie bands. Torso-mounted pockets, jacket openings, sweater ribs and bag straps are also clipped to the exact torso outline used by the active renderer. Brims, coat tails and skirt/dress hems are part of their garment outline; they intentionally extend beyond the body. Physical curve controls pass through `view.project`. Size and follow placement remain the camera callback's responsibility, as in FIGURE.md.

For diagnostics, optional `view.debugGarment(g)` receives `{name, points, screen, depth, order}` for each added garment/detail. `points` are physical contour controls, not mesh vertices. It runs only when supplied. `F.wardrobeParts` is a renderer helper, not a stable scene API.

Open `index.html?scene=musicvideo-wardrobe` for the 60-second review:

| Seconds | Review |
|---|---|
| 0–8 | All 24, idle; a full camera turn shows fronts and backs. |
| 8–16 | All 24 walking; inspect hems, bags and sleeve joins. |
| 16–24 | All 24 bouncing; inspect children and silhouette variety. |
| 24–36 | 72 seeded wardrobes; full near figures, simplified far figures. |
| 36–42 | Scientist, student, builder, dancer, cook, hiker sitting. |
| 42–48 | The same six kicking; inspect separate coat tails and skirt/apron bending. |
| 48–54 | Waving; inspect shoulders, straps and hood depth. |
| 54–60 | Plank; inspect attachment when the torso is horizontal. |

Use `&rim=outer`, `&lite=1`, `&project=1`, or `&angle=front` to compare routes. Labels are review UI, never part of the clothing. Times are scene seconds, starting at zero; this reel uses a deterministic 120 BPM clock.

Review painted-detail containment, garment attachment and silhouette across full/lite rendering, affine/projected views, poses, phases and cast members. Numerical checks do not establish watched playback or artistic acceptance. Cloth is pose-driven, with no simulation, collision handling or cloth physics.
