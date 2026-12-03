# EXPLAIN: the flat explainer module

A second look for the engine: flat diagrams that move, for teaching films (neuroscience first). Built in
`explain-lab` on 2026-11-25, 8:11-9:40 PM. The proof is `scenes/explain-neuro-intro.js`, "How a thought travels"
(silent; `clips/explain-neuro-intro.mp4`). Every label and claim is listed with its basis in `FACTS.md`.

## How it fits the engine

- **A scene opts in with `explain: true`.** `index.html` then builds an `EXPLAIN.Renderer` instead of `SE.Renderer`:
  it draws straight onto the page's view canvas through a **CPU-backed 2D context**
  (`getContext('2d', { willReadFrequently: true, alpha: false })`). No WebGL, no GPU canvases, no grading or bloom
  passes: the same frame number gives the same pixels whatever was drawn before (checked, see below). Every other
  scene runs exactly as before.
- **A scene** is `window.SCENE = { explain: true, fps, duration, draw(ctx, t, frame, R) }` (plus optional `init`,
  `cues()`, `beats`, `info()`). Everything is a pure function of `t`: no state kept between frames, seeded randomness
  only (`FLAT.rng`).
- **Load order** (`explain/_manifest.js`, one `<script>` line in `index.html`): `explain/flat.js` (kit),
  `explain/film.js` (renderer, timeline, cues), `explain/_films.js` (generated film data), the pieces in
  `explain/pieces/`. A new piece is one file plus one line in the manifest.
- **Film data:** the page runs from `file://`, where the browser can't read JSON. `scripts/explain_sync.py` copies
  every `explain/<film>/script.json` and `timing.json` into `explain/_films.js`; `scripts/render.py` runs it before
  every render (`explain_sync()`), so a new `timing.json` is used by the next render, and deleting it goes back to
  the default durations. `scripts/explain_film.py` (below) does the same.

## The timing contract

- `EXPLAIN.timeline(film, {rate: 2.4, gap: 0.4, tail: 1.2})` reads `EXPLAIN.data[film]`. With a `timing.json` that
  covers every sentence id, the spans are its `start`/`end`; without one (or if it misses an id), the defaults:
  words / 2.4 per second, 0.4 s between sentences. The film's length is the last end (or `total`) + `tail`.
- `TL.at(id, word, f)`: the time at fraction `f` through a **word** of a sentence (`'cortex#2'` = its 2nd
  "cortex"; or a word index). A word's place is character-weighted (letters + 1, +3 after a comma, +5 after a full
  stop), so a long word takes longer, like speech. `TL.start(id)`, `TL.end(id)`, `TL.frac(id, u)`,
  `TL.sentenceAt(t)`, `TL.source` ('timing.json' or 'default').
- **Every beat in the proof is a word** (`T.pfc = at('s03', 'prefrontal') - 0.1`, ...), so each label lands as its
  word is spoken, whatever the real narration's pace. Tested with a fake `timing.json` (see Results).
- `EXPLAIN.cues(TL)` makes a cue recorder: `cue(t, 'pulse' | 'whoosh' | 'click' | 'pop', 's05')`; the scene exposes
  `cues()`, and `python -I scripts/explain_film.py cues <scene> <film>` writes `explain/<film>/cues.json`
  (`[{"t", "kind", "sentence", "u"}]`, sorted). Re-run it after a new `timing.json`: the cues move with the words.
  Each cue also carries `u`, its place as a fraction of its sentence's span, so the sound lab can re-time a cue
  from any `timing.json` without the browser: `t = start + u * (end - start)` (beats are word fractions, so this is
  exact up to the small fixed offsets of a few beats).

## The kit: `explain/flat.js` (`window.FLAT`)

- **Palette `FLAT.C`** (6 colours + text): grounds `ink #070b24`, `navy #0d1336`, `indigo #18205c`, `dusk #2a3486`;
  structures `teal #2ba39c` (`tealLt`, `tealDk`), `blue #3f6fd2` (`blueLt`); signals `amber #ffb54a` (hot core
  `amberCore #fff1cf`); the one highlight `coral #ff6b57`; text `#eef3ff`, `textDim #b4c2f0`. Our own: no copy of
  any channel's palette or characters.
- **Maths:** `clamp, lerp, seg(t, a, b)` (0..1 between two times), `mod, smooth`, `ease.out / outQuint / inOut / in /
  back(p, s)` (ease-out with overshoot), `stagger(p, i, n, spread)`, `env(t, a, b, rin, rout)` (in/out envelope),
  `bump(t, c, w)`, `breathe(t, period, amp)`, `rng(seed)` (mulberry32).
