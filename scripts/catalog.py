"""Render the library catalog: labelled contact sheets of every set, costume, prop, animal, move, vehicle and effect.

usage (always with python -I):
  python -I scripts/catalog.py                 render everything
  python -I scripts/catalog.py --only a,b      re-render just these modules; the names animals, moves, vehicles,
                                               effects, faces and hands re-render those sections (the overview still shows all)
                                               [closeup-lab] faces and hands: scripts/closeup_sheet.py -> catalog/faces.png, hands.png
The animals section runs scripts/animals_sheet.py (catalog/animals-sheet.png, catalog/animals/<strip>.png).
  preview options (costume and prop views): --set <name> shows them in another set; --placed sets held props down

Modules are found by their files, so adding one never means editing this script:
  sets/<name>/set.js   costumes/<name>.js   props/<name>.js      (names starting with _ are skipped)
Each view is index.html?scene=_catalog&kind=..&name=..&view=.. rendered at window.catalogFrame.
The moves, vehicles and effects sections are rendered from the staging scenes the labs built (ported
into scenes/): moves from every move logged in the g* scenes (W.moveLog), vehicles from VEH.list
(vehicles/_register.js: scene and frames per vehicle), effects from EFFECT_ROWS below.

Writes:
  catalog/sets/<name>.png       establishing frame + 2-3 figures acting, side by side
  catalog/costumes/<name>.png   the turnaround lineup (front, 3/4, side, back)
  catalog/props/<name>.png      the prop placed (or held) in its set
  catalog/moves.png             every move as a 4-frame strip cropped on the actor (catalog/moves/<move>.png)
  catalog/vehicles.png          every vehicle cropped from its staging scene (catalog/vehicles/<name>.png)
  catalog/effects.png           every effect as a labelled filmstrip (catalog/effects/<effect>.png)
  catalog/overview.png          everything as labelled thumbnails
  catalog/frames/*.png          the raw renders and tiles (reused for the overview by --only)
"""
import base64
import io
import json
import pathlib
import site
import sys
import time

sys.path.append(site.getusersitepackages())
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image, ImageDraw, ImageFont, ImageOps  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "catalog"
FRAMES = OUT / "frames"
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
BG, INK, DIM, ACC = (18, 18, 24), (236, 230, 216), (150, 146, 140), (255, 190, 120)
FAILED = []
FULL = (0, 0, 1280, 720)
# the moves staging scenes (moves-lab groups 1-3); every move they log becomes a catalog strip
MOVE_SCENES = ["g1a-cover", "g1b-weapons", "g1c-prone", "g1d-melee", "g1e-takedown", "g2a-talk", "g2b-sit", "g2c-objects",
               "g2d-drama", "g3a-falls", "g3b-run", "g3c-jump-vault", "g3d-ledge", "g3e-ladder",
               "g4a-sword", "g4b-hits", "g4c-crawl", "g4d-spear"]   # [moves2-lab] sword and shield, the hit reaction, the low crawl, spear and banner
