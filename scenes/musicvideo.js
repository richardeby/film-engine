/* scenes/musicvideo.js: the music-video skeleton (MUSIC-VIDEO.md). It plays a music video kept in a video folder, timed
   to its song. examples/action-potential/ is a complete one: "Action Potential", 4:16.

   A video folder holds timeline.js (window.AP_TIMELINE, written by scripts/musicvideo/make_timeline.py), plan.js (the
   shots, the section palettes and the scene files) and scenes/<id>.js, one file per scene id, each registering
   AP.scenes[id] = {draw(ctx, b)}. The skeleton's namespace is window.AP; its drawing kit is scenes/musicvideo/kit.js.

   Every frame:  shot at t -> context b -> camera (drift, hook punch, shake) around the scene's draw -> light pulse on
   the heard hits -> 2-frame flash or zap on marked cuts -> the lyric layer (the song's own words, timed to the vocal).

   Render:  index.html?scene=musicvideo&video=examples/action-potential    the whole film (the example: 6154 frames)
            index.html?scene=musicvideo-test&video=examples/action-potential&id=axon&from=49&to=57
                                                                           one scene over a time range
   &video is the folder, relative to index.html (default examples/action-potential). &lyrics=0 hides the lyric layer,
   &debug=1 adds a small timing readout. Every frame is a pure function of t. */
