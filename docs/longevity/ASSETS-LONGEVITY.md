# Longevity research assets

Ten reusable native Canvas2D pieces, 16 showcase stills and nine parts stills. Assets only: no narrated film, audio, browser rendering or network access. Authored 26 November 2026. **Visual review is pending Claude's renders.** The separate facts record describes the dated scientific scope; this is not a live research-status dashboard.

Load `explain/_manifest.js`, which appends the helper and ten pieces after every existing entry. Each API is available as both `EXPLAIN.longevityName` and `EXPLAIN.pieces.longevityName`. No kit or other pack source changes are required. The existing library index is preserved; this document is the new pack's supplement.

## Shared call and states

```js
EXPLAIN.longevityHealthspan.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2.4, alpha:1, labels:true,
  highlight:'healthspan',
  parts:{'healthspan/healthy':{dx:0, dy:40}},
  only:undefined, except:undefined
});
```

Design space is 1280×720. Omitted/invalid numeric view values use `{ox:0,oy:0,s:1}`; scale is at least .001. Labels are 36 px, headings 40–44 px at identity view. Scaling a whole piece down also scales its text; compose at a readable size. `labels:false` keeps depicted content, values, names, card bodies, axes and real colour keys; titles, evidence qualifications, detached commentary and footnotes hide. When reusing an unlabelled asset, its evidence caveats must be supplied by the surrounding scene.

- `p` defaults to 1 and clamps to 0–1. Each paint and caption resolves its own progress inside its own part, so any child can build at whole-piece `p:0`. Build is a fade, not a simulation of developing disease, accumulating participants or changing measured values.
- `t` is finite seconds, default 0. Selected marks breathe gently in opacity; numeric positions and values remain fixed. It has no biological time calibration. Inherited research-pyramid secondary motion follows that pack's documented behavior.
- `alpha` defaults to 1, clamps to 0–1 and multiplies caller alpha.
- `highlight` accepts a semantic ID, an array of IDs, or `{id:amount}`. Feature IDs used in the showcase drive ordinary emphasis (cards, hallmarks, comparison, association, methylation, year points). Axes and arbitrary subtrees can be highlighted with exact captured paths in `parts`, which also accepts boolean highlights. Highlighting changes coral emphasis, never evidence strength.
- `parts`, `only` and `except` follow [PARTS.md](../../PARTS.md). IDs are local to a piece call. Card containers own their surfaces, labels and evidence; title owns heading/evidence. `limits` is a separate root caption. Geometry is inferred from actual drawing; no `parts.clip` fallback is used.
- Invalid modes fall back to their documented first mode. The hallmark page rounds a clamped 0–1 value. Null options and omitted views are accepted. Untrusted callbacks/custom data are not part of this API.

Call `EXPLAIN.parts.capture(c => piece.draw(c,V,options))` for the exact state. Capture geometry includes hidden/unbuilt declared scopes; it is not visible-pixel segmentation. Labels are optional parts and the selected mode/page can change the part set.

## Pieces

