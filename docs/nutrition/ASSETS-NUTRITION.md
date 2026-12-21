# Nutrition asset pack

Eight reusable pieces, a shared helper file, and 15 review stills. **Assets only: no narrated video, audio, film data or timing script.** All work is inside `nutrition-lab`. The existing style kit, renderer and six pieces are unchanged.

The pack is implemented and ready for Claude's render review. JavaScript contract checks are recorded separately under `assets/nutrition/check-*.json`. Those checks execute drawing instructions without producing pixels. **Actual rendering, font layout, moving playback and artistic acceptance remain UNVERIFIED.** See [FACTS-NUTRITION.md](FACTS-NUTRITION.md) for the factual basis and deliberate simplifications.

## Shared calling convention

```js
const V = { ox: 0, oy: 0, s: 1 }; // local board -> scene
EXPLAIN.macronutrients.draw(ctx, V, {
  p: FLAT.seg(t, 1, 2.5), // build on; 0 is completely absent
  t,                    // seconds; pure, seekable animation
  alpha: 1,             // 0..1; 0 is completely absent
  labels: true,         // false keeps content names, bodies, values and keys; hides annotations
  highlight: 'fat',
  mode: 'energy',
});
```

- Every piece has `.draw(ctx, V, options)` and is registered at both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. Helpers load first, after the existing manifest entries.
- Default `V` is `{ox:0,oy:0,s:1}`. Unlike the brain's normalized units, a nutrition board uses local pixels, `0..1280` by `0..720`. `FLAT.view(640,360,1)` gives the same default view. A half-size board uses `s:0.5`; text then halves too. The 36 px label target applies at `s:1`.
- Common defaults: `p:1`, `t:0`, `alpha:1`, `labels:true`, no highlight. Numeric non-finite common states fall back to defaults; `p`/`alpha` clamp to 0..1. A view's scale is positive. Callers must supply a real Canvas2D context and load the manifest.
- `highlight` accepts an ID, an array of IDs, or an object of intensities, e.g. `{fat:0.7}`. Highlight does not change nutrient values. IDs are listed below.
- Pieces save/restore their context, draw no background, load no assets, use no DOM, and retain no frame history. A scene owns the ground. Time drives small motion, not a simulated physiological clock.
- `p` staggers and eases construction; structural elements rise with slight overshoot. Numeric bar lengths ease monotonically to their actual value. Numbers do not temporarily count through incorrect nutrient facts.
- `labels:false` is useful when a timeline supplies its own labels. The caller must preserve the necessary schematic/example qualifiers in the surrounding lesson.
- Default boards have 48 px outer margins, 44 px titles, 36 px labels/notes, rounded forms, and only `FLAT.C` colours. `FLAT.callout` provides leader lines. Amber indicates glucose/energy/transit tokens; coral highlights or denotes the insulin signal. Ion/water dots are cool colours, without energy glows.
- Custom labels, extreme values, more than the documented entry count, and composition into a smaller region need caller layout review. The pack is not a general automatic text-layout engine. Caller data are not nutritionally validated.

## Assets and states

### 1. `EXPLAIN.macronutrients`

File: [macronutrients.js](explain/pieces/nutrition/macronutrients.js).

- `mode:'energy'` (default): four linear bars at **4, 4, 9, 7 kcal/g**, all on a 0..9 scale. Carbohydrate/protein/fat are teal; alcohol is blue. The note distinguishes fibre and sugar alcohols from these approximate factors.
- `mode:'roles'`: four panels showing selected functions. Protein: building/repair and enzymes. Fat: energy, membranes and fat-soluble vitamin absorption. Carbohydrate: fuel. Alcohol: energy without an essential nutrient role.
- `highlight`: `carbohydrate`, `protein`, `fat`, `alcohol`.
- `.catalog`: four objects `{id,name,kcal,role,detail,kind}`. `items:[...]` replaces them, with up to four shown. `kind` selects a semantic symbol. This also supports other energy-factor comparison lessons; use the generic bars helper for a different domain/scale.
- `t` moves bead/chain details and highlight rings. Symbols are motifs, not chemistry. Cannot show actual protein sequence, fatty-acid structure, metabolism, recommended proportions, or alcohol health effects.

