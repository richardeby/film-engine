# Facts: music and sound design

This records the labels, quantities, shapes and motion in the ten audio pieces and
their 19 review states. All use relative/example quantities, except the defined
frequency and time units and explicitly specified note frequencies. No recordings,
measurements, population statistics, instrument samples or narrated films are used.

The task prohibits network access. No online sources were consulted. The references
below identify the established textbook basis, not freshly inspected quotations or
page-level verification. Equations are stated here and evaluated by the offline
checks. The exact external wording/page locations remain **UNVERIFIED**. Rendered
appearance is also pending; algebraic correctness does not establish legibility.

## Basis and shared conventions

| Key | Basis |
| --- | --- |
| B1 | Fourier series of periodic functions, derived by integrating the waveform against sine/cosine basis functions. General reference: Julius O. Smith, *Spectral Audio Signal Processing*; Curtis Roads, *The Computer Music Tutorial*. Signed coefficients and explicit formulas appear below, so no unseen graphic or empirical spectrum is needed. |
| B2 | Oscillators, amplitude envelopes, subtractive synthesis, filtering, delay and mixing: Roads, *The Computer Music Tutorial*; Udo Zölzer (ed.), *DAFX: Digital Audio Effects*. These pieces are bounded teaching models, not implementations of a named commercial product. |
| B3 | Standard second-order low-pass transfer function and complex frequency response. Direct derivation from `H(s)=ω₀²/(s²+(ω₀/Q)s+ω₀²)`, with `s=jω`. |
| B4 | Decibel definitions: `10 log10(P/P_ref)` for power and `20 log10(A/A_ref)` when power is proportional to amplitude squared. General reference: Ken C. Pohlmann, *Principles of Digital Audio*. Exact consequences are calculated below. |
| B5 | Pitch, timbre and loudness are perceptual attributes, with dependence on spectrum and time. General reference: Brian C. J. Moore, *An Introduction to the Psychology of Hearing*. The +10 dB/twice-loud statement is explicitly a rough rule, never an exact prediction. |
| B6 | Equal-tempered note frequencies: `f(n)=440×2^((n−69)/12)`, with MIDI note 69 representing A4. Instrument examples use stated strings/frets and selected note bounds. General instrument context: Fletcher & Rossing, *The Physics of Musical Instruments*. The flute example is a conventional teaching range, not a measured or universal performer limit. |

Colours have semantic roles from `FLAT.C`: teal/blue structures and comparisons,
amber signals or selected quantities, coral highlights, light text on navy. They
are conventions, not physical properties. All marks are flat schematics.

Titles identify topics. Axis names state the plotted variables. `Hz` means cycles
per second; `s` means seconds; `k` on frequency ticks means thousands of hertz.
Numeric text rounds displayed values; plotted values use unrounded calculations.
Horizontal log axes use `x = x_left + width×log10(f/20)/3`, so 20, 200, 2000 and
20000 Hz are equally spaced. They are chart limits, not a claim about every person's
hearing range. Time axes are linear unless described as a slowed display.

Build `p` reveals/fades the illustration without changing a physical number.
Moving probes and bright routing dots are reading aids, not particles, recorded
sound, measured meters or sound travelling at a specified speed. Global `t` is a
display clock. Arbitrary moved/exploded parts are editing demonstrations, not new
physical configurations. Debug IDs and frame labels are editorial metadata.

## 1. Sound: amplitude, frequency, timbre

