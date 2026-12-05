# FIGURE: one flat figure and its moves (the contract for adding a move)

`window.FIGURE` is one reusable figure for music videos: one joint skeleton, one look, and a library of moves.
- **The library:** `scenes/musicvideo/figure.js` (the rig, the solver, the drawing, styles, props, the beat helpers, checks).
- **The moves:** `scenes/musicvideo/moves/<name>.js`, one per file, listed in `scenes/musicvideo/moves/index.js`.
- **The review reel:** `scenes/musicvideo-moves.js`. It plays every registered move, labelled, on the song's beat grid.
- **Where it came from:** the four rigs of "Action Potential" (`AP.pkgA`, `AP.v2c`, `AP.pkgD`, `AP.pkgE`). Those files are untouched; FIGURE does not depend on them or on `AP`.
- **Two people:** pair moves (handshake, high five, fist bump, hug, handoff) follow `FIGURE-PAIRS.md`.
  - The parts: `scenes/musicvideo/pair.js` (load it after figure.js, then call `F.loadPairs()`), the moves in
    `scenes/musicvideo/pairs/`, the review scene `scenes/musicvideo-pairs.js`, and the checker
    `tools/check_pairs_node.mjs`.
  - Pair moves sit in `F.moves` with `spec.pair`. Lists of single moves filter them out with `!F.moves[n].pair`.
  - The main reel and strip draw them with `F.drawPair`.
- **Many people:** crowds (a concert, a stadium wave, a street, a queue, a gym, a party) follow `FIGURE-CROWDS.md`.
  - `scenes/musicvideo/crowd.js`: load it after figure.js and pair.js.
  - The demo scene `scenes/musicvideo-crowd.js`: `&scenario=concert|stadium|street|queue|gym|party`.
  - About 80 people draw in about 16 ms with the far look (`F.drawLite`).

Read sections 1 to 6 before you write a move, then copy the worked example (section 11).

## 1. Draw a figure (what a scene does)

```js
// load once (in the scene's prepare): the library, then every move file
await loadScript('scenes/musicvideo/figure.js'); await FIGURE.load();

// every frame
const F = window.FIGURE;
const pose = F.pose('walk', F.sync(b, 'walk'));                // the beat context b -> the move's phase
const info = F.draw(ctx, pose, 'walker', { x: 400, y: 620, h: 360, angle: '3q', tilt: 0.15, follow: true });
// info: {head, headR, top, hands: {L, R}, feet: {L, R}, pelvis, chest, px, rig, project} in screen px
```

- **`F.draw(ctx, pose, style, view)`:**
  - `style` is a look name (`F.LOOKS`), a style object, or `[name, overrides]` (section 8).
  - `view` places the figure: `{x, y, h, angle, dir, tilt, follow}`.
    - `x, y`: the screen point on the floor under it.
    - `h`: its height in px.
    - `angle`: `'side'`, `'3q'` (three-quarter), `'front'`, `'back'`, `'back-3q'`, `'front-3q'`, or radians. 0 faces screen right; pi/2 faces the camera.
    - `dir: -1`: face screen left.
    - `tilt`: the camera looking down (radians, 0..0.4). The floor shows as a plane.
    - `follow: true`: the view moves with the pelvis, so a walk stays on the spot.
- **Exact camera option: `view.project(p) -> [screenX, screenY, depth]`.** `p` is an unmodified solved floor-frame
  point `[x, y, z]`, the same input accepted by `F.projector`. Larger depth means farther away. The callback owns
  placement, heading, size and any follow offset; FIGURE does not apply them a second time. `view.h * style.size`
  still supplies nominal pixel scale for strokes, rim width and decorative detail. The callback must return finite
  values for the figure and its outline (keep it in front of the camera).
  Joints, physical outline/control points, head/hair/glass artwork, shoes, hands, prop points and floor shadows use
  this camera. Local projected directions come from a small finite difference. Curved outlines use cubic controls
  projected from their physical planes; the torso is smoothed in 3D before projecting. This is still flat artwork,
  not a triangle-mesh skin. `F.projector(F.view(view), style)` exposes the same callback with `.px`, `.view` and
  `.dir(direction, atPoint)`; its affine behavior is unchanged when `project` is absent.
  `view.debugProject(name, floorPoint, screenPoint)` optionally reports the 25 joint centres for Node checks; it does
  no work when absent. `F.drawLite` accepts the same options. Existing custom prop painters keep `X.p`; their
  screen-drawn ornament is lifted into the nearest projected anchor's tangent plane and projected too.

- **`F.pose(name, phase, opts)`:** the pose of a move.
  - `phase` is in cycles (2.25 = the third cycle, a quarter in).
  - Or pass `b` (the AP beat context: it locks to the beat) or `{t, bpm, t0}` (a steady clock).
- **`F.blend(a, b, t)`:** a pose between two poses (section 3.6).
- **`F.sync(b, name, {beats, offset, bar})`:** the phase locked to the beat grid (section 5).

## 2. The body: frames, units, joints

**Units.** The standing figure is 1 tall (about 0.97 to the top of the head). Everything is in these units; `view.h` turns them into px.

**The body frame:** X = forward (the way it faces), Y = up, Z = its right.

**The floor frame.** The body frame placed on the floor at the anchor (`view.x, view.y`): y = 0 is the floor. Moves give positions in it. `FIGURE.solve(pose)` returns every joint in it.

**Joints** (`F.solve(pose)` -> the rig `R`):

| joint | where |
|---|---|
| `R.pelvis` | the pelvis centre (the root) |
| `R.waist`, `R.neck` | up the spine; `neck` is the neck base, the shoulder line's centre |
| `R.neckTop`, `R.head` | the head's centre (`R.headR` its radius) |
| `R.armL` / `R.armR` | `{sh, el, wrist, hand, dir}`: the shoulder, elbow, wrist, the fist's centre, the forearm's direction |
| `R.legL` / `R.legR` | `{hip, knee, ankle, heel, ball, toe}`: the hip joint, knee, ankle, and the sole's heel, ball and toe tip |

**Proportions.** `F.BONES` holds them, all in units:
- thigh 0.238, shin 0.232;
- upper arm 0.158, forearm 0.148;
- spine 0.105 + 0.175, neck 0.04, head radius 0.078;
- hip joints 0.05 either side of the centre, shoulders 0.09;
- the ankle sits 0.042 above the sole; the foot reaches 0.09 ahead of the ankle and 0.028 behind it.

