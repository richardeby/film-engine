# Electronics assets

Twelve reusable pieces cover all nine topics in `brief.md`. Implementation and
offline checks are complete; **browser rendering and visual acceptance are pending**.
There is no narration, audio, rendered video, downloaded material or installation.
The two scenes are frame-indexed review sheets, not teaching films.

## Files and loading

Load `explain/_manifest.js` normally. Its thirteen appended entries load the pack
helper and twelve pieces after all existing entries. Each piece exports both
`EXPLAIN.electronics<Name>` and `EXPLAIN.pieces.electronics<Name>`.

- `explain/pieces/electronics/_helpers.js`: `EXPLAIN.electronicsKit`, using the
  existing FLAT palette, text, paths, arrows and glow plus native parts scopes.
- Twelve `.js` plug-ins in that directory, listed below.
- `scenes/_assets-electronics.js` and `assets/electronics/showcase.json`: 24 stills.
- `scenes/_parts-electronics.js` and `assets/electronics/parts.json`: nine stills.
- This guide and [FACTS-ELECTRONICS.md](FACTS-ELECTRONICS.md): claims, bases and limits.
- `scripts/check_electronics.cjs`: arithmetic, connectivity, runtime, parts and
  approximate layout checks; receipts under `review/electronics-check-*.json`.
- `scripts/check_electronics_scope.cjs`: starting-file identity and space checks.

Dependencies: `flat.js`, `film.js`, `parts.js`. No other pack is required. The
parts can be used with the native adapters documented in `MOTION.md`; the review
scene uses native `only`/`except`/transforms directly. No kit changes were needed.
The existing library and parts survey remain the retained baseline; this guide
and the new receipt's `inventory` are the electronics addendum.

## Common call, state and parts contract

```js
EXPLAIN.electronicsLED.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:1.25, alpha:1, labels:true,
  highlight:'circuit/resistor'
});
```

Every draw is synchronous, deterministic and stateless. It paints no background.
Coordinates are local 1280×720 design pixels. `V` maps geometry **and type**; use
`s:1` for the 36 px labels in the review frames. Type intentionally stays at least
36 design pixels; scaling a whole piece also scales its type.

