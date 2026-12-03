# FILM-RECIPE: the engine film in look B

This is the recipe the engine film was built from: about two minutes (118 s, 2,838 frames) at 1280x720 and 24 fps. Content is drawn in look B ("blueprint to colour"). The three title cards are in look D (poster type). To change a beat, read this, then the beat's file.

The film needed two one-line changes to the engine, both marked `[enginefilm-lab]`: `index.html` awaits `SCENE.prepare()` before the first frame, and `explain/_manifest.js` loads the kit. The kit is opt-in, so every other scene renders as before: 22 of 22 frames across `_assets-ai`, `_assets-bio` and `_assets-physics` came out pixel-identical.

## 1. Files

```
index.html                           +1 line: awaits SCENE.prepare() before the first frame
explain/_manifest.js                 +1 line: loads explain/blueprint.js
explain/blueprint.js                 THE KIT (window.BLUEPRINT). Opt-in: draws nothing unless called
explain/blueprint/fonts/             Red Hat Display Regular/Medium/Bold/Black .woff2 + OFL.txt (licence, provenance)
explain/enginefilm/script.json       the narration lines n1-n14 (plan.js holds all 18)
explain/enginefilm/timing.json       the voice timing file: each line's duration and word times (section 5)
explain/enginefilm/cues.json         a snapshot of the beats' sound cues (section 6)
explain/enginefilm-fake/             script.json + timing.json: a FAKE timing file for tests (110 wpm, quirks on purpose)
scenes/enginefilm.js                 the film scene            (skeleton-owned: don't edit from a beat)
scenes/enginefilm/plan.js            lines, cards, beat plan   (skeleton-owned: don't edit from a beat)
scenes/enginefilm/beat1-opening.js   "Opening"                 one builder each,
scenes/enginefilm/beat2-engine.js    "What the engine is"      in parallel
scenes/enginefilm/beat3-built.js     "How it was built"        (skeleton-owned: splits the beat into five parts)
scenes/enginefilm/beat3a-library.js    its parts 1 and 2 (n5; n6 n7)
scenes/enginefilm/beat3b-team.js       its parts 3, 4 and 5 (n8 n9 n10; n11; n12)
scenes/enginefilm/beat4-clip.js      the quantum gravity film's own shots, redrawn in look B, for the player
scenes/enginefilm/beat4-result.js    "The result"
scenes/enginefilm/beat5-looking.js   "What I'm looking for"
scenes/enginefilm/end-reel.js        the end card's builds reel (n15-n18)
scenes/_bp-proof.js                  kit proof stills (frames 0-10)
scenes/_bp-timing-test.js            21 checks of the cue-word helper against the fake timing (frame 0)
scenes/_bp-beat-test.js              section 3's example beat on the fake timing (frames 0-8)
```

## 2. How the film is put together

The film runs as segments, back to back, with no gaps:

| segment | sheet / field | what is there |
|---|---|---|
| Opening slot | pale **cyan** sheet | n1 |
| Opening card | **vermilion** | "I know *people*. / I know *AI*. / I know *tech*." (2.2 s, hard cut in and out) |
| Engine slot | pale **cream** | n2 n3 n4 |
| Built slot | pale **mint** | n5 / n6 n7 / n8 n9 n10 / n11 / n12. The title block "Nov 25–29, 2026" sits bottom right for the whole beat |
| Result card | **cobalt** | "One *question*, / one *ten-minute film*." (2.2 s) |
| Result slot | pale **lilac** | no narration: the quantum gravity film's opening plays in a video player, with its own sound, then races to its end at 10:40. Card plus slot = exactly 13 s |
| Looking slot | pale **blush** | n13, then n14 starts |
| End card | **vermilion** | "Here's what else / I've *built*." It cuts in at n14's first word. Then the builds reel: one shot per build, each named by its line (n15-n18) with the same words on screen; the fourth hands off to thecodingrecruiter.com, which holds to the end |

- **Cuts and wipes.** Cards are hard cuts. When one sheet follows another (engine → built, result → looking), the new tint wipes in from the left over 0.45 s with a pencil line at its edge.
- **Timing.** Each line is placed after the previous one:
  - `lead` before a beat's first line, `gap` 0.25 s between lines, `groupGap` 0.45 s between the five parts of "How it was built", `tail` after the last line.
  - All of these are in `EF.PLAN` in plan.js; tune there, never in a beat.
  - Each line's duration comes from the voice timing file. A line it lacks is estimated at 155 wpm.
- **Length:**
  - with the voice timing: **118.2 s** (2,838 frames);
  - with estimates only: 119.6 s;
  - with the fake 110 wpm timing: 133.1 s.
  - The real voice decides it. To change it, tune `lead`, `tail`, `gap` and the card holds in plan.js.

