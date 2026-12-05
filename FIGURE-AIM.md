# FIGURE-AIM

Load `scenes/musicvideo/aim.js` after `figure.js`. No move registration or renderer changes.
Every overlay returns a new pose and leaves its input, root, hips and legs unchanged.

```js
F.lookAt(pose, target, { weight = 1, body = 1, style } = {})
F.pointAt(pose, side, target, { weight = 1, reach = 0.95, style } = {})
F.aim(poseFn, {
  look, point: { side, target, reach = 0.95 },
  from = -Infinity, to = Infinity, ease = 0.5,
  weight = 1, body = 1, style
}) // -> (u, o = {}) => newPose

F.aimWeight(beat, { from, to, ease }) // -> envelope weight
F.headTarget(pose, { rig, style } = {}) // -> [x,y,z]
F.personTarget(person, beat, { state, rig, style } = {}) // -> [x,y,z]; needs crowd.js
```

The notation above describes defaults; omit optional fields in actual calls.
`side` is exactly `'L'` or `'R'`. Targets must be finite three-element arrays.
`look` and `point.target` in `F.aim` also accept `beat => [x,y,z]`.

## Targets and frames

Coordinates are the pose's floor/stage frame: x forward at yaw zero, y up, z right.
Root translation and yaw are already included in solved joints. Never add them again.
Place a local move on the shared stage before aiming it at a stage target. Camera coordinates
and projected pixels are not targets.

`F.headTarget(stagePose)` returns its solved head centre. Pass a matching `rig` to reuse
a solve. `F.personTarget` resolves an ordinary crowd person (including follow, travel,
scale and outer facing), then transforms the solved head through `crowdState.origin`.
Pass matching `state`/`rig` when already available. Pair entries must first be split into
individual people. Supply the drawing style for nonstandard head proportions.

For two people looking at one another, resolve their un-aimed heads first, then aim both.
Do not make target callbacks recursively call each other's aimed pose functions.
Target helpers may solve the target person; this is separate from aiming the observer.

## Easing and layering

```js
const explain = F.aim(
  (u, o) => F.pose('talkhands', u, o),
  {
    look: beat => [1.2, 0.85 + 0.1 * Math.sin(beat), -0.2],
    point: { side: 'R', target: [1.2, 0.85, -0.2] },
    from: 4, to: 12, ease: 1
  }
);
const pose = explain(phase, { beat: sceneBeat });
```

`u` remains the source move's phase. The envelope and callbacks use `o.beat`;
without it they use `u` as a beat count. They never read a clock.
From/to are absolute in that beat domain. A smoothstep rises over `[from, from+ease]`
and falls over `[to-ease, to]`; overlapping ramps multiply. Positive easing gives zero
weight at either finite endpoint. Targets are not evaluated at zero weight. `ease: 0`
is an intentional hard cut. Overall weight is clamped to 0..1.

Apply `F.layer` before aiming. Use one `F.aim` call for simultaneous head and arm:
it shares one extra `F.solve`. Calling lookAt and pointAt separately costs one each.
The source move, layering and target-person evaluation have their own costs.

## Limits and diagnostics

The head leads the first approximately 0.65 radians. Larger turns recruit chest twist;
`body` is the permitted share of the remaining twist range, clamped to 0..1.
Zero locks the chest; one permits its full legal range, not full chest participation.
Only chest twist is recruited: existing lean, bend, side bend and head tilt are retained.

Nod is -0.7..0.8 rad, turn -1.3..1.3, twist -1.1..1.1, from `F.LIMITS`.
On an upright neutral figure that gives approximately +/-137.51 degrees horizontal
coverage. In a leaned/seated pose the cone follows its actual chest axes.
A bounded upper-body calculation corrects for movement of the head centre; it does not
run another whole-body solve.

Pointing solves to the hand centre, then retracts to the wrist target the core expects.
Reach is a fraction of `upper + fore + F.HAND`, clamped to 0.35..0.999 to keep flexion
well-conditioned. At weight one, shoulder-to-hand lies on shoulder-to-target.
A low target can point through the floor; pointing is directional, not contact placement.

