# Algorithms: reusable assets

Ten pieces cover the nine requested topics. Dynamic programming has two pieces. These are editable Canvas2D drawings in the existing FLAT style, with native movable parts, computed algorithm states and no narration. Browser rendering and visual acceptance are pending.

Load the normal `explain/_manifest.js`. The eleven algo entries (one helper, ten pieces) are appended after the existing entries. Dependencies are `FLAT`, `EXPLAIN` from `film.js`, and `EXPLAIN.parts`. No other pack is called. No kit change is needed.

```js
const V = {ox:0, oy:0, s:1};
EXPLAIN.algoDijkstra.draw(ctx, V, {p:1, step:4, labels:true});
// Query the exact state you intend to move.
const parts = EXPLAIN.parts.list('algoDijkstra', V, {p:1, step:4});
EXPLAIN.algoDijkstra.draw(ctx, V, {
  p:0, step:4, only:['graph/node-C'],
  parts:{'graph/node-C':{p:1, dx:120, dy:-30, highlight:1}}
});
```

## Shared contract

All pieces expose `draw(ctx,V,options={})` and `make(options={})`. Drawing recomputes from input, without advancing retained state. `make` returns fresh, caller-owned data and snapshots; callers should treat them as read-only. All names are also in `EXPLAIN.pieces`. `EXPLAIN.algoKit` contains pack helpers, not another drawable piece.

| Option | Meaning |
| --- | --- |
| `V` | `{ox:0,oy:0,s:1}` maps local 1280×720 design coordinates to the canvas. Omit for identity. Finite offsets; scale is bounded to .001–100. |
| `p=1` | Build from 0 to 1: fades shapes/text and draws edges. Does not change a numerical answer. |
| `t=0` | Animation time in seconds. One event per second, clamped at both ends. |
| `step` | Finite fractional event index, overriding `t`. Floors to the current event, except heap swaps interpolate between adjacent states. Use a large finite index such as `999` to hold the last state. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `alpha=1` | Whole-piece opacity, clamped to [0,1]. |
| `highlight` | Local primitive ID, e.g. `node-C`, `item-5`, `cap-6`. Matching primitives use coral; repeated local IDs can highlight in both comparison panels. |
| `parts`, `only`, `except` | Standard [parts contract](../../PARTS.md). Use full captured IDs for precise selection and for group highlights. Child transforms follow containment; edge relationships are separate parts. |

Default labels are 36 design px, titles 44 px. Custom views and part scaling deliberately scale text. Values switch at exact events; they are never numerically tweened. Event duration is a teaching choice, not execution time. No loops, sound, network, installation, timers or DOM calls are used.

Semantic inputs outside the documented bounds return `{error}` from `make` and draw an owned error notice. Invalid data is not silently replaced with a successful example. Common numeric presentation controls use finite defaults. Options should be ordinary objects. The fixed graphs deliberately do not accept arbitrary graph input.

## Assets, states and parts

