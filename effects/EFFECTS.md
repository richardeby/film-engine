# Effects library (effects-lab)

Painterly action and weather effects for the coded-film engine. This folder is a copy of engine-v2
(the code only: `engine/`, `scene/`, `scenes/t1..t5`, `scripts/`, `index.html`, and the notes as
`engine-v2-notes.md`) with an effects runtime added. engine-v2 itself was not touched.

- `catalog/effects-sheet.png`: every effect as a labelled filmstrip (`effects-sheet-half.png` is the
  same at half size). `catalog/stills/`: one full-size key frame per row, plus a 475 px copy.
- `review/fx1..fx6/r*`: the review stills and crops from each round.
- `scenes/fx1-gunfire.js` ... `fx6-small-life.js`: the six staging scenes (4.75 to 9 s each, one to
  four shots). Open any of them with `index.html?scene=<name>` (`&play` plays it in a browser).
- Review: `python -I scripts/render.py review <scene> <outdir> '{"stills":[...],"strips":[[start,count,step,[crop]]]}'`.
  Sheet: `python -I scripts/catalog.py`.

## How it fits the engine

Every effect is a module in `effects/<name>.js` that calls `FX.define(kind, factory)`. A scene lists
instances in its film spec: `effects: [FX.make('fire', {...}), ...FX.burst({...})]`.

Common parameters:

| param | meaning |
| --- | --- |
| `at` | world position in metres `[x, y, z]`, or `(t, W) => [x, y, z]` to follow an actor or a prop |
| `start`, `dur` | scene time (s); everything is a pure function of scene time, so frame N is always the same |
| `intensity` | 0..1 for most; size or strength above 1 where noted |
| `light` | `{ color, k, r }`: the light it gives off (k strength, r radius in m); `false` for none |
| `seed` | variation |
| `layer` | `'near'` (default, on the sand, depth-sorted with figures) or `'mid'` (over the water: sorted with the houses and reflected in the water) |

What the runtime (`engine/fx.js`) does each frame:

1. **Grade** (`gradePal`, `grade`): night, overcast, snow or dust re-tint the palette before anything
   is lit, so sky, water, sand, houses and figures change together. Weather also sets shader
   uniforms: rain wetness, snow cover, depth fog, sky flash.
2. **Lights**: effects push point lights. The 8 strongest go to the ground and water shader (a pool
   of light on the sand, glints on wet sand and water). The falloff is squared, so a light makes a
   pool rather than lighting the whole beach.
3. **Figures and props lit by effects** (`FX.litDraw`): a figure near a light is drawn into a scratch
   canvas, then gets a colour-dodge wash, brightest on the side toward the light, and a rim on the
   silhouette edge toward the light. Front light washes more and back light rims more. Props get
   the same treatment if they have `box(cam)`.
   - Each figure also casts a shadow on the sand away from the strongest effect light on it, as
     long radial shadows round a campfire, or a one-frame shadow from a flash or a flare.
   - That shadow uses the engine's own limb-by-limb shadow projector, and its strength follows
     the light, so it flickers with the fire.
4. **Drawables** (`items`): each effect pushes drawables with a world anchor, depth-sorted with the
   figures, props and set dressing. Each has `draw()` (the gouache paint) and an optional `emit()`
   (additive light into a new HDR `emit` layer, so flash cores and fire bloom).
5. **Emit occlusion**: anything painted in front of an emissive effect also erases the emit layer
   under it, so glows sit at the right depth. The bloom still wraps a little round silhouettes,
   which suits the backlit look.

The painter's kit (`FX.P`) is used by every module:

- `blob`, `mass`, `puff`: lumpy flat masses with a lit crescent toward the light. The two-tone
  gouache of the figures, applied to smoke, dust and fire. `soft` gives a slight dry-brush blur.
- `tongue`: flame tongues.
- `glow`, `glowE`: additive glows.
- `streak`: tapered strokes for tracers, sparks and clods.
- `bolt`: jagged branching lines.
- `groundEllipse`: discs on the ground.

Motion is closed-form (`FX.ball` is drag plus gravity), so any frame can be drawn on its own.
Falling weather uses `FX.slabs`: camera-relative depth slabs, so figures stand inside the rain
instead of behind a screen overlay.

## The modules

### Group 1: gunfire. Scene `fx1-gunfire`.