## 3. Writing a beat

Your file registers one object, and that is all you touch:

```js
(function () {
  'use strict';
  const EF = window.ENGINEFILM, BP = window.BLUEPRINT, F = window.FLAT, EX = window.EXPLAIN, C = BP.C;
  EF.beats['engine'] = {
    draw(ctx, b) {
      // a gear (library icon) draws itself over the slot's first 1.6 s and floods with colour on "engine" (n2)
      BP.drawOn(ctx, (c) => EX.icons.draw(c, { ox: 0, oy: 0, s: 1 }, 'gear', { x: 640, y: 330, size: 220, p: 1, labels: false }),
        { line: b.local(0.2, 1.6), fill: b.after('n2', 'engine', 0.8) });
    },
    cues(b, cue) { cue(b.cue('n2', 'engine'), 'pop', 'n2'); },   // optional sound cues
  };
})();
```

When `draw(ctx, b)` runs, the skeleton has already painted the beat's sheet. The transform is the identity (1280x720 px). Draw content only; the skeleton draws the cards, the title block and the wipes.

**`b`, the beat context** (times are film seconds unless marked local):

| field | meaning |
|---|---|
| `b.t` | the film time of this frame |
| `b.start`, `b.end`, `b.dur` | your slot (cards excluded) |
| `b.lt` | local time: seconds since your slot opened |
| `b.p` | 0..1 across the slot |
| `b.W`, `b.H` | 1280, 720 |
| `b.sheet` | your tint: `{paper, hi, grid, pencil}`. Use `b.sheet.pencil` for construction marks |
| `b.lines` | your line ids |
| `b.line(id)` | `{start, end, dur, source}` |
| `b.groups`, `b.group(k)` | the parts of "How it was built": `{index, lines, start, end}` |
| `b.cue(id, phrase, f)` | the film time a word is spoken (section 5) |
| `b.since(id, phrase)` | seconds since that word (negative before it) |
| `b.after(id, phrase, d = 0.6)` | 0..1 over `d` seconds from that word. Use it for anything tied to a word |
| `b.seg(a, z)` | 0..1 between two film times |
| `b.local(a, z)` | 0..1 between two local times |

**Placeholder.** Until your object has `draw`, the slot shows a labelled placeholder: a dashed frame, "SLOT · name", and the line being spoken. It is a review aid only, and it disappears once `draw` exists.

## 4. The kit (`window.BLUEPRINT`, short `BP`)

**Palette `BP.C`**

| name | hex |
|---|---|
| coral | `#f2796a` |
| mustard | `#f7bb42` |
| purple | `#8a67b2` |
| teal | `#2ca6a5` |
| ink (line ink) | `#101b2c` |
| cream | `#fbf3de` |
| inkSoft | `#46566b` |
| pencil | `#7f93a6` |
| paperWhite | `#f8fafb` |
| vermilion (look D) | `#ea3929` |
| cobalt (look D) | `#2a68bc` |
| lime (look D) | `#b3e332` |

- **Tints `BP.TINTS`:** cyan, cream, mint, lilac, blush, sand. Each is `{paper, hi, grid, pencil}`. `BP.tint(name)` returns one.
- **Font:** one typeface, Red Hat Display (OFL 1.1). Its files are in `explain/blueprint/fonts/`, loaded by relative URL as the family "BP Red Hat Display". `BP.font(px, weight)` returns a CSS font; the weights are 400, 500, 700 and 900.

**The sheet**
- `BP.sheet(ctx, W, H, {tint, cell: W/48, grain: 1})`: paper, a fine grid and grain. It is opaque and cached. The skeleton calls it for you.

**Drafting marks** (each draws on with `p` 0..1)
- `BP.pen(ctx, pts, p, {color, alpha, width, dash})`: any polyline. `BP.circlePts(x, y, r, a0, span, n)` makes arcs.
- `BP.construction(ctx, x, y, r, p, {color: b.sheet.pencil})`: a circle with an X and centre lines.
- `BP.crosshair(ctx, x, y, r, p)`
- `BP.dim(ctx, [x1, y1], [x2, y2], {p, offset, text, size})`: a dimension line that grows from its middle. Its label sits in a gap in the line.
- `BP.titleBlock(ctx, x, y, w, h, {p, text})`: the skeleton places the beat-3 title block. Don't draw another.

**Draw-on: line art first, then flat colour**
- `BP.drawOn(ctx, (c) => anyDrawing(c), prog, o)` records everything `anyDrawing` fills or strokes. It plays in this order:
  1. the outlines draw themselves in ink (staggered pens);
  2. pencil hatching appears inside the silhouette;
  3. the real colours flood in behind a straight front.
