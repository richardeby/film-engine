# FIGURE-PAIRS: two people whose hands meet (the contract for adding a pair move)

A **pair move** is two FIGURE people facing each other whose hands, or a prop, really meet, locked to the beat: a
handshake, a high five, a fist bump, a hug, a ball handed over. It is a normal FIGURE move with a little more in its spec.
Read FIGURE.md first (sections 1 to 7): everything there still holds for each person.

- **The library:** `scenes/musicvideo/pair.js`, loaded after `figure.js`. It extends `window.FIGURE` and changes nothing in it.
- **The pair moves:** `scenes/musicvideo/pairs/<name>.js`, one per file, listed in `scenes/musicvideo/pairs/index.js`.
- **The review scene:** `scenes/musicvideo-pairs.js` (a reel on the song's beat grid, and `&mode=strip` stills).
- **The checker:** `node tools/check_pairs_node.mjs` (plain Node, no browser).

| move | beats | the touch | gap |
|---|---|---|---|
| `handshake` | 8 | the grip ON bar 2's downbeat (u 0.5), three pumps down ON beats 6, 7, 8 | 0.53 |
| `highfive` | 4 | the slap overhead ON beat 3 (u 0.5), held 2-3 frames | 0.44 |
| `fistbump` | 4 | knuckles ON beat 3 (u 0.5), then the fists burst open | 0.56 |
| `hug` | 8 | steps land ON beats 2, 3; a criss-cross hug; back pats ON beats 4, 5, 6; steps back ON 7, 1 | 0.56 |
| `handoff` | 8 | a ball handed over ON beat 3 (u 0.25) and back ON beat 7 (u 0.75): the shared-prop example | 0.54 |

## 1. Draw a pair (what a scene does)

```js
// load once (in the scene's prepare): figure.js, pair.js, then the move files and the pair files
await loadScript('scenes/musicvideo/figure.js'); await loadScript('scenes/musicvideo/pair.js');
await FIGURE.load(); await FIGURE.loadPairs();

// every frame
const F = window.FIGURE;
const res = F.drawPair(ctx, 'handshake', b, ['striker', 'archer'], { x: 640, y: 600, h: 330, angle: 'side' });
// res: {a, b (FIGURE.draw's infos), views, poses, rigs, order, patched, phase, gap}
```

- **`F.drawPair(ctx, name, phase, styles, view, o)`:**
  - `phase`: cycles, or the beat context `b` (it locks to the beat with `F.sync`). Both people share one phase.
  - `styles`: `[A's, B's]`, each anything `F.style` takes. Anything that is not a 2-item array is used for both.
    To give both one `[name, overrides]` look, pass it twice.
  - `view`: the **stage view**. `(x, y)` is the screen point of the floor midway between them. `h`, `angle`, `dir`, `tilt`
    are as in `F.draw`. `follow` is ignored: a pair stands where it is put.
  - `o`: `{x, z, turn}` moves and turns the pair on the stage (units, radians); `opts` (the move's opts for both: `seed`, ...);
    `gap` (overrides the move's); `patch: false` (no overlap repaints, section 7); `debug: true` (bones).
- **`F.pairViews(view, gap, o)`** -> `[viewA, viewB]`: each person's own view for that one camera (built on `F.place`),
  each with `.depth` (its anchor's: larger = farther) and `.role`.
- **`F.pairProjector(view, o)`**: stage point -> `[screen x, screen y, depth]`, for floors, rings and labels.
- **`F.pairPoses(name, phase, opts)`** -> `{a, b, phase, gap}`: both poses, without drawing.
- **Side-on** (`angle: 'side'`) shows the gap: A on the left facing right, B on the right facing left, A's right side
  toward the camera. **Three-quarter** (`'3q'`) shows A from the front-three-quarter and B from behind.

## 2. Frames, roles and the gap

- **The stage frame:** its origin is on the floor midway between the two anchors.
  - A stands at stage `(-gap/2, 0)` facing stage +x.
  - B stands at `(+gap/2, 0)` facing -x. So **B's right is stage -z**.
- **Each pose is in its own person's floor frame** (FIGURE.md section 2): x forward = toward the partner.
- **The partner's frame:** a point `(x, y, z)` in A's floor frame is `(gap - x, y, -z)` in B's.
  - **`F.partner(p, gap)`** converts either way: it is its own inverse.
  - `F.partnerDir(d)` does the same for a direction.
- **To and from the stage:** `F.pairStage(p, role, gap)` and `F.pairLocal(s, role, gap)`.
- **The gap** is the anchor-to-anchor distance (units).
  - Pick it so the meeting point is comfortably in reach: about 0.25-0.30 from each shoulder.
    For example the handshake's palms meet 0.265 out at height 0.6, with the elbow at about 110 degrees.
  - Read it with `F.pairGap(name, o)`: `o.gap` overrides `spec.pair.gap`.
  - Aim at `gap / 2`, not a constant, so a scene can change the gap a little.
- **Roles:** `F.pairRole(o)` is `'b'` when `o.role === 'b'`, else `'a'`. `F.pose(name, u)` with no role gives A.
- **Symmetric moves.** The handshake, high five, fist bump and hug do the same thing in each person's own frame: one
  pose function for both roles.
  - A 180-degree turn about the stage centre takes A onto B, right hand onto right hand.
  - So two right hands aimed at `(gap/2, y, z)` in their own frames meet at stage `(0, y, z)` and `(0, y, -z)`: exact.
  - Vary only what does not touch (the free arm, the head) by role or `o.seed`.

## 3. A pair move file

```js
/* scenes/musicvideo/pairs/<name>.js [FIGURE pair move, date]: WHAT IT IS. What each beat does; who touches what. opts. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('<name>', {
    about: 'one line for the reel (under 80 characters)',
    beats: 4,                 // one cycle; at most 8, so the reel's 2 bars show a whole cycle
    accent: [0.5],            // the touch lands ON a beat: a multiple of 1/beats
    views: ['side', '3q'],
    pair: { gap: 0.5 },       // REQUIRED: this is what makes it a pair move
    meet: [{ a: 'palmR', b: 'palmR', from: 0.5, to: 0.52, tol: 0.035, why: 'the touch' }],
    pose(u, o) {
      const gap = F.pairGap('<name>', o), role = F.pairRole(o);
      const p = F.stand({ z: -0.04 });                       // each a little to its own left: right hands line up
      // ... the body, then the hands: F.reach(p, 'armR', [gap / 2 - 0.01, 0.8, 0], 'palm')
      return p;                                              // A's pose, or B's when role === 'b'
    },
  });
})();
```

Then add `'<name>.js'` to `FIGURE.PAIR_FILES` in `pairs/index.js`, below the line that says so.

## 4. Making hands meet

**`F.reach(p, arm, pt, at)`** aims `p[arm]` so a point of the hand lands exactly on `pt` (floor frame).
- IK places the wrist, and the hand sits along the forearm, whose direction depends on the solution.
- So `F.reach` solves 3 times (about 0.004 ms each) until the wrist target settles. It leaves the error under 0.001.
- `at` is the point of the hand that lands on `pt`, one of `F.HANDPOINT`:
  - `'fist'` (the default): the fist's centre;
  - `'palm'`: the open hand's centre as drawn, 1.5 x `BONES.hand` past the wrist;
  - `'knuck'`: the front of the fist;
  - `'wrist'`;
  - or a distance past the wrist.
- It sets `from: 'floor'` and keeps the `w` you set. Set `w` before calling it: with `w < 1` it aims the blend.

**Contact points: `F.pairJoint(R, name, build)`.** A rig's named points (floor frame): everything `F.jointPt` knows, plus:

| name | where |
|---|---|
| `palmL/R` | the open hand's centre as drawn |
| `knuckL/R` | the front of the fist |
| `chest`, `back`, `belly` | the sternum, the middle of the upper back, the front of the waist |
| `bladeL/R` | the top of the back over a shoulder blade (where a hug's upper hand rests) |
| `flankL/R` | the side of the waist, just round toward the back (where a hug's lower hand rests) |
| `lowbackL/R`, `sideL/R` | the lower back either side of the spine; the ribs under the arm |
| `topL/R` | the top of a shoulder |
| `prop0..9` | the first point of `pose.props[k]` (a ball's centre) |

- A trunk point takes `+d` to sit d units off the surface: `'bladeL+0.024'` is where a resting palm's centre is.
- `F.PAIR_TRUNK` holds the trunk points as `[level, angle]`.
- **`F.torsoPoint(R, level, angle, out, build)`** gives any point on the trunk's surface: the same cross-sections
  `F.draw` builds its outline from.
  - `level`: 0 crotch, 1 hips, 2 waist, 3 chest, 4 shoulder, 5 top; fractions blend.
  - `angle`: 0 = the front, pi/2 = its right, pi = the back, -pi/2 = its left.
- `F.torsoLevels(R, build)` and `F.torsoDist(levels, p)` give the cross-sections and the signed distance to the surface
  (- inside).

**Aiming at the partner's body** (the hug):
- Solve the partner's body inside the pose: `const R2 = F.solve(body(u, other))`.
  - Only the trunk matters, and the arms never move it.
  - In a symmetric move it is the same body: `F.solve(body(u))`.
- Take its point and bring it into your own frame: `F.partner(F.torsoPoint(R2, level, angle, 0.024), gap)`.
- That is exact, because B's pose at the same phase is computed the same way.
- `F.pairBuild(o, 'partner')` is the partner's build (drawPair passes `opts.builds`). Use it so a hand lands on a broad
  partner's real surface.

**Getting there and away.**
- Blend from FK (`w` 0) to the target (`w` 1) on the way in, and back on the way out.
- With `w < 1` the wrist moves on a straight line between the FK wrist and the target. Near the partner that line can
  cut through them: the hug's first version put an arm 0.021 into the partner's back on the release. So:
  - keep `w` at 1 and move the target round the partner first (the hug's `pathHi` / `pathLo`: the point slides round the
    trunk and lifts off as `c` goes to 0), and only then blend `w` down;
  - keep every target within reach while `w > 0`. The hug clamps it to 0.335 from the shoulder: the palm reaches 0.348.
    `F.check` counts a miss whenever `w > 0`.
  - give the arms that pass on the same side of the pair different heights (the hug's right arms open high, left arms
    low), or they cross on the way in.
- **A touch ON the beat:**
  - a `U.track` key with `hit: true` arrives at speed and stops dead (`highfive`, `fistbump`);
  - a second key at the same point with `stop: true`, 0.02-0.025 later, holds the touch for 2-3 frames;
  - a smooth arrival (`U.smooth`) reads as settling, which suits a grip (`handshake`).
- **The hands don't sink in:** stop each hand at its surface: two palms `0.012` short of the centre, two sets of knuckles
  `0.004` short.

## 5. Shared props (an object handed over)

**The convention (`handoff.js`):**
- The prop always lives in **A's** `props`, in A's floor frame. A meet contact names it `'prop0'`.
- Its path is written once, for whoever is giving, in the giver's floor frame. In the half where B gives, the same path
  is converted with `F.partner`.
- Each hand that holds it aims its palm at the prop's surface (`F.reach`): B's targets are the ball converted with
  `F.partner`. So B's hand meets A's prop exactly, and B's pose never needs A's: both know the ball from the phase.
- **To loop**, a prop that goes A -> B must come back B -> A in the same cycle (the handoff does both in 8 beats).
  Or end the cycle where it started.
- **Hand shapes:** hold a ball with `'open'` hands, the palm just under it and a little toward the holder
  (`palmUnder`). Two palms under one ball read as a handover.

**Depth limitation.**
- `F.draw` sorts a prop only with its owner's parts, so on its own A's ball would sort against A's body even when B holds it.
- `F.drawPair` makes each prop a piece of its owner and repaints it over the other person where it is nearer
  (section 7). That covers a ball or a box.
- **Not covered:** a long prop that passes in front of one part of B and behind another in the same frame. Only the
  prop's end points are tested.
- **A prop must not live in B's props AND A's at once:** it would be drawn twice.

## 6. Meet contacts (`spec.meet`)

`{a, b, from, to, tol, off, why}`:
- **`a`, `b`:** points of A and B (`F.pairJoint` names).
- **`from`, `to`:** the window in phases. It wraps past 1 when `to < from`; `from === to` is one instant.
- **`tol`:** how far apart the two points may get (default 0.035).
- **`off`:** an expected distance, for a hand on a ball. The check is then `|distance - off| <= tol`.
- **`why`:** a few words for the report.

`F.checkPair` measures each window in the stage frame and reports the worst distance and where.
- **Windows cover only the touch.** End them where the hands start to leave (the hug's pats end where the hand lifts for
  the next one; its windows end at 0.68 where the unwrap starts).
- **A symmetric contact one way round is the same number the other way.** The hug lists both so the report shows both.

## 7. How drawPair paints two people

1. **Both ground shadows first**, then both bodies with `shadow: 0`.
   - So one person's shadow never darkens the other's shoes.
   - The shadow is figure.js's `groundShadow`, copied into pair.js. If the core's shadow changes, copy it again.
2. **The bodies, the farther first** (by anchor depth).
   - Side-on, the two anchors are at the same depth. The one whose overlapping parts are nearer more often goes on top.
3. **Patches.** Two figures can interleave: a hand in front of the partner's back, the partner's arm behind one's chest.
   No whole-figure order gets that right. So drawPair:
   - cuts both bodies into pieces: limb halves, hands, feet, five trunk bands, neck, head, props;
   - finds every place a piece of one overlaps a piece of the other on screen;
   - wherever step 2 put the farther piece on top, repaints the nearer piece's whole figure clipped to that piece
     (its rim included), farther first;
   - pieces of one figure that come one after another share one repaint (the clip is the union of their capsules).

   The repaints reuse `F.draw`, so the look is the core's. `res.patched` lists the pieces and `res.repaints` counts the
   clipped redraws. `&patch=0` in the review scene turns them off to compare: without them the hug's near arms vanish
   behind the partner.

**Limits:**
- Depth is compared along the pieces' centre lines, which is approximate where two pieces are at nearly the same depth
  (within 0.002 it keeps step 2's order).
- A repainted piece's 1-2 px edge darkening is painted twice.
- A clip is a capsule round the piece plus the rim width. A part of the same figure behind the piece and inside that
  margin is repainted too.

**Sizes and builds:**
- **Same size:** drawPair draws both people at `size` 1, because a contact measured in units only holds for two people
  of the same size. To make the pair bigger or smaller, change `view.h`.
- **Builds:** `build` (girth) may differ. drawPair passes `opts.builds = [A's, B's]` so a move can aim at a broad
  partner's real surface (the hug does). Every move passes `check_pairs_node.mjs --builds` at 0.88 and 1.18, mixed
  either way.
- **Cost** (headless Chromium, 2026-12-04):
  - a pair takes about 0.25-0.4 ms to draw;
  - the handshake's three-quarter grip adds 0-1 repaint;
  - the hug adds 2-7 repaints (about 0.5-0.7 ms);
  - the others need none.

## 8. Rules

- **Everything in FIGURE.md section 9 holds:** pure poses (no `Math.random`, no clocks, no state between frames), no DOM in
  moves, no core edits for one move.
- **Contacts by construction.** Aim hands at points computed from the poses, never at hand-tuned numbers that only look
  close. A meet must pass by tens of thousandths, not luck.
- **Both people pass `F.check` on their own:**
  - feet never slide;
  - targets in reach, also mid-blend;
  - no knee backwards;
  - seamless loops.
- **Stepping pairs:** a split stance (one foot in, one out) needs the pelvis lowered too, or the back leg runs out of reach.
  The hug dips while a foot flies or the stance is split.
- **No arm through the partner.** Keep `pen` under 0.02.
- **Readable in both views.** A pose that reads side-on can put a hand over a face in three-quarter (or the other way).
  Look at both rows of the strip.

## 9. Test a pair move

```bash
# Run from the repository root.
export RENDER_ROOT=$(pwd)
node tools/check_pairs_node.mjs                       # the numbers (must say ALL PAIR MOVES PASS)
node tools/check_pairs_node.mjs --strip hug           # plus the contact points at u = 0, 0.1 .. 0.9
node tools/check_pairs_node.mjs --builds 1.18,0.88    # with these builds for A and B
python -I scripts/musicvideo/stills_at.py --scene "musicvideo-pairs&mode=strip" 0.5 1.5 2.5 3.5 4.5   # one still per pair move
python -I scripts/musicvideo/stills_at.py --scene "musicvideo-pairs&mode=strip&moves=hug&at=0.25,0.375,0.5" 0.5   # chosen phases
python -I scripts/musicvideo/check_frames.py --scene musicvideo-pairs 16.9 23.0 27.5               # must say ALL IDENTICAL
# Export this demo with a compatible video renderer; example output: out/pairs-reel-v1.mp4
```

Use your installed Python interpreter with `-I`; resolve output paths from the repository root.

**`check_pairs_node.mjs` prints, per pair move:**
- one row per role with `check_moves_node.mjs`'s columns: `slide`, `miss`, `kneeB`, `elbW`, `below`, `loop`, `pop`;
- each meet's worst distance against its `tol`;
- the clashes:

| measure | what it is | must |
|---|---|---|
| `pen` | the deepest an arm (upper arm, forearm, hand) of one goes into the other's trunk or head | < 0.02 |
| `armX` | the deepest an arm of one goes into an arm of the other (hands with hands are the contact, left out) | < 0.02 |
| `legX` | the deepest a leg of one goes into a leg of the other | < 0.01 |
| `body` | the deepest the two trunks or heads go into each other (a hug's chests may press a little) | < 0.03 |

`F.PAIR_LIMITS` holds these limits. `--builds` (or `F.checkPair(name, {opts: {builds: [1.18, 1.18]}})`) checks other
builds.

**The review scene, `index.html?scene=musicvideo-pairs`:**
- **The reel** (the default): each pair move for 2 bars from film time 15.125 s (hook 1's first downbeat), side-on (left)
  and three-quarter (right).
  - `&move=<name>`: one move, 4 bars. `&moves=a,b`: just these.
  - Each view has floor ticks 0.1 apart in the stage frame (planted feet must stay put against them), and a gold ring on
    the floor and round the contact as each accent lands.
  - The header shows the contact's live distance.
- **`&mode=strip`:** one still per pair move (frames 24k.. = move k): 6 poses across one cycle (`&n=4..8`), side-on on top,
  three-quarter below, with each pose's meet distance.
  - `&at=0.5,0.625` picks the phases.
  - `&views=front,back-3q` changes the two views.
  - `&debug=1` adds the bones and lists the patched pieces.
  - `&patch=0` turns the patches off.
- `info().test.from` is 15.125 for the reel and 0 for the strip, so the tools take film times or plain seconds.

**Look at it:**
- at full size and the 475 px copies;
- both rows;
- the hands must really meet;
- no arm may go through a body;
- the two must read as two people doing something together.

## 10. Worked example: `handshake`

`scenes/musicvideo/pairs/handshake.js`, step by step:
1. **The beat.**
   - `beats: 8`: the reel's 2 bars are one cycle.
   - The grip at `u = 0.5` is the second bar's downbeat. The pumps go down ON `0.625, 0.75, 0.875`.
   - `pumpAt(b)`: one beat down to the first pump, then `0.5 + 0.5 cos(2 pi (b - 1))`, down ON every beat and up
     between, ending level at the release.
2. **The stance.**
   - `F.stand({z: -0.04, stagger: 0.05})`: each stands a little to its own left with the right foot ahead, so the right
     hands meet straight ahead.
   - The trunk leans in and twists left as the hand comes in, so the right shoulder comes forward.
3. **The hand.**
   - The palm aims at `[gap / 2, 0.6 - PUMP * g, 0.0125]` with `F.reach(..., 'palm')`.
   - B does the same in its own frame, so the two palms are 0.025 apart across the centre line: palm to palm.
   - `w` eases in over beats 3-4 and out after the third pump.
4. **The check.**
   - `meet: [{a: 'palmR', b: 'palmR', from: 0.5, to: 0.875, tol: 0.035}]`: the worst is 0.025, all the way through the
     pumps.
   - Both roles: slide 0, miss 0. `pen` 0.

## 11. For the single-move tools

Pair moves are in `F.moves` like any move (they have `spec.pair`).
- **Lists of single moves** (the moves reel, the moves strip, `check_moves*.js`) should skip them:
  `F.list().filter((n) => !F.moves[n].pair)`.
- `F.pairList()` lists the pair moves.
- **On their own:** `F.pose('hug', u)` and `F.draw` show person A alone. The pair only makes sense through `F.drawPair`.

## 12. Not done (yet)

- **Same size only:** both people are drawn at size 1. A child and an adult would need a move that solves each partner
  at its own scale.
- **No hand rotation:** hands are mittens along the forearm. A grip is two palms side by side; a high five is two
  mittens tip to tip.
- **No collision response:** contacts are designed, not simulated. A move that changes one person's path must
  recompute the other's targets.
- **Two people only:** no group moves (a three-way high five, a huddle).
- **Patches are an approximation of a merged depth sort** (section 7). A merged painter would need `F.draw` to hand out
  its parts (a core change).
