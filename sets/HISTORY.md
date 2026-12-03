# History places

What was built against `brief.md`, in its priority order. Built: **part 1** (the period clothes and the walled
market at golden hour), **part 2** (armour, sword, spear, shield, carried banner and the battlefield in smoke and
fire) and a **first pass of part 3** (the castle courtyard at night). Part 2 and 3 are described under
"Part 2" and "Part 3" below; the lines just under this one are part 1's.

- Sheet: `catalog/history-sheet.png` (the market wide and medium-wide, their 475 px copies, the beach still for
  comparison, and the four costume turnarounds).
- Best stills: `stills/h1-market-f0040.png` (wide) and `stills/h1-market-f0110.png` (medium-wide), each with a
  `-475` phone copy.
- Clip: `clips/h1-market.mp4` (5.5 s, 24 fps, one cut at frame 66).
- Catalog: `catalog/sets/walled-market.png`, `catalog/costumes/{peasant-tunic,merchant-robe,hooded-cloak,headscarf-dress}.png`.
- Review rounds: `review/market/r0` (set alone), `r1` (first scene), `r2` (costume fill fix), `r3` (rims softened).
- Checks: `check_determinism.py h1-market 100` reports 0 pixels differing. JS draw 10 to 35 ms a frame
  (22 figures). No core file was changed (see `PORT-NOTES.md`).

## Set: `walled-market`

```js
set: { name: 'walled-market', sunElev: 0.168, dust: 1.0, stalls: true }
```

A market square inside a city wall. The camera looks along +z at the wall. A gatehouse stands at `x = gx`: two
square towers with machicolations, a recessed gate section, and an arched gate with a raised portcullis. The
crenellated curtain wall runs off to both sides. The low sun sits behind the gatehouse, so the square is in the
wall's shadow. Sunlight reaches the ground only through the arch, as a long golden path toward the camera, and
lights the dusty air over the parapet.

The sun's visibility is one analytic function, written twice with the same geometry: in GLSL (`sunVisAt`) and in
JS (`inst.sunVis(x, y, z)`). The ground path, the dust shafts in the air (a 24-step march along each view ray)
and the stalls' awnings all agree.

| parameter | default | what |
| --- | --- | --- |
| `zw`, `Hw`, `th`, `hm` | 38, 7.2, 3.2, 1.0 | wall front z, curtain height, thickness, merlon height |
| `gx`, `gw`, `aw`, `spring` | 0.8, 2.8, 2.1, 3.7 | gate x, half width of the gate section, arch half width, arch spring height |
| `tw`, `tp`, `Ht`, `Hg` | 4.6, 2.2, 12.0, 9.6 | tower width, how far the towers stand forward, tower top, gate-section top |
| `per`, `gap` | 1.6, 0.42 | crenel period (m) and gap fraction |
| `sunS`, `sunElev` | 0.012, 0.168 | sun azimuth (x/z slope) and elevation (rad); keep the sun behind the gatehouse |
| `dust`, `shafts` | 1.0, 1.0 | dust in the air (0 turns the shafts off), shaft strength |
| `stalls` | true | `true` gives the 10 default stalls; or a list `{x, z, yaw, w, kind: 'fruit'\|'pots'\|'cloth'\|'spice'\|'baskets', c: 0..7}` (yaw 0 = front toward -z) |
| `stallAvoid(x, z)` | none | return true to drop a default stall |
| `banners`, `flags`, `pennants` | true | tower banners and the gate banner, flags on the tower tops, strings of pennants |

- **Hooks used:** `glsl` (`SET_FX_GROUND`, so fires and torches light its ground through `fxLight`), `light`
  (palette through `info.grade`), `build`, `mid` (banners, flags), `near` (stalls, pennants), `drawGround` (the
  shade under each awning), `shadow` (faint and tapered).
- **Extras on the instance:** `sunVis(x, y, z)` and `geo` (the wall geometry), for scenes that want to light
  something by the same sun.