- `prog`:
  - a number 0..1: lines over 0..0.6, flood over 0.55..1;
  - or `{line, fill}` to time them apart. Tie `fill` to a cue word: `fill: b.after('n1', 'people', 0.7)`.
- `o`:
  - `skin: true`: library colours re-map to the palette;
  - `dir: 'right'|'left'|'up'|'down'`: the flood direction;
  - `hatch: true`;
  - `width: 2`;
  - `keep: 0.9`: outline alpha once filled;
  - `spread: 0.55`;
  - `order: 'paint'|'x'|'y'`;
  - `text`: see "No stray words" below.
- **Library pieces** work unchanged. Pass the recording context `c` instead of `ctx`:
  `BP.drawOn(ctx, (c) => EX.aiNetwork.draw(c, V, {p: 1, labels: false, model}), prog)`
  - Dark grounds become cream.
  - Light lines become ink. Thick light bands become paper white with an ink line.
  - Hues snap to coral, mustard, purple or teal.
  - Glows, shadows and filters are dropped.
  - The piece's fonts become the kit font.
- `BP.skin(ctx, {text})` gives the same re-skin with no draw-on. Use it for a piece that should simply be there.
- `BP.shape(ctx, pts, prog, {color, dir, smooth})`: your own closed outline, drawn on and filled.

**No stray words.** The film's plan.js sets `BP.defaults.text = false`. Every word a library piece draws by itself (its labels, numbers and headers) is dropped inside `skin` and `drawOn`. The script allows no other words on screen. Words that ARE in the script go through `BP.text`, `BP.label`, `BP.dim` or `BP.titleBlock`, and those always show, even inside a drawOn. Per call, `{text: true}` brings a piece's own words back. Only do that if every one of them is script text.

**Arcs and travel**
- `BP.arcPath(a, b, bend)` builds a path. `BP.along(P, u)` returns `{x, y, a}` at a point along it.
- `BP.dashed(ctx, P, p, {from, dash, head})`
- `BP.flight(ctx, a, b, u, (c, x, y, ang) => drawItem, {bend, trail: 'grow'|'full'|'none', head, spin})` moves a piece along a dashed arc. `u` is 0..1, usually `b.after(...)` or `b.seg(...)`.

**People (faceless, line then fill)**
- `BP.figure(ctx, x, yFeet, h, prog, {color, pose: 'stand'|'sit'|'reach'|'wave', facing: 1|-1, dir})`
- To draw a figure's shapes yourself inside a drawOn: `BP.person(c, x, y, h, o)`. Add `BP.draftingTable(c, x, y, h)` for a seated figure.

**Words** (script words only)
- `BP.text(ctx, s, x, y, {size: 26, weight: 500|700|900, align, color, alpha, track})`
- `BP.label(ctx, s, x, y, p, o)` settles a label in (it rises and fades in).
- `BP.measure(ctx, s, size, weight)`

