# Lingo asset pack

Eight reusable Canvas 2D pieces, built in this folder on 26 November 2026. All are implemented and registered; **visual review is pending for every piece**. No browser, network, install, narration, audio or video was used or created. `FACTS-LINGO.md` records the teaching content and its limits.

## Files and entry points

| File under `explain/pieces/lingo/` | Public entry point | Review frames | State / scope |
|---|---|---|---|
| `_helpers.js` | `EXPLAIN.lingo` | shared | Pack-only helpers using the existing FLAT kit |
| `language-families.js` | `EXPLAIN.languageFamilies.draw(ctx, V, o)` | 0–1 | Family forest and Indo-European branches implemented; schematic, selected examples |
| `writing-systems.js` | `EXPLAIN.writingSystems.draw(ctx, V, o)` | 2–3 | All five requested types implemented; native glyph rendering unverified |
| `building-words.js` | `EXPLAIN.buildingWords.draw(ctx, V, o)` | 4–5 | Morphemes, compounding and inflection implemented |
| `sounds.js` | `EXPLAIN.sounds.draw(ctx, V, o)` | 6–7 | 28 IPA vowel symbols and a selected consonant grid implemented; no pronunciation audio |
| `word-order.js` | `EXPLAIN.wordOrder.draw(ctx, V, o)` | 8–9 | Six orders, no-dominant category, shares and movable roles implemented |
| `memory.js` | `EXPLAIN.memory.draw(ctx, V, o)` | 10–11 | Illustrative forgetting curve and widening review intervals implemented |
| `input-practice.js` | `EXPLAIN.inputPractice.draw(ctx, V, o)` | 12–13 | Input/output/feedback loop and explicitly marked input hypothesis implemented |
| `cognates.js` | `EXPLAIN.cognates.draw(ctx, V, o)` | 14–15 | Four-language inherited cognates and three false-friend pairs implemented |

`explain/_manifest.js` appends the helpers, then all eight pieces, after the existing entries. Each piece registers both `EXPLAIN.<name>` and `EXPLAIN.pieces.<name>`. No change to `flat.js`, `film.js`, or the six original pieces; their pre-edit SHA-256 hashes are checked by `scripts/check_lingo.cjs`. No kit changes were needed.

`scenes/_assets-lingo.js` is an independent-still review page, like `_explain-pieces.js`; `assets/lingo/showcase.json` gives the matching frame labels. The scene uses `explain: true`, `fps: 24`, `duration: 16 / 24`. Each frame holds `p:1`, `labels:true`, and an explicit meaningful state at local `t:2.4`. Its short duration is a still catalogue convention, not a proposed video.

## Shared drawing contract

```js
const V = { ox: 0, oy: 0, s: 1 }; // 1280 × 720 local coordinates
FLAT.ground(ctx, 1280, 720, t, {});
EXPLAIN.sounds.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.6),
  t,
  highlight: ['i', 'u'],
  labels: true,
  alpha: 1
});
```

- `V` maps local coordinates by `screen = origin + local * s`. Omit it or pass `null` for the identity view. `FLAT.view(640,360,1)` also produces that view. Nonpositive scales draw nothing. A reduced view reduces text too; use scale 1 for the specified label readability.
- `p` defaults to 1, clamped to 0–1. Zero draws nothing. Groups build in a stagger with FLAT easing and a slight overshoot; lines draw on; labels use FLAT labels and callouts.
- `t` is time in seconds, default 0. It drives annotation breathing, selected glows and the practice cue. It does not change classifications, data values or word meanings. All drawings are functions of their arguments; seeking backward does not carry animation state.
- `highlight` is an ID string, an array of ID strings, or an object mapping IDs to strengths in 0–1. Unknown IDs do nothing. Explicit ID lists are available in the exported libraries below.
- `labels:false` hides titles, detail/explanation callouts, note legends and notes; content names, card bodies, axes and real colour keys stay. Intrinsic word forms, writing-system glyphs and IPA symbols remain visible; the share chart retains bars. This lets another scene supply labels. Explanatory caveats must be supplied by that scene when teaching from a label-free piece.
- `alpha` defaults to 1. Pieces preserve the caller's Canvas state, multiply its opacity, and draw no background. The host supplies ground and optional vignette.
- Baseline text is 36 px or larger; titles and symbols are larger. No font downloads. The kit's Bahnschrift/Segoe UI stack and browser fallback handle the symbols if the needed local fonts exist.
- Custom data must follow the documented schemas. Lists are capped/paged and invalid primary records are filtered, but this is not a general schema validator or automatic text-layout system. Keep replacements within the shown lengths, provide strings and finite numbers, and visually review dense/long replacements. No arbitrary tree layout or rich text engine is implied.

