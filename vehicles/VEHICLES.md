# Vehicles lab

This is a test bed copied from engine-v2: engine, scenes, scripts, stills and notes. engine-v2's `review/` and
`clips/` folders were not copied, and its brief is in `base-ref/engine-v2-brief.md`. Every vehicle is a set of 3D
parts in its own local frame (f forward, u up, r right, in metres, with u = 0 on the ground under the wheels or
on the waterline). The parts are projected through the engine camera, so the vehicles turn correctly when the
camera turns.

Each part is painted the way the figures are:
- a flat gouache mass, each face lit by ambient light, sky light on the top faces and the low sun;
- then the rim-lit crescent on its silhouette;
- then the sky gradient on its top and the ground veil at its bottom.

Parts are sorted back to front by camera depth. Each vehicle also has:
- a cast shadow, pushed down the sun direction;
- contact shadows;
- particles: dust, exhaust, spray and foam.

Every frame is a pure function of the frame number: seeded hashes, and a motion simulation stored at a fixed
96 Hz.

Status: 8 of the 10 items in the brief were built: the jeep, helicopter, sedan, motorbike, shuttle, lunar rover,
motorboat and brig. The cargo container and the crate stack were not started, because the wrap-up was called
before item 7.

## Files

- `vehicles/kit.js` (VK) is the shared kit. It holds:
  - the primitives: box, slab (an extruded side profile), plate (an extruded planform), cyl, loft, ring, rod
    and grid faces;
  - painting (`VK.paint`), the light model (`VK.light`: col, metal and glass) and shadows;
  - the particle emitters (`VK.puffs`, which can billow, and `VK.foam` in `motorboat.js`);
  - path driving (`VK.drive`) and the wheeled suspension sim (`VK.wheeledSim`);
  - the wheel builders (`VK.wheel`, and `VK.spokedWheel` in `motorbike.js`);
  - `VK.rider`, a seated engine figure;
  - `VK.prop`, the object that `FILM.make` sees.
- `vehicles/jeep.js`, `heli.js`, `sedan.js`, `motorbike.js`, `spacecraft.js` (the shuttle), `rover.js` (plus
  `VEH.moonPalette`), `motorboat.js` and `sailship.js`. These are the modules: each is `VEH.<name>(opts)`, which
  returns a prop.
- `scenes/v1-jeep.js` … `v7-boats.js` are the staging shots, 5 to 6.5 s each, with two or three cameras each.
- `catalog/vehicles-sheet.png` is every vehicle from two angles, labelled; there is a half-size copy and the
  tiles in `catalog/tiles/`.
- `review/v1` … `review/v7` hold each round's stills (full size and 475 px), crops and frame strips.
- `scripts/vreview.py` makes stills, strips and auto-cropped tiles; `vprobe.py` evaluates JS after a frame;
  `vdebug.py` renders after a JS tweak.

No mp4 clips were made, because the wrap-up was called first. `scripts/make_clip.py <scene>` makes one in about
40 s.

## The common call

```js
const v = VEH.jeep({ x, z, th, v0, duration,             // start pose, start speed; sim length (s)
  legs: [{ path: [[x,z],...], speed, accel, decel, stop: true, wait }],   // or path/speed/... directly
  col, wear, lights, ground: (x,z)=>h, rough, showSeats });
FILM.make({ ..., props: [v], ... });
v.attach('driver', fi)  // -> world frame {o, F, U, R} of a seat / attachment point at scene frame fi
v.motion(t)             // -> {x, z, th, v, a, kappa, s, odo}: drives cameras (FILM.smoothTrack)
v.size                  // metres
```

Motion is derived from the path:
- position and heading come from the Catmull-Rom path;
- speed comes from the accel / cruise / brake-to-stop profile;
- wheel spin is the distance travelled divided by the radius;
- steering is atan(wheelbase × curvature);
- body pitch comes from acceleration, roll from v² × curvature (bikes and boats lean into the turn instead),
  and terrain bumps feed a spring-damper.

