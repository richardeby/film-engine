# FACTS: coding practices assets

This is the claim and simplification record for `explain/pieces/code/*.js` and `scenes/_assets-code.js`. It follows `FACTS.md`: what is shown, what that implies, its basis, and what was simplified. The review index is `assets/code/showcase.json`; `assets/code/showcase-text.json` inventories the exact default strings drawn in the final offline check.

No web/network research was performed, as required by the brief. The bibliographic bases below are established sources named from existing knowledge, **not newly retrieved or page-verified quotations**. No precise page numbers, benchmark results or external empirical measurements are asserted. All examples are invented. Custom labels/data supplied by callers require their own review.

## General conventions

| On screen | Claim or meaning | Basis and limitation |
|---|---|---|
| Dark navy ground; teal/blue structures; coral failures/risks; teal-light checks; amber attention and moving sparks | A consistent visual language for structure and status | The local `FLAT.C` kit. These are color conventions, not physical properties. Coral supplies the requested red state; teal-light supplies green without adding a new palette color. Check/cross/hold symbols provide another cue. |
| Rounded boxes, nodes, connectors, decorative dots | Components, revisions, responsibilities or steps, as identified by the labels | **Simplified:** diagrammatic symbols. Box sizes, dot counts and distances are not counts, durations, LOC, importance, effort or complexity metrics unless explicitly specified. |
| Staggered build, slight overshoot, pulsing rings, line sparks | Attention, build-on or currently active flow | **Simplified:** presentation timing; no real operation executes. Rings/sparks do not measure throughput, latency, probability, cost or test duration. A host explicitly supplies states. |
| Frame pairs and states in `showcase.json` | Frozen examples for review | The scene has 24 frames at 24 fps only to index stills. It is not a one-second explanation or a simulation of actual workflow timings. |
| Titles naming version control, testing, CI/CD, code review, modules/contracts, refactoring, debugging, debt/dependencies | Topic labels | No additional quantitative claim. All subtitles, status changes and instructional notes are accounted for below. |

## Bibliographic basis

- **GIT:** Scott Chacon and Ben Straub, *Pro Git*, 2nd ed. (2014): branching/merging, commit parents, merge conflicts, and debugging with bisect. Git's command documentation also defines `git bisect` as locating the commit introducing a change by binary search; no current command flags are taught here.
- **CD:** Jez Humble and David Farley, *Continuous Delivery* (2010): build/test/deployment pipelines, feedback, deployment readiness and release gates. Continuous deployment is distinguished from continuously keeping a change releasable.
- **TEST:** Gerard Meszaros, *xUnit Test Patterns* (2007), and Kent Beck, *Test-Driven Development: By Example* (2002): automated examples, assertions, red/green feedback and test limitations.
- **PYRAMID:** Mike Cohn, *Succeeding with Agile* (2009): the test automation pyramid. Its original labels emphasize unit, service and UI levels; the integration/end-to-end terminology here is a common explanatory adaptation, not a quotation or exact reproduction.
- **DESIGN:** Steve McConnell, *Code Complete*, 2nd ed. (2004): modularity, coupling/cohesion and reviews; David Parnas, “On the Criteria To Be Used in Decomposing Systems into Modules” (1972): information hiding; Bertrand Meyer, *Object-Oriented Software Construction*, 2nd ed. (1997): contracts, preconditions, postconditions and invariants.
- **REFACTOR:** Martin Fowler, *Refactoring*, 2nd ed. (2018): restructuring without changing observable behavior; extraction and small transformations supported by tests. Michael Feathers, *Working Effectively with Legacy Code* (2004): tests supporting safe changes to existing code.
- **JS:** The ECMAScript language specification for `Number`, `Number.isFinite`, `Math.min`, `Math.max`, and throwing exceptions. Stack string formatting is host/runtime dependent; the shown stack layout is not asserted to be standardized by ECMAScript.
- **DEBUG:** Brian Kernighan and Rob Pike, *The Practice of Programming* (1999): tracing/debugging and reducing the search space; GIT for bisect. A symptom/throw location need not be the original defect's cause.
- **DEBT:** Ward Cunningham, “The WyCash Portfolio Management System” (1992), the technical-debt metaphor; REFACTOR and DESIGN for the cost of difficult future changes. The metaphor is not a financial growth law.