| On-screen label/shape/motion | Claim and basis | Simplification / limit |
| --- | --- | --- |
| “Sound: amplitude, frequency, timbre”; “Pressure / signal versus time”; equal 20 ms windows | Plots are time-domain pressure/signal examples at a fixed observation point. A sinusoid's amplitude and frequency can vary separately. B1, B2. | Air's longitudinal motion is not drawn; a wavy plotted line is not a transverse air wave. Units are normalized relative amplitude. |
| “Amplitude”; “0.35 peak” versus the configured peak (default 0.8) | For the pure sine examples, `y=A sin(2π f τ + phase)`. Peak relative magnitude is A. Both use 220 Hz. | Does not equate amplitude directly with perceived loudness. The finite line samples approximate a continuous curve. |
| “Frequency”; “220 Hz” versus configured frequency (default 440 Hz) | Number of cycles in the same window is `f×0.020`: 4.4 cycles at 220 Hz, 8.8 at 440 Hz, 13.2 at 660 Hz. | Display scroll is greatly slowed; no playable sound is generated. |
| “Timbre”; “Sine” versus “Sine + 3rd harmonic” | Example is `A[sin(φ)+r sin(3φ)]/(1+r)`, with default r=.5. Same fundamental; different harmonic balance. B1, B5. | Division by 1+r bounds amplitude, but does not match exact peak or RMS level between timbres. Timbre has more dimensions than a static spectrum. |
| “Slowed display • timbre also changes through time.” | Temporal envelope/attack and changes in spectrum can affect timbre. B5. The 220 Hz display scroll is .5 cycles per display second. | This piece does not model real instruments, noise, inharmonicity, pitch perception or equal loudness. |

## 2. Waveforms and harmonics

Let θ be phase in radians and n a positive integer. The ideal shapes have unit
peak and zero mean. A discontinuity's exact plotted value is the midpoint zero.
This does not remove the jump in its limiting values.

| Label | Signed sine-series coefficients `a_n` | Relative magnitude bars |
| --- | --- | --- |
| Sine | `a_1=1`, all others zero | Fundamental only. |
| Square (50% duty) | Odd n: `4/(πn)`; even n: zero | Odd harmonics, `1/n` relative to the fundamental. |
| Saw (rising between jumps) | `2(−1)^(n+1)/(πn)` | Every integer harmonic, `1/n`; alternating signs affect phase, not bar height. |
| Triangle | Odd n: `8(−1)^((n−1)/2)/(π²n²)`; even n: zero | Odd harmonics, `1/n²`. |

Basis: direct Fourier integration (B1). The implemented ideal saw is
`2(u−floor(u+.5))`, u in cycles; triangle is `(2/π)asin(sin(2πu))`.
Square is +1 in the first half-cycle and −1 in the second.

“Left: ideal signal • right: magnitude relative to fundamental”, harmonic-number
labels 1–5 and the footer “square/triangle: odd • saw: all integers” describe those
equations. Harmonic 1 is the fundamental. Zero bars have a small baseline dot to
preserve the slot, not a nonzero harmonic.

Detail mode's “Blue: ideal • teal: finite Fourier sum” plots
`Σ(n=1..N) a_n sin(nθ)` with N=`terms`. The default “nine-slot” square example has
five nonzero harmonics (1,3,5,7,9), not nine odd harmonics. The “Relative harmonic
magnitude” bars correspond to those same slots. “Finite sum • rounded corners;
overshoot near jumps” identifies truncation and the Gibbs phenomenon; increasing
terms does not eliminate the limiting relative overshoot at a discontinuity.

**Simplified:** gallery spectra show only five slots, although ideal square/saw/
triangle series extend indefinitely. Polyline drawings sample ideal discontinuities.
No antialiasing, sample-rate, bandwidth or real oscillator performance is claimed.
Moving phase preserves harmonic magnitudes; Fourier phase signs remain in the sum.

## 3. ADSR

“Attack → decay → sustain while held → release at note-off” describes one
amplitude envelope. Let A,D,H,R be attack, decay, hold and release times; S the
sustain amplitude; `off=A+D+H`. The value is zero before t=0, then:

| Label / segment | Exact illustrative value | Default |
| --- | --- | --- |
| Attack | `t/A`, 0≤t<A | 0.4 s to gain 1 |
| Decay | `1−(1−S)(t−A)/D`, A≤t<A+D | 0.6 s down to 0.45 |
| Sustain | S, A+D≤t<off | 45% level; held 1.4 s in this example |
| Release | `S[1−(t−off)/R]`, off≤t<off+R | 1 s down to zero |
| Note-off, playhead, amplitude-gain axis 0…1 | Note-off begins release; marker is evaluated at its exact plotted time | Default note-off 2.4 s, total 3.4 s |

Basis: B2 and the explicit piecewise definition. “Sustain is a level, not a
duration” prevents confusing S with the chosen key-hold time. The time cursor
clamps after one complete event; there is no unmarked cyclic retrigger.

