# Algorithms: labels, claims and simplifications

This ledger covers every family of teaching labels, numeric values and visual relationships in the ten pieces and their showcase captions. Review/debug IDs are editor metadata, not algorithm claims. There is no narration. All examples are symbolic and invented for instruction.

The standard algorithm basis is Cormen, Leiserson, Rivest and Stein, *Introduction to Algorithms*, third edition (2009): divide and conquer/merge sort §2.3, heaps/priority queues chapter 6, binary search trees chapter 12, dynamic programming chapter 15, greedy methods chapter 16, breadth-first search §22.2, depth-first search §22.3, topological sort §22.4, Dijkstra §24.3. These are bibliographic attributions to stable textbook definitions, not quotations or claims of online verification. The brief prohibits network access; no external references were fetched. Each displayed example is additionally grounded in its local `make()` computation and the independent checks in [algo_check.cjs](../../scripts/algo_check.cjs).

## Conventions shared by every piece

| Labels / visual | Claim and basis | Simplification / limit |
| --- | --- | --- |
| Titles naming algorithms or data structures | Names identify the method implemented in the matching source file. | Bounded teaching instances, not arbitrary-size visual solvers. |
| Teal/blue structures, coral current/highlighted parts, amber path/status | Presentation conventions inherited from FLAT. Specific legends identify state where it matters. | Colour is not input data or a performance quantity. Explicit highlight overrides can change emphasis. |
| Circle/card sizes, graph spacing, line lengths | Nodes, values, calls, ranges or dependencies, as labelled. | Sizes are symbolic. Graph edge length is not cost; coin size is not denomination. |
| `p` build, one event per second, heap travel | Reveals structure or advances a deterministic event trace. | Timing is not CPU runtime. Moving between heap slots is a diagram transition, not a claim about physical memory movement. |
| `?`, `·`, `…`, `∞`, `—` | Respectively unknown cache value, uncomputed table cell, unresolved call, no finite tentative distance, no predecessor. | These are distinct from zero. Infinity is a numeric sentinel in the Dijkstra model, rendered as `∞`. |
| Error notices | The stated bound or condition was violated. | No fabricated example replaces invalid semantic input. |

## Breadth-first versus depth-first search

Basis: CLRS §22.2–22.3, plus direct traversal of the following fixed undirected graph:
`AB, AC, BD, BE, CE, DF, EF`. Vertices A–F are identifiers, not quantities.

| On screen / claim | Basis |
| --- | --- |
| “Same undirected graph; neighbours visited alphabetically.” | Both panels use the same `nodes`/`edges` arrays. Adjacency is sorted A–F. No arrowheads are drawn. |
| “Breadth-first”, “Queue (front at left)”, “Expand X” | Remove from the front, mark newly discovered neighbours when enqueuing, append at the rear. A snapshot follows a complete expansion. |
| “Depth-first”, “Stack (top at right)”, “Enter X” / “Return X” | Recursive visit enters an unseen neighbour; the actual active call stack is copied on entry and return. A returning vertex may be coral after it has left the stack. |
| “Order”, queue/stack letters, “empty”, “Start”, “Done” | Exact trace arrays. From A, BFS visits A B C D E F; DFS enters A B D F E C. Finished frontiers are empty. |
| Bright tree edges | Edges used when discovering a new vertex; checked against the graph. |
| “Coral: current node. Steps are events, not runtime.” | Current expansion/entry/return is highlighted. BFS expansion and DFS entry/return are different-sized events. |

**Simplified:** only one connected six-node example is drawn, with a configurable source. This asset makes no general comparison of the algorithms' measured speed, and does not depict shortest weighted paths.

## Dijkstra's shortest path

Basis: CLRS §24.3; positive-weight undirected example:

| Edge | Weight | Edge | Weight |
| --- | ---: | --- | ---: |
| A–B | 4 | A–C | 1 |
| B–C | 2 | B–D | 1 |
| C–D | 5 | C–E | 8 |
| D–F | 3 | E–F | 1 |

Every on-edge number is that edge's integer cost. Default final distances from A are A=0, B=3, C=1, D=4, E=8, F=7. Settle order is A, C, B, D, F, E. The route to F is A→C→B→D→F, cost 1+2+1+3=7. Through C, B improves from 4 to 3; this is the first review moment. Independent Floyd–Warshall checks all 36 source/goal combinations, including source=goal with cost zero.

“Distance / via”, each row's estimate and predecessor, “Settle X at distance d”, “Relax X → Y”, and every displayed addition/comparison come directly from the snapshot. A relaxation tests `d[X]+w(X,Y)` against the old estimate of Y. Only an improvement changes estimate/predecessor. A settled distance is final under nonnegative weights. The selected goal's final path is shown only after settlement; the run continues to settle all vertices. “Teal nodes: settled” and “Amber edges: final route” describe the paint rules. Unsettled estimates are tentative, even when they already equal the eventual answer.

**Simplified:** scan/sort chooses the next node; a priority queue implementation is not pictured here. Graph geometry has no metric meaning. Negative weights, disconnected graphs and arbitrary graph inputs are outside this piece's interface.