**Holds up** (judged at 475 px beside the beach still):
- It reads as the same film: the same sky construction and grade, a warm rim on every figure, violet shade and
  gold light.
- The gatehouse silhouette, the glowing arch with its portcullis teeth, the golden path and the light rays from
  behind the gatehouse.
- The wall: the stone is painted in soft courses with brush passes, warm and cool, dry-brush lips and weathering
  streaks, not a grid of blocks. Rims run along the parapet.
- The banners and flags.
- The pennants, which read as a market at once.
- The crowd crossing the light.

**Falls short:**
- **The open ground** in the wide shot is a large plain dark area. It has painted patches, streaks, ruts and
  straw, but nothing like the beach's tufts and ripple bands. Foreground dressing (crates, a cart, straw heaps)
  would fix it.
- **The stalls** are clean and boxy at the back of the square. Their awnings glow only where the sun reaches
  them, which is almost nowhere with the default sun.
- **The dust shafts** read mostly as a glow over the parapet and through the gate, not as distinct beams. The
  crenel shafts are faint.
- **Arch and wall-top edges** are hard-edged in the shader (no coverage AA on the silhouette). They are fine at
  phone size but show at full size.
- **Rims are global per frame:** a figure in the wall's shadow gets the same rim as one in the golden path (see
  PORT-NOTES).

## Costumes: the period clothes

All four use `costumes/_cloth.js` (unchanged) and a new shared helper, `costumes/_period.js`. The helper rebuilds
the core skirt and cape shapes and paints form in three values on each part, hanging folds, hem bands, a
neckline, a front band, a shoulder drape, a hood crown and hats. Every colour is a `look` parameter. The named
variants are listed in each file's header and in its `variants` field (data only: pass one as the actor's
`look`).

| costume | call | look parameters | variants |
| --- | --- | --- | --- |
| `peasant-tunic` | `costume: 'peasant-tunic'` | top, skirtCol, legs, feet, boots, belt, hem, neck, sleeves | russet, blue, green, undyed |
| `merchant-robe` | `costume: 'merchant-robe'` | top, skirtCol, trim, under, belt (sash), hat (`cap`\|`turban`\|`brim`\|null), hatCol, hatBand | wine, indigo, saffron, elder |
| `hooded-cloak` | `costume: 'hooded-cloak'` | cloak, plus cape and hood with the same colour when recolouring (the core reads them); top, legs, feet, belt | brown, grey, green, black |
| `headscarf-dress` | `costume: 'headscarf-dress'` | top, skirtCol, scarf, plus wrap with the same colour when recolouring; hem, belt (girdle) | madder, woad, olive, linen |

- **Crowds:** `scenes/h1-market.js` shows how to dress `engine/crowd.js` in these. It calls `CROWD.build(...)`
  itself, sets `costume` and a period `look` on each spec, and passes them as `cast`. (The core's
  `spec.crowd.costume` loads a costume but never applies it.)
- **Holds up:**
  - The silhouettes read at phone size: a tunic with a belt and boots, a long robe with a trimmed front and a
    turban or cap, a hooded cloak, a dress with a headscarf.
  - The folds and the three-value form keep them painted, not flat.
  - The merchant's robe and the headscarf are the best two.
  - The hooded cloak swings and lags behind the walk (core cape chains) and now has body in profile and covers
    the back from behind.
- **Falls short:**
  - The hood's face reads as a dark oval: there are no features at any size.
  - The tunic's neckline and the robe's front band show only when the chest faces the camera.
  - (Armour came in part 2: see `mail-surcoat` and `plate-armour` below.)
  - The cloak is the core's two-chain cape under a painted shape. Its outer edge does not wrap round the arms in
    a three-quarter view.

## Scene: `scenes/h1-market.js`

5.5 s, two shots, one continuity cut at 2.75 s.

