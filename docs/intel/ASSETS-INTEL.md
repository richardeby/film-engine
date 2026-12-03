# Intelligence asset pack

18 reusable Canvas2D pieces, one shared helper, and a 23-frame still-review scene. No film, narration, audio,
browser session, downloaded assets, or installed dependencies were produced. All work is in this folder.

The existing `FLAT` palette, easing, callouts, arrows, sparks and ground are reused. The only modified existing
file is `explain/_manifest.js`, which appends the helper and new pieces after the six original pieces. The kit,
renderer and original pieces are preserved byte-for-byte; the offline checker verifies their initial hashes.

## Common call and states

```js
EXPLAIN.intelCycle.draw(ctx, {ox: 0, oy: 0, s: 1}, {
  p: 1, t: 3, labels: true, highlight: 5
});
```

Every piece is an IIFE in `explain/pieces/intel/<registered-name>.js`, registered both as `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`. Load `_helpers.js` first, after `flat.js` and `film.js`; the manifest does this.

- `V = {ox, oy, s}` maps the piece's 1280×720 local board into the scene. Omitted V means identity. Scale must
  be positive. Native labels are 36 px or larger. Scaling the whole board down also scales its type.
- `p`, default 1, clamped 0–1: fade/build, stagger and slight overshoot. `p: 0` draws nothing.
- `t`, default 0: seconds, pure input. Decorative breathing detail and relevant moving signals use it.
  Non-finite p/t/alpha values use defaults. No timers, retained animation state or random frame dependencies.
- `labels`, default true: controls titles, descriptions, captions and leader-line callouts. Essential cipher
  letters/bits and ACH cell symbols remain as the diagram's data when labels are hidden.
- `highlight`: one id/index or an array, using the ids below. Active structures use coral; signal paths use
  amber, with coral for Enigma's return path. Colour never substitutes for a label or direction arrow.
- `alpha`, default 1, clamped 0–1. Canvas state is restored after each call.
- `title` and `subtitle`: optional text overrides. Custom text/data are the caller's factual responsibility.
  Keep titles under about 55 characters, subtitles/footers under about 65, and respect per-card line lengths.
  Layout is explicit, not an automatic text-layout engine. Long custom content needs a new layout.

Pieces draw on a transparent board; the hosting scene draws `FLAT.ground`. The showcase holds each piece at a
deliberately selected local time, so frame selection does not imply a continuous narrative.

## Calls, states and limits

