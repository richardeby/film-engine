# Cipher asset pack

Built in `cipher-lab`, 26 November 2026, from `brief.md`. All eight requested topic
groups are implemented as **13 reusable pieces**. This pack contains no narration,
audio, rendered frames, or finished video. Browser rendering and artistic review
are still pending, as required by the brief.

The pack uses the existing FLAT palette, rounded shapes, `ease.back`, stagger,
callouts, arrows and soft signal glows. Existing kit files and pieces were not
edited. Only `explain/_manifest.js` was extended, after its existing entries.

## Files and review

- Pieces and shared helpers: `explain/pieces/cipher/` (14 JS files).
- Registration: appended entries in `explain/_manifest.js`.
- Review scene: `scenes/_assets-cipher.js`.
- Matching frame list: `assets/cipher/showcase.json`.
- Facts, exact vectors and simplifications: `FACTS-CIPHER.md`.
- Local validation: `scripts/check_cipher.js`.
- Check receipts and protected-file hashes: `assets/cipher/`.

Claude can load `index.html?scene=_assets-cipher` through the existing rendering
workflow and inspect frames **0–19**. The scene is `explain: true`, `fps: 24`,
`duration: 20/24`. It is an index of stills, not a sequence to watch as a film.
Each frame uses `p:1`, local `t:2.5`, and an explicit useful selection. Scene
`info().frames` and the JSON frame labels must match exactly; the checker verifies
this. The review scene does not fetch JSON at runtime, so file-URL loading works
the same way as the existing review scene.

| Piece / public API | Frames | Implemented state | Limit of this version |
|---|---:|---|---|
| `substitution` | 0 | General A–Z permutation, Caesar default, letter emphasis | Up to 12 displayed letters; classical teaching only |
| `transposition` | 1 | Any permutation of 1–12 letters, travelling letter | Reference rows remain visible; no columnar-key convention imposed |
| `vigenere` | 2–3 | Exact encrypt/decrypt, full table, enlarged lookup | Dense overview cells are smaller than teaching labels |
| `playfair` | 4–5 | Key square, rectangle, row and column rules, wrapping | One prepared pair; no automatic filler insertion/removal |
| `frequency` | 6 | English reference, actual text counts, custom percentage chart | Frequencies are clues; no automatic decipherment |
| `kasiski` | 7 | Actual matches, gaps, GCD and candidate divisors | Candidate lengths only; first three matches drawn |
| `aesRound` | 8–9 | Exact four-operation round states | Ordinary round only; no full cipher/key schedule |
| `blockModes` | 10 | Exact toy ECB and CBC, equality patterns, chaining | Deliberately insecure 8-bit cipher, not AES |
| `hash` | 11–12 | Real SHA-256 avalanche plus one-way schematic | Teaching implementation, not a security library |
| `diffieHellman` | 13–14 | Paint analogy and exact modular exchange | Tiny numbers; no authentication protocol |
| `rsa` | 15–16 | Correct key arithmetic, encrypt and decrypt | Raw textbook RSA; no encoding, padding or secure key sizes |
| `signature` | 17–18 | Sign/verify flow and unchanged/tampered branches | Conceptual outcomes; no signature algorithm is executed |
| `steganography` | 19 | Real LSB embedding/extraction of one ASCII byte | Enlarged swatches; no image file codec |

All rows are implemented and included in local numerical/draw-call checks. None
has been visually accepted or observed in browser playback in this task.

## Shared calling convention

```js
EXPLAIN.substitution.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
  p: FLAT.seg(t, 0, 1.4),
  t,
  labels: true,
  highlight: 1,
  text: 'ATTACK',
  shift: 3
});
```

Every piece is an IIFE registering both `EXPLAIN.<name>` and
`EXPLAIN.pieces.<name>`, with a documented header. The helpers register
`EXPLAIN.cipherKit`, not a separate visual asset. Manifest order is important:
`FLAT`, `film.js`, existing pieces, `_helpers.js`, then this pack. Kasiski uses
Vigenere's encrypt function for its constructed default example.

