# How we crack lost writing: reusable explainer assets

Six simple diagrams, one shared helper and six showcase stills. This pack covers Linear A, Linear B, the Rosetta Stone, AI work on ancient texts, the Voynich manuscript and constructed languages.

## Files and loading

- `explain/pieces/decipher/_helpers.js`: pack-local drawing helpers, loaded first.
- `explain/pieces/decipher/linear-a.js`: `EXPLAIN.decLinearA`.
- `explain/pieces/decipher/linear-b.js`: `EXPLAIN.decLinearB`.
- `explain/pieces/decipher/rosetta.js`: `EXPLAIN.decRosetta`.
- `explain/pieces/decipher/ai-decipher.js`: `EXPLAIN.decAi`.
- `explain/pieces/decipher/voynich.js`: `EXPLAIN.decVoynich`.
- `explain/pieces/decipher/conlang.js`: `EXPLAIN.decConlang`.
- `scenes/_assets-decipher.js` and `assets/decipher/showcase.json`: matched contact-sheet frames 0-5.
- `FACTS-DECIPHER.md`: fixed claim ledger, bibliography, examples and explicit simplifications.

## Shared calling convention

```js
EXPLAIN.decLinearA.draw(ctx, {ox:0, oy:0, s:1}, {p:1, t:0, alpha:1, labels:true, highlight:"tablet"});
```

| Option | Meaning |
|---|---|
| p | Build opacity from 0 to 1, default 1; zero paints nothing unless a part is independently built. The Linear B grid reveals its values in the order of the guesses. |
| t | Finite seconds, default zero; these diagrams retain the same state at every time. |
| alpha | Overall opacity from 0 to 1, default 1. |
| labels | False hides titles and explanatory notes; depicted names, numbers, status and process labels remain. A list behaves as true. |
| highlight | Part ID, zero-based semantic index or intensity map; the parts API also supports independent transforms and highlights. |

Each piece is an IIFE registered in EXPLAIN and EXPLAIN.pieces through parts.attach. Named parts own every painted command, and highlights change their paint commands. The default view is identity. Drawings use the 1280 x 720 design frame, FLAT.C Night lab palette and text of at least 36 design pixels. There is no background, external asset, unseeded randomness or live service in a piece.

## Pieces and named parts

### 1. decLinearA

A schematic Crete outline marks Most Linear A finds beside the four other geographic labels. The date bar reads c. 1800-1450 BCE. Approximate count tiles retain about 1,400 documents, about 7,500 characters, about 180 simple signs, 164 complex signs and 30 fractions, with about 6,000 Linear B documents for comparison. The fictional tablet adds 10, 5 and 7 to ku-ro 22. Repeated schematic signs illustrate borrowed Linear B values and Minoan words with no known match. Too little text, No bilingual and Unknown language accompany the visible Not deciphered status.

Named semantic parts: `find-map`, `date`, `counts`, `tablet`, `borrowed-values`, `reasons`. Also `title` and `limits`.

The map and timeline compress the evidence. Counts vary, dates are approximate, signs are not copied and the tablet is invented. Borrowed values remain a working assumption. Basis: D001-D024.

### 2. decLinearB

Kober's bu-o-no / bu-o-na comparison links the final syllables through their shared n-. A reduced grid has five consonant rows and three vowel columns, revealing a, mi, ni, so, no and ko. The place-name guesses are a-mi-ni-so, Amnisos, and ko-no-so, Knossos. The timeline retains 1948, 1950, Feb 1952, 1 Jul 1952 and 1953. A schematic PY Ta 641 carries ti-ri-po-de, a three-legged vessel and 2. The Linear A card states no trios and no known language.

Named semantic parts: `kober`, `grid`, `place-names`, `timeline`, `tripod-tablet`, `linear-a-limit`. Also `title` and `limits`.

Only a few contributors and steps appear. The grid uses Latin syllables instead of actual script signs; it is not Ventris's original grid. Basis: D025-D049.

### 3. decRosetta

Rosetta Stone, 196 BC has Hieroglyphic, Demotic and Greek bands joined as the Same decree. The Ptolemy cartouche belongs to the Rosetta Stone, and Cleopatra to the Philae obelisk. Four shared positions carry p, t, o and l. The timeline retains 196 BC decree, 1799 found, 1802 British Museum, 1815 Philae obelisk found, 1819 Young reads royal names, 1822 Champollion's Lettre and 1824 Précis.

