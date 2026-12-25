# Chemistry assets: API and review status

Built 26 November 2026 inside `chem-lab`, after reading `brief.md`,
`EXPLAIN.md`, `FACTS.md`, `flat.js`, `film.js`, all six existing pieces, the
manifest and `_explain-pieces.js`. This is an asset pack and a still review page,
not a narrated film. Scientific qualifications are in [FACTS-CHEM.md](FACTS-CHEM.md).

**All eight assets are implemented. The periodic table is complete:** its default
data source is [elements.js](explain/pieces/chem/elements.js), supplied by Claude
on 26 November 2026. It defines `EXPLAIN.chemElements` with all 118 atomic
numbers, symbols, names and category keys. This file was used unchanged.
The overview includes the La–Lu and Ac–Lr rows; the zoom shows readable names.

**Fix round 1, 26 November 2026:** the supplied `review/chem-sheet.png` and all
15 original frame views were opened before editing, including phone-width views.
Claude's rendering and chemistry review of that earlier candidate passed.
The flat shading and annotation collisions were visible in those
images. Its 17-frame revision was subsequently rendered by Claude.

**Fix round 2, 26 November 2026:** Claude's review found that the shaded molecules/bonds,
reaction stages/counts and larger text read well. The refreshed contact sheet
and both table frames were inspected before this update. Only table frames 2–3
change in this round; **their newly populated pixels still await rendering**.
No browser, computer-use tool, network, installation, audio or video generation
was used here.

| Asset | Entry point | Implementation state | Showcase frames |
|---|---|---|---|
| Atom | `EXPLAIN.atom` | Neutral Z=1–20, counted nucleus, shell model; hydrogen 1s probability projection | 0–1 |
| Periodic table | `EXPLAIN.periodicTable` | Complete 118-element overview, group-region zoom and detail; supplied `elements.js` | 2–3 |
| Bonds | `EXPLAIN.bonds` | Covalent sharing, ionic transfer, intermolecular hydrogen bond; shaded balls/bonds | 4–5 |
| Molecules | `EXPLAIN.chemMolecule` | All ten library entries, both representations; radial shading and rims | 6–7 show selected examples |
| Reactions | `EXPLAIN.reaction` | Four balanced examples; visible break/form stages and large independent side counts | 8–10 show selected examples |
| Energy | `EXPLAIN.energyDiagram` | Same exothermic/endothermic profiles; captions moved off curves | 11–12 |
| Matter | `EXPLAIN.matter` | Unchanged solid/liquid/gas comparison and temperature parameter | 13–14 |
| pH | `EXPLAIN.ph` | Same values/examples; scale numbers above bar, guides below | 15–16 |

## Files and integration

- `explain/pieces/chem/_helpers.js`: shared drawing utilities, CPK display colours.
- `explain/pieces/chem/atom.js`, `periodic-table.js`, `molecule.js`, `bonds.js`,
  `reaction.js`, `energy.js`, `matter.js`, `ph.js`: the eight APIs.
- `explain/pieces/chem/elements.js`: supplied 118-record data source, unchanged.
- `explain/_manifest.js`: ten chemistry entries after the existing entries.
  Helpers precede all pieces; `elements.js` immediately precedes the periodic
  table; molecule precedes bonds and reaction. Claude's registration is retained.
- `scenes/_assets-chem.js`: 17 independent frames, `explain:true`, `fps:24`,
  `duration:17/24`. It is a contact sheet, not an animation to watch at 24 fps.
  The extra reaction frame separates breaking from forming while retaining the
  original photosynthesis review frame.
- `assets/chem/showcase.json`: matching frame numbers and descriptions.
- `FACTS-CHEM.md`: label/claim register, basis and simplifications.
- `scripts/check_chem.cjs`, `assets/chem/verification-*.json`: offline checks and
  separate retained receipts. Earlier checks are not receipts for later edits.
- `assets/chem/fix-round-1/`: minimal pre-edit source snapshot and hash receipt,
  separate fix-round verification and delivery receipts. Original renders and
  earlier check results remain intact.
- `assets/chem/fix-round-2/`: six explicit pre-edit targets, dependency hashes,
  and fresh verification/delivery receipts for this round.

`flat.js`, `film.js` and the six existing pieces are unchanged; initial SHA-256
hashes are checked by the test script. `matter.js` and the manifest are also
unchanged this round. `KIT-REQUESTS.md` records an optional routed-callout API;
the chemistry helper implements it locally without changing FLAT.

## Shared call contract

```js
const V = { ox: 0, oy: 0, s: 1 }; // same as FLAT.view(640, 360, 1)
EXPLAIN.atom.draw(ctx, V, {
  z: 20, mass: 40, symbol: 'Ca', p: 1, t: 2, labels: true, highlight: 3
});
```

