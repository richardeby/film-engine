# Vegan explainer asset pack

Built 26 November 2026 from `brief.md`, after reading `EXPLAIN.md`, `FACTS.md`,
the kit, renderer, all six existing pieces, manifest, and review scene.
Eight reusable pieces; twelve review stills; **no video, narration, audio,
browser, network access, installs, or image files generated**.

## State of each asset

| Piece | Implemented states | Showcase frames | Current state |
|---|---|---|---|
| `plantProtein` | Six serving cards; amino-acid complementarity | 0, 1 | Built; non-rendering checks pass; visual review pending |
| `vitaminB12` | Fortified-food and supplement routes | 2 | Built; non-rendering checks pass; visual review pending |
| `omega3` | Conversion emphasis; direct algae-oil emphasis; routes independently hideable | 3, 4 | Built; non-rendering checks pass; visual review pending |
| `iron` | Vitamin C and tea/coffee comparisons | 5 | Built; non-rendering checks pass; visual review pending |
| `veganMicronutrients` | Calcium/D page; iodine/zinc page | 6, 7 | Built; non-rendering checks pass; visual review pending |
| `veganPlate` | Half produce, quarter grains, quarter legumes; side nuts/seeds | 8 | Built; non-rendering checks pass; visual review pending |
| `strengthProtein` | Food portions by meal; shared-scale daily chart | 9, 10 | Built; non-rendering checks pass; visual review pending |
| `nutrientChecklist` | Seven unchecked prompts; externally controlled checks | 11 | Built; non-rendering checks pass; visual review pending |

## Files and loading

- `explain/pieces/vegan/_helpers.js`: shared drawing primitives, symbols and generic bars.
- `explain/pieces/vegan/plant-protein.js`
- `explain/pieces/vegan/vitamin-b12.js`
- `explain/pieces/vegan/omega3.js`
- `explain/pieces/vegan/iron.js`
- `explain/pieces/vegan/micronutrients.js`
- `explain/pieces/vegan/vegan-plate.js`
- `explain/pieces/vegan/strength-protein.js`
- `explain/pieces/vegan/nutrient-checklist.js`
- `scenes/_assets-vegan.js`: review page, `explain:true`, `fps:24`, `duration:12/24`.
- `assets/vegan/showcase.json`: exact frame-number/label map.
- `FACTS-VEGAN.md`: claims, food-value calculations, scientific bases and simplifications.
- `scripts/check_vegan_assets.cjs`: local, dependency-free, non-rendering checks.
- `assets/vegan/checks-final.json`: check output.
- `assets/vegan/checks-r1.json`, `checks-r2.json`, `checks-layout-r1.json`:
  earlier checks retained separately, including the initial leader-line findings.
- `assets/vegan/storage-before.json`, `assets/vegan/delivery-receipt.json`: bounded storage
  check, original manifest text, protected-file hashes and delivered-source hashes.

The only modified pre-existing file is `explain/_manifest.js`. All nine new scripts
are appended after `narrator.js`, helper first. Each of the eight assets registers
both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. The helper registers
`EXPLAIN.veganKit`. Existing kit, renderer and six pieces remain byte-identical.
No kit changes were needed, so no `KIT-REQUESTS.md` was necessary.

## Shared calling convention

```js
const V = { ox: 0, oy: 0, s: 1 };  // local design pixels -> screen pixels
EXPLAIN.plantProtein.draw(ctx, V, {
  p: 1, t: 3.2, labels: true, highlight: 'lentils'
});
```

All pieces draw in their own 1280x720 design space. `V` uses the same affine view
contract as the kit. Identity is also `FLAT.view(640, 360, 1)`. An omitted view is
identity. Pieces draw **no ground**; the caller can compose them over `FLAT.ground`.
They save and restore Canvas state and never create a canvas or use the DOM.

| Option | Contract |
|---|---|
| `p` | Build progress 0..1, default 1. Clamped. At 0, paints nothing. Staggered reveal uses the kit's easing and gentle overshoot. |
| `t` | Seconds, default 0. Pure time input for food bobbing, callout breathing, route highlights or bar sheen. No accumulated state. |
| `alpha` | Overall opacity 0..1, default 1. Compounds with caller opacity. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | An id string, an array of ids, or an object of `{id: 0..1}`. Uses the existing coral accent. |
| `title`, `subtitle`, `note` | Replace the default header, subtitle or bottom note. Replace these as well as data when repurposing a piece for another topic. |

Headers are 48 px; labels, sublabels, notes and values are at least 36 px at
identity scale. The scene uses explicit coordinates with 48 px main margins.
Scaling down scales text as well. Custom strings must fit their slots; there is
no automatic wrapping, font shrinking or pagination. Keep custom arrays within
the stated limits; excess entries are deliberately omitted. Re-review custom
content visually. No default count of seeds, beans or dots encodes a serving.

## Piece APIs and limitations

### Plant protein

