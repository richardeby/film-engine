# Electronics fact ledger

This ledger covers every teaching label, numerical display family, drawn
connection and motion claim in the twelve electronics assets. Exact labels for
39 exercised variants are retained in `labelInventory` inside
`review/electronics-check-r5.json`; the corresponding asset/variant and the tables
below identify their basis. Titles name the subject; review captions name the
state and assert no additional circuit behavior. Programming IDs are editor
identifiers, not teaching claims.

## Evidence status and shared conventions

**Offline basis, not newly verified source quotations.** The brief forbids
network use. The bibliographic references below were not supplied as local
documents, opened or fetched during this task. They identify established
engineering bases, not claimed page-level verification or compliance with a
particular current standard revision. Calculations, polarity/topology and the
implemented connectivity model were checked directly in code. Before publishing
a build-specific lesson, consult the exact component datasheets, meter/tool
manuals and applicable workmanship guidance.

| Basis | Reference and role |
| --- | --- |
| B1 | Horowitz & Hill, *The Art of Electronics*, 3rd ed. (2015): basic circuit laws, resistors, capacitors, diode behavior and transistor switching. Bibliographic basis; no copied text or page claims. |
| B2 | IEC 60062, *Marking codes for resistors and capacitors*: conventional digit/multiplier/tolerance codes. Edition not verified offline. This asset implements a stated four-band subset, not the whole standard. |
| B3 | Typical manufacturer component datasheets and aluminium-electrolytic technical guidance: rated voltage, polarity, Vf variation and pinout. No specific purchasable part is asserted; the drawn markings/values are illustrative examples. |
| B4 | Fluke 87V user-manual measurement principles: voltage across, current in series, correct terminals/range/fuse, de-energized continuity. Bibliographic pointer only; the drawn meter is generic, not an 87V face or rating. |
| B5 | ESD Association ESD fundamentals and ordinary electrical workshop safety principles: sensitive-device handling, stored energy, low voltage versus high available current, equipment-specific isolation. No certification or complete safe-work procedure is claimed. |
| B6 | IPC-A-610, *Acceptability of Electronic Assemblies*, and soldering-tool/alloy instructions: wetting, disturbed/poor joints, alloy-dependent appearance and process requirements. No edition, workmanship class, numerical acceptance limit or certification asserted. |
| D | Direct algebra, unit conversion, authored graph topology and the executable checks in `scripts/check_electronics.cjs`. |

Global simplifications:

- All examples concern isolated, current-limited low-voltage hobby circuits.
  The asset's 12 V numerical ceiling is a scope choice, **not a universal safe
  voltage limit**. Energy/current, environment and faults still matter.
- Teal/blue structures, amber current/light and coral emphasis use the existing
  FLAT kit. These are visual conventions, not measured temperatures/materials.
  **Exception:** resistor code swatches use genuine named colour categories.
  Monitor colour reproduction and real faded bands can vary; names are provided.
- Shapes are schematic and not to physical scale. Schematic symbols describe
  electrical connections; physical sketches do not specify a package pinout.
- `p`/alpha/highlight only affect presentation. Moving or removing a native part
  is an editor illustration, not circuit re-analysis. Wires do not reroute.
- `t` dots show conventional-current direction or attention. No dot spacing,
  speed, light pulse or animation duration is a physical time/current scale.
  Numeric displays use SI-derived formulas; `≈` identifies rounded results.
- Labels can be disabled for composition. A downstream lesson must retain the
  relevant safety and simplification context elsewhere.

## Safety labels and shapes

| Label/claim family | Basis and limitation |
| --- | --- |
| “Safety before the circuit”; “Low voltage only”; isolated/current-limited supply | B5. The authorized teaching scope; no claim that any low-voltage source is harmless. |
| “Mains voltage”; do not open mains gear; unplugging is not proof of safety | B5. Internal capacitors and other sources may retain energy; mains work is excluded. No live testing or opening instructions. |
| “Stored charge”; capacitors can stay charged; do not short terminals; stop/get help | B1/B5. `E=½CV²`; discharge time depends on the actual path, leakage and capacitance. No arbitrary waiting time or screwdriver short is taught. |
| “Static damage”; handle edges; proper ESD protection on de-energized work; no wrist strap on energized equipment | B5. Device protection and electrical shock precautions have different purposes. This is a conservative boundary for novices, not a full ESD workstation specification. |
| “Know when to stop”; heat/smoke/damaged cells; disconnect if safe; qualified repairer | B5. Warning signs, not a complete fault list or permission to touch a dangerous source. |
| Low voltage can cause burns/battery fires; uncertain energy source means stop | B5. High available current and stored energy can cause heating even at low voltage. |
| Lightning mark, capacitor plates, static zigzag, exclamation mark and pulsing warning | Explanatory icons only. No measured voltage, field, charge or exposure is encoded. |

