"""Render a music video to an MP4, with its song when you pass one.

usage (always python -I; from any folder):
  python -I scripts/musicvideo/render_film.py --song "path/to/song.mp3"              the whole film, with the song
  python -I scripts/musicvideo/render_film.py --song SONG --from 49.8 --to 57        a part, with that part's audio
  python -I scripts/musicvideo/render_film.py --from 49.8 --to 57                    no --song: the picture only
options:
  --video DIR          the video's folder, relative to the repo (default examples/action-potential)
  --song FILE          the song; the matching time range is muxed in as AAC (the repo holds no audio)
  --out PATH           where the mp4 goes (default out/<video>.mp4, or out/<video>_<from>-<to>.mp4 for a part)
  --scene NAME         the scene to render (default musicvideo; e.g. "musicvideo-test&id=axon&from=49.8&to=57")
  --workers N          parallel Chromium pages (default 3; each takes about 300-500 MB of memory)
  --quality Q          canvas JPEG quality, 0..1 (default 0.92)
  --crf N  --preset P  x264 settings (default 18, medium)
  --keep-chunks        keep the per-worker video chunks

How: the frame range is split into N contiguous chunks. Each worker opens index.html?scene=... in headless Chromium,
draws frame n (film time n / 24), reads the canvas as JPEG and pipes it into its own ffmpeg (image2pipe -> H.264,
BT.709, yuv420p), so no frame ever lands on disk. The chunks are joined without re-encoding, then the song's matching
time range is muxed in as AAC with +faststart. A run record (times, frames, page errors) is written beside the mp4.
Needs ffmpeg and ffprobe on PATH.
"""
import json
import os
import pathlib
import shutil
import subprocess
import sys
import threading
import time

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))      # -I leaves the script's folder off sys.path
import mv_page  # noqa: E402

ROOT, FPS = mv_page.ROOT, mv_page.FPS
VF = ("scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,"
      "format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv")
COLOR = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]


def arg(name, default=None, cast=str):
    a = sys.argv
    if name in a:
        i = a.index(name)
        if i + 1 < len(a):
            return cast(a[i + 1])
        sys.exit(f"{name} needs a value")
    return default


# ------------------------------------------------------------------ worker: frames [f0, f1) -> one H.264 chunk
def worker(f0, f1, chunk, scene, quality, crf, preset, wid):
    from playwright.sync_api import sync_playwright
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS),
                           "-i", "-", "-vf", VF, "-c:v", "libx264", "-preset", preset, "-crf", str(crf), "-tune", "animation",
                           "-g", "48", "-pix_fmt", "yuv420p"] + COLOR + [str(chunk)],
                          stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    logs = []
    t0 = time.time()
    with sync_playwright() as p:
        browser, page = mv_page.open_page(p, scene, logs)
        try:
            total = page.evaluate("window.FRAMES")
            for n in range(f0, f1):
                if n >= total:
                    raise RuntimeError(f"frame {n} is past the scene's {total} frames")
                ff.stdin.write(mv_page.grab_jpeg(page, n, quality))
                done = n - f0 + 1
                if done % 24 == 0 or n == f1 - 1:
                    print(f"progress {wid} {done} {f1 - f0} {time.time() - t0:.1f}", flush=True)
        finally:
            browser.close()
    ff.stdin.close()
    err = ff.stderr.read().decode(errors="ignore")
    if ff.wait() != 0:
        print(f"ffmpeg failed in worker {wid}: {err[-1500:]}", flush=True)
        sys.exit(2)
    for line in mv_page.page_errors(logs):
        print(f"pageerr {wid} {line}", flush=True)
    print(f"done {wid} {time.time() - t0:.1f}", flush=True)


def probe(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-show_entries",
                        "stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,nb_read_frames,sample_rate,channels,color_space"
                        ":format=duration,size", "-of", "json", str(path)], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


