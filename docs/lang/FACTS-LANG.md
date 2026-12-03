# Facts: programming languages and computer science assets

For Claude's review. Covers every semantic label, numerical example, relationship and motion in `explain/pieces/lang/` and the 37-frame `scenes/_assets-lang.js` review atlas. Build easing, glows, decorative motes and colour are presentation conventions, not measurements. Headings name the concepts in the tables below; frame labels in `assets/lang/showcase.json` describe the corresponding listed state.

**Evidence limit:** this was a no-network task. The references below identify the textbook/primary-source basis of the concepts; they were not fetched or newly inspected in this run. No page numbers, direct quotations or claimed online verification are invented. Algorithm arithmetic and state invariants were checked locally against the implementation. Historical dates use the stated release/milestone convention; early research-language dates in particular remain a source-review item, not a claim of one universal commercial release date.

## Reference key

| Key | Basis |
|---|---|
| COMP | Aho, Lam, Sethi & Ullman, *Compilers: Principles, Techniques, and Tools*, 2nd ed.: lexical analysis, syntax trees, intermediate representations, code generation. |
| LANG | Michael L. Scott, *Programming Language Pragmatics*, 4th ed.: implementation strategies, language families, paradigms, runtime storage. Robert W. Sebesta, *Concepts of Programming Languages*: language history, functional and object-oriented programming. |
| ALG | Cormen, Leiserson, Rivest & Stein, *Introduction to Algorithms*, 4th ed.: asymptotic notation, insertion/merge divide-and-conquer, elementary data structures, hash tables, binary search trees, graph traversal and quicksort. |
| SORT | Sedgewick & Wayne, *Algorithms*, 4th ed.: elementary sorts, mergesort, quicksort, symbol tables, search and graphs. Bubble-sort behavior also follows directly from the adjacent-comparison implementation audited here. |
| SYS | Bryant & O'Hallaron, *Computer Systems: A Programmer's Perspective*, 3rd ed.: machine code, stack frames, memory and concurrency. |
| GC | Jones, Hosking & Moss, *The Garbage Collection Handbook*: roots, tracing, mark/sweep, cycles and reclamation. |
| OS | Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*: threads, shared state, locks and critical sections. |
| JS | David Flanagan, *JavaScript: The Definitive Guide*, 7th ed., asynchronous JavaScript; WHATWG HTML's event-loop processing model and ECMAScript's jobs model are the primary specification context. The asset deliberately omits their full ordering rules. |
| HIST | Inventor accounts in ACM *History of Programming Languages* proceedings; the language-specific release/history records listed below. These supplement textbooks, which often list an invention/appearance year rather than a first public release. |

## Shared visual conventions

- Navy ground, teal/blue structures, amber activity, coral special emphasis come only from `FLAT.C`. They are not real hardware colours, memory tags or language categories. A pulse is attention/activity, not a measured electrical waveform.
- Rounded cards are symbolic storage, nodes, stages or tasks. Their size and separation are not bytes, latency, distance or historical time. **Schematic** or the corresponding limitation is stated on-screen and below.
- 36 px labels and 44 px headings are composition choices. Leaders identify a depicted part; their geometry is not a scientific relationship unless they are the explicitly described structure/influence arrows.
- `p` is presentation build progress, not progress of an actual computation. `t`, `step`, `op`, `u` and `phase` select illustrative state transitions. None is a wall-clock benchmark. Bar identity and data values are retained while moving.
- Labels such as “Insert”, “Find”, “Lookup in progress”, “Found”, “Not found”, “Key already present”, “Start” and “Sorted” are derived from the modeled operation, not manually attached success claims.

## How code runs — frames 0–1

