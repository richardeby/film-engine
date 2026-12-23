# Facts and simplifications: music theory

This is the fact ledger for the ten pieces in `explain/pieces/music/` and their review frames. It covers the fixed labels, parameterized labels, quantities, geometry and motion. **No network research was performed**, per the brief. The bases below are standard definitions/conventions and explicit mathematical derivations. The named textbooks are reference works for a subsequent source review; they were not accessed or page-checked during this task. No quotations or page-specific claims are attributed to them.

Reference subjects: *Open Music Theory*, fundamentals of pitch, intervals, scales, key signatures, meter and cadences; Kostka/Payne/Almén, *Tonal Harmony*, triads and tonal functions; Rossing/Moore/Wheeler, *The Science of Sound*, periodic sound, tuning and harmonic modes; OpenStax, *University Physics Volume 1*, sinusoidal waves and fixed-end standing waves. Online editions and exact locations remain unverified here. The arithmetic, spelling relationships and timing identities are checked locally by `scripts/music_check.cjs`.

## General conventions

| Visible feature | Claim / basis | Limit or simplification |
| --- | --- | --- |
| Teal/blue structures, amber selected states, coral highlight | Existing FLAT palette; colour distinguishes roles. | Colours have no physical pitch, loudness, chord-emotion or universal notation meaning. |
| A–G names; `♯`, `♭`; octave suffix 4/5 | Western letter naming and scientific pitch notation, with C4 called middle C. Sharps raise and flats lower by a chromatic semitone in this system. | Scope is Western notation and 12-tone pitch-class organization, not every musical culture or tuning system. |
| `p` build, part transforms, exploded/pulled-out arrangements | Presentation controls. Data values remain unchanged. | Do not read a partially revealed bar/line as a changed numerical value or a deliberately exploded layout as the original scale. |
| Labels hidden by `labels:false` | An author can reuse unlabeled geometry. | The author must carry necessary teaching caveats into the containing scene. |
| No audio | The deliverable is reusable visual assets. | These drawings cannot establish auditory consonance, pitch recognition, expressive timing or an audible cadence. |

## 1. Pitch and frequency

| On screen / behavior | Claim and basis | Simplification |
| --- | --- | --- |
| “Pitch and frequency”; “Standard reference: A4 = 440 Hz”; A5 one octave above | A4=440 Hz is a common modern reference. An octave corresponds to a frequency factor of 2; 440×2=880. | A4=440 is a convention, not the only historical or current reference. The piece is about frequency relationships, not a complete theory of perceived pitch. |
| A4 / 440 Hz; A5 / 880 Hz; 880/440=2 | Hz means cycles per second. Frequencies and ratio are exact for this chosen reference. | The tones are ideal periodic sinusoids. |
| Four cycles vs eight over the same horizontal span | Window is 4/440 s. Cycle counts are f×window: 4 and 8. Curves use `sin(2π f τ)` on this common time axis. | Equal drawn amplitudes are arbitrary pressure units; they do not assert equal loudness. |
| Time, 0, 9.09 ms | 1000×4/440=9.090909… ms. Only the label is rounded. | This is a time graph, not a spatial drawing of sound travelling through air. |
| “Pressure vs time”, “schematic sine waves”, “cursor slowed ×440” | Cursor traverses the 4/440 s window in 4 scene seconds. 4/(4/440)=440. | It is a sampling cursor, not a particle. No sound is synthesized. |

## 2. Keyboard

| On screen | Claim and basis | Simplification |
| --- | --- | --- |
| C4 D4 E4 F4 G4 A4 B4 C5 on eight white keys | White-key order in this keyboard slice; C5 begins the next octave. | This is a slice, not all 88 keys or the full audible range. |
| C♯/D♭, D♯/E♭; F♯/G♭, G♯/A♭, A♯/B♭ | Five black-key pitch classes in groups of two and three. Each pair denotes the same key/pitch in 12-TET. | Equivalence is tuning-dependent; the note names can have different notational functions. Black labels omit the shared octave number 4. |
| “E–F: one semitone”; no black key between E–F or B–C | Adjacent E/F and B/C white keys are separated by one semitone. Their gap is not a missing extra note in the 12-tone sequence. | White-key geometric widths are not proportional to pitch distance; the E–F arrow identifies a key-to-key interval. |
| C/E/G highlighted in the showcase | The pitches of a C major triad, in this octave. | Highlighting is illustrative; there is no key action or playback. |

## 3. Scales