**`muzzleFlash`** (`effects/muzzle-flash.js`)

```js
FX.make('muzzleFlash', { at, dir, start, dur, rate: 10, intensity: 1, smoke: true, casings: true, light: { color: '#ffb35a', k: 3.4, r: 2.4 } })
```

- Each round is a one-frame painted star (forward prong, side petals, a white core) plus a one-frame
  remnant puff.
- Gun smoke builds up over a burst and drifts away; brass casings arc out to the right.
- The flash lights the shooter (wash and rim) and the sand.

**`tracer`** (`effects/tracer.js`)

```js
FX.make('tracer', { from, to, start, speed: 170, len: 3.5, color: '#ff8a4a', width: 0.035 })
```

A glowing streak with a hot core, plus a small moving light.

**`FX.burst`**

```js
FX.burst({ gun, aim, start, dur, rate, spread, tracerEvery, material, normal, hitY, speed, impactI })
```

Returns an array of effects: a muzzle flash, tracers, and impacts timed to the flight time.
`material` can be a function of the round.

**`impact`** (`effects/impact.js`)

```js
FX.make('impact', { at, normal, material: 'dust' | 'metal' | 'wood', start, intensity, color })
```

- **dust**: sand fingers that spurt and break into clumps, clods, and a low soft cloud and ring.
- **metal**: a white spark star, sparks with gravity, and a grey wisp.
- **wood**: splinters that spin and fall, chips, and pale wood dust.

### Group 2: explosions. Scene `fx2-explosions`.

**`explosion`** (`effects/explosion.js`)

```js
FX.make('explosion', { at: [x, 0, z], start, intensity: 1 (~4 m fireball) .. 4.5, smokeDur: 6, layer: 'near' | 'mid', light: { k: 9, r } })
```

- Frame 0 is a white-hot ball and a full-frame flash (an anime impact frame), with a sky flash.
- Then nine cel-painted billows go white, yellow, orange, red and soot.
- Then debris (some trailing smoke), a shock ring of dust along the ground, a scorch mark, embers,
  and a smoke column fed from the ground that leans downwind.
- Far versions sit in `mid`: hazed, reflected in the water, with a wide light radius.

### Group 3: fire and smoke. Scene `fx3-fire-smoke`, at night.

**`fire`** (`effects/fire.js`)

```js
FX.make('fire', { at, size: 0.6, w, d, logs: true, layer, light: { k, r }, wind: 0.25 })
```

- Flame tongues in three flat layers, each with its own grow, lick and tear-off cycle; the torn
  tips rise and shrink.
- An ember bed and logs (for a campfire), and sparks.
- The same module makes a campfire (`size 0.6, logs`), a burning oil drum (`size 0.42`, at the drum
  top) and a burning roof (`size 2, w 3.6, d 3, layer 'mid'`).

**`smoke`** (`effects/smoke.js`)

```js
FX.make('smoke', { kind: 'column' | 'plume' | 'haze', at | area, rate, rise, size, grow, life, spread, wind: [wx, wz], warm: 0..1, layer, body })
```

- `column`: thin pale smoke.
- `plume`: thick black smoke; `warm` lights its underside orange from a fire.
- `haze`: low banks at several depths that drift.

**`grade`** (`effects/grade.js`)

```js
FX.make('grade', { night: 0..1, overcast: 0..1, dark, tint, start, dur, fade })
```

Night and overcast for the whole frame.

### Group 4: weather. Scenes `fx4-rain-storm` and `fx5-snow-fog-dust`.

**`rain`** (`effects/rain.js`)

```js
FX.make('rain', { intensity: 0.3 .. 1, wind: 1.5, start, dur, ramp, splashes: true, wet: true, grade: true })
```

- Streaks in 8 depth slabs, and splashes (crowns and rings) in 4 depth bands.
- The whole beach turns glossy and mirrors the sky, the houses' lit windows and effect lights.
- Overcast grade, rougher water, light fog.

**`snow`** (`effects/snow.js`)

```js
FX.make('snow', { intensity, blizzard: 0..1, wind, cover: 0.8, start, dur, ramp })
```

- Flakes in depth slabs, drifting; the nearest slabs are blurred.
- Snow cover on the sand, in drifts, and a cold grade.
- `blizzard`: wind-driven streaks, white-out veils, and the far set fogged out.

