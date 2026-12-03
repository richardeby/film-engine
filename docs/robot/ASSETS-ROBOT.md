# Robotics asset pack

Nine reusable pieces cover all eight topics in `brief.md`. This is an asset library and a still-review page, with no narration or video. All edits are inside `robot-lab`. The existing kit, renderer and six original pieces are unchanged; the manifest only appends this pack.

**State: implementation and local command/math checks complete; browser rendering, actual font layout and visual acceptance PENDING.** Nothing in the check receipts proves watched animation or pixel output. Claude can review the 18 frames in `assets/robot/showcase.json` using `scenes/_assets-robot.js`.

## Files and integration

- `explain/pieces/robot/_helpers.js`: shared drawing, input normalization and planar arm math; exposes `EXPLAIN.robotKit`.
- `explain/pieces/robot/{loop,sensors,actuators,dof,kinematics,pid,path,slam,types}.js`: the nine public pieces.
- `explain/_manifest.js`: ten appended entries, helpers first, after all existing pieces.
- `scenes/_assets-robot.js`: `explain: true`, `fps: 24`, `duration: 18/24`. One selected still per frame; playing this page is not an explainer film.
- `assets/robot/showcase.json`: ordered frame/label list, 0–17.
- `FACTS-ROBOT.md`: label, mathematical and motion basis, including simplifications.
- `scripts/check_robot.js`: dependency-free Node verification; no browser or rendering.
- `assets/robot/baseline.json`: original protected-file hashes, original manifest text and space bound.
- `assets/robot/checks-*.json`: separate timestamped local check receipts; earlier runs remain retained.
- `assets/robot/delivery.json`: delivered source hashes, latest check pointer and final disk-space observation.

No kit change is needed, so no `KIT-REQUESTS.md` is added.

## Shared call contract

```js
EXPLAIN.robotSensors.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: 1, t: 2, labels: true, alpha: 1,
  kinds: ['camera', 'lidar', 'imu'], highlight: 'lidar'
});
```

Every public piece is also registered as `EXPLAIN.pieces.<name>`. Files are IIFEs and need `flat.js`, `film.js` and `_helpers.js` loaded first. They create no canvas or DOM nodes. Drawing restores the incoming context state and does not use real time or random state.

`V` maps the canonical 1280×720 design to screen coordinates: screen = `(ox,oy) + s*local`. Omit `V` for identity. It is equivalent to `FLAT.view(640,360,1)` at the standard frame size. All geometry and labels scale with this view. Labels are 36 px, and scene titles 44 px, at identity; scaling the whole piece down also reduces text size. For a small inset, use `labels:false` and supply scene-level callouts at full size.

The shared options are:

| Option | Meaning |
|---|---|
| `p=1` | Build fraction 0–1. Parts stagger, fade and slightly overshoot. At zero there are no draw calls. Build affects presentation, never the physical data or computed solution. |
| `t=0` | Seconds for deterministic motion, signal travel, markers and highlight breathing. No history between calls. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `alpha=1` | Whole-piece opacity 0–1, multiplied by incoming opacity. |
| `highlight` | Named part outlined in coral or an emphasized trace/set, as listed below. Unknown names have no effect. |

Finite numeric defaults and clamping protect common omitted/bad values. Inputs should still follow the documented types. Callers supply a real Canvas 2D context. For model functions, a grossly unstable custom PID configuration may explicitly throw; malformed hand-built A* model objects are outside the supported contract. Use `robotPath.make()`.

The pieces occupy approximately x=48–1232, y=150–680; the review scene reserves the top 125 px for its title and simplification note. Each piece can be positioned independently through `V`. Headers and dark navy `FLAT.ground` belong to the host scene.

## Pieces and their states

| API / source | State and showcase frames |
|---|---|
| `robotLoop` / `loop.js` | Implemented; default/build/label/command checks pass. Frames 0–1. |
| `robotSensors` / `sensors.js` | All six sensor kinds implemented; checks pass. Frames 2–3. |
| `robotActuators` / `actuators.js` | All four kinds implemented; checks pass. Frames 4–5. |
| `robotDof` / `dof.js` | Two-joint model and analytic workspace implemented; checks pass. Frames 6–7. |
| `robotKinematics` / `kinematics.js` | Forward and inverse math, both branches and singular/unreachable cases checked. Frames 8–9. |
| `robotPid` / `pid.js` | Numerical step responses, measured metrics and signed terms checked. Frames 10–11. |
| `robotPath` / `path.js` | A* search, frontier snapshots, no-path state and optimal grid path checked. Frames 12–13. |
| `robotSlam` / `slam.js` | Solid simpler version: estimation/loop-correction schematic, not a SLAM solver. Draw checks pass. Frames 14–15. |
| `robotTypes` / `types.js` | All five forms implemented as reusable silhouettes; checks pass. Frames 16–17. |

**Visual state for every row: pending Claude's rendered review.**

### `EXPLAIN.robotLoop.draw(ctx,V,o)`

