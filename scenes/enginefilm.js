/* scenes/enginefilm.js [enginefilm-lab, skeleton, 2026-12-02]: the engine film, 90 s, look B with look D title cards.
   The skeleton owns this file and scenes/enginefilm/plan.js: the beat order, each beat's sheet tint, the three title
   cards, the "How it was built" title block, the sheet-to-sheet wipes and the timing. Each beat's content is its own
   file, scenes/enginefilm/beat<N>-<id>.js, so builders work in parallel without touching each other (FILM-RECIPE.md).
   Render: index.html?scene=enginefilm (local timing: explain/enginefilm/timing.json, a copy of the voice timing file;
   ?timing=<film> reads explain/<film>/timing.json instead, e.g. enginefilm-fake). */
(function () {
  'use strict';
  const F = window.FLAT, BP = window.BLUEPRINT;
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const q = new URLSearchParams(location.search), FILM = q.get('timing') || 'enginefilm';
  const W = 1280, H = 720;

  /* an empty slot: a drafted frame with the beat's name, its lines and the line being spoken (review aid only;
     it disappears as soon as the beat's file defines draw) */
  function placeholder(ctx, b, P) {
    const m = 64, T = b.sheet;
    BP.pen(ctx, [[m, m], [W - m, m], [W - m, H - m], [m, H - m], [m, m]], F.ease.inOut(b.local(0, 0.9)), { color: T.pencil, alpha: 0.8, width: 1.2, dash: [6, 6] });
    BP.construction(ctx, W / 2, H / 2 - 20, 110, b.local(0.2, 1.4), { color: T.pencil });
    const a = b.local(0.3, 0.8);
    BP.text(ctx, 'SLOT · ' + b.name, m + 18, m + 36, { size: 22, weight: 700, color: BP.C.inkSoft, alpha: a });
    const ids = b.lines.length ? b.lines.join(' ') : 'no narration';
    BP.text(ctx, ids + '  ·  ' + b.start.toFixed(2) + '–' + b.end.toFixed(2) + ' s  ·  timing: ' + P.source, m + 18, m + 62, { size: 17, weight: 500, color: BP.C.inkSoft, alpha: a });
    const L = P.lineAt(b.t);
    if (L) {
      // the line being spoken, wrapped to stay clear of the title block's corner
      const maxW = b.beat.titleBlock ? W - 2 * (28 + 340 + 16) : W - 2 * m - 40, size = 17, out = [];
      let cur = '';
      for (const w of (L.id + ': ' + P.voice.text(L.id)).split(' ')) {
        const tryS = cur ? cur + ' ' + w : w;
        if (cur && BP.measure(ctx, tryS, size, 500) > maxW) { out.push(cur); cur = w; } else cur = tryS;
      }
      if (cur) out.push(cur);
      out.forEach((s, i) => BP.text(ctx, s, W / 2, H - m - 18 - (out.length - 1 - i) * 23, { size, weight: 500, align: 'center', color: BP.C.inkSoft, alpha: 0.9 }));
    }
  }

  function drawBeat(ctx, P, id, t) {
    const beat = P.beats[id], b = EF.context(P, id, t, W, H);
    BP.sheet(ctx, W, H, { tint: beat.tint });
    const B = EF.beats[id];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (B && typeof B.draw === 'function') B.draw(ctx, b); else placeholder(ctx, b, P);
    ctx.restore();
    if (beat.titleBlock) {
      // "How it was built": one title block for the whole section, drawn on as it opens, in place for all five lines
      const p = F.seg(t, beat.content.start + 0.15, beat.content.start + 1.35);
      BP.titleBlock(ctx, W - 28 - 340, H - 28 - 96, 340, 96, { text: beat.titleBlock, p });
    }
  }

  function drawFrame(ctx, t, P) {
    const s = P.segmentAt(t);
    if (s.kind === 'card') {
      // look D: a hard cut, no transition. A card with its own file (EF.cardFx[id], e.g. the end card's builds reel)
      // draws itself; the others are BLUEPRINT.card as they stand.
      const fx = EF.cardFx && EF.cardFx[s.id];
      if (fx && typeof fx.draw === 'function') { ctx.save(); fx.draw(ctx, EF.cardContext(P, s, t, W, H)); ctx.restore(); }
      else BP.card(ctx, W, H, EF.CARDS[s.id]);
      return;
    }
    drawBeat(ctx, P, s.id, t);
    const prev = P.prevBeat(s.id), wipe = EF.PLAN.wipe;
    if (prev && t < s.start + wipe) {
      // one sheet straight after another: the new tint wipes in from the left over the last frame of the old beat
      const x = Math.round(F.ease.inOut((t - s.start) / wipe) * W);
      ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip();
      drawBeat(ctx, P, prev.id, prev.end - 1e-3);
      ctx.restore();
      BP.pen(ctx, [[x + 0.5, 0], [x + 0.5, H]], 1, { color: BP.C.ink, alpha: 0.55, width: 1.5 });
    }
  }

  const SCENE = window.SCENE = {
    explain: true, fps: 24, duration: 90,
    scripts: ['scenes/enginefilm/plan.js', 'scenes/enginefilm/beat1-opening.js', 'scenes/enginefilm/beat2-engine.js',
      'scenes/enginefilm/beat3-built.js', 'scenes/enginefilm/beat3a-library.js', 'scenes/enginefilm/beat3b-team.js',
      'scenes/enginefilm/beat4-clip.js', 'scenes/enginefilm/beat4-result.js', 'scenes/enginefilm/beat5-looking.js',
      'scenes/enginefilm/end-reel.js'],
    film: FILM,
    /* index.html (and a Modal page) awaits this before the first frame: beat files, fonts, then the plan */
    prepare() {
      return BP.boot(SCENE).then(() => {
        const P = SCENE.P = EF.make(FILM);
        SCENE.duration = Math.ceil(P.total * SCENE.fps) / SCENE.fps;
        SCENE.shots = [];
        for (const sg of P.segments) SCENE.shots.push({ at: sg.start, name: (sg.kind === 'card' ? 'CARD ' : 'BEAT ') + sg.id, sentence: '-', transition: 'to ' + sg.end.toFixed(2) });
        for (const id in P.lines) { const L = P.lines[id]; SCENE.shots.push({ at: L.start, name: '  line', sentence: id, transition: 'to ' + L.end.toFixed(2) + '  ' + L.source }); }
        SCENE.shots.sort((a, b) => a.at - b.at || (a.name < b.name ? -1 : 1));
      });
    },
    draw(ctx, t) { drawFrame(ctx, t, SCENE.P); },
    info() { const P = SCENE.P; return { source: P.source, total: P.total, sentences: Object.keys(P.lines).length, film: P.film, plan: { lines: P.lines, segments: P.segments, reel: P.reel } }; },
    /* sound cues from the beats (each beat may define cues(b, cue)); scripts/explain_film.py cues enginefilm enginefilm
       writes them to explain/enginefilm/cues.json */
    cues() {
      const P = SCENE.P, out = [];
      for (const id in P.beats) {
        const B = EF.beats[id];
        if (B && typeof B.cues === 'function') B.cues(EF.context(P, id, P.beats[id].content.start, W, H), (t, kind, line) => out.push({ t: Math.round(t * 1000) / 1000, kind, sentence: line || '' }));
      }
      // cards that draw themselves may cue sounds too (the end card's 'sting': the audio mix places it there)
      for (const s of P.segments) {
        const fx = s.kind === 'card' && EF.cardFx && EF.cardFx[s.id];
        if (fx && typeof fx.cues === 'function') fx.cues(EF.cardContext(P, s, s.start, W, H), (t, kind, line) => out.push({ t: Math.round(t * 1000) / 1000, kind, sentence: line || '' }));
      }
      return out.sort((a, b) => a.t - b.t);
    },
  };
})();