**Look D cards**
- `BP.card(ctx, W, H, {field: 'vermilion'|'cobalt', lines: ['I know *people*.'], sub, art})`
- `*word*` marks a lime keyword. The card is full-bleed and sizes its type to fit.
- `art(ctx, box)` adds a right-hand panel behind a cream rule. The film doesn't use it.
- The skeleton draws the cards from `EF.CARDS`. A card with its own file (`EF.cardFx[id]`, like the end card's builds reel in `end-reel.js`) draws itself.
- Cards use typographic apostrophes; the narration file keeps straight ones.

## 5. Tying an event to a cue word

**The voice timing file.** The voice tool (not in this repo) writes the film's word timings; the film's copy is `explain/enginefilm/timing.json`. `render.py` embeds it automatically (`scripts/explain_sync.py` bundles it into `explain/_films.js`), and the plan then reports `source: timing.json` (`SCENE.info()`).

The format is:
```json
{"lines": [{"id": "n1", "text": "...", "duration_ms": 4100,
            "words": [{"w": "I", "start_ms": 0, "end_ms": 120}, ...]}]}
```

**How words are matched**
- Word times are measured from the start of that line's own audio. The plan adds each line's film start for you.
- Script words are matched to the voiced words in a forgiving way:
  - case and punctuation are ignored ("AI," = "ai");
  - joined or split words match ("ten-minute" = "ten" + "minute");
  - digits match spoken numbers ("64" = "sixty-four").
- `b.cue('n4', '64 topic packs')` is the time the first word starts. With `f = 1` it is the time the last word ends.
- `'know#3'` means the third "know" in the line. A number is a word index, and `null` is the line's start.
- A phrase that is not in the line **throws** (`no "banana" in n2`). Test against the fake timing before you hand in.

**Cue words by line:**

| line | phrases a beat is likely to use |
|---|---|
| n1 | `people`, `AI`, `tech` |
| n2 | `film`, `engine`, `built`, `AI` |
| n3 | `question`, `approve the script` |
| n4 | `voices the narration`, `builds every scene`, `library`, `64 topic packs` |
| n5 | `built`, `learn visually` |
| n6 | `Early in the design`, `first packs`, `separate sets` |
| n7 | `redirected`, `one library`, `interchangeable`, `breaks into parts`, `move`, `swap`, `transitions possible` |
| n8 | `team` |
| n9 | `Codex`, `Claude`, `reviews and renders`, `render farm`, `Gemini`, `heavy lifting` |
| n10 | `I set the direction`, `make the calls` |
| n11 | `shortcut`, `outside its sandbox`, `safer path` |
| n12 | `checked frame by frame`, `ten-minute film`, `approved script`, `finished cut`, `ninety minutes` |
| n13 | `role`, `translating`, `AI`, `technology`, `people` |
| n14 | `built` (the end card cuts in at n14's first word) |
| n15-n18 | the builds reel: `onboarding`; `agent harness`, `kanban`; `invent`, `type`; `GPS`, `real gyms` |

**Testing.**
- `python -I scripts/render.py stills _bp-timing-test <outdir> 0` renders 21 checks of the helper and the plan against the fake file. 19 pass. The two that fail still expect the first plan (a 10 s result beat and a 2.4 s opening card); the final tuning made those 13 s and 2.2 s.
- To render the film on the fake timing, put the timing in the scene argument: `"enginefilm&timing=enginefilm-fake"`.

## 6. Render and check stills

Run from the repo's root, always with `python -I`:

```bash
python -I scripts/render.py stills enginefilm OUT 124 510 1236          # frame = film seconds x 24; full size + 475 px copy
python -I scripts/render.py stills "enginefilm&timing=enginefilm-fake" OUT 600
python -I scripts/render.py strip enginefilm OUT/strip.png 960 8 3       # a draw-on, frame by frame
python -I scripts/explain_film.py times enginefilm OUT 4.5 21 52         # stills at film seconds
python -I scripts/explain_film.py cues enginefilm enginefilm             # writes explain/enginefilm/cues.json from the beats' cues()
```

- **Look at the stills.** Check them at full size and at 475 px.
- **Check several moments for each beat.** Look at:
  - the frame before a cue word, and the frame after it;
  - the slot's first frame (the wipe);
  - its last frame (the hard cut to a card).
- **Make the clip** with `python -I scripts/make_clip.py enginefilm`. It is the picture only: the voice track and the sound mix come from tools that aren't in this repo, and the mix reads the cues from `SCENE.cues()` itself.

**Rendering on a farm.** The film was rendered on a cloud render farm whose code isn't in this repo. A farm's page must:
- bundle these, at the same relative paths:
  - `explain/blueprint.js`;
  - `explain/blueprint/fonts/*.woff2`;
  - `scenes/enginefilm.js`, `scenes/enginefilm/*.js`;
  - every library pack a beat draws.
  (BLUEPRINT.boot loads the beat files and fonts by relative URL.)
- set `window.ENGINEFILM_TIMING = <timing.json>` before the scene;
- `await SCENE.prepare()` before frame 0;
- take the frame count from `SCENE.duration * 24` after prepare, not from `timing["total"]`;
- keep `--allow-file-access-from-files`, so the fonts load.

## 7. What not to do

- **Don't edit** `plan.js`, `enginefilm.js`, `blueprint.js` or another builder's beat file from your beat. Ask the skeleton owner for plan changes.
- **No on-screen words** outside the script. Leave `BP.defaults.text` false.
- **Don't change a word** of the narration or the card text.
- **No `FLAT.ground`** (the old dark ground) and no `FLAT.font` in this film. Every frame sits on its tint's sheet.
- **Don't draw a library piece raw** onto the sheet. Go through `BP.drawOn` or `BP.skin`, or its colours, glows and fonts stay in the old look.
- **No Windows or system fonts**, and no font downloads. `BP.font` is the only typeface.
- **No `Date.now()`, `Math.random()` without a seed, or state kept between frames.** Every frame must be a pure function of `b.t`; frames render in any order and in parallel on a farm.
- **Keep the bottom-right corner clear in beat 3** (x > 880, y > 580): the title block lives there.
- **Don't paint the whole frame** in a beat: the sheet is already there. And don't draw the cards; they're the skeleton's.
- **No logos.** No personal details beyond the script.
- **Don't use** `labels: true` on a library piece, and don't hand-type numbers or labels it would draw.