## Options and reusable libraries

### Language families

`mode:'families'` (default) or `'indoEuropean'`; `page:0` (10 groups per page); `data` replaces the selected library.

```js
EXPLAIN.languageFamilies.draw(ctx, V, {
  mode: 'families', page: 0, p, t,
  data: [{id:'group', label:'Parent group', examples:['Example A','Example B']}]
});
```

Exports `families` (14 selected families, with two examples each) and `indoEuropean` (10 major branches). Ten groups appear on the first forest page; page 1 adds Japonic, Koreanic, Uto-Aztecan and Pama-Nyungan. Two examples per group are shown. The Indo-European mode adds a common root for those branches; forest mode leaves families disconnected. `label:'Italic > Romance'` explicitly shows that the two examples belong to Romance within Italic. Highlight IDs include `indoEuropean`, `sinoTibetan`, `germanic`, `indoIranian`; all IDs are in the exported arrays.

Can show shallow classifications and selectable branches. Cannot show all languages, borrowings, contact networks, date-calibrated descent, speaker counts, or a proven universal language ancestor. Internal levels are compressed; spatial order carries no ranking.

### Writing systems

`page:0` shows alphabet, abjad, abugida; `page:1` shows syllabary and logographic. Exports `systems`. IDs: `alphabet`, `abjad`, `abugida`, `syllabary`, `logographic`.

Custom `data:[{id,label,script,glyph,reading,lines:[line1,line2],rtl?}]` uses three rows per page. Arabic uses a single intact RTL text run for contextual shaping; Devanagari is also an intact string. `ka → ki` is transliteration, not IPA. The Arabic reading is explicitly one example.

Can compare representative sound/morpheme-to-sign mappings. Cannot cover a script's complete spelling rules, historical development, calligraphy or all mixed systems. Inspect native glyphs, shaping and diacritics in the actual browser before acceptance.

### Building words

`mode:'morphemes'` (default) or `'processes'`; `join:0..1` controls convergence and the result reveal independently of `p`. Exported `word` and `processes` are the default examples.

- `word:{parts:[{id,text,role,gloss}],result,note}`: at most three parts. Default `un-`, `help`, `-ful`; result `unhelpful`; annotation shows `un- + [help + -ful]`.
- `processes:[{id,label,left,right,result,note}]`: at most two rows. Defaults `compound` and `inflection`: snow + ball → snowball; cat + -s → cats.
- Highlight IDs: `prefix`, `root`, `suffix`, `compound`, `inflection`.

Can show concatenation, derivation and these inflection/compound examples. Cannot analyze arbitrary words or demonstrate nonconcatenative morphology, allomorphy, stress or irregular plurals. Hyphens on the affix tiles are notation, not characters in `unhelpful` or `cats`.

### Sounds

`mode:'vowels'` (default) or `'consonants'`. Exports `vowels`, `columns`, `rows`.

- Vowel highlight IDs are the symbols themselves, e.g. `['i','u','a']`. Custom `vowels:[{id,symbol,x,y}]` uses explicit coordinates in the same diagram.
- The vowel chart includes all 28 symbols on the standard standalone IPA vowel diagram, with conventional pairs and singletons. It is a reference diagram, not any one language's phoneme inventory or an anatomical image.
- The consonant grid selects five places and three manners. Highlight `row:column`, e.g. `stop:alveolar`, `nasal:velar`. Custom `columns:[{id,lines:[line1,line2]}]` and `rows:[{id,label,cells:[...]}]` are capped at five columns and three rows. Place headers correspond to columns; manners to rows.
- Blank consonant cells mean omitted from this selection, not articulatorily impossible. The drawn pairs are voiceless then voiced; single nasals are voiced, and the single glottal stop/fricative are voiceless.