Job46 adds the opt-in `reach:'touch'` to `F.pointAt` and `F.aim`'s point specification.
It uses the target's distance instead of the default fixed reach fraction and clamps to the
two-bone arm's minimum/maximum hand-centre reach. `meta.aim.point.outOfReach` and `distance`
report full-weight reach failure and its residual in stage units. The coincident-shoulder
case retains the source arm and reports unreachable. Numeric reach and omitted reach use
the unchanged directional branch, including the original .35.. .999 limits.

The EXPLAIN mover wrapper exposes `aimEase`, `aimWeight`, `aimBody`, plus absolute beat
boundaries `aimFrom`/`aimTo`, directly as FIGURE's ease/weight/body/from/to. Clip-level
attention options already supported by FIGURE tracks remain supported. Mover `reach:'touch'`
and `with:'held'` add screen-space target resolution and grip/tip compensation; see
`docs/movers/ASSETS-MOVERS.md` for their distinct screen-coordinate return contract.
The finger direction also follows the target within the core wrist limit.

Elbow roll unwinds through natural flexion while arm direction and bend interpolate.
Across-body points return a warning instead of turning the chest; use look+point to recruit it.
`pose.meta.aim` contains:
- `look: {error, outOfReach, cone: {twist, turn, nod}}`: full-weight residual and angle ranges
  in radians; outOfReach means the residual exceeds 5 degrees.
- `point: {reach, warning}`: warning is null or a cross-body/behind-body message.
  A target at the shoulder keeps the source arm and reports a warning.

Coincident look targets leave the head alone. Zero weight returns a fresh completed source
pose. Geometry and planted stance remain exact at zero weight; hand shape switches to
`point` at weight 0.5, as discrete hand shapes cannot blend.

## Verification and known gaps

Run `node tools/check_aim_node.mjs`; add `--details` for every out-of-reach row.
It checks 35 standing/seated/active moves, five phases, nine directions/distances,
both arms and five weights, 525 known-reachable rays, independent cone searches,
1,260 full-cycle F.check runs, moving targets, feet, purity and the one-solve budget.
Pops are measured at 48 samples/beat and immediately around envelope boundaries.
These are numeric checks, not visual acceptance.

Limits cannot cover directly behind or steep up/down targets. The rear 0.15-radian
dead zone consistently chooses the right-hand route to prevent a loop-seam flip.
A stateless constrained head cannot track a complete orbit continuously: author a stance
turn or fade/reacquire across the unreachable rear region. Opposite equally good
out-of-reach solutions can still change branches as a target moves.

Chest turns carry existing arms with the chest, including floor-frame IK arms.
Existing hand/prop contact is not preserved; collision clearance, body penetration,
prop ownership and anatomical shoulder limits beyond the core checks are not solved.
Use body=0 for a head-only glance while holding a fixed prop. Full look weight replaces
an authored nod; lower weight retains some nod motion. Customized geometry other than
head scale, arbitrary nonfinite pose/options, and target motion discontinuities are not
covered by the grid.

## Demo for Claude

Open `index.html?scene=musicvideo-aim`. Film start is **15.125 s**; length is **56 beats,
24.323 s** on the current song grid (ending at film time 39.448 s). Three intentional cuts,
rich-flat drawing, no text or facial features. The teacher uses a 0.75-radian three-quarter
camera, an idle base and only the right pointing arm. The conversation uses actual `F.track`
clips with named `look: 'partner'` targets. The ball scene has two performers and six staggered
spectators, with slightly irregular row positions. All six spectator heads track the ball.

`AIM_DEMO.frame(relativeBeat)` exposes stage data; `AIM_DEMO.view(section)` exposes the camera,
and `AIM_DEMO.tracks()` exposes the compiled speaker/listener tracks. The scene loads perform.js
and aim.js before compiling its tracks. Node checks do not render.