- `draw(ctx, V, o={})` draws into an existing Canvas2D context, without clearing
  it. Coordinates are local 1280×720 pixels, with origin at top left. `V` defaults
  to `{ox:0,oy:0,s:1}`. For FLAT views, `FLAT.view(640,360,1)` is the full-frame
  equivalent. Scaling the whole piece also scales its type; use full size for
  reading the teaching labels.
- `p`: build, 0–1, default 1. `p:0` draws nothing. Elements build with staggered
  easing and slight overshoot. Do not pass an eased value above 1 expecting extra
  overshoot; the shared helper clamps it.
- `t`: seconds, default 0. Deterministic secondary motion, arrow sparks, highlight
  cycling. There are no timers, frame-history-dependent state, asynchronous
  digests or uncontrolled random calls. Explicit selections hold the main
  teaching moment while secondary motion continues.
- `alpha`: opacity, 0–1, default 1. Context save/restore is balanced.
- `labels`: default true; false hides titles, detached captions, detail/explanation callouts and note legends; axes and real colour keys remain. Data glyphs, bytes, messages, and operation names inside tiles remain.
- `highlight`: zero-based selected index, clamped to the piece's valid range.
  Details vary below. Where omitted, most pieces choose from `t`; the default
  frequency chart holds E so the initial example is useful.
- All instructional text is 36 px or larger at native size. The complete tabula
  recta is an explicitly dense data overview (15 px cells, 17 px index letters),
  with the actual selected operation repeated at 36–40 px alongside it.
- `make`, `chart`, `round`, `model`, `compare`, `exchange`, `calculate`, `example`
  and `encode` return an object with `error` on invalid inputs. Drawers show
  `Input needs attention` with a brief reason instead of throwing for these
  invalid inputs. View limits can be smaller than math/data API limits.
- Long variable text is bounded; Vigenere rows, hash inputs, signature messages
  and custom chart labels also check the actual canvas text measurement. Text
  that cannot fit at the documented size produces a view error. Labels disabled
  also disables error labels; inspect the model's `error` when using custom data.
- Low-level `vigenere.encrypt/decrypt`, `cipherKit.modPow/inverse` deliberately
  throw on invalid mathematical arguments. Their piece-level wrappers catch
  these errors. Use the model APIs when validating external input.

The pack does not draw a background inside each piece. A scene should call
`FLAT.ground(...)` first, as the review scene does. Colours denote diagram roles,
not physical cryptographic properties. Pixel swatches are the one necessary
exception: they use the actual RGB values being taught.

## Per-piece options and data APIs

**Substitution — `substitution.js`**

`EXPLAIN.substitution.make({text='ATTACK',shift=3,alphabet})` returns normalized
`text`, `cipher`, `alphabet`, `shift`, `caesar`. `alphabet`, if provided, is the
26-letter output permutation for A through Z and overrides the shift mapping.
`shift` wraps modulo 26. Input text is uppercased and non-A–Z characters removed.
Drawing shows up to 12 letters. `highlight` selects a plaintext position.
Default: `ATTACK → DWWDFN`. This depicts a fixed monoalphabetic substitution,
not the security of a modern cipher.

**Transposition — `transposition.js`**

`make({text='SECRET',order=[2,0,4,1,5,3]})` returns normalized `text`, `order`,
`cipher`. `order[j]` is the input index used at output index j; it must be a
complete permutation. For a non-six-letter message with no supplied order,
the default is reversal. The view uses 1-based position labels. `highlight`
selects an output index. `move:0..1` moves one reference copy from its input to
output position; if omitted it loops every four seconds. Source and destination
rows remain as references, not extra cryptographic letters.

**Vigenere — `vigenere.js`**