| Asset / file | Options and returned model | States and scope | Representative parts |
| --- | --- | --- | --- |
| `algoGraphSearch` / [graph-search.js](../../explain/pieces/algo/graph-search.js) | `start:'A'`, any A–F. `make` returns `nodes`, `edges`, `bfs`, `dfs`. | Same fixed connected undirected graph in both panels. Alphabetical neighbours. BFS marks on enqueue and records after an expansion. DFS records each recursive entry and return; its frontier is the actual call stack. Default orders: A B C D E F and A B D F E C. Two event indices need not represent equal work. | `bfs`, `dfs`; each owns `node-A/label`, `edge-A-B`, `frontier/slot-0/line-0`, `heading`, `action`, `order`. Slot IDs denote queue/stack positions, not vertex identity. |
| `algoDijkstra` / [dijkstra.js](../../explain/pieces/algo/dijkstra.js) | `start:'A',goal:'F'`, any A–F. Returns graph, `trace`, `path`, `dist`, `prev`. | Initial estimates, settle smallest unsettled vertex, each relaxation, final route. Fixed positive weighted undirected graph; no negative edges. Ties alphabetical. All-source computation continues after settling the goal; route is shown only once the goal has been settled. Default route A–C–B–D–F costs 7. | `graph/node-C/label`, `graph/edge-B-C/weight`; `distances/row-A/line-0`; `status`, `detail`, `note`. |
| `algoMemoFib` / [memo-fibonacci.js](../../explain/pieces/algo/memo-fibonacci.js) | Integer `n:6`, range 0–6. Returns `n`, `trace`, `result`. | Top-down recursion; bases 0 and 1 prefilled. Call, hit, store and return events. Unknown cache values are `?`. Default F(6)=8; 11 calls, 6 cache hits, 5 stores excluding bases. | `stack/call-0/line-0` (stack depth); `cache/fib-3/line-0` and `line-1`; `formula/recurrence`, `formula/bases`, `formula/scope`, `status`, `counters`. |
| `algoKnapsack` / [knapsack.js](../../explain/pieces/algo/knapsack.js) | `capacity:6` integer 0–6; `items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5}]`. 1–3 items, weights 1–6, values 0–9, all integers. Returns copied items A–C, full table, `trace`, `selected`, `result`. | 0/1, at-most capacity. Base row/column, row-major computed cells, final selection. Blue dependency cells, coral current cell. Uncomputed cells are `·`. Ties skip the new item. Default takes A+C: weight 6, value 8. | `items/item-A/line-0`; `table/row-2/cap-6/line-0`, row `label`; column `capacity-6`; `status`, `decision`, `note`. A row contains its cells. |
| `algoCoinChange` / [coin-change.js](../../explain/pieces/algo/coin-change.js) | `coins:[1,3,4]`: 1–4 distinct integer denominations 1–9. `amount:6`, integer 0–12. Returns sorted denomination copy, `trace`, `greedy`, `optimal`, `reachable`, `success`, `count`. | Each greedy pick, then compare with an exact minimum-count witness. Default greedy 4+1+1 loses to 3+3. `[1,2,5]`, target 6, succeeds. Also handles zero, unreachable targets and greedy getting stuck despite an existing solution. Exact solver internals are not animated. | `greedy/coin-0/label`, `optimal/coin-0/label`; each row owns heading/count. `denominations`, `remainder`, `verdict`. Coin IDs mean choice order. |
| `algoRecursion` / [recursion-tree.js](../../explain/pieces/algo/recursion-tree.js) | Integer `n:4`, range 2–4. Returns `nodes`, `trace`, `result`. | Naive Fibonacci call tree, separate invocation per occurrence, no cache. Nodes appear on entry; `…` while unresolved; result on return. F(4)=3 needs 9 calls. Arrow direction denotes parent-to-child call; values report returns. | `calls/call-root/line-0`, `calls/call-L/line-1`, etc. L means n−1 child, R means n−2 child. `edges/edge-L` etc are separate relationships. |
| `algoMergeSort` / [merge-tree.js](../../explain/pieces/algo/merge-tree.js) | `values:[7,2,5,1]`, 2–4 integers 0–99, duplicates allowed. Returns `nodes`, `trace`, `result` as `{id,value}` items. | Recursive split, singleton base, each merge copy, completed range, final result. Smaller head first; left first on ties. Active merge arrows reverse upward. Buffers replace inputs in their range; partial buffers are deliberately incomplete. Whole sorted child ranges remain available for context. | `ranges/range-root/item-3/line-0`, `ranges/range-L/item-1`; `edges/edge-L`; `status`, `detail`. Original index names item identity, range path names its displayed occurrence. |
| `algoHeap` / [heap-queue.js](../../explain/pieces/algo/heap-queue.js) | `values:[2,5,4,9,7]`, an existing min-heap with 1–5 priorities 0–99. `insert:1`, integer 0–99. Returns `trace`, `removed`. Duplicates allowed. | Append to next complete-tree slot, compare, sift up, hold, extract minimum, replace root by last, compare/sift down, hold. Swap motion preserves item identity; append/extraction are discrete events. Repair states can temporarily violate heap order. Default removes 1 and restores `[2,5,4,9,7]`. | `heap/item-5/label`, `heap/edge-slot-1`; mirrored `array/item-5/line-0`; `output/removed/label`. Items use original identity; edges use slot relationship. |
| `algoBST` / [binary-search-tree.js](../../explain/pieces/algo/binary-search-tree.js) | `values:[1,2,3,4,5]`, 3–5 distinct keys 0–99; `insert:6`, a different key 0–99. Returns sorted keys, `balanced`, `chain`, `trace`. | Median-built balanced starting tree versus sorted-insertion chain, same keys. Each panel follows the new key's comparison path and then attaches a leaf; default 2 comparisons versus 5. Final node links include the new leaf. No rotations/rebalancing, deletion or general search UI. | `balanced/node-3/label`, `chain/node-3/label`; each owns independent `edge-3-5`, heading, count and decision. Node identity is the key, not its rank. |
| `algoTopological` / [topological-sort.js](../../explain/pieces/algo/topological-sort.js) | `cycle:false`; boolean. Returns fixed task graph, `trace`, `order`, `status`. | Kahn: start ready set; remove an alphabetically chosen ready task; release each outgoing edge and decrement indegree; add newly ready tasks; finish or report cycle. `cycle:true` adds E→A. Task labels are illustrative; no duration, parallel schedule or real project claim. | `graph/task-A/line-0`, `line-1`, `graph/edge-A-B`; `indegrees/degree-A`; `ready/slot-0/line-0`; `output/task-A/line-0`; `status`. |

