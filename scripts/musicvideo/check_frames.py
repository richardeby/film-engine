"""Check that frames of a music video are the same whatever was drawn before them.

usage (always python -I; from any folder):
  python -I scripts/musicvideo/check_frames.py 52.25 53.4 60.5                 film times; the whole film
  python -I scripts/musicvideo/check_frames.py --scene "musicvideo-test&id=axon" 52.25
  --video DIR   the video's folder, relative to the repo (default examples/action-potential)

Each frame is drawn three ways: first thing in a page, again after other frames, and in a fresh page in another order.
All three must be byte-identical, because render_film.py draws frames out of order on several pages at once.
The usual culprit is an offscreen canvas made with getContext('2d') (it may be GPU-backed): use
getContext('2d', {willReadFrequently: true}) like the kit's sprites. Others: Math.random, Date.now, state kept
between frames.
"""
import hashlib
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))      # -I leaves the script's folder off sys.path
import mv_page  # noqa: E402

FPS = mv_page.FPS


def take(args, name, default):
    if name in args:
        i = args.index(name)
        if i + 1 >= len(args):
            sys.exit(f"{name} needs a value")
        value = args[i + 1]
        del args[i:i + 2]
        return value
    return default


def main():
    args = sys.argv[1:]
    scene = take(args, "--scene", "musicvideo")
    video = mv_page.video_dir(take(args, "--video", None))
    try:
        times = [float(a) for a in args]
    except ValueError:
        sys.exit(__doc__)
    if not times:
        sys.exit(__doc__)
    scene = mv_page.scene_query(scene, video)
    mv_page.explain_sync()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b1, pg1 = mv_page.open_page(p, scene, [])
        start = mv_page.test_from(pg1)
        frames = [int(round((t - start) * FPS)) for t in times]
        total = pg1.evaluate("window.FRAMES")
        bad_t = [t for t, n in zip(times, frames) if n < 0 or n >= total]
        if bad_t:
            sys.exit(f"outside the scene (frames 0..{total - 1} from {start:.2f} s): {bad_t}")
        h = lambda pg, n: hashlib.sha1(mv_page.grab_png(pg, n)).hexdigest()
        first = {n: h(pg1, n) for n in frames}
        for n in (0, total // 2, total - 1):
            mv_page.grab_png(pg1, n)
        again = {n: h(pg1, n) for n in reversed(frames)}
        b2, pg2 = mv_page.open_page(p, scene, [])
        mv_page.grab_png(pg2, total // 3)
        fresh = {n: h(pg2, n) for n in sorted(frames)}
        b1.close()
        b2.close()
    bad = 0
    for t, n in zip(times, frames):
        same = first[n] == again[n] == fresh[n]
        bad += not same
        print(f"  {t:8.2f} s  frame {n}: {'identical' if same else 'DIFFERENT'}"
              + ("" if same else f" (after other frames: {first[n] == again[n]}, fresh page: {first[n] == fresh[n]})"))
    print("ALL IDENTICAL" if not bad else f"{bad} frame(s) differ: see this file's docstring for the usual causes")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