| Asset / call | Options and highlights beyond common options | What it shows; limits | Review frames |
|---|---|---|---|
| `EXPLAIN.intelCycle.draw(ctx,V,o)` | `stages`: exactly six `{label: string or lines[], icon}` records; `highlight`: 0–5 | Planning/requirements → collection → processing → analysis → dissemination → feedback → planning. Default snake-shaped closed loop. Overlap/revisiting acknowledged; not a mandated agency workflow or schedule. | 0 |
| `EXPLAIN.intelDisciplines.draw(ctx,V,o)` | `mode: 'grid'` or `'focus'`; `id`: discipline; `highlight`: id. `data`: up to five `{id,icon,source,example,definition,scope}` | Five discipline rows, or an enlarged icon/definition/example. GEOINT/IMINT grouped for the requested comparison but distinguished in focus view. Not exhaustive or mutually exclusive. | 1–2 |
| `EXPLAIN.intelDeadDrop.draw(ctx,V,o)` | `highlight`: panel 0–2 | Container/cutaway, an invented signal glyph, and visits at different times. Museum-level concept; no location, usable signal code, schedule or concealment dimensions. | 3 |
| `EXPLAIN.intelBrushPass.draw(ctx,V,o)` | `highlight`: panel 0–2 | Before/contact/after tableaux; the amber object changes hands. Symbolic poses and mild bob, not movement instruction or a covert-contact simulation. | 4 |
| `EXPLAIN.intelConcealment.draw(ctx,V,o)` | `highlight`: panel 0–2; short `objectLabel` | Ordinary pen-like exterior, enlarged cutaway, museum display. Generic object, not a named historical artifact or a fabrication plan. | 5 |
| `EXPLAIN.intelMicrodot.draw(ctx,V,o)` | `highlight`: panel 0–2 | Document → tiny photograph → magnified reading. Explicitly not to scale; no manufacturing process or claimed reduction ratio. | 6 |
| `EXPLAIN.intelCaesar.draw(ctx,V,o)` | integer `shift` default 3 (mod 26); `letter` A–Z, default A; `highlight`: index 0–25 | Two alphabet rings, fixed substitution and wrap-around. Teaching wheel, not a claim Caesar used a physical wheel. No security claim. | 7 |
| `EXPLAIN.intelOTP.draw(ctx,V,o)` | binary `message` and `key`, default `101100` / `011010`; `mode: 'encrypt'` or `'decrypt'`; `highlight`: bit index | XOR example, reversal and all perfect-secrecy conditions. Display supports 1–10 equal-length bits. Bad inputs produce a readable message. Decrypt mode starts with ciphertext computed from the supplied plaintext; it does not accept an independent ciphertext. Fixed public key example is not a secret random pad. | 8–9 |
| `EXPLAIN.intelEnigma.draw(ctx,V,o)` | `letter`, default A; `positions: [left,middle,right]`, default `[0,0,0]`; `signal` 0–1, default clamped `t/8`; `highlight`: `plugboard`, `right`, `middle`, `left`, `reflector`, `lamp` | Actual fixed-state letter mapping using rotors I/II/III, reflector B, rings AAA and no plug swaps. Forward trace reaches reflector at 0.5; return reaches lamp at 1. Positions are **after** any stepping. No stepping, turnover, double-step, full plugboard settings or physical contact diagram. Entry wheel and keyboard switching are omitted. Not the four-rotor naval M4. | 10–11 |
| `EXPLAIN.intelPublicKey.draw(ctx,V,o)` | `phase` 0–1, default clamped `t/6`; short `sender`, `recipient`; `highlight`: `public`, `ciphertext`, `private` | One-picture metaphor: recipient's public lock is shared, sender encrypts, recipient uses private key. Moving ciphertext icon is symbolic. Does not explain mathematical algorithms, signatures, identity authentication or hybrid encryption. | 12 |
| `EXPLAIN.intelCells.draw(ctx,V,o)` | `cells`, `hierarchy`: graph objects; `highlight`: node/edge ids | Invented acquaintance graph with two cells/cutouts beside a directed authority hierarchy. Fixed comparison layout and compartment boxes; replacement data should fit it. No claim of a universal spy-ring organization. | 13 |
| `EXPLAIN.intelLinks.draw(ctx,V,o)` | `graph`, `path` ordered node ids; `pathProgress` 0–1, default 1; `highlight`: node/edge ids | People/place/call chart with a selected path. Only existing, direction-compatible edges can be highlighted. Dashed means uncertain. Data are invented; association does not establish intent or guilt. | 14 |
| `EXPLAIN.intelDoubleAgent.draw(ctx,V,o)` | short `left`, `right`, `agent`; `highlight`: `left`, `right`, `agent` | Two outward lines of reporting; one recipient may not know about the other. No recruitment, handling, deception instructions or universal loyalty/control claim. | 15–16 |
| `EXPLAIN.intelCanary.draw(ctx,V,o)` | three short `variants`, default Version A/B/C; `match` 0–2, default 1; `highlight`: copy index | Hypothetical differing copies and a matching found copy. A copy's circulation is a lead, not personal attribution. No real case, origin date, deployment or investigation procedure asserted. | 17 |
| `EXPLAIN.intelACH.draw(ctx,V,o)` | up to three `hypotheses`, four `evidence` rows (strings/line arrays); `matrix[row][col]`: `C`, `I`, `N`, `?`; `highlight`: `'row:col'` ids | Editable consistency matrix; missing/unrecognized cells become `?`. Invented museum-closure question. No automated score, likelihood calculation or declared winner. | 18 |
| `EXPLAIN.intelProbability.draw(ctx,V,o)` | `highlight`: row 0–6; optional up to seven `bands: [{label,min,max}]` | All seven requested US estimative terms/ranges. Bar position and length use the 0–100% scale; they are not equal-width bins. Custom bands are explicitly labelled custom, not ICD 203. Published endpoints are reproduced, not resolved into a classifier. | 19 |
| `EXPLAIN.intelConfidence.draw(ctx,V,o)` | `highlight`: `low`, `moderate`, `high`; optionally three `{id,label,lines}` levels | Qualitative strength of evidence/reasoning, distinct from event likelihood. No probabilities, point system or certainty guarantee. Identical decorative source dots carry no numeric meaning. | 20 |
| `EXPLAIN.intelTimeline.draw(ctx,V,o)` | `page` 0 or 1; `highlight`: event index 0–5; up to six `{date,year,lines,icon}` `events`; optional integer `startYear`, `endYear` | Two pages of three milestones. Default rail 1939–45, linear by **year**, not exact event day. Custom history supported with custom bounds/title; caller supplies order. Max seven rail ticks. Selected events, not a complete history. | 21–22 |

Public data and pure helpers:

```js
EXPLAIN.intelCaesar.encode('XYZ', 3);                 // 'ABC'; preserves punctuation
EXPLAIN.intelOTP.xor('101100', '011010');             // '110110'; null for invalid inputs
EXPLAIN.intelEnigma.trace('A', [0,0,0]).output;       // 'U' at frozen AAA, not a pre-step keypress
EXPLAIN.intelEnigma.trace('A', [0,0,1]).output;       // 'B' at frozen AAB
```

Default records are exported as `intelCycle.stages`, `intelDisciplines.data`, `intelCells.cells/hierarchy`,
`intelLinks.graph`, `intelACH.hypotheses/evidence/matrix`, `intelProbability.bands`, `intelConfidence.levels`,
`intelTimeline.events`. Treat them as read-only; pass replacement records rather than mutating shared defaults.
`intelEnigma.rotors/reflector` expose the wiring strings for review.

Graph records: `{nodes:[{id,x,y,icon,label,labelAbove}], edges:[{id,a,b,directed,dashed}]}`. Coordinates are local
board pixels. Limit 24 valid nodes, 48 valid edges; unknown endpoints are skipped. Coincident/very close nodes
do not get an edge stroke. `intelLinks.path` is limited to 24 ids. No graph layout or inference is performed.
Default cell ids are `control`, `cutA`, `cutB`, `a1`, `a2`, `b1`, `b2`; hierarchy ids are `boss`, `leadA`,
`leadB`, `h1`–`h4`. Link-chart ids are `A`, `call`, `B`, `place`, `C`, `Y`.

Icon keys: `person`, `people`, `signal`, `globe`, `image`, `place`, `sensor`, `search`, `lock`, `openLock`, `key`,
`clock`, `target`, `process`, `lamp`, `mail`; unknown keys use the document symbol.

## Review and verification

- `scenes/_assets-intel.js`: `explain: true`, 24 fps, `duration: 23/24`. One selected state per frame.
- `assets/intel/showcase.json`: the exact sequential frame/label index for Claude's still review.
- `FACTS-INTEL.md`: factual basis, all teaching simplifications, fictional examples and source-verification limits.
- `scripts/check_intel.js`: dependency-free Node check; never creates a browser or canvas raster.
  Run from this folder with a **new** receipt name, e.g. `node scripts/check_intel.js assets/intel/check-review.json`.
  It refuses to overwrite a receipt. It loads the real manifest and real kit, checks API calls/finite geometry,
  Canvas save/restore balance, p/t/labels states, call-sequence determinism, cipher arithmetic and manifest/frame
  agreement. Estimated text bounds are advisory, not font or pixel measurements.

The initial failed receipt is retained as `assets/intel/check-initial.json`: the text helper's fifth-argument
overload was missing in two pieces. `check-layout-1.json` passed runtime checks and flagged three long captions,
subsequently shortened. `check-layout-2.json` adds non-default states, malformed-record fallbacks and calls through
the real renderer against a simulated context: 28 check groups, 1,372 draw cases, no exceptions and no estimated
text bounds/overlap advisories. The final receipt is `assets/intel/check-final.json`, including hashes of the
loaded inputs, checker and documentation. Command determinism is not a substitute for pixel determinism.

**Every asset is implemented and included in the offline checks. Every asset still needs rendered visual review.**
Nothing here claims watched playback, exact font fit, pixel determinism, or artistic acceptance. Particular review
targets: alphabet-ring spacing; Enigma forward/return separation; graph leader/edge crossings; timeline connectors;
all notes at native 36 px. Custom text may overflow even when valid. No known default-state runtime exception
remained after the final checks. Load order and a real Canvas2D context are required.

No kit change was needed, so there is no `KIT-REQUESTS.md` request.

## Space and preservation

Planned peak additional disk use: **16 MiB**, including source, records and local check receipts; no workspace copy,
staging tree, cache, installation or render output. Pre-write free C: was **310,041,550,848 bytes**; projected free
after this bound was **310,024,773,632**, above the **53,687,091,200-byte** reserve. No deletion was performed.
The Workflow space helper was not present inside this folder; the instruction to work only here precluded using
its external location. A local read-only `shutil.disk_usage('.')` reserve check was used instead.


<!-- parts-d -->
## Parts

All 18 APIs in this pack are covered by the group D retrofit. The cycle uses step-1 through step-6. Cell panels cell-A/cell-B own their contained nodes, internal links and captions; custom graph nodes/edges may carry a parent field. Exhibit steps own their artwork and captions.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.intelCycle.draw(ctx, V, {p:1, parts:{'step-2':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/intel/parts.json) and [review scene](../../scenes/_parts-intel.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `intelCycle:step-2`, `intelCells:cell-A`, `intelCaesar:wheel`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
