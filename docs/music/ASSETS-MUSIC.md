# Music theory assets

Ten reusable Canvas2D pieces, one helper, 17 asset stills and nine parts stills. These are assets and review fixtures, not narrated videos. All ten are implemented and have passed the offline checks described in [REVIEW-MUSIC.md](REVIEW-MUSIC.md). **Browser rendering, real-font layout and visual approval remain pending.**

Load `explain/_manifest.js`. Music's eleven entries are appended after the existing entries. Public names start with `music` and are also registered under `EXPLAIN.pieces`. The pack depends only on `FLAT`, `film.js` and `EXPLAIN.parts`; it calls no other pack. Nothing is drawn during module loading. No audio, network, imported fonts, images or installed packages are needed.

## Shared call and states

```js
EXPLAIN.musicScales.draw(ctx, {ox:0, oy:0, s:1}, {
  tonic:'A', mode:'natural-minor', p:1, t:1.5,
  labels:true, alpha:1, highlight:'degree-6'
});
```

Each piece accepts `draw(ctx,V,o={})`. Omitted `V` means identity. Coordinates are local 1280×720 design pixels; `V` translates/scales the complete design. Fonts are the kit's Bahnschrift / Segoe UI stack. All authored explanatory text is at least 36 design px, with headings at 44 px or larger. Scaling the view or a part scales its labels too; use near-full-size presentation when teaching. Debug overlays and the small context copy in the pull-out scene are inspection aids.

| Option | Meaning |
| --- | --- |
| `p` | Build progress 0–1, default 1. Reveals geometry and fades labels; never changes a measured number. |
| `t` | Seconds, default 0. Meaning below; no state accumulates between frames. |
| `alpha` | Whole-piece opacity 0–1, default 1. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Local part name, array of names, or `{name:0..1}`. Coral emphasis. Use exact `parts[id].highlight` for an unambiguous nested target. |
| `parts`, `only`, `except` | Native [parts contract](../../PARTS.md): independent build, highlight, visibility, alpha, translation, scale, rotation and pivot. |

Finite numeric controls are clamped to the documented ranges. Nonfinite numeric inputs use defaults. Unknown semantic values (scale mode, interval code, key, meter, etc.) draw an owned “check options” notice rather than silently inventing music. Pass ordinary option objects. Note input uses ASCII `#` / `b`; displayed accidentals are `♯` / `♭`. Mathematical subscripts use ordinary Unicode text, not a music-font dependency.

Containers do not fade or early-return around children. Progress and highlight resolve inside each part. This permits one deep child to build with whole-piece `p:0`. Labels belong to their containing keys, notes, chords, rows or axes. Metadata boxes are measured from the source geometry and estimated text metrics; they are not pixel segmentation. There are no `parts.clip` fallbacks.

## 1. Pitch and frequency

**File:** `explain/pieces/music/pitch-frequency.js`  
**Call:** `EXPLAIN.musicPitch.draw(ctx,V,o)`  
**Data:** `musicPitch.sample(seconds=0)` → `{a4,a5,f4:440,f5:880}`.

Two sine curves share an exact `4/440` second window: four cycles at A4, eight at A5. Both use arbitrary unit pressure amplitude. The cursor repeats every four scene seconds and samples `t/440` physical seconds modulo that window. Thus the cursor is slowed by a factor of 440. The horizontal endpoint is rounded to 9.09 ms for display. `t` moves only the sampling marker; the pressure-versus-time curves stay fixed.

Parts: `title/{heading,subtitle}`; `a4` and `a5`, each with `axis`, `wave`, `cursor`, `name`, `frequency`; `time-axis/{start,end,label}`; `ratio`; `note`.

Can show frequency doubling and cycle counts under the common A4=440 reference. Cannot show instrument timbre, loudness, hearing limits, air-particle trajectories, alternative tuning references or playback sound. Frames: **0**.

## 2. Keyboard and note names

**File:** `keyboard.js`  
**Call:** `EXPLAIN.musicKeyboard.draw(ctx,V,{spelling:'both',active:'C4',...common})`  
**Data:** `musicKeyboard.layout()` returns new physical-key records `{id,note,flat?,x,y,w,h,black}`.