| On screen | Claim / numerical meaning | Basis and simplification |
|---|---|---|
| **Source**, default `2 + 3` | A source expression requests addition. Custom digits a,b and `+`/`*` compute a+b or a*b. | COMP. **Simplified:** two operands, no identifiers, declarations, precedence, types, errors or side effects. Digits are bounded to 0..9; this is not a real parser. |
| **Tokens**, separate `2`, `+`, `3` | Lexical analysis recognizes meaningful units. Numbers and operator are separate tokens for this example. | COMP, lexical analysis. Whitespace, token kinds/positions and end-of-input token omitted. |
| **Syntax tree**, operator at parent, two operand children | The expression structure is a binary operation applied to two operands. | COMP, abstract syntax trees. This is an AST, not a full concrete parse tree. |
| **Bytecode**, `PUSH 2`, `PUSH 3`, `ADD` | A toy stack machine pushes both operands and replaces them with their sum (5). For `*`, `MUL` produces their product. | COMP/LANG, stack-based intermediate code. **Invented instruction set**, visibly identified as toy bytecode. These are not x86/ARM/JVM opcodes. Constant folding could remove the whole example in a real compiler. |
| **VM runs on the CPU**, **CPU**, default result `5` | Bytecode needs a runtime implementation; the physical CPU executes machine instructions implementing the VM (or compiled versions of the bytecode). | LANG/SYS. **Simplified:** VM indicated by a leader on the transfer, not drawn as a full interpreter or translator. The CPU does not natively execute arbitrary invented bytecode. |
| **Compiled**, Source → Compiler → Machine code → CPU | Ahead-of-time compilation can produce native instructions before running the program. | COMP/LANG. Preprocessing, IR, optimizer, object files, linking/loading and libraries omitted. |
| **Interpreted**, Bytecode → Interpreter → CPU | An interpreter implements the semantics of an intermediate representation and itself runs on the CPU. | LANG. Not all interpreters use bytecode: AST/tree-walking and other designs exist. The caption explicitly says trees can be interpreted. Front end omitted here. |
| **JIT**, Bytecode → Hot code → JIT compiler → Machine code; “then CPU execution” | A runtime may identify frequently executed code, compile it during execution and execute that native code. | LANG. **Simplified:** profiling, thresholds, fallback interpretation, deoptimization and multiple optimization tiers omitted. JIT compilation need not wait for a hotness threshold in every implementation. |
| “one runtime can combine them” | Compiled/interpreted/JIT are implementation strategies, not mutually exclusive intrinsic language properties. | LANG. No language is assigned an exclusive execution category. |

## Language family graph — frames 2–3

This is a **selective influence graph**, not a genealogical tree. Cards are arranged for readability, **not on a year scale**. It includes every requested language. A missing edge does not assert absence of influence. It intentionally omits many important languages, including Simula, Scheme, BCPL, B, Pascal, Modula, Haskell and Objective-C.

“First release” is ambiguous for languages developed as research systems before numbered public software releases. The display therefore says **“first public release, or *early research/report milestone.”** The asterisk is part of the visible year. A public preview counts as public availability; a 1.0 release is noted separately when its year differs. The table is the authoritative interpretation of the date in the code.

| Card / year | Exact meaning used here | Historical basis and distinction |
|---|---|---|
| FORTRAN **1957** | First FORTRAN compiler delivered for IBM 704. | Backus's HOPL history of FORTRAN and IBM history; language work began earlier, in the 1950s. |
| Lisp **1958*** | Conventional beginning/early implementation milestone. | McCarthy, *History of LISP*, HOPL; early interpreter work associated with Russell. **Not a claim of a numbered 1958 public release.** McCarthy's widely cited paper is 1960; the LISP 1.5 manual is 1962. |
| ALGOL **1958*** | ALGOL 58 / International Algebraic Language preliminary report. | Perlis and Samelson, *Preliminary Report—International Algebraic Language*; ALGOL history in LANG. ALGOL 60 is a later revision. **A report date, not a shipping compiler claim.** |
| COBOL **1960*** | Initial COBOL report and first implementations. | CODASYL initial specifications and Sammet's HOPL history of COBOL. The committee/design began in **1959**, often used as its “first appeared” year. The displayed 1960 is explicitly the report/implementation milestone. |
| C **1972*** | Conventional emergence of C in early Unix work. | Dennis Ritchie, *The Development of the C Language*, HOPL II. Development spans roughly 1969–1973; there is no single modern C 1.0 public-release date in 1972. |
| Smalltalk **1972*** | Smalltalk-72 research system at Xerox PARC. | Alan Kay, *The Early History of Smalltalk*, HOPL II. This is **not** the later public Smalltalk-80 system. |
| ML **1973*** | Early ML metalanguage associated with Edinburgh LCF. | LANG; Gordon, Milner & Wadsworth, *Edinburgh LCF*, and ML/LCF histories. Early research milestone, not Standard ML or a public ML 1.0 release. |
| C++ **1985** | Release 1.0. | Bjarne Stroustrup, *The Design and Evolution of C++* and release histories. “C with Classes” began earlier; C++ naming predates release 1.0. |
| Python **1991** | First public version 0.9.0. | Python's *History and License* / early release history; development began in 1989. |
| Java **1995** | First public alpha/launch availability. | Sun's early Java release history and Java white paper. **Java 1.0 was 1996**; those are different milestones. |
| JavaScript **1995** | Initial Netscape browser availability. | Allen Wirfs-Brock & Brendan Eich, *JavaScript: The First 20 Years*, HOPL. Initial LiveScript/JavaScript naming and browser releases fall in 1995; ECMAScript standardization is later. |
| C# **2000** | Public language/.NET preview. | Microsoft C#/.NET release history. **C# 1.0/.NET Framework 1.0 was 2002**, not 2000. |
| Go **2009** | Initial public open-source release. | Go's launch announcement/release history. Go 1 was 2012. |
| Rust **2012** | First numbered release, 0.1. | Rust 0.1 announcement and project history. Development began earlier, public announcement was **2010**, and Rust 1.0 was **2015**. Thus this card intentionally differs from many “first appeared 2010” charts. |
| Swift **2014** | First public release year, including Swift 1.0. | Apple's Swift announcement/release history. Announcement/beta and 1.0 are both 2014. |
| TypeScript **2012** | First public version 0.8. | Microsoft's TypeScript launch and release history. TypeScript 1.0 was 2014. |
| Kotlin **2012** | First milestone preview release, M1. | JetBrains' Kotlin M1 release history. Announcement was **2011**; Kotlin 1.0 was **2016**. This is a release-milestone chart, not an announcement-year chart. |