`highlight`: `sense`, `think`, `act`, `world`. `phase` optionally supplies a normalized signal-cycle phase; otherwise `t/6` repeats. Shows measurements → estimate/decide → motor commands → robot/world → new measurements. `t` also breathes highlight/callout rings. Cannot show sensor latency, actual control laws, scheduling or concurrency. The loop is deliberately a functional abstraction.

### `EXPLAIN.robotSensors.draw(ctx,V,o)`

`kinds`: up to three library keys; default `['camera','lidar','imu']`. Other keys: `encoder`, `force`, `touch`. `highlight` is one of those keys. Unknown keys are filtered; an empty selection falls back to camera. `library` exposes each name and its two-line measurement caption. `phase` overrides the repeating `t*0.18` illustration cycle.

Camera shows lens and an enlarged symbolic pixel array; lidar shows outgoing/return rays and range samples; IMU shows a package, translational axes and a rotation arc. Encoder shows slots and a symbolic pulse trace; force shows a load-cell block and applied force; touch activates one sensing pad. No numerical range, acceleration, image, force or odometry value is invented. Sensor fusion, calibration, noise, units and physical timing are not simulated.

### `EXPLAIN.robotActuators.draw(ctx,V,o)`

`kinds`: up to two of `dc`, `servo`, `stepper`, `hydraulic`; default DC/servo. `highlight` selects a kind. `library` exposes captions. `phase` overrides the illustration; otherwise rotating/stepping examples use a repeating five-second cycle. Hydraulic extension uses clamped `t/5` and holds at the end. Timeline authors can supply a held `phase` to freeze any example.

DC rotor rotates continuously, servo output sweeps with a feedback path, stepper advances through four schematic phase states, hydraulic cylinder extends with left supply/right return arrows. These are illustrative mechanisms, not electromagnetic, pressure-flow or load models. Hydraulic input phase represents extension only; no retraction animation is claimed. The servo is a position-controlled assembly, not a distinct energy-conversion mechanism.

### `EXPLAIN.robotDof.draw(ctx,V,o)`

`l1=1.4`, `l2=0.9` are positive link lengths in any consistent units. `q1,q2` are radians; `q2` is relative to link 1. When omitted, both vary slightly with `t`; explicit angles give exact held poses. `workspace=true` displays the endpoint annulus. `highlight`: `shoulder`, `elbow`, `workspace`.

`workspace(l1,l2)` returns `{inner:abs(l1-l2), outer:l1+l2}`. Scale adjusts to keep outer reach 205 px. Shows exactly a planar 2R arm with independent revolute joints. Cannot represent a six-axis industrial arm, joint limits, collisions, independent tool orientation or a 3D workspace.

### `EXPLAIN.robotKinematics.draw(ctx,V,o)`

`mode:'forward'` (default) or `'inverse'`. `l1=2`, `l2=1.4`; `q1=π/6`, `q2=π/3` in radians. `target:[x,y]` in inverse mode; omitted target is the forward endpoint. `highlight`: `tip` in forward mode; `first`/`second` elbow branch in inverse mode. Animate exact `q1`, `q2` or `target` from the host timeline; `t` controls secondary callout/highlight motion. The default pose is held for teaching clarity.

`fk(q1,q2,l1,l2)` returns `{elbow:[x,y],tip:[x,y]}` in world coordinates. `ik(x,y,l1,l2)` returns `{reachable,singular,continuum,solutions:[{q1,q2},...]}`. Ordinary interior targets have two branches. Fully extended/folded boundaries have one distinct branch. Equal-length links at the origin have infinitely many shoulder angles; `continuum:true` returns one representative. Invalid/nonfinite or out-of-reach targets return no solutions. The draw call reports an unreachable target without drawing a false arm; off-diagram target markers are omitted. Angle values are rendered in degrees, but inputs are radians. Joint limits and collisions are omitted.

### `EXPLAIN.robotPid.draw(ctx,V,o)`

`mode:'responses'` shows three fixed, calculated step responses; `'terms'` shows the signed controller contributions at `time`. `time` defaults to `t` and clamps to the sampled 0–10 s interval. `progress=1` reveals a fraction of the response traces without changing data. `highlight`: `slow`, `fast`, `pid` for responses, or `P`, `I`, `D` for terms. The vertical bars share a zero centre and a common instantaneous scale; their signs and relative lengths are meaningful, not fixed physical units.

`simulate({kp=9,ki=3,kd=4,mass=1,damping=2,duration=10,dt=1/240,target=1})` returns samples `{t,y,v,e,integral,P,I,D,u}`, gains, actual timestep, plant parameters, percentage overshoot and 2% settling time. `at(run,time)` returns the nearest sample. `presets` exposes the three gain sets. Host scenes may use the simulator on other linear mass/damper examples; the built-in response drawing intentionally uses the documented presets.