## 1. Git graph — frames 0 and 1

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Version control”; “Commit history; arrows point to parents”; nodes A, B, C, D, F and M | Commits link to their parent(s); histories can diverge and merge | GIT. Arrow directions in this piece are **child to parent**. A is the root, B's parent A, C's parent B, D's parent B, F's parent D. Letters stand for fictional revisions, not actual object IDs. No date or time scale is implied. |
| “main” attached to C before merge and M after; “feature” attached to F | Branch names are movable references to commits | GIT. **Simplified:** only two local branches; HEAD, remote-tracking references and worktrees are not shown. The graph does not imply that a branch is a permanent property stored inside a commit. Lane colors are drawing conventions. |
| Separate coral “Conflict” badge and dashed attempted-operation connector | A merge can pause for a conflict | GIT. A conflict is working-tree/index state during the attempted merge, **not a new commit node**. C and F remain the tips. The connector is not an ancestry edge. A conflict can arise from several kinds of incompatible edits, not only two text lines. |
| “Merge paused: resolve the conflict, then commit.”; “Simplified history; conflict is not a new commit.” | A conflicting merge must be resolved and completed before its merge commit exists | GIT. **Simplified:** staging the resolution and completing the merge are compressed into the instruction; command syntax is not taught. Aborting the merge is also possible, but not shown. |
| M with two arrows; “M has two parents: C and F.”; “Example: conflict resolved; merge commit recorded.” | A merge commit can preserve both lines of ancestry | GIT; directly true of the default supplied graph. **Simplified:** a two-parent, non-fast-forward merge. Fast-forward, squash, rebase and multi-parent merges are not represented. Resolving a conflict does not itself prove the resolution is correct. |

## 2. Pull request — frames 2 and 3

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Pull request flow”; “Branch”, “Open PR”, “Review”, “Checks”, “Merge” | A host can coordinate a proposed branch change with discussion/checks before integration | GIT's collaboration model; DESIGN's review practice; CD's automated feedback. **Simplified:** a PR is a hosting/collaboration workflow, not a core Git object or command. This is not a depiction of a particular provider's current interface. |
| “Example policy: passing checks + approval”; “Merge gated” then “Merged” | This chosen policy requires both passing checks and explicit reviewer approval | An illustrative repository policy, not a universal fact. The asset enforces these conditions in its state function; setting progress alone cannot display a passed merge. Actual policies may also require other conditions. |
| “Revise” arrow; “Review may request changes; checks may run in parallel.” | Feedback may cause another edit; review and automated feedback can overlap | DESIGN / CD. **Simplified:** the diagram is drawn in a row for readability, not as a mandated serial execution order. Rereviews and approval invalidation after updates are omitted. |
| “Simplified host workflow; policies vary by repository.” | Repositories may choose different policies | Scope limit. PR closure without merge, bypass policies and permissions are not modeled. |

## 3. Testing pyramid — frames 4 and 5

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Testing pyramid”; “A test-portfolio heuristic” | A pyramid is guidance for balancing types of automated tests | PYRAMID / TEST. **Simplified:** heuristic, not theorem or universal target. Integration is a broad category; different authors draw its boundaries differently. |
| Bottom “Unit” / “Small isolated behavior” | Unit tests focus on a small behavior or unit in controlled conditions | TEST. Isolation refers to the test's intended scope/dependencies, not a universal requirement to mock every collaborator or restrict a test to one method. |
| Middle “Integration” / “Collaborating parts” | Integration tests check interactions across components or boundaries | TEST / CD. **Simplified:** many possible boundaries (modules, databases, services); not all integration tests have the same cost or size. |
| Top “End-to-end” / “Complete user journey” | A broad test can exercise a journey across the system | TEST / CD. **Simplified:** one representative journey, not all user behavior or every system at once. It need not use a graphical browser. |
| “Often: many focused tests, fewer broad journey tests.”; “Simplified: areas are not counts; choose a mix for your risks.” | Broad tests are commonly fewer in the pyramid heuristic; the right mix is contextual | PYRAMID / TEST. There are no numeric ratios, speed promises or test counts. The decorative dots (8/5/2 in the default tiers) are **not a prescription or measured suite inventory**. |

