# FIGURE-CROWDS: many people on one stage (the contract for making a crowd)

A **crowd** is many varied FIGURE people on one stage, seen by one camera, each doing a FIGURE move locked to the
music's beat: a concert crowd, a dance floor, a stadium wave, a street, a queue, a gym, a party.
Read FIGURE.md first (sections 1 to 9): everything there holds for each person. Pairs inside a crowd follow
FIGURE-PAIRS.md.

- **The library:** `scenes/musicvideo/crowd.js`, loaded after `figure.js` (and `pair.js`, for pairs). It extends
  `window.FIGURE` and changes nothing in it.
- **The demo and review scene:** `scenes/musicvideo-crowd.js`. Six crowds, 4 bars each, on the song's beat grid
  (section 9).
- **Nothing new to register:** a crowd uses the moves in `F.moves`. There are no crowd move files.

## 1. Make a crowd (what a scene does)

```js
// load once (in the scene's prepare): figure.js, pair.js, crowd.js, then the moves and pairs
await loadScript('scenes/musicvideo/figure.js'); await loadScript('scenes/musicvideo/pair.js');
await loadScript('scenes/musicvideo/crowd.js');
await FIGURE.load(); await FIGURE.loadPairs();

// build once (also in prepare): where everyone stands, what they do
const F = window.FIGURE;
const people = F.crowdLayout('audience', 21, 72, { cols: 12, z: -3.2, toward: -1, focus: [0, -8] });
F.crowdMoves(people, { bounce: 3, hype: 2, crowdjump: 1, clap: 1 }, { seed: 3 });
F.crowdRelax(people);                                       // nobody inside anybody (section 6)

// every frame
const cam = F.stageCam({ x: 640, y: 760, h: 190, tilt: 0.45, dist: 9 });   // one camera for the stage and everyone
drawMyStage(ctx, cam);                                      // floors, lights: through cam(p) (section 2)
const res = F.drawCrowd(ctx, people, b, cam, { look: { rim: pal.hi, shade: pal.deep }, lod: 200 });
// res: {drawn, culled, lite, pairs, n, order}
```

- **Build once, draw every frame.** `people` is plain data (plus a few functions for behaviours). `F.drawCrowd` never
  changes it, so frames can be drawn in any order.
- **`b`** is the AP beat context, `{t, bpm, t0}` (a steady clock), or a beat position (a number).

## 2. The stage and the camera