## The vehicles

| module | size (m) | extra parameters | attachment points | life |
| --- | --- | --- | --- | --- |
| `VEH.jeep` | 3.45 × 1.6 × 1.55 | windshield 'up'/'down', dust 0..1 | driver, passenger, rearLeft, rearRight, hood, tow | wheels roll and steer, nose dives under braking, bounce, radio whip sways, billowing dust trail that rolls over it when it stops, exhaust |
| `VEH.heli` | 12.9 × 2.6 × 4.0, rotor 14.6 | alt keys, rotor rev/s keys, doors 'open'/'closed', dryAt(x,z) | pilot, copilot, cabin1..4, doorLeft, doorRight (sitting on the sill) | rotor blur disc with blade streaks (real blades below about 1.2 rev/s), tail rotor, flare, bank, hover wobble, skid squash, downwash dust ring, grass bent outward through `prop.windAt`, beacon and nav lights |
| `VEH.sedan` | 4.76 × 1.8 × 1.42 | wet 0..1, reflect, night | driver, passenger, rearLeft, rearRight, roof, trunk | spoked hubcaps, soft springs, brake dive, headlamp glow and road pools, brake lamps that flare when it decelerates, broken wet-road glints under every lamp; on the engine's wet sand it also mirrors (`reflectNear`) |
| `VEH.motorbike` | 2.1 × 0.8 × 1.1 | rider (true or {look, body}), footDown | rider, pillion, pegL, pegR, gripL, gripR, footDownL | see-through spoked wheels (spokes smear at speed), leans into turns, settles onto the rider's left foot when it stops, exhaust; **the rider is the engine's own figure rig on the seat, with IK to the pegs and grips** |
| `VEH.shuttle` | 8.0 × 7.5 × 3.75 | alt, thrust, main, gear keys | pilot, copilot, hatch, ramp | belly-thruster plumes and main-engine flames that flicker, glowing nozzles, a warm light pool on the ground, legs that unfold, dust ring, flare and settle, nav lights |
| `VEH.rover` | 3.1 × 2.3 × 1.9 | gravity, crew, dust | commander, pilot, rearPallet, dishMount | open wire wheels, four-wheel steering, floaty lightly-damped springs in low gravity, ballistic rooster tails that arc and fall (no billow), dish sway, two suited crew (figure rig) |
| `VEH.motorboat` | 6.9 × 2.4 × 1.65 | wake, sea | helm, passenger, bow, stern | rides the swell (heave, pitch, roll), climbs onto the plane, leans in turns, propwash, a spreading V of Kelvin arms, bow wave, spray, nav lights; water layer, mirrored, clipped at the waterline |
| `VEH.sailship` | 34 × 7.2 × 24.2 | sails 'set'/'furled', wind, sea, canvas | helm, bow, mainTop, deck | six square sails, two jibs and a spanker, all cloth grids rebuilt every frame (they belly, breathe and ripple, and **glow when backlit**); a pennant streams; slow pitch, roll and heel; bow wave and wake |

## What holds up, and what doesn't (judged at 1280 px and at 475 px)

**These hold up as a polished indie 2D cutscene, in wide and medium-wide shots:**
- **Jeep.** It reads at once at 475 px. The braking dive is measured at 3.4° under 5.2 m/s². The dust trail and
  the cloud rolling over the stopped jeep are the strongest beat.
- **Helicopter.** The silhouette, rotor disc, flare and the landing in its own dust ring all read. The grass is
  pushed outward: wind of about −3.2 on one side and +3.5 on the other, against 0.3 ambient.
- **Motorbike with rider.** This is the best one: a backlit rider whose hands and feet are on the bike's
  attachment points.
- **Sedan at night.** It reads, and the lamps, brake flare and wet glints sell it.
- **Shuttle.** It is strong from below in flight and when it lands.

