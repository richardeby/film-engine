# FACTS: hardware asset labels and claims

For Claude's review of `scenes/_assets-hardware.js` and the reusable pieces in
`explain/pieces/hardware/`. This ledger follows the claim/basis/simplification
pattern in `FACTS.md`. It covers shipped/default labels and all calculated label
families, not arbitrary text a future caller supplies to the chart.

**Evidence boundary:** no network, browser, downloads or installs were used.
The existing kit, pieces, `EXPLAIN.md`, `FACTS.md` and the brief were read locally.
The books below identify established textbook bases by topic; their full text
was not supplied in this folder and was not opened in this task. These are not
freshly verified quotations, page citations or measured hardware results. The
logic, arithmetic and logarithmic mappings were also checked computationally.
Render review and any source-page audit remain separate from those checks.

## Basis key

| Key | Textbook / primary basis and relevant topic |
|---|---|
| CO | Patterson & Hennessy, *Computer Organization and Design: The Hardware/Software Interface*, RISC-V Edition: processors, datapath/control, memory hierarchy, parallel processors. |
| CA | Hennessy & Patterson, *Computer Architecture: A Quantitative Approach*: cache organization, instruction-level parallelism, multicore and GPU throughput. |
| DD | Harris & Harris, *Digital Design and Computer Architecture*: number systems, Boolean logic, gate symbols, combinational adders, CMOS transistor switch model. |
| CS | Bryant & O'Hallaron, *Computer Systems: A Programmer's Perspective*, 3rd edition: information representation, processor operation, storage technologies and memory hierarchy. |
| PC | Scott Mueller, *Upgrading and Repairing PCs*: desktop motherboard components, memory/expansion slots, power connectors, firmware and disk boot concepts. |
| NAND | Micheloni, Crippa & Marelli (editors), *Inside NAND Flash Memories*: charge storage, threshold-voltage sensing, SLC and multilevel NAND. |
| OS | Silberschatz, Galvin & Gagne, *Operating System Concepts*: bootstrap, kernel initialization, devices, memory and user processes. |
| UEFI | *UEFI Specification*: boot manager, EFI images and OS-loader handoff. Primary specification identified as the conceptual basis; no current revision/compliance claim or live verification. |

## General visual conventions

| On screen | Claim / scope | Basis and marked simplification |
|---|---|---|
| Navy ground; teal and blue structures; amber signals; coral highlights; rounded shapes; callout dots and leaders | Color and emphasis identify categories, not material properties. | **Convention:** `FLAT.C`, easing, glows and callouts from the local kit. These are not physical colors or visible light emitted by hardware. |
| Pieces build in, rise, overshoot and settle; callout rings breathe | Editorial construction and emphasis. | **Not physical motion:** a CPU block does not swell, and a wire does not grow. These movements are separate from teaching signals. |
| Amber moving dots/segments | A signal, activity or conventional current, depending on the labeled view. | **Simplified; not to scale:** no clock-rate, electron-speed, voltage or electrical propagation measurement. They are not literal electrons except that stored charge is symbolized separately in NAND. |
| Decorative contacts, short traces, inset rims, tiny dots, socket pin grid, four shown CPU cores and 48 GPU lanes | Part recognition and visual detail. | **Not to scale / symbolic counts:** only explicitly named logic bits, table entries, power-connector example contacts and numerical chart values have quantitative intent. No pinout, die area, wire topology or capacity is inferred from decoration. |
| Titles such as “Inside a CPU,” “Logic gates & truth tables,” “A motherboard map” | Topic headings. | Descriptive labels, not extra claims about a particular product. |
| Every visible text label is at least 36 px at the default view | Intended legibility in the 1280x720 review frame. | Local implementation/font-size check. Actual typography/readability is **UNVERIFIED** until rendered. Scaling a piece also scales its text. |

All timing below is teaching timing. The eighteen review frames are independent
snapshots; advancing from one to the next is not a chronology of a real machine.