**Simplified:** linear amplitude segments, no early note-off, velocity modulation,
exponential curves, release from an interrupted attack, legato or retrigger behavior.

## 4. Subtractive synthesis

| Label / visual | Claim and basis |
| --- | --- |
| “Generate harmonics → remove some → control the level” | Classic oscillator→filter→amplifier topology (B2). The low-pass attenuates harmonics progressively, rather than deleting everything above a hard edge. |
| Oscillator / “9-harmonic saw” / Hz | Finite saw sum with n=1…9 and the coefficients above. Fundamental defaults to 220 Hz. |
| Filter / Low-pass / “700 Hz cutoff” | Second-order Butterworth analog response, Q=1/√2. Each component is multiplied by its magnitude and shifted by its phase. At f₀ the amplitude is 1/√2, approximately −3.01 dB. B3. |
| Amplifier / Amplitude gain / 55% | Constant multiplier .55 by default, applied after filtering. This is linear amplitude gain, not power percentage. |
| Envelope can drive gain; separate control arrow | An envelope can control the amplifier's gain over time (B2). This arrow is schematic; the waveform here uses the constant displayed gain. |
| Shared scale / steady-state model / symbolic control | All three signals share scale and phase time, so plotted differences follow the model. |

**Simplified:** steady-state response, no filter transients, saturation, self-
oscillation, modulation synthesis or audio-rate rendering. Routing dots communicate
signal direction, with arbitrary speed. A richer oscillator, noise source or
time-varying control is outside this piece's scope.

## 5. Low-pass cutoff and resonance

For `r=f/f₀`, `H(jr)=1/(1−r²+jr/Q)`. Magnitude is
`1/sqrt((1−r²)²+(r/Q)²)` and phase `−atan2(r/Q,1−r²)` (B3).
“Second-order analog model • high frequencies are attenuated” states this model,
not a universal filter characteristic.

“Gain (dB)” uses `20 log10(|H|)`; the dashed horizontal zero is unity gain, not
silence. “Frequency (Hz, log)” uses decade spacing. Readouts Q and f₀ report the
configured values; “at f₀” is exactly `20 log10(Q)` dB.

At DC, gain is one. Q=1/√2 gives a monotonic Butterworth response and
`|H(f₀)|=1/√2`, −3.0103 dB. When Q>1/√2, a resonant peak appears at
`f_peak=f₀ sqrt(1−1/(2Q²))`. For Q=2, f_peak≈935.4 Hz at f₀=1000 Hz;
gain at f₀ is 2 (+6.0206 dB), while the nearby peak is slightly higher.
High-frequency asymptotic slope is −40 dB/decade (about −12 dB/octave).

**Simplified:** the “cutoff” control is f₀ (the natural frequency), not a claim
that every Q has −3 dB at f₀. This is why the footer says “f₀ is −3 dB only at
Q ≈ 0.707”. Values below −48 dB stay on the plot's lower boundary; the footer
explicitly calls this a curve floor. Upper range +12 dB accommodates all allowed
Q values. No digital biquad, sample-rate, nonlinear resonance or actual filter is
being measured. The probe follows the same response and floor as the curve.

## 6. EQ and instrument fundamentals

The range-mode title, “Fundamentals”, note labels, numeric Hz endpoints, and the
footer “Example fundamentals; harmonics extend higher” all refer to the following
explicit examples. B6 supplies the equal-tempered frequency equation.

| Instrument label | Note bounds and assumption | Hz before display rounding |
| --- | --- | --- |
| Piano | 88-key A0–C8 | 27.5–4186.0090 |
| Bass | Standard E1-A1-D2-G2 four-string tuning, 24 frets, highest G4 | 41.2034–391.9954 |
| Guitar | Standard E2-A2-D3-G3-B3-E4 six-string tuning, 24 frets, highest E6 | 82.4069–1318.5102 |
| Flute | C4–C7 conventional example range, not a limit on every instrument/player | 261.6256–2093.0045 |

**Simplified:** continuous bars stand for discrete equal-tempered note sets, not
continuous measured spectral energy. Other configurations and techniques extend or
shift the ranges. Bass/guitar values depend specifically on 24 frets. Fundamentals
overlap and harmonics extend higher; the diagram supplies no universal EQ settings.
Flute endpoints are selected teaching notes, not a population statistic.

