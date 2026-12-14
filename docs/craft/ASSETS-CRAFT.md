# Craft: reusable explainer assets (Arts & Stories mechanisms)

Eight mechanism drawings for arts and storytelling questions, one shared helper and a 24-frame showcase. Seven pieces hand their timeline to one of the shared motion types in `EXPLAIN.motion` (see [MOTION.md](../../MOTION.md), "Motion types"): `transformation`, `zoom` or `comparison`; dramatic irony uses Flow (`motion.mover`). Every piece draws the complete calm picture at p=0.

## Files and loading

- `explain/pieces/craft/_helpers.js`: `EXPLAIN.craftKit`, pack-local state, part and text helpers (no motion code), loaded first.
- `explain/pieces/craft/iambic.js`: `EXPLAIN.craftIambic` (transformation).
- `explain/pieces/craft/consonance.js`: `EXPLAIN.craftConsonance` (comparison).
- `explain/pieces/craft/dramatic-irony.js`: `EXPLAIN.craftDramaticIrony` (flow).
- `explain/pieces/craft/time-signature.js`: `EXPLAIN.craftTimeSignature` (zoom).
- `explain/pieces/craft/frame-rate.js`: `EXPLAIN.craftFrameRate` (zoom).
- `explain/pieces/craft/auto-tune.js`: `EXPLAIN.craftAutoTune` (transformation).
- `explain/pieces/craft/aperture.js`: `EXPLAIN.craftAperture` (comparison).
- `explain/pieces/craft/chiaroscuro.js`: `EXPLAIN.craftChiaroscuro` (transformation).
- `scenes/_assets-craft.js` and `assets/craft/showcase.json`: frames 0-7 finished pictures (p=1), 8-15 opening pictures (p=0), 16-23 mid-mechanism (p=0.5).
- `FACTS-CRAFT.md`: claim ledger C001-C066, bibliography, ranges where sources disagree, and explicit simplifications.

## Shared calling convention

```js
EXPLAIN.craftAperture.draw(ctx, {ox:0, oy:0, s:1}, {p:1, t:0, alpha:1, labels:true, highlight:"wide/blur-circle"});
```

| Option | Meaning |
|---|---|
| p | Page progress from 0 to 1, default 1. The piece's clock is 16*p seconds; p=0 is the complete opening picture and p=1 the finished picture. Nothing fades in. |
| phase | Optional alias for p (0 to 1). |
| t | Accepted and ignored; these pieces are driven by p. |
| alpha | Overall opacity from 0 to 1, default 1. |
| labels | False hides the title, the stage label and schematic notes; depicted words, numbers and names remain. |
| highlight | Part ID, index or intensity map; the parts API also supports independent transforms and highlights. |

Each piece is an IIFE registered through `EXPLAIN.kit.register`. Named parts own every painted command. Drawings use the 1280 x 720 design frame, the FLAT.C Night lab palette and text of at least 36 design pixels. There is no background, external asset, randomness or frame history in a piece.

## Motion rules as built

- One motion type per piece, chosen by the shape of the idea: travel (flow), becoming (transformation), inside (zoom), versus (comparison).
- Transformation pieces keep the same parts through every stage and change them in place (move, grow, recolour, split). Sub-steps inside one change run one at a time (`craftKit.sub`).
- Comparison pieces call one `drawCopy` for both copies on one clock; only the difference uses amber, and the final hold states the gap.
- Zoom pieces use `EXPLAIN.motion.zoom` with `direct:true` (added for encyclopedia pages, see MOTION.md): the rest of the picture steps back, a card grows from the part to the frame carrying the part whole, then hands over to the inner shot, all on the page's own canvas, so parts, highlights and page framing keep working and nothing is cut by a moving clip. Camera and mechanism never move together. The opening and final pictures are the exact outer drawing.

## Pieces and named parts

### 1. craftIambic (transformation)

Ten syllables of Shakespeare's Sonnet 12, line 1, stand as equal bars; they group into five pairs under brackets that split from one rule; then the second bar of each pair rises and turns amber, one foot at a time. Stages: Ten plain syllables; Five pairs: five feet; Five da-DUM feet.

Parts: `title`, `stage`, `source`, `feet`, `baseline`, `syllable-1` to `syllable-10`, `note`.