## 1. Inside a CPU (frames 0–1)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “Inside a CPU”; “CPU cores”; “Core 1” through “Core 4” inside a package | A multicore processor contains several execution cores. | CO/CA, multicore organization. **Simplified:** four is the chosen example, configurable 1..4, not the required number of cores in a CPU. Decorative perimeter contacts do not specify a package. |
| “Example: private L1 / L2, shared L3”; “L1”, “L2”, “L1 + L2 / per core”; “L3 cache”, “Shared L3” | One common organization has core-private lower-level caches and a shared last-level cache. | CO/CA, memory hierarchy. **Example only:** private L2/shared L3 is not universal; L2 may be shared, L3 may be partitioned, some CPUs omit levels, and caches can be distributed across dies. Layout does not show associativity, coherence or inclusion policy. |
| “Inside one CPU core”; “Control”, “Control unit” | Control interprets instructions and coordinates datapath operations. | CO/DD, datapath and control. **Simplified:** one visible control box stands for control functions that can be distributed; modern decoders, schedulers and retirement logic are omitted. |
| “ALU”; “ALU = arithmetic and logic unit”; “operations” | An ALU performs arithmetic and logical operations. | CO/DD, arithmetic circuits and datapath. **Simplified:** one ALU box; cores can contain multiple integer, floating-point, vector and specialized execution units. |
| “Registers” | Registers hold values used by instruction execution. | CO/CS, programmer-visible register state and datapath. **Simplified:** a single bank omits register renaming, physical register files, flags and special registers. Its dots are not a register-count claim. |
| “L1 instruction \| L1 data”; “L1 caches” | Instruction and data caches can be separate at L1. | CO/CA, split first-level caches. **Example only:** not all architectures have this exact arrangement. The core view omits outer cache levels, while the package view shows them. |
| Connections between depicted blocks and activity accents | Core components exchange data/control and use caches. | CO, datapath. **Schematic:** connections are not an exhaustive bus diagram, physical floorplan, access schedule or latency ordering. |
| “Simplified architecture; cache sharing and core designs vary.” | The drawing is not universal. | Qualification required by the variations above. |

## 2. Fetch, decode, execute (frames 2–3)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “Fetch, decode, execute”; numbered “1 Fetch”, “2 Decode”, “3 Execute” | Instructions can be explained as fetching, interpreting, then carrying out an operation. | CO/DD/CS, basic processor cycle. **Simplified:** conceptual phases, not exactly three physical pipeline stages or three clock cycles. |
| “One instruction: ADD R1, R2 (R1 gets R1 + R2)” | This example adds two register values and replaces R1 with the result. | DD/CO, register arithmetic. **Invented teaching notation:** this is a two-operand pseudoinstruction, not a claim about a particular RISC-V/x86/ARM instruction encoding or syntax. |
| “Memory / cache”, “ADD R1, R2”; “Instruction reg.”; “(waiting)” | Fetch obtains instruction bits and makes them available for decode; the pre-fetch display waits. | CO/CS, instruction fetch. **Simplified:** assembly text stands in for encoded bits; the store abstracts the memory hierarchy. It does not assert a DRAM read for every instruction. The instruction register is a basic teaching model, not a required standalone register in every CPU. |
| “PC”, “PC: 0x100”, “PC: 0x104”; “PC selects an instruction address.” | The program counter identifies the instruction address; a sequential instruction can advance it. | CO/DD. **Example:** fixed 4-byte instruction, address 256 then 260 decimal. No branch, variable instruction length, exception or fetch queue is modeled. |
| “Control unit”, “Decode ADD”; “The control unit interprets the instruction.” | Decode identifies what operation to perform. | CO/DD, opcode decoding/control. **Simplified:** immediate/special fields and register-address decoding are not expanded. |
| “ALU”, “5 + 3 = 8” (or the custom `a + b = result`), “Operands go to the ALU; it adds them.” | ADD applies addition to the register operands. | DD/CO; arithmetic checked. Operands are bounded integers 0..99, so the model's largest result is 198; no fixed-word overflow or flags are claimed. |
| “R1: 5 R2: 3” then “R1: 8 R2: 3”; “Writeback: the result is now in R1.” | The computed result is written to the destination, preserving R2. | CO, register writeback. **Simplified:** writeback is grouped into execute, not presented as a separately numbered stage. |
| Address -> source; source -> instruction register; instruction register -> control; control -> ALU; register operands -> ALU; result -> registers | Order of the example's dependencies. | CO/DD, datapath flow. **Not to scale:** sparks loop for emphasis during a phase; they are not transfer counts, buses, actual timing or charges. No load/store operation appears. |
| “Teaching sequence; pipelined CPUs overlap instruction stages.” | Real processors can overlap work on multiple instructions. | CO/CA, pipelining. The display deliberately presents one instruction in isolation. |

