# FIGURE-PERFORM: one figure, a whole performance (the contract for writing a performance)

A **performance** is one FIGURE person doing many things in a row, locked to the music's beat: walk in, stop on a mark,
pick something up, carry it, react, turn to face someone, high-five them, sit down. A **track** strings FIGURE's moves
into that performance. Every handoff is smooth, and the feet never slide.
Read FIGURE.md first (sections 1 to 9: everything there holds for each move), and FIGURE-CROWDS.md sections 1 and 2 (the
stage and the camera).

- **The library:** `scenes/musicvideo/perform.js`, loaded after `figure.js`, `pair.js` and `crowd.js`. It extends
  `window.FIGURE` and changes nothing in it.
- **The demo:** `scenes/musicvideo-perform.js`. A 16-bar story with two tracks and a crowd (section 8).
- **The checker:** `node tools/check_track_node.mjs` (plain Node, no browser: section 7).
- **The stress test:** `node tools/stress_tracks.mjs`: random chains of the whole move library (section 11), and its
  reel `scenes/musicvideo-stress.js`.
- **Nothing new to register:** a track plays the moves in `F.moves` and the pair moves of FIGURE-PAIRS.md.

## 1. Write a performance (what a scene does)

```js
// load once (in the scene's prepare): figure.js, pair.js, crowd.js, perform.js, then the moves and pairs
await loadScript('scenes/musicvideo/figure.js'); await loadScript('scenes/musicvideo/pair.js');
await loadScript('scenes/musicvideo/crowd.js'); await loadScript('scenes/musicvideo/perform.js');
await FIGURE.load(); await FIGURE.loadPairs();

// build once (also in prepare): the props, then each track
const F = window.FIGURE, b0 = 34;                       // b0: the beat (F.beatPos) the performance counts from
const props = F.stageProps({ box: { type: 'box', at: [-1.2, 0.125, 0.12], size: [0.24, 0.25, 0.28], col: '#e0874e', top: '#ffbd7a' } });
const worker = F.track([
  { walkTo: F.standFor('pickup', [-1.2, 0.12], 0), face: 0, name: 'walk in' },   // walk to the box and stop, facing it
  { move: 'pickup', to: 0.5, take: 'box' },                                       // squat, lift: now he holds it
  { walkTo: [0.61, -0.05], face: 0, speed: 0.27 },                                // carries it (it stays in his hands)
  { move: 'pickup', from: 0.5, to: 1, put: 'box' },                               // sets it down: it belongs to the stage
  { move: 'sigh' },
  { turnTo: Math.PI },                                                            // a stepping turn: face back west
  { pair: 'highfive', role: 'a', at: 36 },                                        // the friend's track plays role 'b' at 36
], { at: b0, downbeat: T.downbeat_phase, spb: T.beat_period, start: { at: [-3.9, 0.12], face: 0 }, props, name: 'worker' });

// every frame: a track is a crowd person, drawn with everyone else through one camera
const cam = F.stageCam({ x: 640, y: 552, h: 226, tilt: 0.3, dist: 11 });
props.shadows(ctx, cam, bp, look);                       // the props' contact shadows (held ones too)
F.drawCrowd(ctx, crowd.concat([worker.person(myLook)]), b, cam, { look, items: props.items(bp, look) });
```

- **The stage frame** is crowd.js's (FIGURE-CROWDS 2): x across, z toward the camera, y up. A heading is radians from +x
  toward +z: 0 = facing right, pi/2 = facing the camera.
- **A track's poses are in that frame.** The figure's floor frame IS the stage, and its heading is `root.yaw`.
  - So a planted foot is a fixed stage point.
  - `F.placePose(pose, [x, z], face)` puts any move's pose (its own floor frame) on the stage.
