# Library merge notes — 26 November 2026

All 39 packs now load together with no observed namespace overwrites, load errors, or shared-kit mutations. All **756 showcase frames** produce identical Canvas2D command traces to their respective original labs. **Pixel equality remains pending Claude’s browser re-render.** No browser, app-control, network access, or installation was used.

## Collisions and fixes

Four shared names caused six successive overwrites in the original manifest order. Each also overwrote its `EXPLAIN.pieces` entry. Ten distinct pieces were involved; nine APIs needed new names because the first intel pack already used its pack prefix.

| Shared name | Cause and observed effect | Names in this library |
| --- | --- | --- |
| `molecule` | chem → ocean → chem2 → earth2 all published the same name through `K.publish` or `H.register`. The final earth2 API lacks chem’s `bond`, `get`, and `project`, and chem2’s `anchor` and expected library entries. Chem frame 5 throws; chem2 frames 1–4 throw. Other molecule-dependent frames draw the wrong pack’s structures or fallback behavior. | `EXPLAIN.chemMolecule`, `EXPLAIN.oceanMolecule`, `EXPLAIN.chem2Molecule`, `EXPLAIN.earth2Molecule` |
| `micronutrients` | nutrition overwrote vegan through direct assignments. Vegan frames 6–7 consequently drew nutrition’s implementation. | `EXPLAIN.veganMicronutrients`, `EXPLAIN.nutritionMicronutrients` |
| `compoundInterest` | math overwrote econ through `H.register`. Econ frames 9–10 consequently drew math’s model and layout. | `EXPLAIN.econCompoundInterest`, `EXPLAIN.mathCompoundInterest` |
| `intelTimeline` | intel2 overwrote intel through direct assignments; intel registers indirectly. Intel frames 21–22 consequently drew intel2’s timeline. | `EXPLAIN.intelTimeline` (original intel API), `EXPLAIN.intel2Timeline` |

The single-name scan in `review/name-clashes.txt` saw only the direct micronutrients assignments. Evaluating the manifest records the names passed through the publishing helpers as well.

Every affected active caller was updated, including piece-to-piece calls, showcase lookup strings and special-case dispatch, registry entries, header comments, and the nine affected pack guides. In particular:

- Chem’s bonds and reactions call `chemMolecule`; ocean acidification calls `oceanMolecule`.
- Chem2 functional groups and isomers call `chem2Molecule`; earth2 ozone calls `earth2Molecule`.
- The **option** `molecule` in chem2 remains `molecule`; molecular data keys, highlight IDs, geometry, display text, defaults, and drawing instructions are unchanged.
- No generic compatibility aliases were added: `EXPLAIN.molecule`, `EXPLAIN.micronutrients`, and `EXPLAIN.compoundInterest` are absent. External callers must use the names above. `intelTimeline` continues to mean the original intel piece.

## Audit coverage

The audit parses and executes the actual manifest: **480 scripts = 9 base + 471 pack entries**, covering every one of the **477 files under `explain/pieces/`**. It also parses all 39 showcase scenes. The final runtime exposes **438 pieces** (6 base and 432 pack pieces), **41 pack helper/data exports**, and 5 core exports.

Checked patterns include direct and bracket assignments, helper registrations, `Object.assign`, property-definition/prototype operations, top-level declarations, global additions, and nested namespace changes. Findings:

- No top-level `const`, `let`, `var`, function, or class declaration escapes the files’ IIFEs.
- No pack adds an unrelated window global. Only the core creates `FLAT` and `EXPLAIN`; showcase scenes intentionally publish `SCENE` one at a time.
- No pack patches `FLAT`, its palette/easing helpers, or EXPLAIN core. All pack helper namespaces are already distinct. No helper relocation or shared-kit edit was needed.
- `Object.assign` destinations are new object literals except the local model object `M` in `econ2/credit.js`; that is not shared namespace mutation.
- The final load records zero overwritten exports or nested properties and zero exceptions. `flat.js`, `film.js`, `_films.js`, the manifest, and the six base pieces remain byte-identical to the pre-edit hashes.

The original static receipt includes one false-positive entry for unary `-F.TAU` in physics/waves.js; this is a read, not a write. The checker was corrected, and the final receipt excludes it. The original receipt remains intact.

## Verification and evidence