# (label, scene, frames, crop box, key frame index) - the effects lab's catalog rows
EFFECT_ROWS = [
    ("muzzle flash", "fx1-gunfire", [10, 11, 12, 13, 14, 16], (20, 170, 500, 440), 1),
    ("impact: metal", "fx1-gunfire", [11, 12, 13, 14, 15, 17], (680, 280, 1000, 500), 1),
    ("impact: dust", "fx1-gunfire", [39, 41, 43, 46, 50, 58], (700, 260, 1100, 560), 2),
    ("impact: wood", "fx1-gunfire", [67, 68, 70, 72, 75, 80], (820, 300, 1120, 520), 2),
    ("tracers", "fx1-gunfire", [80, 82, 84, 86, 88, 90], FULL, 2),
    ("explosion, near", "fx2-explosions", [80, 81, 84, 90, 100, 150], FULL, 2),
    ("explosion, far", "fx2-explosions", [13, 14, 16, 24, 44, 70], (300, 0, 1280, 560), 3),
    ("fire: campfire at night", "fx3-fire-smoke", [0, 4, 8, 12, 16, 20], (40, 200, 520, 560), 1),
    ("fire: burning house, plume, drum", "fx3-fire-smoke", [0, 20, 40, 60, 80, 100], (380, 0, 1280, 520), 1),
    ("smoke: battlefield haze", "fx3-fire-smoke", [0, 60, 110], FULL, 1),
    ("rain: light, then heavy", "fx4-rain-storm", [20, 40, 60, 75, 90, 105], FULL, 4),
    ("lightning + sky flash", "fx4-rain-storm", [116, 117, 118, 119, 120, 122], FULL, 2),
    ("snow and blizzard", "fx5-snow-fog-dust", [10, 30, 45, 55, 70, 90], FULL, 1),
    ("fog bank", "fx5-snow-fog-dust", [98, 108, 118, 128, 138], FULL, 2),
    ("dust storm", "fx5-snow-fog-dust", [146, 158, 170, 182, 196, 212], FULL, 3),
    ("small life: beams, para flare", "fx6-small-life", [0, 24, 48, 72, 96, 119], FULL, 2),
    ("cable sparks, steam, hand flare", "fx6-small-life", [30, 31, 32, 33, 34, 35], (620, 260, 1180, 520), 2),
]
# JS run in a staging scene after it loads: the closed move log (moves) or the vehicles' screen boxes
JS_MOVELOG = """(() => { const W = window.RENDERER.scene.W; const log = W.moveLog || [];
  if (log.length && log[0].segs && window.MOVES) MOVES.closeLog(W);
  return (W.moveLog || []).map((e) => ({ name: e.name, label: e.label, actor: e.actor, t0: e.t0, t1: e.t1 })); })()"""
JS_VBOX = """(() => { const out = {}; for (const p of window.RENDERER.scene.W.props) if (p.kind === 'vehicle' && p.bbox) out[p.name] = p.bbox; return out; })()"""


def font(size, bold=False):
    for name in (["segoeuib.ttf", "arialbd.ttf"] if bold else []) + ["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def discover():
    sets = sorted(p.parent.name for p in (ROOT / "sets").glob("*/set.js") if not p.parent.name.startswith("_"))
    costumes = sorted(p.stem for p in (ROOT / "costumes").glob("*.js") if not p.stem.startswith("_"))
    props = sorted(p.stem for p in (ROOT / "props").glob("*.js") if not p.stem.startswith("_"))
    return sets, costumes, props


def views(sets, costumes, props):
    out = []
    for n in sets:
        out += [("set", n, "establish"), ("set", n, "action")]
    out += [("costume", n, "turnaround") for n in costumes]
    out += [("prop", n, "frame") for n in props]
    return out


def frame_path(kind, name, view):
    return FRAMES / f"{kind}-{name}-{view}.png"


def render(views_todo, extra=""):
    info = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=ARGS)
        page = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
        logs = []
        page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
        page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
        for kind, name, view in views_todo:
            t0 = time.time()
            logs.clear()
            url = (ROOT / "index.html").as_uri() + f"?scene=_catalog&kind={kind}&name={name}&view={view}" + (extra if kind != "set" else "")
            page.goto(url)
            page.wait_for_function("window.renderFrame !== undefined", timeout=120000)
            err = page.evaluate("window.ENGINE_ERROR")
            if err:
                FAILED.append(f"{kind} {name} {view}: {err.splitlines()[0][:160]}")
                print(f"  {kind} {name} {view}: ENGINE ERROR\n{err[:3000]}")
                for line in logs:
                    print("   ", line)
                continue
            f = page.evaluate("window.catalogFrame || 30")
            ms = page.evaluate(f"window.renderFrame({f})")
            url = page.evaluate("window.grabFrame()")
            im = Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")
            FRAMES.mkdir(parents=True, exist_ok=True)
            im.save(frame_path(kind, name, view))
            meta = page.evaluate("window.catalogInfo") or {}
            boxes = page.evaluate(f"window.RENDERER.scene.boxes({f})") if kind == "costume" else {}
            info[(kind, name, view)] = dict(meta, boxes=boxes)
            for line in logs:
                if "error" in line.lower():
                    print("   ", line)
            print(f"  {kind:8s} {name:16s} {view:11s} frame {f:3d}  js {ms:5.0f} ms  total {time.time() - t0:4.1f} s")
        browser.close()
    return info