### 2. craftConsonance (comparison)

A at 440 Hz with E at 660 Hz (3:2) above A with A#4 at 466.16 Hz, both over 17 cycles of A. Each copy shows each note on its own row and their sum below, in thick lines that stay readable at phone width. One playhead per copy on the shared clock; each moment the pair is back in step lights amber. Ends: in step 8 times versus once.

Parts: `title`, `setting`, `schematic`, `fifth` and `semitone`, each with `name`, `waves`, `sum`, `marks`, `playhead`, `count`; `gap`.

### 3. craftDramaticIrony (flow)

How a writer builds dramatic irony, with the plot of Romeo and Juliet, Act 4 to Act 5, drawn as Flow with the shared `EXPLAIN.motion.mover`. One fact token at a time: the Friar's plan reaches the audience ("She only seems dead"); his letter to Romeo is stopped at Friar John's sealed house (a held coral "Stopped" pill, "Never reaches Romeo"); Balthasar's news reaches Romeo ("Juliet is dead"); then Romeo walks to the tomb, acting on his panel. Each landing fills the panel where it lands. Ends: "You know what he doesn't. That gap is dramatic irony."

Parts: `title`, `stage`, `letter-road` (road, Friar John's house), `news-road`, `friar`, `tomb`, `romeo`, `audience`, `audience-knows`, `romeo-knows`, `stopped`, `gap`. Tokens in flight are transient ink, not parts.

### 4. craftTimeSignature (zoom)

A schematic line of four 4/4 bars with bar 2 lit. Inside bar 2 the beats count 1-2-3-4 twice; beat 1 lights fully, beat 3 half, beats 2 and 4 stay dim. A 3/4 note line sits inside for comparison.

Outer parts: `title`, `stage`, `staff`, `signature`, `bar-1` to `bar-4`, `meaning`. Zoom card: `bar-zoom`. Inner parts (during the zoom only): `bar-close`, `beat-1` to `beat-4`, `three-four`.

### 5. craftFrameRate (zoom)

A 35 mm strip with six picture frames and a soundtrack band beside them, a screen with a smooth ball arc and a dated history. Inside, the strip runs at one fixed speed (the single mover) between two end covers, past a picture gate and a sound reader: the screen shows only the frame in the gate, and the reader turns the passing soundtrack into a steady tone. The answer to why 24: sound on the same strip needed one fixed speed.

Outer parts: `title`, `stage`, `film-strip`, `strip-labels`, `screen`, `timeline`. Zoom card: `strip-zoom`. Inner parts: `projector`, `gate`, `reader`, `projected`, `sound-out`, `speed`.

### 6. craftAutoTune (transformation)

A schematic sung pitch line over a C-D-E-F-G grid. Stages: wobbling line; nearest notes lit one at a time; slow retune (line pulled partway, some wobble kept); instant retune (flat steps, vertical jumps).

Parts: `title`, `stage`, `grid`, `axes`, `target-1` to `target-4`, `pitch-line`, `note`.

### 7. craftAperture (comparison)

A thin-lens side view drawn twice, f/2 above and f/16 below. A near subject stays sharp; a far point moves back in four steps and its cone spreads into a blur circle on the sensor, about 8 times wider at f/2.

Parts: `title`, `setting`, `schematic`, `wide` and `narrow`, each with `name`, `axis`, `subject-cone`, `far-cone`, `lens`, `sensor`, `blur-circle`, `blur-label`; `gap`.

### 8. craftChiaroscuro (transformation)

A disc on a table beside a lamp. The lamp lights; the disc's value bands recolour into a lit side and a shadow side, then half-tones, core shadow and cast shadow, then highlight and reflected light. Every band exists from p=0 and only changes tone.

Parts: `title`, `stage`, `table`, `cast-shadow`, `lamp`, `sphere` with `reflected-light`, `core-shadow`, `half-tone`, `light`, `lighter`, `highlight`; `note`.

## Limits

All waves, rays, bars, figures and tones are schematic teaching pictures. The facts ledger records each simplification next to its claim. The zoom pieces' inner parts exist only while the camera is inside, so a reader highlighting at the finished picture sees only the outer parts.