The plant is `mass*y'' + damping*y' = u`. Parallel PID uses derivative on the measured output: `u=kp*(target-y)+ki*integral(target-y)-kd*y'`. Zero initial conditions and a step at t=0; no derivative impulse. RK4, bounded timestep 0.001–1/60 s and duration 0.1–30 s. Gains/damping are nonnegative. An unstable/divergent user model can throw a clear `RangeError`. No saturation, anti-windup, actuator delay, sensor noise or nonlinear hardware is modeled. Settling is the last exit from the band observed in the finite run, not proof of remaining settled forever.

### `EXPLAIN.robotPath.make(o)` and `.draw(ctx,V,o)`

`make({grid,start:[x,y],goal:[x,y]})`: rectangular 0/1 grid, 0 free and 1 blocked, maximum 40×40. Endpoints must be free in bounds. Returns `{grid,start,goal,states,path,cost,status}`; invalid inputs return `status:'invalid'` with empty states. `example()` makes the 11×7 review grid. All input arrays are copied.

Four-neighbour A*, cost 1 per move, Manhattan heuristic. Ties break by smaller h, then insertion order. Snapshots include `open`, `closed`, `current`, discovered-cell `scores:{cell,g,h,f}`, `path` and status. State 0 contains only the starting frontier; subsequent states are after expansions. A path appears when the goal is selected from open. `status:'unreachable'` is distinct from invalid input. Start=goal gives a zero-step path.

Drawing uses `model` from `make()`; default example otherwise. `step` chooses a snapshot; default `floor(t*3)`, clamped at the end. `highlight`: `open`, `closed`, `path`. Reusable for mazes and other small shortest-path graphs represented as grids. The point-robot geometry ignores clearance, orientation, steering and dynamic obstacles. Dense custom grids may need separate enlarged labels; the review uses readable 59 px cells. Snapshot storage is quadratic in explored cells, so this is a teaching implementation, not a large-map planner.

### `EXPLAIN.robotSlam.draw(ctx,V,o)`

`progress` defaults to clamped `t/8`; it selects discrete observed poses along the trajectory. `correction=0` blends to `1` to remove deliberately imposed drift. `highlight`: `pose`, `map`, `loop`. Optional `trajectory` and `landmarks` are lists of local `[x,y]` map coordinates, within 0–620 × 0–400 (2–200 poses, 1–200 landmarks); invalid lists fall back to the built-in lists. Public `trajectory`/`landmarks` supply those defaults. `estimate(path,marks,progress,correction)` returns illustrative `poses`, `map` and the current `last` index.

Map points appear after coming within a schematic observation radius; rays link associated observations to the robot. The final pose has a dashed loop-match connection to the initial pose. Pose and landmark estimates shift together when correcting the artificial drift. Small ellipses represent illustrative uncertainty. **This is not a probabilistic SLAM implementation or an optimizer.** Custom trajectories intended to show loop closure must end in a revisited region. There is no feature extraction, data association, occlusion, covariance propagation or real uncertainty estimate.

### `EXPLAIN.robotTypes.draw(ctx,V,o)`

`kinds`: up to three of `arm`, `wheeled`, `legged`, `drone`, `humanoid`. Defaults to arm/wheeled/legged; invalid-only selection falls back to arm. `highlight` selects a kind; `phase` overrides the repeating `t/4` illustration. `library` exposes category captions. Forms can be reused as topic illustrations. The drone is a quadrotor, the legged example a quadruped. Arm joints and humanoid arms have small secondary motion, wheels/feet are grounded, drone rotors spin. No walk, locomotion, balance or flight model is claimed. Categories overlap.

## Verification and limits

Run `node scripts/check_robot.js` from this folder. Six groups check original-file preservation and manifest order; known forward poses and 400 inverse reconstructions; PID against two independent analytic response formulas and a half-timestep convergence check; A* against BFS on all 128 obstacle patterns of a 3×3 grid; 540 shared-option drawing cases plus edge variants; and all 18 showcase frames in forward/shuffled order. Every accessed Canvas method must be explicitly supported by the strict recorder; numeric geometry, radii and context save/restore balance are checked. Command hashes are deterministic, not pixel hashes.

Estimated label bounds and pairwise text overlap checks currently report zero warnings for the showcase. Estimates cannot verify actual Bahnschrift/Segoe glyph metrics, leader-line crossings, line/shape occlusion, colour balance, apparent motion or visual teaching quality. Those remain the priority for Claude's rendered review. No known exception occurred in supported/default draw paths. No dependency was installed and no browser, network or app-control tool was used.

The task estimated at most 16 MiB additional C: use, including sources and verification receipts, versus the required 50 GiB reserve. Because the Workflow helper lies outside the permitted folder, the same `free − bounded growth >= reserve` check was done locally with `shutil.disk_usage`. No copy, backup tree, cleanup or deletion was performed.

## Parts

All 9 pieces implement [EXPLAIN.parts](../../PARTS.md). Mechanisms own arm links and joints; sensor and robot-type cards own their labels. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('robotDof', V, {p: 1, t: 2.4});
EXPLAIN.robotDof.draw(ctx, V, {
  p: 0, only: ['mechanism'],
  parts: {'mechanism': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-robot.js) and [nine-frame list](../../assets/robot/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.
