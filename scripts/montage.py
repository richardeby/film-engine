"""Tile images into one sheet for review.
usage: python -I montage.py <out.png> <cols> <tile_width> img1 img2 ...   (optional crop: --crop x0,y0,x1,y1)
"""
import site
import sys

sys.path.append(site.getusersitepackages())
from PIL import Image, ImageDraw  # noqa: E402

args = sys.argv[1:]
crop = None
if "--crop" in args:
    i = args.index("--crop")
    crop = tuple(int(v) for v in args[i + 1].split(","))
    del args[i:i + 2]
out, cols, tw = args[0], int(args[1]), int(args[2])
ims = []
for p in args[3:]:
    im = Image.open(p).convert("RGB")
    if crop:
        im = im.crop(crop)
    ims.append((p, im))
th = round(ims[0][1].size[1] * tw / ims[0][1].size[0])
rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw + (cols - 1) * 2, rows * th + (rows - 1) * 2), (255, 255, 255))
d = ImageDraw.Draw(sheet)
for k, (p, im) in enumerate(ims):
    x, y = (k % cols) * (tw + 2), (k // cols) * (th + 2)
    sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    name = p.replace("\\", "/").split("/")[-1].replace(".png", "")
    d.text((x + 4, y + 3), name[-12:], fill=(255, 255, 0))
sheet.save(out)
print(out, sheet.size)