| Call and source | Options beyond shared state | Parts and supported teaching use | Limits |
|---|---|---|---|
| `EXPLAIN.longevityHealthspan.draw(ctx,V,o)` — `lifespan-healthspan.js` | `mode:'definition'` or `'compare'`; `healthy:.72`, `comparison:.9`, clamped fractions | `lifespan` owns `band/lived/label`; `healthspan` and `comparison` own `band/healthy/limited/label`; definition mode adds `definition`; `legend` owns both keys and labels. Compare mode keeps total lifespan equal and labels earlier/later/same onset according to the actual input. | Illustrative proportions only. No age scale, disease forecast or universal healthspan definition. A contiguous health/poor-health split simplifies fluctuating health. |
| `EXPLAIN.longevityHallmarks.draw(ctx,V,o)` — `hallmarks.js` | `page:0` or `1`; `.catalog` holds all 12 `{id,label}` entries | Six readable cards per page. Stable roots: `genomic-instability`, `telomere-attrition`, `epigenetic-alterations`, `loss-proteostasis`, `disabled-macroautophagy`, `deregulated-nutrient-sensing`, `mitochondrial-dysfunction`, `cellular-senescence`, `stem-cell-exhaustion`, `altered-intercellular-communication`, `chronic-inflammation`, `dysbiosis`. Each owns `surface/symbol/index/name`. | Equal cards and numbering are an index, not effect size, a causal sequence or an aging diagnosis. Both pages are needed to show the complete 2023 list. |
| `EXPLAIN.longevityEvidence.draw(ctx,V,o)` — `evidence.js` | `mode:'translation'` or `'pyramid'` | Default roots `preclinical`, `observation`, `trial`, `synthesis`. Second mode calls the actual research pack's `EXPLAIN.evidencePyramid.draw`, contained by `research-pyramid`. `.researchPiece` is `'evidencePyramid'`; `.researchLevels` lists its five highlight keys. | No universal evidence score. The source pyramid is a simplified hierarchy for treatment questions, not a guarantee that a review is reliable. Preclinical findings are not inserted into a human hierarchy as human proof. |
| `EXPLAIN.longevityExercise.draw(ctx,V,o)` — `exercise.js` | `reveal:1` clamped 0–1 | `axes` owns lines and captions; `association` owns `curve/schematic`; `cohort-limit`, `trial-context` are evidence cards. `reveal` draws the fixed association path left-to-right. | Qualitative cohort association with diminishing slope, not fitted data. No recommended dose, causal percentage, confidence interval, optimum or predicted years gained. |
| `EXPLAIN.longevityRestriction.draw(ctx,V,o)` — `caloric-restriction.js` | `mode:'comparison'` or `'calerie'` | Comparison roots `animals`, `humans`. CALERIE roots `target`, `achieved`, `outcomes`. Each bar owns its label, bar and value. | Animal findings depend on model. Human benefits and bone-density loss are shown, and survival extension is not claimed. The 25% target and ~12% achieved restriction are study averages, not personal targets. |
| `EXPLAIN.longevitySleep.draw(ctx,V,o)` — `sleep.js` | Shared options only | `duration`, `quality`, `regularity`, `timing` own `surface/symbol/label`; `cohorts`, `experiments` separate evidence types. | No hours prescription, exact hazard curve, stage model, measured phase or longevity intervention claim. Static clock/crescent/check marks are icons. |
| `EXPLAIN.longevityCandidates.draw(ctx,V,o)` — `drug-candidates.js` | `mode:'candidates'` or `'tame'` | `rapamycin`, `metformin`, `senolytics` own `surface/heading/mechanism/basis/human-evidence/limit`. TAME roots `proposal`, `endpoint`, `status`. | Dated studies and proposal; supplied 2024 reports describe TAME as designed, awaiting full funding. See AFAR or ClinicalTrials.gov for updates and the facts record for sources. Small studies and surrogate endpoints do not establish healthy-aging use or human lifespan benefit. No drug/supplement recommendation or dose. |
| `EXPLAIN.longevityClocks.draw(ctx,V,o)` — `epigenetic-clocks.js` | Shared options only | `methylation` owns `heading/strand/site-0` through `site-7/label`; `model`, `estimate`, `fit-arrow`, `output-arrow`; `validation` owns `population` and `surrogate` cards. | Marks are schematic CpG measurement motifs, not a sequence or data. Arrows mean computation, not rejuvenation. No clock score is converted into lifespan gained. |
| `EXPLAIN.longevityExpectancy.draw(ctx,V,o)` — `life-expectancy.js` | `mode:'century'` or `'recent'`, `reveal:1`; `.series` exposes the fixed selected values | `axes` owns grid, unit and ticks; `series` is a separate connector; `year-YYYY` owns `point/value`; `coverage`, `interpretation` are independent limits. | US both-sex period life expectancy at birth, not global or maximum lifespan. 1900 registration coverage differs from later national coverage. Only selected years are connected; no interpolation is asserted as measured history. Recent axis starts at 74, explicitly labelled. Not a 2026 estimate. |
| `EXPLAIN.longevityBlueZones.draw(ctx,V,o)` — `blue-zones.js` | Shared options only | `reported` owns heading and `region-sardinia`, `region-okinawa`, `region-nicoya`, `region-ikaria`, `region-loma-linda` rows; each owns `marker/label`. `validation`, `confounding`, `causality` are separate cards. | Popular five-region list, not a demographic ranking or geographical boundary map. Validation varies; contested claims are not proof that all reported ages are false. No causal lifestyle recipe. |

All sources live in `explain/pieces/longevity/`; `_helpers.js` is `EXPLAIN.longevityKit`. It uses only existing `FLAT` and `EXPLAIN.parts` public calls. The only cross-pack draw dependency is the research pyramid, looked up at draw time so pack load order can vary. It intentionally throws a clear error if that optional mode is used without the research piece. The standard manifest includes it. No other throw condition is known under documented inputs.

## Review handoff

`scenes/_assets-longevity.js` and `assets/longevity/showcase.json` contain frames 0–15, at 24 fps and duration 16/24 seconds. Each is an independent labelled still; playing this as a film is not the intended use.

`scenes/_parts-longevity.js` and `assets/longevity/parts.json` contain frames 0–8, at 24 fps and duration 9/24 seconds:

| Frames | Piece | Selected subtree |
|---|---|---|
| 0–2 | Healthspan comparison | `healthspan` |
| 3–5 | Hallmarks page 0 | `disabled-macroautophagy` |
| 6–8 | Drug candidates | `rapamycin` |

Each trio is outlined via `EXPLAIN.parts.debug`, modestly exploded, then pulled to center over the dimmed remaining drawing. Pulled-out labels retain their original size. Explosions are intentionally small to avoid taking card text off-frame. Debug ID text uses the shared kit's diagnostic font and is not teaching text.

Check font fit at 1280×720, the research pyramid's inherited layout, three-line hallmark text, distinction between illustrative curves and measured points, and all part separations. No raster frame, watched playback or artistic acceptance is claimed by the Node checks.

## Verification and preservation

Run with new tags; receipts are never overwritten:

```text
node scripts/longevity_check.cjs <tag>
node --expose-internals scripts/merge_audit.cjs longevity-<tag>
node scripts/merge_trace.cjs longevity-<tag>
```

The trace script needed one additive-pack extension: entirely new packs have no historical baseline, so their frames are explicitly marked `added:true`, `equal:null`. Their drawing and load-order determinism are still checked. Missing frames from an existing pack remain hard errors. The original checker is preserved at `review/longevity-merge-trace-before.cjs`; no baseline receipts were edited.

`review/longevity-start.json` records hashes for 1,270 pre-existing source, scene, script, asset and documentation files. The only allowed changes among these are the appended manifest and trace-checker extension. All kit files, existing pieces and existing scenes retain their hashes. Runtime logs and pre-existing review receipts were not included in that source inventory and were not edited by this task.

The planned additional-disk bound is 50 MiB including receipts, with a 50 GiB reserve. No workspace copy, install, raster staging or cleanup is performed. The external Workflow helper is outside the authorized folder; an in-folder `fs.statfsSync` check records the same reserve and bound instead.

See [FACTS-LONGEVITY.md](FACTS-LONGEVITY.md) for evidence and simplifications, [CHECKS-LONGEVITY.md](CHECKS-LONGEVITY.md) for the final receipts, and `assets/longevity/labels.json` for the complete per-frame label inventory.