Cannot demonstrate tongue/lip movement, acoustic formants, dialect-specific targets, nonpulmonic consonants, all manners/places, diacritics or actual pronunciation. The consonant page is the deliberately simpler version of the requested broad inventory.

### Word order

`mode:'shares'` (default) or `'roles'`; exports `orders` (category ID, example language, sample count).

- Shares: `data:[{id,language,count}]` (at most seven rows), `denominator`, `source` subtitle. Default denominator is sum of displayed counts; explicit denominator cannot be smaller than that sum. The defaults are WALS 81A's seven counts, summing to 1,377. Text reports one decimal; bar lengths use one linear scale relative to the maximum count. Default highlights use order IDs, including `No dominant`.
- When supplying custom share data, supply a matching `source` to replace the WALS subtitle. Keep the seven-category semantics if retaining the built-in no-dominant callout.
- Roles: `roles:['SVO','SOV','VSO']` (at most three of the six permutations), `tokens:{S:'Maya',V:'eats',O:'rice'}`, optional `from:'SVO'`, `move:0..1`. Tokens keep their S/V/O identity as positions interpolate. Without `from`, each row starts at its own target order. Set `move:1` for a settled comparison; during swaps the diagram is a transition, not a sentence.

Can compare a fixed historical language sample and demonstrate role permutations. Cannot estimate speaker percentages, current world-language proportions, all word-order constructions, translation, or a language's full grammar. “No dominant” does not mean random order or absence of grammar.

### Memory

`mode:'forgetting'` (default) or `'spacing'`; exports `curve(age,scale)`, `schedule(times)`, `reviewTimes`, `strengths`.

- Forgetting: `decayScale:1.6`; `endDay:8` by default, but x is **arbitrary units** in this mode, not measured days. `curve = exp(-max(0,age)/scale)`, with scale bounded positive. Highlight `curve`.
- Spacing: `reviewTimes:[0,1,3,7,15]`, `strengths:[1,2,4,8,12]`, `endDay:16`, `day:7`. The initial study is day 0; subsequent reviews have gaps 1, 2, 4 and 8 days. `schedule` adds zero, removes invalid/negative/duplicate times, sorts, and caps at eight events. Strengths correspond to the sorted events, with positive fallback scales. Horizontal spacing is linear in days, not equally spaced event boxes.
- `day` emphasizes an event within 0.3 day; `highlight:'review:3'` explicitly emphasizes the fourth event (day 7 in defaults). `t` adds a subtle pulse. No learner history or scheduling algorithm is maintained.

The curves are mathematical illustrations: instant return to the top after review and slower subsequent decay are assumptions. Ebbinghaus measured relearning savings; no exact retention percentage or universal curve is asserted. Cannot predict a learner's recall or prescribe optimal intervals. Close custom review times can crowd labels and should be reviewed.

### Input and practice

Exports `nodes`. IDs: `input`, `output`, `feedback`. `phase:0..1` optionally holds a cue around the loop; otherwise `t` advances it over a nine-second decorative cycle. `nodes:[{id,label,lines:[...]}]` replaces at most three node contents; `theory:[line1,line2]` replaces the theory caption. Positions are fixed to a triangle.

The default captions explicitly name **Krashen's input hypothesis** and `i + 1`. The surrounding loop also includes output and interaction research; it is not presented as Krashen's theory alone. Can illustrate practice relationships and clarification/revision. Cannot measure “+1,” guarantee acquisition, or model a complete learning process. Arrow speed has no pedagogical or neural time scale.

### Cognates and false friends

`mode:'cognates'` (default) or `'falseFriends'`; exports `family` and `pairs`.

- `family:[{id,language,word}]` (at most four), `ancestor:'Shared inherited origin'`, `meaning:'mother'`. Default language IDs: `en`, `es`, `fr`, `de`. The common node represents an omitted ancestral form; branches have no arrowheads, so they do not suggest modern languages borrowing these words from one another.
- `pairs:[{id,left,leftMeaning,right,rightMeaning,language}]` (at most three). Default IDs: `actual`, `library`, `gift`. The left column is English; `language` identifies the right column. Preserve case, especially German `Gift`.

Can show inherited relationships and misleading similarities across these four languages. Cannot decide etymology from spelling, list every sense, or imply that false friends must be unrelated historically. The `≠` compares selected meanings, not ancestry or all possible uses.

