"""Check the raw frame sequence for temporal problems before deleting it.

Prints the mean absolute difference between consecutive frames (whole frame and a few
regions), so flicker or popping shows up as spikes against the smooth camera move.
"""
import pathlib
import sys

import numpy as np
from PIL import Image

d = pathlib.Path(sys.argv[1])
files = sorted(d.glob("f*.png"))
print("frames:", len(files))
regions = {"sky": (0, 0, 1280, 260), "water": (300, 320, 900, 480), "figures": (100, 430, 1000, 640), "houses": (780, 80, 1280, 420)}
prev = None
stats = {k: [] for k in ["all"] + list(regions)}
sizes = set()
for f in files:
    im = Image.open(f)
    sizes.add(im.size)
    a = np.asarray(im.convert("RGB"), dtype=np.float32)
    if prev is not None:
        diff = np.abs(a - prev)
        stats["all"].append(diff.mean())
        for k, (x0, y0, x1, y1) in regions.items():
            stats[k].append(diff[y0:y1, x0:x1].mean())
    prev = a
print("sizes:", sizes)
for k, v in stats.items():
    v = np.array(v)
    med = np.median(v)
    spikes = np.where(v > med * 2.5 + 0.5)[0]
    print(f"{k:8s} mean {v.mean():.2f}  median {med:.2f}  max {v.max():.2f} at {v.argmax() + 1}  spikes(>2.5x median): {list(spikes[:12] + 1)}")