Eight white keys C4–C5 and five black keys in groups of two and three. `spelling` is `both`, `sharp` or `flat`. `active` is one physical-key note ID or an array; use `C#4`, `D#4`, `F#4`, `G#4`, `A#4` for the black keys even when displaying flats. Unknown active IDs select nothing. `t` pulses active key colour; it does not play or depress a key. Default active key is C4.

Parts: `keyboard/key-C4`, `key-D4`, `key-E4`, `key-F4`, `key-G4`, `key-A4`, `key-B4`, `key-C5`, `key-Cs4`, `key-Ds4`, `key-Fs4`, `key-Gs4`, `key-As4` (all under `keyboard`). Each owns `surface`, `name`, and black keys in `both` mode also own `alternate`. `semitone/{caption}` owns the E–F arrow. Titles and `note` are separate.

Can show note-name repetition, enharmonic names on the same 12-TET key, and the E–F/B–C gaps. Black labels omit octave numerals to remain spacious; they all belong to octave 4 in this slice. Cannot show a full 88-key instrument, alternate keyboard layouts, notation spelling in a chosen key or tuning systems where enharmonic pitches differ. Frame: **1**.

## 3. Major and natural minor scales

**File:** `scales.js`  
**Call:** `EXPLAIN.musicScales.draw(ctx,V,{tonic:'C',mode:'major',degree:1,...common})`  
**Data:** `musicScales.model(o)` → `{tonic,mode,steps,offsets,notes}` or `{error}`.

`tonic`: A–G with at most one `#` or `b`; default C. `mode`: `major` (default) or `natural-minor`. `degree`: 1–8, default 1; `t` pulses that degree. Each scale uses all seven letters in order. Rare tonic/mode combinations can require double accidentals; these are drawn as repeated symbols. Positions are proportional to semitone offsets, so whole-step gaps are twice half-step gaps. Octave duplication is degree 8.

Parts: `ruler/tick-0` through `tick-12`; `degree-1` through `degree-8`, each owning `tone`, `name`, `number`; `step-1` through `step-7`, each owning `line`, `name`; `legend`; `title`; `note`.

Can transpose both patterns while preserving spelling. Cannot teach harmonic/melodic minor, modes beyond these two, microtonal scales or staff notation. Frames: **2–3** (C major, A natural minor).

## 4. Intervals

**File:** `intervals.js`  
**Call:** `EXPLAIN.musicIntervals.draw(ctx,V,{interval:'M3',...common})`  
**Data:** `musicIntervals.model(code='M3')`; `musicIntervals.codes`.

Codes: `P1,m2,M2,m3,M3,P4,A4,d5,P5,m6,M6,m7,M7,P8`. All ascend from C4. Here `A4` means the interval **augmented fourth**, not the pitch A4. Data gives `name,semitones,target,letterCount,letterNames`. `t` pulses the destination step. The letter row deliberately strips accidentals to explain inclusive letter counting; the target card retains its correct accidental.

Parts: `root-note` and `target-note`, each with `surface,name`; `distance/label`; `ladder/step-0` through `step-12`, each with `tone,number`; `spelling/{letters,count}`; `title`; `note`.

Can compare major/minor/perfect intervals and the two spellings of a tritone. Cannot transpose the root, show descending/compound intervals, intervals outside the listed set, staff placements or tuning-specific frequency ratios. Frames: **4–5** (M3 and d5).

## 5. Triads

**File:** `triads.js`  
**Call:** `EXPLAIN.musicTriads.draw(ctx,V,{quality:'all',...common})`  
**Data:** `musicTriads.model()` returns four fresh chord records.

All four cards remain visible. `quality` (`all`, `major`, `minor`, `diminished`, `augmented`) selects one for pulsing emphasis; `all` is steady. Chord notes are vertically stacked with the root at the bottom; spacing is schematic. Bracket numbers and formulas give actual semitone intervals: 4+3, 3+4, 3+3, 4+4. Every root is C.

Parts: `major`, `minor`, `diminished`, `augmented`. Each card owns `surface`, `quality`, `root|third|fifth/{tone,name}`, `lower-third/count`, `upper-third/count`, `formula`. Separate `title` and `note`.

Can teach chord quality and move any tone or chord independently. Cannot show inversions, voicings, seventh chords, arbitrary roots or fingering. Frame: **6**.

## 6. Circle of fifths and key signatures

