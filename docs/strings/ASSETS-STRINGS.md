# Strings and unification: reusable assets

Eight pieces, 15 showcase stills and nine parts stills. These are editable drawing assets, not a narrated video. All new globals begin with `strings`; shared drawing helpers are `EXPLAIN.stringsKit`. Load the normal `explain/_manifest.js`: nine scripts are appended after the existing 493 entries.

The pack uses only `FLAT`, `EXPLAIN.parts` and the normal renderer. It does not call another pack, create a canvas, fetch resources, depend on a font download, or require an installation. `physics2` and `astro2` were convention/reference examples, not runtime dependencies. Original kit and pack sources remain unchanged.

## Common call and states

```js
EXPLAIN.stringsModes.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:1.75, labels:true, kind:'closed', highlight:'mode-b'
});
```

- All eight expose `draw(ctx, V, o = {})`. Omit `V` for the identity view. Coordinates are a 1280×720 design plane; `V` maps them to the composing scene. Use scale 1 for the full-size teaching plates. Text is 36 px or larger there. Small parts-review overviews are diagnostic, not teaching layouts.
- `p:0..1` builds/fades the content; default 1. Groups stagger, lines reveal along their paths, nodes grow, labels use the kit's entrance. The displayed scientific values never count up or change with build progress.
- `t` is a deterministic animation clock in seconds, default 0. Vibrations are deliberately illustrative and are not physical frequencies or speeds. There is no saved animation state.
- `alpha:0..1`, default 1, multiplies every paint, including the notice. Nonfinite common numbers receive defaults. View scale clamps to 0.001–100. Public part-option inputs must follow `PARTS.md`.
- `labels:false` keeps particle symbols, values, tile/card names and bodies, axes and real colour keys. Titles, notes, qualifications and the entire unconfirmed/status banners disappear.
- `highlight` accepts a local semantic ID string, an ID-to-amount object, or a global number from 0 to 1. Coral is the highlight color. For exact nested addressing and inherited highlights, use `parts[fullId].highlight`. Filled tiles/cards highlight their backgrounds while retaining the contents' authored text and shape colors. Each child still resolves highlight natively through `EXPLAIN.parts.hot`.
- `parts`, `only`, `except`, `hide`, displacement, rotation, scale, pivot, alpha and independent `p` use the existing parts contract. No clip fallback is used. Containment is parenthood; edges that express relationships are not parents of the connected objects.
- A child's build is resolved in its scope and can paint when root `p` is zero. Group scopes never stop traversal of their children.

**Required context:** strings modes, dimensions, branes and landscape carry `String theory is unconfirmed by experiment.` at the bottom. The notice has `status/text` parts and remains at full build even when `p=0`, so any independently built fragment has context. `only`/`except` and explicit part overrides can still filter or move it, as required by the parts API. When isolating a theory part, keep the notice in the composition. The supplied parts scene redraws it at full size after transforms. Do not publish an extracted theory fragment without that context. `alpha:0` intentionally hides the entire asset.

```js
// Independent build and displacement of a nested particle.
EXPLAIN.stringsStandardModel.draw(ctx, V, {
  p:0, only:['leptons/electron'],
  parts:{'leptons/electron':{p:1, dx:220, dy:-40, highlight:1}}
});

// String fragment plus its experimental-status context.
EXPLAIN.stringsModes.draw(ctx, V, {
  only:['mode-b', 'status'], kind:'closed',
  parts:{'mode-b':{dx:180, scale:1.2}}
});
```

## Assets and exact scopes

All pieces also have `title/heading`, `title/subtitle` and `note` unless noted. Labels belong to the thing they explain. Full capture lists for every showcased state are retained in the check receipt, including boxes, anchors and parents.

