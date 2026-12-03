# Animals: a working dog, and a horse with a rider

Animals are 3D skeletons painted as gouache masses with the rim light, so they turn with the camera the way the
people do. Their paws and hooves are planted, and a planted foot never moves.
- **Files:** `animals/quadruped.js` (shared core), `animals/dog.js` (shepherd, plus `breed: 'retriever'`),
  `animals/horse.js`.
- **Core changes:** see `PORT-NOTES.md`.
- **Catalog:** `catalog/animals-sheet.png`, 25 labelled filmstrips (single rows in `catalog/animals/`), and
  `catalog/animals-sheet-small.png`.
- **Proof clips:** `clips/proof-dog.mp4` (heel, stop, sit, look up, run, jump) and `clips/proof-horse.mp4` (trot
  along the waterline, then canter, with the camera swinging round).
- **Stills:** `stills/proof-*.png`, `stills/cat-*.png`, `stills/dog-retriever-*.png`, each with a `-475` copy.
- **Staging scenes:** `scenes/dog-gaits.js` (clip `clips/dog-gaits.mp4`), `scenes/dog-retriever.js` (clip
  `clips/dog-retriever.mp4`), `scenes/horse-left-lead.js`, `scenes/cat-dog.js`, `scenes/cat-horse.js`,
  `scenes/cat-coats.js`.

## In a scene

An animal is a cast entry with `animal: '<name>'`. The loader fetches `animals/<name>.js` and its `quadruped` core.

```js
cast: [
  { name: 'handler', costume: 'work-vest', x: 2.2, z: 10, th: Math.PI, perf: [...] },   // a person: listed before the dog
  { animal: 'dog', name: 'dog', coat: 'shepherd', x: 2.3, z: 9.4, th: Math.PI,
    perf: [ { type: 'heel', handler: 'handler', side: 'left', dur: 6.75, pant: 0.7 },
            { type: 'move', path: [[-11.5, 9.4], [-26, 9.4]], speed: 7.4, accel: 4.6, stop: false,
              jumps: [{ x: -11.5, z: 9.4, h: 0.42, len: 1.8 }] } ] },
  { animal: 'horse', name: 'horse', coat: 'bay', x: -15, z: 14.2, th: 0,
    rider: { name: 'rider', costume: 'work-vest', body: { height: 1.74 } },
    perf: [ { type: 'move', path: [[30, 14.2]], speed: 6.2, v0: 3.3, speedAt: (s) => (s < 11 ? 3.3 : 6.2) } ] },
],
props: [{ prop: 'rock', x: -11.5, z: 9.45, w: 0.75, d: 0.85, h: 0.4 }],
```

### Cast entry fields

**For both animals:**
- `animal`, `name`, `x`, `z`, `th` (heading; 0 faces +x);
- `size`: 1 is the standard build, and lengths scale. Gait speeds scale by the square root of `size`.
- `coat`: a colour preset;
- `look`: individual colours, laid over the preset;
- `pose`: the starting pose, `'stand' | 'sit' | 'down'`;
- `seed`: varies the small life;
- `perf`: the performances.

**Dog only:**
- `breed`: `'shepherd'` (default) or `'retriever'`;
- `coat`: for the shepherd `shepherd` (black and tan), `sable`, `black`, `cream`, `red`; for the retriever
  `yellow`, `chocolate`, `black`;
- `look` keys: `coat`, `saddle` (back and neck cape, or `null`), `mask` (muzzle), `legs`, `tail`, `ears`, `nose`,
  `tongue`, `eye`, `bush` (tail thickness, default 1), `rimK`.

**Horse only:**
- `coat`: `bay`, `chestnut`, `grey`, `black`, `palomino`;
- `lead`: `'left'` mirrors every footfall pattern, giving a left-lead canter (RH, then LH+RF, then LF). The default
  is the right lead. The core also reads `lead` for a dog's gallop;
