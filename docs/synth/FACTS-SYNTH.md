# FACTS: synth pack (AI voices and deepfakes)

Four reusable drawings explain a spectrogram, text-to-speech, classic voice cloning and a classic face swap. The bibliography and claims below use source material recorded on 15 December 2026. Numbers describe the named systems or studies, not all systems. Example sounds and faces are invented teaching pictures.

## Bibliographic basis

- [T2] Shen et al., Tacotron 2 (2017), natural speech synthesis and mel spectrogram settings: //arxiv.org/abs/1712.05884 and //ar5iv.labs.arxiv.org/html/1712.05884
- [WN] van den Oord et al., WaveNet (2016), raw audio samples: //arxiv.org/abs/1609.03499 and //ar5iv.labs.arxiv.org/html/1609.03499
- [N406] Open-source text normalization issue 406, the reading of $18.50: //github.com/wenet-e2e/WeTextProcessing/issues/406
- [N407] Correction merged 3 December 2026, pull request 407: //github.com/wenet-e2e/WeTextProcessing/pull/407
- [VE] Wang et al., VALL-E (2023), audio codec tokens and a three-second prompt: //arxiv.org/abs/2301.02111
- [Q3] Qwen3-TTS-Base model card, three-second cloning and tokenizer frame rate: //huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base
- [SV] Jia et al., SV2TTS (Google, 2018), transfer learning from speaker verification to speech synthesis: //arxiv.org/abs/1806.04558 and //ar5iv.labs.arxiv.org/html/1806.04558
- [FBI] FBI IC3, 2025 Internet Crime Report, pages 39-40: //www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf
- [FCC] FCC 24-17, declaratory ruling of 8 February 2024: //docs.fcc.gov/public/attachments/FCC-24-17A1.pdf
- [DIEL] Diel et al. (2024), synthesis of human deepfake detection studies, Computers in Human Behavior Reports 16, 100538, DOI 10.1016/j.chbr.2024.100538: //doaj.org/article/a2803c8a1b9441458f000fd0fe82ea47
- [ML] Mirsky and Lee, deepfake creation and detection survey, section 5.1.1: //ar5iv.labs.arxiv.org/html/2004.11138
- [DFL] DeepFaceLab, extraction, training and merging: //arxiv.org/abs/2005.05535 and //ar5iv.labs.arxiv.org/html/2005.05535
- [LIVE] Deep-Live-Cam, advertised real-time face swap from one image: //github.com/hacksider/Deep-Live-Cam

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy, teal and blue; amber mechanism; coral highlight | Shared Night lab palette. Colours identify states and voices; they are not measurements. |
| Sixteen seconds of page time | A teaching pace, not model runtime or audio duration. Complete diagrams start calm; persistent parts change in place or receive one travelling token. |
| Example words, voices and faces | Invented illustration data, not a recording, a biometric measurement or a real person's likeness. |
| Labels and framing | 1280 by 720 design frame; minimum text 36 pixels, titles 44. Hiding labels hides annotations, while depicted words and numbers remain. |

## Spectrogram conventions

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S001 | Time runs left to right; higher rows represent higher pitch bands, brighter cells greater energy in a slice. | [T2]. Teaching interpretation of a mel spectrogram; brightness is schematic, not a calibrated decibel scale. |
| S002 | Tacotron 2 uses 80 mel bands from 125 Hz to 7.6 kHz, with a slice every 12.5 ms. | [T2], section 2.2. The drawing uses 20 bands and far fewer time slices for readability. |
| S003 | The wave shows sound amplitude over time, generated from a simple voice model rather than a recording. | Explicit visual simplification. Harmonics, vowel resonances, hiss, stops and gaps suggest speech; these are not outputs from the named systems. |
| S004 | Two schematic voice settings differ in pitch and resonance spacing. The showcase says "see you soon". | Invented illustration parameters and example words. Colours and wave shapes distinguish voices without representing real people. |

## How does text-to-speech work?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S005 | Text normalization rewrites money, dates and abbreviations into speakable words, and can guess wrong. | [N406], [N407]; [T2] pipeline context. |
| S006 | An open-source text normalizer read "$18.50" as "eighteen point five dollars" until a correction merged on 3 December 2026. | [N406] issue 406; [N407] pull request 407. This is one specific corrected example. |
| S007 | Pronunciation can come from rules or be learned directly from characters, as in Tacotron 2. | [T2]. The drawing combines sounds and spectrogram prediction into one teaching step. |
| S008 | Tacotron 2 predicts a spectrogram with 80 bands from 125 Hz to 7.6 kHz, one slice every 12.5 ms. | [T2], section 2.2. Twenty bands stand for eighty in the drawing. |
| S009 | A vocoder turns the spectrogram into a wave. Original WaveNet generates at least 16,000 audio samples per second. | [WN]; [T2] uses a modified WaveNet vocoder. The drawn samples and time slices are greatly reduced. |
| S010 | Many newer models predict compressed audio tokens instead, including VALL-E (2023); Qwen3-TTS's tokenizer uses 12.5 frames per second. | [VE], [Q3]. "Many" is an architectural summary, not a measured share; a token frame is not a waveform sample. |
| S011 | Tacotron 2 scored 4.53 versus 4.58 for recorded speech on a 1-to-5 listener naturalness scale. | [T2]. Naturalness measures how human speech sounds, not whether a number was read correctly. |
| S012 | "Your total is $18.50" becomes "Your total is eighteen dollars fifty cents", then a spectrogram and a wave. A wrong guess in step 1 is spoken just as smoothly. | Example sentence; [N406], [N407], [T2], [WN]. The final sentence depicts an intended reading, not the erroneous reading. Smoothness cannot certify correctness. |
| S013 | The spectrogram and wave are schematic, from a simple voice model, not a recording; 20 bands stand for 80. | S001-S003. The slowed teaching sequence is not a measure of runtime. |
| S014 | The text, spectrogram and wave share a schematic time axis. | Drawing simplification: word widths and slice counts are for legibility, not measured phoneme durations. |

