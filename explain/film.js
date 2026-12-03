/* ============================================================================
   explain/film.js [explain-lab]: the explain renderer and the narration timeline.
   ----------------------------------------------------------------------------
   EXPLAIN.Renderer draws a scene straight onto the page's view canvas through a
   CPU-backed 2D context (willReadFrequently: true). No WebGL, no GPU canvases:
   the same frame number always gives the same pixels, by construction.
   A scene opts in with `explain: true` (index.html picks this renderer for it).

   EXPLAIN.timeline(film) turns explain/<film>/script.json (+ timing.json when it
   exists) into sentence spans and word times. The browser can't read JSON over
   file://, so scripts/explain_sync.py copies both into explain/_films.js
   (window.EXPLAIN.data), and scripts/render.py runs it before every render.
   ========================================================================== */
(function (global) {
  'use strict';
  const EX = global.EXPLAIN = global.EXPLAIN || {};
  EX.data = EX.data || {};
  EX.pieces = EX.pieces || {};

  EX.Renderer = class {
    constructor(opts) {
      const { canvas, scene } = opts;
      this.scene = scene; this.W = canvas.width; this.H = canvas.height;
      this.ctx = canvas.getContext('2d', { willReadFrequently: true, alpha: false });
      if (!this.ctx) throw new Error('explain: no 2D context on the view canvas');
      if (scene.init) scene.init(this);
    }
    render(frame) {
      const sc = this.scene, ctx = this.ctx, t = frame / sc.fps;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.filter = 'none'; ctx.shadowBlur = 0; ctx.shadowColor = 'rgba(0,0,0,0)'; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
      ctx.setLineDash([]); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, this.W, this.H);
      sc.draw(ctx, t, frame, this);
      return { t };
    }
  };

  /* ---------- the timeline ---------- */
  const toks = (text) => text.trim().split(/\s+/);
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9-]/g, '');
  /* how long a word takes, relative to the others: its letters, plus a pause after a comma or a full stop */
  const weight = (w) => {
    let k = norm(w).length + 1;
    if (/[,;:]$/.test(w)) k += 3;
    if (/[.!?]$/.test(w)) k += 5;
    return k;
  };

  /* EXPLAIN.timeline(film, {rate: 2.4 words/s, gap: 0.4 s, tail: 1.2 s})
     -> {source, total, order, span(id), start(id), end(id), at(id, word, f), word(id, word)}
     at(id, 'cortex#2', 0.5): the time halfway through the 2nd "cortex" of sentence id (or a word index) */
  EX.timeline = function (film, o = {}) {
    const D = EX.data[film];
    if (!D || !D.script) throw new Error(`explain film '${film}' has no data: run python -I scripts/explain_sync.py`);
    const S = D.script.sentences, rate = o.rate || 2.4, gap = o.gap !== undefined ? o.gap : 0.4;
    const spans = {}, order = S.map((s) => s.id);
    let source = 'default';
    const T = D.timing;
    if (T && Array.isArray(T.sentences) && S.every((s) => T.sentences.some((x) => x.id === s.id))) {
      for (const x of T.sentences) spans[x.id] = { start: +x.start, end: +x.end };
      source = 'timing.json';
    } else {
      if (T) console.warn('explain: timing.json does not cover every sentence; using default durations');
      let t = 0;
      for (const s of S) { const d = toks(s.text).length / rate; spans[s.id] = { start: t, end: t + d }; t += d + gap; }
    }
    const lastEnd = Math.max(...order.map((id) => spans[id].end));
    const total = source === 'timing.json' && T.total ? Math.max(+T.total, lastEnd) + (o.tail !== undefined ? o.tail : 1.2)
      : lastEnd + (o.tail !== undefined ? o.tail : 1.2);
    const W = {};
    for (const s of S) {
      const w = toks(s.text), wt = w.map(weight), cum = [0];
      for (let i = 0; i < wt.length; i++) cum.push(cum[i] + wt[i]);
      W[s.id] = { w, n: w.map(norm), wt, cum, sum: cum[cum.length - 1], text: s.text };
    }
    const find = (id, word) => {
      const s = W[id]; if (!s) throw new Error('explain: no sentence ' + id);
      if (typeof word === 'number') return Math.max(0, Math.min(s.w.length - 1, word));
      const [stem, nth] = String(word).split('#'); let k = +(nth || 1);
      for (let i = 0; i < s.n.length; i++) if (s.n[i].startsWith(norm(stem)) && --k === 0) return i;
      throw new Error(`explain: no word '${word}' in ${id}: "${s.text}"`);
    };
    const api = {
      film, source, total, order, spans,
      span: (id) => spans[id], start: (id) => spans[id].start, end: (id) => spans[id].end,
      len: (id) => spans[id].end - spans[id].start,
      /* time at fraction f (0..1) through a word */
      at(id, word, f = 0) {
        const s = W[id], i = find(id, word), u = (s.cum[i] + F01(f) * s.wt[i]) / s.sum;
        return spans[id].start + u * (spans[id].end - spans[id].start);
      },
      /* time at fraction u of a sentence's span */
      frac: (id, u) => spans[id].start + u * (spans[id].end - spans[id].start),
      sentenceAt(t) { let cur = order[0]; for (const id of order) if (t >= spans[id].start - 0.2) cur = id; return cur; },
      text: (id) => W[id].text,
    };
    return api;
  };
  const F01 = (f) => Math.max(0, Math.min(1, f));

  /* a cue list for the sound lab: cue(t, kind, sentence); kinds: pulse | whoosh | click | pop.
     With the timeline, each cue also carries u: its place as a fraction of its sentence's span, so the sound lab can
     re-time it from any timing.json without the browser: t = start + u * (end - start). */
  EX.cues = function (TL) {
    const list = [];
    const add = (t, kind, sentence) => {
      const c = { t: Math.round(t * 1000) / 1000, kind, sentence };
      if (TL && TL.spans[sentence]) { const sp = TL.spans[sentence]; c.u = Math.round((t - sp.start) / (sp.end - sp.start) * 10000) / 10000; }
      list.push(c); return t;
    };
    add.list = () => list.slice().sort((a, b) => a.t - b.t);
    return add;
  };

  global.EXPLAIN = EX;
})(window);