**File:** `circle-fifths.js`  
**Call:** `EXPLAIN.musicCircle.draw(ctx,V,{key:'D',...common})`  
**Data:** `musicCircle.model(key='D')`; `musicCircle.keys`.

Supports the 15 conventional major signatures C, G, D, A, E, B, F#, C#, F, Bb, Eb, Ab, Db, Gb, Cb. The selected card reports relative minor, signed accidental count and the affected note names in signature order. This is a signature inventory, not a staff engraving. `t` pulses the selected key.

Twelve circle positions represent pitch classes. Their normal labels are C,G,D,A,E,B,F#,Db,Ab,Eb,Bb,F. Selecting Cb, Gb or C# changes the corresponding B, F# or Db slot's label. Clockwise pitch classes advance seven semitones; crossing between sharp and flat names requires enharmonic respelling, as the on-screen caveat states. No claim that twelve acoustically pure 3:2 fifths close an octave circle.

Parts: `ring/link-0..11`; `key-C,key-G,key-D,key-A,key-E,key-B,key-Fs,key-Db,key-Ab,key-Eb,key-Bb,key-F`, each with `surface,name`. **IDs name positions and stay fixed when enharmonic spelling changes.** `signature` owns `surface,major,minor,count,altered-1..N,scope`. `direction` owns `clockwise,fifth`; `title`; `note`. Accidental label membership changes with the selected key.

Cannot show clef-dependent accidental placements, minor-key chromatic alterations, modulation, historical temperaments or theoretical signatures beyond seven sharps/flats. Frames: **7–8** (D/B minor, Eb/C minor).

## 7. Rhythm

**File:** `rhythm.js`  
**Call:** `EXPLAIN.musicRhythm.draw(ctx,V,{mode:'meter',meter:'4/4',bpm:60,...common})`  
**Data:** `musicRhythm.model(o)` gives meter grouping and current pulse.

`mode:'meter'` supports 2/4, 3/4, 4/4 and 6/8. BPM clamps to 20–240. In simple meters BPM counts quarter-note beats. In 6/8 it counts **dotted-quarter** beats: two per measure, each with three eighth-note subdivisions. `t` advances an amber marker at the corresponding real-time rate and wraps by measure. Syllables “1 la li 2 la li” are one counting aid, not a universal verbal convention. Emphasis is schematic, not a performed accent/dynamics pattern.

`mode:'values'` shows vector-drawn whole, half, quarter, eighth and sixteenth symbols and durations 4,2,1,1/2,1/4 in quarter units. Their bars share 50 px per quarter unit. No tempo is inferred from those durations.

Parts in meter mode: `signature/{numerator,denominator,meaning}`, `measure/pulse-1..N/{symbol,count}`, `group-1/beat` and `group-2/beat` in 6/8, `tempo`. Values mode: `value-whole|half|quarter|eighth|sixteenth/{symbol,name,duration,bar}`, `bar-scale`. Both have `title,note`.

Cannot show rests, ties, dotted-note symbols, tuplets, swing, irregular meters, tempo changes or engraved measures. No staff pitch is implied by the note symbols. Frames: **9–10** (values and 6/8). Simple meters are callable and checked offline.

## 8. Cadences

**File:** `cadences.js`  
**Call:** `EXPLAIN.musicCadences.draw(ctx,V,{kind:'authentic',u:1,...common})`  
**Data:** `musicCadences.model(kind='authentic')`; `musicCadences.kinds`.

`kind`: authentic V→I, plagal IV→I, half I→V (one possible approach to V), deceptive V→vi. All examples are in C major and depict a phrase-ending context. Explicit `u:0..1` transfers emphasis from source to destination; otherwise `u=clamp(t/2)`. Notes remain in their chord cards. Roman numeral case is preserved, including minor `vi`.

Parts: `source` and `destination`, each with `surface,numeral,chord,function,tone-1..3/{surface,name}`. `progression/{arrow,label}`; `title`; `note`.

Can show chord contents and functions. Cannot establish a perfect authentic cadence (inversions/melody unspecified), actual voice leading, melodic phrasing, harmonic rhythm, minor-key cadence syntax or sound. Frames: **11–12** (authentic and deceptive); other kinds are callable and checked.

## 9. Equal temperament

