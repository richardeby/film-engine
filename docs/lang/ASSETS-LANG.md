# Programming languages and CS asset pack

Implemented 26 November 2026 in this folder. All eight requested topic groups are present as 19 registered, reusable drawing pieces. These are assets and a still-review atlas, not narrated films. **Browser rendering, visual acceptance and watched animation remain pending Claude's review.**

## Files and loading

- `explain/pieces/lang/_helpers.js`: shared drawing helpers, data-structure models, sorting traces and layouts. All shared pack implementation lives here.
- Individual IIFEs in `explain/pieces/lang/`: `code-runs.js`, `language-tree.js`, `paradigms.js`, `array.js`, `linked-list.js`, `stack.js`, `queue.js`, `hash-map.js`, `binary-tree.js`, `graph.js`, `sort-compare.js`, `bubble-sort.js`, `merge-sort.js`, `quicksort.js`, `binary-search.js`, `big-o.js`, `memory.js`, `threads.js`, `event-loop.js`.
- `explain/_manifest.js`: new entries appended after the existing narrator. Helpers load first; no existing entry was removed or reordered.
- `scenes/_assets-lang.js`: 37 independently seekable review frames, `explain: true`, `fps: 24`, `duration: 37/24`. Fixed sample time, not a film timeline. `SCENE.reviews` contains each asset and its exact options.
- `assets/lang/showcase.json`: the matching frame-number/label list.
- `FACTS-LANG.md`: teaching claims, historical date conventions, reference basis and simplifications.
- `scripts/check_lang.js`, `scripts/measure_lang_text.ps1`: offline semantic, Canvas-command and text-measurement checks. No browser or installation is used.
- `assets/lang/preflight.json`: space bound and original protected-file hashes. `check-report.json` is the latest check; numbered `checks/run-*.json` retain later runs. `check-report-initial.json` retains the first complete offline run and its layout warnings. `text-requests.json` and `font-metrics.json` support text measurements.
- `assets/lang/retained-setup/`: preserved construction artifacts, including earlier standalone structure/sorting helpers before their consolidation into `_helpers.js`. These are not loaded or part of the API.

No kit change is required. `flat.js`, `film.js` and all six pre-existing pieces remain byte-identical to their preflight hashes. No `KIT-REQUESTS.md` is needed.

## Common call and states

```js
EXPLAIN.langArray.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: 1, t: 4.5, labels: true,
  op: 'lookup', u: 0.65,
  values: [4, 7, 9], insert: 6, index: 1
});
```

Every registered piece also appears at `EXPLAIN.pieces.<name>`.

| Argument | Contract |
|---|---|
| `ctx` | A normal Canvas 2D context. No custom or experimental methods. |
| `V` | Optional `{ox,oy,s}`. Identity by default. Units are local 1280x720 pixels; the entire piece, including text, transforms with the view. `FLAT.view(640,360,1)` is equivalent to the identity. |
| `p` | Build 0..1, default 1. Cards enter with FLAT easing, stagger and slight overshoot; labels use `FLAT.label`; explanations use `FLAT.callout`. |
| `t` | Seconds, default 0. Pure seekable state; no previous frame is needed. Drives operation progress and/or secondary signals and callout breathing. Operations stop at their last state; decorative signals may repeat. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Asset-specific ID/index. Does not change the model's computed result. |
| `alpha` | Optional opacity 0..1, default 1. |

Pieces do not draw their own ground. Use `FLAT.ground` in the scene, as the showcase does. All text is 36 px at scale 1 except the 44 px title. Downscaling a whole view also downscales text. Custom scene authors remain responsible for their final composition.

Numerical datasets accept bounded small integers, preserving readability: `values` arrays are sliced to the asset's limit, then entries outside **integer -99..99** are filtered. Missing arrays use defaults; an empty array stays empty. Source-expression operands use two digits 0..9. There are no code evaluators, network fetches, timers, DOM operations or retained mutable model state.

## Each asset