Handy constants:
- `F.STAND = 0.505`: the pelvis height of a relaxed stand.
- `F.ANKLE = 0.042`: the ankle height of a flat foot.
- `F.LEG = 0.47`: hip to ankle, straight.
- `F.HAND = 0.0224`: the fist sits this far past the wrist.

**Prop and joint names.** Use these to put a prop on the body: `'handR'`, `'wristL'`, `'elR'`, `'shL'`, `'hipR'`, `'kneeL'`, `'ankleR'`, `'heelL'`, `'ballR'`, `'toeL'`, `'head'`, `'neck'`, `'pelvis'`, `'waist'`.

## 3. The pose format

A pose is a plain object. Start from `F.stand()` or `F.base()` and set what you need; missing fields take the neutral values.

| field | meaning (radians, units) |
|---|---|
| `root {x, y, z}` | the pelvis offset from the anchor: forward, up, right |
| `root.yaw` | the whole body's facing on the floor, + turns right, unlimited (2 pi = a full turn). See 6.1 |
| `ground` | `'auto'`: `root.y` is a lift; the lowest sole is put on the floor. `'fixed'`: `root.y` is the pelvis height. Use `'fixed'` with IK feet (`F.stand` does) |
| `hips {yaw, roll}` | yaw + turns right; roll + drops the right hip |
| `spine {lean, bend, twist, side}` | lean + tips the trunk forward (lower spine); bend + hunches the upper spine more; twist + turns the chest right of the hips; side + bends toward the right |
| `breath`, `shrug` | 0..1: the chest fills; the shoulders hike up |
| `head {nod, turn, tilt}` | nod + = chin down; turn + = looks right; tilt + = right ear down |
| `armL`, `armR` | `{swing, spread, bend, ik, w, from, elbow, hand}`: see 3.1 and 3.2 |
| `legL`, `legR` | `{swing, spread, bend, foot, toe, yaw, ik, w, from, knee}`: see 3.1 and 3.3 |
| `props` | `[ ... ]` things held or nearby, drawn depth-sorted with the body (section 7) |
| `meta` | anything a scene might want (the juggle puts its balls here; `F.pose` adds `move, u, cycle`) |

### 3.1 Limb angles (FK)

- **`swing`** is the pitch from hanging straight down, in the body's yaw:
  - 0 = down; + = forward and up (pi/2 = straight forward, pi = straight up); - = back.
  - The spine's lean does not carry it: an arm with swing 0 hangs straight down however far the trunk leans. That is how a lifter's arms hang to the bar.
- **`spread`** is out to the side (pi/2 = straight out).
- **`bend`** is the elbow or knee, from 0 (straight). It is never negative:
  - an elbow folds the forearm forward and up (the way the swing turns);
  - a knee folds the shin back.
- **`foot`** is the foot's pitch: + = toes down (heel up), - = toes up. **`toe`** is the toes turned out.

### 3.2 Arms (FK or IK)

`ik: [x, y, z]` sets a **wrist** target; the fist is `F.HAND` past it along the forearm.
- `w` (0..1) blends from the FK arm to the target. It fades cleanly: the elbow lands on the FK elbow as `w` goes to 0.
- `from` sets the target's frame:
  - `'chest'` (the default for arms): the neck base, turned with the chest's yaw, not its lean;
  - `'hip'`: the pelvis, turned with the hips;
  - `'floor'`: absolute.
- `elbow: [x, y, z]` is the direction the elbow should point, in the chest's yaw frame. The default is back, down and out.
- `hand`: `'fist'`, `'open'` (a flat mitten), `'point'` (one finger along the forearm), `'thumb'` (a fist with the
  thumb up) or `'thumbdown'`.
  - The thumb stands square to the forearm, toward world up (or down). With the forearm upright, it points forward.
  - So for a thumbs up, hold the forearm level or angled forward.
  - Hand shapes don't blend: a shape switches at once, so switch while the hand moves fast or is out of sight.
- `fingers: [x, y, z]` (added 2026-12-04) is the way an `'open'` or `'point'` hand's fingers point, in the chest's yaw
  frame (x forward, y up, z right).
  - The wrist bends toward it, at most about 80 degrees from the forearm. Without it, the fingers run along the forearm.
  - A "stop" hand with the arm out in front: `fingers: [0, 1, 0]` (palm toward whoever is being stopped).
  - Shading the eyes: the forearm across the brow and the fingers across it.
  - A hand flat on the chest: `fingers: [0, 0.3, -1]` for the right hand.
  - `F.blend` lerps it, and `F.mirror` flips it.
- A target out of reach straightens the arm toward it. That suits pointing, but `check_moves.py` reports it as a miss, so keep the targets of a move within about 0.29 of the shoulder.

### 3.3 Legs (IK feet)

`ik: [x, y, z]` sets an **ankle** target. The default frame for legs is `'floor'`.
- A flat foot on the floor has its ankle at `y = F.ANKLE`.
- For a foot pivoting on its heel or ball, use `F.footAt(x, z, pitch, 'heel' | 'ball' | 'flat')`. It returns the ankle for a contact point at `(x, 0, z)` that stays put while the pitch changes.
- `knee: [x, y, z]` is the direction the knee should point. The default is forward and slightly out.
- A foot planted with a floor target keeps its own yaw (`toe`, or `yaw`), whatever the hips do. A hip swing never spins a planted foot.

### 3.4 Joint limits (`F.LIMITS`; FK angles are clamped to these)

| joint | range (radians) |
|---|---|
| leg swing | -1.65 .. 2.1 (wide on purpose, for lying poses: 6.2) |
| leg spread | -0.3 .. 0.9 |
| knee | 0 .. 2.5 |
| foot | -0.6 .. 1.2 |
| toe | -0.6 .. 0.8 |
| arm swing | -1.3 .. 3.3 |
| arm spread | -0.4 .. 1.75 |
| elbow | 0 .. 2.6 |
| lean | -1.6 .. 1.6 (wide on purpose, for lying poses: 6.2) |
| bend | -0.5 .. 0.9 |
| twist | -1.1 .. 1.1 |
| side | -0.5 .. 0.5 |
| hip yaw | -1.2 .. 1.2 |
| hip roll | -0.3 .. 0.3 |
| nod | -0.7 .. 0.8 |
| turn | -1.3 .. 1.3 |
| tilt | -0.45 .. 0.45 |

IK limbs always bend the right way:
- knees toward their `knee` hint;
- elbows toward their `elbow` hint.