- **Colour:** `rgba(hex, a)`, `mix(h1, h2, t, a)`, `mixHex(h1, h2, t)`.
- **Paths:** `spline(ctx, pts, closed)` (Catmull-Rom through points), `sample(pts, closed, k)` (the same spline as
  points), `poly(pts)` (arc-length table), `at(P, u)` (point + tangent at a fraction), `sub(P, u0, u1)` (a
  piece of a path, for drawing on), `line, map(pts, V), pt(p, V), rrect, capsule`.
- **Glow and light (energy only):** `glow(ctx, x, y, r, colour, a)` (radial, added light), `glowStroke(ctx, pts,
  colour, w, a)` (a glowing line: wide faint passes under a hot core), `spark(ctx, P, u, tail, colour, w, a)` (a
  travelling signal with a fading tail), `ring(ctx, x, y, r0, r1, p, colour)` (a pulse ring).
- **Grounds:** `ground(ctx, W, H, t, {top, bottom, lx, ly, pool, motes: {n, seed, dx, dy}})` (navy gradient, light
  pool, drifting motes: no frame is dead), `motes(...)`, `vignette(ctx, W, H, a)`.
- **Text:** `font(px, weight)` (Bahnschrift, Segoe UI fallback: local fonts only), `text(...)`, `label(ctx, s, x, y,
  p, o)` (builds on: rises and fades in with a slight overshoot, soft shadow), **`callout(ctx, {x, y, lx, ly, side,
  text, sub, p, subP, out, color, size (42), subSize (36), t})`**: a dot on the exact part (pops in, its ring
  breathes), a leader line that draws itself to an underline, the label and an optional second line (`subP` lets
  the second line land on a later word). `chip(ctx, s, x, y, p, {out, color, size})`: a rounded caption chip that
  pops in. `arrow(ctx, pts, p, {color, width, dash, head})`: a curved arrow drawing on. `count(value, p)`: a
  counting number with separators.
- **Views:** a piece draws in its own units through a view `V = {ox, oy, s}` (screen = o + unit * s), so line widths
  are chosen in px. `view(cx, cy, s)`: the point (cx, cy) at the screen centre. `zoomView(A, B, p)`: a zoom whose
  scale moves geometrically while B's centre glides to the screen centre (reads as flying straight in).
  `panView(A, B, p)`.

## The pieces (`explain/pieces/`, each registers `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`)

### `brain.js`: a brain from the side, in a head (front to the left)
- `EXPLAIN.brain.drawHead(ctx, V, {t, alpha, eyeGlow, foreheadGlow})`: the head silhouette, the eye (globe, iris,
  optic nerve).
- `EXPLAIN.brain.draw(ctx, V, o)`: the four lobes (each its own colour; they tile exactly: each is a region clipped
  to the outline), 17 grooves with lit edges, the central sulcus and lateral fissure deeper, the cerebellum with folia,
  the brainstem and spinal cord. Options: `pop: {frontal|parietal|temporal|occipital: 0..1}` (a lobe swells and
  brightens), `light: {pfc, ofc, occipital}` (a region lights up, grooves still showing), `xray` (0..1, the surface
  turns see-through), `deep: {hippocampus, amygdala}` (each glows; the amygdala pulses alarm rings), `visual`
  (signals from the eye along the visual pathway to the occipital pole; `visualAlpha` fades it), `sparks` (tiny
  signals inside), `stem: false`.
- `EXPLAIN.brain.anchor(name, V)`: `pfc, ofc, occipital, hippocampus, amygdala, eye, forehead, frontal, parietal,
  temporal, cortex`. Also `inside(x, y)` (point in the outline), the geometry arrays.
- Units: frontal pole x = 0 to occipital pole x = 1, y down. Positions from MNI atlas coordinates (FACTS.md).

### `neuron.js`: one neuron, left to right
- `EXPLAIN.neuron.draw(ctx, V, {t, alpha, grow, inputs: [{leaf, t0, dur}], fire, dt, next})`: dendrites (8 primary,
  forking 3 times, spines), the cell body and nucleus, the hillock, the axon (a gentle wave) with 10 myelin segments
  and 9 nodes, 4 terminal branches with boutons on the next (blue) neuron's dendrite. `grow` builds the dendrites
  from the soma out; `inputs` run signals from tips to the soma; at `fire` the soma flashes and the impulse starts:
  site j (initial segment, then each node, then the end) fires at `fire + j*dt` (flash, sodium ions in, a ring), with
  a faint fast run under each segment and a coral afterglow; then the terminals and boutons light.