These distinctions are intentional and are recorded in `langTree.nodes[].milestone`. Before educational publication, independently check the primary history/release records, especially the asterisked research dates. No claim of a live internet fact-check is made here.

| Visible arrow | Meaning and basis |
|---|---|
| FORTRAN → ALGOL | Earlier algebraic programming influenced ALGOL's design context; LANG/HIST. Does not mean ALGOL is a FORTRAN implementation or dialect. |
| ALGOL ⇢ C, **dashed** | Indirect lineage with **CPL / BCPL / B omitted**, as recorded on the edge. Ritchie's C history; LANG. Not a direct ALGOL-to-C derivation. |
| Lisp → Smalltalk | Selected influence on the design tradition/implementation ideas; Kay's Smalltalk history. Simula's crucial influence is omitted from this requested-language subset, not denied. |
| Lisp → ML | Selected functional-language influence; LANG and ML/LCF history. Landin's ISWIM and other intermediates are omitted. Not a claim that ML is a Lisp dialect. |
| C → C++ | C++ originated as an extension of C; Stroustrup. Modern C++ is not a strict superset of every modern C version. |
| C++ → Java | Selected syntax/object-language influence; Java design accounts and LANG. Java deliberately differs in memory and execution models. |
| C++ → C# | Selected C-family syntax and object-language influence; LANG/Microsoft design history. Java is also an important influence, not drawn here. |
| C → Go | Selected C-family influence; Go design history. CSP and other influences omitted. |
| C++ → Rust; ML → Rust | Selected systems-language and functional/type-system influences; Rust design/history accounts. Rust is not a dialect of either. |
| Rust → Swift | Selected influence acknowledged in Swift's language/design background. Many other Swift influences omitted. |
| JavaScript → TypeScript | TypeScript builds on JavaScript with a static type system and emits JavaScript; Microsoft TypeScript design documentation. Types are not generally runtime checks. |
| Java → Kotlin | Selected JVM/object-language influence; JetBrains design history. Interoperability does not make Kotlin a Java dialect. |

## Paradigms — frames 4–5