A wrong hint can still put an elbow where no shoulder can turn it. `check_moves.py` flags that as `elbW`.

### 3.5 What the solver gives you

`F.solve(pose, style)` (alias `F.joints`) is pure and cheap. A move may call it to aim a hand at its own shoulder, to hang a bar from straight arms, or to put a prop on a joint. `deadlift.js`, `hammer.js` and `bow.js` do. `R.armX.miss` and `R.legX.miss` tell how far a target was out of reach.

### 3.6 Blends

`F.blend(a, b, t)`:
- lerps every number;
- weights two IK targets by their weights, so a target that appears with w = 0 doesn't pull the blend;
- turns a leg's own `yaw` the short way round: the foot's whole turn, with `toe` folded in. A side without a `yaw` counts
  as the turn the solver gives it;
- blends elbow and knee hints against the solver's defaults, so a blend ends exactly on b (since 2026-12-04);
- fades an IK target present on one side only by its weight;
- resolves targets in different frames, and 'auto' against 'fixed' ground, through the solver;
- takes props and hand shapes from `a` below t = 0.5, else from `b`.

Use it for transitions, for example walk -> freeze over 0.15 s.

## 4. A move file

```js
/* scenes/musicvideo/moves/<name>.js [FIGURE move, date]: WHAT IT IS. Where it came from; what each part of the cycle does;
   its opts. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('<name>', {
    about: 'one line for the reel (under 80 characters)',
    beats: 2,            // one cycle lasts this many beats when locked to the music
    accent: [0.5],       // the phases where its hits land; make them multiples of 1/beats so they fall on beats
    views: ['3q', 'side'],   // the views it reads best in (the reel shows side and three-quarter regardless)
    travel: 0,           // units forward per cycle (a number or (opts) => number); 0 = in place
    hold: null,          // for a reaction that loops (act -> hold -> return): [a, b], the phases it is fully held
    pose(u, o) {         // u = 0..1 within the cycle; o = the opts plus o.cycle, o.phase
      const p = F.stand();
      // ... set fields from u (and o.seed for per-figure variety, o.t for life when the phase is held)
      return p;
    },
  });
})();
```

Then add `'<name>.js'` to `FIGURE.MOVE_FILES` in `moves/index.js`, below the line that says so.

**Loops.**
- A loop move must give the same pose at `u = 1` as at `u = 0`. Use periodic functions: `sin(TAU * k * u)` with whole k, `U.pulse`, `U.dip`, `U.loopNoise`, `U.track` with matching first and last keys.
- A decaying `exp(-v)` restarts with a jump: use `U.pulse(v, c, w)` for kicks.
- One-shot reactions (freeze, flinch, stepaside) loop as act -> hold -> return, and declare `hold`. A scene that wants the reaction to stay clamps the phase inside `hold` and passes `opts.t` (seconds) so tremble and breath keep moving.

**Helpers in `F.U`:**
- `clamp`, `lerp`, `seg(t, a, b)`, `smooth`, `ease.{in, out, inOut, in2, out2, sine}`, `fract`;
- `bump(x, c, w)`; `pulse(u, c, w)`: the same bump on a loop;
- `dip(u, k)`: 1 at the bottom ON each of k beats a cycle, 0 between;
- `beatDecay(u, k, fall)`: an instant hit on each beat (a jump at the beat: for flashes, not joints);
- `loopNoise(u, k, seed)`: smooth wobble that loops;
- `track(keys, u, field)`: looping keyframes, each key `{u, ...fields, stop, hit}`; `stop` = rest there, `hit` = arrive fast and stop dead;
- `hash`, `noise`, colours `mix(a, b, t)` / `rgba(hex, a)`;
- `v` vectors: `add, sub, mul, addk, dot, cross, len, norm, lerp, rotY, rot`.

**Starting poses:**
- `F.stand({width, stagger, toe, dip, x, z})`: both feet planted flat (IK), ground `'fixed'`, the pelvis at `F.STAND - dip`.
- `F.base()`: everything neutral, FK.
- `F.mirror(pose)`: the same pose done with the other hand.

## 5. Locking to the beat

- `F.beatPos(b)` is the continuous beat count: `b.beat.i + b.beat.phase`. It works with the AP context `b`, or `{t, bpm, t0}` for a steady clock (`F.clock(t, bpm, t0)`).
- `F.sync(b, move, {beats, offset, bar})` is `(beatPos - downbeat) / beats + offset`:
  - phase 0 falls on a bar's first beat, and a cycle lasts `beats` beats;
  - `opts.beats` overrides the move's own;
  - `offset` is in cycles: a crowd member's own phase;
  - `bar: false` counts from beat 0 instead of the bar.
- So an accent at phase `a` lands `a * beats` beats after a downbeat. Pick `a` as a multiple of `1 / beats`:
  - the deadlift locks out at 0 (beat 1);
  - the clap is at 0.5 of a 2-beat cycle (beats 2 and 4).
- Between beats the phase runs evenly through each beat, so it follows the measured grid, not a fixed tempo.
- To draw something ON an accent (a ring, a flash), find the time since it: `fract(phase - a) * beats * beatPeriod`. The reel does this.

## 6. Planting feet (no sliding, ever)

1. A planted foot has a floor-frame target that does not move. Feet move only while they are in the air.
2. To roll a foot, keep its contact fixed and change the pitch with `F.footAt(x, z, pitch, 'heel' | 'ball')`. The heel or ball stays exactly put while the ankle rises. Past 0.15 of pitch the toes bend at the ball, so they stay on the floor.
3. Lift and land with easing: zero speed at lift-off and at touch-down (`U.ease.inOut` on x and z, `sin(pi w)^1.5` on y). A foot that lands still never skids.
4. Keep every planted ankle within reach: the hip-to-ankle distance must stay under `F.LEG` (0.47).
   - With feet wide or far ahead, lower the pelvis.
   - The walk keeps the pelvis at 0.482..0.508; the hammer's wide stance at `F.STAND - 0.015`.
   - An out-of-reach foot comes off its spot: that is a slide.
5. **Travelling moves** (walk, run) describe one cycle with `root.x` going 0 -> `travel`. `F.pose` adds `cycle * travel` to `root.x`, to floor-frame targets and to floor-frame props, so footfalls line up across cycles.
   - Draw them with `view.follow: true` to keep the figure in place, and scroll the scene's floor by `F.travel(pose)` (`root.x`, in units) times `view.h`.
   - `opts.inPlace: true` leaves the travel out.

