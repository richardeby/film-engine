/* scenes/musicvideo-pairs.js [action-potential-lab, Claude, 2026-12-04]: the REVIEW REEL and STRIPS of FIGURE's PAIR
   moves (scenes/musicvideo/pairs/; the contract is FIGURE-PAIRS.md). Not a film scene: labels are on purpose.

     index.html?scene=musicvideo-pairs                  the reel: each pair move for 2 bars on the song's beat grid from
                                                        hook 1's first downbeat (film time START), side-on to the pair
                                                        (left: the gap reads) and three-quarter (right)
     index.html?scene=musicvideo-pairs&move=hug         one pair move alone, 4 bars
     index.html?scene=musicvideo-pairs&moves=a,b        just these, in this order
     index.html?scene=musicvideo-pairs&mode=strip       one still per pair move (frames 24k.. = move k): 6 poses across one
                                                        cycle, side-on on the top row, three-quarter on the bottom
       &n=8                                             poses per strip row (4..8, default 6)
       &at=0.5,0.625                                    the strip's phases instead (cycles, up to 8)
       &views=side,3q                                   the two views (names in FIGURE.ANGLES or radians)
       &debug=1                                         bones over the figures, and what drawPair repainted
       &patch=0                                         no overlap repaints (to see what FIGURE.drawPair's patches fix)

   Under each pair: floor ticks 0.1 units apart in the stage frame (planted feet must stay put against them), a gold
   ring on the floor as each accent lands and a ring round the contact when the accent is a touch; the header shows
   the contact's live distance. SCENE.info().test.from is START for the reel and 0 for the strips, so
   scripts/musicvideo/stills_at.py and scripts/musicvideo/check_frames.py take film times (reel) or plain seconds (strip: 0.5 = the first move). */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const STRIP = q.get('mode') === 'strip', ONLY = q.get('move'), DEBUG = q.get('debug') === '1', PATCH = q.get('patch') !== '0';
  const LIST = (q.get('moves') || '').split(',').map((s) => s.trim()).filter(Boolean);
  const VIEWS = (q.get('views') || 'side,3q').split(',').map((s) => (isFinite(+s) && s.trim() !== '' ? +s : s.trim()));
  const N = Math.max(4, Math.min(8, Math.round(+q.get('n') || 6)));
  const AT = (q.get('at') || '').split(',').filter((s) => s.trim() !== '').map((s) => +s).filter((x) => Number.isFinite(x)).slice(0, 8);
  const FPS = 24, W = 1280, H = 720;
  const START = 363 / 24;                    // hook 1's first downbeat (15.124 s), on a frame
  const MOVE_BARS = 2, ONLY_BARS = 4;
  const PALS = ['hook1', 'hook2', 'verse2', 'hook3', 'verse3', 'finalhook', 'prehook1', 'breakdown', 'verse1', 'prehook2', 'outro', 'intro'];
  /* the two people's looks, a pair per move (FIGURE.LOOKS: no glass heads, so heads can come close) */
  const CAST = [['striker', 'archer'], ['lifter', 'juggler'], ['runner', 'curler'], ['writer', 'guitarist'], ['archer', 'lifter'], ['juggler', 'striker']];
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-pairs: could not load ' + src));
    document.body.appendChild(s);
  });
  let NAMES = [], PROG = null;
  const U01 = (x) => x - Math.floor(x);
  const label = (ctx, txt, x, y, px, weight, col, align = 'left', a = 1, maxW = 0) => {
    const BP = window.BLUEPRINT;
    ctx.save(); ctx.font = BP.font(px, weight);
    if (maxW && ctx.measureText(txt).width > maxW) ctx.font = BP.font(Math.floor(px * maxW / ctx.measureText(txt).width), weight);
    ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(4,0,14,0.7)'; ctx.shadowBlur = 9; ctx.shadowOffsetY = 2; ctx.globalAlpha = a;
    ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
  };
  const viewName = (v) => (typeof v === 'number' ? v.toFixed(2) + ' rad' : ({ side: 'side-on', '3q': 'three-quarter' }[v] || v));
  const beatText = (x) => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(2).replace(/0$/, ''));
  const beatIndexAt = (T, t) => { let i = 0; while (i + 1 < T.beats.length && T.beats[i + 1] <= t + 0.02) i++; return i; };
  const lit = (F, style, pal) => Object.assign({}, F.style(style), { rim: pal.hi, shade: pal.deep });
  const inWindow = (u, m) => (m.to >= m.from ? u >= m.from - 1e-9 && u <= m.to + 1e-9 : u >= m.from - 1e-9 || u <= m.to + 1e-9);
  /* the meet contact live at phase u (the first whose window holds it): its two points (stage) and their distance */
  function contactAt(F, name, u, res) {
    const M = F.moves[name], m = (M.meet || []).find((c) => inWindow(U01(u), c));
    if (!m) return null;
    const g = res.gap, pa = F.pairStage(F.pairJoint(res.rigs[0], m.a), 'a', g), pb = F.pairStage(F.pairJoint(res.rigs[1], m.b), 'b', g);
    return { m, pa, pb, d: Math.abs(Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]) - (m.off || 0)) };
  }

  /* the stage: the palette's sky, a lit floor plane, light pooling under the pairs, drifting motes (as the moves reel) */
  function stage(ctx, b, pal, spots, floorY, t) {
    const K = window.AP.kit, hit = b ? b.hit : 0;
    K.sky(ctx, pal);
    for (const s of spots) K.glow(ctx, s.x, s.y - s.h * 0.45, s.h * 1.15, pal.glow, 0.22 + 0.16 * hit);
    ctx.fillStyle = K.lin(ctx, 0, floorY - 70, 0, H, [[0, K.rgba(pal.deep, 0)], [0.25, K.rgba(pal.deep, 0.55)], [1, K.rgba(pal.deep, 0.92)]]);
    ctx.fillRect(0, floorY - 70, W, H - floorY + 70);
    ctx.fillStyle = K.rgba(pal.hi, 0.1); ctx.fillRect(0, floorY - 70, W, 1.5);
    for (const s of spots) {
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(s.x, s.y); ctx.scale(1, s.flat || 0.2);
      ctx.fillStyle = K.rad(ctx, 0, 0, 0, s.h * 0.75, [[0, K.rgba(pal.glow, 0.28 + 0.12 * hit)], [1, K.rgba(pal.glow, 0)]]);
      ctx.fillRect(-s.h, -s.h, 2 * s.h, 2 * s.h); ctx.restore();
    }
    K.field(ctx, { seed: 517, n: 36, t, x0: 0, y0: 40, w: W, h: 560, vx: 8, vy: -10, col: pal.hi, alpha: 0.32, size: [0.8, 2.2], wobble: 14 });
  }
  /* floor ticks in the stage frame, 0.1 units apart along the pair's line, either side of the two people */
  function floorTicks(ctx, X, col, reach = 0.75, z = 0.24) {
    ctx.save(); ctx.lineCap = 'round';
    for (let k = -8; k <= 8; k++) {
      const x = k * 0.1, fade = 1 - Math.abs(x) / reach;
      if (fade <= 0) continue;
      for (const zz of [-z, z]) {
        const a = X([x, 0, zz - 0.03]), c = X([x, 0, zz + 0.03]), flat = Math.abs(a[1] - c[1]) < 1;
        ctx.strokeStyle = col; ctx.globalAlpha = 0.55 * fade; ctx.lineWidth = k % 5 === 0 ? 3 : 2;
        ctx.beginPath(); ctx.moveTo(a[0], a[1] + (flat ? -3 : 0)); ctx.lineTo(c[0], c[1] + (flat ? 3 : 0)); ctx.stroke();
      }
    }
    ctx.restore();
  }
  /* a gold ring for each accent as it lands: on the floor under the pair, and round the contact when it is a touch */
  function accents(ctx, F, M, ph, period, X, tilt, h, res) {
    const K = window.AP.kit;
    for (const a of M.accent) {
      const since = U01(ph - a) * M.beats * period;
      if (since > 0.4) continue;
      const e = since / 0.4, c = X([0, 0, 0]);
      ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, 0.24 + 0.6 * Math.sin(tilt || 0));
      ctx.strokeStyle = K.rgba(window.AP.SIGNAL, 0.85 * (1 - e)); ctx.lineWidth = 5 * (1 - e) + 1.5;
      ctx.beginPath(); ctx.arc(0, 0, h * (0.3 + 0.3 * K.ease.out(e)), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      const ct = contactAt(F, M.name, a, res);
      if (ct) {
        const p = X(ct.pa);
        ctx.save(); ctx.strokeStyle = K.rgba(window.AP.SIGNAL, 0.9 * (1 - e)); ctx.lineWidth = 4 * (1 - e) + 1;
        ctx.beginPath(); ctx.arc(p[0], p[1], h * (0.05 + 0.09 * K.ease.out(e)), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    }
  }
  /* the cycle bar: progress through the cycle, the meet windows as bands, the accents as dots that flash as they pass */
  function cycleBar(ctx, M, ph, x, y, w) {
    const K = window.AP.kit, u = U01(ph);
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; K.rr(ctx, x, y, w, 8, 4); ctx.fill();
    for (const m of M.meet || []) {
      ctx.fillStyle = K.rgba(window.AP.SIGNAL, 0.35);
      const segs = m.to >= m.from ? [[m.from, m.to]] : [[m.from, 1], [0, m.to]];
      for (const [a, z] of segs) { K.rr(ctx, x + w * a, y - 3, Math.max(6, w * (z - a)), 14, 5); ctx.fill(); }
    }
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; K.rr(ctx, x, y, Math.max(8, w * u), 8, 4); ctx.fill();
    for (const a of M.accent) {
      const since = U01(u - a), on = Math.exp(-since * M.beats * 3);
      ctx.fillStyle = K.mix('#8a7a40', window.AP.SIGNAL, on);
      ctx.beginPath(); ctx.arc(x + w * a + (a === 0 ? 4 : 0), y + 4, 6 + 4 * on, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function beatDots(ctx, b, x, y) {
    const K = window.AP.kit;
    for (let k = 0; k < 4; k++) {
      const on = k === b.beat.n, r = (k === 0 ? 9 : 7) + (on ? 4 * b.beat.kick : 0);
      ctx.fillStyle = on ? K.mix('#ffffff', window.AP.SIGNAL, 0.6) : 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.arc(x + k * 30, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  const accText = (M) => (M.accent.length === 1 ? 'accent on beat ' : 'accents on beats ') + M.accent.map((a) => beatText(U01(a) * M.beats + 1)).join(', ');
  const castOf = (F, i, pal) => { const c = CAST[i % CAST.length]; return [lit(F, c[0], pal), lit(F, c[1], pal)]; };
  /* the contacts in a few words: each pair of points once (either way round), its window when it has only one */
  const meetText = (M) => {
    const seen = new Map();
    for (const m of M.meet || []) {
      const a = m.a.replace(/\+.*$/, ''), b = m.b.replace(/\+.*$/, ''), key = [a, b].sort().join(' / ');
      if (!seen.has(key)) seen.set(key, { a, b, n: 0, m });
      seen.get(key).n++;
    }
    return [...seen.values()].map((e) => e.a + ' - ' + e.b + (e.n === 1 ? ' (beats ' + beatText(e.m.from * M.beats + 1) + '-' + beatText(e.m.to * M.beats + 1) + ')' : ' (' + e.n + ' windows)')).join(', ');
  };

  /* ---------------------------------------------------------------- the reel: one pair move, two views */
  function drawMove(ctx, b, seg) {
    const F = window.FIGURE, AP = window.AP, K = AP.kit, M = F.moves[seg.name], pal = AP.PAL[PALS[seg.i % PALS.length]];
    const ph = (F.beatPos(b) - seg.beat0) / M.beats;
    const FLOOR = 600, HGT = 330;
    const VV = q.get('views') ? VIEWS : ['side', '3q'];
    const views = [{ x: 320, y: FLOOR, h: HGT, angle: VV[0], tilt: 0 }, { x: 960, y: FLOOR, h: HGT, angle: VV[1] || '3q', tilt: 0.16 }];
    stage(ctx, b, pal, views.map((v) => ({ x: v.x, y: v.y, h: v.h * 1.1 })), FLOOR, b.t);
    const styles = castOf(F, seg.i, pal);
    let live = null;
    views.forEach((v, k) => {
      const X = F.pairProjector(v);
      floorTicks(ctx, X, K.rgba(pal.hi, 1));
      const res = F.drawPair(ctx, seg.name, ph, styles, v, { opts: { seed: seg.i }, patch: PATCH, debug: DEBUG });
      accents(ctx, F, M, ph, b.T.beat_period, X, v.tilt, v.h, res);
      if (k === 0) live = contactAt(F, seg.name, ph, res);
      if (DEBUG) label(ctx, res.repaints ? res.repaints + ' repaints: ' + res.patched.join(' ') : 'no patches', v.x, 230, 12, 600, '#ffffff', 'center', 0.8, 600);
      label(ctx, viewName(v.angle), v.x, 668, 20, 700, '#ffffff', 'center', 0.78);
    });
    K.vignette(ctx, 0.35);
    label(ctx, seg.name, 48, 84, 58, 800, '#ffffff');
    label(ctx, M.about, 50, 118, 22, 500, pal.hi, 'left', 0.95, 900);
    label(ctx, (M.beats === 1 ? '1 beat' : M.beats + ' beats') + ' a cycle  ·  ' + accText(M) +
      '  ·  gap ' + F.pairGap(M) + '  ·  meet ' + (meetText(M) || 'none'), 50, 148, 18, 700, AP.SIGNAL, 'left', 0.95, 900);
    cycleBar(ctx, M, ph, 50, 164, 320);
    if (live) label(ctx, live.m.a + ' to ' + live.m.b + ': ' + (live.m.off ? 'off by ' : '') + live.d.toFixed(3) + (live.m.off ? '' : ' apart') + ' (tol ' + (live.m.tol || 0.035) + ')', 390, 175, 16, 700, live.d <= (live.m.tol || 0.035) ? AP.SIGNAL : '#ff6f61', 'left', 0.95);
    beatDots(ctx, b, W - 152, 64);
    label(ctx, (ONLY ? 'FIGURE.moves.' + seg.name : 'pair ' + (seg.i + 1) + ' / ' + PROG.names.length) + '   pairs/' + seg.name + '.js', W - 48, 104, 16, 600, '#ffffff', 'right', 0.6);
  }

  /* ---------------------------------------------------------------- the strip: one still per pair move */
  function drawStrip(ctx, name, i) {
    const F = window.FIGURE, AP = window.AP, K = AP.kit, M = F.moves[name], pal = AP.PAL[PALS[i % PALS.length]];
    K.sky(ctx, pal);
    const us = AT.length ? AT : Array.from({ length: N }, (_, k) => k / N), n = us.length;
    const top = 132, rowH = (H - top) / 2, cw = W / n, fh = Math.min(rowH * 0.8, cw / 0.92);
    const styles = castOf(F, i, pal);
    const rows = q.get('views') ? VIEWS : ['side', '3q'];
    rows.slice(0, 2).forEach((angle, r) => {
      const floorY = Math.round(top + rowH * (r + 1) - 50);
      ctx.fillStyle = K.lin(ctx, 0, floorY - 46, 0, floorY + 36, [[0, K.rgba(pal.deep, 0)], [0.55, K.rgba(pal.deep, 0.6)], [1, K.rgba(pal.deep, 0.9)]]);
      ctx.fillRect(0, floorY - 46, W, 82);
      us.forEach((u, k) => {
        const x = cw * (k + 0.5), view = { x, y: floorY, h: fh, angle, tilt: r === 1 ? 0.16 : 0 };
        const X = F.pairProjector(view);
        const acc = M.accent.some((a) => Math.abs(U01(a) - U01(u)) < 1e-6 || Math.abs(U01(a) - U01(u)) > 1 - 1e-6);
        if (acc) {
          ctx.save(); ctx.translate(x, floorY); ctx.scale(1, 0.26 + 0.6 * Math.sin(view.tilt));
          ctx.strokeStyle = K.rgba(AP.SIGNAL, 0.9); ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, fh * 0.42, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        floorTicks(ctx, X, K.rgba(pal.hi, 1), 0.55, 0.22);
        const res = F.drawPair(ctx, name, u, styles, view, { opts: { seed: 3 }, patch: PATCH, debug: DEBUG });
        const ct = contactAt(F, name, u, res);
        label(ctx, 'beat ' + beatText(U01(u) * M.beats + 1), x, floorY + 24, 14, 700, acc ? AP.SIGNAL : '#ffffff', 'center', acc ? 1 : 0.62);
        if (ct) label(ctx, 'meet ' + ct.d.toFixed(3), x, floorY + 40, 12, 700, ct.d <= (ct.m.tol || 0.035) ? AP.SIGNAL : '#ff6f61', 'center', 0.9);
        if (DEBUG) label(ctx, res.repaints ? res.repaints + ' repaints, ' + res.patched.length + ' pieces' : 'no patches', x, floorY - fh * 1.06, 12, 600, '#ffffff', 'center', 0.85, cw - 8);
      });
      label(ctx, viewName(angle), 16, Math.round(top + rowH * r) + 20, 14, 700, '#ffffff', 'left', 0.7);
    });
    K.vignette(ctx, 0.25);
    label(ctx, name, 40, 62, 44, 800, '#ffffff');
    label(ctx, M.about, 42, 92, 19, 500, pal.hi, 'left', 0.95, 1000);
    label(ctx, (M.beats === 1 ? '1 beat' : M.beats + ' beats') + ' a cycle  ·  ' + accText(M) +
      '  ·  gap ' + F.pairGap(M) + '  ·  ' + n + ' poses' + (AT.length ? ' at u = ' + AT.join(', ') : ', one cycle') + '  ·  meet ' + (meetText(M) || 'none'), 42, 117, 15, 700, AP.SIGNAL, 'left', 0.95, 1100);
    label(ctx, 'strip ' + (i + 1) + ' / ' + NAMES.length + '   pairs/' + name + '.js', W - 36, 40, 15, 600, '#ffffff', 'right', 0.6);
  }

  /* ---------------------------------------------------------------- the scene */
  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();                         // the song's timeline, kit, palettes and fonts (AP's scenes register, unused)
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');
      const F = window.FIGURE;
      await F.load();
      await F.loadPairs();
      const want = ONLY ? [ONLY] : LIST;
      const lost = want.filter((n) => !(F.moves[n] && F.moves[n].pair));
      if (lost.length) throw new Error('musicvideo-pairs: no pair move ' + lost.join(', ') + ' (pair moves: ' + F.pairList().join(', ') + ')');
      NAMES = want.length ? want : F.pairList();
      if (STRIP) { sc.duration = NAMES.length; return; }
      const T = window.AP.T;
      let j = T.bars.findIndex((x) => x >= START - 0.02);
      const barAt = (k) => (k < T.bars.length ? T.bars[k] : T.bars[T.bars.length - 1] + (k - T.bars.length + 1) * T.bar_period);
      const take = (nb) => { const t0 = barAt(j), t1 = barAt(j + nb); j += nb; return { t0, t1, beat0: beatIndexAt(T, t0) }; };
      const segs = NAMES.map((name, i) => Object.assign({ name, i }, take(ONLY ? ONLY_BARS : MOVE_BARS)));
      PROG = { names: NAMES, segs, end: segs[segs.length - 1].t1 };
      sc.duration = Math.round((PROG.end - START) * FPS) / FPS;
    },
    draw(ctx, t, frame) {
      if (STRIP) { const k = Math.max(0, Math.min(NAMES.length - 1, Math.floor(frame / FPS))); drawStrip(ctx, NAMES[k], k); return; }
      const AP = window.AP, ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame);
      const seg = PROG.segs.find((s) => ft < s.t1 - 1e-6) || PROG.segs[PROG.segs.length - 1];
      drawMove(ctx, b, seg);
    },
    info() {
      return { source: 'scenes/musicvideo-pairs.js', mode: STRIP ? 'strip' : 'reel', total: sc.duration, test: { from: STRIP ? 0 : START }, pairs: NAMES,
        segments: PROG ? PROG.segs.map((s) => ({ name: s.name, from: +s.t0.toFixed(3), to: +s.t1.toFixed(3) })) : [] };
    },
  };
})();