| On screen / data | Claim and basis | Simplification |
| --- | --- | --- |
| Major: W W H W W W H | Ordered semitone gaps 2,2,1,2,2,2,1 sum to 12; offsets 0,2,4,5,7,9,11,12. Standard major-scale pattern. | It defines pitch classes/ascending octave order, not tuning-independent exact Hz ratios. |
| Natural minor: W H W W H W W | Gaps 2,1,2,2,1,2,2 sum to 12; offsets 0,2,3,5,7,8,10,12. Standard natural-minor pattern. | Harmonic and melodic minor alter degrees; they are not shown. |
| “W = whole step = 2 semitones”; “H = half step = 1” | Definitions in the chosen chromatic system. | Other tuning systems can subdivide an octave differently. |
| Degree labels 1–8 and tonic-name/mode title | Inclusive scale degrees, tonic repeated at the octave. Every successive degree uses the next letter; accidentals match required semitone offsets. | Degree 8 is the octave repetition, not an eighth distinct pitch class. |
| C D E F G A B C; A B C D E F G A | C major and A natural minor derived from the patterns above. | Sharing notes does not make C major and A minor the same tonic or musical context. |
| Other tonic spellings, including E♯/B♯ or double accidentals | Starting from the tonic pitch class, add the pattern, then assign the next diatonic letter and the accidental needed to reach that class. | Rare inputs can create theoretical keys. Repeated sharp/flat glyphs are functional explanatory spelling, not engraved double-sharp notation. |
| Horizontal distance | Each semitone is 85 px; whole steps are twice half steps. | Vertical placement and emphasis colour carry no pitch height or loudness metric. |

## 4. Intervals

All examples ascend from C4. “Letter names counted inclusively” means count both endpoints (C–D–E is three), ignoring accidentals for the interval number. Semitone distance then gives quality. The numeral strip is a distance ruler, not a keyboard or staff.

| Code / displayed name | Semitones | Displayed target | Inclusive letter count |
| --- | ---: | --- | ---: |
| P1 / Perfect unison | 0 | C4 | 1 |
| m2 / Minor second | 1 | D♭4 | 2 |
| M2 / Major second | 2 | D4 | 2 |
| m3 / Minor third | 3 | E♭4 | 3 |
| M3 / Major third | 4 | E4 | 3 |
| P4 / Perfect fourth | 5 | F4 | 4 |
| A4 / Augmented fourth | 6 | F♯4 | 4 |
| d5 / Diminished fifth | 6 | G♭4 | 5 |
| P5 / Perfect fifth | 7 | G4 | 5 |
| m6 / Minor sixth | 8 | A♭4 | 6 |
| M6 / Major sixth | 9 | A4 | 6 |
| m7 / Minor seventh | 10 | B♭4 | 7 |
| M7 / Major seventh | 11 | B4 | 7 |
| P8 / Perfect octave | 12 | C5 | 8 |

Basis: standard simple-interval classification, checked by the C-based chromatic offsets and letter counts. The footer's augmented-fourth/diminished-fifth comparison states their equal semitone distance with different spelling; it does not call them the same interval in every theoretical context. The API code `A4` is distinct from a scientific-pitch name A4. Nothing assigns just-intonation ratios or emotional descriptions to these intervals.

## 5. Triads

| Label | Notes from root upward | Root-relative semitones | Bracket/formula values |
| --- | --- | --- | --- |
| Major | C E G | 0,4,7 | 4+3 |
| Minor | C E♭ G | 0,3,7 | 3+4 |
| Diminished | C E♭ G♭ | 0,3,6 | 3+3 |
| Augmented | C E G♯ | 0,4,8 | 4+4 |

Basis: a tertian triad has root, third and fifth. The qualities follow from two stacked major/minor thirds (4/3 semitones). The **root is at the bottom** of each schematic. Equal drawn vertical spacings do not claim equal intervals or staff placement; brackets carry the semitone quantities. The cards say nothing about inversions, temperament-specific ratios, fingering, emotional valence, exact voicing or loudness.

## 6. Circle and key signatures

Basis: major scales in conventional notation; clockwise pitch classes increment by seven semitones modulo 12. The sharp order is F C G D A E B; the flat order is B E A D G C F. Relative natural minor begins on major scale degree 6 and shares its key signature.