| On screen | Claim | Basis / simplification |
|---|---|---|
| **Imperative**; `total=0`, loop, `total+=x`; “Update a variable” | The task is described as changes to program state. | LANG. Whitespace and syntax are **pseudocode**, explicitly labeled. |
| **Object-oriented**; Counter with total and add(x); “State + methods” | Related state and behavior are encapsulated in an object. | LANG. Constructor defaults and member qualification are implicit pseudocode conventions. Inheritance/dynamic dispatch are not required for this tiny example and are not illustrated. |
| **Functional**; `add(a,b)=a+b`, `fold(add,0,xs)`; “Fold with a function” | A fold combines elements using a function and an initial accumulator. | LANG. Finite sequence, left-to-right accumulation; no mutation is required by the shown fold. Not a claim about the implementation of every functional language. |
| `xs=[2,3,5]`; outputs **2** after one input, **10** after all inputs | All styles compute the same task with the same data. | Direct arithmetic: 0+2=2; 2+3=5; 5+5=10. Custom data uses exactly the same reduction in all columns. |

Languages can support multiple paradigms. Columns illustrate styles, not exclusive language categories.

## Data structures — frames 6–19

| Asset / labels | Shapes, numbers and motion mean | Basis / simplification |
|---|---|---|
| **Array**, Insert 6; Lookup index 1; Read index 1 | Default `[4,7,9]` becomes `[4,6,7,9]`; old elements at/after index 1 shift right. Direct index 1 yields 6. | ALG/SORT. Zero-based indexing, equal-size symbolic slots. No reallocation/capacity model. A visible moving inserted element is a presentation transition; the lookup uses the committed final array. |
| **Linked list**, Insert 6; Find 6; null | Default logical order becomes 4→6→7→9→null. Before the pointer-rewire phase, the old 4→7 connection remains; afterwards links go through 6. Lookup visits 4 then 6. | ALG, linked lists. **Simplified:** node position is supplied; finding the predecessor is not included in the insertion. Screen adjacency is not address adjacency. |
| **Stack**, top / peek; push 6 | Default bottom-to-top `[4,7,9]` becomes `[4,7,9,6]`; top peek gives 6. | ALG/SORT. Last in first out is the removal discipline; this asset shows push and peek, not pop. Peek is the supported lookup, not an arbitrary value search. |
| **Queue**, front / peek; rear / enqueue | `[4,7,9]` becomes `[4,7,9,6]`; front remains 4. | ALG/SORT. First in first out is the removal discipline; enqueue and front peek shown, dequeue omitted. |
| **Hash map**, buckets 0,1,2,3; `h(k)=k mod 4`; key / value | Positive mathematical remainder yields bucket 0..3. Default pairs are (1,10),(5,50),(2,20); inserting (9,90) extends bucket 1's chain to 1→5→9. Lookup compares 1,5,9 and returns 90 for key 9. | ALG, hashing with separate chaining. **Toy hash function**, integer keys only; map payload is deliberately `10*key`. Negative keys use normalized modulo. No claim of good hash distribution, unique hash values or guaranteed constant time. “Found 9” names the key; its card shows value 90 underneath. |
| **Binary search tree**; left < node < right | Default root 8 with children 4 and 12; insert 6 as the right child of 4. Lookup path is 8→4→6. | ALG/SORT. Unique keys, unbalanced BST. Edges show child links, not arbitrary graph relationships. No logarithmic worst-case promise; a skewed tree may have linear depth. |
| **Graph**, undirected edges, BFS from first node | Defaults: nodes 1,2,3 form a triangle; insert node 4 linked to node 3. BFS visits 1,2,3,4 to find 4. The visited set prevents infinite revisits around the triangle. | ALG, breadth-first search. Lines have no arrowheads because edges are undirected. Circular node placement is arbitrary. An insert creates one node and one chosen edge; this is not an exhaustive graph-editing UI. |
| “Lookup in progress”, amber active item, blue visited nodes, “Found” / “Not found” | The drawn highlight follows the computed path; a lookup only reports its terminal result at the last progress stage. | Direct trace logic. Decorative sparks between visited nodes are attention signals, not additional graph visits or a claimed BFS search tree. |

Custom numeric datasets use the same algorithms, within documented bounds. Hash/tree/graph keys are unique; requesting an existing key reports “Key already present.” Array/list may contain duplicates; list search stops at the first match. Graph lookup explores only the first node's reachable component. Stack/queue deliberately implement peek rather than pretending to support arbitrary direct lookup.

## Sorting and binary search — frames 20–28

Default sorting input is `[7,3,5,2,8,4]`; final result is `[2,3,4,5,7,8]` for all three sorts. Each bar's value stays fixed as it moves; its ID is its input position, including duplicates. Bars share a value scale within a drawing, so identical inputs in the three-sort comparison have the same heights. **Trace index is not CPU time or a common operation-cost unit.**

