"""The timeline of a music video: beats, bars, sections, every sung word's time, loudness and the light's hits.

usage (always python -I; from any folder):
  python -I scripts/musicvideo/make_timeline.py --song "path/to/song.mp3"
                                    writes <video>/timeline.js (window.AP_TIMELINE) and <video>/timeline.json
  python -I scripts/musicvideo/make_timeline.py --song SONG --video examples/my-song --quiet
                                    another video's folder; only the summary printed
options (the files default to the video folder's own):
  --video DIR         the video's folder (default examples/action-potential)
  --song FILE         the song, decoded with ffmpeg (mono 22.05 kHz) for the drum onsets. Required: the repo holds no audio
  --map FILE          song_map.json from modal_song_map.py: beats_s (librosa), rms_half_s.mix, whisper.words (heard on
                      the separated vocal). Default <video>/song_map.json
  --lyrics FILE       a LYRICS: line, then the lyrics with [Section] headings: the only words that may appear on screen.
                      A FACTS line after them ends them. Default <video>/lyrics-and-facts.txt
  --settings FILE     the song's own settings, JSON (default <video>/timeline-settings.json, when it exists):
                        drums             [start, end] s: where the drums play, for the beat grid and the bar phase
                                          (an end of 0 or less counts back from the song's end). Default [0, 0]
                        mirror_lines      {"47": 25}: time line 47's words like line 25's (the same line sung the
                                          same way, when line 47's heard words are garbled)
                        section_overrides {"verse1": 42.95}: a section's start, snapped to the nearest bar line
                        spot_check_lines  the lines the spot check prints (default: each section's first line)
  --first-lines FILE  an earlier matcher's line times, [{line, start_s}], printed beside ours as a cross-check
  --quiet             print only the summary
Reads the inputs, never writes them; writes only the two timeline files.

What it works out, and how:
  beats     librosa's beats, re-indexed, smoothed with a local linear fit (+-6 beats) so the 23 ms hop jitter goes,
            then shifted onto the drum attacks: a coarse lag from cross-correlating the percussive onsets (after a
            median-filter harmonic/percussive split), refined by the median attack time of the bar's snare hits in
            the raw audio (the steepest rise of a causal 1.5-8 kHz envelope). Net: about 40 ms earlier than librosa.
            Extended on the same grid back to 0 s and on to the end.
  bars      every 4th beat. The phase is the one whose beat 3 carries the strongest snare onset (trap half-time: one
            snare per bar, on beat 3), checked against the hooks ("po-TEN-tial" lands on a downbeat) and any
            [Beat switch] section.
  lines     each lyric word aligned to the heard words (a global Needleman-Wunsch over spoken units; digits are
            read out as words; "in'" endings get their g). Unheard words are interpolated by syllables between the
            nearest heard ones; a line with nothing heard is interpolated between its neighbours by word count.
            Ad-libs in parentheses are kept apart (adlibs), with times only when heard.
  sections  from the lyric headings, in song order: [Intro] -> intro, [Hook] -> hook1, hook2..., [Verse] -> verse1...,
            [Pre-Hook] -> prehook1..., [Breakdown], [Beat switch] (a verse), [Final Hook] -> finalhook, [Outro].
            Other bracketed lines ([Electric zap]) are stage directions: not sung, not shown. Each section starts on
            the bar line nearest its anchor: the first sung word, or for a line that opens with "... potential" the
            stressed TEN syllable (start of "potential" + 0.2 s), which lands on the downbeat.
  energy    the mix loudness every 0.5 s, in dB, normalised 0..1, rising fast and falling slowly.
  hits      what the light pulse follows: grid beats with their heard drum strength from the second section on (the
            drop), and before it the heard low thumps (the intro's heartbeat), off the grid.
"""
import difflib
import json
import math
import pathlib
import re
import site
import subprocess
import sys
import time

sys.path.append(site.getusersitepackages())
import numpy as np  # noqa: E402
from numpy.lib.stride_tricks import sliding_window_view  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[2]      # scripts/musicvideo/ -> the repo root
DEFAULT_VIDEO = "examples/action-potential"
FPS = 24
SR = 22050
QUIET = "--quiet" in sys.argv


def option(name, default=None):
    a = sys.argv
    if name in a:
        i = a.index(name)
        if i + 1 >= len(a):
            sys.exit(f"{name} needs a value")
        return a[i + 1]
    return default


def existing(path, what):
    p = pathlib.Path(path)
    if not p.is_file():
        sys.exit(f"no {what}: {p}\n\n{__doc__}")
    return p


def find_video(arg):
    p = pathlib.Path(arg)
    for cand in ([p] if p.is_absolute() else [pathlib.Path.cwd() / p, ROOT / p]):
        if cand.is_dir():
            return cand.resolve()
    sys.exit(f"no video folder {arg}")


def say(*a):
    if not QUIET:
        print(*a)