The default loop resets that one example. At normalized phase 0.22 the instruction
appears, at 0.28 PC advances, at 1/3 decode begins, at 2/3 execute begins and at
0.92 writeback becomes visible. These fractions exist to make states reviewable,
not as architectural measurements. `phase:1` holds the completed result.

## 3. Memory hierarchy and log-axis latencies (frame 4)

| Label / value | Claim | Basis and limitations |
|---|---|---|
| “Memory & storage latency”; “Illustrative access times; lower is faster” | Latency measures time to obtain an access result; less latency means less delay for that access. | CO/CS/CA, memory hierarchy and storage. **Not bandwidth:** sustained bytes per second, queue depth and transfer size are separate. |
| “Registers”, “~0.3 ns” | A deliberately chosen subnanosecond reference point for a fast register/datapath access. | **Illustrative assumption, not a universal textbook constant:** one cycle at about 3.3 GHz is about 0.303 ns. Register latency/operand availability varies by microarchitecture, clock rate and operation. CO/DD supplies the register/datapath basis, not an exact 0.3 ns guarantee. |
| “L1 cache”, “~1 ns” | An order-of-magnitude first-level-cache reference. | Value requested in `brief.md`; memory-hierarchy ordering in CO/CS/CA. **Illustrative:** real hit latencies are often expressed in several cycles, with time dependent on clock and architecture. |
| “RAM”, “~100 ns” | An order-of-magnitude main-memory access reference. | Brief; CO/CS/CA DRAM hierarchy. **Illustrative:** total CPU-visible memory latency includes controllers/interconnects and depends on locality, system and load. |
| “SSD”, “~100 µs” | A reference random-read-style storage latency, much longer than cached/DRAM access. | Brief; CS/CA solid-state storage. **Illustrative:** not an NVMe/SATA spec or a universal minimum/average. Device, request size, controller, read vs write and queueing matter. |
| “HDD”, “~10 ms” | A reference mechanical-disk random-access time including positioning. | Brief; CS/PC, seek and rotational delay. **Illustrative:** not the time to transfer every byte or the latency of already-cached data. |
| Powers of ten from 10⁻¹ to 10⁷; “Latency in ns \| logarithmic axis \| each decade = 10x” | Equal horizontal decade intervals represent tenfold time ratios. | Definition of a logarithmic axis. **Exact plot mapping:** x=330 + 630 × (log10(ns)+1)/8 for defaults. 1 µs=1,000 ns; 1 ms=1,000,000 ns; 100 µs=100,000 ns; 10 ms=10,000,000 ns. Values and unit conversions are checked. |
| Row lines, markers, callout leaders and value column | The marker's x position encodes its latency. | **Plot convention:** vertical row position identifies the category, not capacity or time. The connector/underline lengths do not encode a second measurement. Markers build at their correct x, never interpolate through false latency values. |
| “Not a benchmark; hardware, access pattern and queueing matter.” | Timings depend on the conditions. | Required qualification for these illustrative values. No device was benchmarked. |

Registers and caches are near the execution machinery; main memory and persistent
storage have different roles. The figure is a selected memory/storage hierarchy,
not a complete seven-level cache diagram. L2/L3 exist in the CPU asset; their
latencies are deliberately not invented here. Custom chart labels/values must be
validated by their caller; shortening a label preserves its numeric position.

## 4a. An nMOS transistor (frames 5–6)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “A transistor as a switch”; “Ideal nMOS model \| fixed positive drain-source bias” | A MOS transistor can be approximated as a gate-controlled switch in digital logic. | DD, MOS/CMOS switch model. **Simplified:** enhancement nMOS, source/body reference and positive VDS are assumed; this is not all transistor types or a complete CMOS gate. |
| “Source”, “Drain”; “n+” in two regions; “p-type body” | A textbook nMOS cross-section has heavily n-doped source/drain regions in a p-type body. | DD, transistor construction. **Not to scale:** a planar teaching cross-section, not FinFET/GAA geometry or a fabrication recipe. Bulk contact, junction depletion regions and contacts are omitted. |
| “Gate / controls channel”; a separate gate above the body | Gate voltage controls channel formation/conductivity. | DD, MOS operation. The drawn terminal reaches the gate electrode only. **Simplified:** gate capacitance, drive-current transients and detailed electrostatics omitted. |
| “Insulator”; pale thin band between gate and semiconductor | A dielectric separates the gate from the semiconductor. | DD, metal-oxide-semiconductor structure. **Not to scale:** thickness hugely enlarged. No conductive wire runs from gate into channel. |
| “VGS < Vth”; “No inversion channel”; “OFF: idealized zero current” | In the ideal strong-inversion switch model, a sufficiently low gate-source voltage leaves the device off. | DD. **Explicit idealization:** weak-inversion/subthreshold leakage exists in real devices. The label does not assert literally zero physical current. |
| “VGS > Vth”; “Channel formed”; “ON: current can flow” | Sufficient gate-source voltage forms an n-channel; with the assumed drain-source bias current can flow. | DD. **Simplified:** no current magnitude, voltage-dependent channel shape, linear/saturation regime or threshold value is claimed. Equality at threshold is not modeled. |
| Amber motion from drain across channel to source | Conventional current flows drain to source for the assumed positive VDS. | DD/basic semiconductor convention. **Not electron motion:** electrons move oppositely. Animation speed and particles are symbolic, not a transport simulation. |
| “Simplified cross-section; real devices have leakage and capacitance.” | Ideal model omits real effects. | DD, limits of the ideal switch model. |