Each piece is an IIFE registered as both `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`. Except molecules, its local coordinate field is
1280×720. A view translates/scales that field. Molecules are centred at local
(0,0), with roughly 100 local pixels per bond unit.

Common options: `p` build progress (default 1, clamped 0–1); `t` seconds (default
0); `labels` (default true, false hides annotations and keeps chemical symbols and depicted content);
`alpha` (default 1); and piece-specific `highlight`. No drawing occurs at `p=0`
or `alpha=0`. Progress uses the existing stagger/easing kit, including a small
overshoot. Build-on means revealing a diagram, never physical creation of atoms.
Each draw saves/restores canvas state. There is no frame-history dependence.

Fully built showcase text is at least 28 px, normally 36–44 px. Only overview
table cell numbers/ranges use 10 px microtype; the zoom enlarges those numbers
to 28 px. Supplied symbols use 28 px in the overview; supplied names appear in
the zoom/detail, not the tiny cells. Molecule symbols are suppressed if their
balls cannot hold readable type. Their minimum type compensates for `V.s`;
other panels should retain the native 1280×720 field for this size guarantee.
Long caller-supplied text or custom layouts still need review.

Nested atom diagrams use colour-keyed captions instead of lines through shells.
Remaining leaders have explicit empty-space routes. pH guides stop before their
labels, with scale numbers above the bar. Energy captions sit outside curves;
the water angle has an arc and a route clear of its atoms and formula.

## Atom

```js
EXPLAIN.atom.draw(ctx, V, {z:8, mass:16, symbol:'O', p, t, labels:true});
EXPLAIN.atom.draw(ctx, V, {view:'cloud', p, t});
EXPLAIN.atom.data({z:20, mass:40}); // protons, neutrons, electrons, shells
```

- `z`: integer 1–20; default 6. `mass`: integer A≥Z, at most 60. Neutrons = A−Z.
  Supply a known isotope explicitly. The API checks arithmetic, **not isotope
  existence, stability or abundance**. Without `mass`, it chooses A=2Z (H:1)
  and labels it “Illustrative isotope”; this is not an abundance default.
- `symbol` is optional display text supplied by the caller, not a lookup. Keep
  it consistent with Z. The atom API does not automatically look it up; the
  separate `EXPLAIN.chemElements` array is available to callers.
- `view:'shell'` (default): exact neutral ground-state shell populations through
  Z=20. No ion charge/excited-state options. `highlight`: zero-based shell index,
  `'nucleus'` or `'electron'`. Electron dots stay fixed; the electron highlight
  can pulse without pretending electrons follow circular trajectories.
- `view:'cloud'`: always the **hydrogen 1s** model, explicitly labelled. It does
  not turn the selected multi-electron atom into a computed orbital. Dots are
  a fixed seeded probability sample with an enlarged nucleus, not electrons.
- Returns the data drawn; bad Z/A gives an explanatory caption and error object.

## Periodic table — complete

`draw(ctx,V,{elements,selected,highlight,group,period,focus,zoom,region,p,t,labels})`
defaults to `EXPLAIN.chemElements` from `elements.js` when `elements` is omitted
or `undefined`. An explicit array replaces the default, including `[]` for an
empty custom view; `null` and other invalid inputs produce an error caption.
Records have shape `{z,symbol,name,category}`. `validate(elements)` reports
`valid`, `complete`, `count`, `errors`; a complete index requires 118 unique
valid atomic numbers. This validation cannot verify scientific names/categories.

`position(z)` returns `{period,group,row,col}`. Periods 6/7 use main-table group-3
placeholders and detached 57–71 / 89–103 rows (display rows 8/9, columns 4–18).
These contain La through Lu and Ac through Lr respectively, in increasing Z.
Both rows sit below the seven main rows and are labelled Lanthanides/Actinides.
Detached records return `group:null`; do not infer a group-3 membership claim.

`selected` or `highlight` selects one atomic number. `group` and `period` are
independent numeric highlights; when both are set their union is outlined.
`focus:true` presents a selected supplied record at readable scale, with atomic
number, proton count, category and period/group. A partial custom array leaves
omitted cells without symbols; invalid records produce a caption, not a crash.

`zoom:0..1` eases eligible cells into a three-group, three-period enlarged region;
0 is the overview, 1 is the enlarged view. It defaults around `selected` (20
when omitted) and the highlighted `group`. Optional
`region:{groupStart:1..16,periodStart:1..5}` chooses the region origin.
`regionFor(options)` returns the clamped origin. A right-hand card presents the
selected record's number, symbol, name, category and period/group. Frame 3 shows
groups 16–18, periods 2–4, group 17 outlined, chlorine (Z=17) selected. The region
shows fluorine, chlorine and bromine alongside their neighbouring groups, with
names at 28 px and the selected name at 32 px. Frame 2 shows the entire table,
with all 118 symbols/numbers and category colours. The regional zoom covers
main-table cells; detached-row records can use `focus:true`.