| Major | Relative minor | Signature / altered notes in signature order |
| --- | --- | --- |
| C | A | No sharps or flats |
| G | E | 1 sharp: F♯ |
| D | B | 2 sharps: F♯ C♯ |
| A | F♯ | 3 sharps: F♯ C♯ G♯ |
| E | C♯ | 4 sharps: F♯ C♯ G♯ D♯ |
| B | G♯ | 5 sharps: F♯ C♯ G♯ D♯ A♯ |
| F♯ | D♯ | 6 sharps: F♯ C♯ G♯ D♯ A♯ E♯ |
| C♯ | A♯ | 7 sharps: F♯ C♯ G♯ D♯ A♯ E♯ B♯ |
| F | D | 1 flat: B♭ |
| B♭ | G | 2 flats: B♭ E♭ |
| E♭ | C | 3 flats: B♭ E♭ A♭ |
| A♭ | F | 4 flats: B♭ E♭ A♭ D♭ |
| D♭ | B♭ | 5 flats: B♭ E♭ A♭ D♭ G♭ |
| G♭ | E♭ | 6 flats: B♭ E♭ A♭ D♭ G♭ C♭ |
| C♭ | A♭ | 7 flats: B♭ E♭ A♭ D♭ G♭ C♭ F♭ |

“Applies in all octaves” describes the key signature's alteration of those note letters, unless overridden by an explicit accidental. It does not mean every occurrence must ignore local accidentals. The listed notes are a signature inventory; no clef-dependent staff positions are depicted.

**Simplified circle:** 12 pitch-class positions, 15 selectable conventional signatures. B/C♭, F♯/G♭ and D♭/C♯ can share positions. The topological circle uses enharmonic respelling at the sharp/flat join; “up a fifth” is a pitch-class relationship there, not a claim that every adjacent printed pair is spelled as a fifth. The footer makes this respelling explicit. Twelve pure 3:2 fifths do not close exactly at seven octaves; that acoustic construction is not shown. Minor scales can contain additional chromatic alterations without changing their key signature.

## 7. Rhythm and values

| Label / geometry | Basis | Simplification |
| --- | --- | --- |
| Whole, half, quarter, eighth, sixteenth | Standard duration hierarchy: 4,2,1,1/2,1/4 quarter-note units. | No BPM means no absolute seconds. “Whole” does not mean a whole measure in every meter. |
| Open whole head/no stem; open half head/stem; filled quarter; one/two flags | Conventional visual distinctions among these five symbols. | Vector sketches, not a music-font engraving or pitched staff notation. |
| Bars at 200,100,50,25,12.5 px | 50 px per quarter-note unit, proportional to the values. | Amplitude, volume and performed articulation are not encoded. |
| “Relative duration: each value is half the previous one” | Read left to right: 4→2→1→1/2→1/4; every ratio is 1/2. | This orders the displayed five symbols, not every possible rhythmic value. |
| 2/4,3/4,4/4 top numbers and bottom 4 | Two, three or four quarter-note beats per bar. | The “top = beats” rule is restricted here to these simple meters. |
| 6/8; “6 eighth-note units per bar”; two groups of three | Conventional compound-duple reading: two dotted-quarter beats, each three eighths. | Very slow or stylistically different performances can count differently; this asset explicitly chooses the conventional two-beat reading. |
| “1 la li 2 la li” / Beat 1 / Beat 2 | Counting aid for two groups of three subdivisions. | Syllables are illustrative, not the sole correct counting system. |
| Quarter/dotted-quarter beat, BPM | At BPM B, one main beat is 60/B seconds. Bar duration is beatsPerBar×60/B; compound subdivisions last one third of a beat. | No tempo change, expressive timing or audio. Selected pulses are emphasis, not a measured dynamic pattern. |

## 8. Cadences

These are chord-function examples **at a phrase ending**, as the subtitle states. A bare chord pair anywhere in a piece is not sufficient by itself to establish a heard cadence.

| Kind / arrow | Chords and notes | Functional labels / basis |
| --- | --- | --- |
| Authentic V→I | G major: G B D → C major: C E G | Dominant to tonic in C major. |
| Plagal IV→I | F major: F A C → C major: C E G | Subdominant to tonic. |
| Half I→V | C major: C E G → G major: G B D | One example of ending on the dominant; other approaches to V exist. |
| Deceptive V→vi | G major: G B D → A minor: A C E | Dominant to submediant, a conventional deceptive resolution in major. |

Basis: conventional Western tonal-harmony terminology and C-major diatonic triads. Uppercase/lowercase Roman numerals distinguish major/minor quality. No perfect-authentic-cadence label is used because bass inversion and soprano scale degree are unspecified. The animated change in card emphasis is presentation only; there are no invented note-to-note voice-leading trajectories, promises of consonance or emotion, or generated sound.

## 9. Equal temperament