| Piece / source | Options and useful states | Parts and what it can show |
|---|---|---|
| `stringsForces` / `forces.js` | `mode:'strengths'` (default) or `'carriers'`; highlight any interaction. `t` pulses an emphasized marker. | Roots `strong`, `electromagnetic`, `weak`, `gravity` own `name` and `value` + `marker`, or `mediator` + `role`. `axis` owns `tick-0..2`; `convention` is independent. Strengths are approximate dimensionless measures at 1 GeV on a logarithmic axis, explicitly not universal force ratios. `.data` exposes entries and conventions are in FACTS. Cannot compare arbitrary force magnitudes, produce running-coupling curves, or demonstrate unification. |
| `stringsStandardModel` / `standard-model.js` | `mode:'particles'` (default) or `'charges'`. `t` pulses emphasized accents. | `quarks/{up,charm,top,down,strange,bottom}`; `leptons/{electron,muon,tau,electron-neutrino,muon-neutrino,tau-neutrino}`; `gauge/{gluon,photon,z,w}`; root `higgs`. Each tile owns `accent`, and `symbol` + `name`, or `symbol` + `charge`. Neutrino name mode uses `name` + `species`; Higgs has `symbol`, `name`, `property`. Groups have `heading`. `spin-note` is root. `.particles` lists all 17 conventional tile groups with charges and spins. It groups quark colors, eight gluons, and W±, and does not tile antiparticles separately. No mass scale, mixing matrix, interactions simulation, or beyond-SM particle list. |
| `stringsPlanck` / `planck.js` | Common states; highlight `length`, `time`, `energy`, `relativity`, or `quantum`. `t` animates a schematic field wave. | `relativity/{heading,grid,description}`, `quantum/{heading,wave,description}`, `question/line-1..2`, `length`, `time`, `energy` (each owns `name`, `value`), `limit`. `.constants()` gives `lengthM`, `timeS`, `energyGeV`. Explains the loss of a controlled low-energy expansion and the need for quantum geometry; also labels low-energy gravity as a working effective quantum theory. No claim of experimental contradiction or a proven minimum length. |
| `stringsModes` / `modes.js` | `kind:'open'` (default) or `'closed'`; `phase` in radians overrides `2*t`. | `mode-a`, `mode-b`, `mode-c` each own `name`, `string`, `description`; roots `idea`, `status`. `.points(kind,mode,phase,cx=0,cy=0)` returns a fresh 97-point curve for mode 1–3. Shows the idea of different string states, not an assignment of a drawn wave to a known particle, mass or spin. Open free-end cosine analogy; closed periodic loops. |
| `stringsDimensions` / `dimensions.js` | `compact:0..1` (default .5): drawn circular radius 76→18 pixels. `t` gently changes the symbolic Calabi–Yau icon angle. | `cylinder/{surface,circle-direction,long-direction,label}`; each direction owns `label`. `calabi-yau/{shape,label,meaning/line-1..2}`; roots `count`, `status`. Cylinder demonstrates one large and one small direction. The Calabi–Yau icon is an explicitly labeled symbol for six compact spatial dimensions, not an embedding or an actual manifold mesh. 3+6 spatial dimensions is a common superstring construction, not a universal claim about all models. |
| `stringsBranes` / `branes.js` | `mode:'strings'` (default) or `'dimensions'`; `t` oscillates the string/curve illustration. | Strings: `brane/{surface,grid,label}`, `open-string/{curve,end-left,end-right,label/line-1..2}`, `bulk/{closed-string,label/line-1..2,meaning/line-1..2}`. Endpoints stay on the D2 sheet. Dimensions: `brane-0`, `brane-1`, `brane-2`, each with `name`, `shape`, `description`. Both include `status`. Can show a D2-brane cartoon or p-brane dimensionality, not a brane-world cosmology or evidence that our universe is a brane. |
| `stringsLandscape` / `landscape.js` | `mode:'landscape'` (default) or `'tests'`; `t` pulses selected vacuum marks. | Landscape: `possibilities/{heading,branch-a,branch-b,branch-c}`, `vacuum-a/b/c` (each owns `heading`, `description/line-1..2`, `mark`), `challenge`. Tests: `model`, `prediction`, `data` (each owns `heading/line-1..2`, `description/line-1..2`), `arrow-1`, `arrow-2`, `challenge`. Both have `status`. Shows nonunique low-energy outcomes and a model→prediction→data process. No vacuum count, probabilities, realized multiverse, or assertion that the entire framework is either proved or impossible to test. |
| `stringsAlternatives` / `alternatives.js` | `mode:'loops'` (default) or `'approaches'`; `t` pulses highlighted nodes/marks. | Loops: `network/{link-1..7,node-1..6}`, `area/label/line-1..2`, `volume/label/line-1..2`, `meaning`. Approaches: `loops`, `causal-sets`, `safety`, each owns `heading/line-*`, `description/line-1..2`, `mark`. Both have `status`. Shows an abstract spin-network icon or three research programs. Not a literal spatial lattice, a dynamical solution, a complete survey, or evidence of experimental confirmation. |

## Review handoff

- `scenes/_assets-strings.js` with `assets/strings/showcase.json`: frames 0–14; 24 fps; duration 15/24 seconds. Frame 4 is the single Planck plate; every other piece has two states. These integer frames are a still catalog, not a watchable film.
- `scenes/_parts-strings.js` with `assets/strings/parts.json`: frames 0–8; 24 fps; duration 9/24 seconds. Standard Model, string modes and D-branes each have outlined, exploded and pulled-out frames. The electron is a nested selected child, exercising group containment. Pull-outs leave a real gap via `except`, then draw the selected subtree with `only`.
- `EXPLAIN.parts.debug` uses the kit's own small diagnostic ID text. It is not part of the teaching typography requirement.
- **26 November 2026, fix round 1:** Claude rendered all 24 review frames and accepted the entire showcase as supplied. The inherited-highlight defect in pulled-out parts frames 2 and 5 is corrected in the pack helper; the corrected frames still need Claude's render check. All 15 accepted showcase command traces are unchanged. See [FIX-ROUND-1.md](FIX-ROUND-1.md) for the focused checks and preservation evidence. Node's mock text metrics are not browser font metrics.

For the exact limits and checks, see `VERIFICATION.md`; every scientific claim and simplification is mapped in `FACTS-STRINGS.md`.

## Offline rerun

Run from this folder with fresh tags; never overwrite a receipt:

```text
node scripts/strings_check.cjs strings-check-<new-tag>
node scripts/strings_highlight_check.cjs strings-highlight-<new-tag>
node --expose-internals scripts/merge_audit.cjs strings-audit-<new-tag>
node scripts/strings_regression.cjs prepare strings-legacy-<new-tag>
node scripts/merge_trace.cjs strings-legacy-<new-tag>
node scripts/strings_regression.cjs restore strings-legacy-<new-tag>
```

Always restore the manifest after the legacy trace, even if it fails. The prepare command refuses unless the reduced manifest is byte-identical to the task-start file; restore refuses concurrent unexpected manifest edits. Preparation retains only the small final manifest and hashes. The checker and old receipts themselves are never edited. Run the pack check/audit with the restored **full** manifest. `strings_regression.ps1` is an optional try/finally wrapper for environments that permit PowerShell scripts; this sandbox does not. No policy settings were changed.
