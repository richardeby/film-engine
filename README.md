# The film engine

An engine I built with AI to make explainer films. I give it a question and approve the script. It voices the narration and builds every scene from a library of 64 topic packs.

This repo is the engine: the renderer, the scene library, the explainer library, the Look B kit and the scripts that turn a scene into frames and clips. Every frame is drawn on a browser canvas and saved by headless Chromium, and the same frame number always renders the same picture.

I built it because I learn visually.

## What's in it

Two looks share one page, `index.html`.

- **The painted look** is a multiplane gouache engine on Canvas 2D and WebGL2: a camera, keyframed light, a world shader for the sky, water and ground, 2D paint layers, and a post chain for bloom, grading and paper grain. People act in it through a library of sets, costumes, props, animals, moves, vehicles and effects.
- **The flat explainer look** draws diagrams that move, for teaching films: 998 pieces, 992 of them in 69 packs, from neurons and black holes to markets and code, plus the people, objects and places to put in them.
- **The Look B kit** ("Blueprint to color") redraws those pieces as line art that draws itself in ink, then floods with flat color, on tinted drafting paper. It also makes full-bleed title cards in poster type.
- **The engine film** is a film about this engine, made with it: about two minutes, drawn in the Look B kit. Its scene is `scenes/enginefilm.js`, with its plan and its beats in `scenes/enginefilm/`, and `FILM-RECIPE.md` is the recipe it was built from.
- **Music videos:** a skeleton that times a video to a song, and one complete video. See "Music videos" below.

Where things live:

- `index.html`: the page every scene runs in.
- `engine/`: the painted renderer, with its shaders, figures, faces, hands, crowds and film timeline.
- `sets/`, `costumes/`, `props/`, `animals/`, `moves/`, `vehicles/`, `effects/`: the scene library.
- `explain/`: the explainer kit, its pieces, the Look B kit and the narration data.
- `scenes/`: every scene, from the proofs to each pack's showcase and the engine film.
- `scenes/musicvideo/`: the flat look's people (the figure, its moves and pairs) and the music-video kit.
- `scripts/`: rendering, clips, checks and contact sheets.
- `tools/`: the figure's checkers, run with Node.
- `examples/`: a complete music video, "Action Potential".
- `assets/`, `docs/`: the showcase frame lists, the pack guides and their fact ledgers.

## How scenes work

A scene is one file, `scenes/<name>.js`, that sets `window.SCENE`. `index.html?scene=<name>` loads it, loads what it names, and draws any frame on request; add `&play` to watch it loop in the browser.

A painted scene is built with `FILM.make` and names its set, its cast with what they wear and hold, its props and its shots. The loader fetches each set, costume, prop and animal by name. This is the shape, and `scenes/moon-walk.js` is a complete one:

```js
window.SCENE = FILM.make({
  set: { name: 'moon-surface' },
  cast: [{ costume: 'space-suit', items: [FILM.hold('sample-case', { hand: 1 })], perf: [/* moves */] }],
  props: [{ prop: 'flag', x: 1.6, z: 15.5 }],
  shots: [/* cameras over time */],
});
```

An explainer scene sets `explain: true` and draws each frame as a pure function of time:

```js
(function () {
  const V = { ox: 0, oy: 0, s: 1 };   // the 1280x720 design space
  window.SCENE = {
    explain: true, fps: 24, duration: 4,
    draw(ctx, t) {
      FLAT.ground(ctx, 1280, 720, t);
      EXPLAIN.aiNetwork.draw(ctx, V, { p: FLAT.seg(t, 0, 1.5), t, signal: FLAT.seg(t, 1.5, 3.5) });
    },
  };
})();
```

A narrated film keeps its script in `explain/<film>/script.json`. The voice tool writes `explain/<film>/timing.json` with each sentence's start and end, and until that file exists, the engine estimates the timing from the words. Beats are tied to words, so the pictures re-time themselves when the real narration arrives. `scripts/explain_sync.py` bundles both files into `explain/_films.js`, because a page opened from `file://` can't read JSON, and `scripts/render.py` runs it before every render. `scenes/explain-neuro-intro.js` is a complete example.

## The library

Early in the design, I realized the first packs were being built as separate sets. So I redirected the design to one library, built so every component is interchangeable: every piece breaks into parts that move, swap and make transitions possible.