| File / API | Options and timeline states | What it can show; limits |
|---|---|---|
| `code-runs.js` / `langCodeRuns.draw(ctx,V,o)` | `mode:'pipeline'` (default) or `'routes'`; `operands:[2,3]`; `operator:'+'` or `'*'`; `highlight:0..4` for pipeline, or `'compiled'`, `'interpreted'`, `'jit'`. `p` builds stages; `t` runs transfer signals in routes. | Source, lexical tokens, binary syntax tree, invented stack bytecode and CPU result; comparison of compilation, bytecode interpretation and hot-code JIT. Two digits only, no parser/type checker/optimizer/linker, no actual ISA or performance model. The bytecode-to-CPU leader explicitly names the VM. |
| `language-tree.js` / `langTree.draw(ctx,V,o)` | `page:0` early, `page:1` modern; `highlight` is an ID from `langTree.nodes`. `p` builds cards/links; `t` animates highlighted links. `nodes` and `edges` expose the audit data. | All 17 requested languages, across two views with C/C++/ML repeated for context. A selected influence graph, not a single-parent tree or a chronological scale. Dates have explicit milestone definitions below and in FACTS. No claim of exhaustive ancestry. |
| `paradigms.js` / `langParadigms.draw(ctx,V,o)` | `values:[2,3,5]`, at most 3; `step:0..length`, otherwise `floor(t)`; `highlight:'imperative'`, `'object'`, `'functional'`. `state(values,step)` returns values, consumed count and partial total. | The same sum via a mutable accumulator, an object's state/method, and a functional fold. All three partial totals agree. Explicit pseudocode; not compilable source or a claim that languages belong to only one paradigm. |
| `array.js` / `langArray.draw(ctx,V,o)` | Common structure options below. `index` inserts; `lookupIndex` reads, default insertion index. | Array insertion shifts a suffix, index lookup selects one slot. Capacity changes, allocation and deletion omitted. |
| `linked-list.js` / `langLinkedList.draw(ctx,V,o)` | Structure options; `query` value to seek. | Singly linked insertion, predecessor/successor rewiring, traversal from head and null termination. The insertion location is already supplied; finding it has a separate cost. |
| `stack.js` / `langStack.draw(ctx,V,o)` | Structure options; insertion appends at top. Lookup is **peek top**; arbitrary `query` is ignored. | Push and peek, last in first out. Pop/removal and arbitrary searching omitted. |
| `queue.js` / `langQueue.draw(ctx,V,o)` | Structure options; insertion appends at rear. Lookup is **peek front**. | Enqueue and front peek, first in first out. Dequeue, circular storage and arbitrary searching omitted. |
| `hash-map.js` / `langHashMap.draw(ctx,V,o)` | Structure options; integer keys; `query` key. Four buckets; `h(k)=k mod 4`; values are `10*k`. | Collision chains; insert key 9 after keys 1 and 5 in bucket 1; lookup compares keys in that chain. Cards show key above value. No arbitrary payloads, resizing, deletion or hash-quality/performance claim. Existing-key insertion preserves its same derived value. |
| `binary-tree.js` / `langBinaryTree.draw(ctx,V,o)` | Structure options; at most 4 initial keys; `query`. | An unbalanced **binary search tree** with unique keys, insertion and ordered lookup. Equal keys are recognized as already present. Does not claim all binary trees are search trees or balanced. |
| `graph.js` / `langGraph.draw(ctx,V,o)` | Structure options; unique numeric node IDs; `edges:[[oldIndex,oldIndex],...]`; `attach` old index for the inserted node, default last old node. `query` is a node value. | Node insertion plus one undirected edge; BFS from the first node with a visited set. Missing/invalid edges are ignored. Disconnected targets can be absent from the reachable component. No directed, weighted, shortest-path or physical-force simulation. |
| `sort-compare.js` / `langSortCompare.draw(ctx,V,o)` | `values` up to 8; `step` or `t/0.9`; `highlight` original item ID. | Same input, same trace index across all three algorithms. This is **not a speed comparison**: snapshots represent different kinds of work. For merge-buffer detail, use the separate merge piece. |
| `bubble-sort.js` / `langBubbleSort.draw(ctx,V,o)` | Sort options below; `make(values)` returns trace. | Actual adjacent comparisons and swaps, shrinking pass boundary, early exit when unchanged. Stable for equal values. |
| `merge-sort.js` / `langMergeSort.draw(ctx,V,o)` | Sort options; `make(values)`. | Actual top-down split/merge trace, compare run heads, copy to explicit output buffer, commit sorted range. Stable tie selection from left run. Simplification: commit a whole merged range as one visual operation. |
| `quicksort.js` / `langQuicksort.draw(ctx,V,o)` | Sort options; `make(values)`. | Lomuto partition with last-item pivot, `<=` partition and recursive ranges. Coral marks pivot. Not stable; no randomized pivot or average-case benchmark. |
| `binary-search.js` / `langBinarySearch.draw(ctx,V,o)` | `values` up to 8, numerically sorted in a copy; `target:8`; `step` or `t/1.3`. `highlight` is sorted index. `make(values,target)` gives `{values,target,trace}`. | Inclusive lo/hi bounds, floor midpoint, discarded halves, success/not-found. Dataset preparation is not animated or counted. A duplicate match need not be first. |
| `big-o.js` / `langBigO.draw(ctx,V,o)` | `scale:'linear'` or `'log'`; `nMax`, `yMax`; `highlight` curve ID. `curves` is the function library; `value(id,n)` evaluates a function. `p` draws curves; `t` moves sample dots. | All six functions on common axes. Default linear: n=1..8, y=0..256. Default log: n=2..16, y=1..65536, base-2 vertical mapping. No per-curve normalization. Off-scale growth gets an exit arrow, not a false plateau. Representative functions, not measured runtimes or the definition of Big-O equality. |
| `memory.js` / `langMemory.draw(ctx,V,o)` | `phase:'live'`, `'release'`, `'mark'`, `'sweep'`; otherwise t<2 / 2..3 / 3..5 / >=5. `highlight` object ID. `objects:[{id,refs:[id]}]`, `roots`, `transientRoots`; `make(o)` computes reachable sets. Up to 4 unique IDs of 1..4 characters. | Call frame return removes temporary roots; mark from remaining roots; reclaim unreachable objects, including an unreachable cycle. Schematic nonmoving tracing GC; no claim every language uses this allocation/collection model. No bytes, addresses, generations, compaction, destructors or collection timing. |
| `threads.js` / `langThreads.draw(ctx,V,o)` | `mode:'race'` or `'lock'`; `step` completed-event count or `t/0.9`; `highlight:'A'`/`'B'`; `make(mode)` gives snapshots. | Two increments of a counter initially 0. One lost-update schedule gives 1; common-lock protected schedule gives 2. Executed events are bright; future scheduled events are faint. No C/C++ undefined-race simulation, weak-memory effects, atomic instruction model, deadlocks or scheduler probabilities. |
| `event-loop.js` / `langEventLoop.draw(ctx,V,o)` | `step:0..5` or `t/1.5`; `highlight:'stack'`, `'host'`, `'queue'`; `states` exposes snapshots. | Task runs, starts I/O, ready callback queues while task is busy, stack empties, callback dispatches, callback finishes. One simplified task queue. Microtasks, multiple queues, rendering, workers and detailed browser ordering omitted. |