- `level(o, t)` -> `{v, theta, fired}` (summed, leaking inputs; `theta` is set so the last input crosses it),
  `lead(o, t)` (the impulse's leading x), `anchor(name, V, k)` (`soma, dendrite, axon k, myelin k, node k,
  bouton k, site k`), `pickLeaves(n)`, `siteT(o, j)`, `termT(o)`, `N` (geometry).

### `synapse.js`: a chemical synapse, side-on
- `EXPLAIN.synapse.draw(ctx, V, {t, arrive, speed})`: the terminal with 16 vesicles of amber molecules and an active
  zone, the cleft, the next neuron with a postsynaptic density and 6 two-part receptors. After `arrive`, 4 docked
  vesicles fuse in turn and release; molecules drift across and bind (the rest wander); bound receptors open and let
  ions in; the next neuron glows and sends sparks away. `speed` slows or speeds the whole release.
- `firstBind(o)`, `fuseT(o, i)`, `anchor(name, V)`: `terminal, vesicle, transmitter, cleft, receptor, next, dock`.

### `network.js`: many neurons and firing cascades
- `EXPLAIN.network.make({seed, n, box, inside, k})`: cells placed with a minimum spacing (inside a shape when
  `inside` is given), each wired to its k nearest by a curved fibre.
- `EXPLAIN.network.draw(ctx, V, net, {t, alpha, build, cascades: [{at, t0, speed, depth, p, seed, color}]})`: `build`
  grows cells and fibres in from the left; a cascade spreads breadth-first from the cell nearest `at` through about
  80% of the fibres, a spark per fibre, cells flashing on arrival. `startPoint(net, c, V)` for a chip.

### `zoom.js`: a seamless zoom from one level to the next
- `EXPLAIN.zoom.portal(ctx, W, H, p, {V0, V1, outer(ctx, V), U0, U1, inner(ctx, V), focusWorld | focus, ring})`: the
  outer level flies in toward its focus while a lens opens from that point on the inner level, itself zooming from
  small to its resting size. Used twice in the proof (cortex to one neuron; bouton to synapse).

### `narrator.js`: an original flat guide
- `EXPLAIN.narrator.draw(ctx, x, y, size, {t, mouth, pose, from, p, target, look, alpha, skin, hair, jacket})`: a
  rounded person from the hip up (teal jacket, coral scarf, auburn hair; our own design, no channel's characters or
  birds). `mouth` 0..1 opens the mouth (a smile when closed, a tongue when wide); `pose` `'idle' | 'point' |
  'present'`, blended from `from` by `p`; `point` aims the right arm and index finger at `target` (a screen point);
  `present` opens both arms, hands out at elbow height; the eyes follow `look`. Built-in secondary motion: breathing,
  a blink every 3.7 s, a head bob with the voice, a slight sway; the brows lift when talking or presenting.
- `mouthAt(env, fps, t)`: the mouth from an envelope (an array of per-frame openness values, interpolated).
  `envelopeFor(text, t0, t1, fps, total)`: a stand-in envelope (one open-close per vowel group, seeded) until the
  audio lab gives real envelopes.
- Review scene: `scenes/_explain-narrator.js` (talks, points at the prefrontal cortex, presents; 6 s). Stills:
  `review/explain/narrator/` (round 1) and `review/explain/narrator2/` (round 2: hair that reads on navy, an open
  presenting pose). Not used in the proof.

## Tools

- `python -I scripts/explain_sync.py`: film data into `explain/_films.js` (render.py does it on every render).
- `python -I scripts/explain_film.py info <scene>`: timeline source, spans, every beat in seconds and frames.
- `python -I scripts/explain_film.py cues <scene> <film>`: writes `explain/<film>/cues.json`.
- `python -I scripts/explain_film.py beats <scene> <outdir> pfc+0.8 gap+1 ...`: stills at named beats (+/- s).
- `python -I scripts/explain_sheet.py`: `catalog/explain-sheet.png` (key frames, labelled).
- The engine's own `render.py stills|strip|all`, `make_clip.py` and `check_determinism.py` work on explain scenes
  unchanged.
- `scenes/_explain-pieces.js`: one piece per frame (0-5), for reviewing pieces alone.

## Results (what holds up and what doesn't)

Proof: `clips/explain-neuro-intro.mp4` (1280x720, 24 fps, 1436 frames, 59.8 s with default timing, silent; render
175 s, frame-difference spikes only on camera moves and the two lenses; log `review/explain/clip4-log.txt`). Best
stills (full size and 475 px): `review/explain/final-stills/`. Key frames:
`catalog/explain-sheet.png` (12, labelled) and `catalog/explain-sheet-475.png` (four at phone width). Review rounds:
`review/explain/r1` (pieces alone), `r2` (the proof, 20 stills, full and 475 px), `r3` (after fixes), strips across
the level changes (`strip-dive.png`, `strip-s02s03.png`, `strip-dive2.png`).

- **The kit (`flat.js`): holds up.** Callouts (dot, self-drawing leader, underline, label, second line on its own
  word), chips, glows, sparks, rings, the ground with motes, the zoom views. Labels are 42 px (second lines 36 px):
  about 15.6 px and 13.4 px at 475 px wide, readable on a phone. Bahnschrift renders (local font).
- **Brain: holds up.** Four lobes that tile exactly, the main fissures and 17 named grooves, cerebellum, brainstem,
  the head with the eye in its socket; regions that light (PFC amber, OFC coral, occipital amber); the eye-to-
  occipital pathway with a train of signals; the x-ray with the hippocampus and amygdala in their projected places.
  Weak spots: the hippocampus is a simple curved tube (no fimbria, no fornix); the OFC can only be shown as the
  frontal lobe's lower band in a pure side view (FACTS.md says so); the head is a plain silhouette.
- **Neuron: holds up.** Dendrites that build on with spines, graded inputs into a leaking gauge with a threshold
  line, the firing flash, saltatory conduction (node flashes with sodium ions, fast faint runs under the myelin, a
  coral refractory afterglow), terminals onto a second neuron. It is a generic multipolar neuron, not a pyramidal cell.
- **Synapse: holds up.** Vesicles docked at an active zone fuse in turn, molecules cross and bind two-part receptors
  that open and let ions in, the next neuron lights and carries the signal on. Calcium entry and transmitter
  clearance are not drawn (FACTS.md). Molecules, vesicles and receptors are hugely enlarged.
- **Network: holds up** as a "brain made of connections" view with cascades; the dots are symbolic (each stands for
  many neurons).
- **Scale zoom: holds up** (lens portal; cortex to neuron, bouton to synapse). Diving at the cortex, the surface
  resolves into a round patch of tissue (the network piece, small cells) before the lens opens on one neuron. Around
  that patch the brain surface is still a flat close-up (no finer texture), and the bouton dive has no in-between
  level (the synapse opens straight from the bouton).
- **Narrator: works, plain.** Talks from an envelope, points, presents, blinks and breathes. It is simple (mitten
  hands, no legs, one view, no walk); fine as a corner guide, not yet a star. Two review rounds.
- **Shared files:** after the two changes (index.html, render.py), `lab_stills_check.py --preset all`: 42 of 43
  bit-identical, the 43rd the known `casino-night-f0030` (1 pixel, 1 level); the 17 beach reference frames
  bit-identical to `review/beach-port/before` (`review/explain/shared-checks.txt`, 20:43-20:48).
- **Timing:** re-times from `timing.json` (fake-timing test: `review/explain/retime/retime-compare.png`, the same
  beat shows the same moment under both timings, at different frames; `fake-info.txt`, `cues-fake.json`).
- **Time (by the clock):** brief read 20:11; kit, renderer, timeline 20:13-20:22; pieces 20:22-20:30 (first stills
  20:30); proof scene 20:30-20:35; review rounds and fixes 20:35-20:42 (first mp4 20:40); determinism and the
  re-timing test 20:42; shared checks 20:43-20:48; narrator 20:44-20:49; s07 label timing and the cortex tissue
  layer 20:53-20:58; final mp4, sheet, best stills and the last determinism check 20:58-21:02; notes to 21:05.
- **Determinism:** `check_determinism.py explain-neuro-intro` (frame N in a fresh browser, after N+40 and 3, after
  N-1): 0 pixels, max 0, in both orders for every check: 9 frames at 20:42 (70, 272, 520, 790, 868, 1000, 1100,
  1240, 1385; `review/explain/determinism.txt`), 3 after the next fixes (300, 860, 1236;
  `determinism-final.txt`), 2 after the s07 label change (1200, 1222; `clip3-log.txt`) and 1 after the tissue layer
  (866; `clip4-log.txt`).