| Relative beats | Frames / moments to inspect | What should read |
|---|---|---|
| 0..1 | 0, 0.5, 1 | Idle teacher raises only the right pointing arm and acquires the first dot. Left arm stays relaxed. |
| 1..4 | 2 | First dot held; head direction visible in three-quarter view. |
| 4..5 | 4, 4.5, 5 | Head and pointing hand sweep together to the higher middle dot. |
| 5..8 | 6 | Middle dot held. |
| 8..9 | 8, 8.5, 9 | Sweep to the third dot. |
| 9..15 | 10, 14 | Third dot held; free arm remains down. |
| 15..16 | 15, 15.5, 15.99 | Attention eases out; then cut. |
| 16..17 | 16, 16.5, 17 | Talkhands speaker and idle listener acquire named partner targets through F.track. |
| 17..23.5 | 18, 22 | Conversational gestures and mutual attention. |
| 23.5..24.75 | 23.5, 24, 24.5, 24.75 | Listener fades gaze out at the idle clip end, reacquires by 24.5 and blends into nodyes by 24.75. |
| 24.75..31 | 25, 26, 28 | Speaker gestures; listener nods. Gaze weights 0.9 / 0.85 retain some source head motion. |
| 31..32 | 31, 31.5, 31.99 | Speaker releases over the last beat, listener over the last half-beat; cut. |
| 32..38 | 32, 33, 33.5, 34, 35, 36, 36.5, 37 | First left-to-right pass: transfer, windup, release, flight, catch, absorption. Inspect row staggering. |
| 38..44 | 38, 39.5, 40, 41, 42, 42.5, 43 | Right-to-left return, with the other performer using the same authored throw/catch moves. |
| 44..50 | 45.5, 46, 47, 48, 48.5, 49 | Second left-to-right pass. |
| 50..56 | 51.5, 52, 53, 54, 54.5, 55, 56 | Final right-to-left pass, absorb and finish with the ball held. |

For each pass beginning at **B = 32, 38, 44, 50**:

- **B..B+1:** blend the previous two-hand catch cradle into throwball's starting grip.
  The single scene ball stays against the right hand while the left lets go.
- **B+1..B+2:** throwball phase 0..0.25 supplies the windup and short step. Ball follows the moving right hand.
- **B+2:** release from throwball phase 0.25: beats **34, 40, 46, 52**.
- **B+2..B+4:** two-beat flight to the solved catch centre. Inspect halfway at **35, 41, 47, 53**
  (height 1.53 units; the descending end is lower than release).
- **B+4:** arrival at catchball phase 0.25: beats **36, 42, 48, 54**.
  The ball is between both hands, each 0.047 units from its centre.
- **B+4..B+5:** catchball advances to phase 0.34 to absorb the catch; **B+5..B+6** holds.
  The thrower follows through and recovers using throwball. Both performers use body=0 gaze to preserve grips.

For frame lookup, interpolate the song's `examples/action-potential/timeline.json` beats at index
`34 + relativeBeat`, subtract 15.125 s for scene time, then multiply by 24 and round to a
nearby frame. Render short motion ranges around releases and catches as well as stills;
a single frame cannot establish windup, head tracking or absorption.

Dense Node inspection covers 2,689 frames: zero IK misses, ball-contact error below 7e-17 units,
maximum spectator gaze error 0.000002 degrees, and minimum spectator head-centre spacing
161.81 px at 1280x720 (about 40 px when reduced to 320 px wide). This spacing is a numerical
composition check, not proof of silhouette clearance. Claude must still judge rendered head
turns, relaxed-arm appearance, handoff/flight timing, occlusion and phone-size readability.

## Track integration

Applied in perform.js. See [FIGURE-PERFORM section 2: Clips](FIGURE-PERFORM.md#2-clips)
for the exact `look`, `point`, `aimEase`, `aimWeight`, `aimBody` and `targets` API,
including size conversion, easing at segment boundaries and the hold/wait limitation.

The aim checker also tests 1,090 track samples: direct/named point and callback targets,
both pointing arms, scaled tracks, absolute callback beats, easing/defaults/overrides,
invalid targets and side, body locking, reach, dress order, unchanged stance, missing
aim.js behavior, reverse-order purity and mutually referenced raw-head targets.
