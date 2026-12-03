"""Render a staging test to mp4, check it, then delete the raw frames.

usage: python -I make_clip.py <scene>      -> clips/<scene>.mp4  (1280x720, 24 fps, H.264, yuv420p, CRF 18)

Steps: every frame -> PNG (render.py all) ; ffmpeg ; frame-difference check on the PNGs (pops,
flicker) ; decode one frame back from the mp4 ; delete the PNGs.
"""
import pathlib
import shutil
import site
import subprocess
import sys
import time

sys.path.append(site.getusersitepackages())
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
scene = sys.argv[1]
frames = ROOT / "review" / "_frames" / scene
clips = ROOT / "clips"
clips.mkdir(exist_ok=True)
if frames.exists():
    shutil.rmtree(frames)
t0 = time.time()
subprocess.run([sys.executable, "-I", str(ROOT / "scripts" / "render.py"), "all", scene, str(frames)], check=True)
t1 = time.time()
out = clips / f"{scene}.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "24", "-i", str(frames / "f%04d.png"),
                "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(out)], check=True)
t2 = time.time()
# temporal check: mean abs difference between consecutive frames, whole frame
files = sorted(frames.glob("f*.png"))
prev, diffs = None, []
for f in files:
    a = np.asarray(Image.open(f).convert("RGB"), dtype=np.float32)[::2, ::2]
    if prev is not None:
        diffs.append(float(np.abs(a - prev).mean()))
    prev = a
d = np.array(diffs)
med = float(np.median(d))
spikes = [int(i + 1) for i in np.where(d > med * 3 + 1.0)[0]]
print(f"frames {len(files)}  render {t1 - t0:.0f}s  encode {t2 - t1:.0f}s")
print(f"frame diff: median {med:.2f}  max {d.max():.2f} at {int(d.argmax()) + 1}  spikes (cuts expected): {spikes}")
probe = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height,r_frame_rate,nb_frames,pix_fmt,codec_name",
                        "-show_entries", "format=duration,size", "-of", "default=nw=1", str(out)], capture_output=True, text=True).stdout
print(probe.replace("\n", "  "))
mid = len(files) // 2
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out), "-vf", f"select=eq(n\\,{mid})", "-vframes", "1",
                str(ROOT / "review" / f"{scene}-mp4-frame{mid}.png")], check=True)
shutil.rmtree(frames)
print("raw frames deleted;", out)