| Check | Result | Evidence |
| --- | --- | --- |
| Original combined load | Six root-name overwrites; no script-load errors | [Before audit](review/merge-audit-before.json) |
| Original showcase command comparison | 737/756 identical; 19 mismatches including 5 exceptions | [Before traces](review/merge-trace-before.json) |
| Repaired load and static audit | 480 scripts and 39 scenes parse; zero overwrites, leaked declarations, or load errors | [After audit](review/merge-audit-after.json) |
| Repaired showcase comparison | **756/756 identical**, zero exceptions | [After traces](review/merge-trace-after.json) |
| Reversed pack order and rotated pack order | **756/756 identical in each order**, also visiting frames in reverse order | Same after-trace receipt |
| Runtime mutation protection | All three repaired comparison passes run with `FLAT` and the entire loaded `EXPLAIN` graph deeply frozen | [Trace checker](scripts/merge_trace.cjs) |
| Original PNG evidence | All **756 full-size original PNGs decoded and hashed**, read-only across all 39 labs | [Original-frame inventory](review/merge-original-frames.json) |
| Index coverage | 438 pieces + 41 helper/data rows; all 477 piece/helper/data files indexed | [LIBRARY.md](LIBRARY.md), [machine-readable index](review/library-index.json) |
| Edits and recovery | 32 edited files; exact before/after hashes; 223,570 bytes of pre-edit sources reopened and verified | [Rename receipt](review/merge-renames.json), [retained sources](review/merge-before-sources/) |

The command recorder runs each original lab’s own manifest, scene, and renderer against the same mock Canvas2D interface as the merged library. It compares every drawing command, argument, style assignment, gradient stop, and text call. The mock uses deterministic approximate text metrics; **it does not rasterize, measure the real font, prove visual readability, or replace pixel comparison**. Each frame is attempted independently, so the before trace can examine later frames after an earlier exception; this explains why its missing/error counts differ from the browser’s stop-on-crash merge report.

Original reference previews inspected: chem frame 5 (hydrogen bonds), chem2 frame 1 (functional groups), intel frame 21 (Bletchley timeline), econ frame 9 (interest), vegan frame 6 (calcium/D), and ocean frame 9 (acidification). Their appearance is not evidence of newly rendered merged output.

No remaining collision is known from the audit and exercised showcases. Unexercised caller inputs and actual browser pixel equality remain unverified. Claude should re-render **all 39 unchanged showcase frame lists** and compare them with the original PNGs, including the 33 packs previously identical. No render duration or frame list was shortened.

## Files changed

32 existing files were edited: 15 piece files, 8 showcase scenes, and 9 pack guides. Their exact paths and hashes are in the rename receipt.

| Pack | Piece files under `explain/pieces/<pack>/` | Showcase scene | Guide under `docs/<pack>/` |
| --- | --- | --- | --- |
| chem | `bonds.js`, `molecule.js`, `reaction.js` | `_assets-chem.js` | `ASSETS-CHEM.md` |
| ocean | `acidification.js`, `molecule.js` | `_assets-ocean.js` | `ASSETS-OCEAN.md` |
| chem2 | `functionalGroups.js`, `isomers.js`, `molecule.js` | `_assets-chem2.js` | `ASSETS-CHEM2.md` |
| earth2 | `molecule.js`, `ozone.js` | No direct molecule dispatch to update | `ASSETS-EARTH2.md` |
| vegan | `micronutrients.js` | `_assets-vegan.js` | `ASSETS-VEGAN.md` |
| nutrition | `micronutrients.js` | `_assets-nutrition.js` | `ASSETS-NUTRITION.md` |
| econ | `compound-interest.js` | `_assets-econ.js` | `ASSETS-ECON.md` |
| math | `compound-interest.js` | `_assets-math.js` | `ASSETS-MATH.md` |
| intel2 | `timeline.js` | `_assets-intel2.js` | `ASSETS-INTEL2.md` |

Added deliverables: `LIBRARY.md`, this file, `scripts/merge_audit.cjs`, `scripts/merge_trace.cjs`, `scripts/merge_namespace.py`, `scripts/build_library.cjs`, `scripts/merge_frame_inventory.py`, and the small review receipts/backups linked above. `LIBRARY.md` has one table per pack plus the base pieces, giving names, source links, calls, main options, and states from the header comments. Runtime signatures supplement those comments. It flags an existing header discrepancy: `zoom.levelChip` is mentioned in the original comment but is not exported; `zoom.portal` is the supported API. This unrelated source behavior was preserved.

All writes stayed inside `library-lab`. Other labs were read only. No files, original ZIPs, images, or earlier failure receipts were deleted or overwritten. Historical snapshots under `assets/` retain their original API names and are not active callers.

## Reproduction and storage

```text
node --expose-internals scripts/merge_audit.cjs fresh-tag
node scripts/merge_trace.cjs fresh-tag
node --expose-internals scripts/build_library.cjs
```

The audit and trace tools refuse to overwrite existing receipts; choose a new tag for each run. The index generator updates the derived index. `merge_namespace.py` is the one-time, receipt-guarded rename operation, not a step to repeat.

The planned peak additional C: use was bounded at **20 MiB**, including sources, the index, receipts, selected-file preservation, and temporary write overhead. Workflow’s `space_guard.py` passed before writes: free **323,005,263,872 bytes**, projected **322,984,292,352 bytes**, above the **53,687,091,200-byte** reserve. The rename receipt records its own before/after free space. No full-workspace copy was made; only the 32 exact edited files were preserved, with reopen/hash checks. The total copied was 223,570 bytes, well below 1 GB.