Optional nodes, frontier slots, call frames and partial-buffer items exist only when that algorithm state declares them. Capture the same state used for drawing. Shared `title`, `subtitle` and explanatory labels are owned parts. There is no `parts.clip` fallback. Moving a node does not automatically reroute a separate graph edge; move both explicitly when needed.

Native motion adapters can use these pieces directly, e.g. a descriptor with `id:'graph/node-C'`, base options `{step:999,p:1,labels:true}`, and `draw:(ctx,o)=>EXPLAIN.algoDijkstra.draw(ctx,V,o)`. The parts scene demonstrates `only`/`except` and displacement without requiring offscreen motion layers.

## Review frames

- [Showcase scene](../../scenes/_assets-algo.js), [20 frame labels](../../assets/algo/showcase.json): two per piece, numbered 0–19. `explain:true`, 24 fps, duration 20/24 seconds. This is a frame atlas, not a timed teaching film.
- [Parts scene](../../scenes/_parts-algo.js), [nine frame labels](../../assets/algo/parts.json): Dijkstra node C, knapsack row 2, heap inserted item 5; outlined, exploded, pulled out in that order. Duration 9/24 seconds. Debug IDs and thumbnail scale are inspection aids, not teaching typography.
- The guides and [facts ledger](FACTS-ALGO.md) describe scope and simplified representations. No narrated or silent video was produced.

## Verification and limits

`node scripts/algo_check.cjs final` passed 22/22 check groups, including independent result oracles, all default event states and half steps, ownership, finite closed part geometry, nested transforms, child-only builds at p=0, highlighting, alpha, only/except, hidden parts, label suppression, all 29 review frames, reverse seeking and estimated text layout. [Final receipt](../../review/algo-check-final.json). The original [round-one failure](../../review/algo-check-round1.json) and [affected source versions](../../review/algo-round1-source/receipt.json) are retained separately. The subsequent [round-two receipt](../../review/algo-check-round2.json) also passed; the final run additionally includes clearer unknown coin-count labels and call-tree arrow clearance.

No browser was started. Mock text metrics cannot establish actual Bahnschrift/Segoe UI widths, raster clipping, edge placement, perceived readability or motion quality. Claude should review the 29 stills and inspect heap swaps when animating a future timeline. No known render-time exception occurred under the supported Canvas2D mock.

The existing trace checker needed a narrow extension because its old implementation threw on every new pack with no retained baseline. It now reports new packs as `addedFrames`, still fails for any missing frame within an existing pack, still checks all new frames for runtime errors and reorder determinism, and preserves all old comparisons. New frames are never reported as baseline-equal. See [delivery report](REPORT.md) for final audit and preservation receipts.