## 4b. Gates and truth tables (frames 7–8)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “Logic gates & truth tables”, or a named “NAND gate” etc.; “0 = LOW, 1 = HIGH \| ideal Boolean states” | Bits encode logical low/high states; a truth table enumerates outputs. | DD, Boolean algebra and digital abstraction. **Simplified:** real logic uses voltage ranges/noise margins, not arbitrary exact zero/one volts. |
| AND and NAND D-shaped bodies; OR curved body; XOR extra input-side curve; NOT triangle; NAND/NOT output bubbles | Common distinctive-shape gate notation; a bubble indicates inversion. | DD, logic-gate symbols. **Stylized:** rounded strokes and palette are aesthetic; these are not transistor layouts or pin packages. Rectangular IEC gate notation is an alternative not shown. |
| “AND”, “OR”, “NOT”, “NAND”, “XOR”; A/B/Y; “Inversion”; computed “A = ...”, “B = ...”, “Y = ...” | Gate identities, inputs, output and logical negation. | DD. The table below specifies every generated output label. NOT ignores B and has one input stub. |
| Coral selected row, amber high-state accents, switching inputs | The highlighted row matches the current Boolean inputs and outputs. | Generated from inputs. **Simplified:** changes are instantaneous ideal logic, without gate propagation delay, hazards, rise/fall time or metastability. Highlights can also be editorially overridden. |
| “XOR is 1 for unequal inputs; NOT has only one input.” | XOR tests inequality for two inputs; NOT complements one bit. | DD, exact Boolean definitions. |

Exact shipped truth table; all rows checked against independent expected values:

| A | B | AND | OR | NAND | XOR | NOT A |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

The NOT column repeats each result for both B values to fit a shared table; this
does not add a second input to NOT. Its single-gate mode has only the two A/Y rows.
In frame 8, `NAND(1,1)=0` is a particular row of this table.

## 4c. Half adder (frame 9)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “A half adder: add two bits”; “Sum = A XOR B \| Carry = A AND B” | These two combinational operations implement one-bit addition without carry-in. | DD, half adders. **Exact Boolean model.** |
| A and B branch to both the XOR and AND gates; junction dots; one bridge over a crossing | Both gates receive both inputs, with electrically separate A and B nets. | DD, circuit diagrams. The bridge specifically prevents interpreting the crossing as a short. **Schematic, not PCB wiring.** |
| “A = 0/1”, “B = 0/1”, “Sum = 0/1”, “Carry = 0/1”; two-digit “... (binary)” | The result value is 2×Carry+Sum. | DD and exact arithmetic; all four cases checked. The displayed pair is positional notation, not a signed number. |
| “Two inputs; no carry-in. The result is the two-bit pair Carry, Sum.” | Distinguishes this from a full adder. | DD. A full adder also consumes carry-in; chaining only this half adder does not implement a general multi-bit adder. |

| A | B | Carry | Sum | Binary result |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 00 |
| 0 | 1 | 0 | 1 | 01 |
| 1 | 0 | 0 | 1 | 01 |
| 1 | 1 | 1 | 0 | 10 |

