# Moves library (moves-lab)

Each move is one line in a performance and chains like any engine-v2 segment:

```js
perf: MOVES.seq(
  MOVES.sneak({ to: [0.2, 9.3] }),
  MOVES.takeCover({ spot: STAGE.coverSpot(wall, 'front', 0.85) }),
  MOVES.peek({ dur: 0.9, aim: true }),
)
```

- Two-person moves return one part per actor, e.g. `const td = MOVES.takedown({ by: 'A', on: 'B' })`. Put `td.A` in A's perf and
  `td.B` in B's. B's part starts exactly when A's does, whatever B was doing.
- Weapons: give the actor `items: [PROPS.rifle()]` or `[PROPS.pistol()]`. Every MOVES segment then carries it: low ready by
  default, aimed when a move says so, and slung on the back for moves that need both hands.
- Plain helpers: `MOVES.walk({ to | path, speed, ... })` (engine gait), `MOVES.turnTo({ to: heading | [x, z] })`,
  `MOVES.idle({ dur, pose, keep })`.
- Feet: the move log in every staging scene reports planted-foot slide of 0.7 mm or less. The one IK miss is the crawl
  (see below).
- Test scenes are `scenes/g1*-*.js`, `g2*-*.js`, `g3*-*.js` and ([port-back 6]) `g4*-*.js`. Review rounds are in `review/<scene>/r*`. The sheet is
  `catalog/moves-sheet.png`.

## 1. Stealth and action (built and reviewed here; g1c, g1d and g1e had one round only)

| move | call | parameters | verdict |
| --- | --- | --- | --- |
| sneak | `sneak({ to:[x,z], speed:0.55, low:1 })` | to or path, speed, low (0.5 to 1.5), stop, wpn | Holds up: knees bent, high careful steps, head forward, weapon at low ready. It is the engine walk underneath, so the stance phase is not slowed. |
| crouchWalk | `crouchWalk({ to:[x,z], speed:1.1, low:1 })` | to or path, speed, low, stop, wpn | Holds up in a wide shot: bent double, quick short steps. |
| takeCover (high wall) | `takeCover({ spot: STAGE.coverSpot(wall,'front',0.85) })` | spot {x,z,th,low,box}, gait (sneak, crouch or walk), speed | Holds up: arrives, turns, backs into the wall, the shoulders hit and settle, the head turns to the corner. Facing the camera, a rifle at low ready is foreshortened to a short line. |
| takeCover (low wall) | same, with a box under 1.25 m | same | Holds up: faces the wall and drops onto the right knee behind it. |
| peek | `peek({ dur:0.9, aim:false })` | dur, aim, at | Holds up. High wall: leans out round the corner, the head leads, snaps back (with `aim:true` it reads as stepping out to aim). Low wall: rises and looks or aims over the top, ducks back. |
| aim (rifle) | `aim({ at:[x,y,z] \| 'B', stance:'stand' })` | at, stance (stand or kneel), hold | Holds up: bladed stance re-set with two steps, stock in the shoulder, head down on it, support arm under the fore-end. |
| aim (rifle, kneeling) | `aim({ at, stance:'kneel' })` | same | Holds up. |
| aim (pistol) | `aim({ at })`, `aim({ at, oneHand:true })` | at, oneHand | Holds up. The two-handed square stance bends the knees a little much. |
| fire | `fire({ shots:3, rate:7 })` | shots, rate, at, settle | Reads, but small in a wide shot: a two-frame flash, a smoke puff, muzzle climb, recoil through the springs. Against the low sun the flash is small; a bigger flash would help. |
| reload | `reload({ then:'aim' })` | then (aim or low) | Holds up for the rifle: the gun cants, the hand strips the magazine (it falls and lands), goes to the hip pouch and back, a slap, then up on aim. The pistol version reads but is small. |
| throwAt | `throwAt({ at:[x,z], what:'grenade' })` | at, power, what (stone or grenade) | Reads (one round): side-on wind-up, a step, whip, follow-through, and the object flies a true arc, bounces and rolls. |
| goProne | `goProne()` | speed | Reads (one round): down onto both knees, hands out, flat onto the forearms. The rifle goes on the back. |
| crawl | `crawl({ dist:1.5, speed:0.35 })` | dist, speed | **Doesn't hold up yet.** A knee sticks up off the ground, and there is a 19 cm IK miss on a pushing foot at 5.6 s. It needs another round on the foot plants against the hip roll. [port-back 6] Use `crawlLow` (section 4), which fixes both; `crawl` is left as it was. |
| riseFromProne | `riseFromProne()` | speed | Reads (one round): push-up, knees under, one knee, stand. |
| punchCombo | `punchCombo({ at:'B', seq:['jab','cross','hook'] })` | at, seq (jab, cross, hook, uppercut), tempo | Reads (one round): steps in, hip turn on the cross, the fist reaches by IK. No smears or impact frames (engine limit). |
| kick | `kick({ at:'B', height:0.9 })` | at, height | Reads (one round): chamber, extension and re-chamber, foot set down forward. The support foot stays planted. |
| dodge | `dodge({ dir:'back' \| 'duck' \| 'left' \| 'right', from:'A', t })` | dir, from, t (absolute start, for timing against a blow) | Reads (one round). Back and duck were staged; left and right were built but not staged. |
| takedown | `takedown({ by:'A', on:'B' })` gives `{A, B}` | by, on | Reads (one round): arm round the neck, pulled back, B grabs the arm, stumbles, falls to his seat and then his back, A goes down onto a knee holding him. Hands are IK-locked to the other body. |
| dragBody | `dragBody({ by:'A', body:'B', dist:2 })` gives `{A:[...], B}` | by, body, dist, speed | Reads (one round): walks round to the head, squats, hooks under the arms, drags backward with short steps. The body's heels slide on purpose (not planted). |

