"""Map a song for the music-video tools, on your own Modal account (https://modal.com): song_map.json.

1. Demucs splits the vocal from the beat (CPU).
2. faster-whisper times every word on the vocal alone (CPU, int8), with an optional vocabulary hint for unusual words.
3. librosa finds the tempo, every beat, and the loudness of the mix, the beat and the vocal in half-second steps.

usage (needs the modal package and a Modal account; from any folder):
  modal run scripts/musicvideo/modal_song_map.py --song "path/to/song.mp3" --out examples/my-song/song_map.json
  modal run scripts/musicvideo/modal_song_map.py --song SONG --out OUT --hint "Action potential. Myelin, GABA, ..."

The model weights are cached in a Modal volume in your account (VOLUME_NAME below, created on the first run), so they
download into Modal once, never to your machine. The song goes up as bytes and only JSON comes back.
"examples/action-potential/song_map.json" is this job's output for that song: its whisper.hint shows the hint used.
"""
import json
from pathlib import Path

import modal

VOLUME_NAME = "song-map-models"         # a Modal volume for the model weights (any name you like)
MOUNT_PATH = "/models"
WHISPER_MODEL = "Systran/faster-whisper-medium.en"
CPUS = 8

app = modal.App("song-map")
models_vol = modal.Volume.from_name(VOLUME_NAME, create_if_missing=True)

image = (
    modal.Image.debian_slim(python_version="3.12")
    .apt_install("ffmpeg")
    .pip_install("demucs", "faster-whisper", "librosa", "soundfile", "numpy")
    .env({"HF_HOME": f"{MOUNT_PATH}/hf_cache", "TORCH_HOME": f"{MOUNT_PATH}/torch_cache"})
)


@app.function(image=image, volumes={MOUNT_PATH: models_vol}, cpu=float(CPUS), memory=16384, timeout=1800,
              scaledown_window=30)
def map_song(song: bytes, name: str, hint: str = "") -> dict:
    import os
    import subprocess
    import tempfile
    import time

    import librosa
    import numpy as np

    t0 = time.time()
    work = tempfile.mkdtemp()
    src = os.path.join(work, "song" + os.path.splitext(name)[1])
    with open(src, "wb") as f:
        f.write(song)

    # 1. the vocal on its own
    subprocess.run(["python", "-m", "demucs", "--two-stems", "vocals", "-n", "htdemucs", "-j", str(CPUS),
                    "-o", work, src], check=True)
    stems = os.path.join(work, "htdemucs", "song")
    vocals_path, beat_path = os.path.join(stems, "vocals.wav"), os.path.join(stems, "no_vocals.wav")
    models_vol.commit()
    t_split = time.time() - t0

    # 2. the words, from the vocal decoded by librosa at 16 kHz (passed to faster-whisper as an array)
    from faster_whisper import WhisperModel
    vocal16, _ = librosa.load(vocals_path, sr=16000, mono=True)
    model = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8", cpu_threads=CPUS)
    segments, _info = model.transcribe(vocal16.astype(np.float32), beam_size=5, word_timestamps=True,
                                       vad_filter=True, condition_on_previous_text=False, initial_prompt=hint or None)
    segs, words = [], []
    for s in segments:
        segs.append({"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text.strip()})
        for w in s.words or []:
            words.append({"w": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3),
                          "p": round(w.probability, 3)})
    models_vol.commit()
    t_words = time.time() - t0 - t_split

    # 3. the beat grid and the loudness curves
    sr = 22050
    mix, _ = librosa.load(src, sr=sr, mono=True)
    tempo, beats = librosa.beat.beat_track(y=mix, sr=sr, units="time")
    half = sr // 2

    def curve(path_or_y):
        y = path_or_y if isinstance(path_or_y, np.ndarray) else librosa.load(path_or_y, sr=sr, mono=True)[0]
        r = librosa.feature.rms(y=y, frame_length=half, hop_length=half, center=False)[0]
        return [round(float(v), 4) for v in r]

    return {
        "name": name,
        "duration_s": round(len(mix) / sr, 3),
        "tempo_bpm": round(float(np.atleast_1d(tempo)[0]), 2),
        "beats_s": [round(float(b), 3) for b in beats],
        "rms_half_s": {"mix": curve(mix), "beat": curve(beat_path), "vocal": curve(vocals_path)},
        "whisper": {"model": WHISPER_MODEL, "hint": hint, "segments": segs, "words": words},
        "seconds": {"split": round(t_split, 1), "words": round(t_words, 1), "total": round(time.time() - t0, 1)},
    }


@app.local_entrypoint()
def main(song: str, out: str = "song_map.json", hint: str = ""):
    p = Path(song)
    result = map_song.remote(p.read_bytes(), p.name, hint)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    Path(out).write_text(json.dumps(result, indent=1), encoding="utf-8")
    w = result["whisper"]["words"]
    print(f"{result['name']}: {result['duration_s']} s, {result['tempo_bpm']} BPM, {len(result['beats_s'])} beats, "
          f"{len(w)} words heard; took {result['seconds']}; wrote {out}")