Named semantic parts: `stone`, `ptolemy`, `cleopatra`, `shared-sounds`, `timeline`. Also `title` and `limits`.

The slab and cartouches are schematic. The band order, outline and signs do not reproduce the artifact. Only the royal-name step is illustrated, and the shared sounds show an idea rather than the historical working. Basis: D050-D071.

### 4. decAi

Four boxes separate known answers tested again, known languages with damaged text, known languages with hidden text and an unknown script. Ugaritic and Linear B accompany 67.3% of cognates for Linear B. Ithaca's Greek restoration figures retain 62% alone and historians 25% to 72%; Aeneas is labelled Latin. A rolled scroll represents the Vesuvius Challenge, Greek, AD 79. Linear A retains No accepted decipherment (Dec 2026) and Claims reported, not confirmed. An invented inscription has three missing letters with ghosted suggestions.

Named semantic parts: `known-answer`, `damaged-text`, `hidden-text`, `unknown-script`, `inscription`. Also `title`.

The grouping separates kinds of work rather than ranking their accuracy figures, which measure different things. The damaged line is neither Greek nor Latin. Basis: D072-D092.

### 5. decVoynich

Beinecke MS 408 is a schematic codex with invented writing labelled script (not copied). Six tabs are Plants, Stars, Bathing figures, Medallions, Herbs and jars, and Starred text. The parchment card retains early 15th century, radiocarbon 1404-1438, and Ink not dated. Hoax?, Cipher? and Unknown language? each carry Hypothesis. Claimed solutions is stamped Not accepted.

Named semantic parts: `codex`, `section-tabs`, `parchment-date`, `hypotheses`, `claimed-solutions`. Also `title` and `limits`.

The drawing does not reproduce the manuscript or rank the hypotheses. The parchment date does not date the ink or resolve the script. Basis: D093-D112.

### 6. decConlang

Sounds, Writing, Grammar and Words build Velan (fictional): t, r, n, a, i, o; three invented letters; -o one, -i many; taro stone and tari stones. A scale spans A priori (Solresol) and A posteriori (Esperanto). The four cards retain Klingon, Marc Okrand, dictionary 1985; Dothraki, David J. Peterson, 2009; Esperanto, L. L. Zamenhof, 1887; and Elvish (Quenya, Sindarin), J. R. R. Tolkien. A mirror strip pairs Sounds with Linear B values, Writing with 87 signs = syllabary, Grammar with Kober's triplets, and Words with ku-ro = total.

Named semantic parts: `sounds`, `writing`, `grammar`, `words`, `language-examples`, `decipherment-mirror`. Also `title`.

Velan, its letters, rule and words are invented. A usable language needs far more sounds, rules and vocabulary. Basis: D113-D139.

## Numeric and animation contract

- Build progress controls opacity; Linear B's grid reveals a, mi, ni, so, no and ko in that order. This is presentation progress, not elapsed historical time.
- Linear A's counts remain approximate. Its invented accounting entries sum to 22.
- Linear B's five by three grid contains only the six named values. Its tablet retains the numeral 2.
- Rosetta dates are arranged as labelled steps, not a proportional elapsed-time scale.
- The AI figures describe separate tasks, not comparable accuracy measures. Three inscription positions receive ghosted invented letters.
- Voynich's 1404-1438 range dates parchment, not ink. The three hypotheses have equal visual treatment.
- Velan's six sounds, three invented letters and singular/plural rule are a miniature example. The four real-language cards preserve the ledger's dates and names.
- Each state is a pure function of its options; colors group parts and show attention, not certainty, language families or measured quantities.

## Evidence and limits

The fixed fact ledger supplies every claim and invented example. Its bibliography and general conventions occupy lines 5-55. Each piece header cites its own row range and bibliographic abbreviations. Geometry and command checks do not establish browser appearance or artistic acceptance.

Regenerate the index with `node --expose-internals tools/check_camera_node.mjs --build-library`. These pieces power the lost-writing pages of the explain encyclopedia, which fits one view across each drawing and checks labelled frames at phone width.