def slug(s):
    return "".join(c if c.isalnum() else "-" for c in s.lower()).strip("-").replace("--", "-")


def grab_im(page, f):
    page.evaluate(f"window.renderFrame({f})")
    url = page.evaluate("window.grabFrame()")
    return Image.open(io.BytesIO(base64.b64decode(url.split(",", 1)[1]))).convert("RGB")


def open_scene(page, scene, logs):
    logs.clear()
    page.goto((ROOT / "index.html").as_uri() + "?scene=" + scene)
    page.wait_for_function("window.renderFrame !== undefined", timeout=120000)
    err = page.evaluate("window.ENGINE_ERROR")
    if err:
        FAILED.append(f"scene {scene}: {err.splitlines()[0][:160]}")
        print(f"  {scene}: ENGINE ERROR\n{err[:3000]}")
        for line in logs:
            print("   ", line)
        return False
    return True


def with_browser(fn):
    """one browser for a whole section, closed as soon as the section is rendered"""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=ARGS)
        page = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
        logs = []
        page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
        page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
        try:
            return fn(page, logs)
        finally:
            browser.close()


def strip(images, h, labels=None):
    ims = [im.resize((max(1, round(im.size[0] * h / im.size[1])), h), Image.LANCZOS) for im in images]
    sheet = Image.new("RGB", (sum(i.size[0] for i in ims) + 3 * (len(ims) - 1), h), BG)
    x = 0
    d = ImageDraw.Draw(sheet)
    for k, im in enumerate(ims):
        sheet.paste(im, (x, 0))
        if labels:
            d.text((x + 4, 3), str(labels[k]), fill=(255, 230, 120), font=font(13))
        x += im.size[0] + 3
    return sheet


def thumb(im, w=400, h=225):
    """fit a strip or crop into an overview tile without cutting it"""
    return ImageOps.pad(im, (w, h), color=BG)


