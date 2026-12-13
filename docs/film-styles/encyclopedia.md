# Style bible: the encyclopedia

The look and the motion grammar for every page of the explain encyclopedia. A new page or pack follows this file;
when a rule here changes, the date and the reason go next to it.

## What a page is for

One page explains one idea to a curious reader on a phone (usable area about 475 x 605 folded). The drawing does the
explaining: a reader who only watches the playback should see *why* the thing happens, not just what it looks like.

## The look

- The page's own palette and type come from the shared kit (`flat.js`, `EXPLAIN.kit`) and the encyclopedia's site
  theme; a pack never defines its own colours or helper copies.
- Dark ground, flat fills, soft light on the one thing that matters right now.
- One accent at a time. The mechanism's accent is amber; highlights move toward amber, never into a colour that is
  already on the part.
- Labels sit clear of every mover and pill at every frame and at the widest fallback font (`fontstress.mjs`).

## The motion rules (approved 2026-12-11; they hold for every motion type)

1. **The whole picture is there from the first frame, calm.** Nothing fades in. The reader can read the diagram
   before anything moves.
2. **One thing moves at a time,** slowly enough to follow. Two things move together only when they are the
   comparison itself (see Comparison).
3. **The motion is the cause.** What moves is the mechanism, and the reader watches it produce the effect. Motion
   that is decoration is cut.
4. **About 16 seconds,** and the mechanism plays out or repeats inside that time. Too fast hides the dependency; much
   slower drags.
5. **Final frame unchanged.** A motion type changes how a page gets to its picture, never the finished picture.
6. **Existing pages stay as they are.** Variety comes from new pages, so the mix evens out as the encyclopedia grows.

Reference pages: *seasons* (the whole system calm, one body moving, its motion causing the effect) and
*why AI agrees* (the approved mechanism mover, `explain/pieces/ai/preference.js`).

## Motion types

Each type is one shared component in `EXPLAIN.motion`. A page picks the type that matches the *shape of its idea*,
not the one that is easiest to build.

| Type | The shape of the idea | What moves | Status |
| --- | --- | --- | --- |
| **Flow** | Something travels and causes a change where it lands (signals, money, feedback loops) | One token, about 28 px, soft trail, result pill on arrival | Built (`motion.mover`); the first 240 pages |
| **Transformation** | One thing becomes another (ice to steam, larva to moth, a bill to a law) | The object itself; no token. Its shape, colour or parts change in place, in stages | Built and approved 2026-12-13 (`motion.transformation`, `motion.zoom`, `motion.comparison`) |
| **Zoom** | The cause lives inside a part (body to cell to DNA, a city to one street) | The camera, into one part and out again; the outside picture stays readable on the way | Built and approved 2026-12-13 (`motion.transformation`, `motion.zoom`, `motion.comparison`) |
| **Comparison** | Two versions differ in one setting, and the gap grows (simple vs compound interest, with and without a vaccine) | Two copies run side by side on the same clock; only the difference is highlighted | Built and approved 2026-12-13 (`motion.transformation`, `motion.zoom`, `motion.comparison`) |
| **Cycle** | A process returns to its start (water cycle, heart, business cycle) | One marker around a closed loop; each station changes as it passes | Later |
| **Build-up** | Small additions pile until something tips (a sandpile, a dam, a bank run) | Units accumulate; a threshold line; the tip is the one big event | Later |
| **Branch** | One cause splits into possible outcomes (a mutation, a decision, a fork) | A path that divides; each branch plays in turn | Later |
| **Chain** | A leads to B leads to C (a food chain, a domino of causes) | Each link triggers the next; one active link at a time | Later |

### Per-type rules

**Transformation.** Show the start and end states as one continuous change, in clear stages (2 to 4). Each stage holds
long enough to read before the next begins. Labels name the stage you're in, not every stage at once. No cross-fade
between two finished pictures: parts move, bend, recolour or split in place (`motion.morph`, `motion.morphParts`).

**Zoom.** Open on the whole picture, calm, with the part that matters lit. The camera moves into that part
(`motion.zoomIntoPart`), the inside mechanism runs there (it may use Flow), and the camera comes back out so the reader
sees where it happened. One level of depth per page; two at most.

**Comparison.** The two copies share one layout and one clock, and differ in exactly one setting, which is labelled.
Both run; the difference between them is the only thing highlighted, and it grows (or shrinks) visibly. End on the gap,
with its size stated.

## Choosing a type, and the balance rule

- Ask what the idea *is*: travel, becoming, inside, versus, loop, pile-up, fork or domino. That answer picks the type.
- A new pack uses at least three types. No type covers more than half of a new pack's pages.
- A page that fits no type yet is a gap: note it, and build the missing type as a shared component first. Never invent
  a private motion inside one page.

## Checks before a page goes live

- `tools/motion/gate.mjs`: no global fade, real steps, final frame unchanged.
- `tools/motion/sitecheck.mjs` and `fontstress.mjs` on every touched page.
- Strips across the whole playback, watched against the rules above, before any build.
- The full site build runs once, at the end.

## Other styles

The film styles live in this folder, one bible each. The Kurzgesagt-grade film look is measured in
`docs/style/STYLE-BIBLE.md` in the engine. Comic book: `comic-book.md` in the private engine (approved 2026-12-13).