`categories` exposes display tokens: `alkali`, `alkaline`, `transition`,
`postTransition`, `metalloid`, `nonmetal`, `halogen`, `noble`, `lanthanide`,
`actinide`, `unknown`. Colours are from FLAT and its mixes. These are display
conventions. The supplied file uses US name spellings, La–Lu as lanthanides and
Ac–Lr as actinides, and conservatively marks Z=113–118 as `unknown` (displayed
“Unspecified”). Those records still have names, symbols and positions. Group
highlighting follows position, independently of a record's category key.

## Molecules

```js
EXPLAIN.chemMolecule.draw(ctx, {ox:640,oy:340,s:1.4}, {
  id:'CH4', mode:'ball-and-stick', p, t, highlight:'C'
});
```

`id`: `H2`, `O2`, `N2`, `H2O`, `CO2`, `CH4`, `NH3`, `NaCl`, `ethanol`, `glucose`.
Additional reaction species: `HCl`, `Hplus`, `OHminus`, `NaPlus`, `ClMinus`.
`mode:'space-filling'` hides sticks and enlarges the atom discs; default is
`'ball-and-stick'`. `yaw`/`pitch` are radians. `spin` is optional yaw radians per
second (default 0); no bond vibration or geometry deformation is imposed.
`highlight` is a zero-based atom index or an element symbol. `labels:false`
keeps atom symbols and hides the detached formula/name caption.

`get(id)` returns the library record or null; `project(id,options)` returns
projected coordinates; `count(id)` returns element counts. `library` records
contain `atoms:{el,x,y,z,charge}[]`, `bonds:[i,j,order][]`, `formula`, `name`,
`note`, `view`. `bond(ctx,a,b,order,p,style,color)` is reused internally.

Water and methane/ammonia angles are constructed mathematically; perspective
angles on the screen are not the 3D angles. Solid wedges point toward the viewer;
hashed wedges point away. Depth-sorted circles now have a soft off-centre radial
highlight, shaded lower edge, faint rim and small rim highlight. Tube bonds have
a light-to-dark cross-section, including shaded wedges/hashes. CPK base colours
and all library geometry remain unchanged. This shading supplies visual depth,
not physical electron-density information. Space filling uses illustrative size
ratios, not calibrated van der Waals surfaces.
NaCl has a finite 4×4×2 fragment (16 of each ion); its lines indicate neighbours,
not covalent bonds. Glucose has all 24 atoms and correct ring connectivity, but
does not specify stereochemistry/anomer/chair form. Its crowded ball model uses
smaller discs. Ethanol is a rough conformation. No measurement tool is implied.

## Bonds

`draw(ctx,V,{kind,u,p,t,labels,highlight})`:

- `kind:'covalent'`: two hydrogen nuclei, two electrons moving into a shared-pair
  depiction. Overlapping circles are a schematic, not solved orbital surfaces.
- `kind:'ionic'`: one initially outer Na electron moves to the missing Cl position.
  The final labels are Na⁺/Cl⁻ with 10/18 total electrons. Inner electrons are
  explicitly omitted. The empty drawn Na outer ring is **not** its new valence
  shell. Crystal-wide attraction is stated, not calculated.
- `kind:'hydrogen'`: a dashed O–H···O connection between water molecules, partial
  charges δ+/δ− and two solid O–H bonds in each molecule.

`u` controls sharing/transfer/bond appearance independently of build progress.
Default `u=clamp(t/3)`. It does not loop. `highlight:true` emphasizes the shared
region, moving electron or dashed bond. Returns `{kind,u}`.

## Reactions

`draw(ctx,V,{id,u,duration,p,t,labels,highlight})` accepts `methane`, `water`,
`photosynthesis`, `neutralization`. `u` is clamped; otherwise `t/duration` with
default duration 8 seconds. It holds at products, rather than looping a reverse
reaction. `highlight:'a:0'` tracks one stable source atom ID. Returns `sample`.

Phases: reactants until u=.10; changed bonds open coral gaps during .10–.35;
atoms move during .35–.65; teal product bonds grow during .65–.90; products hold
after .90. A three-stage strip identifies break / regroup / form. Two separate
panels tally reactant and product atoms directly from their respective graphs,
using 48 px counts and 30 px element symbols with CPK colour keys. Small atom
balls use colour rather than tiny internal letters. The rendered diagram is
uniformly scaled, preserving angles while reserving the count area.
Bonds shared by both endpoint graphs stay present. Existing hydroxide O–H and
spectator ion positions are preserved in neutralization. The public `compile`,
`sample`, `audit`, `library` APIs expose mapping and conservation evidence.