# ------------------------------------------------------------------ the parent
def main():
    if "--worker" in sys.argv:
        i = sys.argv.index("--worker")
        f0, f1, chunk, scene, quality, crf, preset, wid = sys.argv[i + 1:i + 9]
        worker(int(f0), int(f1), pathlib.Path(chunk), scene, float(quality), int(crf), preset, int(wid))
        return
    video = mv_page.video_dir(arg("--video"))
    scene = mv_page.scene_query(arg("--scene", "musicvideo"), video)
    song = arg("--song")
    if song is not None:
        song = pathlib.Path(song).resolve()
        if not song.is_file():
            sys.exit(f"no such song file: {song}")
    workers = max(1, arg("--workers", 3, int))
    quality, crf, preset = arg("--quality", 0.92, float), arg("--crf", 18, int), arg("--preset", "medium")
    a, z = arg("--from", None, float), arg("--to", None, float)

    mv_page.explain_sync()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:       # how long is the scene, and is it a test scene (frame 0 = its range start)?
        b, pg = mv_page.open_page(p, scene, [])
        total = pg.evaluate("window.FRAMES")
        test = pg.evaluate("window.SCENE.info ? window.SCENE.info().test : null")
        b.close()
    name = pathlib.PurePosixPath(video).name
    if test is None:     # the film: --from / --to pick the part
        f0 = 0 if a is None else max(0, int(round(a * FPS)))
        f1 = total if z is None else min(total, int(round(z * FPS)))
        t_from = f0 / FPS
        part = a is not None or z is not None
        default_out = ROOT / "out" / (f"{name}_{f0 / FPS:.2f}-{f1 / FPS:.2f}.mp4" if part else f"{name}.mp4")
    else:                # a test scene: its range is in --scene
        if a is not None or z is not None:
            print("note: --from and --to are ignored for a test scene; put its range in --scene (&from=..&to=..)")
        f0, f1, t_from = 0, total, float(test["from"])
        default_out = ROOT / "out" / f"{name}_{test['id']}_{t_from:.2f}-{t_from + total / FPS:.2f}.mp4"
    out = pathlib.Path(arg("--out", str(default_out))).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    n = f1 - f0
    if n <= 0:
        sys.exit(f"nothing to render: frames {f0}..{f1}")
    stamp = time.strftime("%Y%m%d-%H%M%S")
    tmp = out.parent / f"_chunks_{stamp}"
    tmp.mkdir()
    workers = min(workers, max(1, n // 24))
    bounds = [f0 + round(n * k / workers) for k in range(workers + 1)]
    print(f"rendering {scene}: frames {f0}..{f1 - 1} ({n} frames, {n / FPS:.2f} s from {t_from:.2f} s) on {workers} workers "
          f"-> {out}" + ("" if song else " (no --song: the picture only)"), flush=True)
    t0 = time.time()
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    procs, done = [], {}
    progress = {}
    errors = []
    lock = threading.Lock()

    def pump(proc, wid):
        for line in proc.stdout:
            line = line.decode("utf-8", errors="ignore").rstrip()
            with lock:
                if line.startswith("progress "):
                    _, w, d, tot, el = line.split()
                    progress[int(w)] = (int(d), int(tot), float(el))
                elif line.startswith("pageerr "):
                    errors.append(line)
                elif line.startswith("done "):
                    done[wid] = float(line.split()[2])
                else:
                    print(f"  [w{wid}] {line}", flush=True)

    chunks = []
    for k in range(workers):
        chunk = tmp / f"chunk{k:02d}.mp4"
        chunks.append(chunk)
        cmd = [sys.executable, "-I", str(pathlib.Path(__file__).resolve()), "--worker", str(bounds[k]), str(bounds[k + 1]),
               str(chunk), scene, str(quality), str(crf), preset, str(k)]
        pr = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, env=env)
        procs.append(pr)
        th = threading.Thread(target=pump, args=(pr, k), daemon=True)
        th.start()
    last = 0
    try:
        while any(pr.poll() is None for pr in procs):
            time.sleep(1.0)
            if time.time() - last > 15:
                last = time.time()
                with lock:
                    d = sum(v[0] for v in progress.values())
                el = time.time() - t0
                rate = d / el if el > 0 else 0
                eta = (n - d) / rate if rate > 0 else float("nan")
                print(f"  {d}/{n} frames  {el:6.0f} s  {rate:5.2f} fps  eta {eta:5.0f} s", flush=True)
    except KeyboardInterrupt:
        for pr in procs:
            pr.kill()
        sys.exit("stopped")
    bad = [k for k, pr in enumerate(procs) if pr.returncode != 0]
    if bad:
        sys.exit(f"workers failed: {bad} (chunks kept in {tmp})")
    t_render = time.time() - t0

    # join the chunks without re-encoding, then mux the song's matching time range
    lst = tmp / "concat.txt"
    lst.write_text("".join(f"file '{c.as_posix()}'\n" for c in chunks), encoding="utf-8")
    video_mp4 = tmp / "video.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy",
                    str(video_mp4)], check=True)
    dur = n / FPS
    if song:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(video_mp4), "-ss", f"{t_from:.4f}", "-t", f"{dur:.4f}",
                        "-i", str(song), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                        "-ar", "48000", "-ac", "2", "-movflags", "+faststart", str(out)], check=True)
    else:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(video_mp4), "-map", "0:v:0", "-c", "copy",
                        "-movflags", "+faststart", str(out)], check=True)
    t_all = time.time() - t0
    pr_ = probe(out)
    vs = next(s for s in pr_["streams"] if s["codec_type"] == "video")
    nb = int(vs.get("nb_read_frames", 0))
    rec = {"finished": time.strftime("%Y-%m-%d %H:%M:%S"), "scene": scene, "frames": [f0, f1], "frame_count": n,
           "from_s": t_from, "seconds": dur, "audio": bool(song), "workers": workers, "quality": quality, "crf": crf,
           "preset": preset, "render_s": round(t_render, 1), "total_s": round(t_all, 1), "fps": round(n / t_render, 2),
           "worker_s": done, "mp4": str(out), "mb": round(out.stat().st_size / 1e6, 2), "probe": pr_,
           "frames_in_file": nb, "page_errors": errors[:200]}
    out.with_suffix(".run.json").write_text(json.dumps(rec, indent=1), encoding="utf-8")
    if "--keep-chunks" not in sys.argv:
        shutil.rmtree(tmp)
    print(f"\nDONE {out}  {rec['mb']} MB  {nb} frames in the file (want {n})  {vs['width']}x{vs['height']} {vs['pix_fmt']}")
    print(f"render {t_render:.0f} s ({n / t_render:.2f} frames/s on {workers} workers), total {t_all:.0f} s")
    if nb != n:
        print(f"WARNING: the file has {nb} frames, expected {n}")
    if errors:
        print(f"page errors/warnings ({len(errors)}), first ones:")
        for e in errors[:12]:
            print("  " + e)


if __name__ == "__main__":
    main()