### 2. `EXPLAIN.nutritionMicronutrients`

File: [micronutrients.js](explain/pieces/nutrition/micronutrients.js).

- `.catalog` contains **13 vitamins and 13 selected minerals**, each with `{id,symbol,name,role,food,group}`. Each entry supplies one role and one food source. Badges are not pills, serving sizes or dosage recommendations.
- `group:'vitamins'` (default) or `'minerals'`; `page:0..3` displays four entries (one on the last page). `.pages(group)` returns 4 for either built-in group. Pages clamp to the valid range.
- `ids:[...]` selects up to four IDs in caller order; unknown IDs are skipped. For custom entries, `items:[...]` replaces the catalog. Supply a consistent group/title. Inputs are not mutated.
- Vitamin IDs in page order: `a,b1,b2,b3,b5,b6,b7,b9,b12,c,d,e,k`.
- Mineral IDs: `calcium,iron,magnesium,zinc,iodine,selenium,potassium,sodium,phosphorus,copper,chloride,manganese,molybdenum`.
- `highlight`: any catalog ID. `t` slowly moves decorative dots around the badge.
- The two showcase frames are selected catalog examples, **not the whole library**. Every default page is exercised by the checker.
- Cannot establish adequacy, bioavailability for a particular meal/person, deficiency, supplement need or safety. Food-source entries do not imply a specified serving meets a requirement. Choline and fluoride are not included; this is not a complete catalog of all nutritionally relevant substances.

### 3. `EXPLAIN.digestion`

File: [digestion.js](explain/pieces/nutrition/digestion.js).

- `mode:'tract'` (default): mouth, oesophagus, stomach, small intestine, large intestine, liver and pancreas. Frontal schematic; patient's right is viewer's left. Narrow pale ducts join the small intestine. Food travels in the wide lumen and does not enter liver/pancreas.
- `flow:0..1` explicitly positions the amber transit token. Omit it for a 14-second illustrative cycle driven by `t`. The token appears only after the structure is nearly built (`p>0.95`). The cycle is not transit-time physiology.
- `highlight` / `.anchor(name,V)`: `mouth,oesophagus,stomach,small,large,liver,pancreas`. Anchor returns a screen point for a tract callout. Unknown names use the small-intestine anchor. `.anchors` are local coordinates, for read-only reuse.
- `mode:'absorption'`: an enlarged symbolic villus. Sugars/amino acids enter blood; most dietary fats enter lymph first. Pulsing/travelling tokens show those routes. Text also says most water is absorbed in the small intestine.
- No realistic tissue scale, organ proportions, complete ducts, gallbladder, salivary glands, stomach chemistry, microvilli, intestinal segments, liver portal route, lipid packaging or measured absorption/transit rates. Absorption mode has fixed semantic colours and no part highlight option; use tract highlights or the common build/opacity state for this close-up.

### 4. `EXPLAIN.energyBalance`

File: [energy-balance.js](explain/pieces/nutrition/energy-balance.js).

- `mode:'expenditure'` (default): BMR, thermic effect of food and activity. Defaults `bmr:1400`, `tef:200`, `activity:600` **illustrative kcal/day**, total 2200. Shared linear bar scale is the largest component. The title explicitly says proportions differ among people.
- `mode:'balance'`: intake minus expenditure equals change in body energy stores. `intake:2200` by default, so the review example is balanced. Other values show a positive/negative result and the corresponding stores caption.
- `.total(options)` returns the three nonnegative components' sum. Numeric negative inputs clamp to zero; invalid values use defaults. `t` moves an energy token in the balance diagram.
- `highlight`: `bmr,tef,activity` for expenditure; `intake,expenditure,stores` for balance.
- No intake recommendation, individual BMR estimation, calorimetry, calorie-to-weight conversion, or prediction of adaptation. The three-component model omits separate adaptive-thermogenesis categories. BMR is strictly basal measurement, not interchangeable with a casually measured resting rate.