### Structure options in detail

All seven structure pieces expose `.make(options)` as well as `.draw(ctx,V,options)`.

- `values`: at most 5 initial items, except tree at most 4. Defaults `[4,7,9]`; tree `[8,4,12]`; map `[1,5,2]`; graph `[1,2,3]`.
- `insert`: default 6, map 9, graph 4. Rounded/clamped to -99..99.
- `index`: array/list insertion position, default 1, clamped 0..length. Other structures determine their own position.
- `query`: default inserted value. `lookupIndex`: array-only index, clamped into the final array.
- `op:'insert'|'lookup'`: explicit state. With no `op`, t<3 inserts and t>=3 looks up.
- `u`: optional normalized operation progress. Otherwise insertion uses clamp(t/2); lookup uses clamp((t-3)/3). In lookup mode, insertion is already complete. Set `u` when freezing a particular stage.
- `highlight`: final node/slot index; natural active highlighting remains when omitted.
- `.make` returns before/final values, inserted index, lookup path/result and graph/tree edges or map buckets. Draws recompute; inputs are never mutated.

### Sort trace contract

`step` is a fractional snapshot index. Without it, `t/0.9` is used. State is clamped at both ends. `make(values)` returns snapshots with `action`, `items:[{id,value}]`, `active` item IDs, `range:[lo,hi]`, optional `pivot`, `mid`, `boundary` and `buffer`. Identity is the original array index, so equal values remain distinct. Bar height never changes while an item moves. A fractional step smoothly moves from one permutation to the next; all snapshots preserve the entire item set. Negative bars extend below a signed zero baseline. Zero is a minimum-height visible mark.