**The stage frame:**
- x across (+ = the default camera's right), z toward the camera (+), y up;
- FIGURE units: a person is 1 tall;
- a person's **`face`** is their heading on the stage, in radians from +x toward +z:
  - 0 = facing (or walking) right;
  - pi/2 = facing the default camera;
  - -pi/2 = facing away from it;
  - pi = facing left.

**`F.stageCam(view)`** -> `cam`, the one camera for the stage and everyone on it.

| field | what it sets |
|---|---|
| `x, y` | the screen point of the stage origin |
| `h` | px per unit at the origin's depth |
| `angle` | turns the stage: 0 = stage +x to the screen's right, +z toward the camera. A slow change is an orbit |
| `tilt` | the camera looking down (radians, about 0.1 to 0.6) |
| `dist` | the camera's distance from the origin (units). Perspective: nearer people are bigger. 0 or absent = flat, like `F.place` |

- **`cam(p)`:** a stage point `[x, y, z]` -> `[screen x, screen y, depth, scale]`. Draw floors, walls and lights
  through it, so they line up with the feet.
- **`cam.place(x, y, z, face)`:** a person's view standing there, `{x, y, h, angle, tilt, depth, k}`.
  - With perspective, `angle` and `tilt` are those of the ray to that spot.
  - So people off to the side are seen a little from the side, and near ones more from above, as through a lens.
  - `{parallax: false}` (also a `drawCrowd` option) turns that off.
- **Floor helpers in the demo scene:** `stagePoly(ctx, cam, pts)`, `pool(ctx, cam, x, z, r, col, a)` (a light pool on
  the floor), `beam(...)`. Copy them.

## 3. Layouts: `F.crowdLayout(kind, seed, n, o)`

Returns people `{i, kind, x, y, z, face, style, seed, row, col, ...}`.
- Deterministic from the seed (`F.U.hash`, never `Math.random`).
- Looks come from `F.person`: `o.palette` (shirt colours), `o.pants`, `o.glass` (the share of glass heads).
- Every kind takes `o.x`, `o.z` (where it sits) and `o.turn` (how much each face varies).
- `o.first` numbers people from there (when you join several layouts into one crowd, keep `i` unique).

| kind | what | its options (defaults) |
|---|---|---|
| `audience` | rows facing a stage or a speaker, staggered | `cols`, `rows`, `gap` 0.55 (across), `rowGap` 0.5, `toward` -1 (face -z) or +1 (face the camera), `z` = the FRONT row, `stagger` 0.5, `jitter` 0.3, `focus: [x, z]` (all turn toward it), `fan` (back rows wider) |
| `dancefloor` | loose, well spread (best-candidate points, no grid) in an ellipse (`shape: 'rect'` for a box) | `w` 6, `d` 3.5, `min` 0.6, `focus` + `turn` (else facing all ways) |
| `street` | walkers in lanes along x, wrapping round a loop; people standing by a wall | `len` 14, `x0`, `laneGap` 0.55, `lanes: [{z, dir, move, speed, n, size, opts, upper}]`, `stand: {n, z, gap, x, face}` |
| `queue` | a line, slot 0 at the front | `gap` 0.6, `face` 0 (the line faces +x and runs back toward -x), `wobble` 0.05, `turn` 0.3 |
| `gym` | a grid of stations, each with a mat `{x, z, w, d}` | `cols`, `gapX` 1.3, `gapZ` 1.2 |
| `stadium` | tiered rows, each a step farther and higher | `rows` 6, `cols`, `gap` 0.45, `rowDepth` 0.6, `rise` 0.24, `toward` +1 (face the pitch, the camera) |
| `groups` | conversation circles of 2-5 facing their middle | `sizes: [4, 3, ...]`, `radius` 0.2 (+ 0.07 a person), `w`, `d`, `min` 1.6 between centres |

- **Mix kinds.** A party is `groups` + a few pairs + a `street` lane or two of walkers through it: build each, set
  `o.first` so the `i`s differ, and `concat` them.
- `F.crowd` (figure.js) still works: `F.drawCrowd` draws anything with `x, z, face, style` and a move.
  - Its z grows away from the camera (it lists far rows first), and its `face` is a small turn from the stage's own
    facing.
  - So for a crowd facing the camera, map it: `p.z = -p.z; p.face = Math.PI / 2 + p.face`.
  - Then `F.crowdMoves` (or set `p.move`, `p.offset`) and `F.crowdRelax` as for any layout.

## 4. Behaviours: what each person does

### 4.1 Moves and phases: `F.crowdMoves(people, pool, o)`

**The pool:**
- `'bounce'`: everyone;
- `{bounce: 3, hype: 1}`: weights;
- `[['cheer', 2, {hop: 0.5}], ['bounce', 3]]`: weights with opts;
- `(p) => 'name'` or `['name', opts]`: chosen by the person, for example the front rows jump and the back rows clap.

A pair move in the pool makes that spot a pair (two people, `F.drawPair`; `p.styles` = both looks).

**The phase.** Each person gets `p.offset` (in cycles) so nobody moves in lockstep and the accents still land on the
beats:
- **a whole-beat shift** (`shift: true`): a 2-beat hype starts on the other fist, a 4-beat sway on the other side.
  Every accent still falls ON a beat.
- **a little humanizing** (`humanize: 0.06` beats each way, about a frame at 138 BPM): on the beat to the eye, not
  robotic.
- **`half: 0.3`**: that share do it at half time (twice the move's beats).
- `opts` (for everyone), `only(p)` (who to assign), `seed`.

**Gym stations** (people with a `station`): pass `cam`. Each move is turned so that camera sees it from the move's own
best view (`views[0]`: a push-up side-on, jumping jacks from the front), then its footprint is centred on the mat.

**Street lanes:** each walker gets its lane's move, and a stride that gives everyone in the lane the same speed:
- `walk` and `run` take `opts.step = speed / size`;
- moves with a fixed stride (`tiptoe`, `sneak`, `skip`) make everyone in the lane the lane's `size`.

### 4.2 Position-driven: `F.crowdWave(people, o)`

`o.dir` (default `[1, 0]`: along +x) and `o.speed` (units a beat) set how it rolls.

- **`mode: 'offset'`** (the default): each phase lags by its distance along `dir` / `speed`, so the move itself
  ripples across. Good for `crowdwave`'s sway or `cheer`'s dips. Accents land late by that lag: that is the wave.
- **`mode: 'pulse'`**, the stadium wave: a pulse `o.width` beats wide passes every `o.every` beats, reaching the first
  person at beat `o.at`, everyone farther along later. Its 0..1 drives either:
  - `o.to: {move, opts}`: each person blends from their own move toward that one and back (`p.mix`; feet stay
    planted, see 4.5). The demo: clap, bounce, nod, then `cheer` `{up: 1, hop: 0.75}` as it passes;
  - or `o.apply(w, p) -> opts`, merged into the person's own move: `cheer`'s `{up: w, hop: 0.6 w}`.
- `F.wavePulse(beat, lag, o)` is one person's pulse (for a light that follows the wave, say).

### 4.3 Layering: `F.layer(lower, upper)`

The legs, pelvis and hips of one pose under the trunk, head, arms and props of another.
- The upper body's floor-frame and hip-frame arm targets and props are re-hung on the chest, so they ride along.
- **In a crowd:** `p.upper = {move, opts}` (or a lane's `upper`): walking while texting, on the phone while queueing.

### 4.4 Moving through the crowd

- **Travellers** (`walk`, `run`, `tiptoe`, `sneak`, `skip`) are carried along their `face` by the move's own travel.
  - Their planted feet stay put on the stage. They are drawn with `follow` and the anchor moves with the pelvis, so
    perspective scales them as they go.
  - A phase offset never moves anyone, so a lane keeps its spacing.
  - `p.wrap = [x0, x1]` wraps them round on stage x. Put both ends out of shot: the jump is then never seen.
- **No collisions:** each lane has one direction and one speed, and walkers start a slot apart. Lanes are at least
  0.55 apart. People standing go outside the lanes.
- **The queue: `F.crowdQueue(people, o)`.** The line steps forward once:
  - `o.at`: the beat the front person starts to walk off (4.5);
  - then each next person, `o.ripple` (0.5) beats later, shuffles up one `o.gap` in three steps (right, left,
    right), so the stance is never split by more than half a gap;
  - their waiting move carries on above the legs (`F.layer`): phones stay in hand.

### 4.5 Clean transitions (the feet never slide)

- **`F.stepPose(t, plan)`:** feet stepping from one stance to another.
  - `plan`: `{from: F.stanceOf(pose), steps: [{foot, t0, t1, to: [x, z], yaw}], lift, arms}`.
  - A foot moves only between its `t0` and `t1`, eased in and out, so planted feet never slide or swivel.
  - The pelvis rides between the feet, low enough that both stay in reach (a soft minimum, so it never pops).
- **`F.walkFrom(t, t0, stancePose, o)`:** start walking from a standing pose.
  - Over one beat the right foot lifts and lands in FIGURE's walk at its heel strike.
  - Meanwhile the left foot rolls onto its ball and turns to the walking line round that ball, which never moves.
  - Then it is the walk itself, moved so that ball is where it was.
- **`F.mixPose(a, b, w)`:** `F.blend`, with every planted foot kept on a's spot (it may still rise with b: a hop).
- **`F.blendFeet(a, b, t)`:** `F.blend`, keeping each foot's turn. It was written when `F.blend` left out a leg's own
  `yaw` (`lookaround` plants its feet with one), so a foot would swivel. `F.blend` has kept that `yaw` since
  2026-12-04, and the two now differ by at most 1.1 mm, on partly-FK feet. Crowds keep `blendFeet` because their
  look is already approved.
- **`F.shiftPose(p, dx, dz)`:** a pose moved along its floor (root, floor targets, floor props).
- **`p.act(beat, p, b) -> {pose, follow}`** (or null: not there) replaces everything for one person. The queue's
  behaviour is built from acts; write your own the same way.

**Measured slides** (planted contact points on the stage, sampled 48 times a beat; FIGURE's limit is 0.003):
- the queue's steps and walk-off: 0.0008;
- the stadium's blends: 0.0007;
- the street: 0.0024, which is `tiptoe`'s own value at that sampling; the crowd adds nothing.

## 5. Drawing: `F.drawCrowd(ctx, people, b, stage, o)`

1. **One camera.** Each person is placed with `cam.place` (perspective, parallax) and culled when wholly out of frame.
2. **Far to near.** Everyone is sorted by depth.
   - `o.items: [{at: [x, y, z], draw(ctx, cam)}]` is scenery sorted in with the people: the stadium's tiers, rails,
     a counter in a queue.
   - People between two items have their shadows drawn after the farther item.
3. **Shadows first.** All ground shadows go under all bodies, so nobody's shadow darkens a neighbour's shoes (as
   `F.drawPair` does). They are figure.js's shadow, drawn from cached sprites.
4. **The bodies.**
   - `F.draw` for anyone `o.lod` px tall or more; below that, `F.drawLite` (the far look, below).
   - `F.drawPair` for pairs.
   - `o.debug` adds bones.

**The look:**
- `o.look`: merged over every style, for the scene's light. Take `rim` and `shade` from the palette; a stage behind
  the crowd is `light: [0, -1]`.
- `o.style(p, S, view, state) -> S`: a per-person, per-frame look.
  - Haze by depth: mix the clothes toward the haze colour with `view.depth`.
  - Backlight: the near rows mixed toward the deep colour.
  - The demo's `tint()` does both.

**The far look: `F.drawLite(ctx, pose, style, view)`.** FIGURE.draw's look at about half its cost.
- **The same:** rig, colours, far-limb shading, rim light, hair shapes (cap, bun, curls, long hair behind), and the
  face patch where the head looks (an exact two-circle lens instead of a clip).
- **What differs:**
  - the trunk is the projected cross-sections smoothed with curves, without the core's clipping;
  - limbs thinner than 5.5 px are one flat fill;
  - consecutive same-colour pieces share one fill;
  - no head gradient or hair sheen.
- `lod` defaults to 100 px. Raise it to about 200 for big crowds (section 7).

## 6. Spacing: nobody inside anybody

- **`F.footprint(move, opts, also)`:** the floor area a move reaches over a cycle, as two capsules in its own frame.
  - `body`: pelvis, trunk, head, legs, feet, shoulders.
  - `reach`: that plus the elbows and hands.
  - Travelling moves are measured from the pelvis. Pair moves give the pair's.
  - `also` adds other moves (a person's `p.mix` and `p.upper` are included automatically).
- **`F.crowdClearance(p, q)`:** how far apart two placed people are (< 0: they overlap).
  - Bodies may not touch, and no hand may reach into the other's body.
  - Hands may cross above: a crowd's raised arms.
- **`F.crowdRelax(people, o)`:** pushes apart, a little at a time, any two standing people closer than `o.margin`
  (0.02).
  - Travellers and `p.pin` stay put.
  - People on a tier or at a queue slot only slide along x.
  - Deterministic. Returns `{moved, worst}`: if `moved` is large, the layout is too tight for its moves. Widen it
    (the stadium needs `gap` 0.53 with `cheer`'s arms in its footprint; at 0.48 relax shoves whole rows).
- **`F.crowdCheck(people, beats, o)`:** the exact test.
  - It solves everyone at each beat and measures capsules on the stage: bodies against bodies, arms against the
    other's body.
  - Arms against arms are left out, and so are a pair's own two people (they touch on purpose).
  - Returns `{worst, at, who, what}`. The demo's `SCENE.check(name)` runs it over a scenario's 4 bars.

**Measured** (every 1/8 beat over the 4 bars): 0 overlap in all six scenarios.

## 7. Performance

Headless Chromium, the lab's CPU-backed canvas, flushed with a 1 px readback (`getImageData`). Without the flush, canvas
timings mean nothing: drawing is deferred.

**One figure:**
- `F.draw`: about 0.3 ms at 60 px tall, 0.45 at 120-200 px, 0.6 at 300 px. Most of it is fixed: 4 clips, about 41
  fills, the trunk's smoothed outline, gradients and the rim union.
- `F.drawLite`: about 0.15 ms at 60 px, 0.2 at 120 px, 0.28 at 180 px. The rim union is about a third of it.
- Everything else per person (pose, solve, placing, the shadow sprites, sorting): about 0.02 ms.

**A crowd** (`F.drawCrowd`, all of it):

| scenario | people (drawn) | far look | crowd ms/frame | at full detail |
|---|---|---|---|---|
| concert | 84 (79) | all | 16.9 | 34.0 |
| stadium | 84 (84) | all | 16.2 | 34.5 |
| party | 26 (23 entries, 3 of them pairs; 21 in shot) | none | 12.8 | |
| street | 26 (17 in shot) | none | 7.8 | |
| gym | 16 | none | 7.5 | |
| queue | 9 (8) | none | 4.6 | |

- So with the far look, about 80 people fit in the 16 ms budget (0.2 ms each).
- The whole demo frame (stage, lights, crowd, label) is 11-35 ms. The concert's screen, beams and glows cost about
  18 ms on their own.

**Rules of thumb:**
- Big crowds: `lod` about 200, with most people 100-180 px tall.
- Small crowds (under 30) can stay in full detail.
- Big near figures cost the most, whatever the look.

## 8. Rules

- **Everything in FIGURE.md section 9 holds:**
  - pure functions of the beat, no `Math.random` (use `F.U.hash`), no clocks, no state kept between frames;
  - offscreen canvases with `getContext('2d', {willReadFrequently: true})` (the shadow sprites are).
- **Memo caches of pure results are fine:** footprints, the walk's first frame, the sprites. A frame never depends on
  what was drawn before it. `check_frames.py` says ALL IDENTICAL.
- **Build in `prepare`, draw in `draw`.** Layouts, moves and relaxing are setup work, not per-frame work.
- **The look:** rich flat, no faces, no text on anyone. Labels belong in a corner of a review scene.
- **No core edits for a crowd.** If FIGURE's core would help, say what and why (section 10).

## 9. The demo scene and testing

`index.html?scene=musicvideo-crowd`: six crowds, 4 bars each, from film time 15.125 s (hook 1's first downbeat),
about 42 s:

| scenario | film time (all six) | what it shows |
|---|---|---|
| `concert` | 15.12-22.07 | 84 people from behind a lit stage; bounce, hype, crowdjump, crowdwave (in step, a ripple across), phonesway, clap, fistpump, each on its own beat shift; a band on stage; backlit with haze |
| `stadium` | 22.07-29.01 | 84 people on six tiers clapping, bouncing, nodding; a pulse rolls across twice and each blends into cheer (arms up, a hop); a light follows it |
| `street` | 29.01-35.97 | 26 people: lanes both ways (walk, walking while texting, tiptoe, sneak, run), wrapping out of shot; texting, phonecall and leanwall by the wall |
| `queue` | 35.97-42.92 | 9 people waiting their own way; the front walks off (`walkFrom`), the line shuffles up in a ripple |
| `gym` | 42.92-49.87 | 16 stations, each move turned to its best view on its mat; the camera orbits |
| `party` | 49.87-56.83 | 26 people: 16 in conversation circles, a handshake, a high five and a hug (pairs), 4 walkers passing |

**Options:**
- `&scenario=street`: one alone, 4 bars from 15.125.
- `&labels=0`: no labels.
- `&debug=1`: bones.
- `&lod=N`: the far look below N px (0: all full detail).

`SCENE.info().test.from` is 15.125, so the tools take film times.

**Test hooks** (for timing and checks; they never change a frame):
- `SCENE.bench(name, frame, lod)`: draws only that frame's crowd.
- `SCENE.check(name, step)`: runs `F.crowdCheck` over the scenario.

```bash
# Run from the repository root.
export RENDER_ROOT=$(pwd)
OUT=out/crowds/mine
python -I scripts/musicvideo/stills_at.py --out $OUT --scene "musicvideo-crowd&scenario=concert" 16.3 18.6   # full size + 475 px
python -I scripts/musicvideo/check_frames.py --scene musicvideo-crowd 16.9 23.5 30.6 37.9 44.4 51.7         # must say ALL IDENTICAL
# Export this demo with a compatible video renderer; example output: out/crowds-reel-v1.mp4
```

Use your installed Python interpreter with `-I`; resolve output paths from the repository root.

**Look at it:**
- full size and the 475 px copies;
- nobody inside anybody;
- the depth order right (nearer people over farther ones, people standing on the tier in front of the tiers behind);
- the crowd reading as a crowd doing things on the beat (the dots top right light on the beat).

**A recipe for a new scenario:**
1. Pick a layout.
2. Pick a move pool (by row or position if the front should differ from the back).
3. Add behaviours (a wave, a queue step, a layered phone).
4. `F.crowdRelax`.
5. Draw the stage through `cam` before `F.drawCrowd`, foreground effects after it.
6. Check with `SCENE.check` and stills.

## 10. Not done (yet), and what the core could add

- **Crossing walkers:** walkers keep to lanes along x. Paths that cross, turn, or weave round people standing would
  need steering. `F.stepPose` and `F.walkFrom` are the pieces for a turn-and-go.
- **`p.wrap`** wraps along stage x only.
- **Stopping a walk:** `F.walkFrom` starts a walk. Its mirror (walk to a stop, as a person joins the back of the queue)
  is not written.
- **Pairs inside a crowd stand still:** a pair at a spot, turned by `face`. Walking up to each other first would be a
  new pair move.
- **The far look** has no head gradient or hair sheen, and is about 0.2 ms, not less: the CPU canvas's fill rate is the
  limit (the rim union alone is a third of it). A cheaper rim would need the core to hand out its silhouette.
- **For the core, if wanted:**
  - The figure's ground shadow is copied into crowd.js (as pair.js does): if figure.js's changes, copy it again.

## Exact projection and per-part rims

`F.drawLite(ctx, pose, style, view)` accepts `view.project(p) -> [x, y, depth]` and `style.rimMode: 'inner'`, with
FIGURE.md's floor-frame contract and width rules. Its perspective route shares the full renderer's physical outlines
and head artwork, omits the ground shadow and drops subpixel limb cel insets. The historical affine LOD path is unchanged.

`F.stageCam({h, project})` treats the callback as a **stage-frame** camera. Its `.place(x, y, z, face, options)` returns
a person-local `project`, composing the stage translation, heading, `options.size` and (when `options.follow` is true)
`options.root.x/z`. `drawCrowd` supplies those options from `crowdState`; both the body and `shadowEntry` retain that
callback. A supplied camera function with `.place` can instead return its own per-person projector. `h` remains the
nominal pixel scale used for LOD and line/rim widths; a custom `.place` may choose it per person.

Perspective floor shadows are projected floor-plane rings; affine sprite shadows retain their original calls.
Pair-local view placement composes `project` through `F.place`. Pair intersection patches remain the existing pair
module's algorithm. `debugProject` passes through to drawn people when supplied by the stage camera.