| Labels / states | Claim and exact behavior | Basis / simplification |
|---|---|---|
| **Bubble sort**; Compare neighbors, Swap neighbors, Largest reaches end | Compare a[j] with a[j+1], swap only if left > right. Each pass places a largest remaining value at its end. Shrink unsorted prefix; stop if no swaps occur. | SORT/adjacent-exchange invariant. Frame 21: first swap changes `[7,3,...]` to `[3,7,...]`. Stable for equal keys because equality never swaps. |
| **Merge sort**; Split range; Compare run heads; Take remaining run; Copy to output buffer; Commit merged range | Recursively split at floor((lo+hi)/2), merge two sorted runs by choosing the smaller head (left on ties), then copy back. When only one run remains, take from it without claiming a two-head comparison. | ALG/SORT. Separate output buffer is real in the model. Frame 23 at step 14 shows `[3,5,7]` in the output buffer before committing the first three-element range. **Simplified:** the commit is one group operation; individual stores are not timed. |
| **Quicksort**; Choose last pivot; Compare with pivot; Move into <= partition; Pivot in final position | Lomuto partition: use last item, advance boundary for items <= pivot, place pivot at boundary and recurse left/right. | ALG. Default first pivot 4; the first completed partition yields `[3,2,4,7,8,5]` before later recursive sorting. Coral identifies the pivot's item ID. This version is not stable; no randomization or worst-case avoidance claim. |
| **Sorted** | Numeric nondecreasing order, no items lost or invented. | Locally tested on empty, singleton, duplicate, negative, zero, ascending/descending and seeded small datasets. No complexity benchmark is derived from these tests. |
| **Binary search**, sorted input required; Target 8; middle index | A sorted copy of default `[1,3,4,6,8,10,12,15]` is searched with inclusive bounds. Midpoints are indices 3 (value 6), 5 (10), 4 (8); result index 4. | ALG/SORT. Values below/above the midpoint rule out one side because of sorted order. Faded cards are excluded indices. Copy-sorting is dataset preparation, not a hidden assertion that binary search sorts its input for free. |
| Found at index / Not found; zero-based indices | Success is an equal value; failure is lo>hi. A duplicate match may be any matching index found by this search. | Binary-search invariant. Empty datasets terminate with not-found. |

No displayed animation duration purports to show bubble's quadratic, merge's n log n, or quicksort's average/worst-case running times. Those distinctions require assumptions and operation accounting beyond the animations.

## Big-O growth — frames 29–30

| Curve label | Function actually plotted | Basis |
|---|---|---|
| O(1) | f(n)=1 | ALG, constant growth representative. |
| O(log n) | f(n)=log2(n) | ALG. A change of log base multiplies by a constant. |
| O(n) | f(n)=n | ALG, linear representative. |
| O(n log n) | f(n)=n log2(n) | ALG, linearithmic representative. |
| O(n^2) | f(n)=n² | ALG, quadratic representative. |
| O(2^n) | f(n)=2ⁿ | ALG, exponential representative. |

**Big-O is an asymptotic upper bound**, not exact equality, elapsed seconds, a tight bound in every use, or a disjoint classification. A function may belong to multiple Big-O classes. The heading/captions explicitly call these representative functions with omitted constants and lower-order terms. The chart does not claim the six displayed curves are measured program costs.

All curves in a view use the **same axes**. Frame 29: linear x from 1 to 8 and linear y from 0 to 256; 2^8=256, 8²=64, 8 log2 8=24, log2 8=3. Slow curves really do compress near the zero baseline; they are not artificially raised. Frame 30: x from 2 to 16, logarithmic y from 1 to 65536, transform log2(f)/log2(65536). The visible ticks 1,16,256,4K,64K use **K=1024**, so 4K=4096 and 64K=65536. No log(0) is plotted. Log base 2 is stated. Sample dots are moving evaluation points, not individual benchmark results. Smooth lines interpolate the growth functions; actual collection sizes are integer inputs. Integer x ticks are shown.

For custom bounds, curves above yMax leave through a top-edge arrow; clipping does not turn growth into a plateau. The logarithmic view compresses vertical ratios and must not be compared visually as though its y-axis were linear.

## Memory — frames 31–32