- **Sets, costumes, props and animals** register themselves and load by name, so adding one means adding one file. **Moves, vehicles and effects** are code libraries that load up front through their `_manifest.js` files. Today that's 22 places, 15 costumes, 12 props, a dog and a horse, 8 vehicles and 14 effect modules. `SETS.md` is the builder's guide, with working examples.
- **Explainer pieces** live in `explain/pieces/<pack>/` and are all called the same way: `EXPLAIN.<name>.draw(ctx, V, options)`. `p` builds a piece on, `t` drives its motion, `labels: false` hides its titles and callouts, `highlight` picks out a part, and `parts`, `only` and `except` move, fade, scale, rotate or hide any part.
- **A camera for the flat look:** wide shots, push-ins that land on a narration word, following someone as they walk, cuts on the beat, and shake, with the front layer sliding for depth. It's a library pack (`EXPLAIN.camera`), and the guide is `docs/camera/ASSETS-CAMERA.md`.
- **Reactions for the flat look:** twelve effects, from a pop of surprise to sweat, dust, speed lines and a cloud of gloom, fired by the moves themselves when someone lands, flinches or high-fives. It's a library pack (`EXPLAIN.reactions`), and the guide is `docs/reactions/ASSETS-REACTIONS.md`.
- **The guides:** `LIBRARY.md` lists every piece with its calls and parts, `PARTS.md` covers movable parts, `MOTION.md` covers shot transitions, morphs, unfolds and pull-outs, `FIGURE.md` covers the people and their moves, and `EXPLAIN.md` covers the explainer module and its timing.
- **The packs' own notes** are in `docs/<pack>/`: a guide to the pack's pieces and a fact ledger of the claims they draw, each with its basis and its simplifications. They are the build labs' records, kept as written, so they mention briefs, review files and check scripts that aren't in this repo.

Each pack has a showcase scene, `scenes/_assets-<pack>.js`, with one still per frame.

## People

The flat look has people now: one flat, faceless figure with 349 moves, from dance, gestures and gym work to sports, jobs, everyday life and teaching. Moves chain on the beat, pair up and fill crowds.

People follow the same rule as the rest of the library. A mover is a piece like any other, called the same way: `EXPLAIN.mover.draw(ctx, V, options)`. It holds any of 265 shared objects, stands in any of 38 flat places, walks between a place's marks, and can point at or touch a named part of any diagram on the narration's word.

`scenes/_mover-proof.js` is the proof: a teacher walks into a classroom and touches a cell's nucleus with a pointer as the narration says "nucleus." `FIGURE.md` is the guide, and the `musicvideo-*` scenes show the moves on a song's beat.

## Run it and render

You need:

- Python 3 with Playwright and its Chromium, Pillow and NumPy, installed for your user: `pip install --user playwright pillow numpy`, then `python -m playwright install chromium`.
- ffmpeg on your `PATH`, for clips.

Run each script with `python -I`. Isolated mode leaves your user site-packages off the path, so each script adds that one folder back on purpose to find Playwright and Pillow.

```bash
python -I scripts/check_chromium.py                         # does headless Chromium start?
python -I scripts/render.py stills moon-walk out 20 160     # frames 20 and 160, full size plus a 475 px copy
python -I scripts/render.py all moon-walk out/moon-walk     # every frame as a PNG
python -I scripts/make_clip.py moon-walk                    # clips/moon-walk.mp4: 1280x720, 24 fps, H.264
python -I scripts/check_determinism.py moon-walk 130        # frame 130 must come out the same in any order
python -I scripts/catalog.py                                # contact sheets of the whole library, in catalog/
python -I scripts/explain_film.py info explain-neuro-intro  # an explainer's timeline: sentences, beats, frames
python -I scripts/render.py stills enginefilm out 510 1236  # two stills of the engine film
```

A few things to know:

- I've only run it on Windows. The render scripts start Chromium with `--use-angle=d3d11`, its Direct3D backend.
- The painted sets and the explainer pieces draw text in system fonts (Bahnschrift and Segoe UI first), so text can look different on another system. The Look B kit ships its own font.
- `make_clip.py` writes to `clips/`, `catalog.py` writes to `catalog/`, and `render.py` writes where you tell it. `.gitignore` keeps render output out of git.

## The Look B kit

`explain/blueprint.js` (`window.BLUEPRINT`) is opt-in: it draws nothing unless a scene calls it, so every other scene renders as before. A scene awaits `BLUEPRINT.boot` in `prepare()`, which loads the kit's font, Red Hat Display, from `explain/blueprint/fonts/` before the first frame.