1. **Shot 1, wide on the gate (slow push).** 18 crowd members in period clothes (some carrying baskets and
   bundles) cross the square. A hooded traveller walks down the golden path. A merchant at his stall waves to
   him, and a porter walks across behind.
2. **Shot 2, lower and from the right (an operator pan follows the traveller).** The traveller in the light, the
   crowd crossing close to the lens, and a woman in a headscarf pointing at the gate.

Moves: walk, wave, point, idle, plus the crowd's walks and stops.

## Part 2: armour and the battlefield (built 2026-11-25, 13:30 to 14:10)

- Sheet: `catalog/history-sheet.png` now holds all three places wide and medium-wide, the battlefield and courtyard
  at 475 px beside a beach still, the two armour turnarounds, the four props and part 1's clothes. Part 1's sheet is
  kept as `review/history-sheet-part1.png`.
- Best stills: `stills/h2-battle-f0030.png` (wide: the line holding under the red sun) and
  `stills/h2-battle-f0112.png` (medium-wide: the charge), each with a `-475` copy.
- Clip: `clips/h2-battle.mp4` (5.0 s, 24 fps, one cut at frame 63; the only frame-difference spike is the cut).
- Catalog: `catalog/sets/battlefield.png`, `catalog/costumes/{mail-surcoat,plate-armour}.png`,
  `catalog/props/{sword,spear,shield,banner}.png`.
- Review rounds: `review/battle/r1` (first scene), `r2` (smoke columns as one mass, darker ground, smaller
  puddles), `r3` (smoother earth banks, softer banks of smoke); `review/battle/cat.png`, `costumes-crop.png`.
- Checks: `check_determinism.py h2-battle 90` reports 0 pixels differing (both orders). JS draw about 37 ms a frame
  (16 soldiers, 4 fires). No core file was changed.

### Set: `battlefield`

```js
set: { name: 'battlefield', sunElev: 0.1, pall: 1.0 }
```

A trampled field late in the day. The camera looks along +z toward a low sun that hangs as a red disc in a pall
of smoke; two hazed ridges close the view (the far one with a treeline, both with a warm rim on top).

| parameter | default | what |
| --- | --- | --- |
| `sunS`, `sunElev` | -0.06, 0.1 | sun azimuth (x/z slope) and elevation (rad) |
| `pall` | 1.0 | smoke coverage in the sky (0..1.5) |
| `cols` | true | dark columns rising off the horizon into the pall (GLSL) |
| `fires` | 4 fires | `[{x, z, s}]`: where the set paints scorch rings and smoke columns. **The flames are FX fires the scene places at the same spots** (`scenes/h2-battle.js` shows how) |
| `carts` | 3 carts | `[{x, z, yaw, kind: 'tipped' \| 'wheelless' \| 'burnt'}]`: broken carts (spilled sacks, wheels off, the burnt one glowing along its broken edges) |
| `banners` | 2 | `[{x, z, yaw, col, dev}]`: fallen banners, the cloth slumped over the earth |
| `shafts`, `clods` | 16, 22 | seeded spears and broken shafts stuck in the earth; foreground clods and trampled tufts |
| `mounds`, `banks` | true, true | dark earth banks at the lower frame corners; long low banks of smoke at middle distance |

- **Hooks used:** `glsl` (`SET_FX_GROUND`: the fires light its ground through `fxLight`), `light` (palette
  through `info.grade`), `build`, `mid` (smoke columns over the near fires, low banks), `near` (carts, fallen
  banners, shafts, clods, mounds), `drawGround` (scorch, shade under the carts), `shadow` (faint and tapered).
- **Extra on the instance:** `fires` (the list), so a scene can read where to put the flames.

**Holds up** (judged at 475 px beside the beach still):
- **The sun as a disc through the smoke.** The disc is dimmed and reddened where the pall is thick, the smoke
  edges cross it, and the shafts come from the gaps.