The library is the supported equation source, not an arbitrary equation-string
parser. Positive integer coefficients up to 12 per term are supported by the
compiler; malformed/unbalanced definitions return errors. A scene builder can
provide another library record using existing molecule IDs, but must separately
verify its chemistry/layout. Atom-count balance alone does not establish a real
reaction or a valid mechanism.

**All movement is bookkeeping, not kinetics.** Bond breaking/forming costs and
releases energy but is not quantitatively tied to the energy diagram. Arbitrary
atom pairing must not be used for isotope/source tracing. In particular, the
photosynthesis net equation cancels water on opposite sides; its atom mapping
cannot teach the origin of evolved oxygen. This limitation is stated on screen.

## Energy

`draw(ctx,V,{kind,reactants,products,transition,units,u,p,t,labels,highlight})`:
defaults are reactants 0, transition 90, products −55 (exothermic) or +45
(`kind:'endothermic'`). These numbers are schematic, not measured reaction data.
`data(options)` returns `activation=transition−reactants` and
`deltaH=products−reactants`. Transition must exceed both endpoints.

The display calls the vertical axis enthalpy, the horizontal axis reaction
coordinate, marks the transition state and forward activation barrier, and
shows ΔH with its sign. `highlight` accepts `'reactants'`, `'transition'`,
`'products'`; otherwise a teaching pointer follows `u`, or cycles with `t/6`.
That pointer is not a particle. `units` is a caption, not a unit converter.
No multi-step/catalyst/free-energy/entropy calculations are included.

## Matter

`draw(ctx,V,{state,temperature,p,t,labels,highlight})`, with `state:'all'` default
or one of `'solid'`, `'liquid'`, `'gas'`; `highlight` takes a state name.
`temperature` is kelvin, default 300, clamped 0–1000; the drawn bar is an indicator
driven by this parameter, **not a DOM slider**. Every box contains 18 particles.
`particles(state,t,temperature)` returns their pure time-based coordinates.

Solid particles vibrate about lattice sites. Liquid particles on two counter-
rotating crowded rings slide past neighbours; these are prescribed teaching
paths, not molecular dynamics. Gas particles move faster through a much larger
area and reflect at walls; mutual collisions/interactions are not solved, so
projected particles may overlap. Speed scales as sqrt(T/300) for a fixed-mass
classical analogy. The 0 K limit freezes this classical animation; real quantum
zero-point motion is omitted. Phase is selected independently of temperature;
no boiling/melting point or substance is claimed.

## pH

`draw(ctx,V,{value,examples,p,t,labels,highlight})` clamps `value` to 0–14.
`data(value)` returns pH, pOH, hydrogen/hydroxide activities using the ~25 °C
aqueous relation. `examples` is an optional array of up to five `{label,ph}`
records; custom examples use staggered baselines and vertical guides below the
scale, and need short labels and a layout review if values/order change.
`highlight:'acid'|'base'` underlines the corresponding ion row.

Examples are approximate lemon juice 2, coffee 5, pure water 7, baking soda
solution 8.3, soapy water 10. Actual samples vary. H⁺ means hydrated proton,
not a free proton swimming through water. The ion counts are intentionally
qualitative; both species remain present. Neutrality at 7 applies near 25 °C,
not at every temperature. Concentrated solutions can lie outside this scale.

## Verification and remaining review

Run locally without dependencies:

```text
node scripts/check_chem.cjs assets/chem/fix-round-2/verification-NEW.json
```

Use a new receipt name; the script refuses to overwrite receipts. It loads the
actual manifest and all its files in a Node VM, then loads the review scene.
Its strict recording context checks called Canvas APIs, finite arguments,
nonnegative radii, valid alpha, balanced save/restore, labels-off, and p=0.
It checks composition/valence, 3D angles, shell/nucleon counts, 118 unique table
positions, rejection of unbalanced data, reaction conservation at 41 samples,
spectators, energy signs, matter containment, pH relationships, and repeatable
draw-command signatures after out-of-order frames.

Text bounds/overlap warnings use approximate font metrics. They are useful
layout checks, **not proof of readable rendered text or pixel determinism**.
The first check passed; the second exposed a methane symbol overlap warning.
Its view was changed and checked again; both earlier receipts remain intact.
The original final receipt was `assets/chem/verification-04.json`.
It passed 865 draw-contract cases and 75,723 assertions, with zero estimated
off-frame text or large-text overlap warnings. These assertion counts include
low-level canvas argument/state checks, not 75,723 independent scientific facts.