**`lightning`** (`effects/lightning.js`)

```js
FX.make('lightning', { at: [x, 0, z far], strikes: [t...], height: 300, intensity, color })
```

- A branching bolt with a re-strike flicker over 6 frames.
- A sky flash on the whole sky, plus a fraction on the ground.
- A cold far light that rims every figure.

**`fog`** (`effects/fog.js`)

```js
FX.make('fog', { density: 0.03, color, banks: 8, area, drift, height })
```

Drifting banks at depth, depth fog in the shader, and the houses and reeds fading into it.

**`duststorm`** (in `effects/fog.js`)

```js
FX.make('duststorm', { intensity, wind: 9, wall: { z0: 95, v: 19, x0, x1 } })
```

- Warm fog, fast veils, grit streaks in slabs, and a pale sun disc.
- With `wall`, a rolling wall of churning billows advances across the bay toward the camera. The
  storm thickens as it comes.

### Group 5: small life. Scene `fx6-small-life`, at night.

**`beam`** (`effects/beam.js`)

```js
FX.make('beam', { at, dir (array or (t, W) => ...), len, spread, haze, color, light })
```

- A flashlight, or a searchlight with a `dir` that changes over time.
- A soft cone sampled along its length (so perspective holds), with motes in it.
- A pool of light where it meets the ground, and glare at the lamp when it faces the camera.

**`sparks`** (`effects/sparks.js`)

```js
FX.make('sparks', { at, cable: [x,y,z], rate: 2.5, count: 10, color })
```

A cut cable: irregular bursts, an arc flash, sparks that bounce once, and a flickering blue light.

**`steam`** (in `effects/sparks.js`)

```js
FX.make('steam', { at, ... })
```

A white, fast, short-lived variant of the `smoke` column.

**`flare`** (`effects/flare.js`)

```js
FX.make('flare', { kind: 'para' | 'hand', at, start, dur, fall, drift, color, light })
```

- `para`: a parachute flare that drifts down with a canopy and a smoke trail, and lights everything
  under it.
- `hand`: a red hand flare on the sand, with red smoke and red light.

### Staging props (not effects)

`engine/fx-props.js` has `FXP.drum`, `FXP.crate` and `FXP.rifle`. These are an oil drum (a metal
target), a crate (a wood target) and a rifle carried by an actor, which draws from the butt to the
muzzle.

## What holds up and what doesn't

All of these were judged at the phone width (475 px) and full size, in the staging framings
(medium-wide to wide), against the engine-v2 bar of a polished indie 2D cutscene.

**Holds up**
- **Heavy rain.** The streak slabs, splashes and glossy beach, with the lit windows smeared in the
  wet sand. This is the strongest weather.
- **Fog bank.** Lilac fog, the houses fading into it, figures crisp in front, banks drifting.
- **Fire at night.**
  - A campfire that warms the figure facing it, rims the one with his back to us, and throws long
    flickering radial shadows on the sand.
  - A burning stilt house with a thick black plume lit orange from below and glints in the water.
  - A burning oil drum.
  - The flames read as hand-animated fire.
- **Near explosion.**
  - The white impact frame, then a cel-painted fireball (yellow, orange, red), debris trailing
    smoke, the dust shock ring, a scorch mark, and a column fed from the ground.
  - It lights and shadows the man in front of it.
- **Far explosion.** Over the bay: hazed, reflected, with a tall column sheared by the wind. It sells
  the scale in a wide shot.
- **Lightning with a sky flash.** It reads at once. The bolt is graphic rather than photographic,
  which suits the style. Every figure gets a cold rim.
- **Tracers.** Thin glowing streaks with a hot head. Best at distance (the incoming fire).
- **Muzzle flash at medium-wide.**
  - A one-frame bloom-star and a remnant, so the shooter strobes warm on each round.
  - Gun smoke builds up over the burst, and casings fly out.
- **Snow and blizzard.**
  - Snow: a cold, sky-lit white beach in drifts, with flakes in depth.
  - Blizzard: a white-out with streaking snow and sweeping veils.
- **Dust storm.**
  - A wall of churning dust billows rolls in across the bay, then grit and veils.
  - Graphic, but it reads at once.