def section_sheet(title, rows, out, cols=1, row_h=None):
    """rows = [(label, image)] -> a labelled sheet"""
    if not rows:
        return None
    pad, lab = 12, 26
    colw = max(im.size[0] for _, im in rows)
    rh = max(im.size[1] for _, im in rows)
    n = (len(rows) + cols - 1) // cols
    W = cols * colw + (cols + 1) * pad
    H = 70 + n * (rh + lab + pad)
    sheet = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(sheet)
    d.text((pad, 16), title, fill=INK, font=font(30, True))
    for k, (label, im) in enumerate(rows):
        x = pad + (k % cols) * (colw + pad)
        y = 70 + (k // cols) * (rh + lab + pad)
        d.text((x, y), label, fill=ACC, font=font(18))
        sheet.paste(im, (x, y + lab))
    sheet.save(out)
    return out


def render_moves():
    """every move logged in the moves staging scenes: a 4-frame strip, cropped on the actor"""
    def run(page, logs):
        got = []
        seen = {}
        for sc in MOVE_SCENES:
            t0 = time.time()
            if not open_scene(page, sc, logs):
                continue
            total = page.evaluate("window.FRAMES")
            log = page.evaluate(JS_MOVELOG)
            for e in log:
                key = e["label"] or e["name"]
                seen[key] = seen.get(key, 0) + 1
                if seen[key] > 1:
                    key = f"{key}-{seen[key]}"
                a, b = e["t0"], max(e["t1"], e["t0"] + 0.2)
                frames = sorted({min(total - 1, max(0, round((a + (b - a) * u) * 24))) for u in (0.1, 0.38, 0.66, 0.94)})
                ims, boxes = [], []
                for f in frames:
                    ims.append(grab_im(page, f))
                    bx = page.evaluate(f"window.RENDERER.scene.boxes({f})").get(e["actor"])
                    boxes.append(bx)
                bs = [q for q in boxes if q]
                if not bs:
                    continue
                x0, y0, x1, y1 = min(q[0] for q in bs), min(q[1] for q in bs), max(q[2] for q in bs), max(q[3] for q in bs)
                h = max(y1 - y0, 60) * 1.3 + 30
                w = max(x1 - x0 + 50, h * 0.72)
                cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
                crops = [im.crop((int(cx - w / 2), int(cy - h / 2), int(cx + w / 2), int(cy + h / 2))) for im in ims]
                got.append((key, sc, e, frames, strip(crops, 220, frames)))
            print(f"  moves  {sc:16s} {len(log):2d} moves  {time.time() - t0:4.1f} s", flush=True)
        return got
    got = with_browser(run)
    (OUT / "moves").mkdir(parents=True, exist_ok=True)
    FRAMES.mkdir(parents=True, exist_ok=True)
    rows = []
    for key, sc, e, frames, im in got:
        im.save(OUT / "moves" / f"{slug(key)}.png")
        thumb(im).save(FRAMES / f"move-{slug(key)}.png")
        rows.append((f"{key}   ({sc}, {e['actor']}, {e['t0']:.1f}-{e['t1']:.1f} s)", im))
    section_sheet(f"Moves: {len(rows)} moves from the staging scenes, each read left to right", rows, OUT / "moves.png", cols=3)
    (FRAMES / "moves.json").write_text(json.dumps([r[0] for r in got]), encoding="utf-8")
    return [r[0] for r in got]


def render_vehicles():
    """each vehicle cropped (square) from its staging scene at the catalog frames in VEH.list"""
    def run(page, logs):
        got = []
        if not open_scene(page, "v1-jeep", logs):
            return got
        vlist = page.evaluate("VEH.list")
        by_scene = {}
        for v in vlist:
            by_scene.setdefault(v["catalog"]["scene"], []).append(v)
        for sc, vs in by_scene.items():
            t0 = time.time()
            if not open_scene(page, sc, logs):
                continue
            frames = sorted({f for v in vs for f in v["catalog"]["frames"]})
            shots = {}
            for f in frames:
                im = grab_im(page, f)
                shots[f] = (im, page.evaluate(JS_VBOX))
            for v in vs:
                crops = []
                for f in v["catalog"]["frames"]:
                    im, bxs = shots[f]
                    bb = bxs.get(v["name"]) or next(iter(bxs.values()), None)
                    if not bb:
                        continue
                    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2
                    s = max(bb[2] - bb[0], bb[3] - bb[1]) * 1.3 + 40
                    crops.append(im.crop((int(cx - s / 2), int(cy - s / 2), int(cx + s / 2), int(cy + s / 2))).resize((420, 420), Image.LANCZOS))
                if crops:
                    got.append((v, strip(crops, 420, v["catalog"]["frames"])))
            print(f"  vehicles {sc:14s} {len(vs)} vehicle(s)  {time.time() - t0:4.1f} s", flush=True)
        return got
    got = with_browser(run)
    (OUT / "vehicles").mkdir(parents=True, exist_ok=True)
    rows = []
    for v, im in got:
        im.save(OUT / "vehicles" / f"{v['name']}.png")
        thumb(im).save(FRAMES / f"vehicle-{v['name']}.png")
        rows.append((f"{v['label']}  (VEH.{v['name']}, scene {v['catalog']['scene']})", im))
    section_sheet(f"Vehicles: {len(rows)}, each cropped from its staging scene", rows, OUT / "vehicles.png", cols=2)
    (FRAMES / "vehicles.json").write_text(json.dumps([[v["name"], v["label"]] for v, _ in got]), encoding="utf-8")
    return [v["name"] for v, _ in got]


def render_effects():
    """every effect as a filmstrip from the effects staging scenes (EFFECT_ROWS)"""
    def run(page, logs):
        frames = {}
        for sc in dict.fromkeys(r[1] for r in EFFECT_ROWS):
            t0 = time.time()
            if not open_scene(page, sc, logs):
                continue
            need = sorted({f for r in EFFECT_ROWS if r[1] == sc for f in r[2]})
            for f in need:
                frames[(sc, f)] = grab_im(page, f)
            print(f"  effects {sc:18s} {len(need):2d} frames  {time.time() - t0:4.1f} s", flush=True)
        return frames
    frames = with_browser(run)
    (OUT / "effects").mkdir(parents=True, exist_ok=True)
    rows, names = [], []
    for label, sc, fl, box, key in EFFECT_ROWS:
        if not all((sc, f) in frames for f in fl):
            continue
        crops = [frames[(sc, f)].crop(box) for f in fl]
        im = strip(crops, 150, fl)
        im.save(OUT / "effects" / f"{slug(label)}.png")
        ImageOps.fit(crops[key], (400, 225), Image.LANCZOS).save(FRAMES / f"effect-{slug(label)}.png")
        rows.append((f"{label}   ({sc})", im))
        names.append(label)
    section_sheet(f"Effects: {len(rows)} rows from the effects staging scenes", rows, OUT / "effects.png", cols=1)
    (FRAMES / "effects.json").write_text(json.dumps(names), encoding="utf-8")
    return names


def render_closeups(what):   # [closeup-lab] the faces and hands sheets (scripts/closeup_sheet.py)
    import importlib.util
    spec = importlib.util.spec_from_file_location("closeup_sheet", ROOT / "scripts" / "closeup_sheet.py")
    CS = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(CS)
    return CS.faces() if what == "faces" else CS.hands()


def render_animals():
    """the animals lab's sheet (scripts/animals_sheet.py: every gait, pose and coat as a filmstrip from the
    animal staging scenes, one browser per scene); the overview gets one tile from each strip"""
    import importlib.util
    spec = importlib.util.spec_from_file_location("animals_sheet", ROOT / "scripts" / "animals_sheet.py")
    AS = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(AS)
    AS.main()
    FRAMES.mkdir(parents=True, exist_ok=True)
    tw = int(AS.TH * AS.ASPECT)
    got = []
    for key, label, sub, scn, actors, frames in AS.STRIPS:
        p = OUT / "animals" / f"{key}.png"
        if not p.exists():
            continue
        im = Image.open(p).convert("RGB")
        k = min(3, len(frames) - 1)
        x = AS.LABEL_W + k * (tw + 3)
        ImageOps.pad(im.crop((x, 2, x + tw, 2 + AS.TH)), (400, 225), color=BG).save(FRAMES / f"animal-{key}.png")
        got.append([key, " ".join(label.split())])
    for key, label, sub, scn, actors, f in AS.COATS:
        p = OUT / "animals" / f"{key}.png"
        if not p.exists():
            continue
        im = Image.open(p).convert("RGB")
        n = len(actors)
        ImageOps.pad(im.crop((AS.LABEL_W, 2, AS.LABEL_W + n * (tw + 3) - 3, 2 + AS.TH)), (400, 225), color=BG).save(FRAMES / f"animal-{key}.png")
        got.append([key, " ".join(label.split())])
    (FRAMES / "animals.json").write_text(json.dumps(got), encoding="utf-8")
    return got


def title_bar(w, title, sub, about):
    h = 92
    im = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(im)
    d.text((24, 14), title, fill=INK, font=font(34, True))
    tw = d.textlength(title, font=font(34, True))
    d.text((24 + tw + 16, 26), sub, fill=ACC, font=font(20))
    d.text((24, 58), about, fill=DIM, font=font(18))
    return im


def tile(path, w, h):
    if path.exists():
        return Image.open(path).convert("RGB").resize((w, h), Image.LANCZOS)
    im = Image.new("RGB", (w, h), (40, 38, 46))
    ImageDraw.Draw(im).text((20, 20), "not rendered (see the catalog.py log)", fill=DIM, font=font(22))
    return im


def caption(im, text, size=20):
    d = ImageDraw.Draw(im)
    f = font(size)
    tw = d.textlength(text, font=f)
    d.rectangle((0, im.size[1] - size - 14, tw + 20, im.size[1]), fill=BG)
    d.text((10, im.size[1] - size - 9), text, fill=INK, font=f)
    return im


def load_meta():
    path = FRAMES / "meta.json"
    if path.exists():
        return {tuple(k.split("|")): v for k, v in json.loads(path.read_text(encoding="utf-8")).items()}
    return {}


def save_meta(meta):
    FRAMES.mkdir(parents=True, exist_ok=True)
    (FRAMES / "meta.json").write_text(json.dumps({"|".join(k): v for k, v in meta.items()}, indent=1), encoding="utf-8")


def sheets(sets, costumes, props, meta):
    made = []
    pad = 16
    for n in sets:
        a, b = frame_path("set", n, "establish"), frame_path("set", n, "action")
        if not (a.exists() or b.exists()):
            continue
        m = meta.get(("set", n, "establish"), meta.get(("set", n, "action"), {}))
        A = caption(tile(a, 960, 540), "establishing")
        B = caption(tile(b, 960, 540), "2-3 figures acting")
        W = 960 * 2 + pad * 3
        sheet = Image.new("RGB", (W, 92 + 540 + pad), BG)
        sheet.paste(title_bar(W, m.get("label", n), f"set  {n}", m.get("about", "")), (0, 0))
        sheet.paste(A, (pad, 92)); sheet.paste(B, (pad * 2 + 960, 92))
        out = OUT / "sets" / f"{n}.png"; out.parent.mkdir(parents=True, exist_ok=True); sheet.save(out); made.append(out)
    for n in costumes:
        a = frame_path("costume", n, "turnaround")
        if not a.exists():
            continue
        m = meta.get(("costume", n, "turnaround"), {})
        A = Image.open(a).convert("RGB")
        d = ImageDraw.Draw(A)
        for label, bx in (m.get("boxes") or {}).items():
            cx = (bx[0] + bx[2]) / 2
            f = font(20)
            tw = d.textlength(label, font=f)
            d.rectangle((cx - tw / 2 - 8, 676, cx + tw / 2 + 8, 704), fill=BG)
            d.text((cx - tw / 2, 678), label, fill=INK, font=f)
        W = 1280 + pad * 2
        sheet = Image.new("RGB", (W, 92 + 720 + pad), BG)
        sheet.paste(title_bar(W, m.get("label", n), f"costume  {n}   (in {m.get('set', '?')})", m.get("about", "")), (0, 0))
        sheet.paste(A, (pad, 92))
        out = OUT / "costumes" / f"{n}.png"; out.parent.mkdir(parents=True, exist_ok=True); sheet.save(out); made.append(out)
    for n in props:
        a = frame_path("prop", n, "frame")
        if not a.exists():
            continue
        m = meta.get(("prop", n, "frame"), {})
        W = 1280 + pad * 2
        sheet = Image.new("RGB", (W, 92 + 720 + pad), BG)
        sheet.paste(title_bar(W, m.get("label", n), f"prop  {n}   (in {m.get('set', '?')})", m.get("about", "")), (0, 0))
        sheet.paste(Image.open(a).convert("RGB"), (pad, 92))
        out = OUT / "props" / f"{n}.png"; out.parent.mkdir(parents=True, exist_ok=True); sheet.save(out); made.append(out)
    return made


def overview(sets, costumes, props, meta):
    pad, lab = 14, 30
    W = 4 * 400 + 5 * pad
    rows = []   # (section title, columns, [(image path, label)])
    rows.append(("SETS", 4, [(frame_path("set", n, v), f"{n}  ({'establishing' if v == 'establish' else 'action'})") for n in sets for v in ("establish", "action")]))
    rows.append(("COSTUMES", 4, [(frame_path("costume", n, "turnaround"), n) for n in costumes]))
    rows.append(("PROPS", 4, [(frame_path("prop", n, "frame"), n) for n in props]))
    jl = lambda name: json.loads((FRAMES / name).read_text(encoding="utf-8")) if (FRAMES / name).exists() else []
    vehicles, effects, moves, animals = jl("vehicles.json"), jl("effects.json"), jl("moves.json"), jl("animals.json")
    rows.append(("ANIMALS  (full sheet: catalog/animals-sheet.png)", 6, [(FRAMES / f"animal-{k}.png", label) for k, label in animals]))
    rows.append(("VEHICLES", 4, [(FRAMES / f"vehicle-{n}.png", f"{label}  (VEH.{n})") for n, label in vehicles]))
    rows.append(("EFFECTS", 4, [(FRAMES / f"effect-{slug(n)}.png", n) for n in effects]))
    rows.append(("MOVES", 6, [(FRAMES / f"move-{slug(n)}.png", n) for n in moves]))
    Hh = 70
    for _, cols, items in rows:
        tw = (W - (cols + 1) * pad) // cols
        th = tw * 9 // 16
        n = (len(items) + cols - 1) // cols
        Hh += 44 + (n * (th + lab + pad) if n else 36)
    sheet = Image.new("RGB", (W, Hh), BG)
    d = ImageDraw.Draw(sheet)
    d.text((pad, 14), "Engine v3 library", fill=INK, font=font(34, True))
    d.text((pad + d.textlength("Engine v3 library", font=font(34, True)) + 16, 28),
           f"{len(sets)} sets  {len(costumes)} costumes  {len(props)} props  {len(animals)} animal strips  {len(vehicles)} vehicles  {len(effects)} effects  {len(moves)} moves",
           fill=ACC, font=font(20))
    y = 70
    for title, cols, items in rows:
        tw = (W - (cols + 1) * pad) // cols
        th = tw * 9 // 16
        d.text((pad, y + 8), title, fill=ACC, font=font(24, True))
        y += 44
        if not items:
            d.text((pad, y), "(none yet)", fill=DIM, font=font(19))
            y += 36
            continue
        for i, (path, label) in enumerate(items):
            x = pad + (i % cols) * (tw + pad)
            yy = y + (i // cols) * (th + lab + pad)
            if path.exists():
                sheet.paste(Image.open(path).convert("RGB").resize((tw, th), Image.LANCZOS), (x, yy))
            else:
                d.rectangle((x, yy, x + tw, yy + th), outline=DIM)
                d.text((x + 10, yy + 10), "not rendered", fill=DIM, font=font(16))
            d.text((x + 2, yy + th + 4), label, fill=INK, font=font(19 if cols <= 4 else 15))
        y += ((len(items) + cols - 1) // cols) * (th + lab + pad)
    out = OUT / "overview.png"
    sheet.save(out)
    return out


def main():
    only = None
    if "--only" in sys.argv:
        only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
    t0 = time.time()
    sets, costumes, props = discover()
    print(f"found {len(sets)} sets {sets}, {len(costumes)} costumes {costumes}, {len(props)} props {props}")
    todo = [v for v in views(sets, costumes, props) if only is None or v[1] in only]
    meta = load_meta()
    extra = ""
    if "--set" in sys.argv:
        extra += "&set=" + sys.argv[sys.argv.index("--set") + 1]
    if "--placed" in sys.argv:
        extra += "&placed=1"
    meta.update(render(todo, extra))
    save_meta(meta)
    made = sheets(sets, costumes, props, meta)
    # the code libraries, rendered from their staging scenes (one browser per section)
    for name, fn in (("animals", render_animals), ("vehicles", render_vehicles), ("effects", render_effects), ("moves", render_moves),
                     ("faces", lambda: render_closeups("faces")), ("hands", lambda: render_closeups("hands"))):   # [closeup-lab] faces, hands
        if only is None or name in only:
            t1 = time.time()
            got = fn()
            made.append(OUT / ("animals-sheet.png" if name == "animals" else f"{name}.png"))
            print(f"{name}: {len(got)} in {time.time() - t1:.1f}s")
    ov = overview(sets, costumes, props, meta)
    for m in made:
        print("sheet", m.relative_to(ROOT))
    print("overview", ov.relative_to(ROOT))
    if FAILED:
        print("FAILED views:")
        for f in FAILED:
            print("  " + f)
    print(f"done in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