## 5. Binary, hexadecimal and bytes (frames 10–11)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “Binary, bytes & hexadecimal”; “An unsigned byte \| leftmost bit has the greatest weight” | The picture uses unsigned eight-bit positional notation, most-significant bit at left. | DD/CS, number representation. **Scope:** this is notation, not byte order in memory. No signed/two's-complement or floating-point interpretation. |
| Place weights 128, 64, 32, 16, 8, 4, 2, 1; each bit 0 or 1 | An unsigned byte's value is the sum of the active powers of two. | DD/CS. **Exact:** weights are 2^7 through 2^0. Leading zero bits are retained. |
| “Decimal 42 = hexadecimal 0x2A”; bits 00101010; “2 = 2”, “A = 10”; “32 + 8 + 2 = 42” | Equivalent representations of 42. | Exact base conversion, checked. `0x` is a common programming notation for a hexadecimal literal; it is not an extra digit. |
| “Decimal 175 = hexadecimal 0xAF”; bits 10101111; “A = 10”, “F = 15”; “128 + 32 + 8 + 4 + 2 + 1 = 175” | Equivalent representations of 175. | Exact base conversion, checked. |
| Two four-bit brackets; dynamic digit/decimal captions and weighted sums | Each group of four bits maps to one hex digit. | DD/CS. The high nibble contributes 16×its digit value, low nibble contributes its digit value. All 256 supported bytes checked both ways. Zero uses “0 = 0” for its empty weighted sum. |
| “8 bits = 1 byte \| 4 bits = 1 hex digit \| A to F mean 10 to 15” | Modern byte convention and hexadecimal digit values. | DD/CS. **Exact in the stated eight-bit model**; not a claim about every historical use of the word byte. A=10, B=11, C=12, D=13, E=14, F=15. |
| Time-driven count, wrapping 255 to 0 | The optional counter is an unsigned eight-bit modulo-256 model. | DD, finite-width representation. **Editorial cadence:** `rate` is demonstration counts per second, not a processor clock. Bits change discretely, without fractional intermediate values. |

## 6. Motherboard map (frame 12)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “A motherboard map”; rounded board and component groups | A motherboard carries the depicted categories of component/socket. | PC, motherboard organization. **Generic desktop example, not to scale:** no model, dimension, compatible socket or installation procedure. |
| “CPU socket”; central square with retention arm | A socketed CPU mounts in a processor socket with a retention mechanism. | PC. **Example:** socket styles vary; soldered CPUs exist. The dot grid is symbolic, not a pin count or LGA/PGA compatibility claim. |
| “RAM slots”; four long keyed slots with end latches | DIMM sockets receive memory modules. | PC. **Example:** slot counts, key positions, latch layouts and memory generations vary; the picture cannot specify a compatible module. |
| “PCIe slots”; two long slots and one short slot | PCI Express expansion slots accept compatible add-in cards. | PC, expansion buses. **Simplified:** physical length does not guarantee electrical lane count; no x1/x16 bandwidth or lane-sharing claim is made. |
| “Chipset”; square under fins | A chipset supplies platform I/O/control functions; a heatsink may cover it. | PC/CO. **Example:** many functions have moved into the CPU/SoC; this box is not a universal northbridge/southbridge model. Fins depict a cover, not the silicon's internal shape. |
| “M.2 storage”; narrow module and fastening point | An M.2 socket/module can provide storage. | PC, storage form factors. **Example:** M.2 is a form factor/connector family, not synonymous with NVMe; modules can use PCIe or SATA where supported. No length, keying or protocol is guaranteed by this sketch. |
| “CPU power”; small connector with 2×4 contacts | A common desktop CPU power connector has eight contacts. | PC, ATX/EPS power connections. **Example:** some boards use four or additional connectors. Not a pinout, voltage chart or cable compatibility guide. |
| “Board power”; long connector with 2×12 contacts | A common ATX main-board power connector has 24 contacts. | PC. **Example:** proprietary and other form factors differ. The picture does not identify individual rails or orientation. |
| “Rear I/O”; stacked rectangular port shapes | Rear connectors expose external interfaces. | PC. **Symbolic:** the boxes are not a claim that every port is USB or any other named interface. Exact interface types are deliberately unlabelled. |
| Mounting holes, little components, slot contacts and short traces | Common board features used for recognition. | PC. **Schematic:** no claimed netlist. Decorative traces neither imply all I/O routes through the chipset nor that every pictured slot connects directly to the CPU. |
| “Schematic desktop board; connectors and routing vary.” | Board-specific differences matter. | Explicit limitation of the generic map. |