Not built in group 1: a hit reaction (`moves/hit-react.js` is listed in the manifest but has no file), a walk with the
weapon raised at high ready, and a crawl with the rifle cradled (the rifle is slung on the back instead).


## 2. People and drama

Shared helpers live in `moves/_drama.js` (`MOVES.drama`). It provides:
- `thing`: an object that can be held, handed over and set down;
- `gestures`: seeded talking beats;
- `relax`, `headTo`, `kneeUp`, `trackFi`.

Staging scenes, with the last round of each:

| scene | moves | last round |
| --- | --- | --- |
| `scenes/g2a-talk.js` | talk, listen, point, beckon, wave | `review/g2a-talk/r3` |
| `scenes/g2b-sit.js` | sit (chair, ground, ledge), sitTalk, standUp from each | `review/g2b-sit/r2` |
| `scenes/g2c-objects.js` | pickUp, handOver, setDown, kneel, salute | `review/g2c-objects/r2` |
| `scenes/g2d-drama.js` | argue, startle, lookAround, helpUp | `review/g2d-drama/r2` |

Feet in every scene: planted-foot slide is 0.2 mm or less, with no IK misses.

**Using objects.** An object is `const t = MOVES.drama.thing({ x, z, th })`. Add `t.prop` to the scene's props and
`t.item('Name')` to the items of each actor who may hold it. Pass `drawGround: MOVES.drama.trackFi` to STAGE.film or
FILM.make.