- **`track.pose(beat)`:** the pose at a beat position (`F.beatPos(b)`, the song's measured grid). A pure function: frames
  may be drawn in any order.
- **`track.state(beat)`:** `{pose, at, follow, seg, clip, blending}`. Draw it with `F.draw(ctx, pose, style,
  cam.place(...))` and `follow: true`, or let `F.drawCrowd` do it.
- **`track.person(style, extra)`:** a person for `F.drawCrowd` and `F.crowdCheck` (an `act`). It is `travel` and `pin`,
  so `F.crowdRelax` leaves it alone.
- **`track.segs`, `track.timeline()`, `track.marks`, `track.end`, `track.warnings`:** what it compiled to, for checks and
  debug views.

**Track options** (`F.track(clips, o)`):

| option | what it sets |
|---|---|
| `at` | the beat the track starts. Every clip's `at` counts from it |
| `downbeat` | `F.downbeat(b)`: which beats start bars (`on: 'bar'`, `sync`) |
| `start` | `{at: [x, z], face, holding: [prop names]}`: where it stands before its first clip |
| `props` | an `F.stageProps` registry (section 5) |
| `seed` | the moves' `opts.seed` (variety) |
| `spb` | seconds a beat: moves that breathe on `opts.t` while held get `t = beat * spb` |
| `size` | the person's `style.size`: stage units are divided by it (pairs and shared props want 1) |
| `dress(pose, R, beat)` | props worn every frame, from the solved rig: the demo's hard hat (`at: R.head`, `up: R.headUp`) |
| `name`, `id` | for reports, and `person().i` |

## 2. Clips

A track is a list of clips. Each starts when the one before ends (on a whole beat), unless it says otherwise.

| clip | what it does | its fields |
|---|---|---|
| `{move}` | plays a move, placed where the figure stands, facing its heading | `beats`, `bars` or `cycles` (the length; default one cycle), `from`, `to`, `lead`, `sync`, `offset`, `opts`, `mirror`, `end: 'hold'`, `face`, `mark`, `take`, `put`, `with`, `prop`, `upper` |
| `{pair, role}` | one person's half of a pair move (FIGURE-PAIRS.md); another track plays the other role | as a move. `role: 'a'` (default) or `'b'` |
| `{walkTo: [x, z]}` | walks to a mark and stops on it (section 4) | `face` (the heading to stop with; default the way it walked), `speed` (step length a beat: 0.28), `cadence` (beats a step: 1), `width`, `leadFoot`, `upper` |
| `{move: gait, to: [x, z]}` | plans a supported travelling gait to a mark and closes its feet (section 4) | `face`, `cadence`, `width`, `leadFoot`, `opts`, `mirror`, optional `beats` / `bars` / `cycles`, `upper`, named props |
| `{stepTo: [x, z]}` | shuffles there in flat steps (a step back to a seat) | `face` |
| `{turnTo: heading}` | a stepping turn on the spot. `turnTo: [x, z]` turns to face a point | `dir: +1 / -1` (force the way round) |
| `{hold: beats}` | stands as it is, breathing | |
| `{idle: beats}` | FIGURE's `idle` | |

**Every clip also takes:**
- `at`: the beat (from the track's `at`) it may not start before. If the clips before end later, it starts late and the
  track warns.
- `on`: `'bar'` (the next downbeat), `'beat'` (the default: the next whole beat), `false` (right away).
- `blend`: the beats it blends in over (section 3; `F.PERFORM.blend`, 0.75).
- `name`: a label for debug views and reports.

**The gap before a late clip** is a wait: the pose it ended on, alive (it breathes, the head drifts a little).

**A move's phase:**
- **Phase 0 falls on the clip's first beat.** So a move's accent at phase a lands `a * beats` beats in: ON a beat, as in
  FIGURE.md 5.
- `from`: start at another phase. `lead: n` is `from: -n / beats`: the move's phase 0 lands n beats in, its anticipation
  before it. `celebrate` with `from: -0.25` crouches and jumps ON the clip's second beat.
- `to`: stop at that phase and hold it (for a one-shot with `hold`: `pickup` `to: 0.5` stands holding the box). A clip
  with `to` and `beats` holds the rest of its beats.
  - It lands on that phase exactly at its end, at rest: over its last beat its time runs up to a third faster, then
    slows to a stop ON the beat. Its accents before that last beat are untouched.
- `sync: true`: the phase comes from the bar grid, as in `F.sync` (with `offset`), not from the clip's start.
- `opts.beats`: a cycle's length in beats, as for `F.sync`.
- After its end, a looping clip carries on while the next one blends in, slowing to a stop (section 3). A clip with
  `to` (or `end: 'hold'`) is already still.

**Where a move is placed:**
- **The figure's place:** a move is placed where the figure stands, facing its heading. A `walkTo` or `stepTo` sets
  both; a `turnTo` sets the heading.
- **`face`:** a move with its own `face` turns there first (a `turnTo`, inserted).
- **`mark: [x, z]`:** plays the move there. The feet step there in its blend, so keep it within a step or two (as the
  demo's seat does). Farther than 0.3 warns: walk there first.
- **`mirror: true`:** the move done with the other hand (`F.mirror`).
- **Travelling moves:** supported plain clips now get planned first and last steps; array `to` chooses a stage mark.
  Numeric `to` remains a phase cut. Special supports and phase-cut clips retain explicit limits and warnings (section 4).
- **`upper: {move, opts, beats, offset, mirror}`:** another move's upper body over this one (`F.layer`), on the bar grid.
  Waving while walking; waving from a seat (the demo).


**Look and point attention (requires aim.js):** authored move/pair clips and locomotion segments
accept the following fields. Load `scenes/musicvideo/aim.js` before evaluating attention;
`perform.js` itself still works without it for clips that have no attention.

| field | value and default |
|---|---|
| `look` | target; omitted/null means no gaze overlay |
| `point` | `{ side: 'L' | 'R', target, reach?: number }`; omitted/null means no pointing |
| `aimEase` | fade-in/out duration in beats, default `0.5`; `0` is a hard cut; negative values clamp to zero |
| `aimWeight` | overall gaze/point weight, default `1`, clamped to 0..1 |
| `aimBody` | permitted chest participation in gaze, default `1`, clamped to 0..1; `0` locks the chest |

A target is a finite stage/world `[x, y, z]`, a pure `beat => [x, y, z]` callback, or a string
key in `F.track(clips, { targets: { name: pointOrCallback } })`. Names resolve once to a point or
callback, not to another name. Callbacks receive the absolute beat passed to `track.pose(beat)`,
including the track's `at` offset. Coordinates are divided by the observer's `track.size`
internally. Point `reach` defaults to `0.95` and clamps to 0.35..0.999.

```js
const speaker = F.track([
  { move: 'talkhands', beats: 8, look: 'partner', aimEase: 1 },
  { move: 'idle', beats: 4, look: [1.2, 1, -0.2],
    point: { side: 'R', target: [1.2, 1, -0.2], reach: 0.9 } }
], {
  targets: {
    partner: beat => F.headTarget(listener.raw(beat)).map(v => v * listener.size)
  }
});
```

Here `listener` is another compiled track. Use its `raw()` pose for mutual gaze so target
callbacks cannot recurse through each other's aimed poses. A plain string such as `'partner'`
has no built-in meaning; the track's `targets` map defines it.

Attention runs after `raw()` transitions/layers and before `dress()`, and leaves root, hips
and legs unchanged. Each compiled segment uses its own `t0..t1` envelope: smoothstep in and out,
with overlapping ramps multiplied. Even adjacent clips sharing a target fade out and reacquire.
Positive easing has zero weight at both endpoints and after the end. `aimEase: 0` is inclusive
at the end of the selected segment, then switches off. Targets are not evaluated at zero weight;
unknown names or invalid resolved points throw when evaluated.

The exact job29 integration does not attach attention to `{hold}` segments or generated waits/
settles/bridges that lack the authored attention fields. Use `{move: 'idle', beats: n, look: ...}`
(or `{idle: n, look: ...}`) for an attentive pause. Long locomotion clips may compile into
several segments and reacquire between them. A full-weight look replaces the source head turn/nod;
reduce `aimWeight` to retain some nodding. Existing prop contacts and body collision clearance
are not constrained by attention; see [FIGURE-AIM](FIGURE-AIM.md#limits-and-diagnostics).

## 3. Transitions: how clips join

**Every clip blends in from the one before** over its `blend` (0.75 beats).
- **The clip before carries on, slowing down.** Its own time eases to a stop over the blend (it covers half a blend's
  worth of its motion), so a clip that ends moving, as a landing does, slows instead of stopping dead.
  - A leg whose foot was on the floor when it ended stays as it ended (a travelling move's feet would slide on).
  - A leg in the air carries on with the rest, slowing too.
- **The clip coming in starts from rest.** Its own time eases in over the blend: still at first, up to a third faster
  near the end, and back ON its beat when the blend ends. So a move whose feet or hands move from its first frame (a
  step at once, a stamp) doesn't set off at full speed. Walks and turns are not eased: they start from rest already.
- So nothing stops dead or starts dead at a boundary. The blend's weight is a smoothstep: it starts and ends still.
- **A wait** (or a `hold`) after a clip holds the pose that clip comes to rest in.

**How the blend works** (FIGURE.blend, and more):
- **The arms blend in joint space,** in the chest's yaw frame:
  - the upper arm turns along an arc (slerp);
  - the elbow's bend changes evenly;
  - the way the forearm folds turns from one to the other.
  - Rebuilt into an IK target and an elbow hint, that is always a real arm, in reach, exact at both ends.
  - So an IK target that appears on one side mid-blend, an FK arm against an IK one, or a hand going from the thigh to
    above the head never jumps, folds backwards or whips the elbow round.
- **Each foot keeps its turn,** blended the short way round, and **elbow and knee hints** blend against the solver's
  own defaults, so the blend's end is exactly the next clip (`F.blend` does both since 2026-12-04, section 10).
- **The knees swing along an arc** from where a's knee points to where b's does, about the hip (perform.js's `mix`), so
  a knee never cuts through the leg's line or flips.
- **Hand shapes** still switch at 0.5 (FIGURE.md 3.2).
- **Named props** move smoothly from where one clip holds them to where the next does (section 5).

**The feet:**
- **Walking and turning** (`walkTo`, `stepTo`, `turnTo`) start from the stance the figure is in. They end exactly in the
  stance the next clip starts in: they look ahead to it (when that clip starts standing). No foot ever has to adjust
  after a walk.
- **A foot through a move-to-move blend, when it doesn't step** (each rule is decided once a blend, so a foot never
  switches ways halfway, and each is exact on a at the start and on b at the end):
  1. **Followed.** A foot the clip starts on the spot the one before left it on (within 2 mm, turned the same way) is
     the clip's own foot all through the blend: its rolls, pivots and lifts are its own, from where it stands.
  2. **Rolled.** A foot on the same contact in both (its ball, or its heel) at another pitch rolls on that contact: a
     flat foot rises onto its ball where the clip stands on the balls (`charleston`), and never rotates about its ankle.
  3. **Lifted or landed.** A foot that leaves the floor goes straight up: it keeps a's spot, turn and pitch until its
     sole is clear. One coming down reaches b's before it touches.
- **A move after a move:**
  1. **Aligned.** A plain move (no `mark`, prop or partner) is placed on the feet it starts from. Its frame slides
     (under 0.08) and turns (under 0.25 rad) so its stance's centre and heading are the current ones. (`align: false`
     turns this off.)
  2. **Absorbed.** A foot within `F.PERFORM.absorb` (0.025) of the clip's own spot, and turned less than 0.02 (or 0.2,
     if the clip keeps that foot flat and still), stays where it is. The clip's foot is moved onto it for the whole clip:
     a constant offset never slides.
  3. **Stepped.** Any other foot steps:
     - one foot at a time, the bigger move first;
     - lifted and landed eased (straight up and straight down for the first and last 12%, so nothing on the floor is
       dragged or turned);
     - the weight shifting over the standing foot;
     - all down before the clip's own feet start to move (the blend lasts long enough).
     - **A settle:** if the steps don't fit before the clip moves its feet, the track inserts a `settle` first: a
       stepping turn (section 4) into the clip's starting stance, two beats.
     - A foot on its ball or heel when a walk, turn or settle starts (a dance stance) lifts from there, and the spot it
       is counted at is where it would lie flat on that contact.
- **The pelvis** is kept within the legs' reach (`F.PERFORM.reach`) while feet step, smoothly, and only where it must be.

**Postures and bridges.** `F.postureOf(pose)` says how a pose holds itself up:

| posture | what | how it is told |
|---|---|---|
| `stand` | on the feet | none of the below |
| `air` | jumping: both feet up | both feet more than 0.03 off the floor, the pelvis over 0.3 |
| `kneel` | a knee on the floor | the pelvis under 0.4, a knee under 0.1 |
| `seat` | sitting on a box or chair | the pelvis under 0.4, a box prop under it |
| `crouch` | squatting | the pelvis under 0.4, none of the above |
| `floorsit` | sitting on the floor | the pelvis under 0.2 |
| `supine`, `prone` | lying on the back, on the front | the trunk tilted over 1 rad, the chest facing up or down |

- **A clip that starts in another posture** than the figure is in gets there through a **bridge**: part of a move that
  makes that change (`F.BRIDGES`), inserted by the track, named `<move> (down)` or `<move> (up)`.

| posture | down to it (from standing) | up from it (to standing) |
|---|---|---|
| `supine` | `getup` 0.625 to 1 | `getup` 0 to 0.5 |
| `floorsit` | `getup` 0.625 to 0.906 | `getup` 0.094 to 0.5 |
| `prone` | `burpee` 0 to 0.375 | `burpee` 0.4375 to 0.6875 |
| `kneel` | `kneel` 0 to 0.25 | `kneel` 0.5 to 1 |
| `crouch` | `crouch` 0 to 0.25 | `crouch` 0.5 to 0.9 |
| `seat` | `sit` 0 to 0.25 | `sit` 0.5 to 0.75 |

- Between two other postures the track goes up, then down (a `supine` clip after a `prone` one: up from prone, down to
  supine). A clip of the same posture as the one before is blended straight in.
- **Steps only on the feet.** Feet are stepped between standing postures (`stand`, `air`), and between two `seat` or
  two `crouch` clips. Two lying or kneeling clips are aligned (pelvis and trunk line) and blended, not stepped
  (section 10).
- The bridge's own seat (`sit`'s box) is the clip's: a seated clip keeps its seat through its bridges.

**Big gestures want longer blends.** A hand from the thigh to a wave is about 0.55 units. The demo gives that clip
`blend: 1.25`. The checker's `popT` shows where a blend is fast.

**The tuning:** `F.PERFORM` (`absorb`, `yawAbsorb`, `blend`, `step`, `width`, `turnFirst`, `turnStep`, `reach`). A scene
may change it before compiling its tracks.

**Job35 floor contacts:** a same-posture floor join now inserts a separate contact-transfer prefix before the
incoming move advances. Hands and feet lift/place in sequence; knee contacts constrain the pelvis and release before
ankle travel. Burpee-up receives the same preparation. Transfer time is additional to the authored move's duration;
consult timeline().motionFrom, transfer and dismountFrom. See section 12 for limits and measurements.

## 4. Walking to a mark, turning on the spot

### Travelling clips (job30)

```js
{move: 'tiptoe', beats: 8}                 // start, travel, close into a stance in eight beats
{move: 'sneak', to: [1.2, -0.3]}          // choose a stride count and duration, arrive exactly
{move: 'run', to: [2, 0], beats: 8}       // fit a safe stride count to the requested duration
{move: 'walkback', beats: 8}              // travel behind the heading, still facing forward
```

`walkTo` keeps its existing behaviour. These clips compile as `kind: 'travel'`, with contact plans in `seg.plan.feet`.
They use the existing curve and stepping-turn machinery, with gait-specific support durations, landing pitches,
toe-off pitches, swing heights and upper-body phases. Run and sprint retain flight intervals; skip adds its support
hop; tiptoe stays on the balls between steps; sneak enters and leaves its low posture gradually on planted feet.
Tagrun has four footfalls per source cycle. The source move files are unchanged.

- **Supported:** walk, run, sprint, tiptoe, sneak, skip, walkback, tagrun, pushcart, waitertray, wheelbarrow,
  umbrella, groceries, walktext, carrybasket, carrysheet, rollbarrel, hike, carrywood.
- **Plain clips:** distance is the move's signed travel per cycle times the requested cycles. Length comes from
  `beats`, then `bars * 4`, then `cycles * opts.beats` (or the move's own cycle length). Default: one cycle.
  Allow at least four nominal footfall intervals for starting and closing; shorter requests are extended to that
  minimum. Longer requested durations are preserved for the travelling segment. Preparatory/final turns and bridges
  add time, as with `walkTo`. Check `timeline()` before assigning later absolute beats.
- **Marks:** array `to` is in stage units, respecting track `size`. Without a duration the planner chooses a stride
  count and runs at `cadence` beats per footfall (default cycle beats / footfalls). With a duration it fits the count
  into that duration, subject to the same minimum. `face` is the final heading; absent it, the figure faces along the
  route (opposite it for walkback). Plain clips' `face` turns before travelling.
- **Count and cadence:** at least three advancing footfalls and a closing step. The count also enforces a conservative
  0.27-unit mean advance bound, with extra steps for longer distances; the first/last strides are shorter. Timed clips
  can therefore use subdivisions of a beat rather than the raw move's cadence. These are adapted gaits, not exact
  replays of the source's stride lengths. More than 4096 advancing footfalls is rejected; split such trips into marks.
- **Contacts:** the first contacts are the incoming feet, including their pitch or raised position. Last contacts
  close to the next standing clip's stance, or a neutral stance. Swing translation starts after lift and ends before
  touchdown. The pelvis stays within leg reach. The segment clamps after its end, including when it is last in a track.
- **Body and props:** the source move supplies the body and props at the corresponding gait phase. Body motion eases
  at the two ends. Carried props keep their stopped pose/grip instead of disappearing during the closing step.
  Cart/wheelbarrow spokes and barrel rotation use sampled planned path distance; hiking poles have their own fixed
  opposite-foot plant/swing plans. Curved routes still have no steering model for these wheeled props.
- **Other fields:** `opts`, `mirror`, `leadFoot`, `width`, `upper`, `take`, `put`, `with` and `prop` are retained.
  `speed` is the `walkTo` control; use a gait's own options (e.g. `opts.step` for walk/run) for its nominal travel.
  `from`, numeric `to`, `lead`, `sync` and `mark` select the legacy raw clip path and warn for travelling moves;
  remove these fields to obtain a stance plan. `opts.inPlace` is an ordinary clip and does not advance track placement.
  Array `to` combined with incompatible phase/placement controls throws an explanatory error.

**Special supports (job35):** plain whole clips of scooter, skateboard, crutches and walkerframe now have
stationary mount/dismount transfers, eased travel starts/stops and parked equipment. Crawl uses sequential
hand/knee contacts and a floor entry. Array marks remain unsupported for these five; use ordinary clips.
Wheelchair still warns: the generic seated blend does not establish brakes, a safe footrest route or a supported
chair transfer. Phase cuts, sync/lead, upper overlays and named equipment need authored transfers. See section 12
for timing, numerical coverage and explicit remaining limits.

The supported gait's own contact tests do not certify every surrounding arm blend: seed 3 still has an elbow failure
on `brushhair -> tagrun`. Walktext keeps its texting/look-up cycle, but its regenerated foot plan does not reproduce
the source's exact pause timing. No visual playback review was performed (this job uses Node only).

**`walkTo`** builds its own walk: FIGURE's `walk` generalised to any path, with a start and a stop.
- **The path:** a curve leaving along the figure's heading and arriving along the heading it stops with. If the way to
  the mark is more than `F.PERFORM.turnFirst` (0.9 rad) off either heading, it turns on the spot first, or after, or both.
- **The steps:**
  - one a beat, every heel strike ON a beat (`cadence` beats a step);
  - a short first step and a shorter last one (the pattern 0.55, 0.85, 1, ..., 1, 0.85, 0.62 of `speed`, scaled to land
    exactly on the mark);
  - the feet `width` (0.065) either side of the line, each turned along it.
- **Each foot on the floor** rocks down on its heel, then rolls up onto its ball (`F.footAt`: the contact never moves).
  It rises straight up, swings, and comes straight down. Every curve starts and ends still.
- **The stop:** the last heel strike lands exactly on its spot of the next clip's stance. The other foot closes beside it,
  flat, 0.85 beats later. The walk ends one beat after its last heel strike: on a whole beat, standing still.
- **The pelvis** passes through walk.js's place at each heel strike (40% of the way from the back foot to the front), on
  a curve that starts and stops still. It has walk.js's bob and sway over the supporting foot. walk.js's upper body runs
  at the gait's phase, faded in from the stand and out to it.
- **Which foot first:** a foot that isn't flat (on its ball or heel); else the one the path turns toward; else the one
  further back; else the right (`leadFoot`).
- **A mark nearer than 0.22** is not walked to: it is a `stepTo`.

**`stepTo` and `turnTo`** take flat steps (FIGURE.md 6.1's stepping turn).
- One step a beat, each landing ON a beat.
- The body turns at most `F.PERFORM.turnStep` (60 degrees) a step. The foot on the turning side goes first; the feet
  alternate; the last two land exactly on the next clip's stance.
- The pelvis rides over the standing foot. `root.yaw` follows the feet. The head and chest lead into the turn.
- The upper body turns with the body (the stances' upper bodies, re-hung on the chest).

**Measured on the demo** (96 samples a beat):
- feet drift at most 0.0001;
- the biggest velocity jump at any stitch is 0.09 units/s;
- the biggest second difference in blends and walks is 0.0031 (the seated wave's arm raise: smooth, it scales with the
  sampling step squared), against walk.js's own 0.0068.

## 5. Props across clips

**`F.stageProps(defs)`:** the props a scene's tracks share. One picks a box up; another sits on it later.
- `defs: {name: {type: 'box', at: [x, y, z], size, col, top, ..., carry: {move, opts, index}}}`.
- `at`: where it starts on the stage.
- The rest is its look. Every clip draws it with that look.
- `carry`: how it is held while the holder does other things (default: `carrybox`'s box, index 0).

**The rule.** A clip names the prop its move uses. The move's prop (index `prop`, 0) is that prop while the clip plays:
the move puts it where it wants, with the prop's look.

| in the clip | the move ... | after the clip |
|---|---|---|
| `take: 'box'` | picks it up (`pickup` `to: 0.5`) | the track holds it |
| `put: 'box'` | puts it down (`pickup` `from: 0.5, to: 1`) | it belongs to the stage, where the move left it |
| `with: 'box'` | uses it and leaves it where it was (`sit` on it, `carrybox`) | as before |

**While held:**
- every clip that doesn't name the prop plays with the carry move's upper body over it (`F.layer`), on the bar grid;
- so the box stays in the hands through walks, turns, holds and any move.
- To use both hands, put it down first.

**The look on another move's prop:**
- the prop's `size` and colours replace the move's;
- a different height keeps the move's bottom face where it was, so a box still sits on the palms that hold it.

**`F.standFor(move, target, face, o)`:** where to stand, facing `face`, so the move's prop (`o.index`) at phase
`o.phase` is over `target`. The demo walks to `F.standFor('pickup', box, 0)` and steps to `F.standFor('sit', box, PI)`.

**Library-piece props (job53):** placement, floor resolution, interpolation, seat classification and support
mirroring traverse each `o.geometry` item and `o.placement` through `F.mapProp`. Each source keeps its own
point fields and frame; mapped attachments do not replace source placement. `F.standFor` reads the first
floor-coordinate source point. Travel shifts and layer rehangs use the same traversal, including rolling
barrel rotation, wheel spokes and the hiking-pole replacement geometry. Named props keep `pid` on the
piece envelope; registry styling reaches the source geometry. `reg.at().item` also exposes the first
resolved source's fields for existing stage readers, while retaining the piece and its geometry for drawing.
The ordinary non-piece path retains its previous calculations. These changes do not modify `F.solve`.

**Who draws a prop:**
- While a track has it (from the clip that takes it to the end of the one that puts it down; for the length of a `with`
  clip), it is in that track's poses: `F.draw` sorts it with the body.
- Otherwise the stage draws it:
  - `reg.items(beat, look)` are `F.drawCrowd` items;
  - `reg.shadows(ctx, cam, beat, look)` draws contact shadows (held ones too, so a shadow never pops at a handover).
- `reg.at(name, beat)` -> `{item, owner, anchor}`; `reg.placed(beat)`.

**No pixel jump at a handover:**
- `F.drawPlaced` draws a prop nobody holds through the projection its holder drew it with: anchored at the holder's
  root, from when it was put down (or will be picked up).
- So with any camera perspective the box sits exactly where the figure left it.
- A prop taken by a second track after a first put it down can shift by a fraction of a pixel at that handover.

## 6. Pairs: two tracks meet

1. **`F.pairMarks(name, centre, face, o)`** -> `{gap, a: {at, face}, b: {at, face}}`: where A and B of a pair move stand
   on the stage. A faces `face`; B is `gap` along it, facing back.
2. **Both walk there:** `{walkTo: marks.a.at, face: marks.a.face}` in one track, `marks.b` in the other. Each walk ends
   exactly in its role's stance, because it looks ahead to the pair clip.
3. **Both play it at the same beat:** `{pair: 'highfive', role: 'a', at: 36}` and `{pair: 'highfive', role: 'b', at:
   36}`.
   - Each places its role's pose (its own floor frame: x toward the partner) at its mark. So the contacts meet exactly as
     in FIGURE-PAIRS.md.
   - A track that arrives early waits, breathing.
4. **Check it:** `F.trackMeet(trackA, trackB, name, beat)` measures every `spec.meet` contact between the two tracks' real
   poses. The checker does it for the demo: the slap's palms are 0.024 apart at worst (tol 0.035).

**The demo's meeting:** the worker (A) stays where he set the box down, turns round (`turnTo: PI`), and the friend (B)
walks up to `marks.b`.

**Drawing:** the two are drawn as two people (`F.drawCrowd`), sorted by depth.
- Fine for a high five, a handshake, a fist bump.
- Not for a hug: `F.drawPair`'s overlap repaints are not applied (section 10).

## 7. Check a performance

**Without a browser:**
- `node tools/check_track_node.mjs`: the demo's tracks.
- `--timeline`: each track's clips as compiled (kind, beats, blend, steps, absorbed feet, place).
- `--rate 192`: samples a beat (default 96).
- `--scene FILE`: another scene file that sets `window.PERFORM_DEMO = {build(F, {beat0, downbeat, spb}) -> {tracks,
  meets, props, crowd, from, to}}`.
- `--strip NAME`: the key joints at each clip boundary of that track.
- `--scene scenes/musicvideo-stress.js`: the stress reel's three chains (all pass).

It samples every track densely across its whole performance and reports, per track:

| column | what it measures | must |
|---|---|---|
| `drift` | the most any point of a sole on the floor (heel or ball within 0.004 of it) moves from where it came down, over its whole time down: slow creeps included | < 0.003 |
| `slide` | FIGURE.check's measure: the most a grounded contact moves between two samples | < 0.003 |
| `miss` | the most any IK target (arm or leg) is out of reach | < 0.002 |
| `kneeB`, `elbW` | samples with a knee bent backward, an elbow the wrong way | 0 |
| `below` | how far a sole goes under the floor | < 0.004 |
| `kink` | the biggest velocity jump of any joint at a stitch (each clip's start, its blend's end, each step's lift and landing, each walk footfall), in units a second, from one-sided differences 1/768 beat apart. A smooth curve shows about 0 | < 0.3 |
| `popT` / `popM` | the biggest second difference of a joint at the sampling rate: in blends and walks (what perform.js shapes), and in plain clips (what the moves do) | (judge) |

**It also checks:**
- **meetings:** every pair contact between the two tracks, against its `tol`;
- **props:** `jump` (the most a named prop moves between two samples, handovers included; < 0.012) and `grip` (while
  carried, the farthest a hand gets from the prop's surface; < 0.05);
- **the crowd:** `F.crowdCheck` of everyone, performers included (nobody inside anybody; < 0.03).

**Looking at it:**

```bash
# Run from the repository root.
export RENDER_ROOT=$(pwd)
node tools/check_track_node.mjs --timeline                                    # must say ALL TRACKS PASS
OUT=out/perform
python -I scripts/musicvideo/stills_at.py --out $OUT --scene musicvideo-perform 19.89 31.63 37.93      # full size + 475 px
python -I scripts/musicvideo/stills_at.py --out $OUT --scene "musicvideo-perform&debug=1" 22.71      # marks, ticks, contacts
python -I scripts/musicvideo/check_frames.py --scene musicvideo-perform 16.42 26.18 31.63 41.62      # must say ALL IDENTICAL
# Export this demo with a compatible video renderer; example output: out/perform-demo-v1.mp4
```

Use your installed Python interpreter with `-I`; resolve output paths from the repository root.

**`&debug=1`:**
- under the figures:
  - each mark (a ring, an arrow the way it faces, its clip and beat);
  - floor ticks 0.1 apart in the stage frame round each performer;
- over them:
  - a dot on every sole point on the floor (pink left, blue right): a planted dot must not move against the ticks;
  - each performer's clip, its kind and beats, and whether it is blending in, stepping or absorbed;
  - bones.
- `&labels=0` hides the caption.

## 8. The demo: `scenes/musicvideo-perform.js`

16 bars of hook 1 from film time 15.125 s (beat 34). Beats count from there; ON means on that beat.

| beats | the worker (hard hat) | his friend |
|---|---|---|
| 0-10 | walks in from the left and stops on his mark at the box | waits off-stage |
| 10-14 | `pickup` `to: 0.5`, `take`: grips ON 11, stands with it ON 12 | from 10, walks in behind him |
| 14-24 | carries it across (`walkTo`, carrybox's arms over the walk) | |
| 24-28 | `pickup` `from: 0.5`, `put`: the box down ON 26 | waits |
| 28-32 | `sigh` (two stance steps in its blend) | `wavehello` ON the bar: "hey!" |
| 32-36 | `turnTo: PI`: four steps round, one ON each beat | walks up to the high-five mark |
| 36-40 | `highfive` role a: the slap ON 38 | role b |
| 40-48 | `celebrate` `from: -0.25`: jumps ON 41 and 45 (feet absorbed, no steps) | the same |
| 48-50 | `stepTo` the seat: two steps back | `laugh` |
| 50-58 | `sit`, `with: 'box'`, `to: 0.4`: sits ON 51 and stays | `thumbsup` `lead: 1`: the thumb ON 52, held |
| 58-64 | waves from his seat (`sit` held, `upper: wavehello`, mirrored) | `turnTo` the camera, then waves ON the bar |

- The co-workers at the back (`F.crowdLayout` 'audience', two small groups) idle and talk. They blend into `cheer`
  (`p.mix`) when the slap lands, when he sits, and as the two wave.
- The set: racking full of cartons, lamps, pallets of cartons (`F.drawCrowd` items), and safety lines on a concrete
  floor, all through the one camera. The palette is AP's `hook1`.
- The look: the performers are lit by the palette (`rim: pal.hi, shade: pal.deep`). The crowd is hazed toward the back
  wall. The worker's hard hat is a prop worn every frame (`dress`; `F.PROPS.hardhat` in the scene file).
- **Measured:** `ALL TRACKS PASS`.
  - drift 0.0001;
  - kinks at most 0.09 units/s;
  - the slap's palms 0.024 apart at worst;
  - the box never more than 0.016 from either hand while carried;
  - 0 overlap among the 9 people;
  - `check_frames.py`: ALL IDENTICAL.
- `out/perform-demo-v1.mp4` was rendered before the stress fixes (section 11). Every accent above still lands where it
  did; the blends are smoother now (the biggest second difference in a blend went from 0.0065 to 0.0031).

## 9. Rules

- **Everything in FIGURE.md section 9 holds:** pure functions of the beat, no `Math.random` (use `F.U.hash`), no clocks,
  no state kept between frames.
- **Compile in `prepare`, evaluate in `draw`.** A track's segments are closures over pure functions. Memo caches of
  pure results are fine (each segment's end pose).
- **Moves stay moves.** A track never changes a move; it places it, shifts a foot onto where it stands, layers an upper
  body, names its prop.
- **Write marks from the moves' own geometry:** `F.standFor` and `F.pairMarks`, not numbers that only look right.
- **Keep the stage clear:** a walk goes straight (or gently curved) to its mark. It does not steer round boxes or
  people, so put marks where the way is free.
- **No core edits for a performance.** If FIGURE's core would help, say what and why (section 10).

## 10. Not done (yet), and what the core could add

**Not done:**
- **Walks don't steer.** A path is a gentle curve between two stances. There is no avoidance and no waypoints without
  stopping (two `walkTo`s stop in between).
- **Special supports and floor transfers:** job35 adds the contact planner described in section 12. Whole clips of
  crawl, scooter, skateboard, crutches and walkerframe now have planned entry; wheels/aids also dismount. Wheelchair
  remains an explicit warned limit. The floor solver is bounded: the sampled defeat-to-kneel, superlanding-to-burpee
  and one burpee-to-plank entry still warn. There is no general obstacle, skin-surface collision or dynamic balance solver.
- **The moves' own feet.** A track never changes a move. Measured alone, 11 of the 288 standing moves drag a foot
  while it is down (as it lifts or lands): yoga 7.5 mm, bowling 6.9, shuffle 6.8, plantseed 6.2, batswing 4.9, march
  4.4, roundhouse 4.1, tieshoes 3.7, jabcross 3.6, frontkick 3.2, hailtaxi 3.1. And a few loop back with a jump in
  speed at their own seam (flinch 19 units/s, freeze 5.6, bow 4.9, lunge 2.7, hammer 1.6): a clip carried on past its
  end shows it. Both are fixes in the move files.
- **Pairs are drawn as two people.** A hug's arms round the partner want `F.drawPair`'s repaints, which only work on
  poses it makes itself.
- **One prop in the hands at a time** (the carry layer). Two held props would need a carry pose for two.
- **A move's own pivots** (`spin`, a foot rolling on its ball) are never turned in place: their feet step instead.

**Done in the core (2026-12-04):** figure.js's `F.blend` blends a leg's own `yaw` the short way round, blends
elbow and knee hints against the solver's defaults, and weights IK targets by their weights; `F.solve`'s knee hint is
`yawH + 0.6 * wrap(footYaw - yawH)`. Of the 313 moves and pairs, only `freeze` and `flinch` change (they call `F.blend`
themselves; both still pass). crowd.js's `blendFeet` is left as it is: for partly-FK feet it differs from the new
`F.blend` by up to 1.1 mm, so replacing it would move crowds that are already approved.

**For the core, if wanted:**
- A contact description shared by moves and the sequencer: contact joint/prop, support frame (floor/deck/seat),
  plant/lift intervals, rolling radius, and authored entry/exit transfers. A planner that can constrain palms, knees,
  support tips and moving platforms together would let the six limited gaits start/stop honestly. It would also avoid
  duplicating gait timing in perform.js. No core changes were made for job30.
- **`F.draw` taking a projector** (`view.project`, a function of a floor point). Then a stage camera's perspective could
  be exact per point instead of per figure (FIGURE-CROWDS 2), and a prop could pass from a figure to the stage with no
  anchor trick.
- **`F.drawPair(ctx, name, phase, styles, view, o)` taking `o.poses: [a, b]`** (poses already made). Then a performance's
  blends into and out of a hug could use its overlap repaints.

## 11. The stress test: random chains

`node tools/stress_tracks.mjs` makes 40 chains of 6 to 10 clips, seeded (`--seed`, default 1), from the whole single-move
library: `walkTo`, `turnTo` and `stepTo` mixed in, and on purpose many hard cases (lying: `pushup`, `liedown`, `plank`,
`situp`, `crawl`, `swim`, `flypose`, `stargaze`; seated: `sit`, `laptop`, `piano`, `sitsofa`, `wheelchair`; kneeling;
moves with props). It compiles each as a track and checks every join.

| failure | what | limit |
|---|---|---|
| `slide` | a sole point on the floor moves while down (drift over its whole time down), put on the join it slides at | 0.003 |
| `miss` | an IK target out of reach | 0.002 |
| `knee`, `elbow` | a knee bent backward, an elbow the wrong way | 0 |
| `below` | a sole under the floor | 0.004 |
| `floor` | the pelvis, head, a knee or a hand through the floor | 0.01 |
| `kink` | a velocity jump at a stitch (a clip's start, its blend's end, a step, a footfall), at its exact beat | 0.3 units/s |
| `morph` | a posture change by a plain blend (no bridge) | 0 |
| `warn` | the track's own warnings | |

It reports failures by class (the kind of join: a bridge, a posture to a posture, a travelling move starting), with
counts and examples, then what fails inside clips away from any join. `--chain N` runs one chain, `--list` prints the
chains, `--json FILE` writes chains, timelines and failures (the reel's chains come from there). 40 chains take 3 to 5 s.

**Results** (joins with a failure, and the track's warnings, counted apart; the track adds bridges, settles and waits,
so a chain has more joins than clips):

| | seed 1 (fixed against) | seed 2 (held out) |
|---|---|---|
| before the stress fixes | 161 of 343 joins, 71 warnings | |
| after | 54 of 528 joins, 20 warnings | 86 of 541 joins, 30 warnings |
| after fix27 (Codex, 15 move files) and the ladder fix in `mix()` | 52 of 528 joins, 20 warnings | 75 of 541 joins, 30 warnings |

**Fix27 (2026-12-04, about 7:00 PM):**
- **Codex fixed 15 move files:**
  - 11 moves' own planted contacts no longer drift: yoga, bowling, shuffle, plantseed, batswing, march, roundhouse,
    tieshoes, jabcross, frontkick, hailtaxi. `tools/own_drift.mjs` now lists 0 of 288 standing moves.
  - 4 moves' loop seams no longer hitch: flinch, freeze, bow, lunge. Hammer's seam jump is its strike on the accent
    (`hit: true`) and stays.
- **The ladder fix is in `mix()`:** each thigh is now taken in its own pose's hip frame, blended, then turned to the
  blended heading. Codex proposed it and Claude applied it. Chains 11, 13 and 31 of seed 2 no longer bend ladder's knee
  backward.
- **The cost:** every solved joint moved by at most 0.0072 units, and no hand shape changed. ALL MOVES PASS, ALL PAIR
  MOVES PASS and ALL TRACKS PASS. These numerical results do not establish visual acceptance.

**What is left, by class** (seed 1 / seed 2 joins):
- **Travelling moves as clips** (12 / 11, and all the warnings): their starts and stops (section 10).
- **Floor to floor** (26 / 39): the `burpee` bridge up from another prone move (a leg out of reach by up to 18 mm, a
  hand through the floor by up to 17 mm), lying into lying, kneeling into kneeling, `getup`'s back into `situp` or
  `stargaze` (3 to 15 mm; section 10: no steps on the floor).
- **Turns and settles** (10 / 14): a settle into a wide or low stance (`crouch`, `karate`) 2 to 4 mm short of reach for a
  few frames at its end (the reach guard eases off there to meet the clip exactly); kinks where the clip before ends at
  its own loop seam (`bow`) or travelling (`scooter`, `skip`).
- **Standing into standing** (1 / 11): the moves' own dragged feet (`plantseed`, `tieshoes`, `bowling`, `batswing`,
  `groceries`: section 10), and `kickballchange`'s ball steps (3 to 5 mm).
- **Jumps, climbs, seats** (5 / 11): 3 to 5 mm at a jump's take-off or landing blend (`jumprope`, `crowdjump`);
  `ladder`'s knee bending backward as the climb blends in (seed 2, 4 joins); `sit`'s bridges (3 mm, and twice the
  checker's `F.postureOf` calls `sit`'s half-way pose a crouch).

**The reel:** `scenes/musicvideo-stress.js` plays three chains of seed 1 that pass (17: `pourbeaker`, a `burpee` down to
`pushup` and up, `walkTo`, `surf`, `staffspin`, `knockdoor`; 8: `traceair`, `sit`, `golfswing`, `stepTo`, `kneel`,
`krump`, `shieldblock`; 9: `getup`, `knit` on a seat, `charleston`, `angry`, `turnTo`, `walkTo`, `tutting`,
`paperplane`), one after another, 28 bars from film time 15.125; the caption names each clip and what the track added.
Rendered: `out/stress-chains-v1.mp4`.


### Job30: travelling start/stop plans (2026-12-04)

All three samples were run before editing and again on the final code; tools and move files were not changed.
Earlier results above remain historical. The current comparison is:

| | Seed 1 | Seed 2 | Seed 3 |
|---|---:|---:|---:|
| Failing joins | 52/528 → 41/518 | 75/541 → 62/525 | 67/512 → 46/494 |
| Warnings | 20 → 9 | 30 → 13 | 32 → 14 |
| All travelling start/stop classes | 12 → 8 | 11 → 6 | 23 → 13 |

**The near-zero target is not met for the whole travelling class.** Remaining travelling failures are crawl,
crutches and skateboard transfers, plus one brushhair-to-tagrun elbow blend in seed 3. Supported biped foot
entry/exit failures are zero in these samples. Unsupported gait warnings are retained; the extra warning in
seed 2 is kickballchange. Join totals change because planned travel removes stance settles and can add waits.

| Checker class (failing joins) | Seed 1 before → after | Seed 2 before → after | Seed 3 before → after |
|---|---:|---:|---:|
| a bridge (burpee (up)) | 11 → 11 | 13 → 13 | 13 → 13 |
| supine to supine | 7 → 7 | 12 → 12 | 6 → 6 |
| turnTo from stand | 6 → 2 | 12 → 5 | 10 → 2 |
| a travelling move starts (prone to prone) | 4 → 4 | 4 → 4 | 9 → 9 |
| a travelling move starts (stand to stand) | 4 → 1 | 5 → 0 | 7 → 1 |
| floorsit to floorsit | 3 → 3 | 4 → 4 | 3 → 3 |
| a bridge (sit (up)) | 2 → 2 | 1 → 1 | 0 → 0 |
| a travelling move stops (stand to stand) | 2 → 2 | 1 → 1 | 3 → 0 |
| posture stand to air | 2 → 2 | 4 → 4 | 2 → 2 |
| kneel to kneel | 2 → 2 | 2 → 2 | 1 → 1 |
| a bridge (kneel (up)) | 2 → 2 | 3 → 3 | 0 → 0 |
| a travelling move starts (air to stand) | 1 → 0 | 0 → 0 | 0 → 0 |
| a travelling move stops (prone to prone) | 1 → 1 | 1 → 1 | 2 → 2 |
| a bridge (getup (down)) | 1 → 1 | 0 → 0 | 0 → 0 |
| turnTo from air | 1 → 0 | 1 → 0 | 1 → 1 |
| stepTo from stand | 1 → 0 | 0 → 0 | 1 → 0 |
| walkTo from stand | 1 → 0 | 0 → 0 | 2 → 1 |
| a bridge (sit (down)) | 1 → 1 | 1 → 1 | 0 → 0 |
| stand to stand | 0 → 0 | 5 → 5 | 0 → 0 |
| prone to prone | 0 → 0 | 4 → 4 | 2 → 2 |
| posture crouch to seat | 0 → 0 | 1 → 1 | 0 → 0 |
| posture air to stand | 0 → 0 | 1 → 1 | 1 → 1 |
| a prop move into a prop move (stand) | 0 → 0 | 0 → 0 | 1 → 1 |
| a travelling move starts (stand to air) | 0 → 0 | 0 → 0 | 1 → 1 |
| a travelling move starts (crouch to crouch) | 0 → 0 | 0 → 0 | 1 → 0 |
| turnTo from crouch | 0 → 0 | 0 → 0 | 1 → 0 |
| warnings | 20 → 9 | 30 → 13 | 32 → 14 |

**Validation:** `node tools/check_track_node.mjs`: ALL TRACKS PASS (worker/friend drift 0.0001; kink
0.0909/0.0568). `node tools/check_moves_node.mjs --strict`: ALL MOVES PASS and ALL PAIR MOVES PASS.
For additional numerical validation, sample plain/mark/mirrored/short/long
paths for every supported gait. Checks cover drift, reach, penetration, stitch velocity, continuous support for
non-flight gaits, exact arrival, repeatable reverse-order evaluation, size, phase-cut warnings, unsupported marks,
named-prop ownership and freezing beyond the final clip. These are numerical checks, not visual acceptance.



## 12. Job35: contact transfers and mounting (2026-12-04)

The planner operates in the stage frame, without changing any move registration or source file. It captures solved
hand, ankle and knee targets from the outgoing pose and incoming entry. Existing low-posture placement alignment
keeps coincident pelvis/body support anchors in place. A transfer owns a prefix of the incoming segment: the incoming
move remains at its entry until the contacts arrive. The complete burpee-up bridge then runs, rather than blending
into an already-moving hop.

**Contact and body planning.** Each limb has one swing window. Horizontal travel and foot rotation start after
vertical clearance, and finish before landing. A supported knee lifts before its ankle leaves and settles after the
ankle arrives. Other planted targets remain fixed in the stage frame. The pelvis is projected against limb reach
constraints; two knee supports use the intersection of thigh spheres. Pelvis roll avoids the coincident-knee
singularity. Prone knee transfers keep the chest low enough to reach planted hands. Equipment transfers shift the
body toward the remaining support. This is a kinematic support heuristic, not a physical mass/force simulation.

A small deterministic search tries alternate contact orders when reach, clearance, bends or planted-target checks
conflict. A compile-time arc-length clock slows tight geometry instead of whipping joints through it; runtime uses a
binary lookup and monotone cubic time interpolation. Free arm bends are transported through a common frame, keeping
elbows continuous. No random state or frame-order dependence is introduced. Transfer quality diagnostics are sampled
at 48 samples per natural beat; they are diagnostics, not a proof for arbitrary inputs.

Hands use F.solve's hand anchor, including the hand extension when reconstructing the wrist. The direct contact
probe measures this anchor and solved knees/ankles, not the rendered skin surface or the end of an open mitten.
Likewise hip/back/belly support is represented by the aligned body pose, not a contact mesh with arbitrary rolling
constraints. Airborne horizontal source poses such as swim/flypose use a body-frame landing blend; they have no
existing floor support to pin. These distinctions still need artistic review at scene size.

**Crawl.** A track's whole crawl clip uses four serial hand/knee swings rather than the standalone move's diagonal
pattern: two .12-unit sequences per four-beat cycle, preserving its .24 travel per cycle. Knee-sphere intersection
sets the pelvis; the feet follow the shins above the floor. The hand anchor clears the floor. Standing reaches this
entry through the existing burpee-down bridge; another prone pose transfers directly. Raw phase-cut/in-place crawl
still uses the original move and retains the relevant warning for unsupported travelling cuts.

**Wheels and aids.** Whole scooter, skateboard, crutches and walkerframe clips first acquire stationary supports,
then move the feet one at a time. Their original travelling motion runs on an eased start/stop clock, ending at a
whole cycle. Dismounting places the feet before releasing handles; boards are left beside the standing figure.
Crutch and walker foot travel is delayed until the sole is clear, inside perform.js only. Equipment is parked before
mounting and after dismounting, including exact boundary frames. Mirroring reflects equipment as well as the rider.
Each anonymous equipment clip owns a separate prop set; this is not a shared multi-person equipment registry.

- beats/bars/cycles describe riding time. A short or fractional request extends to at least one whole cycle.
  Mount, dismount, bridge and transfer prefixes add time. Explicit at deadlines can therefore warn as before.
- timeline().transfer reports order, added beats and sampled quality. motionFrom is the authored motion's start;
  dismountFrom is the end of the ride. These times are relative to track.at. seg.transfer/seg.dismount retain plans.
- Array to marks are still rejected for these special gaits. from, numeric to, lead, sync, mark, upper overlays and
  named-equipment fields retain raw playback with an explanatory warning for wheel/aid clips. Wheelchair is always
  explicitly warned: no honest generic brake/footrest/seat transfer is claimed.
- Attention overlays and custom dress can alter upper-body contacts after planning. Do not point away with a hand
  that must remain on a support. Arbitrary geometry, held props, collisions, dynamic stability and new source poses
  are outside this numerical acceptance scope.
- The seed-2 defeat-to-kneel entry has incompatible constraints for this bounded search; it keeps the legacy blend
  and warns. Superlanding-to-burpee still has a knee-bend failure and warns. One seed-3 burpee-to-plank entry also has
  a knee-bend failure and warns. Other remaining failures are the pre-existing standing, jump, seat and turn classes.

**Measured results.** The unchanged stress tool ran at the start and end, with all three seeds. No reported class
and no total worsened. Total failing joins: seed 1 41/518 -> 7/515; seed 2 62/525 -> 20/525;
seed 3 46/494 -> 10/494. Warnings: 9/13/14 -> 1/9/5. Every class observed in either run is below.
Historical job30 results in section 11 remain historical.

| Class | Seed 1 | Seed 2 | Seed 3 |
|---|---:|---:|---:|
| a bridge (burpee (up)) | 11 -> 0 | 13 -> 1 | 13 -> 0 |
| supine to supine | 7 -> 0 | 12 -> 0 | 6 -> 0 |
| turnTo from stand | 2 -> 1 | 5 -> 5 | 2 -> 2 |
| a travelling move starts (prone to prone) | 4 -> 0 | 4 -> 0 | 9 -> 0 |
| a travelling move starts (stand to stand) | 1 -> 0 | 0 -> 0 | 1 -> 1 |
| floorsit to floorsit | 3 -> 0 | 4 -> 0 | 3 -> 0 |
| a bridge (sit (up)) | 2 -> 2 | 1 -> 1 | 0 -> 0 |
| a travelling move stops (stand to stand) | 2 -> 0 | 1 -> 0 | 0 -> 0 |
| posture stand to air | 2 -> 2 | 4 -> 4 | 2 -> 2 |
| kneel to kneel | 2 -> 0 | 2 -> 0 | 1 -> 0 |
| a bridge (kneel (up)) | 2 -> 0 | 3 -> 1 | 0 -> 0 |
| a travelling move stops (prone to prone) | 1 -> 0 | 1 -> 0 | 2 -> 0 |
| a bridge (getup (down)) | 1 -> 1 | 0 -> 0 | 0 -> 0 |
| a bridge (sit (down)) | 1 -> 1 | 1 -> 1 | 0 -> 0 |
| stand to stand | 0 -> 0 | 5 -> 5 | 0 -> 0 |
| prone to prone | 0 -> 0 | 4 -> 0 | 2 -> 1 |
| posture crouch to seat | 0 -> 0 | 1 -> 1 | 0 -> 0 |
| posture air to stand | 0 -> 0 | 1 -> 1 | 1 -> 1 |
| a prop move into a prop move (stand) | 0 -> 0 | 0 -> 0 | 1 -> 1 |
| a travelling move starts (stand to air) | 0 -> 0 | 0 -> 0 | 1 -> 0 |
| turnTo from air | 0 -> 0 | 0 -> 0 | 1 -> 1 |
| walkTo from stand | 0 -> 0 | 0 -> 0 | 1 -> 1 |
| warnings | 9 -> 1 | 13 -> 9 | 14 -> 5 |

**Verification:** ALL TRACKS PASS; ALL MOVES PASS; ALL PAIR MOVES PASS; ALL AIM CHECKS PASS.
The unchanged demo retains worker/friend drift 0.00010/0.00009 and stitch kink 0.0909/0.0568.
The copied job30 probe passes 95 biped cases. New probes pass 34 direct contact transfers and 10 whole support
tracks, including mirrored/rotated/scaled inputs, parked equipment and reverse-order deterministic sampling.
Maximum planted-anchor error in the 34 transfer fixtures is below 0.00001. The 10 support tracks have maximum
IK miss 6.8e-8 and sole drift 0.002535, below the 0.003 stress threshold. Dense continuity checks also cover transfers
between stitches; their largest second difference among the seven documented chains is about 0.0066 at 192/beat.
These are numerical checks only; no browser, render or watched playback review was performed.



**One track to render** (120 BPM, seed 7, stage origin and heading 0):

```js
const track = FIGURE.track([
  { move: 'plank', beats: 4 },
  { move: 'crawl', beats: 4 },
  { move: 'scooter', beats: 4 },
  { hold: 2 }
], { at: 0, downbeat: 0, spb: 0.5, seed: 7,
     start: { at: [0, 0], face: 0 } });
// Render beats 0..54 (0..27 seconds).
// 15..22: plank-to-crawl contact transfer (7.5..11 seconds).
// 22..26: crawl; 26..33: prepare burpee supports; 33..35: rise.
// 35..41: scooter mount (17.5..20.5 seconds).
// 41..45: ride; 45..52: dismount; 52..54: hold.
```