## 4. Test run — frames 6 and 7, plus intermediate fix state

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Test run”; “Typical input”, “Empty input”, “Boundary input” | Three example test cases | TEST. Fictional cases; no specific implementation or coverage percentage is implied. The empty-input case is deliberately marked failing before the change. |
| “Red: a failing example”; “2 / 3 pass”, “1 fail”; “Inspect failure” | Of the three supplied cases, exactly one is marked failing | Counts computed from the default data. Coral crosses denote failure; a failure must be investigated and does not automatically identify whether code, test or environment is wrong. |
| “Fix in progress: earlier results retained”; “Change code” | A change can be made between runs | TEST / Beck. **Simplified:** fix is an assumed successful example code change, not a code editor or a real runner. Earlier results stay red; they are not silently reclassified during the fix. |
| “Green: rerun after the fix”; “3 / 3 pass”, “0 fail”; “Rerun complete” | The same example cases now pass | TEST. The asset's green state represents a supplied/assumed result after a fix; animation alone does not make actual failing tests pass. |
| “Same illustrated cases are run again after a code change.”; “Green means these checks passed; bugs may remain.” | Passing examples provide bounded evidence | TEST / REFACTOR. **Simplified:** no claim of exhaustive proof, coverage, flake handling or absence of bugs. Red/green presentation is not a full lesson in TDD; writing the test first and the refactor phase are not shown here. |

## 5. CI/CD pipeline — frames 8 and 9

| On screen | Claim | Basis and simplification |
|---|---|---|
| “CI / CD pipeline”; “A gated continuous-delivery example”; “Commit”, “Build”, “Test”, “Deploy” | A change can move through automated build and test stages before deployment | CD. **Simplified:** these are selected stages, not a complete CI practice or infrastructure diagram. CI also involves integrating changes frequently; drawing a pipeline alone does not establish that practice. |
| “Build gate”, “Release gate”; crosses/hold marks versus checks | This example prevents later release until earlier conditions pass | CD; explicit policy implemented in the asset. The build gate requires a passed build. The release gate requires passed build/tests and approval. A failed test leaves deploy waiting even when progress requests completion. |
| “A failed check or missing approval blocks release.”; “Checks passed + approval given: deployment allowed.” | A policy controls permitted progression | Chosen example policy, not a universal law. Permissions, artifact verification, security gates, rollback and failed deployments are omitted. The passed deploy at full progress is an assumed successful result after these prerequisites. |
| “Simplified: delivery keeps releases ready; deployment releases them.” | Continuous delivery and continuous deployment are different concepts | CD. Continuous delivery keeps changes releasable, potentially with a manual production decision. Continuous deployment automatically releases changes that pass the pipeline. This picture chooses the manual approval variant. “Deploy” by itself does not prove continuous deployment. |

## 6. Code review — frames 10 and 11

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Code review”; “Diff + discussion + a reviewer decision”; `math.js` | A reviewer inspects a proposed change and discusses it | DESIGN / GIT collaboration. File name and code are invented examples. |
| `function floorZero(x) {`, removed `return Math.min(x, 0);`, added `return Math.max(x, 0);`, closing brace | Replace an upper cap at zero with a lower floor at zero | JS. For finite numeric inputs: min(-3,0)=-3 but max(-3,0)=0; min(2,0)=0 but max(2,0)=2. The final snippet is exercised by offline semantic checks. **Simplified:** no argument-type validation; not a general numeric API design recommendation. |
| “Use max” / “Keep 0 as floor.” attached to added row | Comment explains the intended correction | JS; follows the actual example expression. The comment's option index denotes a visible diff row, not an invented source-file line number. |
| “Discuss”, “Comment open”, then “Approved”, “Thread resolved” | This example discussion is resolved and the reviewer approves | DESIGN; illustrative flow. Resolution and approval are distinct operations in real systems; this simple state's author chooses to show both together. Approval is not correctness or permission to merge under every repository policy. |
| “- removes a line; + adds a line; unmarked lines give context.” | Meaning of unified-diff body prefixes | GIT. **Simplified:** a code hunk only; file headers, hunk headers and old/new line numbers are omitted. |
| “Example: for finite numbers, max(x, 0) sets a floor of zero.” | Numerical result of the added expression | JS. Scope expressly excludes NaN/coercion behavior; no mathematical proof about arbitrary inputs is claimed. |