## Ohm's law and power

| Label/number/motion | Basis |
| --- | --- |
| `V = I × R`, `I = V / R`, `P = V × I = I²R` | B1/D. Ohmic fixed resistor, steady DC, passive power dissipation. No assertion that all components obey a fixed R. |
| Default 5 V, 1000 Ω, 5 mA, 0.025 W | D: 5/1000=.005 A; 5×.005=.025 W. |
| Second example 9 V, 1000 Ω, 9 mA, 0.081 W | D: 9/1000=.009 A; 9×.009=.081 W. |
| General substitutions, current in mA, power in W | D: exact solver `I=V/R`, `P=V²/R`; multiply A by 1000 for mA. Display current/power uses three significant digits and `≈`. Nonfinite/out-of-range inputs are rejected. |
| Cell positive long plate, negative short plate; conventional current + to − | B1, ordinary circuit symbol convention. Outside the source in the shown passive loop. Electron drift in metal would be opposite and is not animated. |
| Check wattage rating and derating | B1/B3. Dissipation must be compatible with the particular resistor and conditions; no universal temperature/rating margin specified. |

## Four-band resistor code

| Label/shape/number | Basis |
| --- | --- |
| Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9 | B2. Digit legend, not ten proposed substitute paint colours. |
| First two band labels and digit values; third multiplier; separated final tolerance | B2. Four-band interpretation: `(10*d1+d2) × 10^m` Ω. Read orientation before interpretation. |
| Black..Blue multiplier 10⁰..10⁶; Gold ×0.1, Silver ×0.01 | B2/D. Implemented subset of multipliers, explicitly bounded −2..6. |
| Gold ±5%, Silver ±10%, Brown ±1%, Red ±2% | B2. Implemented tolerance subset. Tolerance is an allowed range around nominal, not a measured distribution or power rating. |
| Brown–black–red–gold: 10×100=1000 Ω ±5% | D. Returned bounds 950..1050 Ω. |
| Red–red–brown–gold: 22×10=220 Ω ±5% | D. Returned bounds 209..231 Ω. |
| Other permitted inputs; `min`/`max` | D. `value*(1∓tol/100)`. Inputs are validated, not guessed. Fractional multiplier 47×.01=.47 Ω is tested. |
| Separated fourth band, arrow and highlighting | B2 plus presentation convention. The arrow supplies reading direction; its tiny pulse is not motion of a component. Highlight cannot change the encoded colour. |
| “Four bands only”; “not a power-rating code” | B2/B3. Does not imply that five-/six-band markings, SMD codes or unusual parts can be decoded with these rules. |

## Capacitors

| Label/shape/number | Basis |
| --- | --- |
| “Capacitors store electrical energy”; `E=½CV²` | B1/D. Ideal linear capacitor model; C in farads, V in volts, E in joules. No ESR/leakage or dielectric nonlinearity. |
| Aluminium electrolytic, polarized, 100 μF, 16 V; negative stripe | B3. Typical negative-stripe convention for the drawn radial aluminium type. Not universal to all polarized capacitor technologies (e.g. other technologies may mark positive). Values are an example marking, not a product specification. |
| Ceramic, nonpolar, 100 nF, 50 V; “104” | B2/B3/D. 10×10⁴ pF =100000 pF =100 nF. “104” does not encode the 50 V rating; check that separately in the part's specification. |
| “Check polarity and ratings”; trimmed lead length can mislead | B3. Lead length is not authoritative after cutting; polarity marking/datasheet takes precedence. |
| `charge` display, 5 V example, stored energy in mJ | D. `V=5*charge`; `E=.5*C*V²`, times 1000 for mJ. At 5 V: 100 μF gives 1.25 mJ; 100 nF gives .00125 mJ. `charge` is normalized example voltage, not a predicted RC trajectory. |
| Charge remaining after power off; never short terminals | B1/B5. No modeled decay and no claimed safe-discharge threshold. The pulsing amber indicator is attention only. |

## Diode and LED