| move | call | parameters | verdict |
| --- | --- | --- | --- |
| talk | `talk({ dur:3, to:'B', energy:1 })` | `dur` (any length; loops), `to` (actor or point), `energy` (0.5-1.6), `hands` (both, r, l), `seed` | **Reads, but below the bar for a lead.** The seeded beats (open palm, both hands out, hand to chest, raised hand, chop, shrug, rest) land with accents and weight shifts. It holds up for secondary or background talkers. The acting is arm silhouettes only: the torso stays fairly quiet and the hands are mittens. |
| listen | `listen({ dur:3, to:'A', arms:'clasped' })` | `dur`, `to`, `arms` (clasped, crossed, hips, down), `nods` (rate), `weight` (r, l) | **Holds up.** Weight rests on one leg with the hip dropped and the head tilted, and the hands are clasped at the belt. The slow nods are subtle in a wide shot. |
| point | `point({ at:[x,y,z] or 'B', dur:1.2 })` | `at`, `hand` (auto picks the target's side), `dur` | **Holds up.** The head leads and the arm gathers, then shoots out straight along the line to the target while the chest turns and the weight goes forward. The silhouette is clear. |
| wave | `wave({ dur:1.6, at:'B', swing:'fwd' })` | `hand`, `dur`, `at`, `hz`, `big`, `swing` (diag is the default; side, fwd) | **Holds up in profile with `swing:'fwd'` or `'diag'`:** the elbow is bent and the hand at head height swings fore and aft. The true side-to-side wave (`'side'`) moves in depth, so it is invisible from a side camera. Use it only for front or 3/4 cameras. |
| beckon | `beckon({ reps:3, at:'A', hand:'l' })` | `hand`, `reps`, `at`, `small` | **Reads, but below the bar.** The arm sweeps out to the person called and back to the shoulder while the body rocks back on each pull. At a distance it can read as a wave. `small:true` (the forearm curl) does not show in wide shots. Use the camera-side hand. |
| lookAround | `lookAround({ dur:2.6, wide:1 })` | `dur`, `wide`, `first` (left, right) | **Reads, but below the bar in profile.** The head leads and the chest and hips pivot a beat later, so the shoulders broaden and narrow. In a side view the head turns go toward and away from the camera, so the move is weak. It is better from a front 3/4 camera. |
| startle | `startle({ from:[x,y,z] or 'Name', big:1 })` | `from`, `big`, `hold` | **Holds up.** A reflex in 0.1 s: the shoulders jump, the hands fly up, the knees dip, the body pulls away and one foot jumps back. It freezes staring, then breathes out into a guarded stance. |
| argue (two people) | `g = argue({ a:'A', b:'B', dur:4.4, heat:1 })`, then `g.A` and `g.B` | `a`, `b`, `dur`, `heat` | **Reads, but below the bar.** The turns alternate in about 1.1 s: the speaker leans in and steps in once with chops, jabs and raised hands, and the other leans back, opens his arms or shakes his head. It reads as an argument in a wide shot. The gestures come from the generic talk set, there is no real acting intent, and the look-at weakens the head shakes (see core notes). |
| handOver (two people) | `h = handOver({ from:'A', to:'B', thing, take:'l' })`, then `h.A` and `h.B` | `from`, `to`, `thing`, `hand`, `take` | **Holds up.** The giver offers at waist height while the receiver reaches. The object changes owner on one tick and keeps its place, then eases to the new hand's carry offset with no pop. The giver draws back and the receiver brings it in with a nod. A step closes gaps over 1.25 m. |
| helpUp (two people) | `h = helpUp({ helper:'D', down:'E' })`, then `h.D` and `h.E` | `helper`, `down`, `hand` | **Holds up.** The helper reaches down and the seated person takes the hand, which then follows the helper's hand all the way. The helper sets his feet and leans back to pull; the other's feet tuck and he comes up over them. Both end standing, hands joined for a beat. The seated person must have used `sit({on:'ground'})` and face the helper about 0.6-0.7 m from his feet. |
| sit | `sit({ on:'chair', seat:{x,z,h:0.45,th} })`, also `on:'ground'` and `on:'ledge'` | `on`, `seat` {x, z, h, th = the facing once seated}, `walk`, `turn`, `back`, `speed` | **Holds up, all three.** **chair:** a glance back, hips back with the arms as counterweight, a drop for the last centimetres, compression, then hands on the thighs. **ground:** a squat with a hand back to the sand, the seat lands, the knees come up and the forearms go round them. **ledge** (about 0.8 m): hands back on the edge, a dip, a push up and back, and the feet leave the ground and hang. Approach from the open side, since the walk does not path around furniture. |
| standUp | `standUp()` | `from` (auto from the last sit or kneel; chair, ledge, ground, kneel) | **chair, ground and ledge hold up.** **chair:** a foot tucks, hands on the knees, nose over toes, a drive up. **ground:** the feet tuck, a hand goes down, the body rocks onto the feet, squats and stands. **ledge:** slides off and absorbs the landing. **The kneel path is written but was not staged, so it is untested.** |
| sitTalk | `sitTalk({ table, dur:3, to:[x,y,z] })` | `table` (a box), `dur`, `to`, `energy`, `seed` | **Reads, but below the bar.** The forearms rest on the table edge and one hand at a time lifts into a gesture or taps the table, with the chest leaning in on the beats. The reach to the table is a little long, and the gestures are small in a wide shot. |
| pickUp | `pickUp({ thing })` | `thing`, `hand`, `step` | **Holds up.** The near foot steps in. The knees bend and the back folds, more for lower objects. The free hand braces on the knee, the hand closes on the object, and after a beat of effort the legs drive up. It ends hanging at the side. Tested only from the ground. |
| setDown | `setDown({ thing, at:[x, surfaceY, z] })` | `thing`, `at`, `step` | **Holds up**, onto a 0.6 m crate: a lean to the surface, a release, the hand lifting off and a last look. The ground case uses the same pose path as pickUp but was not staged. |
| kneel | `kneel({ knee:'r' })` | `knee` (r, l, both), `bow`, `hand` | **Holds up on one knee.** It uses engine-v2's T1 kneel numbers: a big step, the back foot onto its toes, the knee touching down with a settle, a hand on the front knee and a bow. **`'both'` is written but was not staged.** |
| salute | `salute({ dur:1.2 })` | `dur`, `hand` | **Holds up when the saluting hand faces the camera.** The heels close and the body straightens, then the hand snaps to the brow with a small overshoot, holds and snaps down. Facing left, the right hand is half hidden behind the head. |

### Core changes this group would want (none made; worked around in `_drama.js`)

1. **Knee hint.**
   - Problem: engine-v2's knee hint always has a fixed downward pull, so a near-horizontal leg folds its knee into the
     ground. This happens when sitting on the ground and getting up.
   - Workaround: `MOVES.drama.kneeUp(A)` installs a chained `A.o.kneeHint` (an existing actor option) weighted by
     `A.mx.kneeUpW`, which moves set each tick.
   - For v3: take the hint's vertical part from the pelvis frame when the thigh is near horizontal, or make the knee
     hint a per-segment channel.
2. **Moving world props sort with stale positions.**
   - Problem: `FILM.make` calls `p.depth(cam)` and `cull(p.x, p.z)` without the frame index, so a moving world prop
     sorts by its last simulated position.
   - Workaround: the thing's `x` and `z` are getters that read `W.curFi`, which `drawGround: MOVES.drama.trackFi`
     sets.
   - For v3: pass `fi` to `depth()` and to the cull.
3. **Look-at overrides head acting.**
   - Problem: `lookW` blends `turn` and `nod` after the springs, so nods and head shakes under a look-at are mostly
     erased.
   - Workaround: argue lowers `lookW` in its `post` hook during a shake.
   - For v3: an additive head layer applied after the look-at.
4. **Held objects are two things.**
   - Problem: the object is an actor item, sorted with the limbs, while held, and a world prop while resting. Both
     read one state per frame with attach and release events.
   - For v3: the props system should make this one object with attach and detach.


## 3. Moving through places

Shared helpers are in `moves/_places.js` (`MOVES.places`):
- `footFree`: waits for a foot that is still in the air;
- `footPath` and `via`: move a foot along any path;
- `curve`: turns a function into keys;
- `crossing`: finds the near and far faces of a box along the heading;
- `walkTo`: walks to a point that is computed when the move begins;
- `ladder`: a staging prop.

Heights: the scenes keep the sand flat. Feet and the pelvis on a ledge or a rung use absolute heights: step `y`, and
`ph` measured from the sand.

| move | call | parameters | verdict |
| --- | --- | --- | --- |
| fall (forward) | `fall({ dir:'forward' })` | `dir` | **Holds up** in wide and medium-wide shots. The trip, the lunging catch step, the knees, then the hands planted by IK all read. The arms give, the chest lands with a bounce and the head turns. The prone end pose is stiff, like a plank: the torso is a tube and the body doesn't settle. |
| fall (backward) | `fall({ dir:'backward' })` / `fall({ dir:'backward', shove:true })` | `dir`, `shove` | **Holds up.** By default he loses his balance: the hips go back and the arms reach forward. Then he staggers two steps, the seat lands with a drop and compresses, and he lies on his back. `shove:true` is the engine-v2 T2 version, where the chest is knocked back first. |
| fall (knees) | `fall({ dir:'knees' })` | `dir` | **Holds up.** The legs give, the toes tuck, both knees hit with compression, and he sinks back onto his heels, slumped with his head bowed. |
| collapse | `collapse({ side:1 })` | `side` (which way the face turns) | **Holds up** in a wide shot. The head drops first, the knees buckle straight down, and he topples face down without bracing. The springs are loosened (`target.stiff`), so the limbs flop. He lies on the ground as a rigid plank. |
| stumble | `stumble({ dir:'forward', steps:3 })` | `dir` (forward, back, left, right), `steps` (2 to 5), `dist` | **Reads, but below the bar** going forward: the throw is mild and there is no strong off-balance beat. Backward **holds up**: he is thrown back with his arms up and recovers. Sideways was not reviewed. It waits for a foot that is still in the air, so it can follow a run. |
| runPanic | `runPanic({ to:[x,z], speed:4.4, lookBack:[0.8] })` | `to` or `path`, `speed`, `lookBack` (local times), `lookSide`, `stop`, `accel` | **Reads, but below the bar.** The arms are loose, high and out of step, the head is up and he glances back, so it reads as panic. Underneath is the engine's metronomic run cycle. A start from standing at high acceleration breaks the planted feet: an IK miss of 0.6 m in the unlogged warm-up. The move eases the acceleration from rest, but a scene should still start the run at speed. |
| jump | `jump({ dist:1.2, height:0.35 })` | `dist`, `height`, `side`, `landY` | **Holds up.** The hips drop and the arms swing back, the legs drive onto the toes, the pelvis flies a true parabola with the knees tucked, and the landing compresses with the arms forward. |
| jump down | `jump({ dist:1.25, height:0.18 })` from a ledge top | as jump; take-off height comes from the planted feet | **Holds up.** He steps off the 1.4 m ledge and the landing compresses deeper. |
| vault | `vault({ wall, speed:2.2 })` | `wall` (STAGE.box, long in z), `speed` | **Reads, but below the bar.** The hand is planted on top by IK, the hips go over with the knees tucked, the feet clear the stone, and he lands one foot after the other. It is a stop-then-vault: the approach brakes about 0.6 m short of the wall, so no running momentum carries through. The airborne moment is short. |
| climbLedge | `climbLedge({ box })` | `box` (top at 1.1 to 1.6 m) | **Holds up** in wide and medium-wide shots. The hands grip the edge by IK, he dips and springs, the feet scramble on the face, he pulls and presses until the hips are over the edge, a knee comes up onto the top, then the other foot, and he stands. He ends standing on the box, and you can chain `jump`. The feet are "planted" against the wall face by hand, with no collision. |
| climbLadder | `climbLadder({ ladder, rungs:5 })` | `ladder` (`MOVES.places.ladder`), `rungs` | **Holds up when seen from behind**, the 2D-game read. The hands lock onto rungs, the balls of the feet plant on rungs, the opposite hand and foot move together, and he leans with the ladder. From the side it would not read, because the rungs are edge-on. He ends holding on; there is no exit over the top. |

Scenes, all final rounds with `--catalog`:
- `g3a-falls` r2;
- `g3b-run` r2;
- `g3c-jump-vault` r3;
- `g3d-ledge` r2;
- `g3e-ladder` r2.

Rounds 1 and 2 also have tracking strips (`track-*.png`), where the crop follows the actor; `scripts/track_strip.py` makes
them.

Foot report:
- no planted-foot slide over 2 mm in any move;
- no IK misses in any move;
- the one exception is the unlogged run warm-up in g3b.

## 4. Moves round 2: melee with props, the hit reaction, the low crawl (moves2-lab; [port-back 6])

Built in `moves2-lab` and ported back in port-back 6. The full reference (calls, timing, the grip layer's
options, the verdicts) is `sets/MOVES2.md`; the lab's porting notes are `sets/MOVES2-PORT-NOTES.md`. Files:
`moves/_grip.js` (the grip layer), `moves/melee2.js`, `moves/hit.js`, `moves/crawl-low.js`. Proofs:
`scenes/duel-battlefield.js`, `scenes/crawl-outpost.js` (the clips stay in the lab, `moves2-lab/clips/`). Staging
scenes, in the catalog's moves section: `scenes/g4a-sword.js`, `g4b-hits.js`, `g4c-crawl.js`, `g4d-spear.js`.

- **Held props that follow the hand's rotation** (`moves/_grip.js`), opt-in per item with `follow: true`:
  `FILM.hold('sword', { hand: 1, follow: true })`, `FILM.hold('shield', { hand: 0, follow: true })`,
  `FILM.hold('spear', { hand: 1, hand2: 0, follow: true })` (two hands). The melee moves key the blade's direction
  (`grip: { r: { dir } }`) and the shield's face (`l: { face }`) alongside their hand paths. Nothing that exists sets
  `follow`, so no existing frame changes. A follow item at rest takes its own default angle (an `idle` has no grip):
  put `swordGuard` between melee moves.
- **Timing.** Impact times are fixed per move in `MOVES.MELEE2.IMPACT` (scaled by `1 / tempo`): start the answer at
  `t: impact - answerImpact`, and give `hit` the attacker's impact time as its `t`.

| move | call | parameters | verdict |
| --- | --- | --- | --- |
| swordGuard | `swordGuard({ dur, at, low })` | dur, at, low | **Holds up** as a stance: left foot forward, blade up, shield across; `low` drops the shield (a tired guard). Breathing only; no circling or footwork. |
| cut (over) | `cut({ kind:'over', at:'B', stopped, lands, tempo })` | kind, at, stopped (ends at the meeting point and rebounds), lands, tempo | **Holds up:** wind behind the shoulder, over the top, through; reads as a cut at 475 px. The arc is four IK keys: a slower tempo shows the corners. |
| cut (side) | `cut({ kind:'side', ... })` | as above | **Reads** against a raised shield: a flat sweep with the torso's twist. From the right it always meets the other's shield side: to land a cut, go over the top or thrust. |
| thrust | `thrust({ at, lands, tempo })` | at, lands, tempo | **Holds up:** chamber at the hip, a lunge with a step, the blade in line with the arm. The lunge is fixed (0.36 m); it doesn't aim at a moving target. |
| parry (high) | `parry({ kind:'high', at, impact, hold })` | kind, at, impact, hold | **Holds up from a three-quarter view:** the blade across over the head, a jolt at the blow. Side-on the cross is foreshortened. |
| parry (right) | `parry({ kind:'right', ... })` | as above | **Reads, but below the bar:** the blade upright on the sword side; a small change of silhouette, the weakest of the four guards. |
| shieldBlock | `shieldBlock({ at, impact, hold, high })` | at, impact, hold, high (false lowers it) | **Holds up from a three-quarter view:** the shield up square to the blow, the body braced and rocked back, a rear-foot step. Side-on to the lens the shield is edge-on. |
| strike | `strike({ kind:'over' \| 'side' \| 'thrust', at })` | kind, at | **Holds up:** a cut or thrust with `lands: true`; it stops in the body and pulls out. No blood or cloth damage; the tip goes into the body. |
| spearThrust | `spearThrust({ at, high, tempo })` | at, high, tempo | **Reads at 475 px** (one staging test, `g4d-spear`; not in a proof): both hands on the shaft (`hand2`), a lunge along the shaft's own line. |
| hit | `hit({ from:'A', by:'blade' \| 'bullet', react:'flinch' \| 'stagger' \| 'fall', at, t })` | from (an actor, front, back, left, right or [x, z]), by, react, at, fallDir | **flinch** holds up (on a bullet the arms fling a little wide); **stagger** holds up (three steps with the blow; a plain recovery); **fall** reads as going down (the impact, then `fall`; a small hitch where `fall` takes over). |
| crawlLow | `crawlLow({ dist:1.75, speed:0.34, stride })` after `goProne()` | dist, speed, stride | **Holds up:** same-side elbow and knee, the knee drawn up out to the side, belly down, head up; no IK miss. The feet stay toes-down (from behind the boots stand up a little) and a slung rifle sticks up off the back. Replaces `crawl`, which is left as it was. |

Not done (see `sets/MOVES2.md`): the battlefield charge (`h2-battle`) still levels its spears by swapping two held
items; no walk or run keeps both hands on a levelled shaft yet.
