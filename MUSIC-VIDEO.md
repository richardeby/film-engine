# MUSIC-VIDEO: making a music video with the engine

The music-video system draws a whole music video in code, timed to a song: every cut lands on a bar line, the light pulses on the heard drums, and the lyrics appear as they are sung. It runs in the engine's page, `index.html`, at 1280x720 and 24 fps, and every frame is a pure function of its time.

`examples/action-potential/` is a complete one: "Action Potential", 4:16, in 73 shots drawn by 27 scene files.

The steps:

1. **Map the song.** A Modal job splits the vocal from the beat, times every sung word and finds the beats: `song_map.json`.
2. **Build the timeline.** `make_timeline.py` turns the song map, the lyrics and the song into beats, bars, sections and word times: `timeline.js`.
3. **Plan the shots.** `plan.js` cuts the song into shots, bar by bar, and gives each section its palette.
4. **Write the scenes** against the contract in section 6, one file per scene.
5. **Test and render:** stills at any film time, a determinism check, and an MP4 with the song.

## 1. The parts

```
scenes/musicvideo.js                  the skeleton: shots, camera, light pulse, cuts and the lyric layer
scenes/musicvideo/kit.js              the drawing kit the scenes share (AP.kit)
scenes/musicvideo-test.js             plays one scene over a time range, with the film's camera, light and words
scripts/musicvideo/modal_song_map.py  the song map, run on your own Modal account
scripts/musicvideo/make_timeline.py   song map + lyrics + song -> timeline.js and timeline.json
scripts/musicvideo/stills_at.py       frames at given film times, full size and 475 px wide
scripts/musicvideo/check_frames.py    the determinism check
scripts/musicvideo/render_film.py     the film, or a part of it, to MP4 with the song's audio
scripts/musicvideo/mv_page.py         shared by the tools: the headless page
```

A video lives in its own folder, like `examples/action-potential/`:

```
song_map.json            from the Modal job
lyrics-and-facts.txt     the lyrics (in the example, followed by the fact check behind them)
timeline-settings.json   the song's own settings for make_timeline.py (optional)
timeline.js              generated: window.AP_TIMELINE, the timeline the page reads
timeline.json            generated: the same data, for the tools and for reading
plan.js                  the shots, the section palettes and the scene files
scenes/<id>.js           one file per scene id
```

The page plays it with `index.html?scene=musicvideo&video=examples/action-potential`. The video folder is given relative to `index.html`. The skeleton's namespace is `window.AP`: it was first built for "Action Potential".

## 2. Map the song

```bash
modal run scripts/musicvideo/modal_song_map.py --song "path/to/song.mp3" --out examples/my-song/song_map.json --hint "Myelin, GABA, hippocampus"
```

- Demucs splits the vocal from the beat. faster-whisper (medium.en) times every word on the vocal alone. librosa finds the tempo, every beat, and the loudness of the mix, the beat and the vocal every half second.
- It runs on CPU on your own Modal account. The model weights are cached in a Modal volume there. The song goes up as bytes and only JSON comes back.
- `--hint` is an optional vocabulary prompt for words Whisper might mishear: terms, names.

## 3. The lyrics

A text file. A line `LYRICS:` starts the lyrics; a line that starts with `FACTS`, or the end of the file, ends them.

- `[Intro]`, `[Hook]`, `[Verse]`, `[Pre-Hook]`, `[Breakdown]`, `[Beat switch]`, `[Final Hook]` and `[Outro]` start sections. Anything after a colon in a heading is a note. The section ids are numbered in song order: `intro`, `hook1`, `verse1`, `prehook1`, `hook2`, ... `finalhook`, `outro`. A beat switch counts as a verse.
- Any other bracketed line, like `[Electric zap]`, is a stage direction: not sung, not shown.
- Words in parentheses are ad-libs, like `(Fire!)`. They are kept apart, and shown only when they are heard.
- These are the only words that appear on screen.

## 4. Build the timeline

```bash
python -I scripts/musicvideo/make_timeline.py --song "path/to/song.mp3" --video examples/my-song
```

It writes `timeline.js` and `timeline.json` in the video folder. It works out:

- **beats:** librosa's beats, smoothed, then shifted onto the measured drum attacks (in the example, about 40 ms earlier than librosa's);
- **bars:** every fourth beat, phased so the half-time snare lands on beat 3;
- **lines and words:** each lyric word aligned to the heard words; unheard words are spread by syllables between the heard ones;
- **sections:** from the lyric headings, each starting on the bar line nearest its first sung word;
- **energy:** the mix loudness, 0..1, every half second;
- **hits:** what the light pulse follows: the drums' strength on each grid beat from the second section on, and the heard low thumps before it.