- **Small life at night.**
  - The flashlight: a beam in haze, a pool on the sand, and a shadow.
  - The searchlight sweeping the beach from the stilt house.
  - The parachute flare lighting the whole beach and throwing shadows.
  - The steam vent, and the red hand flare with its smoke.

**Reads, but below the bar**
- **Dust impacts.**
  - They read as "rounds hitting sand" at medium-wide.
  - The sand fingers are still a little stiff, and the clouds are uniform lumps.
  - Up close they would look procedural.
- **Metal impacts.**
  - The spark star and sparks read, and the drum lights up.
  - The star is a stock seven-ray shape and repeats from hit to hit.
- **Wood impacts.** The splinters are too small to read at this distance; you see a pale puff.
- **The near explosion's soot cap.**
  - From about 1.5 to 3 s the cooled billows are still a heavy dark mass.
  - They do break into wisps now, but more slowly than smoke would.
- **Light rain.** Correct, but faint at phone width. Rain only really reads at intensity 0.6 and up.
- **Battlefield haze.** Pale low banks: correct, but low impact.
- **Cable sparks.** Read only in closer shots; at wide they are a blue flicker.
- **Dust-storm wall up close.** The billows have a hard lit edge and read as a graphic shape, not
  soft dust, once they fill the frame.

**Doesn't hold up / limits**
- **Close shots of anything granular.** Dust, splinters and sparks are code-drawn shapes. In a close
  shot they look like what they are. The same ceiling as the figures' faces and hands.
- **A beam pointed at or near the camera.** The cone is drawn as a screen-space shape sampled along
  the beam. When the beam passes close to the camera it becomes a huge hard fan. Searchlights must
  be staged across the frame.
- **Fire close up.** The tongues are three flat colour layers. A close shot of a fire would need more
  shape variety, smoke inside the flames and heat distortion, which this engine does not have.
- **Light colours only the figures, props and the ground.** Houses, reeds and boats in the mid layer
  don't take effect light (only the sand and water under them do). An explosion next to the stilt
  houses doesn't light their walls.
- **Effect shadows fall only on the ground.** They don't fall on other figures or props, and only the
  strongest light casts one.

## Review rounds

- **fx1, r1:**
  - The muzzle flash lit the whole beach (the falloff was too long). Fixed with a squared falloff.
  - The figure was washed out by the flash. Fixed with a lower, capped wash.
  - The flash was a round blob. Fixed with a smaller glow and the star drawn into the emit layer.
  - The dust impacts were opaque "potatoes". They became sand fingers plus soft clouds.
  - Splinters were too big.
- **fx1, r2:** The sand fingers read as sticks. They now break into clumps along the arc, in a darker
  sand colour.
- **fx1, r3:** Checked the flash strobe and the new flash shadows on the shooter. No change.
- **fx2, r1:**
  - The far explosion was hidden behind the sun's glow. Moved.
  - The smoke column had no stem. It is now fed from the ground, narrow low and wide high, leaning
    downwind.
  - The soot billows were navy-blue balloons with white stripes. They are now warm dark grey with a
    subtler lit edge, and buoyant.
- **fx2, r2:** The far explosion was hidden behind the stilt houses. Moved again. Soot alpha lowered.
- **fx2, r3:**
  - The far blast was too small to sell the scale; intensity raised to 7, with a tall column.
  - Cooled billows now split into three wisps that drift apart, thin and lighten.
- **fx3, r1:**
  - The fire-lit figure looked ghostly; the screen blend lifted the darks. The wash now uses
    colour-dodge, which adds light in proportion to the paint.
  - The roof flames were too regular. Their heights now vary, with a few tall licks.
- **fx3, r2:**
  - Added figure shadows cast away from effect lights.
  - The night grade left a pale sun disc that read as a moon behind a head. The disc now fades
    faster than the light.
- **fx4 / fx5, r1:**
  - Fog banks close to the camera made a giant white curve on the sand. Banks now start at 9 m.
  - Snow cover was too dark.
- **fx4 / fx5, r2:**
  - Snow now takes sky light, so the beach reads as snow at dusk.
  - The dust storm was a flat orange fog. It now has a wall of dust rolling in across the bay.
  - Light rain was made a little denser and brighter.
- **fx6, r1:**
  - The searchlight pointed at the camera and filled the sky with a hard white fan. It was re-aimed
    across the beach, with a softer, fainter cone.
  - The red hand flare's light flooded half the frame. Toned down.