## Review frame map

| Frames | Asset/state |
|---|---|
| 0–1 | Code pipeline; three execution strategies |
| 2–3 | Early and modern language influence graph |
| 4–5 | Paradigms after one input; completed total |
| 6–7 | Array insertion / lookup |
| 8–9 | Linked list insertion / lookup |
| 10–11 | Stack push / peek |
| 12–13 | Queue enqueue / peek |
| 14–15 | Hash collision insertion / lookup |
| 16–17 | BST insertion / lookup |
| 18–19 | Graph insertion / BFS lookup |
| 20 | Three sorts compared at trace index 5 |
| 21–22 | Bubble sort move / completion |
| 23–24 | Merge sort buffer / completion |
| 25–26 | Quicksort partition / completion |
| 27–28 | Binary search narrowed range / result |
| 29–30 | Growth curves, linear / logarithmic |
| 31–32 | Live memory roots / reclaimed unreachable cycle |
| 33–34 | Lost update / lock-protected result |
| 35–36 | Callback waiting / callback dispatched |

## Validation and limits

Run `node scripts/check_lang.js`. Optionally run `powershell -File scripts/measure_lang_text.ps1` after the first check creates text requests, then rerun the Node check. Font measurements use a 1x1 in-memory GDI+ surface only to measure local Bahnschrift text; no frames or image files are rendered. GDI+ metrics are a layout aid, not browser-font proof.

Checks exercise every review frame, reverse-order seeking, every asset at multiple build/time states, label suppression, transformed views, empty datasets, sorting of duplicates/negatives/zeros, search results, BST paths, map collisions, stack/queue peeks, GC reachability, lock ownership and arithmetic outcomes. Canvas methods are a strict mock: missing members, nonfinite coordinates, invalid radii/alpha or unbalanced saves/restores fail. The existing kit and pieces are loaded from the actual manifest. Protected original hashes are checked.

Initial check history: a missing event-loop file caused the first load attempt to fail; that file was added and subsequent complete checks passed. The initial heuristic-width check identified overlong captions; local font measurements confirmed several real overflows. Those captions were shortened, then bounds, card-width and text-overlap checks were rerun. Early helper files and construction stubs are retained rather than deleted.

No known render-time exception remains for the documented calls. A Canvas mock cannot establish antialiasing, leader-line readability, visual pacing, browser-specific font behavior or artistic acceptance. Claude should inspect frames 0–36 and continuous operation transitions. The language-history dates are explicitly qualified and have not been independently source-checked online during this no-network task.

Storage: planned peak additional usage was bounded at 10 MiB for source, records and checks; no media, installation caches, downloads or workspace copies were made. Preflight free space exceeded the 50 GiB reserve by a wide margin. The external Workflow space helper was not accessed because this task explicitly limits work to this folder; the same free-space arithmetic was performed locally.

## Parts

All 19 pieces implement [EXPLAIN.parts](../../PARTS.md). Heap objects belong to the heap, map values to their buckets, and sorting bars keep original item IDs. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('langMemory', V, {p: 1, t: 2.4});
EXPLAIN.langMemory.draw(ctx, V, {
  p: 0, only: ['heap'],
  parts: {'heap': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-lang.js) and [nine-frame list](../../assets/lang/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.