## 7. Modules and contracts — frames 12 and 13

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Modules and contracts”; “Define the interface; hide implementation details” | Clients should depend on an intended public contract rather than private representation | DESIGN (Parnas/Meyer). **Simplified:** a design approach, not proof that an interface alone creates a good architecture. |
| “Checkout” containing “Validate”, “Submit”; “Pricing” containing “Price”, “Discount” | Related responsibilities can be grouped within separate modules | Fictional responsibility assignment; DESIGN for modularity. Names are examples, not prescribed module boundaries for all commerce software. |
| Central “Contract”, `quote(items)` / `-> Money`; external connectors terminate there | Cross-module interaction uses an explicit interface | DESIGN. **Simplified:** pseudocode signature, not a particular programming language. A real contract also has behavior, error rules, constraints and invariants. The graph is structural dependency/interaction, not a complete request/return sequence. |
| “Coupling”; “Cohesion”; “Coupling: cross-module dependence. Cohesion: related work.” | Coupling concerns dependencies across components; cohesion concerns how related internal responsibilities are | DESIGN. Internal connectors illustrate association, not a measured cohesion score. One interface still creates coupling; information hiding does not mean zero dependencies. |
| “Simplified: signatures omit behavioral rules and error cases.” | The displayed signature is an incomplete behavioral contract | Meyer / DESIGN. Contract-first includes agreeing semantics, not merely drawing a port or choosing function names. |

## 8. Refactoring — frames 14 and 15

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Refactoring”; “Change internal structure; preserve observable behavior” | Refactoring preserves the software's externally observable behavior while improving internal structure | REFACTOR. This is the intended condition of the example, not a proven property of arbitrary extraction. |
| “Before”, `total()`, “Mixed concerns”; tangled strokes; “Extract”; “After”, “Validate”, “Price”, “Sum” | Responsibilities can be separated into named pieces | REFACTOR (extraction). **Simpler schematic:** tangled strokes are not executable code/control flow; the three names are responsibility labels. The drawing does not itself demonstrate a correct source transformation or that every long function should be split this way. |
| “3 regression checks pass” through the entire transition | Regression examples can remain green during a behavior-preserving change | REFACTOR / Feathers. Three is an invented scenario count (configurable), not an actual suite executed by this asset or a sufficiency threshold. |
| “Same inputs and expected outputs before and after.”; “Schematic extraction; passing tests cannot prove equivalence.” | Regression checks compare observed behavior for tested examples | REFACTOR / TEST. No assertion that three checks cover all branches, side effects or inputs. The caption states the example's invariant; equivalence remains a required engineering obligation. |

## 9. Git bisect — frames 16 and 17

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Git bisect”; “Linear revision order; probe and narrow the interval”; A..I in a row | A binary search can narrow known-good/known-bad revisions | GIT / DEBUG. **Simplified linear history:** arrows here show revision order left-to-right, not child-to-parent links as in the Git-graph piece. Letters are fictional revisions. Real Git also operates on merge histories. |
| Good A / bad I initially; probe E, then G, then F (timeline states) | Test results tighten bounds while retaining a known good and a known bad endpoint | Algorithm directly computes floor((lo+hi)/2). In this example A..E are good, F..I bad; endpoints initially known. E is tested good, G bad, F bad. All candidates remain inside the current interval. |
| Frame 16: “Probe: G”, “Good: E”, “Bad: I” | E's result has narrowed the search; G is the next untested probe | Derived from trace step 1. A highlighted probe is not automatically labeled good/bad before its result. Bracket encloses the known endpoints. |
| “First bad revision isolated”; “First bad: F”, “Good: E”, “Bad: F” | Adjacent endpoints identify F as the first bad revision within the example range | GIT / linear binary-search invariant. It identifies a revision for investigation, not necessarily the precise defective source line or the ultimate root cause. |
| “Example: linear history, reproducible test, one good-to-bad change.”; “Untested revisions stay blue; no fixed test count is promised.” | The illustrated search requires its stated assumptions | GIT / DEBUG. **Simplified:** no skips, build failures, flakiness, changing tests, multiple reversals or missing ancestors. Untested B/C/D/H remain unclassified even when outside the final candidate interval. No claim every history takes exactly three tests. |

