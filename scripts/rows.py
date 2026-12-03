"""Re-tile a horizontal strip (tiles separated by 2 px) into rows for review.
usage: python -I rows.py <strip.png> <ntiles> <per_row> [out.png]"""
import site
import sys
sys.path.append(site.getusersitepackages())
from PIL import Image  # noqa: E402
src, n, per = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
out = sys.argv[4] if len(sys.argv) > 4 else src.replace('.png', '-rows.png')
im = Image.open(src)
w = (im.size[0] + 2) // n
h = im.size[1]
rows = (n + per - 1) // per
sheet = Image.new('RGB', (per * w, rows * (h + 2)), (255, 255, 255))
for i in range(n):
    t = im.crop((i * w, 0, i * w + w - 2, h))
    sheet.paste(t, ((i % per) * w, (i // per) * (h + 2)))
sheet.save(out)
print(out, sheet.size)
