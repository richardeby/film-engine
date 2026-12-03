# Faces and hands for close shots

The figure keeps its old head (a skin patch and a hair oval) and its one-shape mitten hand in every shot that
doesn't ask for more, so wide shots and every existing frame are unchanged. A shot that asks for close-up detail
gets a painted face (`engine/face.js`) and painted hands (`engine/hands.js`) on every head and hand that is big
enough on screen. Port notes: `PORT-NOTES.md`. Sheets: `catalog/faces.png`, `catalog/hands.png`,
`catalog/closeup-sheet.png` (each with a `-475` copy). Review rounds: `review/closeup/`.

## The calls

### Ask for the detail

```js
shots: [{ closeups: true, start: 1.5, end: 2.9, at: 1.5, cam: { ... } }]
```

- `closeups: true` on a shot turns the detail on for heads at least `FACE.MIN_PX` (30 px half-height, the small
  features fade in up to `FACE.FULL_PX`, 44 px) and hands at least `HANDS.MIN_PX` (46 px long) on screen.
- `look.face.detail: true | false` and `look.hands: true | false` force it on or off for one person.
- Reflections (the wet street, wet sand) always keep the old head and hand.

### A face: `look.face`

```js
look: { skin: '#6a4028', hair: '#120c0a', hairStyle: 'short',
  face: { age: 0.25, beard: 'stubble', shape: { jaw: 1.1, nose: 1.08, brow: 1.2 },
          expr: [[0, 'fear'], [3.1, 'fear'], [3.75, { resolve: 0.85, fear: 0.15 }], [4.4, 'resolve']],
          say: [{ t: 4.05, text: 'Then we go.', rate: 11 }],
          blink: [0.7, 2.4, 3.45], gaze: null } }
```

