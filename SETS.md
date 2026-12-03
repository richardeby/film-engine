# Building scenes: sets, costumes, props, animals, moves, vehicles and effects

This is for builders adding to the library and making scenes with it. You do not need to read the engine.

| piece | lives in | how a scene gets it |
| --- | --- | --- |
| **set** (a place) | `sets/<name>/set.js` | named in the scene (`set: {name}`); loaded by name |
| **costume** (an outfit) | `costumes/<name>.js` | named on a cast member (`costume: '<name>'`); loaded by name |
| **prop** (a rigid thing, placed or held) | `props/<name>.js` | named in `props` or `items`; loaded by name |
| **animal** (a dog, a horse) | `animals/<name>.js` | a cast entry with `animal: '<name>'`; loaded by name (see "Animals") |
| **move** (an action) | `moves/<name>.js` | `MOVES.<move>({...})` in a performance |
| **vehicle** | `vehicles/<name>.js` | `VEH.<name>({...})` in `props` (or `{prop: '<name>'}`) |
| **effect** | `effects/<name>.js` | `FX.make('<kind>', {...})` in `effects` |
| **close-up face and hands** | `engine/face.js`, `engine/hands.js` | `closeups: true` on a shot; `look.face` and the cast entry's `hands` (see "Close-ups") |
| **painter kit** (shared painting for sets) | `sets/_paint/set.js` | a set names it in `deps: { sets: ['_paint'] }` and calls `LIB.set('_paint')` (see "The painter kit") |

The places, outfits and animals now in the library (each is shown in `catalog/overview.png`):

| kind | names |
| --- | --- |
| sets | `shore-dawn` (the beach), `moon-surface`, `station-corridor`, `hull-orbit`, `alien-ruins` (space lab), `neon-street`, `roof-dusk`, `safehouse` (city lab), `desert-dusk`, `pass-night`, `jungle-river` (wild lab), `walled-market`, `battlefield`, `castle-courtyard` (history lab), `docks-night`, `subway-station`, `train-roof`, `casino-hall` (transit lab), `village-dusk`, `space-battle`, `sea-storm`, `trench-ww1` (places2 lab) |
| costumes | `long-robe`, `work-vest`, `shawl-robe`, `space-suit`, `flight-suit` (space lab), `street` (city lab), `tactical`, `winter` (wild lab), `peasant-tunic`, `merchant-robe`, `hooded-cloak`, `headscarf-dress`, `mail-surcoat`, `plate-armour` (history lab), `evening` (transit lab); `_cloth`, `_period` and `_armour` are helpers, not outfits |
| props | `rock`, `flag`, `sample-case`, `lander-leg`, `rifle`, `pistol`, `umbrella` (city lab), `sword`, `spear`, `shield`, `banner` (history lab), `container` (transit lab) |
| animals | `dog` (shepherd; `breed: 'retriever'`), `horse` (with an optional rider); `quadruped` is their shared core |

Sets, costumes, props and animals register themselves and load by name, so several builders can add them at once
without touching shared files. Moves, vehicles and effects are code libraries a scene calls while it is
being defined, so `index.html` loads all of them up front through `moves/_manifest.js`,
`vehicles/_manifest.js` and `effects/_manifest.js`. To add one of those, write its file and add one line
to its manifest.

Working examples:

| kind | simple example | full example |
| --- | --- | --- |
| set | `sets/shore-dawn/set.js` (the beach) | `sets/moon-surface/set.js` (ray-marched terrain, stars, a planet, dust, boot prints); `sets/station-corridor/set.js` (an interior); `sets/neon-street/set.js` (a set that brings its own effects: signs, lamps, steam); `sets/battlefield/set.js` (a set that brings its own FX fires from a list the scene may change); `sets/docks-night/set.js` (a set that places prop stacks itself) |
| costume | `costumes/long-robe.js` (a look preset) | `costumes/space-suit.js` (bulk, backpack, folds, helmet and visor, heavy motion; uses `_cloth`); `costumes/street.js` (garment variants through `look`); `costumes/mail-surcoat.js` (named `variants`, its own look keys mapped onto the core's, helpers `_period` and `_armour`) |
| prop | `props/sample-case.js` | `props/lander-leg.js`, `props/flag.js`, `props/rock.js` (own object), `props/rifle.js` (held, driven by the moves), `props/umbrella.js` (held overhead), `props/spear.js` (held upright, then levelled), `props/container.js` (own object: stacks with stencilled names, clipped at the lens) |
| animal | `animals/dog.js` | `animals/horse.js` (a rider who is a real person in any costume) |
| scene | `scenes/moon-walk.js` | `scenes/shore-skirmish.js` (a vehicle, five moves, a held prop, a rock, effects and a cut); `scenes/proof-street-dog.js` (city set, street clothes, a dog at heel, the sedan, rain) |

The staging scenes the labs built are all here and are the best reference for each piece:
`scenes/g1*`-`g3*` (moves), `scenes/v1`-`v7` (vehicles), `scenes/fx1`-`fx6` (effects),
`scenes/proof-dog`, `proof-horse`, `dog-gaits`, `dog-retriever`, `horse-left-lead` and `cat-*` (animals),
`scenes/space-corridor`, `space-hull`, `space-ruins`, `space-moon-fx` (space), `scenes/city-street`,
`city-roofs`, `city-safehouse` (city), `scenes/desert-outpost`, `jungle-dawn`, `pass-blizzard` (wild),
`scenes/h1-market`, `h2-battle`, `h3-courtyard` (history), `scenes/docks-sneak`, `subway-arrival`,
`train-roof-run`, `casino-night` (transit), `scenes/market-crowd` (a crowd from `engine/crowd.js` in mixed
period clothes), and `scenes/proof-neon-talk`, `proof-beach-hands`, `cu-faces`, `cu-hands`, `cu-rifle`,
`cu-visor` (close-ups: painted faces and hands). Painter-lab redid six of these places with the painter kit
(`sets/_paint`): `subway-station` (`subway-arrival`, now 8 s: two people board), `jungle-river`,
`station-corridor`, `pass-night`, `casino-hall` (`casino-night`: the guests move) and `moon-surface`.
Places2-lab added four places painted with the kit: `village-lane` (`village-dusk`: a rider and a crowd in period
clothes), `space-battle`, `sea-storm` (the sailing ship in a gale) and `trench-dawn` (`trench-ww1`), and the check
scene `_hull-battle` (`hull-orbit` with the battle in its sky).
Their full notes and verdicts are `moves/MOVES.md`,
`vehicles/VEHICLES.md`, `effects/EFFECTS.md`, `animals/ANIMALS.md`, `sets/SPACE.md`, `sets/CITY.md`,
`sets/WILD.md`, `sets/HISTORY.md`, `sets/TRANSIT.md`, `sets/CLOSEUPS.md`, `sets/PAINTER.md` and `sets/PLACES2.md`.
The catalog (`catalog/overview.png`, `moves.png`,
`vehicles.png`, `effects.png`, `animals-sheet.png`, `transit-sheet.png`, `faces.png`, `hands.png`)
shows every piece. Close shots with painted faces and hands: "Close-ups"
below; painting a set's surfaces: "The painter kit" below; the four places2 places: "Places from places2-lab" below.

## A scene with moves, a vehicle and effects

### Call a move

```js
const rock = { x: 1.2, z: 10.3, w: 1.5, d: 1.1, h: 0.95 };
cast: [{ name: 'A', x: -1.45, z: 8.3, th: 0.4, look: STAGE.looks.soldier, items: [FILM.hold('rifle')],
  perf: MOVES.seq(
    MOVES.sneak({ to: [0.6, 9.2], speed: 0.85 }),
    MOVES.takeCover({ spot: STAGE.coverSpot(STAGE.boxOf(rock), 'front', 0.42), gait: 'crouch' }),
    MOVES.peek({ dur: 0.3, aim: true, at: [-27.5, 2, 75] }),
    MOVES.aim({ at: [-27.5, 2, 75], hold: 0.3 }),
    MOVES.fire({ shots: 4, rate: 6 }),
  ) }],
props: [Object.assign({ prop: 'rock' }, rock)],
```

- Each move starts wherever the last one left the body: its keys and steps are built from the live actor
  when it begins. Moves chain with the engine's own segments (`{type: 'move' | 'turn' | 'hold' | 'keys'}`)
  and with `MOVES.walk({to | path, speed})`, `MOVES.turnTo({to})` and `MOVES.idle({dur, keep})`.
- The 41 moves, their parameters and their verdicts are in `moves/MOVES.md`: stealth and action (sneak,
  crouchWalk, takeCover, peek, aim, fire, reload, throwAt, goProne, crawl, riseFromProne, punchCombo, kick,
  dodge, takedown, dragBody), people and drama (talk, listen, point, wave, beckon, lookAround, startle,
  argue, handOver, helpUp, sit, standUp, sitTalk, pickUp, setDown, kneel, salute) and moving through places
  (fall, collapse, stumble, runPanic, jump, vault, climbLedge, climbLadder).
- **[moves2-lab] Round 2:** sword and shield (`swordGuard`, `cut`, `thrust`, `parry`, `shieldBlock`, `strike`,
  `spearThrust`), the hit reaction (`hit`: flinch, stagger or fall, from any side, blade or bullet) and the low
  crawl (`crawlLow`). Hold the sword and shield with `follow: true`. Calls, timing and verdicts: `sets/MOVES2.md`
  (and `moves/MOVES.md` section 4); proofs `scenes/duel-battlefield.js` and `scenes/crawl-outpost.js`.
- **Below the bar** (use them for background action or not at all; see MOVES.md): `crawl` (a knee sticks
  up and a 19 cm IK miss; [moves2-lab] use `crawlLow`), `talk` for a lead, `beckon`, `lookAround` in profile, `argue`, `sitTalk`,
  `stumble` forward, `runPanic` (start it at speed) and `vault` (stop-then-vault).
- **Two-person moves** return one part per actor: `const td = MOVES.takedown({ by: 'A', on: 'B' })`, then
  `td.A` goes in A's perf and `td.B` in B's. B's part starts exactly when A's does.
- **Weapons**: `items: [FILM.hold('rifle')]` or `FILM.hold('pistol')` (the lab's `PROPS.rifle()` also
  works). Every MOVES segment then carries it: low ready by default, aimed when a move says so, slung on
  the back for moves that need both hands. `fire` turns each shot into effects-library effects after the
  simulation: a muzzle flash (flash, remnant, gun smoke, casings; it lights the shooter and the sand) and a
  tracer to the aim point. Options: `FILM.hold('rifle', { fx: { flash: 1, tracer: true, impact: 'dust',
  speed: 170, color } })`; the pistol has no tracer by default; `fx: false` draws the lab's small flash.
- **Cover**: `STAGE.box({x, z, w, d, h, col})` is a wall, crate or ledge prop. `STAGE.coverSpot(box, face,
  u)` is where to stand (`face` is front, back, left or right; `u` runs 0..1 along it), and
  `STAGE.boxOf({x, z, w, d, h})` turns any prop's bounds (a rock) into a box for it. Under 1.25 m is low
  cover: kneel behind it and peek over; higher is a wall: back against it and peek round the corner.
- **Objects that change hands**: `const t = MOVES.drama.thing({ x, z, th })`; add `t.prop` to the props and
  `t.item('Name')` to each actor who may hold it (see `scenes/g2c-objects.js`).
- **Timing**: moves take the time they need. Load the scene and read `RENDERER.scene.W.moveLog`
  (`MOVES.closeLog(W)` in `init` fills in the end times) to time cuts and effects to the action.
- Feet: planted-foot slide stays under 2 mm in every staged move. Check yours with
  `python -I scripts/render.py probe <scene> <frame>`.
- `sitTalk` needs a table box `{x, z, w, d, y1}`; build it from the same numbers you pass to the set's
  furniture (`set: { name: 'safehouse', table, chairs }`, see `scenes/city-safehouse.js`) so the drawn table
  and the move agree.
- A walk that starts at running speed from a standing pose folds the body for the first half second of
  simulation (`scenes/city-roofs.js` starts its shot at scene 0.6 s for that reason).

### Put a vehicle on a path

```js
const jeep = VEH.jeep({ x: -24, z: 12.8, th: 0, v0: 9, duration: 12, dust: 1, driver: true,
  legs: [{ path: [[-17, 12.8], [-10.5, 12.5], [-6, 12.4]], speed: 9, accel: 3, decel: 5, stop: true }] });
window.SCENE = FILM.make({ ..., props: [jeep],
  shots: [{ start: 0, end: 3, at: 0, cam: (sceneT) => { const m = jeep.motion(sceneT); return { x: m.x - 1, y: 1.4, z: 4, yaw: 0, F: 1000, py: 330 }; } }] });
```

- The path is a Catmull-Rom curve through the points; each leg has a speed, acceleration, braking and
  `stop` / `wait`. Wheel spin, steering, braking dive, body roll and bounce all follow from the path.
- `v.motion(t)` gives `{x, z, th, v, a, kappa, s, odo}` at a scene time (drive cameras with it, through
  `FILM.smoothTrack` for an operator's lag). `v.attach(name, fi)` gives a seat or attachment point as a
  world frame `{o, F, U, R}` at scene frame `fi`. `v.size` is `{L, W, H}` in metres.
- Without a handle: `props: [{ prop: 'jeep', x, z, legs, ... }]` places one by name.
- An effect can ride on a vehicle: `at: (t) => jeep.attach('hood', Math.round(t * 24)).o`.

| vehicle | extra options | seats and attachment points | verdict (VEHICLES.md) |
| --- | --- | --- | --- |
| `VEH.jeep` | `windshield`, `dust`, `wear`, `lights`, `driver: true \| {look, body}` | driver, passenger, rearLeft, rearRight, hood, tow | holds up |
| `VEH.heli` | `alt` keys, rotor keys, `doors`, `dryAt(x, z)` | pilot, copilot, cabin1-4, doorLeft, doorRight | holds up |
| `VEH.sedan` | `wet`, `reflect`, `night` | driver, passenger, rearLeft, rearRight, roof, trunk | holds up at night |
| `VEH.motorbike` | `rider: true \| {look, body}`, `footDown` | rider, pillion, pegL/R, gripL/R, footDownL | the best one |
| `VEH.shuttle` | `alt`, `thrust`, `main`, `gear` keys | pilot, copilot, hatch, ramp | holds up |
| `VEH.rover` | `gravity`, `crew`, `dust` | commander, pilot, rearPallet, dishMount | below the bar |
| `VEH.motorboat` | `wake`, `sea` (water layer, mirrored) | helm, passenger, bow, stern | below the bar (round 1) |
| `VEH.sailship` | `sails`, `wind`, `sea`, `canvas` | helm, bow, mainTop, deck | wide shots only (round 1) |

- Riders are posed figures drawn as part of the vehicle (the motorbike's rider, the jeep's driver, the
  rover's crew). A cast actor cannot get in or out yet: that needs a `ride` segment the engine doesn't have.
- Vehicles drive on the set's own `ground(x, z)` unless you pass `ground`. Boats ride the water at `y = 0`.
- Night and dusk: pass `set: { ..., palFn: (pal) => VEH.moonPalette(pal) }` or your own regrade, or use an
  effects grade (below).
- **A sedan with `lights: true` just off frame and close to the lens** (driving into the shot from beside
  the camera) smeared blocky colour tiles over the neon street's wet road. Bring lit cars in from down the
  road instead, as `scenes/proof-street-dog.js` does.

### Add an effect

```js
effects: [
  FX.make('rain', { intensity: 0.85, start: 8.4, ramp: 1.3, wind: 1.6 }),
  FX.make('explosion', { at: [-27.5, 0, 75], start: 9.8, intensity: 4, layer: 'mid', light: { r: 50, k: 10 } }),
  FX.make('fire', { at: [2, 0, 9], size: 0.6, logs: true }),
  FX.make('grade', { night: 0.8 }),
],
```

Every effect takes `at` (a point `[x, y, z]`, or `(t, W) => [x, y, z]` to follow an actor or a vehicle),
`start` and `dur` (scene seconds), `intensity`, `seed`, `light: {color, k, r}` (or `false`) and `layer`
(`'near'`, sorted with the figures, or `'mid'`, over the water and mirrored in it).

| kind | what it is | verdict (EFFECTS.md) |
| --- | --- | --- |
| `muzzleFlash`, `tracer`, `impact` (dust, metal, wood) | gunfire; `FX.burst({gun, aim, start, dur, rate, material})` makes a whole burst | flash and tracers hold up; impacts read but are below the bar |
| `explosion` | white impact frame, cel-painted fireball, debris, shock ring, scorch, smoke column | near and far hold up |
| `fire`, `smoke` (column, plume, haze) | campfire, burning drum, burning roof; smoke columns and plumes | fire at night holds up; haze is low impact |
| `rain`, `snow`, `fog`, `duststorm` | weather in depth slabs, wet or snowy ground, fog banks, a rolling dust wall; `snow` takes `night: true` on a night set (gotcha 19) | heavy rain, fog, snow and the dust storm hold up; light rain is faint |
| `lightning` | a bolt, a sky flash and a cold rim on every figure | holds up |
| `grade` | night and overcast for the whole frame | holds up |
| `beam`, `flare`, `sparks`, `steam` | flashlight, searchlight, parachute or hand flare, cable sparks, a steam vent | hold up; keep beams across the frame, never at the camera |

- Effects that give off light light the figures (a wash and a rim toward the light, plus a shadow away
  from the strongest light), props that report a screen box (vehicles do) and the ground and water.
- Everything is a function of scene time, so any frame renders on its own. Close shots of anything
  granular (dust, sparks, splinters) look code-drawn; keep effects in wide and medium-wide shots.

## Animals: a dog at heel, a horse with a rider

An animal is a cast entry with `animal: '<name>'`; the loader fetches `animals/<name>.js` and its shared
core `animals/quadruped.js`. Animals are 3D skeletons painted as rim-lit gouache masses, so they turn with
the camera like the people. Planted paws and hooves never move (slide 0). Full notes, every option and the
verdicts: `animals/ANIMALS.md`.

### Cast a dog at heel

```js
let WW = null;   // set in init: lets the handler look at the dog's head
const dogHead = () => { const A = WW && WW.get('dog'); return A && A.skel ? A.skel.skull : [0, 0.6, 9.4]; };
cast: [
  // the person comes FIRST: the dog reads the handler's pose at the same instant
  { name: 'handler', costume: 'street', x: 3.4, z: 10.5, th: Math.PI,
    perf: [{ type: 'move', path: [[-0.9, 10.5]], speed: 1.3, v0: 1.3, decel: 2.0 },
           { type: 'hold', gap: 0, over: { lookW: (t) => SE.smooth(3.5, 4.1, t) * 0.85, lookAt: () => dogHead() } }] },
  { animal: 'dog', name: 'dog', coat: 'shepherd', x: 3.45, z: 9.9, th: Math.PI,
    perf: [{ type: 'heel', handler: 'handler', side: 'left', lat: 0.6, back: 0.05, dur: 6, pant: 0.6 }] },
],
init(W) { WW = W; },
```

- `heel` holds the handler's side and matches his speed (walk or trot as needed). When he stops, the dog
  stops, sits (`sit: false` to stay standing; `sitDelay`) and looks up at him (`lookUp: false` to skip);
  when he moves off it stands and follows. `side` is the handler's own left or right: walking toward -x,
  his left is -z.
- Then send it on: a following `{ type: 'move', path, speed: 7.4, accel: 4.6, stop: false, jumps: [{x, z, h, len}] }`
  (speed picks walk, trot or gallop; `jumps` clears a rock where the path crosses it).
- Other segments: `hold` (`pose: 'stand' | 'sit' | 'down' | 'alert'`, `pant`, `wag`, `look`), `sit`, `down`,
  `stand`, `turn` (`by` or `to`), `act` (keyed channels for barks, alerts, a head toss).
- `breed: 'retriever'` gives the second type (drop ears, otter tail; coats `yellow`, `chocolate`, `black`).
  Shepherd coats: `shepherd`, `sable`, `black`, `cream`, `red`. `size` scales the dog (gait speeds by its
  square root). `reflect: true` mirrors it in wet ground like a figure.

### Cast a horse with a rider

```js
cast: [{ animal: 'horse', name: 'horse', coat: 'bay', x: -15, z: 14.2, th: 0,
         rider: { name: 'rider', costume: 'work-vest', body: { height: 1.74 } },   // any costume, look, items
         perf: [{ type: 'move', path: [[30, 14.2]], speed: 6.2, v0: 3.3, speedAt: (s) => (s < 11 ? 3.3 : 6.2) }] }],
```

- Speed picks walk, trot or canter (`lead: 'left' | 'right'`; no gallop, no flying change). The rider posts
  the trot (`post`), sits the canter, holds the reins; `leathers` (0.56 m) sets the stirrups, `lean`,
  `lookAt(R, horse)` (a function returning a point) aims the head, and `look` is the rider's colour look like any
  actor's (port-back 5; before it, `look` was the head-aim function and a colour look threw; a function `look`
  still aims the head). Check scene: `scenes/_rider-look.js`. Without a rider, `look: { saddled: true }` keeps
  the tack.
- The rider is a real `FIG.Actor` made and stepped by the horse: `W.get('rider')` finds it (cameras, look-ats),
  but it is not in `W.actors`, so it has no foot report and its held items don't get the weapon effects.
- Coats: `bay`, `chestnut`, `grey`, `black`, `palomino`. `scenes/proof-horse.js` swings a camera round a
  trot and a canter.

### Animals: what to know

- Check feet with `python -I scripts/gaitprobe.py <scene> <actor>` (the footfall diagram, slide and IK
  misses; slide must be 0) and timings with `scripts/segtimes.py`. The catalog strips come from
  `scripts/animals_sheet.py` (run by `catalog.py`).
- Known limits (ANIMALS.md): the launch from a sit at a hard acceleration stretches one leg about 8 cm for
  a frame; heel is a spring follow (a sharp turn by the handler swings the dog wide; a 180-degree turn on
  the spot is untested); paws are ovals, coats flat masses; the horse's head is one wedge, its hooves blocks.
- Effect light reaches animals like figures (a wash and a rim inside the animal's own box, and a shadow away
  from the strongest effect light).
- **Not on the moon yet:** `moon-surface` lays boot prints from every actor's `feet[i].steps` and `B.H`,
  which animals don't have; an animal there throws an error. A set that reads actors' feet must skip
  `A.kind === 'animal'`.
- The rider's feet stay in the stirrups through `FIG.Actor`'s rest-plant feet (`feet[i].p0` with no steps).
  If `figure.js` ever changes how such feet behave, check the rider's seat (`scenes/proof-horse.js`).

## Places, outfits and the umbrella from the space and city labs

Full notes, every parameter and the verdicts: `sets/SPACE.md` and `sets/CITY.md`.

| set | what it is | key parameters | verdict |
| --- | --- | --- | --- |
| `moon-surface` | the morning's moon, repainted: value-plane regolith, faceted rocks, a phased planet, a tight glare; painter-lab: warm and cool strokes and a broken glare path on the ground, the planet a painted globe | `sunAz`, `sunElev`, `planetAz/El/R`, `planetPhase` (0 full .. 1 half), `craters`, `rocks`, `extraRocks`, `stars` (now 0.05), `clear*`, `variant` | holds up beside the beach; the planet now reads as a globe; the mid plain is still quiet |
| `station-corridor` | an interior: a ray-traced corridor, satin deck, lamp strips, a bay window with the planet and sun; painter-lab: brushed, worn walls and the sun's beam in the air | `hw`, `hc`, `zBack`, `zEnd`, `ribP`, `lamps`, `sunX`, `sunElev`, `portholes`, `lampK` | reads at once; still the least painted (clean frames) |
| `hull-orbit` | a spacewalk on a hull above a planet's limb; `gravity: 0` | `R`, `zc`, `planetDown`, `planetR`, `rails: [{z, x0, x1, h}]`, `anchor`; the instance has `railPt(i, x)` | the strongest space place |
| `alien-ruins` | a rust dusk plain, ringed gas giant, mesas, a ruined gate, glyph stones, hoodoos, glowing lantern plants | `gate`, `stones`, `blocks`, `spires`, `plants`, `ringTilt`, `clear*` | the closest to the beach |
| `neon-street` | the street in night rain: signs, lamps, shop windows, the wet road mirroring everything | `zf`, `zn`, `curbF` (9.0), `curbN` (0.0), `bw`, `seed`, `lit`, `shop`, `haze`, `hole`, `steam`, `signs`, `lamps` | the strongest place; across-street upper floors are graphic |
| `roof-dusk` | rooftops at dusk with a gap between two roofs | `gapX0`, `gapX1`, `roofB` (roof B's height; `ground()` matches it), `backZ`, `sunAz`, `sunElev`, `windows`, `dress`, `extra` | holds up beside the beach |
| `safehouse` | a noir room: blinds, an evidence board, a green desk lamp | `room`, `win`, `blind`, `board`, `table`, `chairs`, `lamp`, `cabinet`, `rug`, `outside` | the room reads; people look rubbery under the lamp |

- **Outfits.** `space-suit` (`look: { top, legs, feet, skin, stripe, visor, pack }`) now paints folds,
  bearings and a visor reflection; `flight-suit` (`look: { top, legs, patch, name, collar, belt, feet, hair,
  hairStyle, skin }`) is a crew jumpsuit; `street` (`look: { garment: 'jacket' | 'hoodie' | 'coat' | 'tee',
  top, coat, shirt, legs, feet, belt, hood, hat: 'fedora' | 'beanie', hatCol, band }`) covers the detective,
  the courier with the hood up, the runner. All three are flat fills up close: keep them in wide and
  medium shots.
- **The umbrella.** `items: [FILM.hold('umbrella', { hand: 1, col: '#8a2630' })]` with `r` (0.5), `shaft`,
  `dome`, `wet`. The prop rises straight up from the hand, so the holder needs a raised forearm on every
  walk: `MOVES.walk({ to, speed, post: (c) => { c.rFlex = 0.42; c.rElb = 1.95; c.rAbd = 0.2; c.rTw = 0.25; } })`.
- **Zero-g.** The spacewalk drift in `scenes/space-hull.js` is a hand-keyed `keys` segment (push, float,
  hand IK to the rail); there is no drift move yet.

## Places, clothes and arms from the wild, history and transit labs

Full notes, every parameter and the verdicts: `sets/WILD.md`, `sets/HISTORY.md` and `sets/TRANSIT.md`.

| set | what it is | key parameters | verdict |
| --- | --- | --- | --- |
| `desert-dusk` | an outpost at dusk: blast-barrier wall and gate, watchtower, radio mast, tents, huts, sandbags, a dirt track | `palU` (0 sun on the ridge .. 1 afterglow), `sunS`, `sunElev`, `wallZ`, `gateX0/X1`, `tower`, `mast`, `track`, `post`, `cover: [[x0, z0, x1, z1, h]]`, dressing switches, `scrubAvoid` | the same film as the beach; huts and wall are clean faces |
| `pass-night` | a mountain pass at night: a trail between rock walls, snowy pines, a lit checkpoint cabin; the moon plays the sun | `palU`, `moonS`, `moonElev`, `stars`, `trail`, `walls`, `pines`, `prints`, `cabin` | reads as night in a blizzard; painter-lab: the rock walls are painted cliff faces (broken outlines, slabs in three values), no longer low-poly |
| `jungle-river` | a river at dawn: the beach's water and sky with a river-shaped land, jungle layers, a jetty and a wreck; painter-lab: painted foliage masses, a dense far bank and a canopy overhead | `palU`, `sunS`, `sunElev`, `zNear`, `zFar`, `jetty`, `wreck`, `vines`, `shafts`, `fronds`, `frondSpots`, `dense` (true), `canopy` (a list or false) | painter-lab: reads as dense jungle from under the canopy, shafts show; the palette is a muddy green-grey; 57-95 ms a frame |
| `walled-market` | a market square inside a city wall at golden hour: the gatehouse, the golden path through the arch, stalls, pennants | `zw`, `Hw`, `gx`, `gw`, `aw`, `sunS`, `sunElev` (keep the sun behind the gatehouse), `dust`, `shafts`, `stalls`, `stallAvoid`, `banners`, `flags`, `pennants`; the instance has `sunVis(x, y, z)` and `geo` | the same film; the open ground is a big plain dark area |
| `battlefield` | a trampled field in smoke and fire: a red sun through the pall, smoke columns, broken carts, fallen banners | `sunS`, `sunElev`, `pall`, `cols`, `fires: [{x, z, s, w, d, fx}]`, `flames`, `carts`, `banners`, `shafts`, `clods`, `mounds`, `banks` | holds up; the upper pall has thin bright streaks |
| `castle-courtyard` | the ward at night (walled-market's wall code): the gatehouse, side walls, the keep with lit windows, a well, torches | the market's wall parameters, `xs`, `Hs`, `keep`, `torches: [{x, y, z, fx}]`, `flames`, `well`, `stars` | reads at once; first pass (the keep is a plain box) |
| `docks-night` | a container port at night: masts with cones of lit fog, cranes, a yard of container stacks, wet apron, black water | `zq`, `wd`, `zFar`, `rails`, `yardEdge`, `wet`, `haze`, `masts`, `cranes`, `yard` (`[]` for an empty quay), `bollards` | the strongest transit place; values a little muddy |
| `subway-station` | a platform with a train that brakes in, stops and opens its doors; people can board (painter-lab) | `station` (the name painted on the walls), `band`, `zNear`, `zEdge`, `zFar`, `gap` (0.1: the train's side off the platform edge; `null` = the old mid-track line), `benches`, `signs`, `train: {stop, tStop, a, cars, doorsAt, col, stripe}` or `false` | painter-lab: the tile grid only hinted, pillars as shapes, the train's light on the platform, boarding works; the walls are still clean |
| `train-roof` | the roof of a moving train at dusk: the world scrolls past at `speed`, the headwind is the set's `wind(t)` | `speed`, `rail`, `carL`, `gap`, `sunAz`, `sunElev`, `wind`, `roofCol`, `sideCol` | one strong still (profile against the hills); speed hardly shows |
| `casino-hall` | a grand casino: chandeliers (effects the set brings), damask walls, coffered ceiling, gaming tables; painter-lab: smoke layers, drapes on the left wall, gilt and carpet only hinted | `hw`, `zBack`, `ceil`, `wall`, `trim`, `carpet`, `chandeliers`, `tables` | painter-lab: smoke and drapes break the grid, the crowd in `casino-night` moves; the coffers still read as a grid in the wide |

- **Fires and torches come with the set.** `battlefield` and `castle-courtyard` return their flames as
  effects (the city lab's hook, `create()` returns `effects`): an FX fire at each entry of `set.fires` /
  `set.torches`. A scene no longer adds them. `flames: false` leaves only the scorch, smoke and brackets (for a
  scene that adds its own fires), `flames: {...}` adds options to every fire (`light`, `wind`, `intensity`), and
  an entry's own `fx: {...}` overrides one fire. They join the scene's effects after the scene's own.
- **Outfits.**
  - `tactical` (`look: { camo: 'desert' | 'woodland' | 'black', headgear: 'helmet' | 'cap' | 'none' }`, plus
    colour overrides over the scheme) and `winter` (`look: { parka, legs, feet, fur, goggles, hood: false }`).
  - The period clothes `peasant-tunic`, `merchant-robe` (`hat: 'cap' | 'turban' | 'brim'`), `hooded-cloak` (pass
    `cloak`, `cape` and `hood` together when recolouring) and `headscarf-dress` (`scarf` and `wrap` together),
    and the armour `mail-surcoat` (`surcoat`, `dev`, `devKind`, `helm: 'nasal' | 'kettle' | 'sallet'`) and
    `plate-armour` (`steel`, `sash`, `helm`). They load `_cloth`, `_period` and `_armour`.
  - `evening` (`look: { garment: 'tux' | 'gown', ... }`; the gown is the core's robe skirt).
  - Each history costume carries a `variants` field: named looks, plain data the figure never reads. Copy one's
    colours into an actor's `look` (they are listed in each file's header; the scene file runs before the
    costume loads, so `LIB.costume(...)` can't be read there), or let a crowd pick them (below).
  - `tactical`, `winter`, `mail-surcoat` and `plate-armour` map their own look keys (`camo`, `parka`,
    `surcoat`, `steel`) onto the core's (`top`, `skirtCol`, `sleeve`, `legs`) by rewriting `o.look` in their
    `body(B, o)` hook, which runs before the look merge. Copy that pattern for a costume with its own keys, or
    use the `lookFor(look)` hook (see "Costumes"; it runs after the merge).
  - The core sorts the cape at the torso's depth + 0.08, so from behind it is drawn under the torso, and it is
    two chains (a sliver in profile). `hooded-cloak` paints its own cloak over it at the cape's real camera
    depth; do the same for any long cape.
- **Arms and the container.**
  - `sword` (`FILM.hold('sword', { aim })`, or placed `stuck` / `flat`), `spear` (held upright `aim: 0.05`
    `until: t`, then a second one levelled `aim: 1.6` `from: t` for the charge; placed stuck with `lean`),
    `shield` (`hand: 0`, `face: 0.8`, `kind: 'heater' | 'round'`, `field`, `dev`, `devKind`), `banner` (held
    or planted; waves). Held props follow the hand's position, not its rotation: a sword never swings, and a
    weapon changes pose only by swapping two held items at one time (`until` / `from`), as
    `scenes/h2-battle.js` does.
    [moves2-lab] With `follow: true` a held prop follows the hand's rotation too: a sword's blade follows the
    forearm through a cut, a spear held with `hand2` runs through both hands, a shield turns with the forearm
    (`sets/MOVES2.md`, `moves/_grip.js`).
  - `container`: a stack (`tiers`, `len`, `cols`, `marks` per tier, `wear`, `doors`, `sort: 'far' | 'center'
    | 'near'`). `sort` is one depth per stack (no per-pixel depth): `'far'` for stacks lining an aisle the
    camera looks down, `'center'` or `'near'` for a stack a figure hides behind. `bounds` gives `STAGE.box`
    cover.
- **A crowd in costume.** `crowd: { ..., costume: 'peasant-tunic' }`, or a list to mix:
  `costume: [{ costume: 'headscarf-dress', w: 2 }, { costume: 'peasant-tunic', w: 3 }, 'merchant-robe', 'hooded-cloak']`.
  Each person keeps the crowd's skin, hair colour, build, path, reaction and carried basket or bundle, and
  wears one of the costume's own looks (its `variants`, or its `catalog.looks`). An entry may bring its own
  `looks: [...]` (one picked per person) and `look: {...}` (over every look), for example
  `{ costume: 'tactical', looks: [{ camo: 'desert' }, { camo: 'woodland' }] }`; `crowd.looks` and
  `crowd.look` apply to entries without their own. `crowd.dress(spec, i, rng)` runs last for anything else
  (items, a height). The picks use their own random stream, so adding costumes never changes how the crowd
  walks. `scenes/market-crowd.js` is the example; `scenes/h1-market.js` still dresses its crowd by hand.
  A crowd always mixes in children (about 12%) and elders (about 14%), costumes included: for a column of
  soldiers, reset `spec.body` in `dress` (or build the line by hand, as `scenes/h2-battle.js` does).
  In `tactical` and `winter`, `skin` is the gloves or mittens and `face` the face, so the crowd's skin colour
  lands on the hands: move it in `dress`, `dress: (s) => { if (s.costume === 'tactical') { s.look.face = s.look.skin; s.look.skin = '#3a3428'; } }`.

## Close-ups: painted faces and hands

Full notes, every parameter and the verdicts: `sets/CLOSEUPS.md`. The
painters are `engine/face.js` (`FACE`) and `engine/hands.js` (`HANDS`); `engine/figure.js` calls them. Examples:
`scenes/proof-neon-talk.js` (four shots, two people talking in the neon rain: expressions keyed over time, a line
each, blinks, eyelines), `scenes/proof-beach-hands.js` (a hand-over at dawn), and the test scenes
`scenes/cu-faces.js` (four people, seven expressions, one a second), `cu-hands.js` (six poses, one a second),
`cu-rifle.js` (a rifle grip)
and `cu-visor.js` (a face behind a visor); `cu-faces` and `cu-hands` move to the neon street with `&set=neon` in
the page URL, and `cu-hands` takes `&skin=%23rrggbb`. Sheets: `catalog/faces.png` and `catalog/hands.png`
(`python -I scripts/catalog.py --only faces,hands`).

### Ask for the detail: `closeups: true` and the size thresholds

```js
shots: [{ closeups: true, start: 1.5, end: 2.9, at: 1.5, cam: { x: 0.28, y: 1.52, z: Z - 1.0, yaw: -0.46, F: 1250, py: 330 } }]
```

- **Nothing changes without the flag.** In a shot with `closeups: true`, a head whose half-height on screen is at
  least `FACE.MIN_PX` (30 px) gets the painted face; its small features (the eyes, the folds, the fine marks of
  the brows, nose and mouth) fade in up to `FACE.FULL_PX` (44 px), so frame an expression that must read at 44 px
  or more. A hand at least `HANDS.MIN_PX` (46 px, wrist to fingertip) gets the painted hand. Smaller
  heads and hands in the same shot keep the old skin patch, hair oval and mitten.
- **Why a flag and not size alone:** the beach's own close shots (`t2-struggle` f60: a head 83 px, hands 114 px;
  `t5-three-shots` f125: a head 32 px) would have changed. Leave the flag off a shot that must keep its old look.
- **Per person:** `look.face.detail: true | false` and `look.hands: true | false` force it on or off. `true`
  works at any size and without the shot flag.
- **Never in a reflection:** the wet street and wet sand keep the old head and hands.
- **Only the film's cast gets it.** The horse's rider, crowd people and vehicle drivers are drawn with a light that
  has no shot, so they need `look.face.detail: true` (and `look.hands: true`).
- **A new set must pass the shot on.** The painters read the shot from the set's light state (`st.shot`). Every set
  in the library puts `shot: info.shot` in the `st` its `light()` returns. A set that leaves it out gets no faces.

### A face: `look.face`

```js
cast: [{ name: 'B', x: 0, z: Z, th: Math.PI,
  look: { skin: '#6a4028', hair: '#120c0a', hairStyle: 'short',
    face: { age: 0.25, beard: 'stubble', shape: { jaw: 1.1, nose: 1.08, brow: 1.2 },
            expr: [[0, 'fear'], [3.1, 'fear'], [3.75, { resolve: 0.85, fear: 0.15 }], [4.4, 'resolve']],
            say: [{ t: 4.05, text: 'Then we go.', rate: 11 }],
            blink: [0.7, 2.4, 3.45] } },
  perf: [M.idle({ dur: 3.3, over: { lookW: 1, lookAt: headA } })] }]
```

| parameter | values |
| --- | --- |
| `expr` | an expression name, a blend, keys over time or a function (below) |
| `say` | `[{ t, text, rate }]` (below) |
| `gaze` | default: the eyes follow `lookAt`; `'camera'`; a point `[x, y, z]`; `(t) => point` |
| `blink` | default: seeded blinks; `false`; or a list of times |
| `age` | 0 a young adult .. 1 old (bags, crow's feet, forehead lines, folds, grey hair and brows, thinner lips); below 0 younger (-0.4 a teenager) |
| `shape` | `jaw`, `chin`, `cheek`, `long`, `nose`, `noseLen`, `eyes`, `brow`, `lips`, `ears`, `browW`, `tilt`, `hairline`, `part` (1 = the default) |
| `beard` | `stubble`, `short`, `full`, `goatee`, `mustache`; colour `beardCol` |
| `brows`, `iris`, `catch` | the brow colour (default: from the hair), the iris colour, an extra catchlight |
| `detail` | `'auto'` (by size, in a close-up shot), `true` (always), `false` (never) |

- **Skin** is `look.skin`, any colour. `FACE.SKINS` has a range: `porcelain`, `fair`, `light`, `olive`, `tan`,
  `brown`, `deep`, `ebony`. `engine/face.js` loads with the engine, so a scene file can write `FACE.SKINS.olive`.
  Deep skin gets a fill in shadow, so its planes, brows and mouth keep their values.
- **Hair** is `look.hair` and `look.hairStyle`: `short`, `crop`, `long`, `tail`, `bun`, `wrap`, `bald`, `curly`.
- **A hood** (the street costume's `look.hood`) frames the face with its lip and puts the face in its shadow; the
  eyes and the lit edge stay.
- **The face is painted in 3D on the head**, so it turns, nods and tilts with the head. Only the side turned to the
  lens is painted: a head turned away shows the back of the head, the ear and the cheek's edge.

### Expressions, and changing one over time

- **Names:** `neutral`, `fear`, `anger`, `grief`, `resolve`, `smile`, `surprise`, `disgust` (`FACE.EXPR`).
- **A blend:** `{ fear: 0.6, resolve: 0.4 }`. Weights that add up to more than 1 are scaled down to 1.
- **Keys:** `[[t, expr], ...]` in scene seconds. The face eases (in and out) from each key to the next, holds the
  first before it and the last after it. To hold one expression and then change it, repeat it:
  `[[0, 'fear'], [3.1, 'fear'], [3.75, {...}], [4.4, 'resolve']]` holds fear until 3.1 s, turns through a
  blend, and settles on resolve at 4.4 s. A key's expression can itself be a blend.
- **A function** `(t) => expr` for anything else.
- **What reads** (at close-up size, on light and mid skin): fear, anger, grief, smile and surprise read at once.
  Resolve against neutral is the subtlest pair; fear and surprise differ mainly in the inner ends of the brows and
  the mouth's stretch.

### Speech, blinks and where the eyes look

- **`say: [{ t, text, rate }]`:** the line starts at scene time `t` and lasts `text.length / rate` seconds (`rate`
  in letters per second, 13 by default). The mouth opens and rounds by letter (vowels open, m, b and p close, o and
  u round, f and v nearly close; punctuation is a pause), smoothed over the neighbouring letters. It moves only the
  mouth. The body's `talk` move is separate, so pair them.
- **Blinks:** by default every actor blinks on its own seeded rhythm (about one every 2.5-5.5 s; the seed is the
  cast entry's `seed`, else it comes from its `x` and `z`, so moving an actor moves its blinks). `blink: false` never
  blinks; `blink: [0.7, 2.4]` blinks at exactly those times (a blink takes about 0.2 s). Give times when a blink
  must not land on a key moment.
- **The eyes follow `lookAt`.** While a move's look weight is above 0.05, the irises turn to the actor's `lookAt`
  point. Set it on any move with `over: { lookW: 1, lookAt: [x, y, z] }` (as the proof does with the other
  person's head). `argue`, `handOver`, `helpUp`, `peek`, `pickUp`, `point`, `setDown`, `startle` and `throwAt` set
  it themselves. Without it the eyes look straight ahead.
  `gaze` overrides it: `'camera'` (into the lens), a point, or `(t) => point`.

### Hands: the poses, and how the moves pick them

```js
cast: [{ name: 'A', ..., hands: { r: [[0.6, 'relaxed'], [1.6, 'fist'], [2.6, 'point', 0.3]], l: [[0, 'open']] } }]
```

- **Poses** (`HANDS.POSES`): `relaxed`, `fist`, `point`, `open` (palm up, an offer), `grip`, `reach`, `flat`. A key
  is `[t, pose, blend]`: the hand blends into the pose over `blend` seconds (0.18 by default) and reaches it at `t`.
- **Who picks the pose,** each tick, later ones winning:
  1. the default, `relaxed`;
  2. the keys the moves push (`A.handKeys`): `MOVES.point` points as the arm comes out and relaxes over 0.4 s once
     the point ends; in `MOVES.handOver` the receiver's hand opens to reach by 0.55 s into the move and grips at
     the exchange, and the giver's is open 0.12 s after the exchange and relaxed by 1.5 s into the move;
  3. the cast entry's own `hands` keys, from their first key on;
  4. what the hand holds: a thing held with `MOVES.drama.thing` is gripped by its hand (from the pick-up); a
     held prop (`FILM.hold('umbrella', ...)`) is gripped by its `hand` (right by default) between `from` and
     `until`; a rifle or pistol in the hands (`A.mx`, not slung on the back) is gripped by the hands on it,
     the right by `wR` (1) and the left by `wL` (0).
- **The paint:** one mass (palm, four fingers in three segments, the thumb) with one rim on its outline; the
  fingers separate by value, not by outlines. A costume's `look.skin` is the hand's colour (`tactical` and `winter`
  make it the gloves).

### The visor

```js
cast: [{ name: 'A', costume: 'space-suit',
  look: { visorClear: 0.75, skin: '#c08a60', hair: '#2a1a12', faceHair: 'crop',
          face: { expr: [[0, 'neutral'], [0.9, 'fear'], [1.9, 'resolve']], gaze: 'camera', blink: [0.5, 2.4] } } }]
```

- With `look.visorClear` (0..1) in a close-up shot (the same gate as a face), the space suit paints the face inside
  the visor and thins its gold reflection over it (to `1 - 0.82 * visorClear` of its strength). `faceHair` is the
  hair style under the helmet (`crop` by default). Without `visorClear`, or in a shot without `closeups`, the
  helmet is drawn exactly as before. Example: `scenes/cu-visor.js`. Fear and resolve read through the tint at
  475 px; the reflected horizon crosses the face at the nose.
- **Any other `costume.head` hides the face:** a costume's `head(ctx, P, h)` replaces the whole head, so `tactical`
  (helmet or cap) and `winter` (hood and goggles) keep their own painted heads in close shots. A costume that
  wants a face inside calls `FACE.draw` itself, as `costumes/space-suit.js` does.

### Known limits

- **Faces:**
  - Deep skin against a bright backlight (the beach at dawn) is still close to a silhouette: the eyes and the mouth
    carry the expression, the brows hardly show. A key or fill from the front (a sign, a fire) should fix it in a
    shot; not tested.
  - The planes are polygons with rounded corners; on the cheeks they can read as patches rather than form.
  - Hair is a cap with a few locks: no flyaways, no strands, no wet look. Long hair is the cap plus the old tail.
  - In profile the head is a convex outline plus the nose: no hollow under the cheekbone, no chin-neck notch.
  - The mouth is painted lips and a parting line, with no tongue or teeth shapes per sound. Speech was judged in
    stills, not by watching the clip in motion.
  - Under a hood the face is dark at 475 px; fear against resolve reads in the eyes and mouth, faintly.
  - An old face reads as old mostly from grey hair, bags and folds.
- **Hands:**
  - `point` is weak when the forearm points at the lens (the index finger is foreshortened).
  - `grip` and `relaxed` look alike from the back of the hand.
  - Fingers are tapered tubes, with no knuckle planes or nails.
  - The thumb can sit on the wrong side of the palm when the wrist turns far.
  - The left hand under a rifle's handguard reads more as reaching up to it than wrapped round it.
- **Not tried in a close shot:** the outfits that came after the close-up lab was copied (the wild, history and
  transit labs' costumes: the helms, hats, hoods, scarves and capes of `_period` and `_armour`, and `evening`), and
  the sets of those labs. Look at a still before you rely on one of them up close.
- **Cost:** 7-12 ms of JS a frame with two painted faces and hands.

## The painter kit: painting a set's surfaces (`sets/_paint`)

The places that read as painted (the beach, the neon street, the walled market) share a handful of techniques; the
kit holds them so a new set calls them instead of copying another set's code. Full reference, with where each came
from and the six places redone with it: `sets/PAINTER.md`.

```js
LIB.registerSet('trench', {
  deps: { sets: ['_paint'] },                       // loads sets/_paint/set.js first
  create(set) {
    const PK = LIB.set('_paint');
    return {
      glsl: PK.glsl + WORLD,                        // pk* GLSL helpers, then the set's own shader
      near(add, st, cam) { /* PK.foliage, PK.rockFace, PK.occlude ... */ },
      // ...
    };
  },
});
```

In the set's GLSL, for each surface it hits (a trench wall here):

```glsl
vec3 alb = uMud * (0.85 + 0.25 * fbm3(P.xz * 0.4));
alb = pkPasses(alb, P.xz * vec2(0.3, 2.0), 0.1, 1.0);          // brush passes laid along the trench
vec2 id; float j = pkGridK(vec2(P.z, P.y), vec2(0.25, 0.2), 0.5, 0.02, aa, 3.0, 0.2, id);   // a hint of planks or sandbags
alb = mix(alb, alb * 0.6, j);
alb *= 1.0 - 0.4 * pkGrime(vec2(P.z, P.y), 0.8, 0.3, 2.0);       // a damp foot, streaks running down
vec3 L = uAmb + uSun * sunVis;                                    // the set's own light
L = pkStepsC(L, 5.0, (pkStroke(P.xz, vec2(2.6, 0.22), 4.0) - 0.5) * 0.3, 0.2, 0.6);   // painted values, not a gradient
vec3 col = alb * L;
col += uLamp * alb * pkSteps(pkPool(P.xz, lampXZ, vec2(2.0), 0.3, 1.0), 2.0, 0.0, 0.4) * 0.3;   // a pool under a lamp
col = pkFg(col, D, 1.5, 6.5, vec3(0.8, 0.9, 1.12), 0.5);         // the foreground in cool shade
col += uKey * 0.2 * pkShaft(uCam, d, depth, gapPoint, -sunDir, 0.6, 14.0, 7.0);   // a beam through a gap, as a shape (ray and depth along d)
col += uSmoke * pkHazeLayer(uCam, d, depth, 2.5, 3.0, 1.0) * 0.3;  // smoke or mist drifting in strokes
```

- **Stone:** `pkStone(q, faceSeed, detail, darkStone, lightStone)` (a medieval village's walls).
- **Rock and cliffs** (canvas): `PK.rough(hull, seed, 0.2, 3)` for the outline, then `PK.rockFace` inside it (a sea
  storm's headland; `sets/pass-night`, `drawCrag`).
- **Trees and hedges** (canvas): `PK.foliage` per lump, haze-mixed with distance; big masses in the near layer to
  frame a shot from under a canopy (`sets/jungle-river`).
- **Light shafts** on canvas: `PK.shaftC` drawn in front of something dark. **Smoke** in GLSL: `pkHazeLayer`, lit
  by the effect lights (`sets/casino-hall`). A space battle's beams and debris glints are effects, but its hull
  plates take `pkPasses` and `pkGridK` like the corridor's walls.
- **People entering a thing painted in the shader** (a train, a doorway, a vehicle hold): `PK.occlude` (gotcha 26).
- The kit draws nothing on its own and changes no core file; sets that don't load it are unchanged.
- [places2-lab] **`pkStoneK(q, id, detail, dk, lt, k)`** is `pkStone` with its marks scaled by `k`: at 1 the courses
  vanish on a wall in shade, 2-2.5 keeps them (the village's cottages use 2.4).

## Places from places2-lab: a village, a space battle, a sea storm, a trench

Full notes, every parameter and the verdicts: `sets/PLACES2.md`. All four are painted with
the kit; their staging scenes are `scenes/village-lane.js`, `space-battle.js`, `sea-storm.js` and `trench-dawn.js`.

| set | what it is | key parameters | verdict |
| --- | --- | --- | --- |
| `village-dusk` | a medieval village lane at dusk: thatched timber-framed and stone cottages (in the shader), long shadows with the sun through the gaps, ruts and puddles, chimney smoke, a well, fences, a hay cart, ricks | `sunS`, `sunElev`, `cottages: [{x, z, w, d, h, rise, yaw, kind, chim, lit}]`, `lane`, `well`, `smoke`, `carts`, `stacks`, `fences`, `trees`, `tufts` | the same film as the beach in the wide; hard cottage silhouettes, clean daub up close |
| `space-battle` | a fleet action above a planet from a capital ship's dorsal hull: ships with lit edges, beams, tracers, flak, fighters, a burning wreck, debris | `hull-orbit`'s, plus `battle: {ships, fighters, beams, flak, tracers, debris, wreck}`; the definition exports `paint`, `emit`, `hullClip` | reads at once; graphic (flat ship profiles, ruled beams) |
| `sea-storm` | open sea in a night gale: ray-marched swells with foam, the moon's gap, lightning on cloud and sea | `moonS`, `moonElev`, `sea`, `wind`, `occludeTo`; `waves(x, z, t)` for a ship | holds up as a night wide (since the lab's round 3 the rain runs with `grade: false`: a teal sea, moonlit sails); no crew on deck |
| `trench-ww1` | a fire bay at dawn: sandbags, revetment, duckboards, fire step, parapet; shell holes, wire, stumps, mist beyond | `zc`, `hw`, `H`, `pp`, `x0`, `x1`, `sunS`, `sunElev`, `wire`, `stumps` | reads; straight hard-edged bay; the climb stops at the top of the ladder |

- **The sailship's storm options** (`vehicles/sailship.js`, off by default): `waves` (ride the set's sea), `pitchK`,
  `rollK`, `rollSpan`, `spring`, `sails: 'storm'`, `grid`, `reflect`, `lantern`, `spray`, `windDir` (see
  `sets/PLACES2.md`). Without them the ship draws exactly as before (`v7-boats` checked pixel for pixel).
- **The battle in `hull-orbit`'s sky:** `set: { name: 'hull-orbit', battle: true }` (or the battle's options), with
  `uses: { sets: ['space-battle'] }` in the scene; off by default (`space-hull` unchanged). Check scene
  `scenes/_hull-battle.js`. `moon-surface` and `alien-ruins` are not wired (their horizon is terrain).
- **The sea storm's ship reads the set's waves lazily** (`LIB.set('sea-storm').waves(1)` inside the ship's `waves`
  option): the scene file runs before the set loads. Copy that pattern from `scenes/sea-storm.js`.
- Gotchas 28 to 30 below came from this lab.

## Sets: `sets/<name>/set.js`

```js
(function () {
  'use strict';
  LIB.registerSet('desert-noon', {
    label: 'Desert at noon',
    about: 'Flat salt pan, heat shimmer, white sky.',
    params: { sunAz: 0.2, sunElev: 0.9 },          // defaults; the scene's set: {...} overrides them
    catalog: { set: {}, establish: { x: 0, y: 1.8, z: -3, yaw: 0, F: 900, py: 360 },
               stage: { x: 0, z: 9, cam: { x: 0, y: 1.4, z: 2, yaw: 0, F: 1100, py: 360 } }, costumes: ['work-vest'] },
    create(set, spec) {                              // set = params merged with the scene's set: {...}
      const sl = Math.hypot(set.sunAz, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunAz / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      return {
        /* REQUIRED: the world behind the paint layers, as GLSL. Define setWorld; declare your own uniforms. */
        glsl: `
uniform vec3 uSky, uSand;
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  if (dc.y >= 0.0) return uSky;                                  // sky
  float D = uCam.y / (-dc.y); depth = D;                         // ground plane y = 0
  vec2 P = uCam.xz + d.xz * D;
  return uSand * (0.9 + 0.2 * vnoise(P * 0.7));
}`,
        ground: (x, z) => 0,                         // terrain height under the feet (match your GLSL)
        /* REQUIRED: the light state for this frame (copy light() from sets/moon-surface/set.js and change
           the palette and grade; it fills every field in the table below) plus your own uniforms.
           Pass your palette through info.grade so night, weather and scene regrades reach it. */
        light(camera, info) { /* const pal = info.grade ? info.grade(PALETTE) : PALETTE; ...
                                 st = {pal, shade, rimA, sunXY, sunDir, lightAt, ...};
                                 st.uniforms = { uSky: [0.8, 0.85, 0.9], uSand: [0.6, 0.5, 0.4], uSunDir: sunDir, ...post }; return st; */ },
      };
    },
  });
})();
```

### `create()` returns

| field | required | what it is |
| --- | --- | --- |
| `glsl` | yes | GLSL defining `vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth)`. `dc` is the view ray in camera space (z = 1), `d` is the same ray in world space and `dn = normalize(d)`. Return linear colour. Set `raySrc` (light-shaft source) and `depth` (distance along `d`; the hit point is `uCam + d * depth`; 1e6 for sky). Available: `uCam`, `uF`, `uPP`, `uRes`, `uTime` (scene time), `uYaw`, `uSunDir`, `uSunRad`, `uSunCol`, `uSunVis`, noise (`hash12`, `vnoise`, `vnoised`, `fbm3`, `fbm5`, `fbm1`), `s2l`/`l2s`, `toWorld`, `dirToUV`, the samplers `uRefl` (mirror layer) and `uMid`, and the effect helpers `fxLight`, `fxGlint`, `uWx` (see "Sets and effects" below). |
| `light(camera, info)` | yes | Returns the light state `st` (see below), including `st.uniforms` for your GLSL **and** the post chain. `info = {t, sceneT, shot, W, spec, grade}`. |
| `ground(x, z)` | no | Terrain height. Feet, knees, pelvis, shadows, props, vehicles and dust all use it. It must equal your shader's height or feet will float. |
| `build(W, r)` | no | Called once after the cast is simulated. Put set dressing in `W.dress`. `r` is the scene's seeded rng (consume it in a fixed order). Actor footsteps are in `W.actors[i].feet[k].steps` and poses in `W.actors[i].frames`. |
| `mid(add, st, cam, W, fi)` | no | Things standing in or over water: `add(x, z, (ctx, mirror) => draw, reflect)`. They are mirrored into the reflection layer. |
| `near(add, st, cam, W, fi)` | no | Things on the ground, depth-sorted with the figures: `add(x, z, (ctx) => draw, cullRadius, depthBias, emit)`, or `add.at(cameraDepth, fn)`. The optional 6th argument `emit(ctx)` paints additive light for that item into the effects' emit layer: it is HDR, so it blooms, and figures and props in front of it erase it (the lantern pods in `sets/alien-ruins`). |
| `effects` | no | An array of effect objects the set brings (the same interface as `FX.make`'s: `lights`, `items`, `grade`, `gradePal`). They join the scene's effects, so their light reaches figures, props, ground and the shader lights, and their items paint into the emit and mirror layers. The neon street's 13 signs, 3 lamps and manhole steam and the safehouse's desk lamp are made this way, and so are the battlefield's fires and the courtyard's torches (`FX.make('fire', ...)` inside `create()`), the docks' masts and crane floodlights, the subway train's lights and signs and the casino's chandeliers. They are appended after the scene's own effects. |
| `drawGround(ctx, cam, st, W, fi)` | no | Painted on the ground before shadows and bodies (prints, decals, painted terrain). |
| `shadows(ctx, cam, st, W, fi, sd, tanE)` | no | Extra cast shadows (your dressing), drawn in black into the shadow layer. |
| `drawOver` / `drawFg` | no | Over the bodies, and the blurred out-of-focus foreground. |
| `shadow` | no | `{elev, dir:[x,0,z], alpha (number or st => number), blur, contactAlpha, contactBlur, color}`. `elev` and `dir` set where figure, prop and set shadows fall. The beach uses soft and faint (0.3 alpha, 1.6 px blur). The moon uses inky (0.86 alpha, 0.6 px blur, colour `#05060c`). |
| `wind()`, `gravity`, `gait` | no | `wind` feeds hair and cloth chains. `gravity` is used by your own effects. `gait` gives default move options for everyone on the set, for example the moon's `{lope: 0.8, cadence: 0.78, bob: 1.7, lift: 1.25}` low-gravity bounding. |

### The light state `st` (what figures, props, vehicles and effects read)

| field | what it is |
| --- | --- |
| `pal.rim` | The rim-light colour (rgb triple, 0..1). |
| `pal.upper` | Sky light on top surfaces (rgb triple). |
| `pal.veil` | The shadow veil colour (rgb triple). |
| `pal.horizon`, `pal.mist`, `pal.smoke`, `pal.smokeSun`, `pal.glow` | Read by the effects (rain and snow streaks, fog, smoke bodies, night grade). Missing ones get fallbacks when effects run, but a set with weather should give them. |
| `shade(colour, k)` | A body colour in this set's ambient light. Figures and props use it for their shadow side. |
| `rimA` | Rim strength, 0..1. |
| `sunXY` | The sun's screen position. It may be off screen. |
| `sunDir` | The world direction to the sun. |
| `sunVis`, `sunK` | How visible the sun is (0..1). |
| `lightAt(x, y, z)` | Returns `{lx, ly, prox}`: the screen direction to the sun. `ly` is up-positive. |
| `hazeK(x, z)`, `hazeColXZ(x, z)` | Aerial perspective. Return 0 where there is none. |
| `windAt(x, z, t)` | Wind at a point (props such as the helicopter add their downwash to it). |
| `sceneT`, `filmT`, `shot`, `shaderTime` | The clocks for this frame. |
| `uniforms` | Your GLSL uniforms plus the post chain: `uSunUV`, `uBloomThresh`, `uRayLen`, `uRayDecay`, `uRayCol`, `uExposure`, `uBloomK`, `uSat`, `uVignette`, `uFlare`, `uFlareCol`, `uShadowTint`, `uHighTint`. Copy the beach's or the moon's values and change them as a grade. |

> The moon's `light()` is about 30 lines and covers everything listed here; copy it rather than starting blank.
> Sets whose shadows run long toward the camera (low suns) should set `shadow.taper: true`; shadows are also cut
> short where they would pass behind the camera.

**Variants** (dawn, day, dusk, night) are parameters. The beach has `palU` (a point along its dawn palette). The moon
has `variant: 'high-sun'`, `sunElev`, `planetAz/El/R` and `stars`. A scene can also regrade any set that uses
`info.grade` with `set: { palFn: (pal) => newPal }`.

Big sets may split files. With `files: ['world.js']` in the definition, the loader loads `sets/<name>/world.js`
before `create()` runs.

### Sets and effects, vehicles and moves

Rain, fog, fire and vehicles will be used on your set. What makes them work there:

1. **Palette.** Pass your palette through `info.grade` in `light()` (`const pal = info.grade ? info.grade(PAL) : PAL`).
   Without it the night, overcast, snow and dust grades don't reach your sky and ground (the figures still change).
2. **Depth.** Return a true `depth` from `setWorld`. The core uses it for depth fog (fog, rain, snow, dust
   storm) and to put effect light and weather on your ground.
3. **Ground under effects.** With no extra work the core adds, on any ground your shader returns, a pool of
   effect light (fires, flashes, explosions), rain darkening with light glints, and snow cover. For the full
   look, shade it yourself like the beach does: put `#define SET_FX_GROUND 1` at the top of your GLSL (that
   switches the generic pass off) and in your ground code use `fxLight(P3, 1.0)` (summed effect light at a
   point; multiply by your albedo), `fxGlint(P3, reflectedRay, 40.0)` (light glints in wet ground or water),
   `uWx.x` (rain wetness, 0..1) and `uWx.y` (snow cover, 0..1). Search `sets/shore-dawn/set.js` for `fxLight`.
4. **Water line.** Rain keeps its splashes off water, and fog banks and flares go to the mirrored mid layer,
   beyond the set parameter `z0`. Name your water line `z0` if the set has water; leave it out if not.
5. **Two bugs to avoid** (both were in the beach and are fixed there): clamp anything you raise with `pow`
   (`pow` of a negative number is NaN in GLSL, which bloom spreads into a black block), and don't light the
   ground with a sun visibility that is zeroed when the sun is behind the camera (the beach uses its own
   `uSunVisG` for the ground; `uSunVis` is for the disc and glare). Check a reverse angle.
6. **Ground height.** Vehicles drive on `ground(x, z)`, and moves plant feet on it. A ledge or a rung above it
   needs absolute heights in the move (see the climb moves).
7. **Vehicle palette keys.** The vehicles kit reads `pal.amb`, `upper`, `low`, `sunG`, `rim`, `veil`, `glow`,
   `horizon`, `horizonSun` and `smokeSun`. Missing keys now get fallbacks (`VK.palOf`) instead of an error,
   but the car only looks right when your palette gives at least `low`, `sunG` and `horizon` (the city
   palettes do).
8. **Rain on a set that is already graded for wet night** (the neon street): pass `grade: false` to the
   rain, `FX.make('rain', { grade: false, ... })`. The rain's overcast grade would grey the neon. Its
   wetness (`uWx.x`) still reaches the shader, the signs and the lamps.
9. **Eight shader lights.** `FX.frame` passes the 8 strongest effect lights for the camera to the shader
   (walls, wet ground, glints, the light in the air); all of them still light figures and props. The neon
   street has 16, so with more signs in view the far ones stop lighting the walls first.
10. **Interiors need no hook.** A room is a world shader that ray-casts its floor, walls and ceiling; the
   window or lamp is the key light (`sunXY`, rims, shadows, light shafts). Limits: one set-wide shadow
   direction for every figure, and the rim always comes from `sunXY`.
11. **Canvas text and blur.** The neon signs use system fonts (`Bahnschrift`, then Arial Narrow, Arial):
   deterministic on this machine, but letters can change on another (set `font` per sign). Sign glows are
   wide faint strokes, not a canvas blur. The container stencils and the subway's signs and station name use
   the same fonts.
12. **A set parameter can't be named `name`.** The scene's `set: { name }` is the set's own name and
   overwrites it in the merged parameters (the subway's station name is `station` for that reason).
13. **`patch` is a reserved word in GLSL ES 3.0.** A variable called `patch` fails to compile (so do the
   other reserved words: `sample`, `filter`, `input`, `output`, `active`, `common`, `partition`).
14. **Text on a face seen from either side must be placed letter by letter.** Map each letter with its own
   affine, and flip the letter order and the axis when the face's along-axis runs leftward as seen from
   outside (`props/container.js`, `flip`). One affine for a whole word on a long oblique face is visibly wrong.
15. **Big faces beside the camera must be clipped behind the lens.** Clip a face at the near plane before
   projecting it: when one corner of a big box face went behind the camera the whole face was dropped, and a
   stack the camera stood beside vanished (`props/container.js`).
16. **The docks rely on `film.js` creating `W.props` before `SET.build`.** `docks-night`'s `build(W)` pushes
   its yard of `container` props into `W.props` (so the stacks sort with the figures, throw shadows and
   mirror in the puddles). `scene.init` builds `W.props` from the scene's props first, then simulates, then
   calls `SET.build`; if that order ever changes the yard silently disappears. A set that adds props the same
   way gets no simulation `step` for them (they are added after the simulation).
17. **Wind as a function of time.** `wind()` is called as `wind(t)` with the scene time; the subway's gust as
   the train comes in and the train roof's headwind are `wind(t)` functions.
18. **High lights don't streak in water seen from the land.** Their reflections land on the ground in front of
   the camera; streaks in water come from lights out over the water or painted on the far shore (the docks).
19. **Snow at night.** By default `effects/snow.js` assumes daylight: its fog is a white-out mixed toward
   `#d8dce8`, and its sun dimming takes the moon and most of the rim with it. `FX.make('snow', { night: true })`
   takes the fog colour from the set's own `pal.mist` instead and keeps rims at least `rimFloor` (0.7). The
   moon still dims with it; for a pale moon burning through, `scenes/pass-blizzard.js` puts an inline grade
   object after the snow in `effects` (`{ kind: 'night-fog', grade(t, C) {...} }`: its own dark fog colour,
   `uSunVis` at least 0.35, a cold `uSunCol`, rims kept at 0.7).
20. **Sets without a water line** (`desert-dusk`, `pass-night`) leave out `z0`; rain splashes, fog banks and
   flares then use the core's defaults for "no water" (see 4).
21. **A set built on another set's shader.** `jungle-river` names `deps: { sets: ['shore-dawn'] }` and builds
   its GLSL with `LIB.set('shore-dawn').world(hook)` (a river-shaped land hook: `shoreZ`, `headX`,
   `landSDF`, `landAlbedo`). `world(hook)` lights the ground with `uSunVisG`, which the set must supply (it
   stays on when the sun is behind the camera); `legacyWorld(hook)` is only for the original beach film (not in this repo),
   whose ground goes dark from a reverse angle. A change to the beach's world shader changes the jungle too;
   re-check its stills.
22. **Copied code to keep in step.** `desert-dusk` and `pass-night` each carry a copy of the beach's sky GLSL
   and of the flat-face painter helpers (`lk`, `solid`, `boxGeo`, `weather`), and `castle-courtyard` carries a
   copy of `walled-market`'s wall GLSL and painted stone. A fix in one copy must be made in the others (the
   loader's `files:` only loads from the set's own folder). **New sets should take shared painting from the
   painter kit** (`sets/_paint`, below) instead of copying; its `pkStone` is the market's painted stone.
23. **Rims are one number per frame.** `st.rimA` gives every figure the same rim, so a figure in a wall's
   shadow (the market's square) is rimmed like one in the sun. `walled-market` and `castle-courtyard` expose
   `sunVis(x, y, z)` on the instance for a future per-figure rim.
24. **Silhouettes in GLSL are hard-edged.** The market's wall tops and arch are hard tests with no pixel
   coverage: fine at phone size, stepped at full size.
25. **Things in the world shader are behind every figure.** The subway's train is painted in the shader so
   the pillars hide it correctly, which means no figure can step into it (people stopped at the open doors
   until painter-lab's `PK.occlude` let them board: 26).
   The train roof is the other way round: the train stands still along x and the world scrolls past, and
   the sun is fixed to the world while the rim follows the camera, so on a turn they can disagree.
26. **Stepping into something painted in the shader.** `PK.occlude(ctx, poly, holes)` added with `add.at(depth, ...)`
   in the set's `near` erases the near layer inside `poly` minus `holes`, so every figure deeper than `depth` is hidden
   there and the shader's surface shows through: the subway's train side minus its open doors. Sorting is per item
   (a figure's root depth), so make the occluder a band round the opening, not a whole long face, and keep figures
   from straddling the plane outside the opening.
27. **Painting a surface: keep the brush small.** `pkStepsC` with a wobble of 0.9 steps turned the subway's walls and
   floor into camouflage blotches; 0.3 with long thin strokes reads as brushwork. Lay strokes along the surface (long
   along a platform, short across it), and keep grids to a hint (`pkGridK` keep 0.1-0.3).
28. **Canvas things behind shader-painted solids.** Everything on canvas is drawn over the world shader, so a figure
   behind a cottage painted in the shader shows through it. `village-dusk` adds occluders per cottage (camera-depth
   slices of its solid, `PK.occlude` at each slice's depth); far canvas painting (the battle, the wire beyond the
   parapet) is clipped to the sky above the near solid's silhouette; things on the water are erased below the near
   swells (`sea-storm`). Keep figures in front of shader solids otherwise.
29. **A rider's `look`** (fixed in port-back 5): `animals/horse.js` used to call `rider.look(R, horse)` to aim the
   head, so `rider: { look: {...} }` threw. Now `rider.look` is the rider's colour look and `rider.lookAt(R, horse)`
   aims the head; a function `look` still aims it, as before (`scenes/_rider-look.js`).
30. **`pow` of a sine at the end of its period**: `pow(sin(x * 3.1416), k)` goes NaN where `x * 3.1416 > pi` (gotcha 5's
   black squares); clamp the base with `max(..., 0.0)`.

## Costumes: `costumes/<name>.js`

The figure core paints a body: legs, feet, arms, mitten hands, a torso tube and a head. It also has garment
primitives you switch on through `look`:
- `skirt: 'robe' | 'tunic'` with `skirtCol`;
- `sleeves: 'long' | 'short' | 'none'` with `sleeve`;
- `belt`;
- `hairStyle: 'short' | 'tail' | 'long' | 'wrap' | 'bun' | 'bald'`, with `wrap` and `tail`;
- `hood` and `cape`;
- `rimK`.

A costume is a look preset plus optional hooks.

```js
(function () {
  'use strict';
  const V = SE.FIG.V;
  LIB.registerCostume('miner', {
    label: 'Miner', about: 'Overalls, a lamp helmet.',
    look: { top: '#3a4a5a', legs: '#3a4a5a', sleeves: 'long', belt: '#2a2018', hairStyle: 'short' },  // defaults under the actor's own look
    body(B) { B.wThigh *= 1.1; B.tChestA *= 1.08; },             // optional: painted widths (B fields; see FIG.body)
    motion: { springHz: 3.0, move: { arms: 0.8 } },              // optional: heavier or lighter feel
    parts(F) {                                                     // optional: extra parts, depth-sorted with the limbs
      const p = F.pr(V.madd(F.S.head, F.S.fh.U, 0.08 * F.H));     // F.pr: world point -> [sx, sy, depth, px per metre]
      return [{ d: p[2] - 0.01, draw(ctx) { ctx.fillStyle = '#ffd890'; ctx.beginPath(); ctx.arc(p[0], p[1], 0.025 * p[3], 0, 7); ctx.fill(); } }];
    },
    catalog: { set: 'shore-dawn' },
  });
})();
```

The hooks:
- **`look`**: defaults that sit under the actor's own `look`. The scene can still recolour, for example the space
  suit's `stripe`.
- **`build`**: proportions passed to `FIG.body` (`height`, `bulk`, `head`, `shoulders`, `belly`, `stoop`), under the
  actor's own `body`.
- **`body(B)`**: scale painted widths after `FIG.body`: `wThigh`, `wKnee`, `wCalf`, `wAnkle`, `wArm`, `wElbow`,
  `wWrist`, `wHand`, the torso `t*` fields, and the foot `heel`, `toe`, `ball` and `ankleH`. `stanceHalf` changes the
  stance. Bone lengths may change too; `leg` and `stand` are recomputed.
- **`lookFor(look)`**: maps the costume's own look keys (a scheme name, a garment colour) onto the core's (`top`,
  `legs`, `skirtCol`, `sleeve`). It runs once, in the actor's constructor, on the merged look (the core defaults,
  then the costume's `look`, then the actor's own `look`), and returns the look to use (returning nothing keeps
  it): `lookFor(l) { return Object.assign(l, SCHEMES[l.scheme] ? { top: SCHEMES[l.scheme].top } : {}); }`.
  - **The catch:** `lookFor` sees only the merged look, so it can't tell an actor's own `top` from the costume's
    default. `tactical`, `winter`, `mail-surcoat` and `plate-armour` instead rewrite `o.look` in `body(B, o)`,
    before the merge, so their scheme sits under the actor's own colours and over the costume's defaults. They
    were left that way; moving one to `lookFor` changes no picture only if every merged look comes out the same
    (compare renders from before and after with `scripts/pixel_compare.py`). No library costume uses `lookFor` yet.
- **`motion`**: `{springHz, springZeta}` sets how limbs lag and settle. `move: {...}` holds default move options:
  - `arms`: swing amount;
  - `width`: stance;
  - `kick`: heel fold;
  - `cadence`;
  - `lift`;
  - `bob`: pelvis bounce;
  - `lope`: 0..1, a bounding gait at walking speed.

  The order is: the set's `gait`, then the costume, then the segment itself. Moves built on the engine gait
  (`sneak`, `walk`, `crouchWalk`, `runPanic`) take these too.
- **`parts(F)`**: return extra parts `{d: cameraDepth, draw(ctx, P)}`. They are sorted with the limbs.
  - `F` holds:
    - `S`: the skeleton, with `pel`, `waist`, `chest`, `neck`, `head`, `shL`/`shR`, `legs[i]` (`.hip`, `.knee`,
      `.ankle`, `.g` foot points), `arms[i]` (`.sh`, `.el`, `.wr`, `.hand`, `.hd`), and the frames `fp`, `fw`, `fc`
      and `fh`, each with `.F`, `.R` and `.U`;
    - `B`, `look`, `L` (the light), `cam`, `H`;
    - `pr`, `ribbon`, `chaikin`, `pathOf`;
    - `col(c, k)`: a shaded css colour;
    - `rimC`, `ox`, `oy`, `ra`: the rim colour, offset and alpha;
    - `slices` and `tw`: the torso outline.
  - Paint with `SE.Paint.rim(ctx, F.pathOf([poly]), F.col(c), F.rimC, F.ox, F.oy, F.ra)`. That is the same rim-lit
    gouache fill the body uses.
  - To sit on a limb, use the limb's depth minus a hair. `costumes/space-suit.js` shows how for knee and elbow rings.
- **`head(ctx, P, h)`**: replaces the head painting (helmets, masks, hoods that hide the face). `P.kit` is `F`.
  `h = {hc, rx, ry, ang, kH}` is the default head ellipse.
- **`shadow(seg, S, B)`**: extra cast-shadow strokes, `seg([points], widthMetres)`.
- **`deps`** and helpers: a costume can load a shared painter registered as a costume whose name starts with
  `_` (the catalog skips those). `costumes/space-suit.js` and `flight-suit.js` use `deps: { costumes:
  ['_cloth'] }` and `LIB.costumes._cloth.kit(F)` inside `parts(F)` (forms, creases, rings, boxes; see
  `sets/SPACE.md`). Copy `_cloth.js` with any costume that uses it. The period clothes also load
  `costumes/_period.js` (skirt and cape shapes in three values, folds, hem bands, necklines, hoods, hats) and
  the armour `costumes/_armour.js` (mail rings, steel streaks, the chest device, helmets, pauldrons; it needs
  `_cloth` and `_period`), through `LIB.costumes._period.kit(F)` and `LIB.costumes._armour.kit(F)`.
- **`variants`**: named looks as plain data (`variants: { russet: {...}, blue: {...} }`). The figure never
  reads them; a crowd in that costume picks one per person (see "A crowd in costume").
- **`catalog.looks`**: `catalog: { set, looks: [{...}, {...}] }` puts one look on each of the four lineup
  figures, so a costume with variants shows them (`costumes/street.js`).

In a scene: `cast: [{ name, costume: 'space-suit', look: { stripe: '#b8402e' }, body: { height: 1.8 }, ... }]`.
Effect light (a fire, a flash) lights a costume like any figure, with no extra work.

## Props: `props/<name>.js`

A prop is drawn in its own local frame. Units are metres: x right, y up, z forward. The prop's origin sits on the
ground. `yaw` turns it, with positive turning +z toward +x.

```js
(function () {
  'use strict';
  LIB.registerProp('crate', {
    label: 'Crate', about: 'A wooden crate.',
    defaults: { s: 0.5, col: '#7a5a3a' },
    center: [0, 0.25, 0],          // used for depth sorting
    grip: [0, 0.5, 0],             // the local point that sits in the hand when held
    draw(P, o) {                   // P: the prop kit (below), o: defaults + the scene's options
      const s = o.s, box = [[-s/2, 0, -s/2], [s/2, 0, -s/2], [s/2, s, -s/2], [-s/2, s, -s/2]];
      P.fill(P.path(box), o.col);                                   // rim-lit gouache face
      P.line([-s/2, s, -s/2], [s/2, s, -s/2], 0.02, P.shade('#2a2018'));
    },
    shadow(G, o) { const s = o.s; G.hull([[-s/2, 0, -s/2], [s/2, 0, s/2], [-s/2, s, -s/2], [s/2, s, s/2]]); },
    catalog: { set: 'shore-dawn', at: { x: 0, z: 6 }, o: {}, cam: { x: 0, y: 1.2, z: 3, yaw: 0, F: 1300, py: 330 } },
  });
})();
```

**The draw kit `P`:**

| member | what it is |
| --- | --- |
| `P.p(x, y, z)` | Local point to screen `[sx, sy, depth, pxPerMetre]`. |
| `P.w(x, y, z)` | Local point to world. |
| `P.k` | Pixels per metre at the origin. |
| `P.path(localPts)` | A path function through local points. |
| `P.fill(path, colour, k, rimK)` | A rim-lit gouache fill. |
| `P.line(a, b, widthM, css)` | A straight stroke between local points. |
| `P.shade(c, k)` | A css colour in the set's ambient light. |
| `P.lit(localNormal)` | Key light on a face, 0..1. |
| `P.skyLit(n)` | Sky light on a face, 0..1. |
| `P.st`, `P.cam`, `P.ctx`, `P.t` | The light state, camera, canvas and scene time. |
| `P.held`, `P.actor` | Set when the prop is held. |

**The shadow kit `G`:**

| member | what it is |
| --- | --- |
| `G.pt(x, y, z)` | Projects a local point onto the ground along the set's shadow direction. |
| `G.hull(localPts)` | Fills the projected hull. |
| `G.line(a, b, widthM)` | A stroke, for poles and struts. |

**In a scene:**
- Placed: `props: [{ prop: 'crate', x: 2, z: 9, yaw: 0.3, s: 0.6 }]`.
- Held: `cast: [{ ..., items: [FILM.hold('sample-case', { hand: 1 })] }]`.
  - `hand` is 0 for left and 1 for right.
  - `from` and `until` give a scene time window.
  - The held prop hangs upright from the grip and turns with the body.

A prop that needs its own object, like the ported rock, can define `make(o)` and return
`{x, z, layer, depth(cam, fi), draw(ctx, cam, st, mirror, fi, W), shadow(ctx, cam, sd, tanE, fi, W)}` instead.
Such an object may also have (the vehicles use all of these):
- `step(t, W, dt)` and `store(fi)`: a simulation run with the figures (96 Hz) and stored per 24 fps frame;
- `frame(fi, W, sceneT, cam)`: called first in every frame, to move it (set `x`, `z` there for culling and sorting);
- `contact(ctx, cam, fi, W)`: contact shadows (drawn into the contact pass);
- `windAt(w, x, z, t, W)`: adds local wind (downwash bends the grass and reeds);
- `reflectNear: true`: a near prop also mirrored in wet ground; `cullR`: its cull radius in metres;
- `box(cam)` (a screen box) and `litAt()` (a world centre): effect light then lights it like a figure.

A prop with its own held behaviour gives `held(o)`, which returns an actor item `{update(t, A, S), store(fi),
part(S, cam, st, fi, A, mirror), effects(W, A)}`: see `props/rifle.js`, which the moves' weapon layer drives
and which turns its shots into effects.

## A scene that uses them: `scenes/<name>.js`

```js
window.SCENE = FILM.make({
  duration: 7.5,
  set: { name: 'moon-surface', planetEl: 0.21 },                 // the set and its parameters
  cast: [{ name: 'a', costume: 'space-suit', x: -6, z: 9, th: 0, items: [FILM.hold('sample-case', { hand: 1 })],
           perf: [{ type: 'move', path: [[2, 9]], speed: 1.5 }, { type: 'turn', by: Math.PI }] }],
  props: [{ prop: 'flag', x: 1.6, z: 15.5 }],                    // also vehicles: VEH.<name>({...})
  effects: [FX.make('fog', { density: 0.03 })],                  // effects: FX.make(kind, {...})
  shots: [{ start: 0, end: 7.5, at: 0.3, cam: { x: -1, y: 1.5, z: 1, yaw: 0, F: 900, py: 340 } }],
});
```

- Open `index.html?scene=<name>` (`&play` plays it).
- Performances (`move`, `turn`, `hold`, `keys`, and MOVES) and shots work as in engine v2. See the v2 tests
  in `scenes/t*.js`.
- Shots: `at` maps film time to scene time. `at` below the previous shot's end replays a moment from a new
  angle; equal is a continuity cut; above is an ellipsis (keep the jump a whole number of frames, so the
  24 fps flashes and the stored poses stay on the frame grid).
- Modules referenced only inside code can be named with `uses: {sets: [], costumes: [], props: [], animals: []}`.

## Review checklist (before you call a module or a scene done)

1. **Phone size.** Render stills (`python -I scripts/render.py stills <scene> <dir> f1 f2 ...` writes a `-475` copy
   of each frame) and judge the 475 px wide copy. Silhouettes must read, there must be no outlines or noise
   speckle, and the values must group into light, mid and dark.
2. **Backlight and rim.** The key light is low and behind the action, so figures and props are mostly shadow side
   with a warm rim toward the sun. Check that rims sit on the sun side. `lightAt().ly` is up-positive; screen y is
   down. Put the action where the line of fire, the vehicle's path or the effect reads across the frame, not
   along the camera axis (a muzzle flash pointing away from the camera hides behind the shooter).
3. **Ground contact.** Feet sit on the painted ground (`ground(x, z)` matches the shader). Contact shadows and cast
   shadows touch the feet. `render.py probe <scene> <frame>` prints foot slide and IK misses; keep slide under 5 mm.
4. **Determinism.** Run `python -I scripts/check_determinism.py <scene> <frame>`. It must report 0 pixels
   differing. Use no `Math.random` and no time sources. (In a scene with effects the renderer draws the first
   frame of a fresh page twice, because the very first render came out one level different on a pixel with
   soft effect puffs; `scenes/_smoke-check.js` is the check scene. Scenes without effects are left as they
   were.)
5. **Render time.** `render.py stills` prints milliseconds per frame. The JS draw should stay under about 40 ms; a
   whole 8 s clip renders in about a minute with `scripts/make_clip.py`.
6. **Catalog.** Run `python -I scripts/catalog.py` (or `--only <name>`, or `--only animals,moves,vehicles,effects`
   for those sections; `--only faces,hands` for the close-up sheets, about 1.5 minutes) and look at your sheet in
   `catalog/`. The full run takes about 8 minutes. The overview has no faces or hands tiles: look at
   `catalog/faces.png` and `catalog/hands.png` themselves.
7. **The beach still matches.** If you touched anything shared, render the v2 test frames (`scenes/t*.js`) before
   and after the change and compare the two folders with `scripts/pixel_compare.py`.
8. **Close shots.** A shot that should show faces and hands needs `closeups: true`; check the sizes on screen
   (a head under 30 px or a hand under 46 px keeps the old shapes), and judge the
   face at 475 px: the eyes, the brows and the mouth must carry the expression.