| Label/shape/number | Basis |
| --- | --- |
| Diode anode A, cathode K; body band matches symbol bar | B1/B3. Drawn axial rectifier/signal-diode convention, with cathode right. Generic other packages must be checked. |
| Forward anode higher; reverse cathode higher | B1. Applied bias in the shown circuit with a series resistor. This does not assert identical behavior at all voltages or for all diode types. |
| Assumed Vf=.7 V; `(5−.7)/1000≈4.3 mA` | D. Fixed-drop approximation for a silicon example. Vf depends on current/temperature; no universal sharp .7 V threshold. |
| Reverse ideal I=0; real leakage; respect reverse rating; breakdown omitted | B1/B3. Zero is a simplification below breakdown, not real zero leakage or reverse-voltage immunity. |
| LED symbol arrows point out; A/K labels | B1. Emitted light. The diagram's glow/pulse is illustrative brightness, not a photometric result. |
| “An LED needs a current-limiting resistor”; series drawing; never directly to supply | B1/B3. This lesson's resistor-limited supply topology. LEDs can also use designed current-driver circuits; the title is not a denial of that alternative. |
| `R=(Vs−Vf)/I`, target mA, `R(min)` | D. Assumed fixed LED Vf; convert target mA to A before division. Minimum means nominal target under these assumptions, not a worst-case guaranteed safe value. |
| Default 5 V, Vf2 V, target10 mA, minimum300 Ω, selected330 Ω | D. `(5−2)/.01=300`; I=3/330=.0090909 A; PR=I²×330=.0272727 W. Display≈9.09 mA, .0273 W. |
| Alternate 3.3 V, Vf2 V, target5 mA, minimum260 Ω, selected270 Ω | D. `(3.3−2)/.005=260`; I=1.3/270=.00481481 A; PR=1.69/270=.00625926 W. Display≈4.81 mA, .0063 W. |
| Other accepted LED inputs, actual I and resistor P | Same D formulas. Resistor must meet the nominal minimum and the asset's 20 mA model ceiling; actual hardware tolerances and temperature are not modeled. |
| Verify polarity/datasheet/rating; no direct connection | B3/B5. No claim that body shape or trimmed lead length alone determines polarity or that 20 mA suits every LED. |

## NPN switch

| Label/shape/number | Basis |
| --- | --- |
| NPN; B base, C collector, E emitter; emitter arrow outward | B1, common schematic convention. Electrical terminal identity, not the order of physical package leads. |
| Low-side switch; resistive load to +5 V; shared 0 V reference | B1. Emitter returns to common reference; collector draws load current. Controller voltage is measured relative to that same reference. |
| 1 kΩ load, 4.7 kΩ base resistor, 3.3 V ON control | Authored illustrative component values; no named transistor/device recommendation. |
| Assume saturation, VCE≈.2 V, base current≈.55 mA, load current≈4.8 mA | D/B1. IB=(3.3−.7)/4700=.553191 mA; IC=(5−.2)/1000=4.8 mA. Saturation is an explicit assumption, **not** proven by a universal transistor gain. Actual drive/ratings require datasheet validation. |
| OFF: no base drive, ideal load I=0, leakage omitted, collector toward +5 V | B1. In the ideal resistive-load topology, no current gives no drop across the load. Leakage/transients omitted. |
| Check pinout/drive/ratings; inductive loads need protection | B1/B3. No motor/coil or flyback arrangement is implemented. |
| 3 s state cycle and current dots | Editor demonstration timing, no transistor switching speed or propagation-delay claim. |

## Breadboard and symbol matching

| Label/shape/connection | Basis |
| --- | --- |
| Six rows; a–e and f–j; five holes per strip | D, explicitly authored common breadboard topology, shortened for legibility. Six is a diagram count, not a product's full row count. |
| Center gap isolates halves; separate adjacent rows | D. `net(a3)` is exactly a3,b3,c3,d3,e3; `net(j3)` exactly f3,g3,h3,i3,j3. Contacts on the same drawn strip are connected. |
| Rails split at middle, or continuous option | D. In split mode plus1..3 and plus4..6 are separate; minus behaves independently. Continuous mode joins all six on each rail only. No implicit connection between +/−, rails and rows, or opposite rails. |
| Rail +/− colours and selection pulse | Intended-use markings, no supply voltage or flowing current implied. Highlight identifies connected holes, not electric potential. |
| “Boards vary”; verify unpowered continuity | B4 plus D model scope. A real board may have different breaks/counts/orientation. |
| IEC rectangular resistor symbol and colour-banded physical sketch | Common IEC convention; sketch uses brown-black-red-gold for a nominal1 kΩ ±5% example. Other schematic resistor conventions exist. |
| Nonpolar capacitor two plates, ceramic physical example | B1/B3. Symbol describes capacitance, not mechanical plate shape inside the illustrated ceramic. |
| Cell long plate positive; physical positive terminal | B1, circuit symbol convention. Symbol/physical orientation is aligned with positive to the right on the matching page. |
| Diode bar/band K, LED light arrows out, NPN emitter arrow out | B1/B3; the same definitions above. No generic physical NPN pin order is supplied. |
| Dotted match line and pulse | Visual correspondence only; not a wire or conversion of one physical object into another. |