## 7. CPU versus GPU (frame 13)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “CPU & GPU: different strengths”; “CPU: latency and control \| GPU: parallel throughput” | CPU and GPU designs often emphasize different workload tradeoffs. | CO/CA, parallel processors. **Broad comparison:** not an exclusive division of capability or a benchmark. CPUs also exploit SIMD/multicore parallelism; GPUs contain sophisticated control, caches and special units. |
| “CPU cores”; four larger blocks with varied sub-blocks; “Complex cores” | General-purpose CPU cores devote substantial machinery to control and efficient execution of individual instruction streams. | CO/CA. **Symbolic:** four is not a specification. Small internal blocks suggest control/cache/execution diversity but are not a complete microarchitecture. |
| “GPU execution groups”; 48 small tiles in four groups; “Simpler arithmetic lanes” | GPU arithmetic lanes are arranged in larger execution/scheduling groups, suited to many parallel operations. | CO/CA, SIMT/SIMD organization. **Simplified:** these are lanes, not 48 independent CPU-equivalent cores; no real warp width, SIMD width, SM count or product mapping. “Simpler” compares an arithmetic lane with a whole complex CPU core, not the complexity of the whole GPU. |
| “Branchy, serial work” under CPU; “Graphics, parallel math” under GPU | Examples often suited to each emphasis. | CO/CA. **Conditional:** dependencies, divergence, data movement and software influence results. These phrases do not guarantee that one device is faster for every example. |
| CPU activity visits cores; GPU groups pulse many lanes together | Dependent and independent work can be visualized differently. | CO/CA, dependency versus data parallelism. **Conceptual scheduling illustration:** not a measured time comparison, thread migration claim, energy comparison or fixed speedup. |
| “Schematic counts; GPU lanes and CPU cores are different units.” | Avoids a misleading numerical core-for-core comparison. | Required scope distinction above. |

## 8a. Storage (frames 14–15)

| On screen | Claim | Textbook basis and simplification |
|---|---|---|
| “Storage: charge or magnetism”; “Both retain data without power; mechanisms differ” | NAND flash and magnetic disks are nonvolatile storage technologies. | CS/PC/NAND. **Qualification:** nonvolatile does not mean permanent or immune to degradation, failure or retention limits. Animation shows a powered working mechanism, not motion after disconnecting power. |
| “SSD \| NAND flash”; “NAND cells”; cell-grid rectangles | Typical SSDs use NAND flash cell arrays. | CS/NAND. **Simplified:** one cell per drawn rectangle, not one chip/package per cell. Real arrays have series strings, selection circuitry, word/bit lines and 3D structures not shown. Counts do not encode capacity. |
| Enlarged layered cell; “Stored charge” / “Less stored charge” | Charge storage alters a cell's threshold behavior, enabling nonvolatile data representation. | NAND. **Simplified SLC concept:** bands suggest control gate, insulated storage layer and channel; insulating gaps are enlarged. The dots symbolize stored charge and do not flow across the insulator in this view. No read/program/erase mechanism or universal charge-to-0/1 mapping is asserted. |
| SLC in the footer | Single-level cells encode one bit using two distinguishable states. | NAND. **Limited model:** MLC/TLC/QLC encode more bits through additional threshold states and are not represented by this two-state illustration. Removing dots from the enlarged cell does not erase the whole pictured array. |
| “HDD \| magnetic disk”; “Magnetic platter”; concentric tracks, sector spokes and spindle | A rotating magnetic medium stores information organized for access. | CS/PC, disk organization. **Schematic:** track/sector counts and sizes are not exact; real recording geometry and logical addressing are more complex. One platter is shown, not a universal platter count. |
| “Read/write head”; arm pivot and moving slider | Actuation positions the head over tracks; platter rotation brings locations past it. | CS/PC, hard-disk mechanics. **Not to scale:** top-down view omits flying height; the picture does not show the head rubbing the platter. Arm motion and rotation are greatly slowed and not an RPM, seek-time or transfer-rate claim. |
| “Simplified SLC cell; disks move, NAND has no moving parts.” | A mechanical difference between solid-state NAND and rotating disks. | CS/NAND/PC. “No moving parts” refers to mechanical components, not the absence of electrical charge motion. |

## 8b. Boot (frames 16–17)

