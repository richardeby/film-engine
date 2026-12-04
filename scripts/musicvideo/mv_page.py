"""Shared by the music-video tools: open index.html?scene=... in headless Chromium and grab frames from its canvas.

The page's JavaScript runs inside Chromium's sandbox (chromium_sandbox=True). Frames come straight from the canvas
(toDataURL), never from a page screenshot. The browser flags are scripts/render.py's.

A video folder (--video) is given relative to the repo root, the folder index.html is in, because the page loads the
video's files by relative URL: examples/action-potential is the default.
"""
import base64
import importlib.util
import pathlib
import site
import sys
import urllib.parse

sys.path.append(site.getusersitepackages())   # -I hides the user site-packages, where Playwright and Pillow live

ROOT = pathlib.Path(__file__).resolve().parents[2]      # scripts/musicvideo/ -> the repo root
DEFAULT_VIDEO = "examples/action-potential"
ARGS = ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]
FPS = 24


def video_dir(arg=None):
    """The video folder as the page sees it: a path relative to the repo root, with forward slashes. The folder may
    be given relative to the repo root or to the current folder, or as an absolute path inside the repo."""
    arg = arg or DEFAULT_VIDEO
    p = pathlib.Path(arg)
    for cand in ([p] if p.is_absolute() else [pathlib.Path.cwd() / p, ROOT / p]):
        if (cand / "plan.js").is_file():
            try:
                return cand.resolve().relative_to(ROOT).as_posix()
            except ValueError:
                sys.exit(f"the video folder must be inside the repo ({ROOT}): {arg}")
    sys.exit(f"no plan.js in {arg}: a video folder holds plan.js, timeline.js and scenes/ (see MUSIC-VIDEO.md)")


def scene_query(scene, video):
    """'musicvideo' + the video folder -> 'musicvideo&video=examples/action-potential' (kept if already given)"""
    if "video=" in scene:
        return scene
    return scene + "&video=" + urllib.parse.quote(video, safe="/")


def explain_sync():
    """scripts/explain_sync.py (explain/_films.js), as scripts/render.py runs it before every render"""
    f = ROOT / "scripts" / "explain_sync.py"
    if f.exists():
        spec = importlib.util.spec_from_file_location("explain_sync", f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mod.sync()


def open_page(p, scene, logs=None):
    browser = p.chromium.launch(headless=True, args=ARGS, chromium_sandbox=True)
    page = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
    if logs is not None:
        page.on("console", lambda m: logs.append(f"[{m.type}] {m.text}"))
        page.on("pageerror", lambda e: logs.append(f"[pageerror] {e}"))
    page.goto((ROOT / "index.html").as_uri() + "?scene=" + scene, timeout=180000)
    page.wait_for_function("window.renderFrame !== undefined", timeout=180000)
    err = page.evaluate("window.ENGINE_ERROR")
    if err:
        browser.close()
        raise RuntimeError("ENGINE ERROR:\n" + err[:6000] + ("\n" + "\n".join(logs) if logs else ""))
    return browser, page


def test_from(page):
    """the film time of frame 0: a test scene's range start (musicvideo-test), 0 for the whole film"""
    info = page.evaluate("window.SCENE.info ? window.SCENE.info() : null") or {}
    return float((info.get("test") or {}).get("from") or 0.0)


GRAB_JPEG = "([n, q]) => { window.renderFrame(n); return document.getElementById('view').toDataURL('image/jpeg', q); }"
GRAB_PNG = "(n) => { window.renderFrame(n); return document.getElementById('view').toDataURL('image/png'); }"


def grab_jpeg(page, n, q=0.92):
    url = page.evaluate(GRAB_JPEG, [n, q])
    return base64.b64decode(url.split(",", 1)[1])


def grab_png(page, n):
    url = page.evaluate(GRAB_PNG, n)
    return base64.b64decode(url.split(",", 1)[1])


def page_errors(logs):
    """console lines worth showing: errors and warnings, minus the browser's own 404 lines for scene files not written
    yet (the skeleton lists those itself, in one warning)"""
    out = []
    for line in logs:
        low = line.lower()
        if "err_file_not_found" in low:
            continue
        if "error" in low or "warn" in low:
            out.append(line)
    return out