EQ-mode labels “change a frequency region”, “Illustrative bell”, “Gain (dB)”,
configured center Hz and gain dB refer to the defined curve
`G(f)=gain × exp[−0.5(log2(f/center)/width)²]`.
At center the dB gain is exactly the configured gain; octave offsets are symmetric.
Negative gain makes a cut. Width is the Gaussian standard deviation in octaves.

**Simplified:** this smooth frequency-shaping illustration is not the frequency
response of a specific parametric EQ circuit or digital biquad. Width is not Q,
nor a manufacturer's bandwidth control. The footer explicitly says so. B2 gives
the EQ concept; this formula is an authored mathematical example.

## 7. Compression

For input level x, threshold T and ratio R≥1, the hard-knee static curve is
`y=x` below/equal T, and `y=T+(x−T)/R` above. The dashed “unity” line is y=x.
“Input/Output (dB, relative)” uses one common arbitrary reference, not dBFS.
“Hard knee • steady-state curve • no makeup gain” limits the claim. B2, B4.

“Threshold −18 dB”, “4:1 ratio”, “12 dB over in” and “3 dB over out” follow from
the default values: x=−6 gives y=−15, or 3 dB above T. Ratio acts on the excess
above threshold, not on the whole waveform or the absolute numerical level.

Timing mode's input step is below threshold (T−12) until 1 s, above (T+12) from
1 to 3 s, then below again. The upper step is a symbolic level indicator; only
its time alignment, not its vertical distance from the lower chart, is meaningful.
Target gain reduction during the high period is `D=12(1−1/R)` dB.

| Timing label | Exact teaching model |
| --- | --- |
| Attack τ | Reduction `D[1−exp(−(t−1)/τ_A)]` from 1 to 3 s. At one time constant, 63.212% of the target change is complete. Default τ_A=.1 s. |
| Release τ | Reduction at 3 s multiplied by `exp(−(t−3)/τ_R)` thereafter. One release time constant leaves 36.788% of the preceding reduction (63.212% recovery). Default τ_R=.5 s. |
| Gain reduction (dB) | Positive values indicate attenuation; modeled output level = input − reduction. |
| “τ: 63% of the change • simplified dB-domain response” | Clarifies the definition, rather than implying all product attack/release knobs have this timing convention. |

**Simplified:** no detector rectification, peak/RMS weighting, soft knee, makeup,
lookahead, pumping, program dependence or circuit behavior. A static curve cannot
by itself show attack/release; these have a separate timing state. All numerical
examples come from the displayed model.

## 8. Reverb and delay

“Delay: distinct repeats • reverb: a dense, decaying tail” is a useful example,
not an exclusive classification: real short delays/reverbs can perceptually overlap
(B2). Both diagrams use positive normalized magnitude, not signed sound pressure.

Delay has a dry tap of magnitude one at t=0. Echo n appears at `n×delay` seconds
with magnitude `feedback^n`. Default spacing .4 s and feedback .55 give .55,
.3025, .166375, … . Only the first six echoes inside three seconds are drawn.
Feedback is an amplitude multiplier; it is not displayed as a power percentage.

The reverb tail begins at .08 s after the dry tap. Its envelope is
`A(u)=10^(−3u/RT60)` for elapsed u from tail onset, making
`20 log10(A(RT60))=−60 dB`. Default RT60=1.8 s therefore places the marker at
1.88 s on the absolute plot. The label “RT60 = 1.8 s (−60 dB)” means decay
duration, not total time from the initial dry tap. The .001 amplitude is near the
baseline because the vertical display is linear magnitude, not dB.

**Simplified:** 64 deterministic spikes under the exponential envelope represent
density, not measured reflection paths; their exact timing/heights are invented
illustrative values. The positive profile is not a signed impulse response. Real
RT60 can vary with frequency and room conditions. No room geometry, diffusion,
frequency-dependent damping, wet/dry control or calibrated reverberation estimate.
The footer identifies a synthetic magnitude sketch, not a measured room response.

## 9. Decibels and loudness