Fix-round checks additionally exercise intermediate/full table zooms, clamped
regions, distinct breaking/forming phases, a 28 px text floor and 20 px estimated
edge margins. The first fix-round receipt preserves two pH footer margin warnings;
the footer was then moved up. That round's receipt and totals are recorded in
`assets/chem/fix-round-1/delivery.json`.

Round 2 additionally checks the supplied data hash and manifest order, all 118
unique records, default versus explicit data, every overview symbol/number,
La–Lu and Ac–Lr order/category/placement, readable halogen names and chlorine
detail. It checks that drawing does not mutate the source data. Current results
and file hashes are in `assets/chem/fix-round-2/delivery.json`.

No known runtime exception remains in the tested calls. Approximate text checks
do not prove final font appearance or all line/shape collisions. The preceding
17-frame renders were reviewed; only the newly populated table overview and
halogen zoom need a fresh rendering pass. Watched animation remains unverified.

## Storage boundary

For the initial delivery, no workspace copy, backup tree, installation or deletion was performed. Planned
additional source/receipt space was bounded at 16 MiB, including temporary
source-write overhead. The pre-write C: free check was 309,778,321,408 bytes;
projected free after that bound was 309,761,544,192 bytes, above the required
53,687,091,200-byte reserve. The external Workflow helper was not read or invoked
because this task explicitly restricts work to this folder; a local Python
`shutil.disk_usage('.')` assertion applied the same reserve. No external project
state or approval was inferred from the supplied Director's Chair briefing.

Fix round 1 preserved only the 15 explicitly listed chemistry sources/docs/checker
in `assets/chem/fix-round-1/before/`: 111,674 bytes, reopened and hash checked.
This is not a full-workspace copy. Before that operation C: had 310,367,936,512
bytes free. A 16 MiB bound covered snapshots, edits, receipts and temporary
source-write overhead while retaining the 50 GiB reserve. No files were deleted;
the closing receipt records free space and hashes.

Round 2 preserved six edit targets (79,491 bytes), referencing unchanged modules
by hash, including the supplied data file and manifest. The pre-write C: check
was 310,046,597,120 bytes free; an 8 MiB bound covered all source, receipt and
temporary growth while preserving the same reserve. No full-workspace copy or
deletion occurred. The pre-edit files were reopened and their hashes verified.


## Why salt melts ice: chemRoadSalt

This 16-second Zoom piece uses EXPLAIN.pageKit and EXPLAIN.motion directly. The calm 1152 by 330 road band, thick ice patch, four 40-pixel salt grains and 101-pixel amber thin-film circle are present at the opening. The 36-pixel outer labels sit above or below the drawing, with leaders to their subjects. The focus box matches the enlarged circle; the inner frame and molecular geometry stay fixed. The shared direct camera enters at 1.4-2.0 seconds and returns at 10.0-10.6. Inside the film, a water molecule leaves at 2.2-3.3; another joins at 3.5-4.6. The touching salt pair separates at 4.8-6.0. A molecule leaves at 6.2-7.3 and another at 7.6-8.7; the join count stays at one. The edge retreats at 8.8-9.8. After the camera returns, the existing patch shrinks and darkens into wet slush at 10.8-12.4, holding through 16 seconds. Three departures use the same 225-pixel distance and 1.1-second duration. The brief pauses separate causes for readability. The two-row tally aligns leave and join with 60-pixel numerals; only the numeral that ticks turns amber during the following pause. The final slush uses a dark blue-grey mixed from the shared navy and dim text palette.

Outer parts: road, ice-patch, salt-grains, film, outer-leaders, patch-name, salt-name, film-name, road-name. Inner parts: ice-body, lattice, liquid-molecules, first-leaving, joining-then-leaving, last-leaving, sodium, chloride, ice-edge, ice-name, water-name, edge-name, leave-count, join-count. Shared annotations: title, stage, note. All retained molecular paint belongs to real named parts; no transient travel token is advertised. Part availability follows the shared camera view. labels:false hides title, stage and note while depicted words and counters remain.

A film scene can place the road view beside winter pavement footage, seek to the equal exchange or the unequal exchange, and select the film, ions or ice edge to explain the connection. The counter is a rates cartoon; ions remain scattered in liquid. No absolute molecular dimensions, hydration counts, fixed brine temperature or heating by salt are depicted. Factual basis: S001-S018. Existing showcase frames 0-16 retain their indices and commands; frames 17, 18 and 19 append p=1, p=0 and p=.5 respectively. The parts catalogue is unchanged.