## Memoised Fibonacci

Basis: recurrence `F(0)=0`, `F(1)=1`, `F(n)=F(n−1)+F(n−2)` for integer n≥2; memoisation reuses completed subproblems (CLRS chapter 15).

The cache can show F(0)..F(6) = 0, 1, 1, 2, 3, 5, 8. Base entries are seeded before the first call. “Call F(k)”, “Cache hit: F(k)=v”, “Store F(k): a+b=v” and “Return v from F(k)” are exact events. “Call stack ↓ top” puts the innermost active call at the bottom. Every displayed stack argument is copied from the active recursion stack. Question marks have not yet been computed.

“Calls”, “Cache hits”, “Stores” count function entries, successful cache lookups and writes of newly computed non-base values. For n=6: 11, 6 and 5. Prefilled bases are not stores. F(3)=2 is reused at the selected review moment. The completed result is F(6)=8. Each non-base value needed for this recurrence is stored once; bounded checks cover n=0..6.

**Simplified:** a cache table and call stack are shown instead of the much larger invocation tree. This is top-down recursion, not bottom-up tabulation, and not a runtime/memory benchmark. Cache entries for both bases remain visible even for n=0.

## 0/1 knapsack

Basis: dynamic programming over prefixes of items and capacity (CLRS chapter 15 methodology). This piece computes the exact recurrence:

`D[i,c] = D[i−1,c]` if the new item is too heavy; otherwise
`D[i,c] = max(D[i−1,c], value[i] + D[i−1,c−weight[i]])`.

Both base cases are zero: no items, or zero capacity with strictly positive item weights. Reading the previous row prevents reusing the current item. Ties skip it. Every table integer is the best value achievable with weight **at most** its column capacity using the first i items. Each “+ A/B/C” row adds that item to the allowed prefix; it does not claim the optimal solution necessarily contains that item.

Default items and complete table:

| Items allowed | c=0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| none | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| A (weight 2, value 3) | 0 | 0 | 3 | 3 | 3 | 3 | 3 |
| A, B (B: weight 3, value 4) | 0 | 0 | 3 | 4 | 4 | 7 | 7 |
| A, B, C (C: weight 4, value 5) | 0 | 0 | 3 | 4 | 5 | 7 | 8 |

“Capacity →”, “Items: weight / value”, cell numbers, “Skip”, “Take”, “too heavy”, and “choose the larger” correspond exactly to this recurrence. At i=3,c=6, skip=7 and take=5+D[2,2]=8. The final witness A+C weighs 6 and has value 8. Blue marks input cells; coral marks the cell being computed. `·` denotes future work, not zero. Exhaustive subsets check 42 bounded configurations, including capacity zero and zero-value items.

**Simplified:** at most three items and capacity six for readable cells. No fractional items, negative values, multiple copies or cost/profit units are implied.

## Greedy coin change

Basis: greedy choice is “largest denomination ≤ remainder”; minimum count is computed independently by a finite exact dynamic program. CLRS chapter 16 supplies the distinction between a local greedy choice and a globally optimal solution; the counterexample is verified arithmetically here.

“Coins”, “Target”, “Greedy choices”, every coin value, “Remaining” and “Coins used” are exact denomination/selection/sum/count data. “Minimum-count solution” displays an exact witness only on the comparison event; before then it is explicitly waiting. For target 6:

- Coins {1,2,5}: greedy 5+1 uses two coins. No single denomination is 6, so two is minimal.
- Coins {1,3,4}: greedy 4+1+1 uses three. 3+3 uses two; again no single coin is 6, so two is minimal.
- Supported edge case {3,4}: greedy chooses 4 and gets stuck at remainder 2, while 3+3 works.
- Supported unreachable case {2,4}, target 7: only even sums are possible.
- Target 0: empty sequence, minimum zero coins.

The verdicts distinguish equal minimum here, greedy using more coins, greedy stuck with a solution, and no exact solution. “Unlimited supply” is an input assumption. “Exact solver” refers to the recurrence for minimum coin count, checked against an independent shortest-count search for 91 bounded cases. It is not a claim of universal greedy optimality.

**Simplified:** positive integer denominations only; no currency claim, inventory limits or monetary guidance. Coin shapes have equal symbolic size. The optimal solver's internal steps are not visualised in this piece.

## Recursion call tree

Basis: the same Fibonacci recurrence, evaluated without memoisation. Every node is one invocation, not a distinct argument. Left child computes n−1, right child computes n−2. The nine nodes for n=4 are F(4), F(3), F(2), F(1), F(0), F(1), F(2), F(1), F(0) in entry order. F(4)=3.

“F(k)”, “= v”, “Call”, “Return” and unresolved `…` come from invocation/return snapshots. A parent returns only after both child values are ready, except the base calls. Coral marks the active top-of-stack invocation; completed calls are blue. Arrowheads indicate calling from parent to child; their direction is not a numerical return path. The statement “repeated arguments create repeated work” is visible in the separate F(2), F(1) and F(0) invocations.

**Simplified:** n=2..4 only, no stack memory diagram, exception unwinding or asynchronous recursion. Coordinates are assigned by tree layout, not time.