## Multimeter

| Label/connection/reading | Basis |
| --- | --- |
| Voltage ACROSS; COM and VΩ; DC volts and appropriate range | B4. Leads across the load nodes. In this ideal model, source/resistor voltage is 5 V and the display is 5.00 V. Zero wire resistance and infinite meter input resistance are simplifications. |
| Current IN SERIES; power OFF to insert, then power on; fused input/range | B4. The drawn wire link is absent, with the mA/COM leads completing the path. Model I=5/1000=.005 A=5.00 mA. Meter burden/fuse/lead resistance omitted. |
| Never current input across supply; return red lead to VΩ afterward | B4/B5. Prevents a common inadvertent low-impedance path on a later voltage measurement. This is not a complete meter checklist. |
| Continuity power OFF, safely discharge, isolate path; no supply connected | B4. The asset replaces the powered circuit with an isolated test wire; the meter supplies its own small test stimulus, not shown. |
| `BEEP`, low resistance, threshold varies; `OL`, broken wire | B4/D. Generic closed/open demonstration, not a claimed threshold value or actual sound. OL can mean different out-of-range conditions in other modes; here it denotes the drawn open path. |
| Beep does not prove all faults absent; never continuity energized | B4. Other/parallel paths and unrelated faults can remain. |
| Generic case, display, selector, COM/VΩ/mA jacks | Simplified manual-independent face, not a specific model's socket rating, selector position or CAT suitability. Blue-light line stands for black COM lead; red uses kit coral. |

## Soldering and debugging

| Label/shape/motion | Basis |
| --- | --- |
| Power off, eye protection, fume extraction, stand, wash hands | B5/B6. Generic heat/splash/fume/contamination precautions. Lead-free does not eliminate flux fume concerns. No equipment-specific ventilation or temperature specification. |
| Clean/tin tip; heat pad+lead; feed at joint | B6. Joint surfaces must wet; solder is fed to the heated connection. Sketch omits actual cleaning, flux application and hand technique; amber tip cap denotes tinning, not a glowing-hot-temperature measurement. |
| Solder off then iron off; hold still while cooling; inspect | B6. Separate withdrawal phases are implemented in that order. The 2 s stages are animation choices, never instructed dwell times. |
| Board, pad, lead, concave fillet | B6. Magnified schematic through-hole side view; good fillet connects pad and lead. No dimensions, barrel-fill percentage or workmanship class. |
| “Good wetting”; “Poor wetting / suspect”; bead/gaps/disturbed surface; cold joints may look lumpy | B6. Visual warning patterns, not an assertion that every lump is cold or that shape alone proves acceptance. Suspect fillet shows poor contact/gaps and uses the same material colour as the good example. |
| Lead-free can be matte; appearance alone cannot prove electrical integrity | B6. Alloy/process-dependent appearance; shininess is not the acceptance test. Electrical testing and applicable inspection criteria remain needed. |
| Debug: inspect; expected versus measured; one change at a time | B1/B4, general troubleshooting method. Not a guarantee or exhaustive diagnostic algorithm. |
| Power: polarity/source/voltage at load; collapse suggests checking supply and load current | B1/D. Wiring/source impedance or excessive load can depress voltage. No automatic diagnosis from one symptom. |
| Ground: power off/safe discharge; intended return; parallel paths can mislead continuity | B1/B4. Ground means circuit 0 V, not protective earth. A beep can include unintended or parallel paths. |
| Signal: stage input/output versus expectations; DC meter cannot show fast waveforms | B1/B4. An appropriate bandwidth/instrument is needed; no oscilloscope hookup is taught here. |
| OK arrows and `pass`/`fail`/`check`; mismatch stops progression; de-energized changes then recheck | Authored diagnostic state. Time only highlights a node; it never decides measured success. No bypassing protection. |

## Remaining uncertainty

The arithmetic and implemented graph/state claims have executable offline
evidence. The cited reference contents and current editions were not freshly
verified; no quotations are presented. Exact device pinouts, ratings, meter
thresholds, solder process limits and a particular real breadboard remain
intentionally unspecified. Actual font appearance, symbol legibility, probe
crossing clarity, resistor colour appearance and joint-shape readability need
Claude's rendered review. No technical receipt is artistic or production approval.