### 5. `EXPLAIN.bloodSugar`

File: [blood-sugar.js](explain/pieces/nutrition/blood-sugar.js).

- `mode:'response'` (default): two schematic glucose-rise curves, faster/higher and slower/lower. Both axes are relative, without clinical numbers or minutes. The comparison assumes equal available-carbohydrate portions. Curves are examples, not GI measurements or predictions.
- `progress:0..1` reveals data through that relative time. `p` independently builds the asset. `t` breathes the time cursor. At progress zero there is no completed curve.
- `.curves` / custom `curves:[{id,color,label,points:[[relativeTime,relativeRise],...]}]`. Finite points are interpolated linearly. Custom data get caller labels (or `Series 1/2`) at the revealed peak rather than an invented fast/slow description. Two callouts are supported. Points clamp to the 0..1 plot; use the generic `series` helper for other domains.
- `mode:'insulin'`: pancreas sends a dashed coral signal; amber glucose enters muscle and liver tissue modules. Muscle uptake increases, the liver stores glycogen, and a separate note says insulin reduces liver glucose release. Symbols do not imply actual anatomy. Glucose is not attached to or carried by insulin.
- `highlight`: `faster,slower` on the default chart; custom series IDs; `pancreas,muscle,liver` in insulin mode.
- Cannot diagnose glucose tolerance or diabetes, show a particular food's GI, predict a mixed meal, or equate sugars with fast and starch with slow. The qualitative curves are not a paired quantitative trial; their areas are not calibrated. Glucagon and full feedback dynamics are omitted.

### 6. `EXPLAIN.fibre`

File: [fibre.js](explain/pieces/nutrition/fibre.js).

- Compares soluble and insoluble fibre. The qualifier **some forms** is essential: some soluble fibres form gels and can slow glucose absorption; insoluble fibre can add stool bulk and support regularity.
- `gel:0..1` changes the illustrative gel opacity; `bulk:0..1` changes a symbolic stool-bulk element. Neither is a measured dose-response or a universal property of its category.
- `highlight:'soluble'|'insoluble'`. `t` moves small water dots/threads. Food examples are oats/beans and wheat bran/vegetables; the visible note says foods contain mixtures and many fibres feed microbes.
- Does not simulate viscosity, fermentation, microbiome composition, stool transit, or classify all fibres by effects. Solubility, viscosity and fermentability are distinct properties.

### 7. `EXPLAIN.hydration`

File: [hydration.js](explain/pieces/nutrition/hydration.js).

- `mode:'water'` (default): water's roles in transport, evaporative cooling and chemistry. `.jobs` / optional `jobs:[{id,title,detail}]` supports up to three role panels. `highlight`: `water,transport,temperature,chemistry` or caller job IDs. `t` moves water flecks.
- `mode:'electrolytes'`: sodium (Na+) is the main extracellular positive ion, potassium (K+) the main intracellular positive ion. Both occur on both sides; a visible note says the displayed counts are symbolic. `highlight:'sodium'|'potassium'`.
- No molecular geometry, concentration ratio, membrane potential, ion-pump operation, individual fluid requirements or electrolyte-replacement advice. The common water-drop motif is reusable outside nutrition too.

### 8. `EXPLAIN.nutritionLabel`

File: [nutrition-label.js](explain/pieces/nutrition/nutrition-label.js).