### 6.1 Turning: `root.yaw` (added by Claude, 2026-12-04)

`root.yaw` turns the whole body on the floor: + turns right, with no limit (2 pi is a full turn).
- **What turns with it:** the hips, chest, head and FK limbs, and the 'hip' and 'chest' frames.
- **What stays:** floor-frame targets stay where they are on the floor.
- **Planted feet:** a planted foot with no `yaw` of its own faces `root.yaw`. A foot that pivots sets its own `yaw`.
- `hips.yaw`, `spine.twist` and `head.turn` still turn the parts relative to it, within their limits.

**Rules for a turn:**
1. **A pivoting foot.**
   - Its contact never moves: `p.legR.ik = F.footAt(x, z, pitch, 'ball' | 'heel', yaw)` with `p.legR.yaw = yaw`.
   - The ball (or heel) stays exactly put while the foot turns and the heel rises.
2. **The pelvis follows the support.** Circle it so the supporting hip stays over the pivot. Otherwise the leg runs out
   of reach part-way round. `spin.js` does it with `spinRoot(yaw)`.
3. **A lifted foot.** Make it FK (`w` 0) or a 'hip'-frame target, so it turns with the body. Lift it before the turn
   starts and put it down after it stops: eased `w`, as in 6.3.
4. **To stand facing another way:** use `F.stand({yaw})`. The stance turns with it, and the feet face that way.
5. **Blending:** `F.blend` turns `root.yaw` the short way round. A cycle that ends at `yaw = 2 pi` loops cleanly to 0,
   because the positions are the same.
6. **Spotting** (for spins): the head holds on the front as long as `head.turn` allows, whips round fast, and finds the
   front again. Copy `spot()` from `spin.js`.

`moves/spin.js` is the worked example: the prep, the spin on the ball, the spot and the landing ON beat 4. With
`opts.dir = -1` it is mirrored (left foot, turning left), and `opts.turns = 2` gives a double.

**For a stepping turn** (turn around, an about-face, pacing that turns at each end):
- Turn `root.yaw` in steps.
- Each foot lifts and lands at its `F.stand({yaw: y_k})` spot for that step's yaw, with its own `yaw` set to `y_k`
  while it is planted.
- Only one foot moves at a time, and the pelvis eases between stances.

### 6.2 Lying poses (lean and leg swing are wide enough since 2026-12-04)
- **Face down** (push-up, plank, crawl, swim):
  - `spine.lean` about 1.5;
  - `ground: 'fixed'` with a low `root.y`;
  - the hands as floor-frame arm targets under the shoulders (`from: 'floor'`);
  - the toes on their balls behind (`F.footAt(x, z, pitch ~1.1, 'ball')`).
  - FK legs swing back to about -1.57 (for swimming, with no floor contact).
  - The head nods up (`head.nod` about -0.5) to look forward.
- **On the back** (sit-up, lying down):
  - `spine.lean` about -1.5, with the pelvis just above the floor (`root.y` about 0.1);
  - the legs swing forward (about 1.4) or bend with the feet planted (IK).
  - The trunk's thickness is about 0.07, so keep the back at that height above the floor.
- Check that the hands and feet stay within reach (`miss`), and nothing sinks under the floor (`below`).

### 6.3 Lifting and landing a foot cleanly
A foot leaves the floor by easing its IK weight `w` from 1 to 0 (towards an FK or 'hip' pose), and lands by easing it
back to 1 onto a fixed target. With `U.smooth`, the foot has zero speed at lift-off and at touch-down.

## 7. Hands, props and the look of props

Props are items in `pose.props`.
- **Points** are `[x, y, z]` in the item's `frame` (`'floor'` default, `'hip'`, `'chest'`), a joint name (`'handR'`), or `[joint, [dx, dy, dz]]` (an offset in floor axes).
- **Directions** (`axis`, `up`, `right`, `fwd`, `face`, `neck`) turn with the item's frame.
- **Types** (`F.PROPS`):

| type | fields | used by |
|---|---|---|
| `ball` | `at, r, col, hi` | juggle |
| `bar` / `stick` | `a, b, r, col, taper, shine` | the barbell, a pen, a handle |
| `plate` | `at, axis, r, col, th, ring` | lifting plates, any disc that turns with the view |
| `block` | `at, axis, len, r, col, face` | the hammer's head |
| `dumbbell` | `at, axis, len, r, col` | one item (curls uses plates and a bar instead, so each sorts by depth) |
| `book` | `at, right, up, w, h, ink, inkL, flip, rows, col, page, inkCol` | write; `F.bookRow(it, page, row, s)` gives a pen point on a row |
| `bow` | `grip, up, fwd, len, string, col, stringCol` | bow |
| `arrow` | `tail, tip, col, fletch` | bow |
| `guitar` | `at, face, neck, len, col` | guitar |
| `box` | `at, size [x, height, z], yaw, col, top` | a seat, a desk, a keyboard |
| `glow` | `at, r, col, a` | an additive light |

- **Depth.** Every item is sorted with the body by its points' depth. `depth` adds a bias: + = farther. A seat under a sitting figure takes about +0.08.
- **Rim.** `rim: false` keeps an item out of the rim light. Plates, blocks, balls and boxes are in it by default.
- **Hands on props.** IK places the wrist. For a fist on a handle, aim the wrist `F.HAND` back from the grip point toward the shoulder:

  ```js
  V.addk(fist, V.norm(V.sub(R0.armL.sh, fist)), F.HAND)
  ```

- **A new prop type** (it can live in your move file): `F.PROPS.mytype = { pts: ['at', 'tip'], draw(ctx, it, X, pass) {...} }`. `pts` names its point fields, so they are resolved, sorted and carried with travel.
  - `X.p(point)` gives `[x, y, depth]` on screen; `X.p.dir(v)` gives a screen direction; `X.px` is px per unit; `X.S` is the style; `X.ro` is the rim offset.
  - `pass` is `'rim'` (add the silhouette, offset by `X.ro`, to the current path; no fill) or `'fill'`.
  - Draw in the rich flat look: a lit fill over a darker crescent away from `X.S.light`, saturated colour, rounded ends, no outlines.

### Library-piece props (movers integration)

A prop can be:

```js
{piece:'objMug', o:{}, at:'handR', grip:'main', angle:0, dx:0, dy:0,
 frame:'floor', depth:0, rim:true}
```