- `look` keys: `coat`, `points` (lower legs), `mane`, `tail`, `hoof`, `muzzle`, plus tack: `saddle`, `cloth`,
  `tack`, and `saddled: true` (tack without a rider);
- `rider`: an ordinary person spec. It takes `name`, `costume`, `look`, `body`, `items`, plus riding options:
  - `post`: rising trot, default on;
  - `lean`: extra forward lean;
  - `leathers`: stirrup length in m, default 0.56;
  - `look(R, horse)`: returns a point for the rider to look at;
  - `over`: channel overrides, as in FIG.

## Performances (`perf`)

They run in order. A segment without a `t` starts when the previous one ends, plus its `gap`.

| type | what it does | options |
| --- | --- | --- |
| `move` | Travels a Catmull-Rom path. Speed picks the gait: dog walk, trot, gallop; horse walk, trot, canter. Transitions blend the footfall pattern over about half a second. From a sit or a down it stands up first (0.45 s). | `path` `[[x,z],...]`, `speed`, `v0`, `accel`, `decel`, `stop` (false: no braking at the end), `speedAt(s, total)` (a speed profile along the path), `look` (an actor name or a point to look at while moving), `jumps` `[{x, z, h, len}]` (a jump where the path crosses x,z: `h` is the body's lift, `len` the flight length), `chan` (base channel overrides), `over` (per-frame overrides), `bendK`, `blend` |
| `hold` | Stands, or keeps a pose, with small life. The dog has breathing or panting, ear flicks and small looks. The horse adds tail swishes in bursts and a weight shift onto one hind. | `dur`, `pose` (`'stand'`, `'sit'`, `'down'`, `'alert'`, or the horse's `'graze'`), `pant` (0..1), `wag`, `wagHz`, `look` (an actor name or a point; turns the head), `lookW`, `chan`, `over`, `blend` |
| `sit` / `down` / `stand` | A pose change. The feet step to the new pose by themselves: a sit tucks the hind feet, a down walks the forefeet out. The channels follow staged timings: the hips lead the sit, the chest leads the down. | `dur`, `pant`, `wag`, `look`, `lookFrom`, `lookW`, `chan`, `over` |
| `turn` | Turns on the spot. The head leads, the spine bends and the feet step round. | `by` or `to` (radians), `dur` |
| `act` | Keyed channels from the current pose, for an alert, barks, a head toss and so on. | `keys: [{t, c: {...}, e}]`, `pose`, `dur`, `look` |
| `heel` (dog) | Follows a person at their side and matches their speed (walk or trot as needed). When they stop, it stops, sits and looks up at them; when they move off, it stands and follows. | `handler` (name), `side` (`'left'` by default, `'right'`), `lat` (0.6 m), `back` (0.1 m behind their hips), `dur`, `sit` (false: no sit), `sitDelay`, `lookUp`, `glance` (looks up now and then while walking), `pant`, `wag`, `vmax`, `accel` |

**Channels** for `chan`, `over` and `act` keys:
- `hipH`, `shH`: hip-joint and shoulder-joint heights, in metres at size 1;
- `pf`: forward shift;
- `arch`: spine up, + gathered;
- `bend`: spine sideways;
- `neck`: neck elevation, in radians;
- `neckYaw`, `headYaw`: + is left;
- `head`: nose down, in radians from horizontal;
- `tilt`;
- `tail`: carriage, + up from straight back;
- `tailYaw`, `wag`, `wagHz`;
- `ear`: for erect ears 0 is up and 1 flat back; for drop ears 0 hangs and 1 flies back;
- `mouth`: 0..1;
- `sit`, `down`: 0..1 leg folding;
- `lookW`, `lookAt`.

## How it works

The heading of `quadruped.js` has the full notes.

**Girdles and feet:**
- The hips and shoulders sit `Lb` apart, and their heights are channels.
- Each foot is planted at a fixed point or in one swing between two plants.
- In a gait, one phase clock and per-foot offsets give the footfall:
  - walk `[LH 0, RH .5, LF .25, RF .75]`;
  - trot `[0, .5, .5, 0]`;
  - canter `[0, .3, .3, .6]`;
  - gallop `[0, .1, .5, .6]`.
- Speed sets the gait coordinate. The offsets and the duty factor blend through transitions.
- A landing target is where the girdle will be at mid-stance, updated until 72 % of the swing.

**Legs:**
- The lowest segment (hock to paw, carpus to paw, cannon) is angled by where the foot is under the girdle. In
  swing it folds: the forefoot flips up, the hind paw trails.
- 2-bone IK then runs from the girdle joint, with the stifle forward and the elbow and hock back.
- The scapula slides with the foreleg for reach.
- A girdle lowers softly when a planted foot is out of reach.
- A foot left too far behind steps at once (a reach trigger).

**Standing:** the foot furthest from where it should stand steps, one at a time (two on a diagonal in a turn).

**Jumps:** a gallop stride whose suspension stretches over the obstacle:
- hinds still in the air come down by the take-off;
- the hinds push off together and the forefeet leave just before;
- swings that would land in the flight are stretched to the landing and tuck under the body;
- the clock is re-phased in the air so the gallop resumes in step.

**Painting:**
- One body mass: torso slices along the spine (view-dependent widths, plus the slice ellipses for end-on views),
  the neck slices, and the thighs and upper arms.
- Lower legs and paws or hooves; head (skull, muzzle, jaw; jowl and face); ears; tail.
- The species paint function returns parts with camera depths, so a rider's parts and the horse's sort together.

## Review tools

- `python -I scripts/gaitprobe.py <scene> <actor> [f0 f1]` prints the footfall diagram ('#' planted), speed, foot
  slide (must be 0) and IK misses (floating paws).
- `python -I scripts/segtimes.py <scene> <actor>` prints when each segment starts, the speed by frame, and the jumps.
- `python -I scripts/animals_sheet.py` writes `catalog/animals-sheet.png` and the single strips in `catalog/animals/`.

## What holds up and what doesn't (judged at 475 px wide and at full size)

### Dog (shepherd)

**Holds up**
- **It reads as a German-shepherd-type working dog** at 475 px in wide and medium-wide shots: erect ears, long
  muzzle, black-and-tan saddle, deep chest and tucked loin, angled hocks, bushy saber tail. It turns with the camera
  (three-quarter front, side, head-on) because it is a 3D skeleton.
- **The footfall is correct, from the gait probe:**
  - walk: the lateral sequence LH, LF, RH, RF, duty about 0.65;
  - trot: diagonal pairs LH+RF and RH+LF locked together, with a one-frame flight per beat at 3.2 m/s;
  - gallop: 4 beats (LH, RH, then LF, RF) with both suspensions; in the gathered one the spine arches with the legs
    under the body, in the stretched one it extends;
  - speed drives the gait, and walk to trot to gallop and back blend over about half a second.
- **Paws plant.** Planted paws never move (measured slide 0 in every scene). IK misses (a paw the leg can't quite
  reach) are 0 to 7 mm in the steady gaits.
- **Poses:** sit (the hind feet tuck, the haunches go down, the forelegs stay straight), down (the forefeet walk
  out, a sphinx down), stand up, turn on the spot, alert, bark (mouth snaps), panting with the tongue out, tail wag
  and ear flicks.
- **Jump:** the stride runs on into the rock, the hinds drive off together, a 0.25 s flight with the forelegs tucked,
  the forefeet land first and the hinds follow, then straight back into the gallop. Clean at 475 px.
- **Heel:**
  - it holds the handler's left side at his walking speed;
  - when he stops, it stops, sits on its own and looks up at his face; he looks down at it;
  - when it is sent off, it stands, accelerates through trot into gallop and jumps.

**Doesn't, or is weaker**
- **The walk cadence is a little quick** (about 1.4 Hz at 1.3 m/s, against about 1.2 Hz for a real shepherd). I
  cap the stance sweep so planted paws stay reachable, and that shortens the stride. It reads as busy rather than
  wrong.
- **The launch from a sit at a hard acceleration** stretches one leg about 8 cm for one frame (7.4 s in proof-dog).
  It is not visible at speed.
- **The paws are simple ovals,** with no toes or pads. The carpal flip of the forefoot in the trot only reads in
  medium shots.
- **The tail is procedural:** a wag, a sway and a carriage per gait, but no inertia. It doesn't swing through on a
  stop.
- **Heel is a spring follow.** On a sharp turn by the handler the dog swings wide. A heel round a 180-degree turn on
  the spot is untested.
- **Sit timing:** the second hind foot can step in a beat after the haunches start down. A real dog tucks in one
  motion.
- **The coat is flat masses:** no fur breakup or ruff, the same as the people's clothes having no folds.

### Dog, second type (retriever, `breed: 'retriever'`)
- Level topline, a broader and shorter muzzle, drop ears that hang and fly back at speed (they flop on the springs),
  an otter tail carried near level, and coats yellow, chocolate and black.
- It uses the same gaits, poses and performances. See `scenes/dog-retriever.js`.

### Horse (with and without a rider)

**Holds up**
- **It reads as a horse with a rider** at 475 px: a bay with black points, a dark mane and tail, a pale saddle cloth
  and saddle, reins from the hands to the bit, hooves. Other coats: chestnut, grey, black, palomino.
- **The footfall is correct, from the gait probe:**
  - walk: 4 beats, with the head and neck nodding down as each forefoot lands;
  - trot: diagonal pairs locked together, the body springing from diagonal to diagonal, the head steady;
  - canter: 3 beats, right lead (LH, then RH+LF together, then RF);
  - slide 0, IK miss 3 mm at most.
- **Canter rocking:** the forehand rises as the hinds land and drops onto the lead fore, and the neck and head rock
  with it. Walk to trot to canter blend by speed.
- **The rider is the engine's own human figure** in any costume:
  - seated on the saddle, feet in the stirrups, knees round the barrel;
  - the far leg is hidden behind the horse and the near leg is drawn over it (one depth sort);
  - hands low over the withers on the reins, which follow the horse's mouth at the canter;
  - rising trot: up with one diagonal, down with the other;
  - at the canter the seat goes with the horse's back and the upper body stays quiet.
- **Standing life:** tail swishes in bursts, the head looks about, ear flicks, a weight shift onto one hind. Grazing:
  the neck goes down and the muzzle reaches the sand.

**Doesn't, or is weaker**
- **The head is one convex wedge** (jowl to muzzle) with dot eyes and nostrils. It reads from the side and three
  quarters; from straight ahead it is a plain narrow shape.
- **The hooves are small dark blocks,** and the fetlock is only a bump.
- **Leads:** both canter leads work (`lead: 'left' | 'right'`, checked with the probe in
  `scenes/horse-left-lead.js`), but the lead is fixed per performance. There is no flying lead change and no
  gallop.
- **The rider's lower leg hangs from the stirrup:** no heel-down pitch, no leg aids. No mount or dismount.
- **No tack beyond** the saddle, cloth, reins, noseband and a cheek strap: no breastplate, no girth line.
- **The posting rise is about 8.5 cm.** That reads at a medium shot but is small in a wide one.

### Both
- Determinism: proof-dog frames 150 and 220, proof-horse frame 120 and dog-retriever frame 120 are bit-identical
  whatever the render order and in fresh browsers (`scripts/check_determinism.py`).
- Render cost: about 9 ms of JS per frame for the dog proof, with a handler, a dog, a rock and the full beach.
- The core changes leave the people untouched. All 17 v2 beach test frames re-rendered bit-identical (0 pixels
  differ); see `review/beach-port/animals-compare.txt`.
