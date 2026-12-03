# Music and sound design assets

Ten reusable Canvas2D pieces, loaded by the appended entries in `explain/_manifest.js`.
They use the existing `FLAT` palette, typography, paths, ground and animation helpers.
They produce visual assets only: no sound, narration, video or browser resources.
All ten are implemented; browser render/visual acceptance remains **pending**.

## Common call and state

```js
EXPLAIN.audioADSR.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:1.8, labels:true, alpha:1,
  highlight:'sustain',
  parts:{sustain:{dx:60, dy:-30, scale:1.1}}
});
```

Every piece is also registered at `EXPLAIN.pieces.<name>`. All calls take
`draw(ctx, V, o={})`. An omitted view is identity. Coordinates are local 1280×720
design pixels. `V` accepts finite `ox`, `oy`, and positive `s` (bounded .001–100).
The label size is 36 design pixels, with 44-pixel titles, and scales with the view.
The standard showcase uses scale 1. Leave room for text when composing smaller views.

`p` defaults to 1, clamps to 0–1 and builds the drawing without changing the
reported physical values. `t` is a finite clock in seconds, default 0; its display
meaning is specified below. `alpha` defaults to 1 and clamps to 0–1. `labels:false`
keeps symbols, values, names, card bodies, axes and real colour keys; titles, caveats, notes and detached commentary hide. See [Labels](../../PARTS.md#labels). No audio-rate simulation occurs.

`highlight` accepts an exact captured ID, a local ID stem, an array of IDs, or an
object `{id:amount}`. Parent highlights propagate to their children. Native
`parts[id].highlight` takes precedence, including an explicit zero. All pieces
support `parts`, `only`, `except`, independent `parts[id].p`, hide, alpha, screen
translation, scale, rotation and custom origin as specified in `PARTS.md`.
Groups are containment, not implied signal connections. Sibling routing edges
stay independent unless they are actual children of a channel.

Each part resolves build/highlight inside its scope. Parent build progress does
not accidentally prevent a child from building at whole-piece `p:0`. Labels are
children of the teaching object they describe; global title, axes and notes are
separate. No `parts.clip` fallback is used. All drawing callbacks are synchronous,
deterministic, free of random inputs and restore their canvas state.

Finite numeric options are clamped to the documented display ranges. Nonfinite
numbers use defaults. Unknown enum values use the documented default. Options
must be ordinary objects; null options and hostile getters are not supported.
These are explanatory models, not audio processors or measurement tools.

## Pieces

| Piece / source in `explain/pieces/audio/` | Options beyond common state | Animation and inspectable model | Principal parts and limits |
| --- | --- | --- | --- |
| `audioSoundWaves` / `sound-waves.js` | `amplitude:.8` (0–1), `frequency:440` (110–660 Hz), `richness:.5` (0–1) | `t` shifts phase at 0.5 displayed cycles/s for a 220 Hz signal; same 20 ms windows in every comparison. `sample(ms,o)` computes the illustrated normalized signal (its default frequency is 220 Hz). | `amplitude`, `frequency`, `timbre` each contain `name`, `reference`, `changed`, `reference-label`, `changed-label`. Pressure/signal versus time, not the shape of air in space. Timbre panel is only a harmonic-balance example. |
| `audioWaveforms` / `waveforms.js` | `mode:'gallery'` or `'detail'`; detail `kind:'square'` (`sine`, `square`, `saw`, `triangle`), `terms:9` (integer 1–15 harmonic slots) | `t` shifts one cycle in six seconds. `sample(kind,cycles)`, `harmonic(kind,n)`, `fourier(kind,cycles,terms)` expose the math. | Gallery groups `sine`, `square`, `saw`, `triangle` each own `name`, `wave`, `harmonics/harmonic-N/index`. Detail roots `ideal`, `reconstruction`, `harmonics`, `spectrum-name`. Bars are magnitudes relative to the fundamental; signs/phases remain in the Fourier sum. First five harmonic slots in gallery, up to 15 in detail. Ideal jumps are polyline-sampled; not a band-limited digital oscillator. |
| `audioADSR` / `adsr.js` | `attack:.4` (.1–1.5 s), `decay:.6` (.1–1.5 s), `sustain:.45` (0–1), `hold:1.4` (.2–3 s), `release:1` (.1–2 s), `cursor` seconds | `cursor` overrides `t`; marker clamps to 0–total. `state(o)` returns `a,d,s,h,r,noteOff,total`; `value(seconds,o)` is the amplitude gain. | `attack`, `decay`, `sustain`, `release` own their curve segment, `name`, `value`; `gate/label`, `playhead`, `axes`. Linear envelope with note-off after attack+decay+hold; no early release/retrigger. Hold is example note timing, not an ADSR stage parameter. |
| `audioSynthesis` / `synthesis.js` | `fundamental:220` (80–440 Hz), `cutoff:700` (100–4000 Hz), `gain:.55` (0–1) | `t` shifts phase over five seconds and routing dots over two. `signal(cycles,o,stage)` accepts `oscillator`, `filter`, `amplifier`. | `oscillator`, `filter`, `amplifier` each own `name`, `wave`, `kind`, `value`; `route-0`, `route-1`, `envelope/label`. Nine-harmonic saw, steady-state Butterworth low-pass including phase, constant gain. Envelope control is a schematic arrow; it is not secretly applying ADSR. |
| `audioFilter` / `filter.js` | `cutoff:1000` (100–10000 Hz), `q:Math.SQRT1_2` (.5–3), `probe` Hz (20–20000) | `t` sweeps log frequency over eight seconds unless `probe` is supplied. `response(hz,o)` returns `magnitude`, `phase` in radians, `db`. | `axes`, `reference`, `response`, `cutoff/label`, `probe`, `readout`. Exact analog second-order response, sampled on a log axis. Plot is clipped numerically at −48 dB; Q-dependent f₀ is not always a −3 dB frequency. No digital sample rate/aliasing model. |
| `audioEQ` / `eq.js` | `mode:'ranges'` or `'eq'`; `center:1000` (100–8000 Hz), `gain:6` (−12–12 dB), `width:1` (.25–2 octaves); `probe` Hz | `t` sweeps a log-frequency marker over eight seconds. `eqGain(hz,o)` exposes the illustrative bell; `ranges` contains four note-boundary records. | Ranges: `axes`, `range-piano`, `range-bass`, `range-guitar`, `range-flute`, `probe`; each range owns `name`, `notes`, `limits`. EQ: `axes`, `curve`, `center/label`, `probe`. Instrument assumptions below; not full spectra. Bell width is Gaussian standard deviation in octaves, not Q or a manufacturer's bandwidth. |
| `audioCompression` / `compression.js` | `mode:'curve'` or `'timing'`; `threshold:-18` (−30–−6 dB), `ratio:4` (1–12), `attack:.1` (.02–.6 s), `release:.5` (.05–1.2 s), `cursor` s | Curve operating point traverses −48 to +6 dB over six seconds. Timing cursor overrides `t` and clamps to 0–5 s. `params`, `transfer`, `timing` expose the model. | Curve: `unity`, `transfer`, `threshold/name,value`, `ratio-example/ratio,input,output`, `playhead`, `axes`. Timing: `input/label`, `reduction`, `attack/label`, `release/label`, `playhead`, `axes`. Hard knee, no makeup, dB-domain exponential gain smoothing; not a detector/circuit simulation. |
| `audioSpace` / `space.js` | `delay:.4` (.15–.7 s), `feedback:.55` (0–.8), `rt60:1.8` (.5–3 s), `cursor` s | `cursor` overrides `t`, clamps to 0–3.2 s. `delayTaps(o)` and `reverbAmplitude(elapsed,o)` expose the models. | `delay` owns `axes`, `name`, `dry`, `echo-N`, `settings`, `probe`; `reverb` owns `axes`, `name`, `dry`, `reflection-0`…`63`, `decay`, `rt60-marker/label`, `probe`. Up to six echoes inside three seconds. Positive synthetic magnitudes, not pressure waveforms, a room simulation or measured impulse response. |
| `audioDecibels` / `decibels.js` | `mode:'ratios'` or `'loudness'`; optional `db` (0–40 dB) | Omitted `db` scans 0–40 over eight seconds. `ratios(db)` accepts −120–120 for calculation and returns `amplitude`,`power`. Loudness mode has a small symbolic pulse only. | Ratios: `scale/tick-0`…`tick-40` (each `db`,`amplitude`), `scale/name`, `probe`, `readout/level,amplitude,power`, `formulas`. Loudness: `physical`, `perception`, `reference`. Equal impedance; relative levels only. No dB SPL/dBFS/LUFS equivalence, hearing safety or universal loudness estimator. |
| `audioMix` / `mix.js` | `tracks`: up to three `{id,name,level,pan}`; level −36–0 dB, pan −1–1. Default bass −6/−.6, voice −3/0, keys −9/.65. | `t` drives routing dots over two seconds. `gains(level,pan)`, `tracks(o)`, `defaults` expose pan law and normalized data. | `stage/left,right,center`; `channel-ID/source/name`, `routes/left,right`, `fader/name,value,gain`, `pan/value`. Level faders and pan markers show settings, not metering. Stereo image schematic, no distance or acoustics; no summed bus, clipping or stereo correlation claim. |

Each piece also owns `title/heading`, `title/subtitle`, `note` where applicable.
Capture any exact option set with `EXPLAIN.parts.capture`; optional/mode-dependent
parts are absent outside that mode. Echo count changes with delay spacing.
Keep mix track IDs stable across a timeline. IDs must match `[a-z][a-z0-9-]*` and
be unique; missing/invalid/duplicate IDs get deterministic `slot-N` fallbacks.
Names are limited to 14 characters; an empty/invalid tracks list uses defaults.

Instrument ranges use A4=440 equal temperament: piano A0–C8; standard four-string
bass E1–G4 and six-string guitar E2–E6 assuming 24 frets; flute C4–C7 as an example
conventional range. Alternate tunings, string counts, fret counts, flute extensions
and performer capabilities change these. Ranges describe fundamentals, not where
an instrument's entire spectrum ends. A mix or EQ lesson must not interpret these
bars as isolated, exclusive frequency territories.

## Reuse and parts example

```js
const V = {ox:0, oy:0, s:1};
const o = {p:1, t:.6, labels:true, cutoff:700};
const parts = EXPLAIN.parts.capture(c => EXPLAIN.audioSynthesis.draw(c,V,o));
// Pull out the filter and all its real child labels/curve.
EXPLAIN.audioSynthesis.draw(ctx,V,{...o,except:['filter'],alpha:.35});
EXPLAIN.audioSynthesis.draw(ctx,V,{
  ...o,only:['filter'],parts:{filter:{dx:180,dy:30,scale:1.1}}
});
// Build an individual object even while the rest is unbuilt.
EXPLAIN.audioSynthesis.draw(ctx,V,{
  p:0,only:['filter'],parts:{filter:{p:1}}
});
```

These same calls can be descriptors for `EXPLAIN.motion.pullOutPart` or other
native part adapters. The pack does not need to wrap or modify the motion kit.
Only `FLAT`, `film.js` and `parts.js` are dependencies. No other pack is called;
the brief's related `music` pack is absent from the supplied library.

## Review and verification

`scenes/_assets-audio.js`: 19 independent labelled stills at 24 fps, duration 19/24.
`assets/audio/showcase.json`: matching `{frame,label}` list. Request exact frames
0–18; these are review slots, not a play-through video.

`scenes/_parts-audio.js`: ADSR sustain, synthesis filter and mix voice channel;
outlined, exploded, pulled out for each (9 frames, duration 9/24). Matching labels
are in `assets/audio/parts.json`. Debug labels follow the existing kit convention
and are smaller than production teaching labels; exploded/overview views scale
the pieces. Pull-outs use native `only/except` and real part transforms.

`scripts/audio_check.cjs <unique-tag>` checks model identities, runtime commands,
parts ownership and hierarchy, independent build, selection, transforms, highlight,
determinism, and estimated text bounds. Receipts are written exclusively to new
`review/audio-check-<tag>.json` files. Failed passes are retained separately.

`scripts/audio_preservation.cjs <unique-tag>` checks every pre-task file hash,
the manifest's preserved prefix, all 769 existing showcase command streams and
two reordered pack loads. It also checks all 19 new frames for load-order parity.
The stock `merge_trace.cjs` throws when it reaches the first new audio frame,
because the retained baseline has no audio pack. The unchanged trace functions
are reused by the audio preservation script; see `KIT-REQUESTS.md`.

No browser rendering was attempted. Offline bounds are approximate font metrics,
not pixels. Claude still needs to review actual typography, glyphs, diagram spacing,
outlined/exploded views and movement. Technical checks do not establish artistic
approval. Facts and assumptions are in `FACTS-AUDIO.md`.