**File:** `equal-temperament.js`  
**Call:** `EXPLAIN.musicTemperament.draw(ctx,V,{n:7,...common})`  
**Data:** `musicTemperament.frequency(n=0)`; `musicTemperament.ratio`.

The display selects integer `n=0..12` semitones above A4; default 7. `t` pulses that point. Each equal horizontal step multiplies frequency by `2^(1/12)`. The vertical Hz scale is linear: 440,660,880 guide lines. The connecting curve is the continuous extension of the formula; only integer markers represent the displayed semitone lattice. `frequency(n)` supports finite real n clamped to −120..120; this is a mathematical utility, not a keyboard range assertion. Numeric display rounds only at formatting time.

Parts: `frequency-axis/tick-440|660|880/value`, `curve`, `semitone-0..12/{point,number}`, `ratio`, `selected`, `title`, `note`.

Can derive twelve equal ratios reaching 2 and contrast equal ratios with unequal Hz increments. Cannot show alternative temperaments or equate a tempered fifth with the pure 3:2 fifth. Frames: **13–14** (n=1 and n=12).

## 10. Harmonic series

**File:** `harmonic-series.js`  
**Call:** `EXPLAIN.musicHarmonics.draw(ctx,V,{mode:'spectrum',fundamental:110,harmonic:3,...common})`  
**Data:** `musicHarmonics.model(o)`; `musicHarmonics.sample(n=1,x=0,o={})`.

`fundamental`: 20–400 Hz, default 110. `harmonic`: highlighted order, default 3 (1–8 in spectrum, 1–4 in string).

`spectrum`: eight equally spaced frequency positions at n×f1. Heights use **illustrative** relative amplitudes 1/n. `t` pulses the selected bar's colour; it never changes those amplitudes. These are amplitude bars, not power or loudness.

`string`: separate first four modes of an ideal fixed-end string with equal drawn amplitudes. Nodes at j/n remain fixed. `t` animates `sin(nπx) cos(2π n f1 t/220)`; x is normalized/clamped to 0–1. Animation is slowed by 220. `sample` supports orders 1–8. These are separate modes, not a simultaneous summed waveform. The display does not claim that every source has every harmonic or that the seventh harmonic is a tempered note.

Parts: `axis/frequency`; `harmonic-1..8/{bar,index,frequency}` in spectrum. `mode-1..4/{baseline,string,node-0..n,index,frequency}` in string. `title,note` in both.

Cannot model stiffness, damping, instrument-specific spectra, missing-fundamental perception, inharmonic partials, synthesis or actual audio. Frames: **15–16**.

## Movable parts and review

```js
const P = EXPLAIN.parts;
const V = {ox:0,oy:0,s:1};
const base = {quality:'minor',p:1,t:0,labels:true};
const captured = P.list('musicTriads', V, base);
EXPLAIN.musicTriads.draw(ctx,V,{
  ...base,p:0,only:['minor/third'],
  parts:{'minor/third':{p:1,dx:100,dy:-40,scale:1.3,highlight:1}}
});
// Native motion adapter: same geometry/IDs, no copied artwork.
EXPLAIN.motion.pullOutPart(ctx,.8,{
  id:'minor',base,
  draw:(c,o)=>EXPLAIN.musicTriads.draw(c,V,o),
  to:{x:950,y:360,scale:1.1},shadow:false
});
```

The ordinary part contract, including deep isolation, movement, scaled-parent child displacement, rotation, alpha and independent progress, is checked offline. The motion snippet is a supported adapter composition; its browser appearance has not been rendered here. Query the exact state and view before using metadata.

Review files:

- `scenes/_assets-music.js` and `assets/music/showcase.json`: 17 still slots, duration 17/24 s.
- `scenes/_parts-music.js` and `assets/music/parts.json`: keyboard, triads and string harmonics; outlined, exploded, pulled out, nine slots total, duration 9/24 s.

Both scenes use `explain:true`, 24 fps, fixed subject clocks and one still per integer frame. They are not playback demonstrations. Parts review transforms deliberately reorganize a diagram for inspection; those transformed states are not quantitative teaching layouts. Full-size explanatory frames, musical symbols, accidental glyphs, and diagnostic overlays still need Claude's render review. See [facts](FACTS-MUSIC.md) and [verification report](REVIEW-MUSIC.md).