# ------------------------------------------------------------------ audio: decode, STFT, percussive onsets
def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def percussive_onsets(y):
    """Median-filter HPSS (17 frames x 17 bins), then log spectral flux per band on the percussive part.
    Returns frame times (s) and a dict of band envelopes. Times are frame centres (a step onset peaks there)."""
    n_fft, hop = 2048, 256
    win = np.hanning(n_fft).astype(np.float32)
    nfr = 1 + (len(y) - n_fft) // hop
    S = np.empty((nfr, n_fft // 2 + 1), dtype=np.float32)
    for c0 in range(0, nfr, 3000):
        c1 = min(nfr, c0 + 3000)
        idx = np.arange(n_fft)[None, :] + hop * np.arange(c0, c1)[:, None]
        S[c0:c1] = np.abs(np.fft.rfft(y[idx] * win, axis=1))
    K, h = 17, 8
    Hm, P = np.empty_like(S), np.empty_like(S)
    Sp = np.pad(S, ((h, h), (0, 0)), mode="edge")
    Sf = np.pad(S, ((0, 0), (h, h)), mode="edge")
    for c0 in range(0, nfr, 1500):
        c1 = min(nfr, c0 + 1500)
        Hm[c0:c1] = np.median(sliding_window_view(Sp[c0:c1 + 2 * h], K, axis=0), axis=-1)
        P[c0:c1] = np.median(sliding_window_view(Sf[c0:c1], K, axis=1), axis=-1)
    perc = S * (P ** 2) / (P ** 2 + Hm ** 2 + 1e-12)
    freqs = np.fft.rfftfreq(n_fft, 1 / SR)

    def flux(M, lo, hi):
        L = np.log1p(100 * M[:, (freqs >= lo) & (freqs <= hi)])
        return np.maximum(0, np.diff(L, axis=0, prepend=L[:1])).sum(axis=1)

    t = (np.arange(nfr) * hop + n_fft / 2) / SR
    low_energy = np.log1p(100 * S[:, (freqs >= 35) & (freqs <= 130)].sum(axis=1))
    return t, {"kick": flux(perc, 35, 130), "snare": flux(perc, 1500, 6000), "low_mix": flux(S, 30, 150),
               "low_energy": low_energy}


def attack_offsets(y, beats, sel):
    """Direct check of where the drum attacks sit against the grid: the steepest 6 ms rise of a causal (2 ms)
    envelope of the 1.5-8 kHz band, within -120..+50 ms of each selected beat. Returns the offsets (s)."""
    x = y.astype(np.float64)
    L = 1 << int(np.ceil(np.log2(len(x))))
    X = np.fft.rfft(x, L)
    f = np.fft.rfftfreq(L, 1 / SR)
    X[(f < 1500) | (f > 8000)] = 0
    xh = np.abs(np.fft.irfft(X, L)[:len(x)])
    tau = 0.002 * SR
    k = np.exp(-np.arange(int(tau * 8)) / tau)
    k /= k.sum()
    L2 = 1 << int(np.ceil(np.log2(len(xh) + len(k))))
    env = np.fft.irfft(np.fft.rfft(xh, L2) * np.fft.rfft(k, L2), L2)[:len(xh)]
    step = 11                                   # 0.5 ms
    e = np.log(env[: len(env) // step * step].reshape(-1, step).mean(axis=1) + 1e-6)
    ds = step / SR
    offs = []
    for i in sel:
        bt = beats[i]
        i0, i1 = int((bt - 0.12) / ds), int((bt + 0.05) / ds)
        seg = e[i0:i1]
        if len(seg) < 30:
            continue
        r = seg[12:] - seg[:-12]
        offs.append((i0 + int(np.argmax(r)) + 6.5) * ds - bt)
    return np.array(offs)


def env_at(t, e, when, w=0.035):
    i0, i1 = np.searchsorted(t, when - w), np.searchsorted(t, when + w)
    return float(e[i0:i1].max()) if i1 > i0 else 0.0


# ------------------------------------------------------------------ the beat grid
def beat_grid(raw_beats, t_on, perc, duration, d0, d1):
    """d0..d1: where the drums play (seconds)"""
    b = np.asarray(raw_beats, dtype=float)
    ib = np.diff(b)
    # 1. indices: each step is round(interval / local median interval), never 0
    idx = [0]
    for i in range(1, len(b)):
        lo, hi = max(0, i - 16), min(len(ib), i + 16)
        p_loc = float(np.median(ib[lo:hi]))
        idx.append(idx[-1] + max(1, int(round(ib[i - 1] / p_loc))))
    idx = np.array(idx)
    # 2. local linear fit (Gaussian weights, sigma 6 beats) of time against index: removes the 23 ms hop jitter
    K = np.arange(idx[0], idx[-1] + 1)
    sm = np.empty(len(K))
    for n, k in enumerate(K):
        w = np.exp(-0.5 * ((idx - k) / 6.0) ** 2)
        m = w > 1e-3
        A = np.vstack([np.ones(m.sum()), idx[m] - k]).T * np.sqrt(w[m])[:, None]
        coef = np.linalg.lstsq(A, b[m] * np.sqrt(w[m]), rcond=None)[0]
        sm[n] = coef[0]
    resid = b - np.interp(idx, K, sm)
    # 3. the lag that lines the grid up with the drum attacks (kick + snare, percussive part), over the drum section
    e = perc["kick"] / np.percentile(perc["kick"], 95) + perc["snare"] / np.percentile(perc["snare"], 95)
    dt = t_on[1] - t_on[0]
    drum = (sm > d0) & (sm < d1)
    lags = np.arange(-0.100, 0.1001, 0.001)
    score = []
    for lag in lags:
        j = np.clip(np.round((sm[drum] + lag - t_on[0]) / dt).astype(int), 0, len(e) - 1)
        score.append(e[j].mean())
    score = np.array(score)
    # parabolic peak (a coarse lag: the flux peak's position inside its window depends on the sound's shape; the
    # direct attack check in main() refines it)
    k = int(np.argmax(score))
    lag = float(lags[k])
    if 0 < k < len(lags) - 1:
        a, c0, c = (float(v) for v in score[k - 1:k + 2])
        den = a - 2 * c0 + c
        if den < 0:
            lag += 0.001 * 0.5 * (a - c) / den
    sm = sm + lag
    # 4. extend on the same grid: back to 0 s and on to the end, with the period at each end
    p0 = float(np.median(np.diff(sm[:17])))
    p1 = float(np.median(np.diff(sm[-17:])))
    head = []
    tt = sm[0] - p0
    while tt >= -1e-9:
        head.append(tt)
        tt -= p0
    tail = []
    tt = sm[-1] + p1
    while tt <= duration + 1e-9:
        tail.append(tt)
        tt += p1
    beats = np.concatenate([np.array(head[::-1]), sm, np.array(tail)])
    first_tracked = len(head)
    return beats, {"lag_s": lag, "lag_curve": [(round(float(lags[i]), 3), round(float(score[i]), 3)) for i in range(0, len(lags), 10)],
                   "jitter_ms": round(float(np.std(resid)) * 1000, 1), "period_head": p0, "period_tail": p1,
                   "first_tracked": first_tracked, "tracked": len(sm), "bpm": 60.0 / float(np.median(np.diff(sm)))}


def bar_phase(beats, t_on, perc, start, end):
    """Score each of the 4 phases. Snare = the percussive 1.5-6 kHz onset on that beat; trap half-time puts one snare
    per bar on beat 3, so the downbeat phase is (snare phase - 2) mod 4. Kick scores are printed for reference."""
    snare = perc["snare"] / np.percentile(perc["snare"], 95)
    kick = perc["kick"] / np.percentile(perc["kick"], 95)
    out = {"snare": [], "kick": []}
    for ph in range(4):
        sel = [i for i in range(len(beats)) if i % 4 == ph and start <= beats[i] < end]
        out["snare"].append(float(np.mean([env_at(t_on, snare, beats[i]) for i in sel])))
        out["kick"].append(float(np.mean([env_at(t_on, kick, beats[i]) for i in sel])))
    snare_ph = int(np.argmax(out["snare"]))
    return (snare_ph + 2) % 4, out, snare_ph


# ------------------------------------------------------------------ lyrics
SECTION_KIND = [("intro", "intro"), ("hook", "hook"), ("final hook", "hook"), ("verse", "verse"), ("pre-hook", "prehook"),
                ("breakdown", "breakdown"), ("beat switch", "verse"), ("outro", "outro")]


def parse_lyrics(path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^LYRICS:\s*$(.*?)(?:^FACTS|\Z)", text, re.S | re.M)
    if not m:
        sys.exit("no LYRICS: line in " + str(path))
    sections, cur = [], None
    for raw in m.group(1).splitlines():
        line = raw.strip()
        if not line:
            continue
        h = re.match(r"^\[(.*)\]$", line)
        if h:
            head = h.group(1).lower()
            kind = None
            for key, k in SECTION_KIND:
                if head.startswith(key):
                    kind = k
                    break
            if kind is None:
                continue   # a stage direction ([Electric zap], [Last spark, silence]): not sung, not shown
            if head.startswith("final hook"):
                kind = "finalhook"
            cur = {"kind": kind, "head": h.group(1), "lines": []}
            sections.append(cur)
            continue
        cur["lines"].append(line)
    # ids in song order: hook1..3 + finalhook, verse1..3, prehook1..2
    count, out = {}, []
    for s in sections:
        k = s["kind"]
        if k == "finalhook":
            sid, kind, n = "finalhook", "hook", count.get("hook", 0) + 1
            count["hook"] = n
        else:
            n = count.get(k, 0) + 1
            count[k] = n
            sid, kind = (k if k in ("intro", "breakdown", "outro") else f"{k}{n}"), k
        out.append({"id": sid, "kind": kind, "n": n, "head": s["head"], "lines": s["lines"]})
    return out


ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
        "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]
TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]


def num_words(n):
    if n < 20:
        return [ONES[n]]
    if n < 100:
        return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000:
        return [ONES[n // 100], "hundred"] + (num_words(n % 100) if n % 100 else [])
    if 1100 <= n <= 2099 and n % 100:   # years: 1949 -> nineteen forty nine
        return num_words(n // 100) + num_words(n % 100)
    if n < 1000000:
        return num_words(n // 1000) + ["thousand"] + (num_words(n % 1000) if n % 1000 else [])
    return [str(n)]


def norm(w):
    """a word -> its comparable form: lower case, apostrophes and punctuation gone, g-dropping restored"""
    w = w.lower().replace("’", "'").replace("‘", "'")
    w = re.sub(r"[\"!?.,;:()]", "", w).strip("-")
    if re.search(r"[a-z]in'$", w):
        w = w[:-1] + "g"
    return w.replace("'", "")


def units_of_lyric_word(w):
    """one display word -> spoken units ("in-between" -> in, between)"""
    parts = [p for p in re.split(r"-", w) if norm(p)]
    return [norm(p) for p in parts] or [norm(w)]


def units_of_heard_word(w):
    s = w.strip()
    s2 = s.replace(",", "").replace(".", "").replace("-", " ").strip()
    if re.fullmatch(r"\d+", s2.replace(" ", "")):
        if s.startswith(","):         # ",000" after "25"
            return ["thousand"]
        return num_words(int(s2.replace(" ", "")))
    return [norm(p) for p in s2.split() if norm(p)] or [norm(s)]


def syllables(u):
    return max(1, len(re.findall(r"[aeiouy]+", u)))


def align(lyr, heard):
    """Needleman-Wunsch over spoken units. lyr, heard: lists of normalised strings. Returns, per lyric unit, the index
    of its heard unit (or None) and the similarity."""
    n, m = len(lyr), len(heard)
    cache = {}

    def sim(a, b):
        key = (a, b)
        if key not in cache:
            cache[key] = 1.0 if a == b else difflib.SequenceMatcher(None, a, b).ratio()
        return cache[key]

    GAP_L, GAP_H = -0.5, -0.35
    score = np.zeros((n + 1, m + 1))
    move = np.zeros((n + 1, m + 1), dtype=np.int8)   # 1 diag, 2 up (lyric gap), 3 left (heard gap)
    score[1:, 0] = GAP_L * np.arange(1, n + 1)
    score[0, 1:] = GAP_H * np.arange(1, m + 1)
    move[1:, 0] = 2
    move[0, 1:] = 3
    for i in range(1, n + 1):
        a = lyr[i - 1]
        for j in range(1, m + 1):
            s = sim(a, heard[j - 1])
            d = score[i - 1, j - 1] + (2.0 * s - 0.6 if s >= 0.5 else -9.0)
            u = score[i - 1, j] + GAP_L
            lft = score[i, j - 1] + GAP_H
            if d >= u and d >= lft:
                score[i, j], move[i, j] = d, 1
            elif u >= lft:
                score[i, j], move[i, j] = u, 2
            else:
                score[i, j], move[i, j] = lft, 3
    out = [(None, 0.0)] * n
    i, j = n, m
    while i > 0 or j > 0:
        mv = move[i, j]
        if mv == 1:
            out[i - 1] = (j - 1, sim(lyr[i - 1], heard[j - 1]))
            i, j = i - 1, j - 1
        elif mv == 2:
            i -= 1
        else:
            j -= 1
    return out


# ------------------------------------------------------------------ main
def main():
    t_start = time.time()
    video = find_video(option("--video", DEFAULT_VIDEO))
    if option("--song") is None:
        sys.exit("--song is needed: the song's audio file (the repo holds no audio)\n\n" + __doc__)
    song = existing(option("--song"), "song file")
    song_map = json.loads(existing(option("--map", video / "song_map.json"), "song map").read_text(encoding="utf-8"))
    secs = parse_lyrics(existing(option("--lyrics", video / "lyrics-and-facts.txt"), "lyrics file"))
    first_lines = []
    if option("--first-lines"):
        first_lines = json.loads(existing(option("--first-lines"), "first-lines file").read_text(encoding="utf-8"))
    settings_file = option("--settings")
    if settings_file is None and (video / "timeline-settings.json").is_file():
        settings_file = video / "timeline-settings.json"
    settings = {}
    if settings_file is not None:
        settings = json.loads(existing(settings_file, "settings file").read_text(encoding="utf-8"))
    out_dir = video
    duration = float(song_map["duration_s"])
    d0, d1 = (float(v) for v in settings.get("drums", [0.0, 0.0]))
    if d1 <= 0:
        d1 = duration + d1              # counted back from the end
    SECTION_OVERRIDES = {k: float(v) for k, v in settings.get("section_overrides", {}).items()}

    say(f"song: {song.name}, {duration:.2f} s; librosa tempo {song_map['tempo_bpm']} BPM, {len(song_map['beats_s'])} beats")
    say(f"the drums: {d0:.2f}-{d1:.2f} s; settings: {pathlib.Path(settings_file).name if settings_file else 'none'}")
    y = decode(song)
    say(f"decoded {len(y) / SR:.2f} s; harmonic/percussive split ...")
    t_on, perc = percussive_onsets(y)

    # ---- beats and bars
    beats, binfo = beat_grid(song_map["beats_s"], t_on, perc, duration, d0, d1)
    say(f"beats: {len(beats)} on the grid ({binfo['tracked']} tracked, {binfo['first_tracked']} added before, rest after); "
        f"tempo {binfo['bpm']:.2f} BPM; hop jitter removed {binfo['jitter_ms']} ms rms; "
        f"coarse lag to the drum onsets {binfo['lag_s'] * 1000:+.1f} ms")
    say("  lag curve (s: onset score):", "  ".join(f"{a:+.2f}:{s:.2f}" for a, s in binfo["lag_curve"]))
    phase, pscores, snare_ph = bar_phase(beats, t_on, perc, d0, d1)
    say("bar phase: mean percussive onset on beats with index mod 4 = 0..3")
    say("  snare (1.5-6 kHz):", "  ".join(f"{v:.2f}" for v in pscores["snare"]), f"-> snare on phase {snare_ph}")
    say("  kick  (35-130 Hz):", "  ".join(f"{v:.2f}" for v in pscores["kick"]))
    say(f"  downbeat phase = {phase} (two beats before the half-time snare)")
    # refine the lag directly on the snare attacks (the clearest hit in every bar)
    sel = [i for i in range(len(beats)) if i % 4 == snare_ph and d0 <= beats[i] < d1]
    offs = attack_offsets(y, beats, sel)
    fine = float(np.median(offs))
    beats = beats + fine
    binfo["lag_s"] += fine
    say(f"  snare attacks against the grid after the coarse lag: median {fine * 1000:+.1f} ms "
        f"(IQR {np.percentile(offs, 25) * 1000:+.1f}..{np.percentile(offs, 75) * 1000:+.1f}, n={len(offs)}); applied, "
        f"total lag {binfo['lag_s'] * 1000:+.1f} ms against librosa's beats")
    bars = [float(beats[i]) for i in range(len(beats)) if i % 4 == phase]
    bar_period = float(np.median(np.diff(bars)))
    bars_all = np.array(bars)

    def nearest_bar(tt):
        k = int(np.argmin(np.abs(bars_all - tt)))
        return k, float(bars_all[k])

    # ---- lyric units and heard units
    L_units, L_meta = [], []   # meta: (section index, line index in song, display word index or None, adlib flag)
    lines = []
    for si, s in enumerate(secs):
        for raw in s["lines"]:
            li = len(lines)
            # display words and ad-libs in sung order
            parts = re.split(r"(\([^)]*\))", raw)
            words_disp, order = [], []
            for p in parts:
                if not p.strip():
                    continue
                if p.startswith("("):
                    for w in p[1:-1].split():
                        order.append(("adlib", w))
                else:
                    for w in p.split():
                        order.append(("main", w))
            main_text = re.sub(r"\s+", " ", re.sub(r"\([^)]*\)", "", raw)).strip()
            main_text = re.sub(r"\s+([,.!?])", r"\1", main_text)
            line = {"i": li, "text": main_text, "full": raw, "section": s["id"], "words": [], "adlibs": []}
            for kind, w in order:
                if kind == "main" and re.fullmatch(r"[,.!?;:]+", w):
                    if line["words"]:            # punctuation left behind by a removed ad-lib: "go (go!)," -> "go,"
                        line["words"][-1]["w"] += w
                    continue
                if kind == "main":
                    wi = len(line["words"])
                    line["words"].append({"w": w, "n": norm(w), "units": []})
                    for u in units_of_lyric_word(w):
                        line["words"][-1]["units"].append(len(L_units))
                        L_units.append(u)
                        L_meta.append((si, li, wi, False))
                else:
                    ai = len(line["adlibs"])
                    line["adlibs"].append({"w": w, "units": []})
                    for u in units_of_lyric_word(w):
                        line["adlibs"][-1]["units"].append(len(L_units))
                        L_units.append(u)
                        L_meta.append((si, li, ai, True))
            lines.append(line)
    if first_lines and len(lines) != len(first_lines):
        say(f"WARNING: {len(lines)} lyric lines here, {len(first_lines)} in the first-lines file")
    for a, b2 in zip(lines, first_lines):
        if a["full"].strip() != b2["line"].strip():
            say(f"WARNING: line {a['i']} differs from the first-lines file: {a['full']!r} vs {b2['line']!r}")

    H_units, H_time = [], []
    for w in song_map["whisper"]["words"]:
        us = units_of_heard_word(w["w"])
        d = (w["end"] - w["start"]) / len(us)
        for k, u in enumerate(us):
            H_units.append(u)
            H_time.append((w["start"] + k * d, w["start"] + (k + 1) * d, w["w"], w["end"] - w["start"]))
    t_al = time.time()
    al = align(L_units, H_units)
    say(f"alignment: {len(L_units)} lyric units against {len(H_units)} heard units in {time.time() - t_al:.1f} s")

    # ---- unit times: strong anchors, then weak ones that keep order, then interpolation by syllables
    n = len(L_units)
    st, en, src, hj = [None] * n, [None] * n, [None] * n, [None] * n
    line_of = [mt[1] for mt in L_meta]
    first_unit_of_line = {}
    for li, line in enumerate(lines):
        allu = [u for w in line["words"] for u in w["units"]] + [u for a in line["adlibs"] for u in a["units"]]
        first_unit_of_line[min(allu)] = li
    for k, (j, s) in enumerate(al):
        if j is None or s < 0.5:
            continue
        a, z, heard_w, heard_dur = H_time[j]
        # whisper glues a word's start to the previous word's end across a pause; for a line's first word that
        # lasts implausibly long, trust its end and give it a normal length
        if k in first_unit_of_line and heard_dur > 0.8:
            a = max(a, z - 0.5)
        st[k], en[k], src[k], hj[k] = a, z, ("heard" if s >= 0.75 else "weak"), j
    # keep order: walk forward, drop anchors that go back in time or imply an impossible rate (> 14 units/s)
    last_t, last_k = -1.0, None
    for k in range(n):
        if st[k] is None:
            continue
        ok = st[k] >= last_t - 0.03
        if ok and last_k is not None and src[k] == "weak":
            ok = (k - last_k) / max(0.05, st[k] - last_t) < 14
        if not ok:
            st[k] = en[k] = src[k] = hj[k] = None
            continue
        last_t, last_k = st[k], k
    anchored = [k for k in range(n) if st[k] is not None]
    if not anchored:
        sys.exit("no lyric word was heard")
    # chants: a line's first word heard again just before its matched place ("name it, name it, name it, and the
    # alarm...") starts the line at the earliest repeat, within 2.5 s and after the previous line's last heard word
    used = {hj[k] for k in anchored}
    repeats = []
    for u0, li in sorted(first_unit_of_line.items()):
        if hj[u0] is None or line_of[u0] != li:
            continue
        prev_j = max([hj[k] for k in anchored if k < u0], default=-1)
        best = None
        for j in range(hj[u0] - 1, prev_j, -1):
            if H_time[hj[u0]][0] - H_time[j][0] > 2.5:
                break
            if j not in used and difflib.SequenceMatcher(None, L_units[u0], H_units[j]).ratio() >= 0.75:
                best = j
        if best is not None:
            repeats.append((li, round(st[u0], 2), round(H_time[best][0], 2), H_time[best][2]))
            st[u0] = H_time[best][0]
    # interpolate the gaps between anchors by syllables, line by line: the unheard end of the line before the gap
    # follows its last heard word at a natural pace (0.2 s a syllable), the unheard start of the line after it leads
    # into its first heard word at that pace, and whole unheard lines share what is left. Too little room: everything
    # is squeezed in proportion. Before the first / after the last anchor: the natural pace.
    PACE = 0.2
    for gi in range(len(anchored) + 1):
        k0 = anchored[gi - 1] if gi > 0 else None
        k1 = anchored[gi] if gi < len(anchored) else None
        lo = (k0 + 1) if k0 is not None else 0
        hi = k1 if k1 is not None else n
        if hi <= lo:
            continue
        ks = list(range(lo, hi))
        syl = {k: syllables(L_units[k]) for k in ks}
        if k0 is None:
            t1 = st[k1]
            acc = t1 - PACE * sum(syl.values())
            for k in ks:
                st[k], en[k], src[k] = acc, acc + PACE * syl[k], "interp"
                acc = en[k]
            continue
        if k1 is None:
            acc = en[k0]
            for k in ks:
                st[k], en[k], src[k] = acc, acc + PACE * syl[k], "interp"
                acc = en[k]
            continue
        t0, t1 = en[k0], st[k1]
        if line_of[k0] == line_of[k1]:
            A, B, C = ks, [], []               # inside one line: spread evenly
        else:
            A = [k for k in ks if line_of[k] == line_of[k0]]
            C = [k for k in ks if line_of[k] == line_of[k1]]
            B = [k for k in ks if k not in A and k not in C]
        need_a = PACE * sum(syl[k] for k in A)
        need_c = PACE * sum(syl[k] for k in C)
        need_b = PACE * sum(syl[k] for k in B)
        room = t1 - t0
        if not B and not C:                    # all of it ends the earlier line... or one line: share the gap
            if line_of[k0] == line_of[k1]:
                a_end = t1
            else:
                a_end = min(t1, t0 + need_a)
            spans = [(A, t0, a_end)]
        elif room < need_a + need_b + need_c or room <= 0:
            sc = max(room, 0.05 * sum(syl.values())) / max(1e-6, need_a + need_b + need_c)
            mid0 = t0 if room > 0 else (t0 + t1) / 2 - (need_a + need_b + need_c) * sc / 2
            spans = [(A, mid0, mid0 + need_a * sc), (B, mid0 + need_a * sc, mid0 + (need_a + need_b) * sc),
                     (C, mid0 + (need_a + need_b) * sc, mid0 + (need_a + need_b + need_c) * sc)]
        else:
            spans = [(A, t0, t0 + need_a), (B, t0 + need_a, t1 - need_c), (C, t1 - need_c, t1)]
        for grp, a, z in spans:
            if not grp:
                continue
            tot = float(sum(syl[k] for k in grp))
            acc = a
            for k in grp:
                d = (z - a) * syl[k] / tot
                st[k], en[k], src[k] = acc, acc + d, "interp"
                acc += d

    # ---- line times
    for line in lines:
        us = [u for w in line["words"] for u in w["units"]]
        heard = sum(1 for u in us if src[u] in ("heard", "weak"))
        line["heard"] = heard
        line["units"] = len(us)
        line["known"] = heard >= max(1, math.ceil(0.25 * len(us)))
        for w in line["words"]:
            w["start"] = round(st[w["units"][0]], 3)
            w["end"] = round(en[w["units"][-1]], 3)
            w["src"] = "heard" if any(src[u] == "heard" for u in w["units"]) else ("weak" if any(src[u] == "weak" for u in w["units"]) else "interp")
        line["start"], line["end"] = line["words"][0]["start"], line["words"][-1]["end"]
    # a line with too little heard: between its known neighbours, by word count
    k = 0
    while k < len(lines):
        if lines[k]["known"]:
            k += 1
            continue
        k1 = k
        while k1 < len(lines) and not lines[k1]["known"]:
            k1 += 1
        prev_end = lines[k - 1]["end"] if k > 0 else 0.0
        next_start = lines[k1]["start"] if k1 < len(lines) else duration
        wc = [len(lines[q]["words"]) for q in range(k, k1)]
        acc, tot = prev_end, float(sum(wc))
        for q, c in zip(range(k, k1), wc):
            d = (next_start - prev_end) * c / tot
            L = lines[q]
            # spread its words evenly inside its slot
            ws = L["words"]
            for wi, w in enumerate(ws):
                w["start"] = round(acc + d * wi / len(ws), 3)
                w["end"] = round(acc + d * (wi + 1) / len(ws), 3)
                w["src"] = "interp-line"
            L["start"], L["end"] = ws[0]["start"], ws[-1]["end"]
            acc += d
        say(f"lines {k}..{k1 - 1}: too little heard, interpolated between neighbours by word count")
        k = k1
    # ad-libs: kept only with a heard time
    adlibs = []
    for line in lines:
        for a in line["adlibs"]:
            us = a["units"]
            heard = all(src[u] == "heard" for u in us)
            item = {"line": line["i"], "w": a["w"], "start": round(st[us[0]], 3), "end": round(en[us[-1]], 3), "heard": heard}
            a.update(item)
            if heard:
                adlibs.append({"line": line["i"], "w": a["w"], "start": item["start"], "end": item["end"]})

    # ---- sections: start on the bar nearest the anchor
    out_secs = []
    for si, s in enumerate(secs):
        ls = [L for L in lines if L["section"] == s["id"]]
        first = ls[0]
        anchor, how = first["start"], "first word"
        pot = [w for w in first["words"][:3] if w["n"].startswith("potential")]
        if pot:
            anchor, how = pot[0]["start"] + 0.2, "TEN of potential"
        if si == 0:
            start, bar_i, how = 0.0, None, "film start"
        elif s["id"] in SECTION_OVERRIDES:
            bar_i, start = nearest_bar(SECTION_OVERRIDES[s["id"]])
            how = "override"
        else:
            bar_i, start = nearest_bar(anchor)
        out_secs.append({"id": s["id"], "kind": s["kind"], "n": s["n"], "start": round(start, 3), "bar": bar_i,
                         "anchor": round(anchor, 3), "how": how, "lines": [ls[0]["i"], ls[-1]["i"]], "head": s["head"]})
    for a, b2 in zip(out_secs, out_secs[1:]):
        a["end"] = b2["start"]
    out_secs[-1]["end"] = round(duration, 3)
    for s in out_secs:
        s["bars"] = round((s["end"] - s["start"]) / bar_period, 2)
    # clamp lines to their section (a pickup may lead the section by up to a bar)
    for line in lines:
        s = next(x for x in out_secs if x["id"] == line["section"])
        lo, hi = s["start"] - bar_period, s["end"]
        if line["start"] < lo or line["start"] > hi:
            say(f"WARNING: line {line['i']} starts at {line['start']:.2f}, outside its section {s['id']} "
                f"({s['start']:.2f}-{s['end']:.2f}); clamped")
            line["start"] = min(max(line["start"], lo), hi)

    # ---- energy: 0.5 s mix loudness in dB -> 0..1, attack fast, release slow
    rms = np.array(song_map["rms_half_s"]["mix"], dtype=float)
    db = 20 * np.log10(rms + 1e-5)
    lo_db, hi_db = np.percentile(db, 5), np.percentile(db, 99.5)
    x = np.clip((db - lo_db) / (hi_db - lo_db), 0, 1)
    en_s = np.empty_like(x)
    acc = x[0]
    for i, v in enumerate(x):
        acc += (v - acc) * (0.8 if v > acc else 0.35)
        en_s[i] = acc
    energy = [round(float(v), 3) for v in en_s]

    # ---- hits: the light pulse. Grid beats from the drop, the second section's start (strength = heard drum onset);
    # before it, the heard low thumps (the intro's heartbeat)
    drop = out_secs[1]["start"] if len(out_secs) > 1 else 0.0
    drum = perc["kick"] / np.percentile(perc["kick"], 90) + perc["snare"] / np.percentile(perc["snare"], 90)
    on_grid = [(i, float(bt), env_at(t_on, drum, bt, 0.03)) for i, bt in enumerate(beats) if bt >= drop - 0.01]
    ref = float(np.percentile([v for _, _, v in on_grid], 85))
    hits = []
    for i, bt, v in on_grid:
        s = min(1.0, v / ref) ** 0.8
        if s >= 0.2:
            hits.append([round(bt, 3), round(s, 2), int(i % 4 == phase)])
    # the intro: the heartbeat and the other heard thumps (percussive 35-130 Hz onsets), off the grid
    kick = perc["kick"]
    m = (t_on < drop - 0.15)
    e_in = np.convolve(kick[m], np.ones(3) / 3, mode="same")
    tt_in = t_on[m]
    top = float(e_in.max()) if len(e_in) else 0.0
    thumps = []
    for k2 in range(1, len(e_in) - 1):
        if e_in[k2] > 0.55 * top and e_in[k2] >= e_in[k2 - 1] and e_in[k2] > e_in[k2 + 1]:
            item = [round(float(tt_in[k2]), 3), round(float(e_in[k2]) / top, 2), 0]
            if thumps and item[0] - thumps[-1][0] < 0.12:
                if item[1] > thumps[-1][1]:
                    thumps[-1] = item
                continue
            thumps.append(item)
    hits = thumps + hits

    # ---- checks: section table, line table, the TEN anchors, 6 spot checks
    say("\nSECTIONS (start on a bar line; anchor = what it was snapped from)")
    say(f"  {'id':10s} {'kind':9s} {'start':>8s} {'end':>8s} {'bars':>6s}  {'anchor':>8s}  how                 lines")
    for s in out_secs:
        say(f"  {s['id']:10s} {s['kind']:9s} {s['start']:8.2f} {s['end']:8.2f} {s['bars']:6.2f}  {s['anchor']:8.2f}  "
            f"{s['how']:18s}  {s['lines'][0]}-{s['lines'][1]}")
    say("\nLINES (start/end = first/last sung word; 'first' = the first-lines file; heard = units heard / units)")
    for L in lines:
        f0 = first_lines[L["i"]]["start_s"] if L["i"] < len(first_lines) else None
        diff = "" if f0 is None else f"{L['start'] - f0:+6.2f}"
        say(f"  {L['i']:2d} {L['section']:9s} {L['start']:7.2f} {L['end']:7.2f}  first {f0 if f0 is not None else '-':>7}{diff:>7}  "
            f"{L['heard']:2d}/{L['units']:<2d} {L['text'][:58]}")
    say("\nADLIBS heard:", ", ".join(f"{a['w']}@{a['start']:.2f}" for a in adlibs))
    say("\nCHECK the bar phase against the song")
    for s in out_secs:
        if s["how"] == "TEN of potential":
            k_b, tb = nearest_bar(s["anchor"])
            say(f"  {s['id']:10s} 'po-TEN-tial' at {s['anchor']:.2f}: nearest bar {tb:.2f} ({(s['anchor'] - tb) * 1000:+.0f} ms)")
    for sw in [s for s in out_secs if s["head"].lower().startswith("beat switch")]:
        # a beat switch: the strongest kick onset within a bar of the section's first word
        kk = perc["kick"]
        w0, w1 = np.searchsorted(t_on, sw["anchor"] - 1.0), np.searchsorted(t_on, sw["anchor"] + 0.3)
        if w1 > w0:
            t_switch = float(t_on[w0 + int(np.argmax(kk[w0:w1]))])
            k_b, tb = nearest_bar(t_switch)
            say(f"  {sw['id']} beat switch (strongest kick onset near its first word): {t_switch:.2f}; nearest bar {tb:.2f} "
                f"({(t_switch - tb) * 1000:+.0f} ms)")
    hook = next((s for s in out_secs if s["kind"] == "hook"), None)
    if hook is not None:
        # the first hook's drop: the largest jump of the low (35-130 Hz) energy within 1.5 s of its start
        lin = np.expm1(perc["low_energy"]) / 100
        a_, z_ = hook["start"] - 1.5, hook["start"] + 1.5
        w0, w1 = np.searchsorted(t_on, a_), np.searchsorted(t_on, z_)
        if w1 - w0 > 3:
            rise = lin[w0 + 3:w1] - lin[w0:w1 - 3]
            t_drop = float(t_on[w0 + 3 + int(np.argmax(rise))])
            k_b, tb = nearest_bar(t_drop)
            say(f"  {hook['id']} beat drop (largest jump of the 35-130 Hz energy, {a_:.2f}-{z_:.2f} s): {t_drop:.2f}; "
                f"nearest bar {tb:.2f} ({(t_drop - tb) * 1000:+.0f} ms)")
    if repeats:
        say("  chanted first words moved a line's start back: " + "; ".join(f"line {li} {a:.2f} -> {b:.2f} ('{w}')" for li, a, b, w in repeats))

    say("\nSPOT CHECK: the heard word sounding at each line's start, against the line's first word")
    heard_words = song_map["whisper"]["words"]

    def sim_word(lw, hw):
        a = norm(lw)
        best = 0.0
        for u in units_of_heard_word(hw):
            r = difflib.SequenceMatcher(None, a, u).ratio()
            if len(u) >= 3 and (a.startswith(u) or u.startswith(a)):
                r = max(r, 0.9)
            best = max(best, r)
        return best

    for li in settings.get("spot_check_lines", [s["lines"][0] for s in out_secs]):
        if not 0 <= li < len(lines):
            continue
        L = lines[li]
        at = min(heard_words, key=lambda w: abs(w["start"] - L["start"]))
        s0 = max(sim_word(lw["w"], at["w"]) for lw in L["words"][:2])
        ok = s0 >= 0.7 and abs(at["start"] - L["start"]) <= 0.25
        note = "OK" if ok else ("LOOK: heard as '" + at["w"] + "'" if abs(at["start"] - L["start"]) <= 0.25 else "LOOK: no word there")
        say(f"  line {li:2d} {L['section']:9s} '{' '.join(w['w'] for w in L['words'][:3])}' at {L['start']:.2f}: "
            f"heard '{at['w']}' at {at['start']:.2f} (similarity {s0:.2f}) -> {note}")

    # ---- sung-alike lines whose heard words are garbled: copy the word rhythm of the same line sung earlier
    # (settings "mirror_lines": {"destination line": source line})
    MIRROR_LINES = {int(k): int(v) for k, v in settings.get("mirror_lines", {}).items()}
    for dst_i, src_i in MIRROR_LINES.items():
        D, S = lines[dst_i], lines[src_i]
        if D["text"] != S["text"] or len(D["words"]) != len(S["words"]):
            say(f"  mirror {dst_i}<-{src_i} skipped: the lines differ")
            continue
        t0, s0 = D["start"], S["start"]
        for dw, sw in zip(D["words"], S["words"]):
            dw["start"] = round(t0 + (sw["start"] - s0), 3)
            dw["end"] = round(t0 + (sw["end"] - s0), 3)
            dw["src"] = "mirror:" + str(src_i)
        D["end"] = round(t0 + (S["end"] - s0), 3)
        say(f"  mirror {dst_i}<-{src_i}: words now " + ", ".join(f"{w['w']} {w['start']:.2f}" for w in D["words"]))

    # ---- write
    T = {
        "song": song.name, "duration": round(duration, 3), "fps": FPS, "frames": int(math.ceil(duration * FPS - 1e-9)),
        "tempo": round(binfo["bpm"], 2), "beat_period": round(float(np.median(np.diff(beats))), 5),
        "bar_period": round(bar_period, 5), "downbeat_phase": phase,
        "beats": [round(float(v), 3) for v in beats],
        "bars": [round(v, 3) for v in bars],
        "sections": [{k: s[k] for k in ("id", "kind", "n", "start", "end", "bars", "anchor", "how", "lines")} for s in out_secs],
        "lines": [{"i": L["i"], "text": L["text"], "full": L["full"], "section": L["section"],
                   "start": L["start"], "end": L["end"], "heard": L["heard"], "units": L["units"],
                   "words": [{"w": w["w"], "n": w["n"], "start": w["start"], "end": w["end"], "src": w["src"]} for w in L["words"]]}
                  for L in lines],
        "adlibs": adlibs,
        "energy_t0": 0.25, "energy_dt": 0.5, "energy": energy,
        "hits": hits,
        "made": {"by": "scripts/musicvideo/make_timeline.py", "at": time.strftime("%Y-%m-%d %H:%M"),
                 "beat_lag_ms": round(binfo["lag_s"] * 1000, 1), "hop_jitter_ms": binfo["jitter_ms"],
                 "snare_by_phase": [round(v, 3) for v in pscores["snare"]], "kick_by_phase": [round(v, 3) for v in pscores["kick"]],
                 "librosa_tempo": song_map["tempo_bpm"], "whisper_model": song_map["whisper"]["model"]},
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    js = ("/* generated by scripts/musicvideo/make_timeline.py from song_map.json, the lyrics and the song: do not edit by\n"
          "   hand; re-run the tool. Times in seconds of the song. */\n"
          "window.AP_TIMELINE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
    (out_dir / "timeline.js").write_text(js, encoding="utf-8", newline="\n")
    (out_dir / "timeline.json").write_text(json.dumps(T, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
    print(f"\nwrote {out_dir / 'timeline.js'} and timeline.json: {len(T['beats'])} beats, {len(bars)} bars, "
          f"{len(out_secs)} sections, {len(lines)} lines, {len(adlibs)} heard ad-libs, {len(hits)} hits "
          f"({len(thumps)} intro thumps); {time.time() - t_start:.1f} s")


if __name__ == "__main__":
    main()