It prints tables to check by ear: the sections, every line's time and how much of it was heard, and the first heard word of chosen lines. `timeline-settings.json` holds the song's own settings: where the drums play, lines to time like another line, section starts to move, and the lines to spot-check. The tool's own help lists them.

The repo holds no audio, so the example's timeline is included as generated. Re-running the tool needs the song.

## 5. The plan (`plan.js`)

`AP.PLAN` lists each section's shots as `[scene, bars, opts]`. The plan expands it against the timeline's bar lines into `AP.SHOTS = [{scene, start, end, opts, cut}]`, which must cover the whole song with no gaps, so every cut lands on a downbeat. The example's pacing: verses about every 2 bars, hooks every 1 to 2, the breakdown 4 to 6, the intro and outro 3 to 4.

The plan also sets:

- `AP.PAL`: one palette per section id: `sky[3]` (top, middle, bottom), `deep` (shadows and the lyric band), `hi`, `accent` (key terms), `glow` (the light pulse, rim light), `warm`, `cool`, `flash`, and more in some;
- the colours that keep one meaning all song: in the example, `AP.SIGNAL` (gold), `AP.SODIUM` (orange) and `AP.POTASSIUM` (teal);
- `AP.SWITCH_SECTIONS`: sections that open on a beat switch: their first downbeat shakes like a hook drop;
- `AP.LAYOUT_BY_SECTION`: where the words sit in one section, when it differs from its kind;
- `AP.END_SILENCE`: when the sound stops, so the last line leaves with it;
- `AP.SCENE_FILES`: one file per scene id, `<video>/scenes/<id>.js`. A file that doesn't exist yet leaves its shots on an animated placeholder.

**The shot options** (`opts`; the scene reads `b.opts`):