`make({text='ATTACKATDAWN',key='LEMON'})` returns `text`, `key`, `repeated`,
`cipher`. `encrypt(text,key)` and `decrypt(text,key)` return A–Z strings.
Keys must normalize to at least one letter. `highlight` is a message position;
the key chooses the table row, plaintext chooses the column. Drawing is limited
to 18 message letters / 12 key letters and the measured width of the right
panel; use shorter excerpts if needed. Table data remains complete (26×26).

**Playfair — `playfair.js`**

`square(key)` builds the 25-letter square. `make({key='MONARCHY',pair='HI'})`
returns `square`, normalized `key`, `pair`, `pos`, `out`, `rule`, `cipher`.
`pos/out` are `[row,column]` pairs, zero-based. I/J merge. `highlight:0|1`
selects which input-to-output arrow is drawn. The view uses keys up to 12
normalized letters. It supports all three encryption rules; the showcase
selects rectangle and row-wrap examples. Column wrap (`UM → MC`) is also
checked locally. Callers prepare digraphs and disambiguate fillers. A repeated
pair is rejected, not silently rewritten. Decryption is not implemented.

**Frequency — `frequency.js`**

`chart({})` returns the 26 English reference categories. `chart({text})` counts
A–Z letters and divides by their total. `chart({data:[{label,value},...]})`
accepts 1–26 custom categories with one- or two-character labels and percentages
0–100. Custom percentages are used as supplied; they are not normalized or
claimed to describe English. Labels must fit the available bar spacing.
Returned fields: `data`, `kind`, `count`. `highlight` is a bar index. The axis
always starts at zero and rises to at least 15%, rounded up in steps of five.
No replacement guess is asserted from a single peak.

**Kasiski — `kasiski.js`**

`examine(ciphertext,gram='LXF')` returns normalized `text`, `gram`, zero-based
`positions`, adjacent `gaps`, `gcd`, `factors` (divisors >=2). Up to 4096 letters;
groups of 2–6 letters; overlapping matches included. `make(o)` also supplies the
constructed default. `highlight` selects among the first three visible matches.
The GCD uses all matches, even if only three are displayed. A long factor list
is explicitly abbreviated with `...`; the model returns the complete list.
Period 1 (a single shift) remains possible; this view lists divisors >=2 to focus
on repeated-key Vigenere. No unique period or recovered key is claimed.

**AES round — `aes-round.js`**

`round({input,roundKey})` accepts 16-byte arrays or exactly 32 hex digits. Data
uses AES column-major indexing: `index=4*column+row`. Returns `input`, `key`,
`states:[subBytes,shiftRows,mixColumns,addRoundKey]`. `step:0..3` chooses the
emphasized operation; otherwise it advances every two seconds. `highlight:0..15`
chooses a byte, a ShiftRows row, or a MixColumns column. All four output states
remain visible. The default input is the FIPS AES-128 example after initial key
addition, with its first round key. The drawer is a schematic comparison of
exact stages, not a physical account of implementation timing. The input state
and round key are exposed in the data API but not drawn as additional grids.

**Block modes — `block-modes.js`**

`model({blocks=[65,65,66,65,66,65],iv=23})` returns `blocks`, `iv`, `ecb`, `cbc`,
`mixed` (the CBC XOR inputs). Supports 2–6 unsigned bytes. `encrypt(x)` is the
toy permutation `(197*x+123) mod 256`. `highlight` selects a block in all rows.
Each block's eight marks encode its byte, so equal blocks visibly repeat.
CBC links indicate use of preceding ciphertext; the caption explains the XOR
before encryption. This is a solid small schematic rather than an encrypted
photograph or a full AES mode implementation. It does not claim CBC prevents
all repeated ciphertext values or provides authentication.

**Hashes — `hash.js`**

