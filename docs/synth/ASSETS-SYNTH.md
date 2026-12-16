# Synth: reusable AI voice and face-swap drawings

Four pieces share one helper and one spectrogram implementation. The showcase contains twelve frames: the four finished pictures at p=1, four calm openings at p=0, and four midpoints at p=0.5. No piece paints a page background or uses external media.

## Files and loading

Load the shared kit and the synth manifest block in order: `_helpers.js`, `spectrogram.js`, `text-to-speech.js`, `voice-clone.js`, `deepfake.js`. The block follows craft. The scene is `scenes/_assets-synth.js`, with frame descriptions in `assets/synth/showcase.json`. Claims and drawing limits are in `FACTS-SYNTH.md`.

## Shared calling convention

```js
EXPLAIN.synthVoiceClone.draw(ctx, {ox:0, oy:0, s:1}, {
  p:0.5, t:0, alpha:1, labels:true, highlight:'voiceprint'
});
```

| Option | Meaning |
|---|---|
| p | Progress 0 to 1, default 1; page clock is 16*p seconds. |
| phase | Optional progress alias on the three page drawings. |
| t | Accepted; the page mechanisms use progress, not elapsed frame history. |
| alpha | Overall opacity, default 1. |
| labels | False hides title, current stage and note; words and numbers inside the mechanism remain. |
| highlight | Part ID, index or map; the shared parts API supports transforms and selections. |

`EXPLAIN.synthKit` owns `state`, `draw`, `part`, `text`, `title`, `stage`, `note`, `mix` and `sub`. It calls the shared kit and motion library; it contains no private motion system. Everything uses FLAT.C, a 1280 by 720 design frame, 36-pixel text and 44-pixel titles. Named parts own retained ink; travelling tokens, arrival outlines and scan outlines are transient and are not advertised parts.

## The four pieces

### synthSpectrogram

The example phrase "see you soon" on a schematic mel spectrogram and sound wave. A scan reads the same time position across both. Options also accept `voice` (0, 1 or a voice settings object) and `sounds` (a sound sequence). The waveform is silent illustration data, not an audio asset.

Parts: `title`, `stage`, `axes`, `spectrogram`, `words`, `wave`, `note`.

### synthTextToSpeech — Transformation

One example sentence on three lanes. The money expression splits and reorders into spoken words; the spectrogram fills slice by slice; a vocoder scan turns it into a wave. The final note distinguishes naturalness from correctness. Uses `motion.transformation`, with 1.3-second holds and three changes of 3.6 seconds.

Parts: `title`, `stage`, `lanes`, `sentence`, `rewrite`, `spectrogram`, `wave`, `note`.

### synthVoiceClone — Flow

The complete diagram starts with the clip's teal wave, empty voiceprint slots, a synthesizer holding new words, and the output in a default blue voice. Shared `motion.mover` and `motion.arrival` carry the clip (1.2-3.2 seconds), the encoder result (3.6-5.4), then a labelled voiceprint (7.6-9.6). Bars rise in four groups during 5.4-7.2. One scan changes both output representations during 9.8-13.8. The final picture holds through 16 seconds. The scan combines synthesis and vocoding for space; the page explains the separate vocoder.

Parts: `title`, `stage`, `routes`, `clip`, `encoder`, `voiceprint`, `synthesizer`, `output-label`, `spectrogram`, `wave`, `note`.

### synthDeepfake — Transformation

An invented tilted face becomes a small code, then a second identity with the same raised eyebrows and single-path open O mouth. B has a narrow light-blue oval face and short dark hair; A has a wider teal face, long dark-teal hair and round glasses growing from the eye dots. Twelve retained code points carry the change; jaw, chin and hair points have zero area on finished faces. A face boundary remains throughout; the seam softens at the end. The frame label changes at the start of encoding and decoding. The fixed method diagram includes both decoders. Uses `motion.transformation` with two-second holds and three changes of 8/3 seconds. The code dots are a teaching symbol, not the model's actual data format.

Parts: `title`, `stage`, `frame`, `frame-label`, `face`, `seam`, `method-routes`, `encoder`, `code`, `decoder-a`, `decoder-b`, `example`, `note`.

## Shared spectrogram library

These methods are on `EXPLAIN.synthSpectrogram`; no second spectrogram or wave painter is needed. The caller supplies a named part scope when using a painter inside another piece.

| Call | Contract |
|---|---|
| `VOICES` | Two frozen schematic voice settings: `{f0, scale}` for fundamental pitch and resonance spacing. |
| `energy(sounds, voice, cols, bands)` | Returns `{cells, loud}`, normalized 0-1 values; defaults to voice 0, 40 columns and 20 bands. |
| `paint(ctx, options)` | Grid options: `x,y,w,h,cols,bands,sounds,voice,tint,to,rest,lit,hot`. `to` is a column count; `rest:{voice,tint}` fills later columns with another voice. `lit` outlines one column amber. |
| `wave(ctx, options)` | Wave options: `x,y,w,h,sounds,voice,color,to,rest,width`. `to` is progress 0-1; `rest:{voice,color}` supplies the later wave, otherwise a flat line. |
| `waveAt(u, sounds, voice, cycles)` | Schematic sample at normalized time u, approximately -1 to 1. Optional cycles sets carrier cycles across the whole axis; the wave painter chooses it from its width for readability. |

`sounds` contains `[kind, length, f1, f2]` entries. Lengths are relative. Kinds: `v` vowel, `l` glide/liquid, `n` nasal, `f` hiss, `s` stop and `g` silence. Vowels use resonance frequencies f1/f2 in Hz; hiss uses f1 as its lower frequency. This is a simple teaching voice model, not a trained synthesizer or measured speech. `paint` tints are `teal` and `blue`; wave colours come from FLAT.C. The painters are pure and deterministic, so seeking backwards works.

A film scene from another pack can load the synth helper and spectrogram through the manifest, then call the library directly:

```js
const K = EXPLAIN.kit, S = EXPLAIN.synthSpectrogram;
const sounds = [['f',1,4000], ['v',2,300,2300], ['g',0.5]];
const progress = FLAT.clamp(t / 4);
K.scope(ctx, {id:'spoken-example', kind:'group'}, () => {
  S.paint(ctx, {x:200,y:220,w:800,h:200,sounds,cols:40,bands:20,
    voice:S.VOICES[1],tint:'teal',to:40*progress,
    rest:{voice:S.VOICES[0],tint:'blue'}});
  S.wave(ctx, {x:200,y:470,w:800,h:100,sounds,voice:S.VOICES[1],
    color:FLAT.C.tealLt,to:progress,
    rest:{voice:S.VOICES[0],color:FLAT.C.blueLt}});
});
```

Site page bundles load only their own pack and the shared kit; the cross-pack example is for a film scene whose manifest already loads synth.