`EXPLAIN.plantProtein.draw(ctx, V, o)`

- `mode:'foods'` (default) shows up to six `foods` records:
  `{id,name,icon,serving,amount,protein}`. `protein` is grams of protein,
  `amount` is the displayed food weight, `serving` describes preparation.
- `mode:'complement'` shows legumes and grains contributing to a symbolic pool.
  `complement:{left,right,leftSub,rightSub,result,detail}` replaces its labels.
- Highlights in food mode: `chickpeas`, `tofu`, `tempeh`, `seitan`, `lentils`,
  `quinoa`; complement mode: `legumes`, `grains`, `pool`.
- `FOODS` exposes defaults. Treat defaults as read-only; pass overrides to draw.

Shows realistic approximate servings and the principle of complementary amino-acid
patterns. It does not show digestibility scores, measured amino-acid profiles,
protein synthesis, or a requirement to pair foods. The 15 decorative pool dots are
not a count of essential amino acids. Seitan is explicitly a recipe/product estimate.

### Vitamin B12

`EXPLAIN.vitaminB12.draw(ctx, V, o)`

- `nutrient:'B12'`; `sources` is exactly two records:
  `{id,icon,label,detail}`. Other array lengths fall back to defaults.
- `benefits` is exactly two short strings for the central reminder panel;
  defaults are `Reliable source` and `Regular intake`.
- Highlights: `fortified`, `supplement`, `nutrient`. `SOURCES` exposes defaults.

Shows two reliable source types and excludes reliance on unfortified plants.
No dose, schedule frequency, absorption curve, deficiency diagnosis or treatment
is supplied. Suitable for another two-source concept when all text is replaced.

### Omega-3

`EXPLAIN.omega3.draw(ctx, V, o)`

- `nodes` is exactly three short token strings, default `['ALA','EPA','DHA']`.
- `sourceLabel`, `sourceDetail`, `conversionLabel`, `directLabel`, `directDetail`
  replace annotations.
- `showConversion:false` or `showDirect:false` hides the respective route.
- Highlights: `ala`, `epa`, `dha`, `conversion`, `algae`.

Shows a qualitative pathway and a direct-source alternative. Disks are named
nutrients, not molecules or cells. The conversion arrows have no calibrated width,
percentage or speed. The direct EPA branch means **some** algae products contain
EPA; the caption and product-label check are essential. This is not a claim that
every vegan needs an EPA/DHA supplement or that ALA should be omitted.

### Iron

`EXPLAIN.iron.draw(ctx, V, o)`

- `comparisons` is exactly two records:
  `{id,title,example,input,modifier,outcome,color}`.
- `input` and `modifier` name shared food symbols; `color` must be a hex colour,
  preferably an existing `FLAT.C` token.
- Highlights: `vitaminC`, `teaCoffee`. `COMPARISONS` exposes defaults.

Shows the direction of established non-heme iron meal interactions. No amount of
absorbed iron is simulated. Tea/coffee effects are not a claim that a drink causes
anaemia or that every meal has the same effect. No timing interval is prescribed.

### Calcium, D, iodine and zinc

`EXPLAIN.veganMicronutrients.draw(ctx, V, o)`

- `page:0` shows calcium/D; `page:1` shows iodine/zinc.
- `items` overrides the page with up to two records:
  `{id,name,icon,sources:[up to 3 strings],caution:[up to 2 strings]}`.
- Highlights: `calcium`, `vitaminD`, `iodine`, `zinc`. `ITEMS` exposes defaults.

Shows useful source choices, label checks and short absorption/variability notes.
It cannot prove an individual's intake, show all possible sources, or decide a
supplement dose. D2/D3 products and fortified cereals must themselves be vegan.

### Vegan plate

`EXPLAIN.veganPlate.draw(ctx, V, o)`

- `slices`: up to three positive-valued records
  `{id,label,detail,value,icons:[one or two icon ids],color}`.
  Values normalize by their sum. Zero/negative/invalid values are excluded.
- `side:{id,icon,label,detail}` replaces the side addition; `side:false` hides it.
- Highlights: `produce`, `grains`, `legumes`, `nutsSeeds`.
- `SLICES` and `SIDE` expose defaults.

The default plate uses 180 degrees of produce and two 90-degree sectors. Nuts and
seeds are a small addition outside the circle, not a fourth percentage. Fruit and
vegetables share the half; their exact ratio is deliberately unspecified. This is
an illustrative adaptation of a healthy plate, not an Academy-prescribed vegan
ratio, a calorie chart, or a nutritionally complete day's plan. Geometry accepts
custom shares, but fixed callout positions suit the default layout: bare mode keeps portion names at those fixed positions. For substantially different shares, select or exclude their captured parts and author caller-positioned text.

### Strength-training protein

`EXPLAIN.strengthProtein.draw(ctx, V, o)`