## How fireworks make color: chemFireworkColors

This 16-second Zoom piece calls EXPLAIN.pageKit and EXPLAIN.motion directly. The outside picture is a calm burst spanning about 780 design pixels, with sixteen 30-pixel pellets and short radial trails in three groups. Red uses the palette's coral, green a shared teal-to-amber mix and blue its blue; these are subject colors. The 76-pixel red target has an amber outline and a visible flame from the opening. Only one burning star names the target; separate one-line color labels attach to their groups. White sparks remain unlabelled to leave room for the color names. The shared direct camera enters at 0.8-1.4 seconds, carrying a close view of the burning pellet with tall flame tongues and glowing dots representing molecules in its flame. It returns at 11.2-11.8, after the blue result has held for 0.8 seconds, with the final outside picture held through 16 seconds (4.2 seconds).

Two inner panels compare strontium chloride (SrCl) in the red star with copper chloride (CuCl) in a different blue star. Each title has two lines: the star color, then the full molecule name and formula together. Only red labels the higher and lower levels and the heat glyph; blue uses the same rungs and flame without those repeated words. Both 300-pixel lower rungs align and all rungs are 6 pixels thick; the red gap is 80 pixels and the blue gap 160 pixels, schematically. The 30-pixel electrons light amber only while moving. Heat marks, molecules, rungs, electrons, dim red light and blue light result labels, and the caption are present at the start of the inner view. Molecules sit in soft unoutlined glows. Panels end at y=578, the caption baseline is y=620 and the note remains at y=694. Shared moverPoint paths lift the red electron at 1.6-3.0, drop it at 3.2-4.4, lift blue at 6.1-7.5 and drop blue at 7.7-8.9. Each shared motion.mover packet is a filled result pill labelled light, in coral red or saturated palette blue. It travels about 253 pixels outward from the molecule in a clear lane, only after its drop: red at 4.5-5.9, blue at 9.0-10.4. Each packet ends beside its matching result label, which lights on arrival and remains lit. The caption lights when blue finishes; that result holds until the camera departs at 11.2. No packet is emitted during either lift. At exceptionally wide fallback font metrics the full blue molecule name takes a lower clear baseline.

Outer parts: red-stars, green-stars, blue-stars, red-trail, white-sparks, burning-star, red-name, star-name, green-name, blue-name, outer-leaders. Inner parts, each prefixed red- or blue-: panel, heading, molecule-name, flame, molecule, levels, electron, heat, result; red also has higher-name and lower-name. The inner drop-caption and the shared title, stage and note complete the parts. Packets are transient and unowned; they are not offered as selectable parts. labels:false hides only the shared annotations. A film can select the burning pellet, seek inside to either energy drop, or place the matched ladders beside a real burst. No absolute molecular dimensions, counts, wavelengths or flame temperature are drawn. Factual basis: F001-F016. Showcase frames 20, 21 and 22 append p=1, p=0 and p=.5; the parts catalogue stays unchanged.


## Baking soda vs baking powder: chemBakingSoda

This 16-second Comparison calls EXPLAIN.pageKit and EXPLAIN.motion directly. Two 550-pixel cut-away pans run from y 190 to 530. Opening batter starts at y 368, 22 pixels above the preceding layout to fit submerged grains and their backed labels above the heat bars. Brighter 40-pixel dashed starting-level ticks stay at y 372. A has two soda squares and two pointed recipe-acid drops; B has two soda squares, one fast-acid triangle and one slow-acid diamond. Active pieces are 52 pixels tall, becoming 38-pixel hollow grey spent shapes. Pair centres are 240 pixels apart; initial silhouette gaps are about 40-45 pixels. Grains start at y 429, at least about 30 pixels below the curved surface, and follow one quarter of the batter lift, staying inside it. B's slow pair stays fixed through the bowl beat and follows one quarter of its own oven lift. Using shared moverPoint, A's acids approach at 0.6-1.8 and 1.8-2.8 seconds; B's fast acid approaches at 0.6-1.8 and its slow pair waits untouched until the oven. Each pan has exactly two 16-pixel mixing bubbles directly above the meeting points, swelling to 64 pixels across. First swelling runs 1.8-2.8 and A's second 2.8-3.6, raising A 100 pixels and B 50. A's bubbles escape one after the other at 3.6-4.8 and 4.8-6.0 as its surface settles 15 pixels. Heat lines light and rise at 6.0-7.4. B's slow acid approaches at 7.4-8.6; its bubble swells at 8.6-9.6, lifting B another 49 pixels. A expands 14 pixels with oven heat without another meeting or release. At 10.8-13.0 both surfaces form darker domed crusts, then hold through 16. Both finish with the same 99-pixel rise and equal dome heights; these schematic heights do not measure gas yield. Four one-line 40-pixel grain labels have rounded navy backings at 85 percent opacity and 8-pixel padding, directly below their named grains: soda under A's first soda, acid under A's second drop, fast acid and slow acid under B's acids. Their backing-to-grain gaps stay below 20 pixels; labels follow the grains vertically and each acid's horizontal approach, with the fast name kept inside the left wall. Exceptionally wide fonts shorten fast acid and slow acid to fast and slow. The separate heat-state label is omitted. The aligned bowl/oven strips and 60-pixel counts show release times only, labelled releases. Only B's oven mark and count of two use coral. One centred reaction line lights during the releases; the shared note stays at y 694. Wide fonts also shorten the copy names, strip names, reaction and note where necessary.