- A **fictional teaching excerpt**, intentionally not a compliant package label. `mode:'serving'` (default) explains serving size and Calories; `mode:'dailyValue'` explains %DV, low/high guidance, and added sugars within total sugars.
- `.example` / optional partial `data`: `containerServings:2`, `serving:'1 cup (240 g)'`, `calories:240`, `fatG:6`, `totalSugarsG:12`, `addedSugarsG:10`, `sodiumMg:460`.
- `servings` is the amount eaten, default 1. Frame 13 uses 2, yielding 480 Calories. It is independent of the package's number of servings. `.consumed(data,servings)` returns `{calories,addedSugarsG}`.
- `.dvPercent(amount,dv)` computes rounded arithmetic percent. The built-in DVs are fat 78 g, added sugars 50 g, sodium 2300 mg. It is **not** an FDA nutrient-specific rounding/compliance engine. Displayed percentages are 8%, 20%, 20% for this example.
- `highlight`: `fat,sugars,added,sodium` row IDs, and `servings` on the consumed-amount panel. `t` breathes the kit's callout rings.
- Serving size is an amount usually consumed, not a recommendation. 5% DV or less is low and 20% or more high, **per serving**. A 2,000 kcal reference is general guidance, not an individual's target. Some DVs use fixed nutrient reference amounts rather than being calculated directly from calories.
- No total-sugars %DV is invented. No complete ingredient list, allergens, mandatory label rows, special population labels or compliance validation. In custom examples, check that added sugars do not exceed total sugars, totals are consistent and the text fits.

## Shared primitives for other topics

`EXPLAIN.nutritionHelpers` provides reusable drawing parts, not just these eight boards. It uses only existing `FLAT` functions. No kit changes are requested.

```js
const H = EXPLAIN.nutritionHelpers;
H.symbol(ctx, 'water', 300, 350, {p:1,t,scale:1.2,color:FLAT.C.blue});
// Other motifs: carbohydrate, protein, fat, alcohol; any other key -> generic cell.

H.bars(ctx, [
  {id:'a',value:30,unit:'units',color:FLAT.C.teal},
  {id:'b',value:70,unit:'units',color:FLAT.C.blue},
], {x:430,y:200,w:520,rowH:120,h:36,max:100,p:1,t,labels:true});

H.series(ctx, [
  {id:'observed',color:FLAT.C.tealLt,points:[[0,2],[5,6],[10,4]]},
], {x:150,y:190,w:930,h:330,xMax:10,yMax:10,p:1,t});
```

`bars` returns bar-end anchors; it draws values/units but leaves category captions to the caller. Negative/invalid values become zero, positive values clip at `max`. `series` returns mapped point arrays, draws no axes/text, uses straight segments to avoid invented spline extrema, and clips coordinates into its zero-based domains. Supply points in x order to `series`; the blood-sugar wrapper sorts its own data. Both accept common highlight states and leave caller data untouched. These helpers use local coordinates; call them inside your saved/transformed context or an `H.begin`/`H.end` pair. `H.item` performs stagger/rise/overshoot; `H.call` wraps the actual `FLAT.callout` API. Motif counts carry no molecular meaning; this pack deliberately has no chemical-structure library.

## Review and checks

- Scene: [scenes/_assets-nutrition.js](scenes/_assets-nutrition.js), `window.SCENE.explain=true`, `fps=24`, `duration=15/24`.
- Frame manifest: [assets/nutrition/showcase.json](assets/nutrition/showcase.json). Frames 0..14; one or two per asset. Each is fully built at a fixed local animation time `t=2.4`. This is a contact-sheet source, not a 0.625-second teaching video.
- Checker: [scripts/check_nutrition.cjs](scripts/check_nutrition.cjs), run with `node scripts/check_nutrition.cjs`. It uses Node built-ins only; no install, browser or renderer. The strict mock does not silently invent unknown Canvas methods.
- Checks cover actual manifest load order and registration; all modes over build endpoints/intermediates and negative/large `t`; opacity/view restoration; no text with labels disabled; deterministic draw commands after out-of-order calls; all nutrient pages; empty/caller data; basic numeric invariants; 15 scene frames and matching JSON. The eight protected input files are compared against their pre-work SHA-256 hashes.
- Estimated text bounds and pairwise text overlaps are warnings, **not typography proof**. Leader routing, shapes, actual font widths, glows, balance and readability must be checked in Claude's rendered frames. No browser was started and no frames/videos were created here.
- Every run retains a separate timestamped receipt, including warnings or failures. A later pass does not replace an earlier receipt. The initial run passed 501 cases, before the subsequent catalog and layout refinements; use the latest receipt for the delivered code.
- Delivered-code check: [check-2026-11-26T17-53-56-742Z.json](assets/nutrition/check-2026-11-26T17-53-56-742Z.json) records **502 cases passed, zero execution errors, zero estimated-layout warnings**, including preservation hashes for all eight protected original files. No known missing API or render-time exception was found within the exercised contract. Actual Canvas/font output remains unrendered.