## Verification and review handoff

Run the local, dependency-free check with `node scripts/check_lingo.cjs`. It loads the real manifest and FLAT APIs in Node, executes all 16 scene frames and partial-build/mode/label/opacity/custom-data cases against a strict Canvas double, checks finite geometry and save/restore balance, compares drawing commands after out-of-order seeking, checks the 28-symbol inventory and 1,377-language sum, and verifies the eight protected file hashes.

This does **not** render pixels, verify a real font's text metrics, prove playback, or establish artistic acceptance. Its estimated text-bound/overlap checks are only an early layout screen. The result is recorded separately under `assets/lingo/`; visual review remains pending. In particular inspect Arabic shaping, Devanagari vowel-mark positioning, CJK/IPA glyph coverage, the dense family and vowel pages, and any custom content.

For Claude's authorized rendering environment, the existing still command is below, supplied as a handoff and **not executed here**:

```powershell
python -I scripts/render.py stills _assets-lingo assets/lingo/review-r1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
```

That script also synchronizes `explain/_films.js`; review its behavior before using it in another workspace. Keep review output and subsequent fixes separate. No rendered result has yet been shown or accepted.

## Storage record

Before writing: C: free **308,804,374,528 bytes**. Planned peak additional use: **8,388,608 bytes (8 MiB)** for source, records and small verification receipts; no bulk copy, staging tree, install, raster render or cache build. Projected free: **308,795,985,920 bytes**, above the required **53,687,091,200-byte** reserve.

The current instruction restricts work to this folder. Workflow's external `space_guard.py` was therefore not accessed; an in-folder PowerShell/.NET free-space check enforced the same reserve and this explicit bound before writes. No backups or source deletions were performed. Post-work size/free-space measurements are recorded in `assets/lingo/storage-check.json`.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. Language/family, word-role, phoneme and writing-system IDs follow the authored data. Consonant cells are children of their row. Memory reviews use review-day-<day>; whole word-order rows carry S/V/O children.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.wordOrder.draw(ctx, V, {p:1, parts:{'SOV':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/lingo/parts.json) and [review scene](../../scenes/_parts-lingo.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `wordOrder:SOV`, `sounds:i`, `buildingWords:prefix`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.


## What was the Great Vowel Shift?

`EXPLAIN.greatVowelShift.draw(ctx, V, options)` adds one 16-second Transformation, using the shared page kit and motion component directly. It reads vowel reference positions from `EXPLAIN.sounds.vowels` through one uniform chart transform. Frames 16, 17 and 18 are the finished, opening and halfway states; existing frames keep their order.

| Parts | Meaning |
|---|---|
| title, stage, note | Standard annotations; hidden with labels:false |
| date | Approximate period, then today; stays in place |
| chart, guide-close, guide-close-mid, guide-open-mid, guide-open | Reference trapezoid and four row guides |
| front, back, row-close, row-close-mid, row-open-mid, row-open | Orientation and reference height terms |
| bite, meet, meat, name, boat, boot, house with -sound, -ipa, -word, -attachment, -ghost suffixes | Retained vowel shapes, IPA, unchanged spellings, short attachments and dashed 1400 rings |

A film scene can seek p or phase from 0 to 1, highlight a named word or sound, or isolate the chart. It must supply the ground and, with labels:false, its own schematic and chronology caveats. Two-part sounds use thin arrows from separate start circles to clear arrowheads at their end qualities, stopping at the rim when another token occupies the end. IPA and unchanged words stay beside each start; the first two starts straddle mid-central, and the modern starts separate open-front bite from open-central house. The same close-front spot holds meet and meat after their late merger. Seven dim dashed rings mark the 1400 positions from the opening, underneath the sound tokens; a later token covers an occupied ring. No pronunciation audio is generated. Endpoints are General American; the order is a teaching sequence and the dates are approximate, not a settled causal account.


## Where did the alphabet come from?

`EXPLAIN.lingoAlphabetOrigin.draw(ctx, V, options)` adds one 16-second Transformation through the shared page kit, shared transformation clock and contour morphs. Frames 19, 20 and 21 are the finished, opening and halfway states; frames 0-18 keep their order and commands.