## How does AI voice cloning work?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S015 | Classic three-part SV2TTS (Google, 2018) has a speaker encoder trained on 18,000 US English speakers, a 256-number voiceprint from about five seconds of speech, a Tacotron 2-based synthesizer and a WaveNet-based vocoder. | [SV]. Reference quality levelled off at about five seconds; this is the classic design, not every current model. |
| S016 | The speaker encoder captures how the voice sounds. New words come from the text; the voiceprint conditions the synthesizer, which predicts a spectrogram, and the vocoder makes the wave. | [SV]. A voice representation is a set of numbers, not a copy of recordings. |
| S017 | VALL-E (2023) uses a three-second audio prompt without a separate voiceprint and was trained on 60,000 hours of English; Qwen3-TTS-Base also describes three-second cloning. | [VE], [Q3]. Prompt tokens are a different design from the voiceprint diagram. |
| S018 | FBI reports over $5 million lost to "distress" scams using cloned voices in 2025. | [FBI], pages 39-40. Attributed reported losses, not all voice fraud or a global total. |
| S019 | The FCC's 8 February 2024 ruling treats AI-generated voices in robocalls as artificial voices requiring prior express consent. | [FCC]. This claim concerns robocalls, not a general ban on generating a voice. |
| S020 | People judged audio fakes correctly about 62% of the time across eight studies, with a wide 95% range of 38% to 83%. | [DIEL]. Rounded audio subgroup result; not a promised detection rate for an individual. |
| S021 | The example three-second clip says "Hi, it's me". The text-to-speech box says "See you at noon." The same output changes from blue/default voice to teal/clip voice. | Authored teaching example of S016. Three seconds is illustrative; SV2TTS's stated reference is about five seconds (S015), and three seconds is documented for prompt designs (S017). |
| S022 | Thirty-two bars stand for 256 numbers; bar values, voice settings, spectrograms and waves are schematic, not recordings or measured voiceprints. | Explicit simplification. The sentence stays fixed while the voice changes. |
| S023 | Tokens carry the clip into the encoder, its result to the voiceprint strip, then the voiceprint into text-to-speech; one scan updates the output's spectrogram and wave. | Teaching sequence for [SV]. The output scan combines spectrogram prediction and vocoding; it is not a literal internal timing trace. |

## How are deepfakes made?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| S024 | The classic face swap trains one shared encoder and two identity-specific decoders together. The shared code carries pose, expression and lighting; each decoder redraws its own person. | [ML], section 5.1.1. A teaching account of the shared representation, not a claim that its variables are perfectly separated. |
| S025 | Encode B's face, decode with A's decoder, and the result is A's face with B's expression and pose. | [ML]. Shared code is the connection between the two learned identities. |
| S026 | DeepFaceLab extracts and aligns faces, uses masks, and merges a new face into each frame using colour transfer and seam blending, including Poisson blending. | [DFL]. The drawing starts after extraction and training, changes one frame, and leaves the voice separate. |
| S027 | Deep-Live-Cam advertises a real-time face swap from a single image. | [LIVE]. An attributed tool capability, not an independently timed performance test or the classic training procedure. |
| S028 | People's accuracy at spotting deepfakes was 55.54% (rounded to 55.5%), across 56 studies with 86,155 participants; 95% range 48.87% to 62.10%, not reliably above chance. | [DIEL]. The bottom note, "People spot deepfakes about as often as chance", summarises this pooled result, not every viewer or every clip. |
| S029 | FBI's 2025 report describes suspicious online job interviews with lip movement not matching audio and coughs or sneezes not matching the picture; AI-involved employment scams cost almost $13 million in 2025. | [FBI], page 40. Reported warning signs, not a conclusive detector; losses are for AI-involved employment scams, not exclusively face swaps. |
| S030 | Invented B has raised eyebrows, an open mouth and a ten-degree tilt. Twelve dots carry that pose and expression; A grows from them with different hair, colours and head shape. | Authored visual simplification of S024-S025: dots stand for a learned code, not literal facial landmarks or the actual code size. No real person's likeness is used. |
| S031 | A mask seam softens until a faint ring remains; the diagram retains a shared encoder, code and both decoders, with the A route selected at the end. | Authored teaching picture of S024-S026. One frame only; a full video repeats the process for each frame. |
