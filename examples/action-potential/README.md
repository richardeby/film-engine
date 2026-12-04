# "Action Potential": a complete music video

The whole music video for "Action Potential", a rap about neuroscience: 4:16 at 1280x720 and 24 fps (6,154 frames), in 73 shots. The finished video: https://thecodingrecruiter.com/work/film-engine

Open `index.html?scene=musicvideo&video=examples/action-potential` to play it in the browser (add `&play`). `MUSIC-VIDEO.md` explains the system and its tools. The song itself isn't in the repo, so the tools render the picture alone; `render_film.py --song` muxes in the audio from a copy you have.

## What's here

| file | what it is |
|---|---|
| `plan.js` | the 73 shots, bar by bar, and the twelve section palettes |
| `scenes/` | the 27 scene files. Each file's header describes its staging, line by line, and the facts it shows |
| `timeline.js`, `timeline.json` | the timeline: 590 beats and 147 bars at 138.2 BPM, 12 sections, and 87 lines with every word timed |
| `timeline-settings.json` | this song's settings for `make_timeline.py` |
| `song_map.json` | the Modal job's output: the heard words, librosa's beats and the loudness curves |
| `lyrics-and-facts.txt` | the lyrics, then the fact check behind them |

## The sections and their scenes

| section | starts at (s) | bars | scenes |
|---|---|---|---|
| intro | 0 | 8.7 | `intro` |
| hook1 | 15.12 (the beat drops) | 16 | `hook-spike`, `hook-world`: one neuron |
| verse1 | 42.92 | 16 | `brain-galaxy`, `neuron-tree`, `axon`, `spike-train`, `myelin-highway`, `synapse-dock` |
| prehook1 | 70.74 | 4 | `prehook-balance` |
| hook2 | 77.69 | 12 | `hook-spike`, `hook-world`: a forest of neurons |
| verse2 | 98.56 | 17 | `maze-print`, `hebb-chain`, `ltp-synapse`, `spines-sprout`, `prune-garden`, `dopamine-meter`, `surprise-lesson` |
| prehook2 | 128.09 | 4 | `prehook-balance`, the night version |
| hook3 | 135.04 | 12 | `hook-spike`, `hook-world`: the whole brain |
| breakdown | 155.89 | 16 | `amygdala-alarm`, `brakes-cortex` |
| verse3 | 183.67 (the beat switch) | 17 | `seahorse-writer`, `sleep-replay`, `cab-streets`, `draft-page`, `energy-myth`, `chunk-memory`, `repeat-grow` |
| finalhook | 213.17 | 14 | `hook-spike`, `hook-world`: a crowd |
| outro | 237.47 to 256.40 | 10.9 | `outro-charge` |

## The song's rights

The song "Action Potential" (its lyrics and recording) is not covered by the Unlicense. All rights are reserved by the author. The lyric and timing data that come from the song (`lyrics-and-facts.txt`, `timeline.json`, `timeline.js` and `song_map.json`) are included only so this example can be read and run. The recording is not included.

The rest of this folder (`plan.js`, `timeline-settings.json` and the scene files) is under the Unlicense like the rest of the engine, but the song's lyrics quoted in it keep the song's terms.