| On screen | Basis | Limit |
| --- | --- | --- |
| Twelve-tone equal temperament; f(n)=440×2^(n/12) Hz | Let adjacent frequency ratio be r. Twelve equal ratios span an octave: r^12=2, so r=2^(1/12). Multiply reference frequency by r^n. | Specific to 12-TET and the chosen A4 reference. |
| ×2^(1/12)≈1.059463 | Rounded ratio 1.059463094359… . | Labels round, internal computations do not round each step. |
| n=0..12, selected frequency; A4 at 0, A5 at 12 | n=1: 466.1637615… Hz; n=7: 659.2551138… Hz; n=12: 880 Hz. Display uses up to two decimals. | n counts semitones above A4, not piano key number or an inclusive interval number. |
| 440,660,880 vertical guides; exponential connecting line | Linear vertical Hz scale. Samples follow the formula. | 660 Hz is a guide value and the pure 3:2 fifth above 440, not the tempered n=7 result. The continuous curve between integer semitones is a mathematical extension. |
| “Equal pitch steps: equal ratios, not equal Hz differences” | Each ratio is constant; differences increase with frequency: f(n+1)−f(n)=f(n)(r−1). | No assertion that all tuning traditions use this division. |

## 10. Harmonic series

| On screen / motion | Basis | Simplification |
| --- | --- | --- |
| Fundamental f₁; harmonic n at n×f₁ | Definition of harmonic multiples. For the default 110 Hz: 110,220,330,440,550,660,770,880. | Not every partial of every source is harmonic; some modes can be absent or weak. Harmonic 1 is the fundamental, not the first overtone. |
| Equally spaced bars, index n=1..8, frequency (Hz) | Frequencies differ by f₁; the plotted frequency positions are proportional to n. | Horizontal frequency scale changes when f₁ changes; it is not a logarithmic pitch axis. |
| “Amplitudes 1/n: illustrative; real spectra vary” | Heights use 275/n px as an explicitly chosen example of relative amplitude. | Not a universal instrumental spectrum, power spectrum, loudness curve or measured data. |
| Ideal fixed string, modes n=1..4 | Fixed ends require y(0)=y(1)=0. Spatial functions sin(nπx) have n half-waves and nodes j/n. In an ideal nondispersive string, f_n=n f₁. | No stiffness, damping, plucking-location model or nonlinearities. Each row is a separate mode, not their sum. |
| Equal drawn amplitudes; slowed ×220 | y=sin(nπx)cos(2π n f₁ t/220). This preserves relative modal frequencies while slowing physical motion by 220. | Row amplitudes are equal for clarity, unlike the separate 1/n spectrum illustration. They are different teaching views, not the same instrument measurement. |
| No higher-harmonic note names | Integer multiples are exact in this model. | The third, fifth, seventh, etc. harmonics do not in general coincide exactly with 12-TET notes. No such equivalence is implied. |

## Review captions and remaining verification

Showcase JSON labels restate the facts above. Parts JSON labels name inspection operations, not additional music claims. “Outlined”, “exploded”, and “pulled-out” are diagnostic views. The rhythm fixture shows 6/8, while simple meters are available through the same asset and checked offline. The two interval fixtures show a major third and diminished fifth; every documented code is checked.

The fact scope is deliberately bounded: no narrated films, hearing experiments, full notation engine, instrument acoustics model or claims of universal musical aesthetics. Offline tests establish the mathematical and drawing contracts under estimated text metrics. Actual glyph shapes, optical spacing, visual interpretation and final teaching clarity still require Claude's browser render review.

## How does the circle of fifths work?

### Bibliography for this page

Source read dates follow the supplied research record of 23 December 2026. Scale membership and tuning differences are calculated from its definitions.