`compare({a='cat',b='bat'})` returns exact UTF-8 inputs, `ha`, `hb`, and changed
bit count. `sha256(text)` is also exposed. The model limits each message to 4096
JavaScript string units; the view limits input captions to 20 and checks width.
`mode:'avalanche'` (default) draws both complete 64-hex-digit digests, in four
rows of sixteen, read left to right and top to bottom. A coral mark means that
hex digit changed, not that all four of its bits changed. `highlight:0..63`
selects a digit. `mode:'oneWay'` draws a generic forward mapping, blocked reverse
arrow, and the warning that guesses remain testable. The cryptographic
calculation is synchronous and deterministic; Web Crypto permissions are not
needed. This educational implementation is not intended for security use.

**Diffie-Hellman — `diffie-hellman.js`**

`exchange({modulus=23,base=5,a=6,b=15})` returns `p,g,a,b,A,B,left,right`.
The modulus must be prime, 5–997; base 2..p−1; exponents 1..p−2. Arbitrary bases
are not promised to generate the whole multiplicative group. `highlight:0|1|2`
emphasizes public material, exchange, or shared result. Left: symbolic paint
swatches, crossing delivery arrows, and an outer path for each party's own
private paint. Right: exact arithmetic. The mixture uses equal final parts of
public, Alice-private, Bob-private paint; identical final colours are intentional.
Mixing uses palette interpolation, not a physical pigment model. No secure group
selection, random key generation, peer authentication or key derivation is shown.

**RSA — `rsa.js`**

`calculate({primeP=61,primeQ=53,e=17,message=65})` returns
`p,q,n,phi,e,d,m,c,decrypted`. Primes must be distinct odd primes up to 997.
`e` must satisfy `1<e<phi` and `gcd(e,phi)=1`; `message` is an integer in `[0,n)`.
`mode:'encrypt'|'decrypt'` switches the operation and equation. `highlight:0..2`
selects input, exponent operation or output. Modular exponentiation uses BigInt;
there is no unsafe floating-point exponentiation. This is intentionally raw RSA,
not RSA-OAEP, RSA-PSS, or a text encoding scheme.

**Digital signatures — `signature.js`**

`example({message='PAY 10',received})` returns the two labels and `tampered`;
`received` defaults to the original message. Input labels are 1–16 characters
and must fit the tiles at 36 px. `highlight:0|1` selects Sign or Verify. Separate
routes carry the readable message and the original signature. The private key
enters Sign; the public key enters Verify. Different received text chooses the
illustrated failure branch. **No signature bytes are generated or verified.**
This deliberately simpler version explains the workflow, assuming a legitimate
key pair, a valid original signature, an authentic public key, and an alteration
that fails verification. It does not depict signing as encrypting a message.

**Steganography — `steganography.js`**

`encode({character='A',channels=[100,102,104,106,108,110,112,114]})` returns
`character`, `byte`, eight-character `bits`, `before`, `after`, and extracted
`decoded` integer. Character must be one printable ASCII character (32–126).
Channels must be exactly eight bytes. `embed:0..1` determines how many rows have
adopted their new LSBs, default 1. `highlight` selects a swatch. One bit goes into
each red byte, most significant payload bit first. Swatches show `(red,142,184)`;
green/blue stay unchanged. Both binary rows show all eight channel bits. Pixels
are enlarged; the shared caption is a numeric delta claim, not a guarantee of
visual invisibility. Lossless RGB storage is assumed; JPEG, resizing, colour
conversion and palette conversion are not supported.

## Verification and limits

Run `node scripts/check_cipher.js` in this folder. It uses only built-in Node
modules and the repository scripts. It checks known vectors, SHA-256 against
Node crypto, exact modular arithmetic, useful round trips, manifest paths,
registration, all 20 scene frames, partial builds, labels-off, opacity, view
transforms, malformed data, finite geometry, context balance and repeated draw
command equality. It also estimates text bounds and intersections without a
font renderer. A clean result is **not pixel determinism or visual acceptance**.