| Parts | Meaning |
|---|---|
| title, stage, note | Standard annotations, hidden with labels:false |
| glyph | Three retained thick strokes with eyes and nostrils that merge into the strokes, from schematic ox head to Latin A |
| sign-name | 44 px whole name; full-size initial sound selected with a box and 8 px underline |
| sound, sound-kind, sound-explanation | Picture meaning, then consonant ʔ, then vowel a; explicit Etruscan passage |
| stage-line | Common baseline for the five historical slots |
| shape-egypt, shape-early, shape-phoenician, shape-greek, shape-latin | Persistent small schematic reference forms |
| name-egypt, name-early, name-phoenician, name-greek, name-latin | Aligned stage names |
| date-early, late-date, date-phoenician, date-greek | Qualified dates and the disputed late alternative |

A film scene may seek p or phase, highlight a named shape or sound, or isolate the glyph. Supply the ground and retain the schematic-shape and debated-date caveats when labels are hidden. Greek reuse is the single coral emphasis; the early and Phoenician sound is always the consonant ʔ. The component's last envelope change contains the Greek, Etruscan and Latin poses; the public stage strip retains five historical slots. Forms and turns are schematic, not facsimiles or exact rotations. No pronunciation audio is generated.


## How does Morse code work?

`EXPLAIN.lingoMorseCode.draw(ctx, V, options)` adds one 16-second Zoom using the shared page kit and direct motion component. Frames 22, 23 and 24 are its finished, opening and halfway states; frames 0-21 retain their order and commands.

| Parts | Meaning |
|---|---|
| title, stage, note | Standard annotations, hidden with labels:false |
| lamp, lamp-stand | Signal light and simple support |
| row-1-cell-1 through row-1-cell-7; row-2-cell-1 through row-2-cell-7 | Two strips of equal time cells |
| row-1-dot, row-1-dash, row-2-dot, row-2-dash | One-unit dot and three-unit dash, identical in both rows |
| row-1-gap, row-2-gap; row-1-gap-name, row-2-gap-name | Exact dark-interval brackets and gap labels |
| row-1-answer, row-2-answer | Question mark, then A or E then T |
| inside-cell-1 through inside-cell-7 | Large equal-time strip |
| inside-dot, inside-dash, inside-lamp | Retained dot, sliding three-cell dash and traveling lamp |
| inside-gap, inside-gap-count, inside-dot-count, inside-dash-count | Edge-to-edge bracket and large unit counts |
| inside-answer | Question mark, then decoded letters under their marks |

A film scene can seek p or phase, highlight the lamp, marks, gaps or answers, and supply its own ground. Preserve the schematic caveat and 0.4-second teaching-unit explanation when hiding annotations. The seven-unit word gap is named only. No audio is generated. The temporary clock edge and cell light are not advertised parts.


## How does braille work?

`EXPLAIN.lingoBraille.draw(ctx, V, options)` uses the shared 16-second page clock and direct Zoom. Showcase frames 25, 26 and 27 show the answer, the opening and the flat place in b. Frames 0 through 24 retain their original commands.

| Parts | Meaning |
|---|---|
| title, stage, note | Question topic, current action and enlarged English example |
| bag-paper, lag-paper | Two strips in reading orientation |
| finger | Translucent fingertip with a nail and a soft lower edge, behind the dots and print |
| bag-b, bag-a, bag-g, lag-l, lag-a, lag-g | Fixed raised dots with a shadow on one side |
| bag-b-print, bag-a-print, bag-g-print, lag-l-print, lag-a-print, lag-g-print | Lowercase print to the right of each cell on a common baseline per strip |
| inside-bag-paper, inside-lag-paper | Enlarged strips that travel past the stationary ring |
| inside-bag, inside-lag | First cells with all six places visible throughout each zoom |
| inside-bag-print, inside-lag-print | Large first letter and smaller ending that scale and travel with the cell |
| comparison | Moving ring, stationary ring and final link from the dashed flat place to the solid ring around the raised dot |

A film scene can supply its own ground, seek by p or phase and highlight the cells, print or comparison. With labels:false the three annotations are hidden and the depicted letters stay. Keep the enlarged, uncontracted English context and the distinction between relief and flat guides. The ring's tour explains position. The finger only encounters dots already on the paper.