(function () {
  'use strict';
  const W = 1280, H = 720, FPS = 24, TAU = Math.PI * 2;
  const AP = window.AP = window.AP || {};
  AP.scenes = AP.scenes || {};
  AP.W = W; AP.H = H; AP.FPS = FPS;
  const Q = new URLSearchParams(location.search);
  const VIDEO = AP.VIDEO = (Q.get('video') || 'examples/action-potential').replace(/\\/g, '/').replace(/\/+$/, '');
  const CORE = [VIDEO + '/timeline.js', 'scenes/musicvideo/kit.js', VIDEO + '/plan.js'];
  const snap = (t) => Math.round(t * FPS) / FPS;          // a time on the nearest frame
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (p) => 1 - Math.pow(1 - clamp(p), 3);
  const hash = (i, salt = 0) => {
    let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((salt | 0) + 0x632be5ab, 0xc2b2ae35);
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296;
  };
  const rgba = (hex, a) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return 'rgba(' + c.join(',') + ',' + clamp(a) + ')'; };
  /* last index i with arr[i] <= x (arr sorted), -1 if none; key(a) reads the time */
  const lastLE = (arr, x, key = (a) => a) => {
    let lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (key(arr[m]) <= x + 1e-9) { ans = m; lo = m + 1; } else hi = m - 1; }
    return ans;
  };
  const normWord = (w) => w.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9'-]/g, '').replace(/'/g, '');

  /* ==================================================================== loading */
  const loadScript = (src, tolerant) => new Promise((ok, no) => {
    if (document.querySelector('script[src="' + src + '"]')) return ok(true);
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => ok(true);
    s.onerror = () => (tolerant ? ok(false) : no(new Error('AP: could not load ' + src)));
    document.body.appendChild(s);
  });
  AP.missing = [];
  AP.load = async function () {
    if (AP.loaded) return;
    for (const src of CORE) await loadScript(src, false);
    // scene files: a file that isn't there yet leaves its shots on the placeholder (listed in AP.missing)
    for (const src of AP.SCENE_FILES || []) {
      const ok = await loadScript(src, true);
      if (!ok) AP.missing.push(src);
    }
    if (AP.missing.length) console.warn('AP: scene files not there yet (placeholders): ' + AP.missing.join(', '));
    await window.BLUEPRINT.ready();
    AP.init();
    AP.loaded = true;
  };

  /* ==================================================================== the timeline */
  AP.init = function () {
    const T = AP.T = window.AP_TIMELINE;
    if (!T) throw new Error('AP: no ' + VIDEO + '/timeline.js; run python -I scripts/musicvideo/make_timeline.py');
    AP.duration = T.duration;
    // words: a normalised form for cue lookup
    for (const L of T.lines) for (const w of L.words) w.k = normWord(w.w);
    // the display window of every line (lyric layer): lead 1 frame, hold after the last word, >= MIN frames
    const MIN = 20 / FPS;
    T.lines.forEach((L, i) => {
      const next = T.lines[i + 1];
      const sec = T.sections.find((s) => s.id === L.section);
      const hold = sec && (sec.kind === 'intro' || sec.kind === 'breakdown' || sec.kind === 'outro') ? 1.6 : 0.9;
      L.ds = snap(L.start) - 1 / FPS;
      let de = L.end + hold;
      if (next) de = Math.min(de, snap(next.start) - 1 / FPS);
      else if (AP.END_SILENCE) de = Math.min(de, AP.END_SILENCE);   // the last line leaves with the sound (plan.js)
      L.de = Math.max(de, L.ds + MIN);           // a line shorter than MIN stays on as the line above the next one
      L.deNat = Math.max(L.ds + 1 / FPS, Math.min(L.end + hold, next ? snap(next.start) - 1 / FPS : Infinity));
    });
    // hits: [t, strength, downbeat]
    AP.hits = T.hits.map((h) => ({ t: snap(h[0]), s: h[1], down: !!h[2] }));
    // the big moments for shake and flash: the first downbeat of every hook and of every beat switch the plan names
    // (AP.SWITCH_SECTIONS, section ids), and every heard "Fire!"
    AP.bigs = [];
    const switches = AP.SWITCH_SECTIONS || [];
    for (const s of T.sections) if (s.kind === 'hook' || switches.indexOf(s.id) >= 0) AP.bigs.push({ t: snap(s.start), amp: s.id === 'finalhook' ? 9 : 7 });
    for (const a of T.adlibs) if (/^fire/i.test(a.w)) AP.bigs.push({ t: snap(a.start), amp: 5 });
    AP.bigs.sort((a, b) => a.t - b.t);
    // the plan
    if (!Array.isArray(AP.SHOTS) || !AP.SHOTS.length) throw new Error('AP: ' + VIDEO + '/plan.js set no AP.SHOTS');
    AP.SHOTS.forEach((s, i) => {
      s.index = i; s.opts = s.opts || {};
      s.f0 = Math.round(s.start * FPS); s.f1 = Math.round(s.end * FPS);
      s.section = AP.sectionAt((s.start + Math.min(s.end, s.start + 0.5)) / 2).id;
    });
    const bad = [];
    if (AP.SHOTS[0].f0 !== 0) bad.push('the first shot starts at ' + AP.SHOTS[0].start);
    for (let i = 1; i < AP.SHOTS.length; i++) if (AP.SHOTS[i].f0 !== AP.SHOTS[i - 1].f1) bad.push('gap/overlap before shot ' + i + ' (' + AP.SHOTS[i].scene + ')');
    const last = AP.SHOTS[AP.SHOTS.length - 1];
    if (last.f1 < Math.ceil(T.duration * FPS - 1e-6)) bad.push('the last shot ends at ' + last.end + ', before ' + T.duration);
    if (bad.length) throw new Error('AP: plan.js shots: ' + bad.join('; '));
    // runs of the same scene: k = the shot's place in its run (variants can alternate)
    AP.SHOTS.forEach((s, i) => { s.k = i > 0 && AP.SHOTS[i - 1].scene === s.scene ? AP.SHOTS[i - 1].k + 1 : 0; });
    AP.lineLayouts();
  };

  /* ---------- lookups (t in film seconds) ---------- */
  AP.sectionAt = (t) => { const S = AP.T.sections; return S[Math.max(0, lastLE(S, t, (s) => s.start))]; };
  AP.shotAt = (t) => { const f = Math.round(t * FPS); return AP.SHOTS[Math.max(0, lastLE(AP.SHOTS, f, (s) => s.f0))]; };
  AP.beatAt = (t) => {
    const B = AP.T.beats, i = lastLE(B, t);
    const p = AP.T.beat_period;
    const t0 = i >= 0 ? B[i] : B[0] - p * Math.ceil((B[0] - t) / p);
    const t1 = i >= 0 && i + 1 < B.length ? B[i + 1] : t0 + p;
    return { i, t0, t1, phase: clamp((t - t0) / (t1 - t0)), down: i >= 0 && ((i - AP.T.downbeat_phase) % 4 + 4) % 4 === 0, n: i >= 0 ? (((i - AP.T.downbeat_phase) % 4) + 4) % 4 : 0 };
  };
  AP.barAt = (t) => {
    const B = AP.T.bars, i = lastLE(B, t), p = AP.T.bar_period;
    const t0 = i >= 0 ? B[i] : B[0] - p, t1 = i >= 0 && i + 1 < B.length ? B[i + 1] : t0 + p;
    return { i, t0, t1, phase: clamp((t - t0) / (t1 - t0)) };
  };
  AP.energyAt = (t) => {
    const E = AP.T.energy, x = (t - AP.T.energy_t0) / AP.T.energy_dt;
    const i = Math.floor(x), f = x - i;
    if (i < 0) return E[0];
    if (i >= E.length - 1) return E[E.length - 1];
    return E[i] + (E[i + 1] - E[i]) * f;
  };
  /* a 1 -> 0 pulse ~200 ms after time t0 (snapped, so the full value lands on the frame nearest the hit) */
  const pulse = (dt) => (dt < -1e-6 ? 0 : Math.exp(-dt / 0.075));
  /* the latest event of a sorted time list whose frame-snapped time is <= t (so a beat at 83.35 s fires on frame
     2000 = 83.333 s, the frame nearest it): returns its snapped time, or -Infinity */
  const lastSnapped = (arr, t) => {
    let i = lastLE(arr, t + 0.5 / FPS);
    while (i >= 0 && snap(arr[i]) > t + 1e-6) i--;
    return i >= 0 ? snap(arr[i]) : -Infinity;
  };
  AP.kickAt = (t) => pulse(t - lastSnapped(AP.T.beats, t));
  AP.barPunchAt = (t) => pulse(t - lastSnapped(AP.T.bars, t));
  AP.hitAt = (t) => {
    const i = lastLE(AP.hits, t + 1e-6, (h) => h.t);
    let v = 0;
    for (let k = i; k >= 0 && k > i - 3; k--) v = Math.max(v, AP.hits[k].s * pulse(t - AP.hits[k].t));
    return v;
  };
  AP.lineAt = (t) => { const L = AP.T.lines, i = lastLE(L, t, (l) => l.start); return i >= 0 && t <= L[i].end + 0.05 ? L[i] : null; };
  /* the time a word of line li is sung: word = 'threshold' | 'name#2' (2nd 'name') | a word index; which = 'start'|'end' */
  AP.cue = (li, word, which = 'start') => {
    const L = AP.T.lines[li];
    if (!L) throw new Error('AP.cue: no line ' + li);
    let w;
    if (typeof word === 'number') w = L.words[Math.max(0, Math.min(L.words.length - 1, word))];
    else if (word === null || word === undefined) w = L.words[0];
    else {
      const [stem, nth] = String(word).split('#');
      const parts = stem.split(/\s+/).map(normWord).filter(Boolean);
      let k = +(nth || 1);
      for (let i = 0; i < L.words.length; i++) {
        if (parts.every((p, j) => L.words[i + j] && L.words[i + j].k === p) && --k === 0) {
          w = which === 'end' ? L.words[i + parts.length - 1] : L.words[i];
          break;
        }
      }
      if (!w) throw new Error('AP.cue: no "' + word + '" in line ' + li + ' (' + L.text + ')');
    }
    return which === 'end' ? w.end : w.start;
  };

  /* ==================================================================== the context b */
  AP.context = function (t, shot, frame) {
    const sec = AP.sectionAt(t), bar = AP.barAt(t), beat = AP.beatAt(t);
    const dur = shot.end - shot.start, lt = t - shot.start;
    const pal = (shot.opts.pal && AP.PAL[shot.opts.pal]) || AP.PAL[sec.id] || AP.PAL.verse1 || Object.values(AP.PAL)[0];
    const line = AP.lineAt(t);
    const ad = AP.adlibAt(t);
    const b = {
      t, lt, p: clamp(lt / dur), dur, frame, W, H,
      shot: { scene: shot.scene, index: shot.index, k: shot.k, start: shot.start, end: shot.end },
      opts: shot.opts,
      section: { id: sec.id, kind: sec.kind, n: sec.n, start: sec.start, end: sec.end, lt: t - sec.start, p: clamp((t - sec.start) / (sec.end - sec.start)) },
      pal,
      beat: { i: beat.i, phase: beat.phase, kick: AP.kickAt(t), down: beat.down, n: beat.n, t0: beat.t0, t1: beat.t1 },
      bar: { i: bar.i, phase: bar.phase, t0: bar.t0, t1: bar.t1, n: Math.round((bar.t0 - sec.start) / AP.T.bar_period) },
      energy: AP.energyAt(t),
      hit: AP.hitAt(t),
      line: line ? { i: line.i, text: line.text, start: line.start, end: line.end, words: line.words, p: clamp((t - line.start) / Math.max(0.01, line.end - line.start)), section: line.section } : null,
      adlib: ad,
      T: AP.T,
      cue: AP.cue,
      since: (li, word) => t - AP.cue(li, word),
      after: (time, d = 0.6, ease) => { const p = clamp((t - time) / d); return ease ? ease(p) : p; },
      seg: (a, z) => clamp((t - a) / (z - a)),
      beatsIn: (a, z) => AP.T.beats.filter((x) => x >= a && x < z),
      rng: (seed) => AP.kit.rng(seed),
      lyricZone: AP.lyricZone(shot, sec),
    };
    return b;
  };
  AP.adlibAt = (t) => {
    const A = AP.T.adlibs, i = lastLE(A, t + 1 / FPS, (a) => a.start);
    if (i < 0) return null;
    const a = A[i], s = snap(a.start) - 1 / FPS, e = Math.max(a.end + 0.25, s + 22 / FPS);
    return t <= e ? { w: a.w, line: a.line, start: a.start, end: a.end, p: clamp((t - s) / (e - s)), lt: t - s, until: e } : null;
  };

  /* ==================================================================== camera */
  const RATE = { intro: 0.006, hook: 0.012, verse: 0.01, prehook: 0.014, breakdown: 0.006, outro: 0.005 };
  AP.camera = function (b) {
    const o = b.opts.cam || {}, kind = b.section.kind, P = AP.T.bar_period;
    const k = b.shot.index, h1 = hash(k, 11), h2 = hash(k, 23);
    // 1. drift for the shot: mostly push in, every third shot pulls out; a slow pan in a per-shot direction
    const dir = o.zoom !== undefined ? o.zoom : (k % 3 === 2 ? -1 : 1);
    const rate = o.rate !== undefined ? o.rate : RATE[kind] || 0.01;
    const barsIn = b.lt / P, barsAll = Math.max(0.5, b.dur / P);
    let s = 1.045 + (dir >= 0 ? rate * barsIn : rate * (barsAll - barsIn));
    const ang = o.pan !== undefined ? o.pan : h1 * TAU, panPx = o.panPx !== undefined ? o.panPx : 7;
    let x = Math.cos(ang) * panPx * (barsIn - barsAll / 2), y = Math.sin(ang) * panPx * 0.6 * (barsIn - barsAll / 2);
    // 2. a slow sway that never stops, continuous across cuts
    s += 0.004 * Math.sin(TAU * b.t / 7.3 + 1.1);
    x += 3.2 * Math.sin(TAU * b.t / 8.1) + 1.6 * Math.sin(TAU * b.t / 3.7 + h2);
    y += 2.4 * Math.cos(TAU * b.t / 9.7 + 0.4);
    let rot = (o.roll !== undefined ? o.roll : 0.0035) * Math.sin(TAU * b.t / 11.3 + 0.7);
    // 3. hook punch: every downbeat in a hook, +3% (final hook +4.5%), 1-frame attack, back in ~7 frames
    let punch = 0;
    if (kind === 'hook' || o.punch) {
      const amp = o.punch !== undefined ? o.punch : (b.section.id === 'finalhook' ? 0.045 : 0.03);
      punch = amp * AP.barPunchAt(b.t);
    }
    if (b.adlib && /^fire/i.test(b.adlib.w)) punch = Math.max(punch, 0.035 * pulse(b.t - snap(b.adlib.start)));
    s += punch;
    // 4. shake: only on the biggest hits (hook drops, the beat switch, "Fire!"): ~4 frames, 4-9 px
    let sx = 0, sy = 0;
    const bi = lastLE(AP.bigs, b.t + 1e-6, (e) => e.t);
    if (bi >= 0 && o.shake !== false) {
      const e = AP.bigs[bi], dt = b.t - e.t;
      if (dt >= 0 && dt < 0.17) {
        const fall = 1 - dt / 0.17, ph = hash(bi, 5) * TAU;
        sx = e.amp * fall * Math.sin(ph + dt * 95);
        sy = e.amp * fall * 0.7 * Math.cos(ph * 1.3 + dt * 80);
        rot += 0.004 * fall * Math.sin(ph + dt * 60);
      }
    }
    // keep inside the overscan so no edge shows
    const mx = (s - 1) * W / 2 - 2, my = (s - 1) * H / 2 - 2;
    x = clamp(x + sx, -mx, mx); y = clamp(y + sy, -my, my);
    return { s, x, y, rot, punch };
  };

  /* ==================================================================== light, cuts */
  AP.lightPulse = function (ctx, b) {
    const a = b.hit * (0.06 + 0.12 * b.energy) * (b.opts.pulse === undefined ? 1 : b.opts.pulse);
    if (a < 0.004) return;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, W * 0.75);
    g.addColorStop(0, rgba(b.pal.glow, a)); g.addColorStop(0.55, rgba(b.pal.glow, a * 0.45)); g.addColorStop(1, rgba(b.pal.glow, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  };
  AP.cutFx = function (ctx, b, shot) {
    const kind = shot.cut;
    if (!kind || kind === 'cut') return;
    const fi = Math.round(b.lt * FPS);
    if (fi > 1 || fi < 0) return;
    const flash = b.pal.flash || '#ffffff';
    ctx.save();
    if (kind === 'zap') {
      const r = AP.kit.rng(1000 + shot.index);
      const y0 = H * (0.2 + 0.25 * r()), y1 = H * (0.55 + 0.3 * r());
      const pts = AP.kit.boltPts([-20, y0], [W + 20, y1], 77 + shot.index, 0.09, 18);
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = rgba(flash, fi === 0 ? 0.5 : 0.16); ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      AP.kit.trace(ctx, pts, { col: '#ffffff', glow: AP.SIGNAL, blur: 30, width: fi === 0 ? 9 : 5, alpha: fi === 0 ? 1 : 0.55, core: '#ffffff' });
      const pts2 = AP.kit.boltPts([W * (0.3 + 0.4 * r()), -20], [W * (0.2 + 0.6 * r()), H + 20], 91 + shot.index, 0.12, 12);
      AP.kit.trace(ctx, pts2, { col: AP.SIGNAL, glow: AP.SIGNAL, blur: 24, width: fi === 0 ? 5 : 3, alpha: fi === 0 ? 0.8 : 0.35 });
    } else {  // 'flash'
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = rgba(flash, fi === 0 ? 0.82 : 0.32); ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  };

  /* ==================================================================== the lyric layer */
  /* where the words sit, by section kind; the plan can change it for one section (AP.LAYOUT_BY_SECTION = {verse2:
     {pos: 'br'}}) and a shot with opts.lyric = {pos, size, emphColor, band} */
  const LAYOUT = {
    intro: { pos: 'center', size: 60, weight: 700 },
    hook: { pos: 'bc', size: 56, weight: 900 },
    verse: { pos: 'bl', size: 54, weight: 700 },
    prehook: { pos: 'center', size: 60, weight: 900 },
    breakdown: { pos: 'right', size: 54, weight: 700 },
    outro: { pos: 'center', size: 58, weight: 700 },
  };
  AP.layoutFor = (shot, sec) => Object.assign({}, LAYOUT[sec.kind] || LAYOUT.verse, (AP.LAYOUT_BY_SECTION || {})[sec.id] || {}, (shot.opts && shot.opts.lyric) || {});
  /* the screen area the lyric layer may cover in this shot: scenes keep it calmer (no small detail, no bright flare) */
  AP.lyricZone = (shot, sec) => {
    const L = AP.layoutFor(shot, sec);
    switch (L.pos) {
      case 'bl': return { x: 0, y: H - 250, w: W * 0.82, h: 250 };
      case 'br': return { x: W * 0.18, y: H - 250, w: W * 0.82, h: 250 };
      case 'bc': return { x: W * 0.06, y: H - 250, w: W * 0.88, h: 250 };
      case 'tl': return { x: 0, y: 0, w: W * 0.82, h: 250 };
      case 'right': return { x: W * 0.44, y: H * 0.22, w: W * 0.56, h: H * 0.56 };
      default: return { x: W * 0.1, y: H * 0.3, w: W * 0.8, h: H * 0.4 };
    }
  };
  /* opts.emph: ['threshold', 'same size', {w: 'sodium', col: '#ff8a3d'}] -> [{words, col}] */
  const emphSet = (opts) => {
    const list = (opts && opts.emph) || [];
    return list.map((e) => {
      const w = typeof e === 'string' ? e : e.w, col = typeof e === 'string' ? null : e.col || null;
      return { words: String(w).split(/\s+/).map(normWord).filter(Boolean), col };
    });
  };
  /* lay out one line: tokens with sizes, wrapped to <= 2 rows (3 if it must), shrinking to >= 48 px */
  function layoutLine(ctx, L, lay, emph) {
    const BP = window.BLUEPRINT;
    const toks = L.words.map((w, i) => ({ w, i, emph: false }));
    for (const ph of emph) {
      const P = ph.words;
      for (let i = 0; i + P.length <= toks.length; i++) if (P.length && P.every((p, j) => toks[i + j].w.k === p)) for (let j = 0; j < P.length; j++) { toks[i + j].emph = true; toks[i + j].col = ph.col; }
    }
    const maxW = lay.maxW || (lay.pos === 'right' ? 640 : lay.pos === 'center' || lay.pos === 'bc' ? 1140 : 1100);
    for (let base = lay.size || 54; base >= 40; base -= 4) {
      const B = Math.max(48, base), E = Math.max(80, Math.round(B * 1.5));
      const items = toks.map((tk) => {
        const px = tk.emph ? E : B, wt = tk.emph ? 900 : (lay.weight || 700);
        const text = tk.emph && lay.emphCase !== 'asis' ? tk.w.w.toUpperCase() : tk.w.w;
        ctx.font = BP.font(px, wt);
        const wd = ctx.measureText(text).width;
        return { tk, px, wt, text, wd, width: wd, pad: 0, space: ctx.measureText(' ').width };
      });
      // room for the pop at the outer edges of each run of key words (a phrase stays tight inside)
      items.forEach((it, i) => {
        if (!it.tk.emph) return;
        const run = []; let a = i; while (a > 0 && items[a - 1].tk.emph) a--;
        let z = i; while (z + 1 < items.length && items[z + 1].tk.emph) z++;
        for (let q = a; q <= z; q++) run.push(items[q].wd);
        const p = Math.round(run.reduce((u, v) => u + v, 0) * 0.035);
        if (i === a) { it.pad = p; it.width += p; }
        if (i === z) it.width += p;
      });
      const rowW = (a, z) => { let s = 0; for (let i = a; i < z; i++) s += items[i].width + (i > a ? items[i].space : 0); return s; };
      const total = rowW(0, items.length);
      let rows = null;
      if (total <= maxW && (total <= maxW * 0.62 || items.length <= 4)) rows = [[0, items.length]];
      else {
        let best = null;
        for (let k = 1; k < items.length; k++) {
          const a = rowW(0, k), z = rowW(k, items.length);
          // balanced rows, and a break after a comma or a full stop reads best (worth 14% of the width)
          const punct = /[,.;:!?]$/.test(items[k - 1].text) ? 0.14 * maxW : 0;
          if (a <= maxW && z <= maxW) { const sc = Math.max(a, z) - punct + (z > a ? 0 : 0.5); if (!best || sc < best.sc) best = { k, sc }; }
        }
        if (best) rows = [[0, best.k], [best.k, items.length]];
        else if (B === 48) {
          let best3 = null;
          for (let k1 = 1; k1 < items.length - 1; k1++) for (let k2 = k1 + 1; k2 < items.length; k2++) {
            const r1 = rowW(0, k1), r2 = rowW(k1, k2), r3 = rowW(k2, items.length);
            if (r1 > maxW || r2 > maxW || r3 > maxW) continue;
            const punct = (/[,.;:!?]$/.test(items[k1 - 1].text) ? 0.1 * maxW : 0) + (/[,.;:!?]$/.test(items[k2 - 1].text) ? 0.1 * maxW : 0);
            const sc = Math.max(r1, r2, r3) - 0.5 * Math.min(r1, r2, r3) - punct;
            if (!best3 || sc < best3.sc) best3 = { k1, k2, sc };
          }
          if (best3) rows = [[0, best3.k1], [best3.k1, best3.k2], [best3.k2, items.length]];
        }
      }
      if (rows) return { items, rows, B, E, rowW, maxW };
      if (B === 48 && base < 48) break;
    }
    // last resort: one row per ~6 words at 48 px
    const B = 48, E = 80;
    const items = toks.map((tk) => { ctx.font = BP.font(tk.emph ? E : B, 700); const text = tk.w.w; return { tk, px: tk.emph ? E : B, wt: 700, text, width: ctx.measureText(text).width, space: ctx.measureText(' ').width }; });
    const rows = [];
    for (let i = 0; i < items.length; i += 6) rows.push([i, Math.min(items.length, i + 6)]);
    const rowW = (a, z) => { let s = 0; for (let i = a; i < z; i++) s += items[i].width + (i > a ? items[i].space : 0); return s; };
    return { items, rows, B, E, rowW, maxW: 1100 };
  }
  /* the geometry of a line block (cached per line: it depends only on the line, its layout and its emphasis) */
  function blockGeom(ctx, L, lay, emph, key) {
    L._geom = L._geom || {};
    if (L._geom[key]) return L._geom[key];
    const Lo = layoutLine(ctx, L, lay, emph);
    const rowH = Lo.rows.map(([a, z]) => { let m = 0; for (let i = a; i < z; i++) m = Math.max(m, Lo.items[i].px); return m; });
    const gaps = rowH.map((h) => h * 0.16 + 10);
    const blockH = rowH.reduce((s, h, i) => s + h + (i ? gaps[i] : 0), 0);
    const rowWs = Lo.rows.map(([a, z]) => Lo.rowW(a, z));
    const blockW = Math.max(...rowWs);
    const M = 64;
    let x0, y0, align;
    switch (lay.pos) {
      case 'bl': x0 = M; y0 = H - 54 - blockH; align = 'left'; break;
      case 'br': x0 = W - M; y0 = H - 54 - blockH; align = 'right'; break;
      case 'bc': x0 = W / 2; y0 = H - 50 - blockH; align = 'center'; break;
      case 'tl': x0 = M; y0 = 60; align = 'left'; break;
      case 'tr': x0 = W - M; y0 = 60; align = 'right'; break;
      case 'right': x0 = W - M - 640; y0 = H * 0.46 - blockH / 2; align = 'left'; break;
      default: x0 = W / 2; y0 = H * 0.5 - blockH / 2; align = 'center';
    }
    const bx = align === 'left' ? x0 : align === 'right' ? x0 - blockW : x0 - blockW / 2;
    const g = { Lo, rowH, gaps, blockH, blockW, rowWs, x0, y0, align, box: { x: bx, y: y0, w: blockW, h: blockH, align } };
    L._geom[key] = g;
    return g;
  }
  /* paint a line block: o = {scale, alpha, first, lift} */
  function paintBlock(ctx, b, L, g, lay, o) {
    const BP = window.BLUEPRINT, t = b.t, Lo = g.Lo;
    const accent = lay.emphColor || b.pal.accent;
    const y0 = g.y0 - (o.lift || 0);
    ctx.save();
    const ax = g.x0, ay = y0 + g.blockH / 2;
    ctx.translate(ax, ay); ctx.scale(o.scale, o.scale); ctx.translate(-ax, -ay);
    ctx.globalAlpha = clamp(o.alpha);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    let y = y0;
    Lo.rows.forEach(([a, z], ri) => {
      y += g.rowH[ri] + (ri ? g.gaps[ri] : 0);
      const rw = g.rowWs[ri];
      let x = g.align === 'left' ? g.x0 : g.align === 'right' ? g.x0 - rw : g.x0 - rw / 2;
      let runEnd = -1, pop = 1, pcx = 0;
      for (let i = a; i < z; i++) {
        const it = Lo.items[i];
        ctx.font = BP.font(it.px, it.wt);
        if (it.tk.emph) {
          // a key term: accent colour, glow, and a pop when it is sung. A phrase ("ACTION POTENTIAL") pops as one
          // piece, about its own middle, timed to its first word.
          if (i > runEnd) {
            let e = i, w = it.width;
            while (e + 1 < z && Lo.items[e + 1].tk.emph) { e++; w += Lo.items[e].space + Lo.items[e].width; }
            runEnd = e;
            pop = 1 + 0.1 * AP.kit.bump(t, snap(it.tk.w.start) + 0.06, 0.2);
            pcx = x + w / 2;
          }
          ctx.save();
          const cy = y - it.px * 0.35;
          ctx.translate(pcx, cy); ctx.scale(pop, pop); ctx.translate(-pcx, -cy);
          const col = it.tk.col || accent;
          ctx.shadowColor = it.tk.col ? rgba(it.tk.col, 0.9) : (lay.emphGlow || rgba(b.pal.glow, 0.95)); ctx.shadowBlur = 28;
          ctx.fillStyle = o.first ? '#ffffff' : col;
          ctx.fillText(it.text, x + (it.pad || 0), y);
          ctx.restore();
        } else {
          ctx.shadowColor = 'rgba(6,0,16,0.7)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3;
          ctx.fillStyle = o.first ? accent : (lay.color || '#ffffff');
          ctx.fillText(it.text, x, y);
          ctx.shadowOffsetY = 0;
        }
        x += it.width + it.space;
      }
    });
    ctx.restore();
  }
  /* the soft dark band behind the words, in the palette's deep colour */
  function band(ctx, b, lay, box, a) {
    if (a <= 0.01 || lay.band === false) return;
    const deep = b.pal.deep || '#0a0414';
    ctx.save();
    if (lay.pos === 'bl' || lay.pos === 'bc' || lay.pos === 'br') {
      const top = Math.min(box.y - 70, H - 200);
      ctx.fillStyle = AP.kit.lin(ctx, 0, H, 0, top, [[0, rgba(deep, 0.86 * a)], [0.55, rgba(deep, 0.5 * a)], [1, rgba(deep, 0)]]);
      ctx.fillRect(0, top, W, H - top);
    } else if (lay.pos === 'tl' || lay.pos === 'tr') {
      const bot = Math.max(box.y + box.h + 70, 200);
      ctx.fillStyle = AP.kit.lin(ctx, 0, 0, 0, bot, [[0, rgba(deep, 0.8 * a)], [0.55, rgba(deep, 0.45 * a)], [1, rgba(deep, 0)]]);
      ctx.fillRect(0, 0, W, bot);
    } else if (lay.pos === 'right') {
      ctx.fillStyle = AP.kit.lin(ctx, W, 0, box.x - 160, 0, [[0, rgba(deep, 0.75 * a)], [0.6, rgba(deep, 0.42 * a)], [1, rgba(deep, 0)]]);
      ctx.fillRect(box.x - 160, 0, W - box.x + 160, H);
    } else {
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2, rx = box.w / 2 + 150, ry = box.h / 2 + 90;
      ctx.translate(cx, cy); ctx.scale(1, ry / rx);
      ctx.fillStyle = AP.kit.rad(ctx, 0, 0, 0, rx, [[0, rgba(deep, 0.72 * a)], [0.6, rgba(deep, 0.42 * a)], [1, rgba(deep, 0)]]);
      ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx);
    }
    ctx.restore();
  }
  /* each line keeps one layout for its whole display (the layout of the shot where it appears), so a pickup that
     starts before a cut doesn't jump; its emphasis words come from every shot it overlaps */
  AP.lineLayouts = function () {
    for (const L of AP.T.lines) {
      // the line's own section decides (a pickup sung before the cut already sits where its section's words go)
      const sec = AP.T.sections.find((s) => s.id === L.section) || AP.sectionAt(L.ds);
      const s0 = AP.shotAt(Math.max(L.ds, sec.start) + 1 / FPS);
      L.lay = AP.layoutFor(s0, sec);
      const em = [];
      for (const s of AP.SHOTS) if (s.f1 > Math.round(L.ds * FPS) && s.f0 < Math.round(L.de * FPS)) em.push(...emphSet(s.opts));
      L.emph = em;
      L.secKind = sec.kind;
    }
  };
  AP.lyrics = function (ctx, b) {
    const L = AP.T.lines, t = b.t;
    const i = lastLE(L, t, (l) => l.ds);
    const showMain = i >= 0 && t < L[i].de;
    const prev = i >= 1 && t < L[i - 1].de && t >= L[i].ds ? L[i - 1] : null;
    if (!showMain && !prev) { AP.drawAdlib(ctx, b); return; }
    const ml = showMain ? L[i] : prev;
    // a line keeps its own section's colours for its whole display (a pickup sung before the cut doesn't change colour)
    b = Object.assign({}, b, { pal: AP.PAL[ml.section] || b.pal });
    const g = blockGeom(ctx, ml, ml.lay, ml.emph, 'main');
    // the band: up while a line shows, eased in and out
    let bandA = 0;
    for (const k of [i, i - 1, i + 1]) {
      if (k < 0 || k >= L.length) continue;
      const l = L[k];
      bandA = Math.max(bandA, Math.min(clamp((t - l.ds) / 0.2), clamp((l.de + 0.35 - t) / 0.35)));
    }
    band(ctx, b, ml.lay, g.box, bandA);
    if (prev && showMain) {
      // the line before, still inside its 20 frames: just above the new one, smaller and dimmer, in the new one's layout
      const lay2 = Object.assign({}, ml.lay, { size: Math.max(48, Math.round((ml.lay.size || 54) * 0.82)) });
      const g2 = blockGeom(ctx, prev, lay2, prev.emph, 'above' + ml.i);
      const lift = (g2.y0 + g2.blockH) - (g.y0 - 18);
      paintBlock(ctx, b, prev, g2, lay2, { scale: 1, alpha: 0.72 * clamp((prev.de - t) * FPS / 3), first: false, lift });
    }
    const lt = t - ml.ds, fi = Math.round(lt * FPS);
    const scale = showMain ? 1 + 0.12 * (1 - easeOut(lt / (4 / FPS))) : 1;
    let alpha = 1;
    if (t > ml.deNat) alpha = Math.min(clamp((ml.deNat + 4 / FPS - t) / (4 / FPS)), clamp((ml.de - t) * FPS / 4));
    paintBlock(ctx, b, ml, g, ml.lay, { scale, alpha: showMain ? alpha : 0.72, first: showMain && fi === 0 });
    AP.drawAdlib(ctx, b);
  };
  /* ad-libs (the parenthesised backing words, when heard): a pop, coloured by word */
  AP.drawAdlib = function (ctx, b) {
    const a = b.adlib;
    if (!a) return;
    const BP = window.BLUEPRINT, w = a.w.replace(/[()]/g, ''), key = w.toLowerCase().replace(/[^a-z]/g, '');
    const col = key === 'go' ? b.pal.warm : key === 'whoa' ? b.pal.cool : AP.SIGNAL;
    const big = key === 'fire' ? 112 : 92;
    const pop = 1 + 0.3 * (1 - easeOut(a.lt / (5 / FPS)));
    const alpha = clamp((a.until - b.t) * FPS / 4);
    let x = W - 90, y = 150, rot = -0.08, align = 'right';
    if (key === 'go') { x = 110; y = 190; rot = -0.06; align = 'left'; }
    if (key === 'whoa') { x = W - 110; y = 190; rot = 0.06; align = 'right'; }
    if (b.opts.adlibPos) { const P = Object.assign({ x, y, rot, align }, b.opts.adlibPos); x = P.x; y = P.y; rot = P.rot; align = P.align; }
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pop, pop);
    ctx.font = BP.font(big, 900); ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.globalAlpha = alpha;
    ctx.shadowColor = rgba(col, 0.95); ctx.shadowBlur = 34;
    ctx.fillStyle = col; ctx.fillText(w.toUpperCase(), 0, 0);
    ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.strokeText(w.toUpperCase(), 0, 0);
    ctx.restore();
  };

  /* ==================================================================== the placeholder (until a scene file exists) */
  AP.placeholder = function (ctx, b, note) {
    const K = AP.kit, pal = b.pal;
    K.sky(ctx, pal);
    // drifting rings and orbiting balls in the palette: visibly alive, on the beat
    const cx = W * 0.5 + 60 * Math.sin(b.t * 0.37), cy = H * 0.44 + 30 * Math.cos(b.t * 0.29);
    for (let i = 0; i < 7; i++) {
      const r = 60 + i * 58 + 18 * Math.sin(b.t * 0.8 + i) + 26 * b.beat.kick * (i === 0 ? 1 : 0.4);
      ctx.strokeStyle = rgba(i % 2 ? pal.cool : pal.warm, 0.18 + 0.2 * b.hit * (i < 2 ? 1 : 0.4));
      ctx.lineWidth = 3 + 5 * (i === 0 ? b.beat.kick : 0);
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, r), 0, TAU); ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const a = b.t * (0.4 + 0.07 * i) + i * 2.1, rr = 90 + 22 * i;
      K.ball(ctx, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.55, 7 + 5 * K.hash(i, 3) + 4 * b.beat.kick, i % 3 ? pal.warm : pal.cool, '#ffffff');
    }
    K.field(ctx, { seed: 5, n: 50, t: b.t, vy: -20, col: pal.hi, alpha: 0.5, size: [1, 2.5] });
    K.glow(ctx, cx, cy, 240 + 90 * b.hit, pal.glow, 0.25 + 0.35 * b.hit);
    // the label (review aid only; it disappears when the scene's file exists)
    const BP = window.BLUEPRINT;
    ctx.save();
    ctx.font = BP.font(26, 700); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'left';
    ctx.fillText('PLACEHOLDER', 48, 60);
    ctx.font = BP.font(84, 900); ctx.fillStyle = '#ffffff';
    ctx.shadowColor = rgba(pal.glow, 0.9); ctx.shadowBlur = 24;
    ctx.fillText(b.shot.scene, 48, 150);
    ctx.shadowBlur = 0;
    ctx.font = BP.font(24, 500); ctx.fillStyle = 'rgba(255,255,255,0.8)';
    const v = b.opts.v ? '  v:' + b.opts.v : '';
    ctx.fillText('shot ' + b.shot.index + v + '  ·  ' + b.shot.start.toFixed(2) + '–' + b.shot.end.toFixed(2) + ' s  ·  ' + b.section.id + '  ·  bar ' + b.bar.n + '  beat ' + (b.beat.n + 1), 48, 192);
    if (note) { ctx.fillStyle = '#ffb3b3'; ctx.fillText(note, 48, 226); }
    // progress through the shot
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(48, 212 + (note ? 30 : 0), 420, 6);
    ctx.fillStyle = pal.accent; ctx.fillRect(48, 212 + (note ? 30 : 0), 420 * b.p, 6);
    ctx.restore();
  };

  /* ==================================================================== the frame */
  const errors = {};
  AP.drawFrame = function (ctx, t, frame, o = {}) {
    let shot = AP.shotAt(t);
    if (o.test) shot = AP.testShot(shot, o.test);
    const b = AP.context(t, shot, frame);
    const cam = AP.camera(b);
    b.cam = cam;
    ctx.save();
    ctx.translate(W / 2 + cam.x, H / 2 + cam.y); ctx.rotate(cam.rot); ctx.scale(cam.s, cam.s); ctx.translate(-W / 2, -H / 2);
    const S = AP.scenes[shot.scene];
    if (S && typeof S.draw === 'function') {
      try { S.draw(ctx, b); } catch (e) {
        ctx.restore(); ctx.save();
        if (!errors[shot.scene]) { errors[shot.scene] = 1; console.error('AP: scene ' + shot.scene + ' threw at t=' + t.toFixed(3) + ': ' + (e && e.stack || e)); }
        AP.placeholder(ctx, b, 'ERROR in draw: ' + String(e && e.message || e).slice(0, 80));
      }
    } else AP.placeholder(ctx, b);
    ctx.restore();
    AP.lightPulse(ctx, b);
    AP.cutFx(ctx, b, shot);
    if (o.lyrics !== false) AP.lyrics(ctx, b);
    if (o.debug) AP.debug(ctx, b, cam);
    return b;
  };
  AP.debug = function (ctx, b, cam) {
    const BP = window.BLUEPRINT;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(W - 330, 8, 322, 58);
    ctx.font = BP.font(15, 500); ctx.fillStyle = '#fff'; ctx.textAlign = 'left';
    ctx.fillText('t ' + b.t.toFixed(3) + '  f ' + b.frame + '  ' + b.section.id + '  #' + b.shot.index + ' ' + b.shot.scene, W - 322, 28);
    ctx.fillText('bar ' + b.bar.n + '.' + (b.beat.n + 1) + '  kick ' + b.beat.kick.toFixed(2) + '  hit ' + b.hit.toFixed(2) + '  E ' + b.energy.toFixed(2) + '  s ' + cam.s.toFixed(3), W - 322, 52);
    ctx.restore();
  };
  /* test mode: inside [from, to] every shot plays the tested scene (cut points and opts from the plan where the plan
     has that scene, else the plan's cut points with empty opts) */
  AP.testShot = function (shot, test) {
    if (shot.scene === test.id) return shot;
    return Object.assign({}, shot, { scene: test.id, opts: Object.assign({}, test.opts || {}), cut: shot.cut });
  };
  /* the first and last time a scene appears in the plan */
  AP.rangeOf = (id) => {
    const S = AP.SHOTS.filter((s) => s.scene === id);
    return S.length ? [S[0].start, S[S.length - 1].end] : null;
  };

  /* ==================================================================== the scene object */
  AP.makeScene = function (o = {}) {
    const sc = {
      explain: true, fps: FPS, duration: 1,
      async prepare() {
        await AP.load();
        if (o.test) {
          if (!o.test.id) o.test.id = AP.SHOTS[0].scene;   // no &id: the plan's first scene
          const r = AP.rangeOf(o.test.id);
          let from = isFinite(o.test.from) ? o.test.from : r ? r[0] : 0;
          let to = isFinite(o.test.to) ? o.test.to : r ? r[1] : from + 4;
          from = snap(Math.max(0, from)); to = Math.min(AP.T.duration, Math.max(from + 1 / FPS, to));
          o.test.from = from; o.test.to = to;
          sc.duration = Math.round((to - from) * FPS) / FPS;
        } else sc.duration = AP.T.frames / FPS;
        sc.shots = AP.SHOTS.map((s) => ({ at: s.start, name: s.scene, sentence: s.section, transition: (s.cut || 'cut') + ' to ' + s.end.toFixed(2) }));
      },
      draw(ctx, t, frame) {
        const ft = o.test ? o.test.from + t : t;
        AP.drawFrame(ctx, ft, frame, { test: o.test, lyrics: Q.get('lyrics') !== '0', debug: Q.get('debug') === '1' });
      },
      info() {
        return { source: VIDEO + '/timeline.js', total: sc.duration, sentences: AP.T.lines.length, test: o.test || null,
          missing: AP.missing, registered: Object.keys(AP.scenes),
          plan: { shots: AP.SHOTS.map((s) => ({ scene: s.scene, start: s.start, end: s.end, section: s.section, cut: s.cut || 'cut', opts: s.opts })) } };
      },
    };
    return sc;
  };
  if (!window.AP_DEFER_SCENE) window.SCENE = AP.makeScene();
})();