`check-initial.json` retains the first check result: numerical checks succeeded,
but a frequency-axis label was too close to the left margin. That label was
moved. `check-layout-r2.json` retains the subsequent clean default layout check.
Later results are saved separately; these earlier receipts are not overwritten.
The scene's transposition caption was corrected from a hand-transcribed typo to
the computed result before the later checks.

`protected-files.json` records SHA-256 identities of the kit, six existing pieces,
and original review page during this task; the closeout rechecks them. It is an
identity record, not a backup or a visual-quality claim.

No network, installs, browser, app-control tools, workspace copies or external
writes were used. Planned peak additional storage was bounded at 10 MiB,
including scripts, documents and retained check receipts. The local disk check
reported 309,141,082,112 free bytes before writes, safely above the 53,687,091,200
byte reserve after this bound. The external Workflow helper was not accessed
because the current task confines work to this folder; an in-folder Python
`shutil.disk_usage('.')` assertion checked the same bound and reserve.

**Remaining review:** exact font appearance, actual glyph bounds, leader-line
placement, density of the tabula recta, readability at scene size, and animation
feel. No missing kit methods are known from local execution. Browser loading and
Canvas2D rendering remain unobserved. No kit changes are requested.

## Parts

All 13 pieces implement [EXPLAIN.parts](../../PARTS.md). AES steps own byte cells; pixel rows own original/encoded bytes and their bits. Titles, labels and other paint are owned too. Query the same view, options and state you will draw; optional content may be absent.

```js
const V = {ox: 0, oy: 0, s: 1};
const all = EXPLAIN.parts.list('aesRound', V, {p: 1, t: 2.4});
EXPLAIN.aesRound.draw(ctx, V, {
  p: 0, only: ['shift-rows'],
  parts: {'shift-rows': {p: 1, dx: 120, alpha: 0.8, highlight: 1}}
});
```

Parents carry their children. Use a captured child ID to isolate a row, label or component; `except` on a parent also excludes its children. Source-specific highlight values still work. No `parts.clip` fallback is used.

[Review scene](../../scenes/_parts-cipher.js) and [nine-frame list](../../assets/cipher/parts.json) show three pieces outlined, exploded and pulled out. [Group C survey](../../review/parts-survey-c.json) and [runtime index](../../review/library-index-c.md) cover every piece. Commands and actual paint positions were checked offline; browser pixels, fonts, clip appearance and moving visual review remain pending.


## Password hashing and salting

`cipherPasswordSalt` uses the shared page kit and Comparison motion over 16
seconds. Full-width no-salt and with-salt bands use the same two users, password,
hash function and clock. Each original password stays in place. A copied input
travels along its thick hash arrow, becomes an amber stored hash at the arrow's
end, and settles in the shared stored-value column. The salted packet includes
that user's distinct, openly visible salt before hashing. Source salts sit below
their passwords to keep the value text large and every packet separate.

One list made in advance sends its example line down the open lane beside the
stored values. Equal unsalted values link and light coral; the salted pair finds
no match. Two horizontal results share one vertical zero baseline and 0-2 units.
The upper bar ends in a large coral 2; the lower result stays at 0. No hash boxes,
legend, status words, boxed markers or separate gap caption are drawn.

Parts: title, stage, example note, advance list, shared scale and scale caption;
the two band headings; four retained password chips; two open salts; four hashing
and stored-output assemblies with hash labels; equal-value link; and two account
results. Each assembly begins as its arrow, gaining its output through the trip.
Transient input copies and the traveling list line have no selectable IDs.

A film can call `cipherPasswordSalt.draw` with a view and normalized `p`, or use
`phase` to set the comparison clock independently. `labels:false` hides title,
stage and note. Showcase frames 20, 21 and 22 give the finished, opening and
midpoint band layouts. Existing frames stay delegated. The final hold starts at
13.4 seconds, after two 1.4-second account-scale advances and a 0.7-second pause.