```js
(function () {
  const BP = window.BLUEPRINT, V = { ox: 0, oy: 0, s: 1 };
  window.SCENE = {
    explain: true, fps: 24, duration: 3,
    prepare: () => BP.boot(window.SCENE),
    draw(ctx, t) {
      BP.sheet(ctx, 1280, 720, { tint: 'cream' });   // paper, grid and grain
      BP.drawOn(ctx, (c) => EXPLAIN.icons.draw(c, V, 'gear', { x: 640, y: 330, size: 220, p: 1, labels: false }),
        { line: FLAT.seg(t, 0.2, 1.6), fill: FLAT.seg(t, 1.6, 2.4) });   // ink first, then the color floods in
      BP.label(ctx, 'One library', 640, 600, FLAT.seg(t, 2.2, 2.8), { size: 44, weight: 700, align: 'center' });
    },
  };
})();
```

What it gives a scene:

- `BP.sheet(ctx, W, H, {tint})`: paper with a fine grid and grain, in one of six tints: cyan, cream, mint, lilac, blush and sand.
- `BP.drawOn(ctx, draw, prog, o)`: records everything `draw` paints, then plays it back as ink outlines, pencil hatching, and flat color flooding in behind a straight front. Library pieces work inside it unchanged: their colors snap to the kit's palette, their glows and shadows drop out, and their text takes the kit's font.
- `BP.skin(ctx)`: the same re-skin, with no draw-on.
- Drafting marks that draw themselves on: `BP.pen`, `BP.construction`, `BP.crosshair`, `BP.dim` for a dimension line, and `BP.titleBlock`.
- Travel: `BP.arcPath`, `BP.dashed`, and `BP.flight`, which moves a piece along a dashed arc.
- Faceless people: `BP.figure` and `BP.person`.
- Words: `BP.text`, `BP.label` and `BP.measure`, plus `BP.card` for full-bleed title cards with highlighted keywords.
- `BP.voice(timing)`: looks up when a word or phrase is spoken in a word-level timing file, so an event can land on its cue word.

Every kit call is a pure function of its inputs, so frames can render in any order and in parallel. `scenes/_bp-proof.js` shows each part of the kit, one still per frame from 0 to 10, and `scenes/_bp-fonttest.js` checks that the font loads. `scenes/_bp-timing-test.js` and `scenes/_bp-beat-test.js` check the engine film's cue-word timing against a fake timing file in `explain/enginefilm-fake/`.

## Music videos

"Action Potential", a music video made with the engine: https://thecodingrecruiter.com/work/film-engine

An educational rap about how the brain fires, learns and remembers. I wrote it with AI and made the track in Suno; the engine we created drew every frame, timed to the beat and the words.

- `scenes/musicvideo.js` is the skeleton. It cuts on the bar lines, moves the camera, pulses the light on the drums and sets the lyrics as they are sung; the scenes draw everything else.
- `examples/action-potential/` is the whole video: its plan, its 27 scenes and its timeline.
- `scripts/musicvideo/` maps a song, builds its timeline, and renders stills, checks and the MP4.
- `MUSIC-VIDEO.md` is the guide: map the song, build the timeline, write scenes against the contract, render.

The song's lyrics and recording are not under the Unlicense, and the recording isn't in the repo: see `examples/action-potential/README.md`.

```bash
python -I scripts/musicvideo/stills_at.py 52.3 178                  # two stills of the music video, in out/
python -I scripts/musicvideo/render_film.py --from 49.8 --to 57     # a part of it, picture only (--song adds the audio)
```

## How I built it

I run it as a team. Codex writes the code, Claude reviews and renders, and a render farm built with Gemini handles the heavy lifting. I set the direction and make the calls.

When a shortcut would have let an AI work outside its sandbox, I took the safer path.

Every merge is checked frame by frame, and my first ten-minute film went from approved script to finished cut in about ninety minutes.

The render farm, the voice tools and the film's soundtrack aren't part of this repo; everything here renders on your own machine.

## License

The engine's code and docs are in the public domain under the Unlicense: see `LICENSE`. The bundled font (Red Hat Display, SIL Open Font License 1.1), the map data (Natural Earth, public domain) and the song data in `examples/action-potential/` ("Action Potential": all rights reserved) keep their own terms, listed in `THIRD-PARTY-NOTICES`.