## Storage and scope

The planned peak additional output/staging/cache bound was **5 MiB (5,242,880 bytes)**; only source, small JSON receipts and documentation are written. There is no full-workspace copy, backup, install, cache build or deletion. The local disk-space preflight measured **308,901,601,280 bytes free** on C:, projecting **308,896,358,400 bytes** after that bound, above the 53,687,091,200-byte reserve. The named Workflow `space_guard.py` is not present in this folder; an equivalent local `shutil.disk_usage('.')` calculation was used. The post-check observation was **308,833,755,136 bytes free**; this is machine-wide free space, not an attribution of all changes to this pack. Source, manifest, review map, checker and documentation totaled about 96 KB before the final handoff note, plus small retained receipts. No files outside this folder were changed.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Nutrient bars own their labels and values. The Nutrition Facts card owns every nutrient row; tract organs and villus vessels own their callouts.

Use the existing options argument: `only: ['nutrition-label']`, `except: ['nutrition-label']`, or `parts: {'nutrition-label': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.nutritionLabel.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-nutrition.js), [nine stills](../../assets/nutrition/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.


## How does caffeine work?

`nutritionCaffeine` uses the shared page kit and direct Zoom, with a 16-second build clock.
A slumped neutral person raises a hand and unbranded mug to the mouth, then lowers both.
The marked head surface already contains the cell; that same cell grows with the shared camera.
Four large receptors have double-ring pockets and separate lower sugar slots. Blue adenosine
has a fused hexagon and pentagon plus a lighter sugar pentagon on a stalk. Teal caffeine has
the same fused core, three short stubs and no sugar; its occupied dock leaves the sugar slot empty.
Two adenosine arrivals activate docks and dim the cell's broad inner-edge glow in two steps.
The 60 px readout changes in place between `signal: normal` and `signal: dimmed`, amber while changing.
Stage 4 includes normal unbinding and all four caffeine arrivals; caffeine never displaces adenosine.
Each adenosine release restores one glow step immediately as its sugar leaves the pocket;
normal is restored during stage 4 and remains through caffeine filling and the coral `blocked` approach.
The camera returns to a person who lifts the head and shoulders into an upright posture;
sleep pressure stays HIGH, beside an inset with four 80 px docks, all retained molecules and `signal: normal`.

Parts: `desk`, `person`, `brain-focus`, `mug`, `sleep-pressure`, `pressure-name`,
`pressure-level`, `inset-name`, `receptor-inset`, `cell-surface`, `receptor-1` through
`receptor-4`, `adenosine-1` through `adenosine-2`, `caffeine-1` through `caffeine-4`,
`adenosine-name`, `caffeine-name`, `cell-name`, `signal-name`, `signal`, `title`, `stage`,
`note`, `half-life-note`. Molecules remain semantic objects at both endpoints of their paths.

A film scene can seek `p` or `phase`, select parts or set `labels:false` to hide the shared
annotations. Depicted molecule, cell and gauge names remain. Showcase frames 15, 16 and 17
are p=1 (upright, signal normal), p=0 (slumped) and p=0.5 (signal normal, caffeine filling).
Camera moves last 0.6 s; molecule moves last 1 s; the finished picture holds from 13.8 to 16 s.
Molecules, receptor counts, signal amplitude, pocket contact band and paths are schematic.
The same adenosine contact state drives dock activation and the glow at both scales.
Caffeine approaches from the side below the released sugar; blocked adenosine uses the gap beside the dock.
All six molecules remain separate throughout, including the blocked approach.
The final stage label continues through the 12.2-12.8 s zoom-out.
The inset retains the mechanism outside; it is not a second episode of binding.