| Labels / motion | Claim | Basis / simplification |
|---|---|---|
| **Call stack**, main frame, helper frame | Active calls can have stack frames holding locals/references. Returning removes the helper's frame in this model. | SYS/LANG. **Schematic:** not a universal promise that every variable lives on a hardware stack; optimizing compilers, closures and runtimes differ. |
| **Heap**, A,B,C,D; Reference / root | Heap objects can refer to one another. Roots outside the heap keep their reachable objects live. | GC. Object IDs are labels, not addresses. Shapes do not represent byte sizes. Real roots also include registers/globals/runtime handles, omitted here. |
| main→A; helper→C; A↔B and C↔D | Initially both cycles are reachable through different stack roots. | Direct graph reachability. The arrows denote references, not object copying. |
| helper returned / release | Returning removes that temporary root, leaving C/D unreachable from remaining roots. | GC. Objects are not automatically freed merely because the call returned; the release state keeps them until collection. |
| mark phase | A tracing collector marks everything reachable from remaining roots, here A and B. | GC. The unreachable C/D cycle does not make itself reachable. This is tracing, **not reference counting**. |
| sweep phase / free | Reclaim unmarked C/D; retain marked A/B. | GC. No compaction or moving addresses. “Free” denotes available object slots in the model, not zeroed bytes or guaranteed immediate return of pages to the OS. |

Custom object graphs use the same reachability calculation with up to four objects. Invalid references are ignored. No claim about a specific language's allocation strategy, collector implementation, collection frequency, finalizers or stop-the-world timing is made.

## Concurrency — frames 33–36

| Labels / states | Claim and numerical trace | Basis / simplification |
|---|---|---|
| **A**, **B**, Shared counter / counter=0 | Two logical threads share one integer. Each increment is modeled as a separate read, local addition, then write. | OS/SYS. **Schematic sequentially consistent interleaving** of atomic reads/writes, not a whole-language memory model. |
| **Race**; read 0, read 0, write 1, write 1; Expected 2, got 1 | Both reads see 0; both local increments compute 1; second write overwrites 1 with 1, losing one update. | OS, lost-update example. One possible schedule, not a claim that all races return 1. In C/C++, a data race on ordinary non-atomic storage is undefined behavior; this illustration does not model that language rule. |
| **lock**, **wait**, **read**, **write**, **unlock**; Lock:A/B/free | A acquires the shared lock; B waits. A reads 0, writes 1, unlocks. B acquires, reads 1, writes 2, unlocks. | OS, mutual exclusion. Both participants use **the same lock around the entire read-modify-write**. Merely locking the individual read or write would not establish this protection. |
| counter=2 | Two protected increments from 0 both take effect in the chosen schedule. | Direct trace arithmetic and lock-ownership checks. This example makes no fairness/deadlock/throughput claim. |
| **Call stack**, **Host I/O**, **Task queue** | In a single-agent event-loop model, a task executes on the stack; host asynchronous work can become ready independently. | JS. Browser/OS/network details are abstracted, not depicted as another JavaScript stack. |
| task; I/O pending; I/O ready; callback queued while stack busy | A ready callback waits instead of interrupting the currently executing JavaScript task. | JS run-to-completion/task model. The example deliberately chooses I/O readiness while the task is still running; real completion order varies. |
| empty; Dispatch when stack is empty; callback | After the current task returns, the loop can select the ready callback and invoke it. The queued item is removed when dispatched. | JS. **Simplified:** microtask checkpoints, multiple task sources, event-loop selection rules, rendering and workers are omitted. It is not a specification that every empty-stack instant immediately executes the next ordinary task. |
| Async: work can wait without blocking | Waiting for host asynchronous work need not block the JavaScript thread from doing other work. | JS. This does not claim CPU-bound JavaScript becomes parallel or that “async” guarantees nonblocking behavior for every function body. |

## What has and has not been verified

`assets/lang/check-report.json` records the latest local semantic and Canvas-command checks. Separate receipts retain later reruns and the initial layout-warning report. The test establishes computed examples, registered names, loading, finite coordinates, context balancing, command determinism and bounded text measurements for the showcase. It does **not** establish watched playback, pixel identity, browser text shaping, visual clarity of crossing leaders, historical-source verification or artistic approval. Those remain distinct review gates.