| option | meaning |
|---|---|
| `v` | a variant: the same scene, another composition or moment. The same scene twice should be two compositions: a new angle, another subject size, the light from the other side |
| `world` | an extra choice a scene reads (the example's hooks: `neuron`, `forest`, `brain`, `crowd`) |
| `emph` | the key terms of the lines in this shot, drawn in the accent colour at 1.5x (80 px or more): lyric words only, one per line where possible. `{w, col}` sets a colour |
| `lyric` | `{pos: 'bl' \| 'bc' \| 'br' \| 'center' \| 'right' \| 'tl' \| 'tr', size, weight, emphColor, emphCase: 'asis', band: false}` |
| `cam` | `{zoom: 1 \| -1, rate (scale per bar), pan (radians), panPx (px per bar), roll, punch, shake: false}` |
| `pulse` | the strength of the light pulse in this shot (1 by default; 0 turns it off) |
| `pal` | a palette id to use instead of the section's |
| `cut` | how the shot starts: `'cut'` (default), `'flash'` (2 frames) or `'zap'` (2 frames, an electric bolt) |

## 6. Writing a scene

One file per scene id, `scenes/<id>.js` in the video folder. It registers one object:

```js
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  AP.scenes['neuron-tree'] = {
    draw(ctx, b) {
      K.sky(ctx, b.pal);                 // paint the WHOLE frame, every frame (opaque)
      // ... the setting and the subject, all as functions of b.t
    },
  };
})();
```

- `draw(ctx, b)` runs once per frame, inside the skeleton's camera transform. Draw in design space: 1280 x 720, origin top left. Paint every pixel: otherwise the canvas keeps the last frame.
- The camera always zooms in by about 4.5% or more, so about 30 px at each side and 16 px at the top and bottom can be cut off. Keep anything that matters 40 px or more inside the frame.
- A scene that throws shows the placeholder, marked ERROR, on that frame, and logs once to the console.
- One file may register several scene ids. Helpers shared between files go on `AP` (the example has `AP.pkgA`, `AP.v2c`, `AP.pkgD` and `AP.pkgE`) and are read at draw time, never at load time: every scene file loads before the first frame.
- `examples/action-potential/scenes/axon.js` is the reference scene. Read it first.

**The context `b`:**

| field | meaning |
|---|---|
| `b.t` | film time in seconds (song time; 0 = the first frame) |
| `b.lt`, `b.p`, `b.dur` | the time since the shot began, 0..1 across the shot, the shot's length |
| `b.frame`, `b.W`, `b.H` | the frame number, 1280, 720 |
| `b.opts` | the shot's options from the plan |
| `b.shot` | `{scene, index, k, start, end}`; `k` is the shot's place in a run of the same scene |
| `b.section` | `{id, kind, n, start, end, lt, p}`; kinds: intro, hook, verse, prehook, breakdown, outro |
| `b.pal` | the section's palette |
| `b.beat` | `{i, phase, kick, down, n, t0, t1}`. `kick` is 1 on the frame nearest each grid beat, then decays to about 0 in 200 ms. `n` is the beat in the bar (0..3); `down` is the downbeat |
| `b.bar` | `{i, phase, t0, t1, n}`; `n` is the bar number inside the section |
| `b.hit` | 0..1: the heard pulse, the timeline's hits. Use it for light that should follow the sound |
| `b.energy` | 0..1: the mix's loudness, smoothed (rises fast, falls slowly) |
| `b.line` | the lyric line being sung now, or null: `{i, text, start, end, words[{w, start, end}], p, section}` |
| `b.adlib` | the ad-lib on screen now, or null: `{w, start, end, p, lt}` |
| `b.cue(line, word, 'start' \| 'end')` | the film time a word is sung: `b.cue(14, 'threshold')`. `'name#2'` is the second "name"; a number is a word index. It throws if the word isn't in the line |
| `b.since(line, word)` | the seconds since that word (negative before it) |
| `b.after(time, d = 0.6, ease)` | 0..1 over `d` seconds from `time`: `b.after(b.cue(21, 'two-seventy'), 0.4)` |
| `b.seg(a, z)` | 0..1 between two film times |
| `b.beatsIn(a, z)` | the grid beat times in `[a, z)` |
| `b.lyricZone` | `{x, y, w, h}`: where the words sit in this shot (section 9) |
| `b.cam` | the camera this frame: `{s, x, y, rot, punch}` (read only) |
| `b.T` | the whole timeline: `beats`, `bars`, `sections`, `lines` (every word timed), `adlibs`, `energy`, `hits`, `tempo`, `bar_period` |
| `b.rng(seed)` | a seeded random sequence (the same as `K.rng`) |

Lines are numbered from 0 in song order. `timeline.json` has every line's words with their times: search it, or print `b.T.lines[i].words`. Tie story moments to sung words with `b.cue`, never to hand-typed seconds.

## 7. What the skeleton already does

Don't repeat these in a scene.

- **The camera**, around every scene: a slow drift (a push-in, or a pull-out on every third shot, of 0.5 to 1.6% a bar, plus a pan), a sway that carries across cuts, a +3% punch on every hook downbeat (+4.5% in the final hook), and a short shake only on the biggest hits: hook drops, beat switches and every heard "Fire!". Move things inside your scene instead.
- **The light pulse:** a soft screen glow in `b.pal.glow` on every hit. Add your own scene-specific flares, not another full-frame pulse.
- **The cuts:** hard cuts on bar lines, with a 2-frame flash or zap where the plan marks one. Don't draw transitions.
- **The words:** every lyric line, timed to the vocal, punching in on its first word; the key terms (`opts.emph`) in the accent colour, popping when sung; the soft dark band that keeps them readable; the ad-libs when they are heard ("go" in `b.pal.warm`, "whoa" in `b.pal.cool`, the rest in `AP.SIGNAL`, "Fire!" biggest). Draw no lyric text yourself.

## 8. The look

The engine's guidance for a music video:

1. **One look for the whole video.** The example's is "rich flat": flat-vector shapes with real depth (layered planes, soft gradients, glow, rim light), saturated colour in everything, rounded shapes, particles. No painted sets, no switching styles mid-video, and no library piece drawn raw in its own look.
2. **The setting is part of each scene, not a backdrop.** Sometimes it carries the story (the tunnel is the axon). Sometimes it steps back so a fact can be read: dimmed to 30 to 50%, desaturated, its motion halved (`K.stepBack`). Never the same plain background over and over. Stay in the section's palette and push it: colour in the subjects, the diagrams and the light, not only the sky.
3. **Alive like a music video.** Something in every scene moves on every frame: idle drift (1 to 3%, one cycle per 1 to 2 bars, phases offset), particles, flowing parts. Light breathes with `b.hit` and `b.beat.kick`, and a big moment lands on its sung word. Parallax: far layers at about 0.2x of any motion you add, middle 0.5x, near 1x. Particles and flows can follow `b.energy`.
4. **On-screen words are only the song's lyrics,** drawn by the skeleton, plus units the lyric speaks ("mV"). A scene may draw a sung number as a numeral, at or after the moment it is sung, with `BP.font`. No labels, titles, captions, signage or readable fake writing: scribble strokes stand in for writing. Library pieces take `labels: false`.
5. **Colours that mean something, all song.** In the example, gold (`AP.SIGNAL`) is only the action potential itself: the spike, the threshold line, every "Fire!". Orange is sodium, teal potassium, and `b.pal.warm` against `b.pal.cool` is go against stop.
6. **No logos, brands or real people's likenesses.** People named in a lyric are not drawn as portraits.

## 9. Type and the lyric zone

- One face, Red Hat Display (`BP.font(px, weight)`, from the Look B kit): lyric lines at 48 px or more (about 54), key terms at 80 px or more, every line up for at least 20 frames. On a phone the frame can be 475 px wide (37%), so 54 px reads as 20 px.
- Where the words sit, by section kind: verses bottom left, hooks bottom centre, the intro, pre-hooks and outro in the centre, the breakdown on the right. The example moves verse 2's to the bottom right.
- `b.lyricZone` is that area in the current shot. Keep it calm: no small detail, no bright flare, no busy particles. The subject goes elsewhere; the band darkens the zone anyway.

## 10. Rules

- **Determinism:** every frame is a pure function of `b.t`, because frames render out of order and in parallel.
  - No `Math.random()`: use `K.rng(seed)` or `K.hash(i, salt)`. No `Date.now()` or `performance.now()`.
  - No state carried between frames. Caching a constant, like your cue times or a texture built once, is fine.
  - Make any offscreen canvas with `getContext('2d', {willReadFrequently: true})`. A plain `getContext('2d')` may be GPU-backed, and its pixels can change from run to run.
  - `check_frames.py` must say ALL IDENTICAL.
- **Speed:** keep a frame under about 40 ms. Use `K.ball` and `K.dot` (cached sprites) for many particles, `shadowBlur` only on a few shapes, and no `getImageData` per frame.

## 11. Test and render

Run every tool with `python -I`, from any folder. `README.md`, "Run it and render", lists what to install. The video folder defaults to `examples/action-potential`; pass `--video` for another. Output goes to `out/` in the repo unless you pass `--out`.

```bash
python -I scripts/musicvideo/stills_at.py --sheet 3.5 15.3 52.3 178            # film times -> out/stills-<stamp>/
python -I scripts/musicvideo/stills_at.py --scene "musicvideo-test&id=axon" --debug 52.26
python -I scripts/musicvideo/check_frames.py 52.3 178                          # the same pixels in any order?
python -I scripts/musicvideo/render_film.py --from 49.8 --to 57                # a part: the picture only
python -I scripts/musicvideo/render_film.py --song "path/to/song.mp3"          # the whole film, with the song
```

- `musicvideo-test` plays one scene (`&id=`) over its range in the plan, or over `&from=`..`&to=` in film seconds, with the film's camera, light, cuts and words. `&lyrics=0` hides the words; `&debug=1` shows the time, bar.beat, kick, hit and energy.
- `render_film.py` splits the frames among parallel Chromium pages (`--workers`, default 3), pipes them into ffmpeg (H.264, BT.709), joins the parts and muxes in the song's matching time range. Without `--song` it renders the picture only.
- `scripts/render.py` works too, by frame number: `python -I scripts/render.py stills "musicvideo&video=examples/action-potential" out 1255`.

Before a scene is done, look at:

- the first and last frame of each shot, and the frames just before and after each sung cue, at full size and at 475 px;
- a strip of frames across 2 bars (`scripts/render.py strip`): is something moving all the time?
- the rules, frame by frame: no text but sung numbers, nothing important under `b.lyricZone`, the section's palette.

## 12. The kit (`AP.kit`, short `K`)

- **Maths:** `K.clamp`, `K.lerp`, `K.seg(t, a, z)`, `K.smooth`, `K.ease.{out, in, inOut, back}`, `K.bump(t, c, w)`, `K.fract`, `K.rng(seed)`, `K.hash(i, salt)`, and `K.noise(x, seed)`: smooth noise in -1..1, for organic drift.
- **Colour:** `K.hex`, `K.mix(a, b, t[, alpha])`, `K.mixHex`, `K.rgba(hex, a)`.
- **Paths and fills:** `K.lin` and `K.rad` (gradients), `K.poly`, `K.rr` (a rounded rectangle), `K.sky(ctx, pal)` (a full-frame gradient), `K.vignette(ctx, a)`, `K.glow(ctx, x, y, r, col, a)` (additive) and `K.stepBack(ctx, amt, pal)` (dims and desaturates the setting).
- **Spheres and light:** `K.ball(ctx, x, y, r, col, hi)` (a lit sphere from a cached sprite), `K.dot(ctx, x, y, r, col, a)` (a soft light dot) and `K.field(ctx, {seed, n, t, vx, vy, size, col, alpha, wobble})` (a drifting particle field).
- **Lines:** `K.trace(ctx, pts, {col, glow, blur, width, alpha, core})` (a glowing polyline) and `K.boltPts(a, b, seed)` (a jagged electric bolt).
- **Type:** `K.runs`, for sung numbers only.
- **Also global:** `window.BLUEPRINT` (`BP.font(px, weight)`), `window.FLAT`, and the plan's colours and palettes (`AP.SIGNAL`, `AP.PAL`, ...).