- **fx6, r2:** The parachute flare's light radius was raised from 26 to 55 m, so it lights the
  beach.

Each group got two to three rounds of stills, crops and strips. All of them are in `review/`.

## Determinism and cost

- Effects use only scene time and seeded hashes, so no state carries from one frame to the next.
- `scripts/check_determinism.py` renders the same frame fresh, after other frames, and after the
  previous frame:
  - Rain frame 100: identical (0 pixels differ).
  - Explosion frame 90: one pixel differs by 1/255. That is GPU rounding in a canvas blur, not
    state.
- The hooks change nothing when no effects are used. engine-v2's T5 frame 60, rendered here, matches
  engine-v2's own still exactly (0 pixels differ; `scripts/compare_still.py`).
- Cost: 12 to 17 ms per frame for the JS draw plus the GL passes, in all six staging scenes. That
  is against 8 to 15 ms for engine-v2's tests.
- The canvas blurs (soft masses, fog banks, beam cones) are the expensive part; the figure lighting
  costs a few scratch-canvas copies per lit figure.
- Raw frames were never written to disk. Stills, crops and sheets come straight from the canvas.

## Porting into engine-v3

The effects are self-contained. The engine needs five small hooks, all marked `effects-lab` in the
code:

1. **`style-engine.js`**: three more 2D layers (`emit`, `fxA`, `fxB`). Upload `emit` each frame and
   bind it as `uEmit` in the scene pass.
2. **`shaders.js`** (scene pass):
   - Uniforms: `uEmit`, `uEmitK`, `uFxL[8]`, `uFxC[8]`, `uWx` (wet, snow, fog, sky flash),
     `uFogCol`, `uFlashCol`.
   - Functions `fxLight` and `fxGlint`.
   - `groundCol`: snow albedo, rain wetness, the light pool, wet glints.
   - `waterCol`: the light and its glints.
   - `main`: sky flash and depth fog after the hills; the emit layer added last (HDR, so it blooms).
3. **`film.js`** `FILM.make`:
   - Read `spec.effects`.
   - Run `FX.gradePal` on the palette before anything uses it.
   - Default the new uniforms, then call `FX.frame` after the uniforms are built.
   - In `draw`, merge `FX.items` into the mid list (reflected) and the near list (depth-sorted).
   - Draw each emitter's `emit()` into the emit layer, and erase it under anything drawn in front.
   - Wrap figure and prop draws in `FX.litDraw` when effect light reaches them (props need
     `box(cam)`).
   - After the sun and contact shadows, draw each figure's shadow away from its strongest effect
     light, using `FIG.drawShadow` with that light's direction and elevation.
   - `FX.dimSun` (night and weather grades) needs the uniform names `uSunVis`, `uSunCol`, `uFlare`,
     `uRayCol` and `uGlow`, and the light-bundle fields `rimA`, `sunVis` and `sunK`. Rename these
     if v3 renamed any of them.
4. **`index.html`**: load `engine/fx.js` after `film.js`, then the `effects/*.js` modules (and
   `engine/fx-props.js` if the staging props are wanted).
5. **Engine-v3 drawables** (vehicles from vehicles-lab, new figure moves): these can be lit by
   effects the same way. Give `FX.litDraw` their draw function, a screen box and a world centre. An
   effect can follow any of them with `at: (t, W) => ...`, for example a muzzle at a vehicle's gun
   or a fire on a wreck.

Things to decide when porting:

- Engine-v3 may already have changed the palette or the layer list. The grade functions only touch
  palette keys by name, and unknown keys are graded generically.
- `uEmitK` (2.6) sets how hot the emit layer is against the bloom threshold (1.1). Retune it if v3
  changes the tone map.
- Weather and the depth fog are written for this shore set (the sand albedo hook, the shoreline
  `set.z0` that keeps rain splashes off the water). A different set needs its ground hook to keep
  calling the same `groundCol` path.
- Rain, snow and grit live in camera-relative slabs, so they hold up under cuts.
  - Pans and sideways moves shift the drops with the right parallax.
  - A dolly forward does not travel through the drops, because the slabs move with the camera.
    This is fine for the slow moves the engine uses.
- The search for the 8 strongest lights is per frame, so a scene with many lights (a burning
  village) will drop the weakest ones from the ground pass. Figures still take all of them.
