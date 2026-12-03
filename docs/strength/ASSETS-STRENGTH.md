# Strength explainer asset pack

Built 26 November 2026 in this folder. All eight requested topics are implemented.
These are reusable drawing pieces and a **27-frame still-review scene**, not a film.
No narration, video, browser, network access, installs or external artwork were used.

Status after Claude's first review (26 November 2026): the original 27 frames rendered
without errors. Claude reported that the body maps, overload, rep ranges, effort scales,
splits, periodisation, warm-up and recovery curve work well, but rejected the lift drawings
as unclear. The supplied `review/strength-sheet.png` and lift frames at full/475px sizes
were inspected for this correction. **The six lifts are now revised; new renders and
watched motion are still pending.** This does not imply artistic acceptance.
The scene freezes a different completed asset or key pose on every frame.

## Shared calling convention

Load `explain/_manifest.js` as the existing engine does. The strength entries follow all
existing entries; `_helpers.js` comes first, then dependencies, then dependent pieces.
Each public piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`.

```js
EXPLAIN.squat.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1,                 // build 0..1; zero draws nothing
  t: 2.4,               // seconds; pure, random-access animation
  phase: 0.45,          // optional lift pose: start/bottom 0 -> finish/top 1
  labels: true,         // false keeps content and hides titles, caveats and annotations
  highlight: 'path',
  alpha: 1
});
```

`V` maps a local **1280x720 panel** into the destination canvas. Omitting `V` uses
`{ox:0,oy:0,s:1}`. This is the existing kit's `ox/oy/s` convention, with panel-pixel
units. A caller can supply `FLAT.view(640,360,1)` for the same full-frame result.
At smaller scales the 36px minimum local labels shrink too: use full-frame labelled
panels for teaching, or hide labels and add scene callouts for small insets.

Shared options: `p` defaults to 1, `t` to 0, `labels` to true, `alpha` to 1.
`highlight` takes an id string, array of ids, or `{id: 0..1}`. Only the named keys for
the piece apply. Indexed keys are strings (`'0'`, `'1'`, etc.). `t` drives gentle
secondary motion or a timer; `p` controls staggered appearance with the kit's easing
and overshoot. There is no mutable playback state. Unknown modes fall back to the
documented default. The API expects an options object, not null.

Headings are 46px; labels, notes and numerical labels are at least 36px at scale 1.
All colours come from `FLAT.C`. The lifts use numbered badges and a separate cue list;
the other pieces retain `FLAT.callout`. Glows indicate emphasis
or progress, never a measured physiological signal. Pieces leave the canvas state
balanced and do not draw their own page ground. The showcase supplies `FLAT.ground`.

## Assets, calls and limits

Every row below has the shared options above and is implemented. Claude's first review
and the outstanding revised-lift review are distinguished above. Files are under
`explain/pieces/strength/`.

| File / API | Additional options and states | What it shows; limits | Review frames |
|---|---|---|---|
| `muscleMap.js` / `EXPLAIN.muscleMap.draw(ctx,V,o)` | `view:'front'` (default) or `'back'`; highlight group ids below; `anchor(id,V,side=1)` returns a screen point | Selected training groups on mirrored, simplified surface maps. No deep-muscle atlas, insertions or measured activation. | 0-1 |
| `squat.js` / `EXPLAIN.squat.draw(ctx,V,o)` | `phase:0..1`; highlight `muscles`, `path`, `spine`, `core`, or a listed muscle id | Revised high-bar depth to standing; hip crease below knee top at depth, fixed feet, vertical bar over midfoot. Three numbered cues; quadriceps, glutes and erectors. | 2-3 |
| `deadlift.js` / `EXPLAIN.deadlift.draw(ctx,V,o)` | Same lift options | Conventional example, plate on the floor to standing; hip/knee extension and close vertical bar. Not sumo or every body proportion. | 4-5 |
| `benchPress.js` / `EXPLAIN.benchPress.draw(ctx,V,o)` | Same lift options | Lower-chest touch with a vertical forearm to straight-elbow finish; cubic slight J-curve, supported feet. Pectorals, deltoids and triceps. Scapular mechanics remain simplified. | 6-7 |
| `overheadPress.js` / `EXPLAIN.overheadPress.draw(ctx,V,o)` | Same lift options | Shoulder rack to locked-out finish over midfoot; head explicitly retracts, then moves through. Deltoids and triceps. Scapular rotation remains simplified. | 8-9 |
| `row.js` / `EXPLAIN.row.draw(ctx,V,o)` | Same lift options | Fixed 45-degree torso hinge, extended arms to lower-rib pull. Lats, upper back, biceps and erectors. One barbell-row variation. | 10-11 |
| `pullUp.js` / `EXPLAIN.pullUp.draw(ctx,V,o)` | Same lift options | Revised side-view overhand example; straight-elbow dead hang to chin over a fixed bar. Body-motion arrow; lats, upper back and biceps. No kipping or exact scapular animation. | 12-13 |
| `progressiveOverload.js` / `EXPLAIN.progressiveOverload.draw(ctx,V,o)` | `mode:'load'` (default), `'reps'`, `'sets'`; optional `data:[{x,y}]`; highlight point index | Three separate metrics in explicit units, with plateaus in examples. Cannot forecast adaptation. Replacing data retains the selected metric's meaning; supply appropriate values. | 14-15; sets mode checked offline |
| `setsReps.js` / `EXPLAIN.setsReps.draw(ctx,V,o)` | `mode:'ranges'` (default) or `'count'`; count options `sets:3` (1-5), `reps:8` (1-12), `completed`; highlight `strength`, `growth`, `endurance`, or set index | Overlapping rep-emphasis bands, plus a reusable repetition grid. Completed defaults to `floor(max(0,t)*2)` capped at total. Counting speed is illustrative. Not hard adaptation boundaries. | 16-17 |
| `effortScale.js` / `EXPLAIN.effortScale.draw(ctx,V,o)` | `rpe:8`, rounded/clamped 6-10; highlight row `'6'` to `'10'` | Approximate integer anchors on the resistance-training RIR-based RPE scale. Not Borg 6-20, half-point scoring or a way to measure actual failure. | 18 |
| `restPeriods.js` / `EXPLAIN.restPeriods.draw(ctx,V,o)` | `seconds:180` (1-3600), `elapsed` (defaults to t); highlight `heavy`, `growth`, `endurance` | Generic elapsed ring/countdown plus broad rest examples. Does not assess readiness or prescribe an individual interval. | 19 |
| `trainingSplits.js` / `EXPLAIN.trainingSplits.draw(ctx,V,o)` | Optional `schedules:[{id,name:[lines],days:[seven short labels]}]`; up to 3 rows; highlight row id | Full body, upper/lower, push/pull/legs examples. Reusable weekly grid for other topics. No claim of matched volume or superior outcomes. | 20 |
| `periodisation.js` / `EXPLAIN.periodisation.draw(ctx,V,o)` | `mode:'linear'` (default) or `'undulating'`; highlight point index | Planned load and corresponding rep changes, over weeks or sessions. Illustrative absolute loads, no outcomes forecast. | 21-22 |
| `warmupRamp.js` / `EXPLAIN.warmupRamp.draw(ctx,V,o)` | Optional `steps:[{load,reps,label}]`, `unit:'kg'`; highlight step index | One to six ordered steps, last is work. Filters invalid/negative loads or nonpositive/noninteger reps. A zero load draws no height. No required percentages or general warm-up duration. | 23 |
| `recovery.js` / `EXPLAIN.recovery.draw(ctx,V,o)` | `mode:'habits'` (default) or `'curve'`; `cursor:0..1` along curve arc length (otherwise t/8 loop); highlight `sleep`, `protein`, `fatigue`, `recovery`, `adaptation` | Sleep/protein fundamentals and an explicitly conceptual supercompensation curve. No sleep or protein dosing, biological timing or guaranteed rebound. | 24-25 |
| `dataChart.js` / `EXPLAIN.dataChart.draw(ctx,V,o)` | `data:[{x,y}]`, `title`, `subtitle`, `xLabel`, `yLabel`, `note`, `yMin`, `yMax`, `color`, `values:true`, point-index highlight | Generic linear chart, independently reusable outside fitness. At most 200 finite points, sorted by numeric x; at most six x ticks. Negative/constant/empty data supported. Explicit domains clip out-of-range data. No uncertainty bands or inferred trend. | 26 |

Muscle ids: `deltoids`, `chest`, `biceps`, `forearms`, `abdominals`, `obliques`,
`quads`, `adductors`, `traps`, `triceps`, `lats`, `erectors`, `glutes`, `hamstrings`,
`calves`. Each view displays eight groups; shared deltoids appear in both.
`muscleMap.groups` and `muscleMap.views` expose their labels and geometry.

`compoundLift.js` is the shared six-entry drawing library. Its public call is
`EXPLAIN.compoundLift.draw(ctx,V,{lift:'squat',...o})`; `library`, `pose(lift,phase)`,
`pathPoints(lift)` and `joint(a,b,length1,length2,bendSign)` are exposed for reuse.
Each named lift also exposes `pose(phase)`. `phase` defaults to a smooth four-second
loop, starting at depth/setup/hang. Supply it explicitly to coordinate a timeline.
There are no implied training tempos. The revised figure uses tapered smooth torso,
upper-arm, forearm, thigh and shin shapes, a profile head, neck, feet and shallow-depth
far limbs. All modelled limb lengths stay fixed through the motion. The pull-up now
uses the same side-profile language as the other lifts.

The visible two-ended barbell has a shaft, collars, knurl marks, solid plates and a grip.
Its width is opened in shallow depth so the equipment reads at 475px; the subtitle
explicitly says **bar width opened for clarity**. The central grip/support point is the
actual path anchor. Do not measure the apparent plate positions as sagittal-plane load
offsets. Expanded depth, fixed proportions and simplified shoulder/scapular mechanics
remain representational limits, to be inspected in Claude's next render.

The complete amber path is present at both key poses (a body-motion arrow for the fixed
pull-up bar). Pose labels identify the shown endpoint. Three numbered badges match three
rows in the right-hand cue panel, without leader lines. A compact coral muscle legend
names the actual coloured regions on the figure. `highlight` also accepts `quads`,
`glutes`, `hamstrings`, `erectors`, `lats`, `upperBack`, `chest`, `deltoids`, `triceps`,
`biceps`; a selected region and its legend swatch turn amber. These colours do not encode
activation magnitude. `spine` and `core` can reveal additional regional emphasis.

`pose()` now exposes `upperArm`, `foreArm`, `thigh`, `shin`, `hipCrease`, `kneeTop`,
`midfoot`, `chin`, `badges`, `up` and `front` (body-frame vectors). The old `arm`/`leg`
scalar fields and front-view pull-up fields have been replaced. `body(q,v,n)` maps a
distance up the torso and an anterior offset to panel coordinates; it supports anchored
overlays. `names` maps the lift-specific muscle ids to their displayed names.

`dataChart.plot(ctx,[x,y,w,h],data,o)` draws just the plot and returns screen points;
`clean(data)` exposes normalization. Plot callers must already establish their local
canvas transform. Metric examples and schedules are exposed as `examples`,
`schedules`, or `steps` on their pieces. Treat them as read-only reference data.

Custom schedule labels should fit 105px cells (about 4-5 letters per line at 36px;
use `/` for a two-line day label). Custom names should fit 280px. Custom chart
headings and notes must fit the full frame; strings are not silently shrunk or clipped.
Disabling labels also hides caveats, so a teaching scene must supply equivalent context.

## Review and verification

- `scenes/_assets-strength.js`: `explain:true`, `fps:24`, `duration:27/24`.
- `assets/strength/showcase.json`: 27 indexed descriptions, frames 0-26.
- No scene registration elsewhere is needed; the existing loader selects scenes by file.
- `scripts/strength_check.cjs`: dependency-free Node/VM checks, no browser or pixel canvas.
- `assets/strength/check-01.json`: retained failed first run. It found that spreading
  the four-element `FLAT.at` result passed a tangent where `H.item` expected a callback;
  it also flagged three cramped Full/body labels. This failure is preserved.
- `assets/strength/check-02.json`: after using just marker x/y and increasing line spacing,
  **645 draw cases, 606 lift poses, 27 showcase frames passed**, zero errors and zero
  estimated-layout warnings. Reversed frame order produced identical command traces.
  The report hashes the sources and the existing kit files loaded for that check.

The checks exercise partial builds, animation times, all modes (including sets overload),
labels off, degenerate chart data and context state balance. Lift checks sample 101 phases
each, checking finite coordinates, fixed limb lengths where modelled, planted midfoot/bar
alignment, initial deadlift floor contact and pull-up finish. Canvas calls use a strict
recording stub: nonexistent methods and non-finite arguments fail. Text bounds use an
estimated width model; **this does not establish actual font fit or rendered legibility**.
Command determinism does not prove pixel determinism. No actual moving result was viewed.

The preceding check-01/check-02 receipts belong to the first candidate. They did not
establish that the lifts read clearly; Claude's render review demonstrated that failure.

Round-1 correction evidence:

- `assets/strength/revisions/round1-before/` preserves the replaced lift source, affected
  wrapper, scene, showcase descriptions, records and checker, plus source hashes. Its
  `baseline-check.json` records command digests before the geometry changes. The original
  render files and sheet are retained in place, unchanged.
- `assets/strength/round1-check-01.json` retains the first correction check. All draw
  calls passed, but its old flat-array coordinate assertion incorrectly treated the new
  nested badge-coordinate array as non-finite. The checker was corrected to inspect
  every nested coordinate, not to omit the new data.
- `assets/strength/round1-check-02.json` passes **645 drawing cases, 606 poses, 27 frames**,
  zero errors and zero estimated-layout warnings. It checks fixed segment lengths,
  below-knee squat depth, upper-back support, grounded deadlift plates, vertical bench
  forearms, the curved press path/lockout, head movement and overhead alignment, the
  45-degree row, and a straight-elbow pull-up hang/chin-above-bar finish.
- `assets/strength/round1-check-03.json` repeats those checks after the final path-highlight,
  muscle-side continuity and documentation/description corrections, and adds source-hash
  and non-lift description preservation checks. It passes with zero errors/warnings.
- **Final receipt: `assets/strength/round1-check-04.json`**, also zero errors/warnings.
  It additionally reopens the retained first-round code in a separate Node VM and reproduces
  all 27 baseline command digests. Every retained source hash matches. This verifies the small
  source snapshot can be reopened; it is not a browser/pixel restore or artistic proof.
- All **15 non-lift frames (0-1 and 14-26)** have identical command digests to the saved
  pre-correction baseline. Their source files and scene parameters were not changed.
  This is a command-level preservation check, not a new pixel comparison.

Claude's next review should render frames 2-13 at full size and 475px, and inspect the full
0..1 lift phases. In particular: equipment depth/occlusion, muscle-patch readability,
grip and elbow appearance, actual font widths, squat support/depth, bench touch and
overhead head clearance. Current checked paths have no known runtime throw. The revised
frames have not been rendered or watched here; visual acceptance remains open.

## Scope and storage

During the initial build, only `explain/_manifest.js` was changed among existing files; `flat.js`, `film.js` and
the six original pieces were left untouched. No kit change was needed. New code is isolated
under `explain/pieces/strength/`, with the scene, JSON, records and checking script listed above.

The initial build performed no workspace copy, backups, deletion or media output. Planned additional disk
use was bounded at **16 MiB**, including code, records and checks. The pre-write Windows
DriveInfo check reported **309,406,662,656 bytes free**, leaving **309,389,885,440 bytes**
after the bound, above the 53,687,091,200-byte reserve. The initial PowerShell PSDrive result
had no Free value and was not used as a disk measurement. Workflow's external space guard
was not accessed because the current task confines work to this folder; its reserve rule
was checked locally instead. No external references were read or written.

Round 1 changed only `compoundLift.js`, the `pullUp.js` header, the showcase JSON, this
guide, the facts record and the offline checker. It retained a small explicit source
snapshot; no workspace copy or deletion was done. The pre-write check reported
309,120,425,984 bytes free, with a 16 MiB peak bound, leaving 309,103,648,768 bytes,
above the 50 GiB reserve. No browser, installs or network were used.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. Lift figures expose limbs, head and muscle regions; cue rows belong to the cue panel. Training weeks own weekday cells. dataChart accepts optional point IDs and otherwise uses the numeric x value.

Use the existing options argument: `only: ['actor']`, `except: ['actor']`, or `parts: {'actor': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.compoundLift.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-strength.js), [nine stills](../../assets/strength/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.

## Library close-out dependency

The strength lifter now reuses `EXPLAIN.peopleHelpers.face`, `hand`, `limb` and `shade` from [people/_helpers.js](../../explain/pieces/people/_helpers.js). Load that helper before drawing a lift; the merged manifest includes it. Resolution occurs at draw time so whole-pack load order can vary. The people pack has no reciprocal dependency. Lift joints, phases, complete bar paths and muscle highlights remain authored by strength; the posterior torso silhouette is neutral through the hinge. The new appearance needs Claude?s render review.
