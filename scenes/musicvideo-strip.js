/* scenes/musicvideo-strip.js [action-potential-lab, Claude, 2026-12-04]: REVIEW STRIPS of FIGURE's moves.
   One still per move shows its whole cycle at a glance: N poses across one cycle (u = 0, 1/N .. (N-1)/N), side view on
   the top row and three-quarter on the bottom row. Labels are on purpose: this is a review tool, not a film scene.

     index.html?scene=musicvideo-strip                       every registered move, one per second (frames 24k.. = move k)
     index.html?scene=musicvideo-strip&moves=bounce,hype     just these, in this order
       &n=10                                                 poses per row (4..12, default 8)
       &views=front,back-3q                                  the two rows' views (names in FIGURE.ANGLES or radians);
                                                             without it, each move shows its own first two `views`
       &seed=5                                               the opts.seed every pose gets (default 3)

   Under each pose: its place in the cycle as a beat count (1, 1.25 ..), a gold ring when one of the move's accents falls
   on it, and floor ticks 0.1 units apart in the figure's own floor frame, so a planted foot sits on the same tick in
   every column. SCENE.info().test.from = 0, so scripts/musicvideo/stills_at.py takes plain seconds: 0.5 = the first move, 1.5 = the
   second, and so on. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const LIST = (q.get('moves') || '').split(',').map((s) => s.trim()).filter(Boolean);
  const NREQ = Math.max(4, Math.min(12, Math.round(+q.get('n') || 8)));   // poses per row asked for (wide poses get fewer)
  const SEED = q.get('seed') !== null ? +q.get('seed') : 3;
  const VIEWS = (q.get('views') || 'side,3q').split(',').map((s) => (isFinite(+s) && s.trim() !== '' ? +s : s.trim()));
  const FPS = 24, W = 1280, H = 720;
  const PALS = ['hook1', 'hook2', 'verse2', 'hook3', 'verse3', 'finalhook', 'prehook1', 'breakdown', 'verse1', 'prehook2', 'outro', 'intro'];
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-strip: could not load ' + src));
    document.body.appendChild(s);
  });
  let NAMES = [];
  const U01 = (x) => x - Math.floor(x);
  const label = (ctx, txt, x, y, px, weight, col, align = 'left', a = 1, maxW = 0) => {
    const BP = window.BLUEPRINT;
    ctx.save(); ctx.font = BP.font(px, weight);
    if (maxW && ctx.measureText(txt).width > maxW) ctx.font = BP.font(Math.floor(px * maxW / ctx.measureText(txt).width), weight);
    ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(4,0,14,0.7)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.globalAlpha = a;
    ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
  };
  const viewName = (v) => (typeof v === 'number' ? v.toFixed(2) + ' rad' : ({ side: 'side', '3q': 'three-quarter' }[v] || v));
  const beatText = (x) => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : x.toFixed(2).replace(/0$/, ''));

  /* floor ticks in the figure's own floor frame (0.1 units apart), as the reel draws them */
  function floorTicks(ctx, F, pose, style, view, col) {
    const X = F.projector(F.view(view), F.style(style), [pose.root.x, 0, pose.root.z]);
    const x0 = Math.floor(pose.root.x * 10) / 10;
    ctx.save(); ctx.lineCap = 'round';
    for (let k = -5; k <= 5; k++) {
      const x = x0 + k * 0.1, fade = 1 - Math.abs(x - pose.root.x) / 0.55;
      if (fade <= 0) continue;
      for (const z of [-0.2, 0.2]) {
        const a = X([x, 0, z - 0.03]), c = X([x, 0, z + 0.03]), flat = Math.abs(a[1] - c[1]) < 1;
        ctx.strokeStyle = col; ctx.globalAlpha = 0.5 * fade; ctx.lineWidth = k % 5 === 0 ? 2.5 : 1.5;
        ctx.beginPath(); ctx.moveTo(a[0], a[1] + (flat ? -3 : 0)); ctx.lineTo(c[0], c[1] + (flat ? 3 : 0)); ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawStrip(ctx, name, i) {
    const F = window.FIGURE, AP = window.AP, K = AP.kit, M = F.moves[name], pal = AP.PAL[PALS[i % PALS.length]];
    K.sky(ctx, pal);
    /* fit wide poses (lying, kicking, a wall): measure the move's reach in its own floor frame over a cycle and use
       fewer, wider columns when the figures would overlap (Claude, 2026-12-04) */
    const top = 132, rowH = (H - top) / 2;
    let N = NREQ;
    if (!M.pair) {
      let lo = Infinity, hi = -Infinity;
      for (let k = 0; k < 12; k++) {
        const R = F.solve(F.pose(name, k / 12, { seed: SEED, inPlace: true }));
        for (const q of [R.pelvis, R.head, R.armL.hand, R.armR.hand, R.legL.toe, R.legR.toe, R.legL.heel, R.legR.heel, R.legL.knee, R.legR.knee]) {
          const dx = q[0] - R.pelvis[0], dz = q[2] - R.pelvis[2], d = Math.hypot(dx, dz);   // reach from the pelvis, any view
          lo = Math.min(lo, -d); hi = Math.max(hi, d);
        }
      }
      const fh0 = Math.min(rowH * 0.8, (W / N) * 1.55), need = Math.max(0.42, hi - lo) * fh0;
      if (W / N < need) {   // fewer columns, and a count that divides the beats, so the accents fall on a pose
        N--;
        while (N > 4 && (W / N < need || (M.beats > 1 && N % M.beats !== 0))) N--;
      }
    }
    const cw = W / N, fh = Math.min(rowH * 0.8, cw * 1.55);
    /* the rows: &views when given, else the move's own two best views (M.views), else side and three-quarter */
    const rows = q.get('views') ? VIEWS : (M.views && M.views.length >= 2 ? M.views.slice(0, 2) : ['side', '3q']);
    rows.slice(0, 2).forEach((angle, r) => {
      const floorY = Math.round(top + rowH * (r + 1) - 40);
      ctx.fillStyle = K.lin(ctx, 0, floorY - 46, 0, floorY + 36, [[0, K.rgba(pal.deep, 0)], [0.55, K.rgba(pal.deep, 0.6)], [1, K.rgba(pal.deep, 0.9)]]);
      ctx.fillRect(0, floorY - 46, W, 82);
      const base = r === 0 ? F.person(i * 7 + 1) : F.person(i * 7 + 4, { glass: 0 });
      const style = Object.assign({}, F.style(base), { rim: pal.hi, shade: pal.deep });
      for (let k = 0; k < N; k++) {
        const u = k / N, x = cw * (k + 0.5);
        const view = { x, y: floorY, h: fh, angle, dir: 1, tilt: r === 1 ? 0.16 : 0, follow: !!M.travel };
        const acc = M.accent.some((a) => Math.abs(U01(a) - u) < 1e-6 || Math.abs(U01(a) - u) > 1 - 1e-6);
        if (M.pair) {   // a pair move (FIGURE-PAIRS.md): both people in the cell, small enough that the pair fits it
          const pv = { x, y: floorY, h: Math.min(fh, cw / 0.95), angle, dir: 1, tilt: view.tilt };
          if (acc) { ctx.save(); ctx.translate(x, floorY); ctx.scale(1, 0.26 + 0.6 * Math.sin(pv.tilt)); ctx.strokeStyle = K.rgba(AP.SIGNAL, 0.9); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, pv.h * 0.42, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
          F.drawPair(ctx, name, u, [style, Object.assign({}, F.style(F.person(i * 7 + 9, { glass: 0 })), { rim: pal.hi, shade: pal.deep })], pv, { opts: { seed: SEED } });
          label(ctx, 'beat ' + beatText(u * M.beats + 1), x, floorY + 28, 14, 700, acc ? AP.SIGNAL : '#ffffff', 'center', acc ? 1 : 0.62);
          continue;
        }
        const pose = F.pose(name, u, { seed: SEED });
        if (acc) {
          ctx.save(); ctx.translate(x, floorY); ctx.scale(1, 0.26 + 0.6 * Math.sin(view.tilt));
          ctx.strokeStyle = K.rgba(AP.SIGNAL, 0.9); ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, fh * 0.24, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        floorTicks(ctx, F, pose, style, view, K.rgba(pal.hi, 1));
        F.draw(ctx, pose, style, view);
        label(ctx, 'beat ' + beatText(u * M.beats + 1), x, floorY + 28, 14, 700, acc ? AP.SIGNAL : '#ffffff', 'center', acc ? 1 : 0.62);
      }
      label(ctx, viewName(angle) + (M.travel ? ' (view follows)' : ''), 16, Math.round(top + rowH * r) + 20, 14, 700, '#ffffff', 'left', 0.7);
    });
    K.vignette(ctx, 0.25);
    label(ctx, name, 40, 62, 44, 800, '#ffffff');
    label(ctx, M.about, 42, 92, 19, 500, pal.hi, 'left', 0.95, 1000);
    const acc = M.accent.map((a) => beatText(U01(a) * M.beats + 1)).join(', ');
    label(ctx, (M.beats === 1 ? '1 beat' : M.beats + ' beats') + ' a cycle  ·  accents on beat ' + acc + '  ·  ' + N + ' poses, one cycle' +
      (M.travel ? '  ·  travels' : '') + (M.hold ? '  ·  hold ' + M.hold.join('-') : ''), 42, 117, 15, 700, AP.SIGNAL, 'left', 0.95, 1000);
    label(ctx, 'strip ' + (i + 1) + ' / ' + NAMES.length + (M.pair ? '   pairs/' : '   moves/') + name + '.js', W - 36, 40, 15, 600, '#ffffff', 'right', 0.6);
  }

  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();                         // the kit, palettes and fonts the reel uses (AP's scenes register, unused)
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');       // the pair moves (FIGURE-PAIRS.md)
      await window.FIGURE.load();
      await window.FIGURE.loadPairs();
      const F = window.FIGURE;
      const missing = LIST.filter((n) => !F.moves[n]);
      if (missing.length) throw new Error('musicvideo-strip: no move ' + missing.join(', ') + ' (registered: ' + F.list().join(', ') + ')');
      NAMES = LIST.length ? LIST : F.list();
      sc.duration = NAMES.length;
    },
    draw(ctx, t, frame) {
      const k = Math.max(0, Math.min(NAMES.length - 1, Math.floor(frame / FPS)));
      drawStrip(ctx, NAMES[k], k);
    },
    info() { return { source: 'scenes/musicvideo-strip.js', total: sc.duration, test: { from: 0 }, moves: NAMES }; },
  };
})();
