# Moves, round 2 (moves2-lab, 2026-11-25 evening)

Swords that swing, spears that thrust, shields that block, a hit reaction and a crawl that reads.
Sheet: `catalog/moves2-sheet.png` (and `-475`). Proofs: `clips/duel-battlefield.mp4`,
`clips/crawl-outpost.mp4`, stills in `review/moves2/proof/` (full size and 475 px).
Staging scenes (in the catalog's moves section): `scenes/g4a-sword.js`, `g4b-hits.js`, `g4c-crawl.js`, `g4d-spear.js`.

## 1. Held props that follow the hand's rotation (`moves/_grip.js`)

Opt-in per held item, so nothing that exists changes:

```js
items: [FILM.hold('sword', { hand: 1, follow: true }),
        FILM.hold('shield', { hand: 0, follow: true, field: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross' })]
FILM.hold('spear', { hand: 1, hand2: 0, follow: true })    // two hands: the shaft runs through both grips
FILM.hold('banner', { hand: 1, follow: true })             // hand2 for two hands
```

- **One hand (sword, banner, a one-hand spear).** The prop's axis is a direction in the actor's heading frame
  `[forward, right, up]`, sprung like the arm channels (same rate and damping, so it has the arm's overlap), then
  kept within the wrist's reach of the forearm (`wristMax`, 2.4 rad): when the arm goes past, the blade goes with it.
  Who sets the direction, each tick: the item's own `wa` / `cock` (a wrist angle from the forearm toward a cock
  direction; the default for a sword is the blade up and forward from the fist), then the current MOVES segment's
  `grip: { r: { dir: [f, r, u] }, l: { face: [f, r, u] } }` (or a function of the move's local time). The melee
  moves key `dir` alongside their hand paths, so the blade goes behind the shoulder in a wind-up, over the top, and
  ends in line with the arm. A pole in one hand (spear, banner) instead stays upright and leans with the hand's
  offset from the shoulder (`tilt`, 0.9), so it tilts with the hand; it has no wrist limit.
- **The edge leads**: a follow sword's flat lies across the plane of the forearm, so its edge cuts.
- **Two hands (`hand2`).** While a move puts both hands on the shaft (its grip says `r: { two: true }`, as
  `spearThrust` does), the axis runs from the primary hand's grip through the second hand's grip, so both hands are
  on the shaft by construction, whatever the arms do (and the close-up painter grips with both). It blends in and
  out over about 0.15 s; between such moves the pole is held upright in the primary hand.
- **Shield.** Strapped on the forearm: the shield's plane holds the forearm, its face points along `face`
  (heading frame, made perpendicular to the forearm), its top rolls with the forearm (`roll`, 0.55). Default face
  from the shield's own `face` angle (0.85 rad out from straight ahead); `shieldBlock` turns it square to the blow.
- **Close-up hands agree.** The item writes the grip axis on the tick's skeleton (`S.gripT[hand]`); the hand
  painter turns the fist so its thumb side is that axis and the fingers wrap it. `hand2` grips too. Checked in the
  duel's close shot (`review/moves2/cu2.png`: the painted fists wrap the hilts through the wind-up, the cut and the fall).
- Options: `follow`, `hand`, `hand2`, `wa`, `cock`, `tilt` (poles), `face` (angle) or `faceV` (vector), `roll`, `wristMax`,
  `gripHz` (spring rate, 4 = the arm's), `center` (sort point), `depthBias`, and the prop's own options.

| prop | holds up | doesn't |
| --- | --- | --- |
| sword | the blade follows the forearm through every cut (mp4 stepped frame by frame: wind, over the top, through); the edge leads; reads at 475 px against the sky | at rest without a move (an idle) it settles to the default angle, not the move's last one; use `swordGuard` between moves |
| shield | turns with the forearm; square to the blow in `shieldBlock` and reads as a block from a three-quarter view | side-on to the lens it is edge-on (true, but it hides the block: stage blocks at three-quarter); flung flat in a fall |
| spear (two hands) | the shaft runs through both hands and levels as the move brings the hands onto it; `spearThrust` drives it along its own line and reads as a thrust at 475 px (`g4d-spear`); upright in one hand between moves | the battlefield charge still swaps two items (no walk puts both hands on a levelled shaft yet); one staging test only |
| banner | one hand: the pole stays upright and tilts as the hand moves (`g4d-spear`, a wave); `hand2` as for the spear | one test only; the cloth turns with the pole's frame, not with the wind |
| rifle, pistol | unchanged: the weapon layer already keeps both hands on them | |

## 2. Melee, round 2 (`moves/melee2.js`)

All keyed in the heading frame: the hands by IK along paths of `[forward, right, up]` points, the elbows by hints,
the blade by `dir`, the shield by `face`. Each starts from where the hands are (the first hand key is the live
wrist; IK ramps up from its live weight). Impact times are fixed per move (`MOVES.MELEE2.IMPACT`, scaled by
`1 / tempo`), so the answer starts with `t: impact - answerImpact`:

```js
const I = MOVES.MELEE2.IMPACT;
A: M.cut({ kind: 'over', at: 'B', stopped: true, t: 0.35 })                 // impact at 0.35 + I.cut.over
B: M.parry({ kind: 'high', at: 'A', impact: 0.36, t: 0.35 + I.cut.over - 0.36 })
```

| move | call | holds up | doesn't |
| --- | --- | --- | --- |
| swordGuard | `swordGuard({ dur, at, low })` | the stance: left foot forward, blade up, shield across; `low` drops the shield (a tired guard that opens the body) | breathing only; no circling or footwork |
| cut over | `cut({ kind: 'over', at, stopped, lands, tempo })` | wind behind the shoulder, over the top, through: reads as a cut at 475 px; `stopped` ends at the meeting point and rebounds | the arc is IK keys (four points); a slower tempo shows the corners |
| cut side | `cut({ kind: 'side', ... })` | from the right, a flat sweep with the torso's twist; reads against a raised shield | from the right it always meets the opponent's shield side: to land a cut, go over the top or thrust |
| thrust | `thrust({ at, lands, tempo })` | chamber at the hip, a lunge with a step, the blade in line with the arm | the lunge is fixed (0.36 m step); doesn't aim at a moving target |
| parry high | `parry({ kind: 'high', at, impact, hold })` | the blade across over the head, a jolt at the blow | side-on, the cross is foreshortened: it reads from a three-quarter view |
| parry right | `parry({ kind: 'right', ... })` | the blade upright on the sword side | the weakest read of the four guards; a small change of silhouette |
| shieldBlock | `shieldBlock({ at, impact, hold, high })` | the shield up square to the blow, the body braced and rocked back, a rear-foot step | one height (`high: false` lowers it) |
| strike | `strike({ kind: 'over' \| 'side' \| 'thrust', at })` | a cut or thrust with `lands: true`: it stops in the body (a bite) and pulls out; the duel's lands on the sword-side shoulder | no blood, no cloth damage; the blade's tip goes into the body (no clipping at the surface) |
| spearThrust | `spearThrust({ at, high, tempo })` | both hands on the shaft, a lunge along the shaft's own line; reads at 475 px | one staging test (g4d-spear); not in a proof scene |

**The existing melee and takedown moves, second round.** Reviewed from their catalog strips at 475 px
(`review/moves2/old-melee.png`), not reworked: the punches read as boxing, the kick as a kick, the duck as a duck,
`takedown` as a grapple to the ground; at that size they are silhouettes against the backlight, and the back dodge
is only a lean. They hold no props, so the grip layer doesn't touch them. All 69 existing move strips in
`catalog/moves/` re-rendered pixel-identical to engine-v3's (the old `crawl` included). The verdicts in
`moves/MOVES.md` stand.

## 3. The hit reaction (`moves/hit.js`)

```js
M.hit({ from: 'A' | 'front' | 'back' | 'left' | 'right' | [x, z], by: 'blade' | 'bullet',
        react: 'flinch' | 'stagger' | 'fall', at: [f, s, y], t })
```

- The blow arrives at the move's start: give `t` as the attacker's impact time.
- Every kind starts with the impact: the chest is driven with the blow (a blade pushes through in 0.07 s, a bullet
  snaps in 0.035 s at 0.6 the size), the head lags, the arms fly; then the body folds round the wound and the near
  hand comes to it (IK, in the body's frame).
- `flinch` (0.8 s): the fold, a catch, back up. `stagger` (about 1.6 s): three steps going with the blow, each
  shorter, arms out for balance, then it rights itself. `fall`: the impact, then `MOVES.fall`: backward when the
  blow came from in front, forward from behind, onto the knees from a side (`fallDir` overrides).

| reaction | holds up | doesn't |
| --- | --- | --- |
| flinch | reads at once at 475 px (g4b, F) | the arms fling wide on a bullet: a little theatrical |
| stagger | three steps with the blow, front or side; tells apart from a fall at phone size | the recovery is a plain return to standing |
| fall | the impact into `fall` backward or forward: reads as going down; the duel's B falls on his back | it is two moves joined: a small hitch where `fall` takes over |

## 4. The crawl (`moves/crawl-low.js`)

```js
perf: M.seq(M.goProne({}), M.crawlLow({ dist: 1.75, speed: 0.34 }))
```

- `crawlLow({ dist, speed, stride })`. Same-side elbow and knee (a stealth-game crawl): one forearm slides forward
  (the hand lifts a hand's height) while the knee on that side draws up OUT TO THE SIDE; then the planted forearm
  pulls and the drawn-up leg pushes and the body slides one stride, belly down, while the other foot drags along.
  The spine bends toward the reaching side, that hip lifts, the head stays up and bobs a little with each pull.
- The knees go out through the actor's `kneeHint` hook only while the move runs (as `_drama`'s `kneeUp` does), so
  no core change.
- **Fixed from the old crawl:** the 19 cm IK miss (now 0: the trailing foot drags with the body instead of staying
  planted out of reach) and the knee sticking up (the knees go out sideways, at ground level; the elbows out and on
  the ground). The old `crawl` is left as it was, so its frames don't change: use `crawlLow`.
- Stepped frame by frame in the mp4 (shot 2, frames 70-85, `review/moves2/mp4c.png`): continuous, no pops.
- **Doesn't:** the feet stay toes-down (the engine's foot can't lie on its inner edge), so from behind the boots
  stand up a little; the slung rifle sticks up off the back.

## 5. The moves lab's logged core changes

Not done: the full checks take 16 minutes on this laptop with the other builder rendering, and there wasn't time
to run them twice. Two of the nine are already in engine-v3 (`FILM.make` checks `typeof p.step` (8) and passes the
frame to `p.depth(cam, fi)` (5)). `crawlLow` again uses the actor-option workaround for a per-segment knee hint
(logged change 1); the held-object change (9) is untouched.