| On screen | Claim | Textbook / primary basis and simplification |
|---|---|---|
| “Boot: passing control forward”; arrows; “Control now” | Startup transfers control among firmware, boot code/loader, kernel and user-space startup. | PC/OS/UEFI. **Typical sequence, not an exact execution trace:** arrows do not mean those components never interact again. |
| “Typical UEFI path \| an OS loader is an EFI program”; “UEFI”; “Hardware / setup”; “Firmware initializes hardware and selects an EFI program.” | UEFI firmware initializes a usable environment and its boot manager can load an EFI image, typically an OS loader. | UEFI, boot-manager and image model; PC for firmware concepts. **Simplified:** boot selection, drivers, device discovery and platform-specific stages are collapsed. Direct EFI-stub kernel boot and recovery are alternatives not shown. |
| “Legacy BIOS path \| boot-sector stages collapsed”; “Legacy BIOS”; “Firmware initializes hardware and starts boot-sector code.” | Conventional legacy PC disk boot starts firmware, then boot code loaded from the selected boot device. | PC, legacy bootstrap. **Simplified:** MBR/partition boot records, chainloading and option-ROM variants are not separately drawn. BIOS is not a synonym for UEFI in the asset. |
| “Bootloader”; “Load the / OS kernel”; “An OS loader loads the kernel and hands over control.” | An OS loader brings the kernel into memory and transfers execution. | PC/OS/UEFI. **Typical path:** loader, initramfs and firmware-service interactions vary by OS. Loading a kernel is more than copying one block, and the exact UEFI ExitBootServices timing is not pictured. |
| “Boot code leads to a loader that loads the kernel.” | Legacy boot-sector stages can lead to a more capable loader. | PC. **Collapsed chain:** the single bootloader tile stands for these stages, not an assertion that a whole OS loader fits in one sector. |
| “Kernel”; “Drivers + / memory”; “The kernel takes control and initializes the operating system.” | Kernel startup initializes essential OS facilities, including memory management and devices/drivers. | OS. **Simplified:** actual ordering varies; some initialization happens earlier or later, and not every driver runs in kernel mode on every OS. |
| “User space”; “Services / and apps”; “The system starts user-space services and applications.” | Startup proceeds into processes outside the kernel. | OS, system initialization. **Simplified:** kernel and user code continue interacting; a user does not need to launch every app immediately at boot. The kernel tile does not claim to run all user-space services itself. |
| “Simplified PC sequence; boot paths and firmware details vary.” | No universal boot implementation is promised. | Qualification of the typical paths above. |

Boot durations are arbitrary demonstration values, default two seconds per
step. The last stage holds rather than depicting an automatic reboot. No Secure
Boot, password prompt, network boot, real device configuration or BIOS setting
is changed by these assets.

## Verification boundary

`scripts/check_hardware.cjs` verifies arithmetic/logic/log scaling and exercises
the drawing code with a strict offline Canvas-API recorder. It loads the real
kit and manifest, not substitute versions. Saved reports in
`assets/hardware/validation-r*.json` record outcomes separately. Hashes establish
that protected files stayed unchanged, not that these drawings are artistically
accepted. Drawing-command determinism is not a pixel determinism proof.

**Still unverified:** actual pixels, font metrics, leader-line routing, perceived
motion and overall teaching/artistic acceptance. The timing numbers are declared
illustrations rather than measurements, and the identified textbook/source
passages have not been independently opened in this offline task.


## Job 87: computing and water (`hwDataCenter`, frames 18-19)

The drawing separates two paths by which computing can use water. On site,
server racks release heat; a cooling loop transports that heat to a cooling
tower. Evaporation removes some heat and water from the illustrated system.
Make-up water passes from the local supply through a meter to the tower basin.
A return path carries cooled water back toward the racks. Off site, an
electricity line traces supply back to a power plant whose own cooling also
uses water. These paths connect computing demand to local cooling and to the
water used in producing its electricity.

This is an illustrative evaporative cooling configuration, not a universal
facility design. Some data centers use other cooling arrangements; electricity
sources and power-plant cooling systems differ. The drawing collapses heat
exchangers, pumps, separate internal circuits and controls into one readable
loop. It omits blowdown, treatment, leakage, seasonal changes and water reused
or returned to a source. Make-up water can replace losses beyond evaporation.
The power plant's small loop and vapor are schematic, not a specific fuel,
plant design or water balance. Visible vapor marks symbolize evaporation;
water vapor itself is invisible. Flow particles, heat glow and meter ticks
are teaching motion, not measured rates, temperature, load or consumption.
No water quantities, facility comparisons or per-query usage are claimed.