Parts: title, stage, note, reaction, soda-name, buttermilk-name, fast-name, slow-name; each a- or b- copy has name, batter, pan, start-level, soda-1 through soda-2, bubble-1 through bubble-2, heat, bowl-name, oven-name, time-strip, release-1, release-2, count-name and count. A has acid-1 through acid-2; B has fast-1 and slow-1. All retained painted commands have real named ownership. labels:false hides only title, stage and note. A film can place the two pans beside kitchen footage, seek the bowl or oven release, or select the slow-acid grains and release strips. Factual basis B001-B014; no measured ingredient ratios, temperatures or gas shares. Showcase frames 23-25 append p=1, p=0 and p=.5; the existing parts catalogue is unchanged.


## Maillard reaction: chemMaillard

This 16-second Transformation calls EXPLAIN.pageKit and EXPLAIN.motion directly. A thick 1152-pixel example slice spans y 424-639 above a pan. The top plane and a front crust band (8-32 pixels) change from cream through tan, light brown and brown to deep brown; the pink-beige cut interior never changes color. Dark-backed one-line labels name the example and its still-wet inside below 100 degrees Celsius. A 14-pixel blue water film thins as three 60-pixel curls grow upward, one after another at 1.8-3.0, 3.0-4.2 and 4.2-5.4 seconds. The curls uncoil into thin, still vapor traces as the last water leaves; no curl is emitted after 5.4 seconds. The 60-pixel surface readout rises from the illustrative 21 degrees to about 100 at 0.6-1.8, stalls during water loss, then reaches about 140 at 5.4-6.6. It subsequently says above 140 degrees Celsius; its unnumbered bar keeps climbing during the join, rearrangement and browning.

The permanent close-up is connected to the top by a 56-pixel leader. The 110-116-pixel reactants travel together at 6.6-7.8 and touch at their contrasting marked ends. Their joined piece shifts down 18 pixels at 7.8-9.0. Six clearly visible 36-pixel sub-pieces already occupy the two bodies at frame zero. Three different shapes separate upward through and out of the window at 9.0-10.2 as aroma molecules; three more separate downward at 10.2-11.4 and lengthen their retained local bonds into a brown melanoidin chain on the food. The body outlines remain as the joined sugar-plus-amino-acid remainder. Labels sit beside each object on a small dark backing. The faint tan starts at 6.2, during the approach to about 140; successive surface-color and thickness changes accompany aroma separation, pigment separation, then two faster stages at 11.4-12.4 and 12.4-13.4. Coral outlines only the crust from 11.4 onward. The exact result holds at 13.4-16.

Parts: title, stage, note; surface-name, surface-temperature, fahrenheit, temperature-scale; pan, inside, surface, water-film, water-to-steam-1 through water-to-steam-3; example-name, inside-temperature; close-up, surface-leader; sugar-piece, sugar-reactive-end, amino-piece, amino-group; product-1 through product-6, brown-link; sugar-name, amino-name, reactive-name and their three name-leader parts. All 35 parts have real boxes and exist at the opening. A film can seek the wet-surface stall, select the marked join, follow the two product directions, or compare the crust to the wet interior. Geometry, counts, shades and playback time are schematic; approximate surface temperatures are at normal pressure. Facts M001-M014. Showcase frames 26-28 are p=1, p=0 and p=.5; earlier entries keep their indices and drawing commands.


## How rust forms: chemRust

This 16-second Flow uses EXPLAIN.pageKit and EXPLAIN.motion directly. A pale-blue dome rises to y 200 above a steel-grey cut-away plate spanning x 70-1210 and y 530-660. The 130-pixel plate clears the bottom note and contains the entire electron carrier. The drop, its salt-water label, the iron label, an oxygen carrier in air and an iron carrier inside the middle surface exist at the calm opening. The electron carrier starts hidden behind the iron carrier. The future pit has zero depth and the future rust has zero width, without an outline. The retained iron-and-rust part owns the whole surface and its developing product, so no empty selectable rust part is advertised.