| Labels / numerical marks | Basis |
| --- | --- |
| “Decibels: equal steps, multiplying ratios”; “20 log₁₀(ratio)” for amplitude, “10 log₁₀(ratio)” for power | B4, assuming the same impedance and an amplitude quantity whose square is proportional to power. These are level differences, not absolute SPL. |
| 0, 10, 20, 30, 40 dB on equal-distance ticks | Ratios of amplitude are 1, √10≈3.16, 10, 10√10≈31.62, 100. Ratios of power are 1,10,100,1000,10000. |
| Live dB / amplitude / power readout | Inverse relations `amplitude=10^(dB/20)` and `power=10^(dB/10)`. Example +20 dB is 10× amplitude and 100× power. |
| “+6.02 dB ≈ 2× amplitude ≈ 4× power” | `20 log10(2)=6.0205999…`; the rounding and approximate symbols are intentional. |
| “Physical level change”, +10 dB, “10× power”, “≈ 3.16× amplitude” | Exact power ratio and rounded amplitude ratio, under the same assumption. |
| “Perceived loudness”, “Often ≈ twice as loud”, “A rough listening rule”, “Not a universal law” | B5. A commonly used rule of thumb, deliberately qualified. No exact doubling or universal listener response is claimed. |
| “0 dB means the reference ratio, not silence.” | A zero level difference means a ratio of one. Absolute sound-pressure 0 dB also depends on an explicit reference; the piece does not plot absolute SPL. |
| “Loudness depends on spectrum, duration, level and listener.” | B5. Physical amplitude/power ratios do not fully determine perceived loudness. |

**Simplified:** no equal-loudness contours, time/frequency weighting, masking,
LUFS calculation, loudness summation, calibration, exposure guidance or conversion
between dBFS and dB SPL. The perception panel's pulsing dot is decorative, not a
loudness metric. The ratio plot's scanning dot follows the displayed level only.

## 10. Mix: levels and panning

For a mono channel with level dB and pan p in [−1,1], define
`a=10^(level/20)`, `θ=(p+1)π/4`, `gL=a cosθ`, `gR=a sinθ`.
Then `gL²+gR²=a²`. This is the equal-power law used here (B2, B4).
At center each output is a/√2≈.707a; at hard left gL=a,gR=0, and vice versa.
“Center: L = R ≈ 0.707× gain” states these voltage/amplitude coefficients.

“Bass”, “Voice” and “Keys” are example channel names, not loaded recordings.
Their default level/pan settings are −6/−.6, −3/0 and −9/.65. The second review
state uses −12/−1, −6/0 and −3/+1. No claim of an ideal mix is attached to these
authored choices. Numeric L/R labels round the gains from the same equation.
“Pan −1”, 0 and +1 mean hard left, center and hard right; intermediate markers
are proportional to the pan control, not measured azimuth in a room.

The vertical fader is linear in dB over −36…0; it shows its setting, not signal
level metering. Stage positions are stereo-image symbols. Left/right routes and
travelling dots illustrate contribution to outputs; widths/intensities communicate
gain qualitatively, not watts or acoustic pressure. Containment keeps each source,
routes, fader, pan and captions in its channel's editable subtree.

**Simplified:** constant sum of squared channel coefficients does not guarantee
constant acoustic or perceived loudness when correlated loudspeakers sum in a room.
No bus sum, phase, correlation, headroom, clipping, loudspeaker transfer, depth or
distance model is implied. The title/subtitle explicitly identify mono channels,
equal-power pan law and a symbolic stage. No audio is played.

## Review evidence and open checks

The receipt `review/audio-check-paint-verified.json` records 157/157 offline checks,
including the equations' representative identities and all 28 review frames.
Earlier failed text-layout checks are preserved and are not rewritten as passes.
The numeric test basis is the formulas above, not sampled browser pixels.

All text shown by the supplied review calls is covered by these topic tables,
equations, units, editorial-title conventions and explicitly marked example
settings. Generated values for other documented options have the same formula
basis; they are not new empirical claims. Supplied custom mix names are user data.

Claude's remaining review: actual font widths and Unicode glyphs, overlap with
curves/routes, chart readability, sampled jumps and small harmonic bars, debug
outlines, pull-out presentation and animated state transitions. No render or
watched-playback acceptance has occurred in this task.