## Merge sort split/merge tree

Basis: CLRS §2.3. Split the range in two until singletons, sort both sides, merge ordered heads. Left wins on equal keys, preserving input order of duplicates.

Default input [7,2,5,1] splits into [7,2] and [5,1], then [7], [2], [5], [1]. The halves return [2,7] and [1,5]. Root copies 1,2,5,7. “Split range”, “One item: already sorted”, “Heads a and b; take left/right”, “One run is empty; take the remainder”, “Merged range is sorted” and “Sorted result” describe computed events. Every visible number is an unchanged input value. IDs preserve original identity even with duplicate keys. All 24 permutations of four distinct keys and duplicate/shorter examples are checked against independently sorted `{value,id}` data.

**Simplified:** completed buffers replace the input display in the corresponding range. Partial outputs contain only copied values; this is not an in-place memory animation. Downward arrows show decomposition; upward active arrows show combination. Retained child results provide context and do not mean values were duplicated in the sorted output.

## Heaps and priority queues

Basis: CLRS chapter 6. A min-heap has a complete binary-tree shape and each parent priority ≤ each child priority. This is not the BST left/right key ordering rule. A minimum is at the root; siblings need not be sorted.

Lower integer priority wins by this example's convention. Tree and array are two views of the same items; array indexing is implicit, zero-based with parent floor((i−1)/2). For the default:

- Start [2,5,4,9,7]. Append 1: [2,5,4,9,7,1].
- Sift up through 4, then 2: [1,5,2,9,7,4].
- Extract 1; move last (4) to root: [4,5,2,9,7].
- Sift down with smaller child 2: [2,5,4,9,7].

“Append”, “Compare with parent”, displayed `<` questions, “Sift up: swap”, “Extract minimum”, “Compare with smaller child”, displayed `>` questions, “Sift down: swap”, “Removed”, “Array order” and “Queue ready again” are those exact events for the selected input. Repair snapshots may violate heap order; the status explains the repair. IDs move with items during swaps. Default priority 1 is inserted item 5 and is the removed item. Output is checked against the true minimum and multiset preservation on varied heaps including duplicates.

**Simplified:** insert and extract are discrete jumps, swaps interpolate visually. At most six visible items; no stable tie-order guarantee for equal priorities, capacity growth, arbitrary heap construction, decrease-key, memory addresses or complexity chart.

## Binary search trees

Basis: CLRS chapter 12. With distinct keys, all keys in a node's left subtree are smaller and all in its right subtree are larger. Inserting follows comparisons to a missing child and attaches a new leaf.

Both panels start with {1,2,3,4,5}. Median construction gives root 3, left child 2 with left child 1, right child 5 with left child 4. Sorted insertion gives the right chain 1→2→3→4→5. Insert 6 compares with 3,5 in the first panel (two comparisons), and 1,2,3,4,5 in the chain (five). “Comparisons”, `<`/`>`, “go left/right” and “Attach 6 as a leaf” come from those paths. Counts include the currently displayed comparison; zero comparisons is not a separate scene state. The shorter panel holds after insertion while the chain continues. Every final subtree ordering is verified across several key sets and both extreme/interior insertions.

**Simplified:** “Balanced starting tree” describes its initial median-built shape; there is no balancing algorithm or guarantee after insertion. The final note states no rebalancing. The panels compare one concrete input and do not claim a timing ratio or universal cost for all BSTs. Edges indicate child relationships without arrowheads.

## Topological task order

Basis: CLRS §22.4 and the zero-indegree removal formulation (Kahn's algorithm). Edges are A→B, A→C, B→D, C→D, D→E. An edge requires its source before its destination. A/B/C/D/E label illustrative Plan/Art/Code/Test/Ship tasks; these are not claims about real production dependencies.

Initial prerequisite counts: A=0, B=1, C=1, D=2, E=1. A is ready first. After removing A and releasing its two outgoing edges, B and C become ready; the alphabetical tie rule selects B. Releasing each outgoing edge decrements the destination count once. A node becomes ready when that count reaches zero. “Prereqs left”, each `X: number`, “Ready”, “Order”, “Output X” and “Release X → Y; remaining for Y: n” reflect those exact snapshots. Released arrows dim. Output tasks turn blue; coral marks the current removal.

One valid order is A B C D E; A C B D E also satisfies the dependencies. The asset claims “A valid topological order”, not uniqueness. `cycle:true` adds E→A, making all initial indegrees positive. Ready stays empty and the piece reports “Cycle: no full ordering exists.” It does not output a false full order. Checks confirm every ordinary edge precedes its destination and no cycle case is labelled sorted.

**Simplified:** one fixed five-task graph, no task durations, resource constraints or parallel execution schedule. Cycle detection reports failure; it does not extract/highlight a minimal cycle.

## Verification boundary

The numerical and command checks are recorded separately from visual review. They establish bounded computed examples and parts behavior under a Canvas2D mock. Text metrics are estimated. They do not establish browser raster appearance, font fallback, watched motion or artistic acceptance. See [ASSETS-ALGO.md](ASSETS-ALGO.md) and [REPORT.md](REPORT.md).
