"""Pixel-compare two folders of full-size frames (same file names), e.g. the beach before and after
the port to a set module.  usage: python -I pixel_compare.py <before_dir> <after_dir> [report.txt]

For each frame: max abs difference (0-255), mean abs difference, and how many pixels differ at all
and by more than 2 levels (grain is +-3 levels; anything structural shows up as large, clustered
differences). A diff image (x16 amplified) is written next to the report for the worst frame.
"""
import pathlib
import site
import sys

sys.path.append(site.getusersitepackages())
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402

a_dir, b_dir = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
report = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else None
lines, worst = [], (None, -1, None)
for fa in sorted(a_dir.glob("*.png")):
    if fa.stem.endswith("-475"):
        continue
    fb = b_dir / fa.name
    if not fb.exists():
        lines.append(f"{fa.name}: MISSING in {b_dir}")
        continue
    A = np.asarray(Image.open(fa).convert("RGB"), dtype=np.int16)
    B = np.asarray(Image.open(fb).convert("RGB"), dtype=np.int16)
    d = np.abs(A - B)
    dm = d.max(axis=2)
    line = (f"{fa.stem:28s} max {int(d.max()):3d}  mean {d.mean():.4f}  "
            f"pixels differing {int((dm > 0).sum()):7d}  >2 levels {int((dm > 2).sum()):6d}  of {dm.size}")
    lines.append(line)
    if d.mean() > worst[1]:
        worst = (fa.stem, d.mean(), d)
out = "\n".join(lines)
print(out)
if report:
    report.write_text(out + "\n", encoding="utf-8")
    if worst[2] is not None:
        Image.fromarray(np.clip(worst[2] * 16, 0, 255).astype(np.uint8)).save(report.with_name("diff-x16-" + worst[0] + ".png"))