Oxygen enters the right edge at 0.6-2.4 seconds. Iron rises into the water as Fe2+ at 2.4-3.5; its departure starts the bare pit. Its two electrons drop farther into the metal at 3.5-4.6 while the pit deepens to 20 pixels. The electron carrier stays 104 by 90 pixels, with a 36-pixel label, from separation through its 4.6-7.0 crossing and 7.0-7.7 docking below oxygen. There is no metal-contour clipping: the complete carrier fits below the pit. Only the final 0.3 seconds, 7.7-8.0, consume it upward at the metal interface. Oxygen changes to hydroxide in that same beat. Hydroxide rises into the water at 8.0-9.0. Fe2+ drifts outward at 9.0-10.3, then hydroxide drifts inward at 10.3-11.6. At 11.6-12.7 both carriers converge and are absorbed, their labels clipped away at their full font size. One porous, irregular brown patch grows from the meeting region through 13.4. It spans 280 by 125 pixels, x 700-980 and y 400-525, with separated flakes and water-filled gaps. Its 40-pixel rust label sits above it on a short leader that ends inside the growing upper flake. No ion label remains in the finished picture. The middle pit and outer rim stay bare; the result holds at 13.4-16.0.

Parts: title, stage, note, water, water-name, iron-and-rust and iron-name. Transient carriers and the arrival emphasis are unowned shared motion ink and are not offered as selectable parts. labels:false hides only the shared annotations. All labels use at least 36 design pixels; the title uses 44. The bottom note is centred at y 694: Not to scale. Salt helps the water carry charge, so iron rusts faster. If that exceeds the frame it uses Not to scale. Salt water carries charge, so iron rusts faster. Exceptionally wide fallback faces use Not to scale. Salt water speeds rusting. No font is reduced. The plate ends at y 660 to leave a clear gap above the note; its 130-pixel thickness therefore starts at y 530. The dome reaches y 200, filling the space above it. A film can place this cut-away as a full-frame explanation, seek the electron trip inside the plate, or select the water and iron surface. Showcase frames 29-31 remain p=1, p=0 and p=.5; the preceding 29 frames retain their commands. Geometry, ion counts, colors and playback speed are schematic; no physical rusting time is given. Facts R001-R013.


## How glow sticks work: chemGlowStick

This sixteen-second Zoom uses EXPLAIN.pageKit and EXPLAIN.motion directly. A 210-pixel-thick plastic sleeve spans x 70-1210, straight at the opening and bent into a shallow curve by 2.6 seconds. A 70-pixel inner glass tube holds muted pale-blue peroxide; the surrounding liquid is dull grey-teal. Only the inner tube cracks at 1.5-2.1, as its stage line appears. Plastic and glass labels sit beside their objects on short leaders. No light color is drawn in the opening.

The shared direct Zoom enters at 2.6-3.2 seconds and exposes a frame-filling cut-away with both liquids, jagged broken glass and three unlit word tokens. The 280 by 160 peroxide carrier moves with the blue liquid to the still 200 by 160 ester at 3.2-5.2. The touching bodies merge continuously into one 340 by 180 high-energy product at 5.2-6.8; its thick amber edge signifies energy, never light. At 6.8-8.6 that edge, labelled energy, travels to the 180-pixel round dye and closes around it. The source turns dull and loses its high-energy name; once the energy has reached the dye it reads used up. The amber edge uncoils through clear space above the token words, then closes around the dye. Only after the edge arrives does the dye turn light teal and grow outward rays, 8.6-10.4. No emission is drawn at the reactant meeting point. The camera returns at 10.4-11.0 with only the middle of the stick lit. A broad filled light teal liquid spreads both ways at 11.0-13.2, then holds through 16.0.

Parts: title, stage, note, plastic-tube, plastic-name, liquid, glass-tube, glass-name, outer-liquid, peroxide-liquid, broken-glass and dye. Reactant/product carriers and the travelling energy edge are unowned transient ink, excluded from the selectable list. All advertised parts have real geometry when their shot is visible. The liquids and tokens exist inside the opening device; the camera exposes them. labels:false hides only title, stage and note. Ordinary token words stay at 36 design pixels. The title is 44 pixels. A wide-font fallback shortens only the schematic note without reducing its font size.

A film can place the bent device as a broad cut-away, seek into the mixing seam, or select the dye to distinguish energy transfer from emitted light. All shapes, colors, dimensions, counts and times are schematic rather than a molecular model or measured reaction front. Facts G001-G012. Showcase frames 32-34 append p=1, p=0 and p=.5; earlier entries retain their indices and commands.
