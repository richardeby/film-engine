# Hardware assets

Built from `brief.md` on 26 November 2026. Eleven reusable pieces cover all eight
requested topics. This is an asset pack and an eighteen-frame still review page;
there is no narration, audio, video export or browser render.

**Status: implementation and offline checks complete; visual review pending.**
The code has not been seen as pixels. Claude must render the showcase and check
typography, leader lines, occlusion, animation feel and teaching clarity. The
offline checks do not substitute for that review.

## Files and loading

- `explain/pieces/hardware/_helpers.js`: pack-local drawing helpers.
- `explain/pieces/hardware/{cpu,instruction-cycle,memory-hierarchy,transistor,logic-gates,half-adder,binary,motherboard,compute-compare,storage,boot}.js`:
  the eleven plug-ins; each has a call/options header and registers in both
  `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.
- `explain/_manifest.js`: appends helpers and pieces after the existing entries.
  `logic-gates.js` precedes `half-adder.js`, which uses its gate symbols.
- `scenes/_assets-hardware.js`: eighteen independent stills; `explain: true`,
  `fps: 24`, `duration: 18 / 24`.
- `assets/hardware/showcase.json`: frame numbers and descriptions.
- `FACTS-HARDWARE.md`: label/claim inventory, textbook basis and simplifications.
- `scripts/check_hardware.cjs`: dependency-free Node validation, never a browser.
- `assets/hardware/protected-files.json`: before-work SHA-256 identities for the
  kit, existing pieces and existing review scene. They are checked on every run.
- `assets/hardware/validation-r*.json`: retained check receipts, kept separately.

The manifest is the only existing file changed. No kit changes were needed;
there is no `KIT-REQUESTS.md`. No files were deleted or copied as backups.

## Common contract

```js
const V = FLAT.view(640, 360, 1); // identity for this pack's page coordinates
EXPLAIN.cpu.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.4),
  t,
  labels: true,
  alpha: 1,
  highlight: { l3: 1 },
});
```

Every piece uses local coordinates within a 1280 x 720 page. `V={ox,oy,s}` maps
the entire piece, including text; omitted `V` is identity. Use `s=1` for the
showcase's minimum 36 px labels (titles are 48 px). Scaling down also scales type.
Pieces do not paint a background. A scene supplies `FLAT.ground` and optionally
`FLAT.vignette`, as the review scene does.

| Option | Behavior |
|---|---|
| `p` | Build progress 0..1, default 1. Zero draws no content. Shapes stagger, rise and gently overshoot; labels use the kit's easing and callouts. Can be scrubbed in either direction. |
| `t` | Time in seconds, default 0. All movement derives from this value; no accumulation, wall clock or unseeded randomness. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `alpha` | Whole-piece opacity 0..1, default 1; preserves the caller's context. |
| `highlight` | A part name, an array of names, or a map `{name: strength}`. Coral emphasizes selected parts. Dynamic amber indicates signals or active values. Some line highlights are binary; panel strength is continuous. |

Options are not mutated. Finite numeric controls are bounded; unsupported modes
fall back to the defaults described below. A real Canvas 2D context, the kit and
manifest load order remain required. This is not a general parser for arbitrary
malformed input. Pack-specific helpers stay in `_helpers.js` and use `FLAT.C`.

## 1. Inside a CPU

```js
EXPLAIN.cpu.draw(ctx, V, { p, t, detail: 'package', cores: 4, highlight: 'l3' });
EXPLAIN.cpu.draw(ctx, V, { p, t, detail: 'core', highlight: ['alu', 'registers'] });
```

`detail` is `package` (default) or `core`. `cores` is 1..4, default 4, and affects
only the package view. Highlights: `core0`..`core3`, `l1`, `l2`, `l3`, `control`,
`alu`, `registers` (also `package`). Signal accents provide secondary motion.

Shows cores, private L1/L2, shared L3, and one core's control unit, ALU, register
bank and separate L1 instruction/data caches. This is one possible architecture,
not a die floorplan, transistor count, cache-size comparison or complete CPU.
L2 and L3 sharing differ among processors. Frames **0–1**. **Implemented; visual pending.**

## 2. Fetch, decode, execute

```js
EXPLAIN.instructionCycle.draw(ctx, V, { p, t, duration: 6, a: 5, b: 3 });
EXPLAIN.instructionCycle.draw(ctx, V, { p: 1, phase: 0.97, t, highlight: 'registers' });
const state = EXPLAIN.instructionCycle.state({ phase: 0.97, a: 5, b: 3 });
```

`phase` 0..1 overrides time. Otherwise `t/duration` repeats the same isolated
instruction example; `duration` defaults to 6 seconds. This is a teaching loop,
not a program repeatedly modifying register state. Operands `a,b` are integers
0..99; defaults 5 and 3. ADD writes R1 and preserves R2.

| Phase | State |
|---|---|
| 0 to below 1/3 | Fetch; instruction arrives at 0.22; PC advances at 0.28. |
| 1/3 to below 2/3 | Decode. |
| 2/3 to 1 | Execute; writeback occurs at 0.92 and holds through 1. |

`state` returns `phase,stage,fetched,written,a,b,result,pc`. `draw` additionally
returns stage `name`. Highlights: `fetch,decode,execute,memory,pc,ir,control,alu,registers`.
Shows a memory/cache source, program counter, instruction register, control unit,
ALU, operands and writeback. Cannot show pipelining, branch prediction, hazards,
exceptions, variable instruction sizes or a real ISA encoding. The illustrative
fixed-width instruction advances PC from `0x100` to `0x104`. Frames **2–3**.
**Implemented; numerical and phase checks passed; visual pending.**

## 3. Memory hierarchy on a logarithmic axis

```js
EXPLAIN.memoryHierarchy.draw(ctx, V, { p, t, highlight: 'ram' });
EXPLAIN.memoryHierarchy.draw(ctx, V, {
  p, t,
  data: [
    { id: 'a', label: 'Cache A', ns: 2, valueLabel: '2 ns' },
    { id: 'b', label: 'Memory B', ns: 200, valueLabel: '200 ns' },
  ],
  domain: [1, 1000],
});
```

Default rows: registers ~0.3 ns, L1 ~1 ns, RAM ~100 ns, SSD ~100 microseconds,
HDD ~10 milliseconds. Registers use a declared illustrative one-cycle ~3.3 GHz
assumption; these are not universal timings or measurements.

Accepts up to six valid positive finite `ns` values, bounded from 1e-6 through
1e15. Invalid rows are ignored; an empty/invalid list falls back to defaults.
`label` is shortened to 13 characters and `valueLabel` to 12 to protect layout.
Do not supply a `valueLabel` inconsistent with `ns`; caller-supplied claims are
the caller's responsibility. Highlight by row `id`.

`domain:[minNs,maxNs]` defaults to `[0.1,1e7]`, rounds outward to decade bounds
and expands to include the data. Public `normalize(data)`, `domain(rows,requested)`,
`x(ns,domain)` and `DEFAULTS` support reuse; pass normalized rows to `domain`.
The plotting range is x=330..960; x is proportional to log10(ns). Each decade is
an equal horizontal distance. Sparse tick labeling in wider domains can skip
decades, with exponent labels still showing the actual values. Markers build at
their correct x positions instead of sweeping through false values.

Shows orders of magnitude in access latency. It does not show capacity,
bandwidth, a measured workload, or imply that an individual CPU instruction
fetches all these devices in order. Frame **4**. **Implemented; scale/unit checks passed; visual pending.**

## 4. Transistor, gates and half adder

```js
EXPLAIN.transistor.draw(ctx, V, { p, t, on: true, highlight: 'channel' });
EXPLAIN.logicGates.draw(ctx, V, { p, t, mode: 'overview', a: 1, b: 0 });
EXPLAIN.logicGates.draw(ctx, V, { p, t, mode: 'single', kind: 'NAND', a: 1, b: 1 });
EXPLAIN.halfAdder.draw(ctx, V, { p, t, a: 1, b: 1 });
```

**Transistor:** ideal enhancement nMOS at fixed positive drain-source bias.
`on` fixes the state; omitted, time alternates OFF/ON every three seconds. Gate,
insulator, n+ source/drain, p-type body and inversion channel are separated.
The amber spark follows conventional current from drain to source, never through
the insulating gate. Highlights: `gate,source,drain,channel` (also `body`).
It cannot show CMOS transistor networks, analog curves, depletion, leakage or
charge transport physics. Frames **5–6**. **Implemented; visual pending.**

**Logic gates:** `mode:'overview'` is default. Single mode supports `kind:'AND'|'OR'|'NOT'|'NAND'|'XOR'`
(default NAND; an invalid explicit kind falls back to AND). Inputs `a,b` accept
0/1 or booleans. Missing bits use a time-driven input sequence 00,01,10,11,
at `stepDuration:1.5` seconds per row. NOT ignores B. Overview repeats NOT A
across B's two possibilities, so all five gates fit in one shared truth table.
Highlights: gate names and `input,output` stubs. Public `evaluate(kind,a,b)`,
`truthTable(kind)`, `inputs(o)` and `KINDS` provide exact Boolean results.

`symbol(ctx,x,y,w,h,kind,o)` is independently reusable within a Canvas transform.
Input stubs begin at x-28; two-input ports are y+h/4 and y+3h/4; NOT's sole port
is y+h/2. Output stub ends at x+w+44, y+h/2. NAND/NOT inversion circles occupy
x+w through x+w+18. Gate geometry, values and tables share the Boolean functions.
No gate delays, voltage waveforms, metastability or transistor implementation.
Frames **7–8**. **Implemented; all truth tables checked; visual pending.**

**Half adder:** same input/time behavior as gates; draws XOR and AND with explicit
branch dots and one wire bridge for an unconnected crossing. `evaluate(a,b)` and
`draw` return `{a,b,sum,carry,total}`. Highlights `XOR,AND,sum,carry`. No carry-in;
does not pretend to be a full adder. Frame **9**. **Implemented; all four cases checked; visual pending.**

## 5. Binary, hex and bytes

```js
EXPLAIN.binary.draw(ctx, V, { p, t, value: 175, highlight: 'low' });
EXPLAIN.binary.draw(ctx, V, { p, t, start: 0, rate: 2 }); // two counts per second
const representation = EXPLAIN.binary.convert(175);
```

`value` fixes an unsigned byte (rounded/clamped 0..255). Omit it to count
`start + floor(t*rate)` modulo 256. `start` defaults to 0, `rate` to 1; rate 0
holds. Bits change discretely, since intermediate bit fractions would be false.
Build motion and small active-bit glows are independent of counting.

Highlights `bit0`..`bit7` with bit0 the rightmost least-significant bit, and
`high,low` for the two nibble brackets. `convert`/`draw` return
`value,bits,hex,nibbles,weights,terms`. Shows place weights, bit values, weighted
sum, hex digits and decimal equivalents. Cannot show signed integers, floating
point, byte order in memory, character encodings or wider words. Frames **10–11**.
**Implemented; every value 0..255 round-trips correctly; visual pending.**

## 6. Motherboard

```js
EXPLAIN.motherboard.draw(ctx, V, { p, t, highlight: ['socket', 'ram', 'm2'] });
const a = EXPLAIN.motherboard.anchor('socket', V);
```

Highlights/anchors `socket,ram,pcie,chipset,m2,power,cpuPower,io`.
`ANCHORS` exposes local coordinates. Shows eight labeled component groups,
including distinct CPU and board power connectors. Common connector shapes,
slot keying, socket retention arm, mounting holes and a chipset heatsink supply
detail. Traces are decorative, not a connectivity map. No electrical pinout,
lane allocation, compatible-board specification or installation instructions.
Frame **12**. **Implemented; visual pending.**

## 7. CPU and GPU

```js
EXPLAIN.computeCompare.draw(ctx, V, { p, t, workload: 'both', highlight: 'gpu' });
```

`workload` is `both` (default), `serial` or `parallel`. It controls conceptual
activity accents; it is not a workload simulator. Four drawn CPU cores have
larger control/cache-like blocks. Forty-eight drawn GPU arithmetic lanes are
grouped, not depicted as equivalent independent CPU cores. CPU highlights
cycle through dependent work; GPU groups pulse together for independent work.
Highlights `cpu,gpu,core0`..`core3`, `lanes`.

Shows latency/control versus parallel-throughput emphasis and suitable workload
examples. Does not assert a performance ratio, hardware count, exclusive job
assignment or lack of parallelism in CPUs. Frame **13**.
**Implemented; visual pending.**

## 8. Storage and boot

```js
EXPLAIN.storage.draw(ctx, V, { p, t, charged: true, media: 'both' });
EXPLAIN.boot.draw(ctx, V, { p, t, firmware: 'uefi', step: 1 });
EXPLAIN.boot.draw(ctx, V, { p, t, firmware: 'bios', step: 2 });
```

**Storage:** `media` is `both` (default), `ssd` or `hdd`; a single medium keeps its
half-page placement so it can be composed with other assets. `charged:false`
removes the illustrative dots from the enlarged cell, not from the whole array.
Highlights `ssd,nand,charge,hdd,platter,head`. Shows an SLC charge-storage concept,
symbolic cell grid, spinning platter with tracks/sectors, spindle and moving
head. No NAND read/program/erase sequence, voltage threshold distributions,
MLC/TLC/QLC mapping, capacity, flash controller or literal speed. Charge is not
assigned a universal bit value. Frames **14–15**. **Implemented; visual pending.**

**Boot:** `firmware:'uefi'` (default) or `'bios'`; `step` 0..3 fixes firmware,
bootloader, kernel or user space. Without step, advance once every
`stepDuration:2` seconds and hold at step 3. `phase(o)` returns the integer step;
`draw` returns `{step,firmware}`. Highlights `firmware,bootloader,kernel,userspace`.
Firmware captions distinguish an EFI-program path from legacy boot-sector code.
Shows handoff order, not an exact boot log or time budget. Does not model Secure
Boot, recovery, network boot, direct EFI-stub kernels or multi-stage loader detail.
Frames **16–17**. **Implemented; phase checks passed; visual pending.**

## Validation and review handoff

Run `node scripts/check_hardware.cjs` for an offline repeat. To retain a new
receipt, add `--report=assets/hardware/validation-<new-name>.json`; the validator
uses exclusive creation so a rerun does not overwrite earlier results.

The checker loads every manifest module in order, verifies registrations and
unchanged protected files, exercises build/label/time/mode combinations against
a strict Canvas-API recorder, rejects nonfinite geometry and negative radii,
checks balanced context state, verifies labels-off and empty-build behavior,
checks the mathematical content, and compares each showcase frame's drawing
commands before and after an unrelated frame. It estimates text bounds and
overlaps with approximate glyph widths. No pixels or actual font metrics are
produced. Report warnings are review aids, not proof of visual failure/success.

Final code receipt: `assets/hardware/validation-r2.json`, **PASS**: 8,564 assertions,
3,780 draw calls, all eighteen showcase frames, nine protected file hashes,
zero estimated text-bounds/overlap warnings. All fifteen pack/scene/manifest/check
JavaScript files also passed `node --check`. The earlier passing r1 receipt is
retained; r2 follows the caption, HDD arm-range and chart-callout refinements.
No missing API or module was detected in the exercised paths. No pixel render,
watched playback, narration or video was produced.

For Claude: use the established renderer with scene `_assets-hardware`, frames
0..17; the JSON index gives the exact labels. In addition to stills, inspect the
build at p=0.3/0.7 and time-driven examples, especially wire/leader crossings,
the translucent log-chart row guides, NAND/NOT bubbles, the half-adder bridge,
the transistor's channel current and the HDD head. Every asset uses at most two
showcase frames; omitted animation moments remain available through its API.

Known limitations: no browser-backed render or font proof in this sandbox; no
known throw in the exercised paths. The fact ledger's book references were not
fetched or opened; bibliographic bases and illustrative timings are identified
honestly there. There are no new dependencies, external fonts or runtime fetches.

Storage planning: 10 MiB peak additional C: bound (code, records and temporary
validation output; no image/video/cache generation), 308,921,499,648 bytes free
at the pre-write check, projected 308,911,013,888 bytes free versus the fixed
53,687,091,200-byte reserve. The Workflow helper is outside the authorized folder
and absent here, so the local check used `shutil.disk_usage('.')` with the same
reserve and explicit bound. No outside-folder files were read or written.
The final code/records inventory was about 118 KB; the final observed free space
was 308,840,894,464 bytes. These readings are not an OS-wide disk quota.

## Parts

All 11 pieces implement [EXPLAIN.parts](../../PARTS.md). Packages own cores and caches; boards own slots and components; nibbles own their bits. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('cpu', V, {p: 1, t: 2.4});
EXPLAIN.cpu.draw(ctx, V, {
  p: 0, only: ['package'],
  parts: {'package': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-hardware.js) and [nine-frame list](../../assets/hardware/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.


## Job 87 addition: `EXPLAIN.hwDataCenter`

Source: `explain/pieces/hardware/datacenter.js`.
`draw(ctx, V, {p=1, t=0, labels=true, alpha=1, speed=1})` draws an illustrative
water-cooled computing site and upstream power plant. `speed` is clamped to
0-3 and drives pipe particles, rising vapor, the ticking meter needle and rack
heat glow. Zero freezes these motions. `alpha` and `p` are clamped to 0-1;
nonfinite scalar inputs use defaults. Draw returns `{speed}` when built.
Time is symbolic animation time, not a water-use rate or computational load.
No litres, gallons or water-volume numbers appear.

Top-level parts: `Title`, `Site boundary`, `Electricity`, `Cooling loop`,
`Server racks`, `Cooling tower`, `Evaporation`, `Make-up water`, `Water meter`,
`Power plant`, `Power plant cooling`, `Note`. Shared `parts`, `only`, `except`
support independent build, transforms, opacity and highlighting. Hardware helper
text may appear as a child `caption` in captures; query the actual drawn state.
The blue make-up line connects the local supply, meter and tower basin. The
coral/teal loop carries heat away and cooled water back. The amber electricity
line connects the upstream plant to the racks, independently of the water lines.
The separate plant cooling loop and rising vapor represent off-site water use.

Appended `_assets-hardware` frames **18** (`t=1.25`) and **19** (`t=3.5`) show
the same mechanism at different motion phases. Earlier frames are unchanged.
This scene remains a sheet of pinned stills; advance `t` in the piece to play it.
Coordinates are 1280x720; content type is 36 px (about 13.4 px at 475 px wide),
with 46 px headings. Caller owns the CPU Canvas and Night ground. `labels:false`
hides title, subtitle and note, retaining part names and depicted content.
Labels lists behave as true. No retained state, randomness, image assets or fetches.
See `../ai/JOB87-REPORT.md` and `tools/check_job87_node.mjs` for checks and limits.


Job 87 parts review frame **20** lives in `_assets-hardware`, with Cooling tower
highlighted in context. Its appended `parts.json` record explicitly sets
`scene: "_assets-hardware"`. Original parts records 0-8 still refer to
`_parts-hardware`, which was not edited. Select the record's scene for the new
frame; it is not a new frame in the legacy `_parts-hardware` review scene.