| parameter | values |
| --- | --- |
| `expr` | a name (`neutral`, `fear`, `anger`, `grief`, `resolve`, `smile`, `surprise`, `disgust`), a blend `{fear: .6, resolve: .4}`, keys `[[t, expr], ...]` in scene seconds (eased from key to key, so a face changes within a shot), or `(t) => expr` |
| `say` | `[{ t, text, rate }]`: the mouth opens and rounds by letter (vowels open, m/b/p close, o/u round, f/v nearly close), smoothed over neighbouring letters; `rate` in letters per second (13). The `talk` move still moves the body |
| `gaze` | default: the eyes follow the actor's `lookAt` (moves and `over: {lookW, lookAt}` set it), else straight ahead; `'camera'`, a point, or `(t) => point` |
| `blink` | default seeded blinks every 2.5-5.5 s per actor; `false`; or a list of times |
| `age` | 0 young adult .. 1 old (bags, crow's feet, forehead lines, folds, grey hair and brows, thinner lips); negative is younger |
| `shape` | `jaw`, `chin`, `cheek`, `long`, `nose`, `noseLen`, `eyes`, `brow`, `lips`, `ears`, `browW`, `tilt`, `hairline`, `part` (1 = default) |
| `beard` | `stubble`, `short`, `full`, `goatee`, `mustache`; `beardCol` |
| `brows`, `iris`, `catch` | brow colour (default from the hair), iris colour, extra catchlight |

- **Skin** is `look.skin`, any colour. `FACE.SKINS` has a range (`porcelain`, `fair`, `light`, `olive`, `tan`, `brown`,
  `deep`, `ebony`). Deep skin gets a fill in shadow, so its planes, brows and mouth keep a value structure.
- **Hair** is `look.hair` and `look.hairStyle`: `short`, `crop`, `long`, `tail`, `bun`, `wrap`, `bald`, `curly`.
- **Hoods**: the street costume's hood (`look.hood`) frames the face with its lip, puts the face in its shadow and
  keeps the eyes and the lit edge. The costume's hood shell carries the rim.
- **Behind a visor**: the space suit with `look: { visorClear: 0.75, skin, hair, faceHair: 'crop', face: {...} }`
  paints the face inside the visor and thins the gold reflection over it (`scenes/cu-visor.js`,
  `review/closeup/visor/`). It holds up: fear and resolve read through the tint at 475 px; the reflected horizon
  crosses the face at the nose.

How it is painted, back to front: the neck under the jaw; the head's silhouette in the hair (or hood) colour with
its rim; the face mass in skin; the planes (forehead, temples, brow ridge, cheekbones, cheeks, beside the mouth, jaw,
chin: about 20 flat planes, each given a value from its normal: sky-facing a step up, down-facing a step down,
turned to the key light half-lit or lit in the key's colour); sockets and under-nose and under-lip accents; ears
(warm and translucent on the light side); eyes (a muted white, a dark iris that follows the gaze, the upper lid's
shadow, the lid fold, a lash line, a catchlight only where the key light reaches the eye); brows (tapered strokes
that move with the expression); knit, forehead and smile folds; the nose (two side planes, and a rim-lit mass that
sticks out of the outline in three-quarter and profile); the mouth (upper lip in shadow, lower lip catching light,
the parting line, the open mouth dark with a hint of teeth); facial hair; the hairline and a few locks breaking it;
then the lit edge: a crescent of rim along the head's true outline, skin-tinted where it runs over the face.

### Hands: poses

```js
cast: [{ ..., hands: { r: [[0.6, 'relaxed'], [1.6, 'fist'], [2.6, 'point']], l: [[0, 'open']] } }]
```

- Poses: `relaxed`, `fist`, `point`, `open` (palm up, an offer), `grip`, `reach`, `flat`. Keys `[t, pose, blend]`
  blend into each pose over `blend` seconds (0.18).
- **The moves pick the pose**: `MOVES.point` points while the arm is out; `MOVES.handOver`: the receiver's hand
  reaches open, then grips; the giver's grip lets go and opens; a thing held in a hand (`MOVES.drama.thing`) is
  gripped; a held prop (`FILM.hold('umbrella')`) is gripped; a rifle or pistol in the hands (`A.mx`, not slung) is
  gripped by the hands on it (`wR`, `wL`).
- The hand is one painted mass (palm, four fingers in three segments, the thumb) with one rim on its outline; the
  fingers separate by value (a darker stroke on each finger's shadow side), not by outlines.

## What holds up and what doesn't (judged at full size and at 475 px)

- **The face holds up as the film's own close-up**: flat skin masses, the warm rim on the light-side outline, the
  ear and the jaw, painted planes rather than gradients, and eyes that read at 475 px (the white, the dark iris, the
  lids). It sits beside the beach and the neon street without looking like another film
  (`catalog/closeup-sheet.png`).
- **Expressions read** at close-up size on light and mid skin: fear (wide eyes, raised inner brows, stretched open
  mouth), anger (brows down and knit, lips pressed, corners down), grief (inner brows up, outer down, corners down,
  chin), smile (corners up, cheeks, lower lids up), surprise (brows up, mouth open), resolve (brows lowered, lids
  narrowed, lips pressed). Resolve vs neutral is the subtlest pair; fear vs surprise differ mainly in the brows'
  inner ends and the mouth's stretch.
- **Falls short:**
  - Deep skin against a bright backlight (the beach at dawn) is still close to a silhouette: the eyes and the mouth
    carry the expression, the brows hardly show (a fill lifts deep skin in shadow, but not enough there). A key or
    fill from the front (a sign, a fire) should fix it in a shot; not tested.
  - The planes are polygons with rounded corners; on the cheeks they can read as patches rather than form.
  - Hair is a cap with a few locks: it reads as hair at close-up size but has no flyaways, no strands, no wet look.
    Long hair is the cap plus the old tail chain.
  - The head in profile is a convex outline plus the nose: no hollow under the cheekbone, no chin-neck notch.
  - The mouth is painted lips and a parting line. Speech opens, rounds and closes it by letter; I judged it in
    stills, not by watching the clip in motion, and it has no tongue or teeth shapes per sound.
  - Under the hood the face is dark at 475 px; fear vs resolve reads in the eyes and mouth, faintly.
- **People**: skin tones across the range, age (young to old), face shapes, beards and hair styles all change the
  read; the old face reads as old mostly from grey hair, bags and folds.
- **Hands hold up** for `open` and `reach` (spread fingers with rims, unmistakable) and `fist`; in the beach proof
  the reach, the grip on the bundle and the release read in silhouette against the sun. A rifle is gripped
  (`scenes/cu-rifle.js`, `review/closeup/rifle/`): the right hand closes on the pistol grip at low ready and in
  the aim. **Fall short:** `point` is weak when the forearm points at the lens (the index finger is
  foreshortened); `grip` and `relaxed` look alike from the back of the hand; fingers are tapered tubes, with no
  knuckle planes or nails; the thumb can sit on the wrong side of the palm when the wrist turns far; the left hand
  under a rifle's handguard reads as a hand reaching up to it more than one wrapped round it.

- **A head turned away** shows the back of the head, the ear and the cheek's edge: only the part of the face that
  turns toward the lens is painted (a bug found in the rifle test, where the far side's lit planes showed through
  the head, is fixed: planes and the mouth are culled by their normal, and the face mass is the hull of the
  visible face points only).

## Review rounds

- Face: `review/closeup/r1` (first paint: rim drawn as an outline at the hairline, helmet hair), `r2` (rim only on
  the true outline, hair locks, sky and down planes), `r3` (neon street, the hood; double rims and a hood lip
  across the face fixed), then the catalog sheet (deep skin fill, lips never lighter than the skin, key-coloured
  lit planes) and the rifle test (turned-away heads).
- Hands: `review/closeup/h1` (poses read, arms too high), `h2` (one tube per finger: rubbery), `h3` (one mass with
  value separations).
- Proofs: `review/closeup/b1`, `b2` (beach framing), `n1`, `n2` (conversation framing, eyelines, hood).

## Proofs

- `scenes/proof-neon-talk.js`, 5.6 s, four shots, clip `clips/proof-neon-talk.mp4`; stills
  `stills/proof-neon-talk-f0018` (two-shot), `f0050` (she points), `f0064`, `f0076` (his fear), `f0100`, `f0104`
  (resolve, he answers), `f0125` (her close-up), each with `-475`.
- `scenes/proof-beach-hands.js`, 5 s, one shot, clip `clips/proof-beach-hands.mp4`; stills
  `stills/proof-beach-hands-f0024` (the grip), `f0031` (the open hand closes), `f0036` (the giver lets go), `f0046`.

## Checks

- Beach: the 17 reference frames are bit-identical (`review/closeup/beach-compare-final.txt`).
- Lab stills: the 8 are bit-identical (`review/closeup/lab-stills-final.txt`).
- Determinism, 0 pixels in both orders: `proof-neon-talk 76`, `proof-beach-hands 31`, `shore-skirmish 140`,
  `city-street 62`.
- Side by side with the beach's own close shot (`t2-struggle` f60, old head): `review/closeup/side-by-side.png`.
- JS draw: 7-12 ms a frame with two painted faces and hands.