- `piece`: loaded EXPLAIN API name; no move-private painter registration is needed.
- `o`: options passed to that piece (default `{}`); ordinary build, state, colour and parts options remain available.
- `at`: attachment point, default `handR`; accepts a joint name, `[x,y,z]`, or `[joint,[dx,dy,dz]]`.
- `grip`: metadata grip name, default `main`.
- `angle`: additional projected hand/finger rotation in radians, default 0.
- `dx`, `dy`: screen-right/down offsets in FIGURE units, default 0; multiplied by `X.px` before rotation.
- `frame`: frame for coordinate points and source directions: `floor` (default), `hip`, or `chest`.
- `depth`: optional sort bias; negative is nearer. Mapped geometry uses its own bias unless this field overrides it.
- `rim`: optional mapped-source silhouette switch; `false` excludes it. Default preserves the source's rim eligibility.

For the ordinary grip form, the piece must expose finite positive `meta.metres:[width,height]`,
finite `meta.upright`, and `meta.grips:{name:[x,y],...}`. One FIGURE unit is **1.75 metres**;
100 piece-local units equal one metre. FIGURE translates to the projected attachment, rotates by its
projected hand/finger direction plus `angle`, and calls:

```js
const s = X.px / 175;
piece.draw(ctx, {ox:-gx*s, oy:-gy*s, s}, o);
```

Other attachments use the projected forward direction. `upright` describes intrinsic orientation and is
not added to the hand rotation. Ordinary pieces own their lighting and silhouette; their depth is the
attachment's projected depth plus `depth`.

#### Exact objects-pack components

For a `same` row in `explain/pieces/objects/MAP.json`, preserve each original component as a separate prop:

```js
// drinkcoffee:0 -> object/body. These are LIVE source fields, not MAP's reference-phase numbers.
{piece:'objMug', at:'handR', o:{
  component:'body',
  geometry:{body:{type:'cup', at, up, depth:-.025}}
}}
```

`o.component` is the MAP part without `object/`. `o.geometry` maps that component to the complete original
source item, including live positions, directions, colours, dimensions, frame and depth. FIGURE resolves
its points and directions against the solved rig, uses the original mean-point depth and component order,
and passes its exact projector, view, style and rim offset to the piece. The source item owns placement;
`at` and `grip` do not reposition this form. `angle`, `dx` and `dy` must be omitted or zero. A missing or
unknown component fails explicitly. Source geometry is copied, never mutated.

The runtime-only `o.figure` bridge is supplied by FIGURE; moves must not author it. Its fields are
`project` (the projector function, including `dir`, `view`, `px`, and perspective `frame`), `view`,
`style`, `px`, `ro` (rim offset), and `paint` (host primitive/ornament dispatch). `o.pass` is also supplied
as `fill` or `rim`. This preserves 3D-aware source painters and perspective nested primitives without
requiring their old `F.PROPS` registrations. Default mapped painting retains the source canvas state
flow, so a prior component's stroke settings still reach later components.

Full draw preserves the old rim eligibility: ball, plate, block and box, unless `rim:false`.
A custom cup did not join the host rim before migration and still does not. The silhouette joins the
same body rim pass; no extra object outline is painted. Inner rims retain their existing prop behavior.

For a `substitute` primary row, draw the canonical object once:

```js
{piece:'objWhiteboard', at:'handR', o:{
  placement:{type:'box', at:[.24,.84,-.245], depth:.02}
}}
```

`o.placement` contains the original primary source item (or its placement fields). It places the canonical
piece's pivot at that source anchor (`at`, `grip`, `a`, `tail`, or the origin), using FIGURE's actual view.
It preserves that primary item's sort position. Omit the group's `covered-by-object` rows. Do not combine
`placement` with `component`/`geometry`; the replacement is the whole canonical object and is intentionally
different. This is the world-space counterpart of `objectKit.bind()`'s canonical placement.

`F.draw`, `F.drawLite`, and `view.project` use this contract. The affine lite path retains crowd.js's body
painter, no-shadow convention and original lack of prop rims; an internal prop thunk supplies the library
paint. The perspective lite path uses the existing lite perspective painter. Non-library poses keep the
original call path exactly. Pair inter-person overlap patches still do not model arbitrary library outlines.