**These read, but are below the bar:**
- **Lunar rover.** The shapes and the rooster tails work. The suited crew are bulky blobs with dark visor ovals,
  and the "Moon" is the beach regraded: flat, and the far hills are purple.
- **Brig.** It is beautiful in the wide shot, against the sun, with glowing sails. Close up, the rigging is thin
  hairlines and the sails are slightly faceted (a 5×6 grid). This is review round 1 only.
- **Motorboat.** The hull and wake read. In the long-lens shot, the shore reeds clutter the frame, and the wake
  is a thin streak rather than churned water. This is review round 1 only.

**Doesn't hold up, and this is the ceiling:**
- **Close shots.** The faces are flat planes with no bevels, the panel detail is a few painted lines, and the
  glass is a tinted plane. Medium shots are about as close as it goes, the same ceiling as the figures.
- **No figure gets in or out.** Riders and drivers are seated through `VK.rider`, which places a figure on the
  seat with IK to the pegs and grips. Getting in and out would need an actor to switch between walking and
  attachment, and the engine has no such switch yet.
- **No city set.** The sedan's "city night" is the beach regraded to night (`set.palFn`), with the car driving
  the wet sand at the waterline.

## Engine changes made in the lab (`engine/film.js`, `engine/shaders.js`), needed for porting

All of these are marked `[vehicles-lab hook]` or `[vehicles-lab fix]`.

1. `p.frame(fi, W, sceneT, cam)` is called per prop at the start of `scene.draw`. Moving props set their `x` and
   `z` there for culling and sorting.
2. `p.contact(ctx, cam, fi, W)` draws into the contact-shadow pass.
3. `p.reflectNear`: a near prop is also drawn mirrored into the reflection canvas, so it shows in wet sand.
4. `p.cullR` sets a per-prop cull radius.
5. `p.windAt(w, x, z, t, W)` adds local wind to `st.windAt`, so rotor downwash bends the grass.
6. `set.palFn(pal)` regrades the light moment (night, Moon).
7. **Bug fix (latent in engine-v2):** in `skyGrad`, `az` could go just below 0 when looking straight away from
   the sun, and `pow(<0)` is NaN in GLSL. Bloom smeared it into a black block. `az` is now clamped.
8. **Bug fix (latent in engine-v2):** `uSunVis` is zeroed when the sun is behind the camera, and the ground used
   it too. Every reverse angle lost its sunlit sand, and came out about 4× darker. The ground now uses a separate
   uniform, `uSunVisG`.

## Porting into engine-v3's props system

- Copy `vehicles/` as is. `kit.js` is the only shared dependency. Each module depends only on `VK`, on `SE`,
  `FIG` and `FILM` (it uses `FIG.ribbon`, `FIG.skeleton` and `FIG.draw`, and `FILM.hull`), and on the light
  state `st` (`pal`, `shade`, `sunDir`, `sunXY`, `sunK`, `rimA`, `hazeK`, `hazeColXZ`).
- A vehicle is an ordinary prop:
  - `{ kind:'vehicle', layer:'near'|'mid', x, z, step, store, frame, depth, draw(ctx, cam, st, mirror, fi, W),
    shadow, contact, windAt, attach }`;
  - `step` and `store` use the same 96 Hz and 24 fps loop as the figures.
- engine-v3's props system needs the hooks 1 to 6 above, or its own equivalents: per-frame update, a contact
  pass, a wind field, reflection of near props, and a palette regrade per set. It also needs fixes 7 and 8.
- Seats come back as world frames from `prop.attach(name, fi)`. Fully binding an actor to a seat needs one engine
  feature: an actor segment that follows an attachment frame, for example `{type:'ride', prop, seat}`. Until
  then, `VK.rider` draws a posed figure as a part of the vehicle.
- Determinism holds by construction (no `Math.random`, and the sim is stored per frame). It was not re-measured
  with `check_determinism.py` in this session.
- Not built yet: the cargo container and the crate stack (static props; about 20 minutes with
  `VK.box`/`VK.plate`), and the round-2 fixes for both boats.