- `mode:'meals'` shows four ingredient cards; `mode:'chart'` shows meal totals.
- `meals`: up to four `{id,label,foods:[up to 3 {label,grams}]}`.
  `grams` means **protein grams**; put food mass and preparation in `label`.
- `weightKg` defaults to 70, solely for arithmetic in chart mode. It does not
  determine a recommendation or resize the default foods.
- Highlights: `breakfast`, `lunch`, `snack`, `dinner`.
- `MEALS`, `mealTotal(meal)`, `total(meals=MEALS)` expose data and arithmetic.

Defaults total 26 + 26 + 24 + 31 = **107 g**, or **1.53 g/kg** for the 70 kg
example. The common bar scale is 0..40 g; it expands for custom larger totals.
Numbers remain final estimates during entry animation; build animation is not
changing food composition. The day is a set of practical protein anchors:
produce, sufficient total energy, B12 and other nutrients still need planning.
There is no claim that exactly 107 g is optimal for all athletes or that protein
alone builds strength.

### Nutrient checklist

`EXPLAIN.nutrientChecklist.draw(ctx, V, o)`

- `items`: up to eight `{id,label,detail}` records, down the left column then right.
- `checked:{id:true}` or `checked:['id',...]`; default all unchecked.
- `prompt:{label,detail}` replaces the spare-slot callout; `prompt:false` hides it.
- Highlights: `b12`, `vitaminD`, `omega3`, `iron`, `calcium`, `iodine`, `zinc`.
- `ITEMS` exposes defaults. The showcase does not claim any source is already planned.

A check means the caller has planned a source. It does not mean sufficient intake,
normal blood tests or lack of deficiency. This is not an exhaustive nutrition
checklist: energy, protein and other needs still matter.

## Shared primitives and reuse

`EXPLAIN.veganKit.icon(ctx,kind,x,y,size,p,t,highlight)` has these symbols:
`beans`, `lentils`, `quinoa`, `rice`, `oats`, `seeds`, `tofu`, `tempeh`, `seitan`,
`carton`, `bottle`, `algae`, `cup`, `pepper`, `veg`, `fruit`, `nuts`, `salt`.
Unknown ids use a neutral container. Symbols use the existing palette, not true
food colours. `size` is approximately the symbol's square width in design pixels.

`veganKit.bars(ctx,data,o)` accepts up to eight `{id,label,value,color}` records
with finite non-negative values in any common unit. Options:
`{x,y,w,row,max,unit,p,t,labels,highlight}`. The upper bound is the largest of 1,
`max`, and the data values. It returns endpoints. This is a general data chart;
it is not tied to protein. Helpers also expose `panel`, `token`, `route`, `callout`,
`label`, `pop`, `heading`, `note`, and small shape functions; signatures are in code.
Token labels are semantic labels, not a chemical molecule library.

## Verification and remaining uncertainty

Run from this folder:

```powershell
node scripts/check_vegan_assets.cjs
```

The check loads all manifest entries and the showcase into Node's VM, then uses a
strict Canvas API spy. It checks the documented variants, partial builds, omitted
options/view, labels off, empty custom data, check states, transformed views,
alpha, finite geometry, non-negative radii, state restoration, registration,
training arithmetic, preservation hashes, and showcase frame ordering. Repeated
frame drawing through the existing `EXPLAIN.Renderer` must produce identical
command traces after other frames on the same persistent spy context.

The final run passes **387 draw cases**, all **12 showcase frames**, all **18
manifest modules**, and preservation checks for **8 protected files**. It reports
no estimated text-boundary, text-overlap or leader/text-crossing warnings. The
earlier layout run identified 11 possible leader/text crossings across six frame
numbers; its receipt is preserved. The final revision moves those callouts to
clearer positions. This is a geometry check, not visual acceptance.

This does **not** rasterize anything. Estimated text boxes use approximate glyph
widths; they do not establish real Bahnschrift metrics, actual leader-line clearance,
food recognizability, composition or animation quality. Browser playback, pixels,
still appearance and visual acceptance remain **UNVERIFIED**. Claude should inspect
all twelve stills, especially the central B12 reminders, omega-3 branching routes,
plate callouts, and longer 36 px source text. There is no known throwing path in
the exercised documented inputs; actual browser execution remains untested.

Sources were not fetched because the brief forbids network access. Scientific
basis, historical position date, approximate food assumptions and the limits of
offline verification are recorded separately in `FACTS-VEGAN.md`.

Storage was checked before writes against a 20 MiB peak bound and 50 GiB reserve.
The external Workflow helper is not inside this allowed folder; a direct local
disk-usage check was used. No workspace copy, deletion or cleanup occurred.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Food cards, meals, checklist rows, plate sectors, nutrient tokens and benefits own their captions. The plate owns its sectors and their food symbols.

Use the existing options argument: `only: ['plate/produce']`, `except: ['plate/produce']`, or `parts: {'plate/produce': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.veganPlate.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-vegan.js), [nine stills](../../assets/vegan/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.