Since job53, `F.mapProp(item, visit, peer)` applies a prop operation to every source item in
`o.geometry`, or to `o.placement`, and preserves the piece envelope, component order and options.
`visit(source, peerSource, pointFields)` returns the transformed source; it must copy any item it changes.
Each source uses its own `type` and `frame` (falling back to the envelope's frame). A peer matches by
component key, then source order, allowing named props to blend between different pieces or a legacy item.
`F.propItems(item)` supplies the source items for classification and contact reads; `F.propPoints(item, true)`
also knows the objects pack's multi-point source types without requiring EXPLAIN to load for pose/track checks.

Cycle travel, crowd shift/layer composition, stage placement, support mirroring, seat detection, named-prop
handoffs, `F.standFor`, pair `propN` contacts and pair overlap capsules all use this traversal. Directions,
box yaw and source frame changes retain the legacy operations. No solver or joint arithmetic changes.
Ordinary props retain the original operations and point metadata lookup. Mapped components still need
multi-cycle, composition and pair-overlap comparisons; the stationary checker alone does not establish them.

Mapped substitutions are declared visual changes; they are not identical to the original source artwork.

## 8. The look (style)

`F.style(s)` merges a style over `F.STYLE`:

| field | what it sets |
|---|---|
| `skin` | `F.SKIN` holds 8 tones, light to deep, or any `'#rrggbb'` |
| `hair`, `hairStyle` | `'none'`, `'crop'`, `'short'`, `'bun'`, `'long'`, `'curly'`, `'ponytail'` |
| `shirt`, `sleeves` | `'short'`, `'long'`, `'none'` |
| `pants`, `legs` | `'long'`, `'shorts'` |
| `shoes` | the shoe colour |
| `top` | optional: `tee` (default), `hoodie`, `jacket`, `vest`, `labcoat`, `apron`, `sweater` |
| `bottom` | optional: `pants` (default), `shorts`, `skirt`, `dress`, `overalls`; explicit values override `legs` |
| `hat` | optional: `none` (default), `cap`, `beanie`, `hardhat`, `brim` |
| `bag` | optional: `none` (default), `backpack`, `crossbody` |
| `topCol`, `top2`, `bottomCol`, `hatCol`, `bagCol` | optional `#rrggbb` wardrobe colours; main top / accent / bottom / hat / bag. Default to shirt and pants colours; vest lime, apron gold, hardhat gold. See FIGURE-WARDROBE.md. |
| `size`, `build`, `head` | `size`: the whole figure (a child about 0.7); `build`: girth 0.85 slim .. 1.25 broad; `head`: the head's scale |
| `glass` | `true` or `{brain, tint, lit, litCol, inner(ctx, x, y, r, face)}`: the see-through head with a brain in profile, as in the video. `inner` replaces the brain |
| `rim`, `rimA`, `rimW`, `light` | the rim light's colour, strength, width multiplier, and screen direction toward the light |
| `rimMode` | absent or `'outer'`: the historical outer halo; `'inner'`: a band inside each body part |
| `shade`, `far`, `cel` | what shadows mix toward; how much darker the far side is; the cel shade |
| `shadow`, `shadowCol` | the ground shadow |
| `alpha` | the whole figure's opacity |

- **`rimMode: 'inner'`** rims the torso, neck and head/hair separately; limb, hand and shoe bands follow their chain's exposed silhouette (hips join the pelvis). Each band is applied after that
  part is painted, before nearer parts cover it. The band faces normalized `light`, uses `rim` and opacity `rimA`,
  and is `0.0095 * view.h * style.size * rimW` pixels wide (`rimW: 0` disables it). Compound shapes subtract their
  shifted union, so overlapping shoe pieces and curls do not create holes in the band. It needs no offscreen canvas
  and works with either projector. The default outer mode retains its historical 1.2 px minimum and original calls.

- **Take `rim` and `shade` from the scene's palette** (the reel uses `pal.hi` and `pal.deep`), so the figure sits in the light of its world.
- **`F.LOOKS`** holds the video's figures: `lifter`, `striker`, `archer`, `walker` (glass head), `juggler`, `runner`, `writer`, `guitarist`, `curler`, `street` (glass head).
- **`F.person(seed, {palette, pants, glass, wardrobe})`** gives a varied look: skin, hair, clothes, build and size, all from the seed.
- **`F.CAST`** provides 24 role-named styles (`builder`, `scientist`, `cook`, `student`, etc.), including all eight skin tones and three children. Pass `F.CAST.name` as the style. See [FIGURE-WARDROBE.md](FIGURE-WARDROBE.md).
- **`wardrobe: true`** opts seeded people/crowds into varied garments. Omitting it retains exactly the old seeded look. Garments support both rim modes, `view.project` and `F.drawLite`; the wardrobe reel is `musicvideo-wardrobe`.
- **The rules of the look:**
  - rich flat: flat shapes with depth (cel crescent, rim light, far limbs darker, soft ground shadow);
  - saturated colour;
  - rounded ends;
  - **no faces, ever**;
  - no text on anything.

## 9. Rules

- **Pure functions.** A move's `pose(u, o)` depends only on `u` and `o`. No state between frames, no `Math.random` (use `U.hash` / `U.noise` with a seed), no `Date.now` / `performance.now`. Frames render out of order on several pages at once.
- **Offscreen canvases.** Make any offscreen canvas with `getContext('2d', {willReadFrequently: true})`. A plain `getContext('2d')` is GPU-backed and changes pixels between pages.
- **No DOM in moves.** A move never draws; it returns a pose. Props draw through `F.PROPS`.
- **Don't edit the core to make one move work.**
  - Don't edit `figure.js` for a single move. If the core needs a change, say what and why.
  - Keep move changes separate from the example video and engine code.
- **Keep it cheap.** One figure costs about 0.1-0.3 ms to draw. Keep a move's `pose` under about 0.05 ms: precompute constants at load time (`hammer.js` solves its contact angles once).

## 10. Test a move alone

**Without a browser** (Codex's sandbox can't start Chromium):
- `node tools/check_moves_node.mjs [names]` prints the same numbers as `check_moves.py`, without the draw cost.
- `--strip <name>` adds the key joints at u = 0, 0.1 .. 0.9, to read a move without seeing it.
- `node tools/solve_snapshot.mjs save|check FILE` proves a core change leaves every move's joints identical.
- `node tools/check_pairs_node.mjs [names] [--strip] [--builds 1.18,0.88]` checks the pair moves: both roles, the
  meet contacts, and arm clashes (FIGURE-PAIRS.md).

**Claude's review stills** (they need Chromium):
- `python -I scripts/musicvideo/stills_at.py --scene "musicvideo-strip&moves=a,b" 0.5 1.5` gives one still per move: 8 poses
  across one cycle, in the move's own first two `views` (`&n=12` for more poses).
- `index.html?scene=musicvideo-moves&moves=a,b` is a reel of just those moves.

```bash
# Run from the repository root.
export RENDER_ROOT=$(pwd)
python -I tools/check_moves.py clap                                      # the numbers (must say ALL MOVES PASS)
python -I scripts/musicvideo/stills_at.py --scene "musicvideo-moves&move=clap" 15.6 16.3 17.1 18.4   # stills, full size + 475 px
python -I scripts/musicvideo/check_frames.py --scene "musicvideo-moves&move=clap" 15.6 17.1 19.9      # must say ALL IDENTICAL
# Export this demo with a compatible video renderer; example output: out/clap.mp4
```

- `index.html?scene=musicvideo-moves&move=<name>` plays one move for 4 bars, side and three-quarter, from film time 15.125 s (hook 1's first downbeat). The tools take film times.
  - `&views=front,back-3q` changes the two views.
  - `&debug=1` draws the bones.
  - The floor ticks are 0.1 units apart in the figure's floor frame: a planted foot must not move against them.
  - A gold ring marks each accent as it lands: it should land on the beat dots.
- **`check_moves.py` reports, per move:**

| column | what it measures | must |
|---|---|---|
| `slide` | the most a grounded foot's contact slid between samples | < 0.003 |
| `miss` | the most a target was out of reach | < 0.002 |
| `kneeB` | samples with a knee bent backwards | 0 |
| `elbW` | samples with an elbow bent the wrong way | 0 |
| `below` | how far a sole sank into the floor | < 0.004 |
| `loop` | the seam from u = 1 to u = 0 | < 0.02 |
| `pop` | the biggest sudden change in a joint's speed | (judge) |

  - Snaps on purpose show in `pop` (a clap, a strike, a startle, a release).
  - Anything else above about 0.02 is a jump to fix.
- **Look at it:**
  - stills at full size and at 475 px wide;
  - a motion strip across one cycle (frames at `u = 0, 0.1, ..., 0.9`);
  - both views.
- **The reel.** Without `&move`, the reel shows every registered move: the core 15 first, then new moves in `moves/index.js` order. Re-render it with:

  ```bash
  # Export this demo with a compatible video renderer; example output: out/moves-reel-v2.mp4
  ```

## 11. Worked example: adding `clap`

The whole file, `scenes/musicvideo/moves/clap.js`:

```js
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('clap', {
    about: 'claps on beats 2 and 4, a small bounce on every beat',
    beats: 2,                     // one cycle lasts 2 beats
    accent: [0.5],                // the clap lands half-way: beat 2 of the pair
    views: ['3q', 'front', 'side'],
    pose(u, o) {
      const p = F.stand({ dip: 0.018 * U.dip(u, 2) });             // planted feet; the knees give ON every beat
      // together: 0 apart .. 1 hands touching. In fast (accelerating) to land ON u = 0.5, out a little slower.
      const k = u < 0.3 ? 0 : u < 0.5 ? U.ease.in2((u - 0.3) / 0.2) : u < 0.74 ? 1 - U.ease.out2((u - 0.5) / 0.24) : 0;
      const y = (o.height === undefined ? -0.11 : o.height) + 0.04 * k;
      const z = U.lerp(0.15, 0.03, k);                              // the wrists' half-gap (the fists touch at 0.03)
      p.armR.ik = [0.2 + 0.03 * k, y, z]; p.armR.elbow = [-0.3, -0.8, 0.5];   // targets in the chest frame (default)
      p.armL.ik = [0.2 + 0.03 * k, y, -z]; p.armL.elbow = [-0.3, -0.8, -0.5];
      p.spine.lean = 0.04 + 0.03 * k;
      p.head.nod = 0.06 + 0.1 * k;
      p.breath = 0.4 + 0.2 * k;
      return p;
    },
  });
})();
```

Step by step:
1. **The beat.** `beats: 2` and `accent: [0.5]`. `F.sync` puts phase 0 on a downbeat, so u = 0.5 is beat 2 and the next cycle's u = 0.5 is beat 4.
2. **The feet.** `F.stand({dip})` plants both feet (IK, ground `'fixed'`). `U.dip(u, 2)` is 1 ON each beat, so the knees give on every beat and the feet stay put.
3. **The hands.** IK targets in the chest frame: they ride with the chest when it leans. At `k = 1` the wrists are 0.06 apart and the fists (each `F.HAND` past its wrist, radius 0.03) touch. `ease.in2` makes the hands arrive at speed and stop dead ON the accent, which reads as a clap. The `elbow` hints keep the elbows down and out.
4. **The loop.** `k` is 0 at u = 0 and at u = 1; `U.dip` is periodic. So the cycle loops with no seam.
5. **Registration.** `'clap.js'` is in `moves/index.js`. `python -I tools/check_moves.py clap` prints `ALL MOVES PASS`. The reel shows it as move 15.

## 12. Coming next (for Codex): recipes the contract already supports

- **Bounce on the beat:**
  - `F.stand({dip: 0.03 * U.dip(u, k)})`;
  - the arms swing with `U.dip` too; a head nod with `U.pulse`;
  - `beats: 1` or `2`, `accent: [0]`.
- **Two-step:**
  - one side step a beat, like `stepaside.js` (copy its `arc`): right out on beat 1, left follows on 2, back on 3 and 4;
  - the pelvis shifts over the stepping foot (`root.z`); the arms counter-swing;
  - `beats: 4`.
- **Arm wave:**
  - FK arms with a phase lag per joint: for the left arm, `spread = a + b * sin(TAU * (u - lag))` and `bend = c + d * sin(TAU * (u - lag - 0.08))`;
  - the right arm continues the wave with more lag;
  - the chest `side` and `shrug` ride the crest across;
  - `beats: 4`.
- **Hype gestures:**
  - fist pumps: chest-frame targets that punch up with `U.pulse` on the beat;
  - raise the roof: `hand: 'open'`, the targets above the shoulders pushing up on 2 and 4;
  - pointing up: `hand: 'point'`.
- **Sit and stand up:**
  - a `box` seat in `props` (`depth: 0.08`); ground `'fixed'`; the feet planted ahead of the seat;
  - the pelvis travels from `F.STAND` down to the seat top + 0.12, leaning forward (lean ~0.6) half-way so the weight is over the feet;
  - a one-shot with `hold` (sit at 0.5);
  - keep the ankles within `F.LEG` of the hips (`check_moves`).
- **Point:**
  - an arm target at about 0.29 from the shoulder along the pointing direction, `hand: 'point'`;
  - the head `turn` and `nod` toward it; the other arm relaxed.
- **Wave:**
  - a raised hand (chest frame, about `[0.06, 0.2, +-0.24]`), `hand: 'open'`;
  - the target sweeping +-0.05 sideways twice a beat; the elbow hint out.
- **Talking with hands:**
  - both hands `'open'` in front of the chest;
  - small loops from `U.loopNoise` (different seeds per hand), a beat accent with `U.pulse`;
  - a head nod; `opts.seed` per figure.
- **Type:**
  - seated (above) or standing at a desk `box`, with a keyboard `box` on it;
  - `hand: 'open'`; the wrists tapping down alternately on eighths (`U.pulse(fract(u * 8), ...)`);
  - head `nod` 0.3.
- **Throw and catch:**
  - a `ball` prop on a parabola from hand to hand (like `juggle.js`): the catch on the accent, the hand target meeting the ball exactly;
  - between two figures, the scene owns the ball in the shared stage frame (`F.place`), and each figure's hand targets it.
- **Thumbs up:** `hand: 'thumb'` on an arm whose forearm is level or angled forward (chest-frame target about
  `[0.24, -0.05, 0.12]` for the right hand); a small nod and lean in.
- **Turn around** (a stepping turn, 6.1): `root.yaw` 0 -> pi over two beats in three steps. Hold, then step back
  round. Each planted foot keeps its landing `yaw`.
- **Look around:** `head.turn` and `spine.twist` sweep one way, then the other, with the hips (`hips.yaw` up to 0.5) and
  a weight shift. The feet stay planted.
- **Push-up / plank / sit-up:** see 6.2.
- **Crowd behaviours:**
  - `F.crowd(seed, n, {cols, w, d, jitter, phase, palette, glass})` gives people `{x, z, style, offset, face}`, far rows first;
  - `F.place(stageView, p.x, p.z, p.face)` gives each person's view on one shared stage (same camera); sort by `.depth`, far to near;
  - each person plays `F.pose(move, F.sync(b, move, {offset: p.offset}), {seed: p.i})`;
  - waves through a crowd: offset by position, `offset = -x / waveSpeed`;
  - about 0.2 ms a figure: 60 figures cost about 12 ms.

## 13. Where each part came from, and what is not done

| from | became |
|---|---|
| `AP.pkgA` (intro.js) | the stand and breathe -> `idle`; the walk's arm swing; `cheer`; the glass head; the street crowd -> `F.crowd`, `F.person`, `F.place`; the outro's people making way -> `stepaside` |
| `AP.v2c` (maze-print.js) | the two-bone IK -> `F.ik`; the side figure's rim and shade fold -> the look; the rep clock -> `F.sync` and `deadlift`; plates -> the `plate` prop; the shadow -> the ground shadow; the hammer swing (dopamine-meter.js) -> `hammer`; the archer (surprise-lesson.js) -> `bow` |
| `AP.pkgD` (amygdala-alarm.js) | the walker's foot cycle (stance, IK knees, bob) -> `walk`; the startle -> `freeze`, `flinch`; the side-view brain -> the glass head's brain; the silhouette rim light |
| `AP.pkgE` (draft-page.js) | the joint rig, IK and front view -> the 3D skeleton and its views; tapered limbs -> the capsules; hair styles; `legDrop` -> ground `'auto'`; the statues' writing, guitar and curls -> `write`, `guitar`, `curls`; the juggler (chunk-memory.js) -> `juggle`; the runner (repeat-grow.js) -> `run` |

**Added after the merge (Claude, 2026-12-04):**
- `root.yaw` (6.1) and `spin.js`;
- the wider lean and leg-swing limits (6.2);
- the `'thumb'` / `'thumbdown'` hands;
- the Node checker, the review strips and the snapshot tool (section 10);
- `arm.fingers` (the wrist bend, 3.2), and `F.check` failing wrong-way elbows;
- pair moves: `pair.js` and 5 moves in `pairs/`. `F.drawPair` repaints overlapping pieces, so a hug's arms wrap
  round the partner (FIGURE-PAIRS.md).
- crowds: `crowd.js` and the demo `musicvideo-crowd.js` (FIGURE-CROWDS.md);
- parallel batches: move and pair file names are registered first, and `F.load`, `F.loadPairs` and both Node checkers
  skip unwritten files (MISSING is counted only with `--strict`).

Timing note: a figure costs about 0.3 ms at 60 px tall and about 0.45 ms at 120-200 px, timed with a 1 px
`getImageData` flush (without a flush, timings read low). A crowd's far figures use `F.drawLite`, about 0.2 ms.

The 24 earlier moves were checked unchanged: joints by `solve_snapshot.mjs`, and pixels by A/B strips of the old and
new figure.js.

**Not done (yet):**
- no wrist or finger joints (hands are mitten shapes);
- no faces by design;
- no cloth or hair physics;
- the run is a jog: for a sprint, raise `step` and the lean;
- `F.person` styles are random: pick looks by hand for heroes.

## 14. FIGURE in the flat explainer library

`explain/_manifest.js` now loads FIGURE after FLAT, film, parts and motion. It loads `figure.js`, `pair.js`,
`crowd.js`, `perform.js`, `aim.js`, then both indexes. The movers loader writes each move and pair
script in index order before loading the wrappers. There is no duplicated move list in the manifest.
The core creates only `window.FIGURE` (or `globalThis.FIGURE` outside a window); all helpers extend that object.
Loading figure.js again preserves that object and its functions. Concurrent `F.load()` calls share a promise;
after the manifest, `F.load()` and `F.loadPairs()` are harmless completed loads.

```js
EXPLAIN.mover.draw(ctx, {ox:0,oy:0,s:1}, {
  move:'wavehello', x:640, y:600, height:300, cast:'student',
  t, cues:[{beat:0,at:0},{beat:3,at:TL.at('s01','hello')},{beat:8,at:6}],
  hold:{R:{piece:'myHoldablePiece',o:{},grip:'main',angle:0}}
});
```

`EXPLAIN.mover`, `moverPair` and `moverCrowd` share the library's `draw(ctx,V,o)` placement, build, alpha,
label and part-control conventions. A mover takes a single `move`, a clip array, or a compiled `F.track`.
Use `t` seconds with `bpm` (120 default), or an explicit `beat` that takes precedence. `cues:[{beat,at}]`
maps seconds to beats using a C1 monotone cubic through the exact knots, with linear endpoint extrapolation.
Times and beats must both strictly increase; unordered cues are sorted by time, and conflicting cues throw.
One cue offsets the BPM clock. With no cues, beat is `t*bpm/60`. All three wrappers expose `.beat(o)`.

The default light and unfixed clothing colours use `FLAT.C`; cast skin/hair and fixed clothing remain intact.
`look:'figure'` preserves the FIGURE style colours. No labels are drawn unless `label` is supplied.
For a single mover, `look:[x,y]` and `point:[x,y]` use design coordinates; `{piece,id}` resolves a parts anchor.
Use `{piece:{name:'cell',V:targetView,o:targetOptions},id:'nucleus'}` for an explicitly placed target.
`point:{side:'L',target:...}` chooses the other arm. Targets lift onto a plane through the actor before aim.js runs.

The stable single-person parts are `person` and `person/head`, `person/torso`, `person/arm-L`, `person/arm-R`,
`person/hand-L`, `person/hand-R`, `person/leg-L`, `person/leg-R`, `person/foot-L`, `person/foot-R`,
`person/held-L`, `person/held-R`, `person/shadow`. Empty held slots retain their hand anchors.
Optional painter scopes isolate real body fragments, including rims and garments; the default FIGURE call
does not enter these scopes or issue additional canvas commands. No solver or move code changed.
Pair and crowd wrappers scope each person's core shadow separately and use the full body painter for editability.
Pair contact patches retain their existing clipping limitations when a part is displaced far from the actor.

The full API, examples and limitations are in [docs/movers/ASSETS-MOVERS.md](docs/movers/ASSETS-MOVERS.md).
The ten-frame showcase is `scenes/_assets-movers.js`. Command and geometry checks
do not establish rendered appearance or watched playback.