## 10. Stack trace — frames 18 and 19

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Stack trace to code”; “Error: count | throw site, then callers”; `parseCount`, `checkout`, `handle` | A synchronous exception stack can show the throw frame and its calling frames | JS / DEBUG. **Simplified:** a common JavaScript presentation; stack string formatting is runtime-dependent. No asynchronous frames, native frames, columns or source maps. |
| `parse.js:8`; source lines 5..10 | parseCount throws at the numbered guard line in this example | Actual supplied snippet: line 5 function declaration, 6 `const n = Number(raw);`, 7 `if (!Number.isFinite(n))`, 8 `throw Error('count');`, 9 `return n;`, 10 closing brace. A nonnumeric string such as `'abc'` converts to NaN and triggers the throw. **Simplified:** this validates finiteness only, not nonnegative integers or nonempty strings. |
| `cart.js:21`; lines 20..22 | checkout's frame points to its call of parseCount | Line 20 function declaration, 21 `return parseCount(raw);`, 22 closing brace. File naming and line positions are fictional but internally consistent. |
| `app.js:5` (third selectable frame) | handle's frame points to its call of checkout | Line 4 function declaration, 5 `return checkout(raw);`, 6 closing brace. No unrelated source line is highlighted. |
| Connector from selected stack row to amber source row; “The selected stack frame points to its own file and line.” | The selected frame chooses both the source file and the exact numbered line | Verified against the supplied data for all three frames. The connector represents navigation, not a runtime data flow. |
| “Synchronous example; a throw site is not always the root cause.” | Trace inspection is a starting point for diagnosis | DEBUG. A caller may have supplied invalid data, for example. The picture does not assign blame or prove the source of the underlying defect. |

## 11. Technical debt interest — frames 20 and 21

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Technical debt: interest”; “Illustrative accumulated extra work over later changes” | Some design/implementation compromises impose extra work on subsequent changes | DEBT / REFACTOR. Interest is a metaphor for future friction; not every shortcut is harmful, and some debts are worthwhile or never encountered again. |
| Upward curve, shaded area beneath, “Extra effort”, “Change steps”, origin “0”, “Accumulated friction” | This invented scenario accumulates increasing extra work | **Illustrative, unitless data:** x=0,1,2,3,4,5; y=0,1,2.5,4.5,7.5,12. Straight line segments join the samples; endpoints are scaled linearly to the panel. The area fill is decoration, not an integral, money quantity or additional debt measure. No measured rate or exponential fit. |
| Progressive curve drawing and a pulsing tip | Reveals the example across change steps | Presentation animation, not elapsed project time, cost accrual or simulation. Curve reveal uses path length, so animation speed must not be read as equal time per x-step. |
| “Schematic, unitless example; the curve is not measured data.”; “Debt can add future work; its cost need not compound like a loan.” | Technical-debt costs are contextual, not a guaranteed interest formula | DEBT. No financial guidance, empirical growth claim or universal monotonic law. Repayment, mitigation, abandoned features and flat/decreasing costs are omitted. |

## 12. Dependency risk — frames 22 and 23

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Dependencies and risk”; “Arrows mean: depends on”; “App”, “UI”, “API”, “Legacy” | Components can depend directly and transitively on other components | DESIGN. Default edges: App -> UI, App -> API, UI -> Legacy, API -> Legacy. These are structural dependency arrows, not calls in time or automatic failure propagation. Names are fictional. |
| Legacy coral flag, “Unmaintained”; alternate API flag, “Review needed” | Author-assigned risk warrants attention in the example | **Scenario metadata, not a discovered fact about a real package.** Being unmaintained does not itself prove a vulnerability or incompatibility. The asset is not a security scanner. |
| Amber paths toward the risky node; shared node reached through UI/API | More than one dependent can potentially be exposed to one dependency's risk | DESIGN's coupling/transitive-dependency reasoning. Reverse traversal finds possible dependents. **Simplified:** no probability, severity, runtime usage, version constraints, mitigations or blast-radius measurement. |
| “Shared dependencies can expose several callers to the same risk.”; “Illustrative risk flag; a dependency is not proof of a failure.” | Dependence creates potential exposure, not certainty | DESIGN. Dependency paths warrant investigation; they do not establish that every caller will fail or that failure propagates instantly. |

## Acceptance boundary

The facts describe authored intent and bounded offline semantic checks. `assets/code/validation.json` records actual checks, not a visual approval. No frame was rendered, no animation was watched, no real repository or CI service was contacted, and no video or narration was created. Claude still needs to inspect the exact showcase frames and moving states. New labels, data, branch histories or layouts cannot inherit acceptance automatically.