- **Smoke as shapes.** The near columns are painted as one mass of billows (a lit edge toward the sun, a dark
  body, darker cores, the fire's glow soaking the foot), so they read as rounded forms, not a glow. The pall is
  banks with crisp billowed edges, silver only near the sun.
- The line of soldiers backlit against the fires, the banner over them, and the charge in shot 2 (levelled
  spears, shields with devices, the banner, the dust of the fires behind).
- The foreground: earth banks at the corners, a shield and a sword in the earth, clods, tufts, a fallen banner.
- It reads as the same film as the beach and the market: the same sky construction, grade, rims and paper.

**Falls short:**
- **The upper pall** has thin bright streaks along its edges that can read as cracks at full size.
- **The ground** is better than the market's (churn, ruts, puddles, scorch) but still broad in the middle
  distance; the puddles read a little like pale sand patches.
- **The far columns** (GLSL) are thinner and plainer than the near ones (canvas).
- **The carts** are small in the wide shot and boxy up close (planks are lines, not painted wood).
- **The fires come from the scene, not the set** (see PORT-NOTES): a scene that forgets them gets smoke
  without flames.
- Melee was left out on purpose (the library's melee is below the bar).

### Costumes: armour (`costumes/_armour.js`, `mail-surcoat`, `plate-armour`)

Both use `_cloth.js` and `_period.js` unchanged and a new shared helper, `costumes/_armour.js` (mail rings,
polished-steel streaks, the chest device, helmets, pauldrons). Every colour is a `look` parameter; the variants
are in each file's header and its `variants` field.

| costume | call | look parameters | variants |
| --- | --- | --- | --- |
| `mail-surcoat` | `costume: 'mail-surcoat'` | mail, surcoat, dev, devKind (`cross`\|`chevron`\|`pale`\|`bend`\|`saltire`\|null), belt, feet, helm (`nasal`\|`kettle`\|`sallet`\|null), helmCol, coif | red, blue, green, plain |
| `plate-armour` | `costume: 'plate-armour'` | steel, under (mail at the joints), sash, helm, helmCol, feet | bright, blued, blackened, captain |

- **How the look maps:** the core paints `top`, `skirtCol`, `sleeve` and `legs`. Each costume's `body(B, o)` hook
  copies `surcoat` / `mail` (or `steel`) into those on the actor's own spec before the look is merged, so a scene
  only passes `surcoat` or `steel`.
- **Helmets keep the face open** (the part-1 lesson): the helmet is a part over the core head, so the core's face
  still shows under it. The nasal helm has a 3D nasal bar with a lit edge; the kettle hat a brim with a lit rim;
  the sallet a dark visor slit with a lit lower edge.
- **Holds up:** the silhouettes at phone size (helmet, mail coif, surcoat with a device, shield on the arm); the
  plate reads as polished steel (three values, a hard streak on the light side, poleyns, couters, pauldrons).
- **Falls short:** the mail ring texture is only visible at medium-wide and closer (a grey sheen at phone size);
  the faces under the helmets are in shade like every backlit face (readable as a face only in shot 2); the plate
  harness is a little uniform (one steel colour, no surface dents); the surcoat device shows only on the chest.

### Props: `sword`, `spear`, `shield`, `banner`

| prop | held | placed | options |
| --- | --- | --- | --- |
| `sword` | `FILM.hold('sword', {hand: 1, aim: 0.3})` (aim: 0 point up, PI/2 level) | `{prop:'sword', placed:'stuck' \| 'flat'}` | blade, col, grip, guard |
| `spear` | `FILM.hold('spear', {hand: 1, aim: 0.05, until: t})` then `{aim: 1.6, from: t}` (levelled for the charge) | `{prop:'spear', lean}` (stuck in the earth) | len, gripAt, wood, head, pennon |
| `shield` | `FILM.hold('shield', {hand: 0, face: 0.8})` | `{prop:'shield'}` (lying, propped) | kind `heater`\|`round`, w, h, field, dev, devKind, rim, side |
| `banner` | `FILM.hold('banner', {hand: 1})` | `{prop:'banner'}` (planted) | pole, gripAt, w, h, col, dev, devKind, tails, wave |

- **Holds up:** all four read at phone size. The banner waves and glows when the sun is behind it; the shield shows
  its painted face or its wooden back with straps, whichever faces the camera; spears change from upright to
  levelled at the charge by swapping two held items at one time.
- **Falls short:** held props follow the hand's position only, not its rotation (a core limit), so a sword or spear
  never swings; the levelled spear stays level through the run. The sword is small in a wide shot.

### Scene: `scenes/h2-battle.js`

5.0 s, two shots, one continuity cut at 2.6 s. 16 soldiers (11 in front, 5 in a second rank) built in the scene
(the crowd module would not dress them), 2 in plate, 1 banner bearer; 4 FX fires; 4 placed props.
1. **Shot 1, wide (slow push).** The line holds under the red sun with the fires burning round a cart; at 2.1 s the
   spears come down (staggered) and the line charges toward us.
2. **Shot 2, low from the right.** The charge runs past: levelled spears, shields, the banner, smoke columns.

## Part 3: the castle courtyard (first pass, built in the last 10 minutes)

- Best stills: `stills/h3-courtyard-f0030.png` (wide) and `stills/h3-courtyard-f0084.png` (medium-wide), each with
  a `-475` copy. Clip: `clips/h3-courtyard.mp4` (4.5 s, one cut at frame 54). Catalog:
  `catalog/sets/castle-courtyard.png`. Review: `review/courtyard/r1`, `r2` (torchlight dimmed, foreground dressed).
- Checks: `check_determinism.py h3-courtyard 70` reports 0 pixels differing.

### Set: `castle-courtyard`

```js
set: { name: 'castle-courtyard', torches: [...] }
```

Built from `walled-market`'s wall code (the same painted stone, crenels, gatehouse, arch and portcullis), at
night: the camera looks at the gatehouse; side walls close the ward at `x = ±xs`; a tall keep stands at the back
right with a door and two lit windows; a low moon behind the gatehouse sends a pale path through the arch under the
portcullis teeth; stars; torches on the walls; a stone well with a windlass, rope and bucket; hay, barrels, crates.

| parameter | default | what |
| --- | --- | --- |
| all of `walled-market`'s wall parameters | | the gatehouse, curtain, crenels (stalls, flags and pennants off by default) |
| `xs`, `Hs` | 13.0, 8.0 | half width of the ward, side wall height |
| `keep` | [4.6, 22, 13, 19] | the keep's box x0, z0, x1 (to the curtain) and height |
| `torches` | 6 | `[{x, y, z}]`: the set paints the iron brackets; **the flames are FX fires the scene places there** (`scenes/h3-courtyard.js`) |
| `well`, `stars` | {x: -3.2, z: 15}, 1.0 | the well's place (null for none), star strength |

- **Holds up:** it reads at once as a castle ward at night: the moonlit arch with the portcullis, the gatehouse
  banners, the keep's lit windows, warm torch pools on cold stone (torchlight reaches every wall face through
  `fxLight`), the well. Same painted stone as the market, so the two places match.
- **Falls short:** the keep is a plain box (no buttresses, no roof line); the ground keeps the market's straw flecks,
  which read as embers at night; the crates are flat fronts; only one review round. The catalog shot has no
  torches (they come from the scene).

### Scene: `scenes/h3-courtyard.js`

4.5 s, two shots, one cut at 2.25 s: a hooded traveller crosses from the gate to the well while a guard in mail
(spear and shield) walks his round and points to the gate; a second guard waits by the keep door.

## Not built

- Melee close up (the library's melee and takedowns are below the bar; the charge stops short of contact).
- Horses, siege engines, arrows in flight.
- A dawn variant of the courtyard (only night), and a second review round on it.