| Option | Meaning |
| --- | --- |
| `p:1` | Build progress, clamped 0–1. Fades scopes and grows wire segments; never changes a circuit value. |
| `t:0` | Seconds on an illustration clock. Explicit state options override automatic state selection where documented. |
| `alpha:1` | Multiplies caller opacity, clamped 0–1. |
| `labels:true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact full part ID, ID array, or `{ID:amount}`. Routes through native scopes. Explicit `parts[id].highlight` takes precedence. |
| `parts`, `only`, `except` | The unmodified `PARTS.md` contract: build, hide, alpha, screen-pixel translation, scale, rotate, pivot and selection. |

Missing/nonfinite presentation values use defaults; invalid semantic numerical
examples return `{error}` and display an owned notice, not a fabricated circuit.
Enumerated illustration modes fall back as documented. The numeric solvers do
not silently substitute a valid value for a supplied invalid number.

```js
const V = {ox:0, oy:0, s:1};
const all = EXPLAIN.parts.list('electronicsBreadboard', V, {
  p:1, selected:'a3', railSplit:true
});
EXPLAIN.electronicsBreadboard.draw(ctx, V, {
  p:0, labels:true, only:['board/left-row-3'],
  parts:{'board/left-row-3':{p:1, dx:60, dy:20, highlight:1}}
});
```

Containment is parenthood: a resistor owns its bands/labels, a breadboard owns
strips and rails, a strip owns its contacts, a meter owns its display, selector
and jacks. Attached wires remain separate when moving a component; these assets
do not reroute wires or simulate a changed circuit. Every label is owned. Local
progress is resolved inside every scope, so a deeply nested part can build with
whole-piece `p:0`. No clipping fallback is used. Capture the intended state;
optional parts differ between modes. Closed bounds are geometric envelopes, not
pixel segmentation. Full IDs and parent relations are in the final check receipt.

## Pieces

All twelve are implemented, checked offline, and awaiting visual review.

### 1. Safety — `safety.js`

`EXPLAIN.electronicsSafety.draw(ctx,V,{focus:'overview', ...common})`

`focus:'overview'` shows four hazard cards; `'stop'` shows the stop boundary.
`t` gently pulses warning marks. Root parts: `mains`, `capacitors`, `static`,
`limits`, or `stop`, plus `title` and `note`. Cards own icons, headings and rules.
Showcase **0–1**.

Shows mains exclusion, retained capacitor charge, ESD precautions and signs to
stop. It gives no live-mains repair, discharge procedure, safe-touch voltage
threshold, lithium-cell repair or guarantee that unplugged equipment is safe.

### 2. Ohm's law and power — `ohms-law.js`

`EXPLAIN.electronicsOhmsLaw.draw(ctx,V,{voltage:5,resistance:1000, ...common})`

`solve(o)` and `draw` return `{voltage,resistance,current,power}` in V, Ω, A, W,
or `{error}`. Accepted `voltage:0..12`, `resistance:100..1000000`; finite numbers
only. Root parts: `circuit`, `calculation`; circuit children include `supply`,
`resistor`, `positive-wire`, `return-wire`, `current`. Showcase **2–3**.

5 V / 1 kΩ gives 5 mA and 25 mW; 9 V / 1 kΩ gives 9 mA and 81 mW. `t` moves a
conventional-current marker on wires. Shows a fixed resistor in ideal steady DC,
not nonlinear resistance, AC/reactive power, physical drift speed, temperature
or resistor derating curves. Displayed current/power are rounded and marked `≈`.

### 3a. Four-band resistor code — `resistor-code.js`

`EXPLAIN.electronicsResistorCode.draw(ctx,V,{digits:[1,0],multiplier:2,tolerance:'gold', ...common})`

Two integer digits, first 1–9 and second 0–9; multiplier exponent −2..6;
tolerance `gold` 5%, `silver` 10%, `brown` 1%, `red` 2%.
`decode(o)`/`draw` return `{ohms,tolerance,min,max,digits,multiplier,bands}` or
`{error}`. `bands` holds colour names and display hex values. `t` pulses the read
arrow. Root parts: `resistor`, `read-direction`, `result`, `digit-key`.
`resistor/band-1` through `band-4` own their colour/meaning labels;
`digit-key/digit-0` through `digit-9` own swatch and label. Showcase **4–5**.

The semantic colour samples deliberately use actual colour categories instead
of recolouring brown/red/black/gold to kit accents. Highlighting a band changes
its leader and labels; it preserves the encoded band colour. Shows 1 kΩ ±5%
and 220 Ω ±5%. Not a five-/six-band, SMD, temperature-coefficient or wattage code
decoder; the supported multiplier range is a subset of the full standard.

### 3b. Capacitors — `capacitors.js`

`EXPLAIN.electronicsCapacitors.draw(ctx,V,{kind:'electrolytic',charge:1, ...common})`

`kind:'electrolytic'` (default) is a polarized aluminium 100 μF / 16 V example;
`'ceramic'` is a nonpolar 100 nF / 50 V example with `104` marking. `charge:0..1`
selects voltage `5*charge`; it is an authored state, **not elapsed charge time**.
`state(o)`/`draw` return `{kind,capacitance,voltage,energy}` in F, V, J. `t` pulses
the energy indicator. Parts: `capacitor/{leads,body,polarity}` and `properties`
with value/rating/formula/voltage/energy labels and charge indicator. Showcase **6–7**.

Explains polarity, ratings, charge storage and `E=½CV²`. Markings are illustrative
parts, not identified purchasable models. Does not show ESR, leakage, charging
curves, capacitor chemistry in general or a discharge method. The negative
stripe claim applies to the drawn aluminium electrolytic, not every capacitor.

### 3c. Diode — `diode.js`

`EXPLAIN.electronicsDiode.draw(ctx,V,{bias:'forward', ...common})`

`bias:'forward'` default or `'reverse'`; `state`/`draw` return `{forward,current}`.
The current-limited 5 V / 1 kΩ example assumes a 0.7 V silicon forward drop;
reverse leakage is omitted. `t` moves markers only when forward biased.
Parts: `physical-diode/{leads,body,cathode-band,anode}`, `circuit/{source,resistor,diode,...wires}`,
`model`. Showcase **8–9**.

Matches anode/cathode, cathode band/bar, bias orientation and a 4.3 mA example.
Not a universal 0.7 V turn-on threshold, exponential I–V model, rectifier waveform,
Zener application or reverse-breakdown demonstration.

### 3d. LED resistor calculation — `led.js`

`EXPLAIN.electronicsLED.draw(ctx,V,{supply:5,forwardVoltage:2,targetMA:10,resistance:330, ...common})`

`solve`/`draw` return `{supply,forwardVoltage,targetMA,resistance,idealR,current,power}`
or `{error}`. Supply 1–12 V; `0<Vf<supply`; target 1–20 mA; selected R
100–100000 Ω and at least the calculated nominal minimum. Model current must
not exceed 20 mA. These are this asset's limits, not universal LED ratings.

Default: `(5−2)/.010=300 Ω`; selected **330 Ω**, nominal actual **9.09 mA**,
resistor power **0.0273 W**. Alternative showcase: 3.3 V, Vf 2 V, target 5 mA,
minimum 260 Ω, selected **270 Ω**, nominal actual **4.81 mA**, **0.0063 W**.
Parts: `circuit/{supply,resistor,led,positive-wire,top-wire,return-wire}`;
`circuit/led/{symbol,light,anode,cathode,value}`; `calculation` owns each line.
`t` moves current markers and subtly varies illustrative light. Showcase **10–11**.

The chosen resistor is displayed on the circuit; `R(min)` appears in the
calculation. No automatic preferred-value selection or tolerance/worst-case
optimization. Check actual LED Vf/current limits and resistor rating/tolerance;
a nominal target is not a guaranteed current limit across component variation.

### 4. Transistor switch — `transistor-switch.js`

`EXPLAIN.electronicsTransistorSwitch.draw(ctx,V,{on:true, ...common})`

`on:boolean` fixes the state; omitted, `t` repeats 3 s OFF then 3 s ON.
`state`/`draw` return `{on,baseCurrent,collectorCurrent}`. Fixed 5 V, 1 kΩ
resistive load; 3.3 V control through 4.7 kΩ; VBE=0.7 V and VCE(sat)=0.2 V
assumptions. OFF model current 0; ON nominal base 0.55 mA, load 4.8 mA.
`circuit` owns supply/load, transistor B/C/E branches, base resistor, control,
ground and wires; `state` owns explanatory lines. Showcase **12–13**.

This is a schematic topology, not a specific transistor pinout or proof of
saturation for an arbitrary device. There is no inductive load, motor driver,
flyback design, analog gain, switching transient or gate-threshold claim.

### 5. Breadboard — `breadboard.js`

`EXPLAIN.electronicsBreadboard.draw(ctx,V,{selected:'a3',railSplit:true, ...common})`

`net(hole,o)` returns all connected hole IDs, or `[]` for an unknown ID. Names:
`a1..j6`, `plus1..plus6`, `minus1..minus6`. `a–e` connect within each numbered
row; `f–j` connect separately. The center channel isolates the halves; adjacent
rows do not connect. Rails are distinct, split between rows 3/4 by default;
`railSplit:false` makes each rail continuous. `draw` returns `{selected,connected,railSplit}`.

Hierarchy: `board/{body,channel,left-row-1..6,right-row-1..6,rail-plus,rail-minus,...labels}`.
Each row owns `strip` and its five named contacts; each rail owns segment(s)
and their contacts. `t` pulses selected contacts. Showcase **14–15**, parts **3–5**.

The shortened, exposed-strip board is a connectivity model, not a product
blueprint. Rails are not connected to a source and do not intrinsically carry
voltage. Their colours/signs are markings. Verify an actual board unpowered;
rail breaks, orientation and counts vary. No inserted component or autorouting.

### 6. Symbol matching — `symbols.js`

`EXPLAIN.electronicsSymbols.draw(ctx,V,{page:'passive', ...common})`

`'passive'`: resistor, nonpolar capacitor, cell. `'semiconductors'`: diode, LED,
NPN. Each named root owns `symbol`, `match`, `physical`, `name`, `detail`;
physical owns leads/body. The resistor symbol is the IEC rectangle, cell long
plate is positive, diode bar is cathode, LED arrows point out, NPN emitter arrow
points out. `t` pulses the matching dot only. Showcase **16–17**.

Physical shapes are generic and not to scale. No fixed package pin order,
complete symbol reference, earth-ground equivalence or electrical connection
between paired drawings. Dotted matching lines are explanatory only.

### 7. Multimeter — `multimeter.js`

`EXPLAIN.electronicsMultimeter.draw(ctx,V,{mode:'voltage',open:false, ...common})`

`mode:'voltage'|'current'|'continuity'`; unknown falls back to voltage.
`state`/`draw` return `{mode,reading,unit,powered}`. Fixed ideal 5 V / 1 kΩ
circuit: **5.00 V** across, **5.00 mA** in series. The current view actually
removes the wire link and inserts the leads into that gap, with red in `mA`.
Voltage uses `COM` and `VΩ`. Continuity substitutes a separate unpowered wire;
`open:true` draws a break and displays `OL`, otherwise `BEEP` as a text stand-in.

Parts: `circuit` with source/resistor/wires or test-wire, `meter/{case,display,selector,jack-com,jack-volts,jack-milliamps}`,
`black-lead`, `red-lead`, procedure/note. `t` moves illustrative current on powered
wire segments. Showcase **18–19**; continuity appears in parts **6–8** and is
also checked open/closed offline.

Generic meter face and selector positions, not an operating manual for a
specific model. Beep thresholds, fuse ratings, ranges and jack arrangement vary.
Ideal loading/burden voltage omitted. No mains, AC, resistance calibration,
oscilloscope or fault diagnosis from one reading. Blue-light ink represents the
black COM lead for contrast; electrical meaning is explicit, not colour alone.

### 8. Soldering — `soldering.js`

`EXPLAIN.electronicsSoldering.draw(ctx,V,{mode:'steps',step:2,phase:1, ...common})`

`step:0..4` (rounded/clamped) selects clean/tin, heat pad+lead, feed at joint,
withdraw solder then iron, cool/inspect. Omit step for a 2 s illustration per
stage followed by a hold at 4. `phase:0..1` selects within-stage motion; an
explicit step defaults to phase 1. During withdrawal, solder moves first in
phase 0–.4; the iron moves in .5–1. `mode:'joints'` shows good wetting versus
suspect poor wetting. `state` returns step/phase; draw adds mode.

Parts in steps: `workpiece/{board,pad,lead,fillet}`, `iron/{handle,tip}`,
`solder-wire`, `steps/step-0..4`, labels. Comparison: `good-joint`, `suspect-joint`
with the same children, and explanatory notes. Showcase **20–21**.

Solid simpler version: magnified through-hole cross-section and schematic tool
motion; no hands, real-time solder fluid simulation, cleaning procedure, exact
temperature, dwell time or workmanship certification. Both suspect and good
fillets use the same material colour. Matte lead-free joints are not labelled
bad merely for being matte; inspection alone cannot prove electrical integrity.

### 9. Debugging — `debugging.js`

`EXPLAIN.electronicsDebugging.draw(ctx,V,{step:0,result:'check', ...common})`

Steps 0 power, 1 ground, 2 signal. Explicit step is rounded/clamped; omitted it
cycles emphasis every 3 s. `result:'check'|'pass'|'fail'`; default `check` and no
automatic pass/fail. Return `{step,result}`. Roots: `power`, `ground`, `signal`,
two `pass-arrow-*` edges and `decision`. Nodes own their labels and active mark;
decision owns headline and instructions. Showcase **22–23**.

Gives a useful diagnostic priority: supply at load, intended 0 V return, then
stage-by-stage signal. Failure stops progression and calls for de-energized
changes/rechecks. A heuristic, not an exhaustive diagnostic algorithm; not all
signal faults are visible on a DC meter. Ground means circuit reference here,
not protective earth.

## Verification and Claude handoff

Run with fresh receipt tags (existing receipts are never overwritten):

```text
node scripts/check_electronics.cjs <tag>
node --expose-internals scripts/merge_audit.cjs electronics-<tag>
node scripts/merge_trace.cjs electronics-<tag>
node scripts/check_electronics_scope.cjs <tag>
```

`review/electronics-check-r5.json`: **63/63 checks**, **732 draw calls**, 39
semantic variants, minimum 36 px type and zero estimated text overflow/overlap
warnings. All 33 review frames execute deterministically after unrelated
frames, with the library frozen. Checks include empty selections, labels off,
zero build/alpha, hierarchy/ownership, child build at p=0, actual paint movement,
screen-pixel child movement under parent scale, highlights, hidden/excluded
parts, input guards, numeric examples and breadboard connectivity symmetry.

The same receipt contains every captured part and a **`labelInventory` of all
39 tested variants**, connecting the fact ledger to exact displayed text.
Numerical display families for other accepted parameters are defined by the
documented solvers, not a finite list of possible numbers.

Earlier evidence is retained: r1 had one assertion failure (stroke bounds omitted
in the test's expected iron-tip coordinate) and text-layout warnings; r2 passed
56 checks with two symbol-page overlap warnings; r3 exposed highlight tinting
of a semantic resistor band. r4 fixes that by resolving native highlight before
painting the true band colour, and verifies preservation. No failure receipt
was rewritten. A final r5 check also verifies boolean and numeric native highlights agree.

`review/merge-audit-electronics-final2.json`: 506 manifest files, 41 packs, no
overwrites, load errors, extra globals or top-level bindings.
`review/merge-trace-electronics-final2.json`: **769 retained frames**, 753 exact
historical command matches plus **16 already-recorded expected changes**,
**zero unexpected differences**, zero errors. The 24 new frames are explicitly
reported as additions without a prior baseline; two reordered-load checks cover
all 793 frames and have zero order errors.

The one necessary tooling change is `scripts/merge_trace.cjs`: a wholly new
pack can be recorded as added without inventing a baseline. A missing frame in
an existing pack still throws. Existing retained receipts/expected differences
were not changed. Original manifest and trace script are retained under
`review/electronics-before-sources/`, verified against the initial hashes.

Render `_assets-electronics` frames **0–23** and `_parts-electronics` **0–8**.
The parts outline overlay intentionally uses the kit's small debug type; all
teaching labels remain 36 px or larger at identity view. Review actual fonts,
leaders/probe routing, band colours, polarity, component alignment, transparency,
and readable joint shapes. Also inspect build p=.35/.7, NPN t=2.9/3.1 and solder
step 3 phase 0/.4/.75/1. No render or watched movement is claimed here.

**Known render uncertainty:** no missing API/undefined member was found in the
exercised paths. Canvas/real-font appearance, actual debug-overlay crowding and
arbitrary composed layouts remain unverified. Approximate text metrics are
not pixels. No runtime fetch, image decoder, font download or external resource
is needed.

## Storage and scope

The local starting inventory hashes **1,719 files** (43,212,933 bytes); it is a
hash record, not a workspace copy. Pre-write free space: **315,419,566,080 bytes**.
Peak task growth bound: **33,554,432 bytes (32 MiB)**, including receipts and
temporary output. Reserve: **53,687,091,200 bytes (50 GiB)**. Projected initial
free space: **315,386,011,648 bytes**. The Workflow helper is outside the allowed
folder and absent here, so Node `statfs` enforced the same fixed floor locally.

Only two pre-existing project files were intentionally edited: the manifest
(append-only entries) and trace checker (new-pack handling). The live
`codex-log-20261126-185035.jsonl` is also changed by session logging and is reported
separately, not claimed byte-identical. All kit files, other packs, existing
scenes and retained baseline receipts are hash-checked. No deletions, full
workspace copies, external writes or network requests occurred. The final scope
receipt records final free space, actual added bytes and every changed file.