- [C-HC] College of the Holy Cross, Math and Music, section 2.4 handout, undated; read 23 December 2026: //mathcs.holycross.edu/~groberts/Courses/MA110/Handouts/CircleofFifths.pdf
- [C-PS] University of Puget Sound, Music Theory for the 21st-Century Classroom, Major Key Signatures, undated; read 23 December 2026: //musictheory.pugetsound.edu/mt21c/MajorKeySignatures.html
- [C-LT] LibreTexts, Understanding Basic Music Theory, section 6.7, undated; read 23 December 2026: //human.libretexts.org/Bookshelves/Music/Music_Theory/Understanding_Basic_Music_Theory_(Schmidt-Jones)/06%3A_Notes_and_Scales/6.07%3A_The_Circle_of_Fifths
- [C-ET] HyperPhysics, Equal Temperament, undated; read 23 December 2026: //hyperphysics.phy-astr.gsu.edu/hbase/Music/et.html
- [C-CT] HyperPhysics, Cents, undated; read 23 December 2026: //hyperphysics.phy-astr.gsu.edu/hbase/Music/cents.html

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| C001 | A clockwise fifth is seven piano keys to the right, black ones included. | [C-HC], [C-PS]. Seven half-step moves from a starting note; the starting key is not counted as a move. The name fifth counts letter names inclusively. A sharp is one half step, one piano key, higher; a flat is one lower. |
| C002 | Twelve notes run clockwise C G D A E B F♯ C♯ G♯ D♯ A♯ F. | [C-HC]. Calculated by repeated addition of seven half steps modulo twelve, in equal temperament. Sharp spellings only in the drawing. |
| C003 | A major scale is seven notes with one home note; C major is C, D, E, F, G, A and B. On the ring those seven are neighbors: F C G D A E B. | [C-HC], C-to-G comparison, extended by calculated comparison with the whole, whole, half, whole, whole, whole, half pattern. Playing order and ring order hold the same seven notes. |
| C004 | The home note is the second neighbor counting clockwise from the band's trailing end. | Calculated from C003 for C, G, D and A. One outline travels with the band; the home letter changes only on landing. |
| C005 | F leaves and F♯ joins for G major; C leaves and C♯ joins for D major; G leaves and G♯ joins for A major. The other six stay. | [C-HC], [C-PS], calculated with C003. Notes occupy fixed positions: F does not become F♯ in place. Neighboring major scales share six of seven pitch classes. |
| C006 | C, G, D and A major have 0, 1, 2 and 3 sharps; none, F♯, F♯ C♯, and F♯ C♯ G♯. | [C-HC], [C-PS]. Names and counts use the existing shared music model, checked against the calculated scale sets. |
| C007 | Each step shown adds one sharp. From C, steps the other way add flats. | [C-HC], [C-PS], [C-LT]. Starting from a scale with sharps, steps the other way first take sharps away. The drawing stops at A major, with no flat or minor spellings. |
| C008 | In equal temperament, twelve fifths make exactly seven octaves and lead back to the starting note. | [C-HC], [C-ET]. Twelve times seven equals eighty-four half steps, the same as seven times twelve. An octave is the distance from one C to the next, twelve half steps. |
| C009 | A pure fifth has a frequency ratio of 3 to 2; a piano fifth is tempered. | [C-ET], [C-CT]. Calculated: the pure fifth is about 701.955 cents and the equal-tempered fifth is 700 cents. Piano wording refers to equal-tempered note relationships, not a measurement of every instrument. |
| C010 | Twelve pure fifths would overshoot seven octaves by about a quarter of a half step. | [C-ET], [C-CT]. Calculated: twelve times 1200 log2(3/2), minus 8400, is about 23.46 cents; one half step is 100 cents. About 1.955 cents narrower per fifth closes the equal-tempered ring. |
| C011 | Each circle is a note, not a key signature; the band is one major scale and the outline marks home. | C002-C006. The ring diagrams note order, not where piano keys sit. Geometry and playback speed are schematic and make no measured distance or tempo claim. |
| C012 | The circle shows which scales are close, not which chords sound good. | [C-LT], shared-note interpretation with C005. No chord recommendations, musical taste measurement, minor scales or composition rules are depicted. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Twelve fixed note circles and names; one thick band; one traveling home outline; a two-line scale name; four existing rows. | Complete calm opening. C major covers F C G D A E B, with C outlined. Every row and its unresolved state already exists. Each row is one scale, every ring circle is one note. |
| Amber reading cursor traces the seven neighbors at 0.6-2.6 seconds, with a small local swell. | One sequential reading gesture, not a played tune or measured rhythm. Its path stays outside the note names. The transient cursor is unowned and not offered as a lasting part. |
| The band and its home outline rotate thirty degrees clockwise at 2.8-4.8, 6-8 and 9.2-11.2 seconds. | One retained object moves at a time. Only the two end-note states exchange, both outlined in amber while they do; the six shared notes never dim. The band has exactly seven note centers inside at every rest pose. |
| The center name changes on landing; the next row's existing bar grows at 4.8-5.8, 8-9 and 11.2-12.4 seconds. | The row records the landed scale. A question mark remains until completion, then the true count and names replace the unresolved state. A bar measures completion only, not a count, probability or pitch. |
| Counts are 0, 1, 2, 3; the latest sharp within each row is amber. | Model-backed note names and exact integers. No number counts through false intermediate values. The final A-major window is D A E B F♯ C♯ G♯, with A outlined, held from 12.4 to 16 seconds. |
| Night lab palette; title 44, stage and note 36, note names 40, row names 44, counts 64 and home letter 84 design pixels. | Title, stage and note obey labels:false; depicted note and scale names stay. All lasting paint belongs to named parts. The drawing has no keyboard, staff, chords, second ring or audio. |
