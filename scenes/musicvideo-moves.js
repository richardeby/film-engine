/* scenes/musicvideo-moves.js [action-potential-lab, 2026-12-04]: the REVIEW REEL of FIGURE's moves (scenes/musicvideo/).
   Not a film scene: labels are on purpose. It plays on the "Action Potential" beat grid from hook 1's first downbeat
   (film time START), so every move locks to the song's real beats; render it with the song (render_film.py --from).

     index.html?scene=musicvideo-moves                 the reel: a 4-bar grid of every move, then each move for 2 bars,
                                                       side view (left) and three-quarter (right)
     index.html?scene=musicvideo-moves&move=clap       one move alone, 4 bars (how to test a new move: FIGURE.md)
     index.html?scene=musicvideo-moves&catalog=1       the whole library: every move at once, then pages of 12 (&page=N)
     index.html?scene=musicvideo-moves&moves=a,b,c     a batch reel: a grid of just these moves, then each for 2 bars
                                                       (one still per move's whole cycle: scenes/musicvideo-strip.js)
       &views=front,back-3q                            which two views (names in FIGURE.ANGLES or radians)
       &debug=1                                        bones and joints over the figures

   Every move FIGURE knows is in the reel: the core ones in ORDER first, then any other registered move, in the order
   moves/index.js lists them. The floor ticks under each figure are 0.1 units apart in its own floor frame (planted feet
   must stay put against them); a gold ring under a figure marks each of the move's accents as it lands.
   SCENE.info().test.from = START, so scripts/musicvideo/stills_at.py and scripts/musicvideo/check_frames.py take film times. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const ONLY = q.get('move'), DEBUG = q.get('debug') === '1';
  const CATALOG = q.get('catalog') === '1', PAGE = Math.max(4, Math.min(20, +q.get('page') || 12));
  const VIEWS = (q.get('views') || 'side,3q').split(',').map((s) => (isFinite(+s) && s.trim() !== '' ? +s : s.trim()));
  const FPS = 24, W = 1280, H = 720;
  const START = 363 / 24;                    // hook 1's first downbeat (15.124 s), on a frame
  const GRID_BARS = 4, MOVE_BARS = 2, ONLY_BARS = 4;
  const ORDER = ['idle', 'walk', 'run', 'cheer', 'freeze', 'flinch', 'stepaside', 'deadlift', 'juggle', 'write', 'guitar', 'curls', 'hammer', 'bow', 'clap'];
  /* the look on the left: the rig each move came from (FIGURE.LOOKS); the right figure is a varied person */
  const LEFT = { idle: 'street', walk: 'walker', run: 'runner', cheer: 'street', freeze: 'walker', flinch: 'striker', stepaside: 'street', deadlift: 'lifter', juggle: 'juggler', write: 'writer', guitar: 'guitarist', curls: 'curler', hammer: 'striker', bow: 'archer', clap: 'juggler' };
  const PALS = ['hook1', 'hook2', 'verse2', 'hook3', 'verse3', 'finalhook', 'prehook1', 'breakdown', 'verse1', 'prehook2', 'outro', 'intro'];
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-moves: could not load ' + src));
    document.body.appendChild(s);
  });
  let PROG = null;

  /* ---------------------------------------------------------------- helpers */
  const beatIndexAt = (T, t) => { let i = 0; while (i + 1 < T.beats.length && T.beats[i + 1] <= t + 0.02) i++; return i; };
  /* the move's phase, counted from the segment's first downbeat (so each segment starts its moves at u = 0) */
  const phaseOf = (F, b, name, seg) => (F.beatPos(b) - seg.beat0) / F.moves[name].beats;
  const label = (ctx, txt, x, y, px, weight, col, align = 'left', a = 1, maxW = 0) => {
    const BP = window.BLUEPRINT;
    ctx.save(); ctx.font = BP.font(px, weight);
    if (maxW && ctx.measureText(txt).width > maxW) ctx.font = BP.font(Math.floor(px * maxW / ctx.measureText(txt).width), weight);
    ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(4,0,14,0.7)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2; ctx.globalAlpha = a;
    ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore();
  };
  const beatsWord = (n) => (n === 1 ? '1 beat' : n + ' beats');
  const accentText = (M) => {
    const bs = M.accent.map((a) => Math.round(a * M.beats * 100) / 100 + 1);
    return (bs.length > 1 ? 'hits on beats ' : 'hit on beat ') + bs.join(', ') + ' of the cycle';
  };

  /* the stage: the palette's sky, a lit floor plane, light pooling under the figures, drifting motes */
  function stage(ctx, b, pal, spots, floorY) {
    const K = window.AP.kit;
    K.sky(ctx, pal);
    for (const s of spots) K.glow(ctx, s.x, s.y - s.h * 0.45, s.h * 1.05, pal.glow, 0.22 + 0.16 * b.hit);
    ctx.fillStyle = K.lin(ctx, 0, floorY - 70, 0, H, [[0, K.rgba(pal.deep, 0)], [0.25, K.rgba(pal.deep, 0.55)], [1, K.rgba(pal.deep, 0.92)]]);
    ctx.fillRect(0, floorY - 70, W, H - floorY + 70);
    ctx.fillStyle = K.rgba(pal.hi, 0.1); ctx.fillRect(0, floorY - 70, W, 1.5);
    for (const s of spots) {
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(s.x, s.y); ctx.scale(1, s.flat || 0.2);
      ctx.fillStyle = K.rad(ctx, 0, 0, 0, s.h * 0.62, [[0, K.rgba(pal.glow, 0.28 + 0.12 * b.hit)], [1, K.rgba(pal.glow, 0)]]);
      ctx.fillRect(-s.h, -s.h, 2 * s.h, 2 * s.h); ctx.restore();
    }
    K.field(ctx, { seed: 501, n: 36, t: b.t, x0: 0, y0: 40, w: W, h: 560, vx: 8, vy: -10, col: pal.hi, alpha: 0.32, size: [0.8, 2.2], wobble: 14 });
  }
  /* floor ticks in the figure's own floor frame (0.1 units apart), so a planted foot can be checked against them */
  function floorTicks(ctx, F, pose, style, view, col) {
    const X = F.projector(F.view(view), F.style(style), [pose.root.x, 0, pose.root.z]);
    const x0 = Math.floor(pose.root.x * 10) / 10;
    ctx.save(); ctx.lineCap = 'round';
    for (let k = -7; k <= 7; k++) {
      const x = x0 + k * 0.1, fade = 1 - Math.abs(x - pose.root.x) / 0.75;
      if (fade <= 0) continue;
      for (const z of [-0.2, 0.2]) {
        const a = X([x, 0, z - 0.03]), c = X([x, 0, z + 0.03]);
        ctx.strokeStyle = col; ctx.globalAlpha = 0.55 * fade; ctx.lineWidth = k % 5 === 0 ? 3 : 2;
        ctx.beginPath(); ctx.moveTo(a[0], a[1] + (Math.abs(a[1] - c[1]) < 1 ? -3 : 0)); ctx.lineTo(c[0], c[1] + (Math.abs(a[1] - c[1]) < 1 ? 3 : 0)); ctx.stroke();
      }
    }
    ctx.restore();
  }
  /* a gold ring on the floor under the figure for each accent of the move, as it lands */
  function accents(ctx, F, M, ph, b, view, x, y, h) {
    const K = window.AP.kit, period = b.T.beat_period;
    for (const a of M.accent) {
      const since = U01(ph - a) * M.beats * period;
      if (since > 0.4) continue;
      const e = since / 0.4;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.24 + 0.6 * Math.sin(F.view(view).tilt || 0));
      ctx.strokeStyle = K.rgba(window.AP.SIGNAL, 0.85 * (1 - e)); ctx.lineWidth = 5 * (1 - e) + 1.5;
      ctx.beginPath(); ctx.arc(0, 0, h * (0.16 + 0.3 * K.ease.out(e)), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }
  const U01 = (x) => x - Math.floor(x);
  /* the cycle bar: progress through the move's cycle, its accents as ticks that flash as they pass */
  function cycleBar(ctx, M, ph, x, y, w) {
    const K = window.AP.kit, u = U01(ph);
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; K.rr(ctx, x, y, w, 8, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; K.rr(ctx, x, y, Math.max(8, w * u), 8, 4); ctx.fill();
    for (const a of M.accent) {
      const since = U01(u - a), lit = Math.exp(-since * M.beats * 3);
      ctx.fillStyle = K.mix('#8a7a40', window.AP.SIGNAL, lit);
      ctx.beginPath(); ctx.arc(x + w * a + (a === 0 ? 4 : 0), y + 4, 6 + 4 * lit, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  /* the bar's beats as four dots (the downbeat larger), lit on the beat */
  function beatDots(ctx, b, x, y) {
    const K = window.AP.kit;
    for (let k = 0; k < 4; k++) {
      const on = k === b.beat.n, r = (k === 0 ? 9 : 7) + (on ? 4 * b.beat.kick : 0);
      ctx.fillStyle = on ? K.mix('#ffffff', window.AP.SIGNAL, 0.6) : 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.arc(x + k * 30, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  /* a figure with its rim and shade taken from the stage's light */
  const lit = (F, style, pal) => Object.assign({}, F.style(style), { rim: pal.hi, shade: pal.deep });

  /* ---------------------------------------------------------------- one move, two views */
  function drawMove(ctx, b, seg) {
    const F = window.FIGURE, AP = window.AP, M = F.moves[seg.name], pal = AP.PAL[PALS[seg.i % PALS.length]];
    const ph = phaseOf(F, b, seg.name, seg);
    const travels = !!M.travel;
    const FLOOR = 606, HGT = 352;
    /* the two views: &views when given, else the move's own first two (M.views), else side and three-quarter */
    const VV = q.get('views') ? VIEWS : (M.views && M.views.length >= 2 ? M.views.slice(0, 2) : ['side', '3q']);
    const views = [
      { x: 330, y: FLOOR, h: HGT, angle: VV[0], dir: 1, follow: travels },
      { x: 930, y: FLOOR, h: HGT, angle: VV[1] || '3q', dir: seg.i % 2 ? -1 : 1, tilt: 0.16, follow: travels },
    ];
    stage(ctx, b, pal, views.map((v) => ({ x: v.x, y: v.y, h: v.h })), FLOOR);
    const styles = [lit(F, LEFT[seg.name] || F.person(seg.i * 13 + 1), pal), lit(F, F.person(seg.i * 7 + 4, { glass: 0 }), pal)];
    views.forEach((v, k) => {
      if (M.pair) {   // a pair move (FIGURE-PAIRS.md): two people, one camera; side-on shows the gap
        const pv = { x: v.x, y: v.y, h: v.h * 0.94, angle: k ? '3q' : 'side', dir: 1, tilt: v.tilt || 0 };
        accents(ctx, F, M, ph, b, pv, pv.x, pv.y, pv.h);
        F.drawPair(ctx, seg.name, ph, [styles[k], lit(F, F.person(seg.i * 11 + k + 7, { glass: 0 }), pal)], pv, { opts: { seed: k * 3 + seg.i }, debug: DEBUG });
        label(ctx, k ? 'three-quarter' : 'side-on', v.x, 668, 20, 700, '#ffffff', 'center', 0.78);
        return;
      }
      const pose = F.pose(seg.name, ph, { seed: k * 3 + seg.i });
      floorTicks(ctx, F, pose, styles[k], v, AP.kit.rgba(pal.hi, 1));
      accents(ctx, F, M, ph, b, v, v.x, v.y, v.h);
      F.draw(ctx, pose, styles[k], v);
      if (DEBUG) F.debug(ctx, pose, styles[k], v);
      const vn = typeof v.angle === 'number' ? v.angle.toFixed(2) + ' rad' : ({ side: 'side', '3q': 'three-quarter', 'three-quarter': 'three-quarter' }[v.angle] || v.angle);
      label(ctx, vn + (v.dir < 0 ? ' (facing left)' : ''), v.x, 668, 20, 700, '#ffffff', 'center', 0.78);
    });
    AP.kit.vignette(ctx, 0.35);
    // the header: the move's name, what it does, its beat spec, the cycle bar
    label(ctx, seg.name, 48, 84, 58, 800, '#ffffff');
    label(ctx, M.about, 50, 118, 22, 500, pal.hi, 'left', 0.95, 900);
    label(ctx, beatsWord(M.beats) + ' a cycle  ·  ' + accentText(M) + (travels ? '  ·  travels (view follows)' : '') + (M.hold ? '  ·  hold ' + M.hold.join('-') : ''), 50, 148, 18, 700, AP.SIGNAL, 'left', 0.95, 900);
    cycleBar(ctx, M, ph, 50, 164, 320);
    // top right: the bar's beats, which move of how many
    beatDots(ctx, b, W - 152, 64);
    label(ctx, (ONLY ? 'FIGURE.moves.' + seg.name : 'move ' + (seg.i + 1) + ' / ' + PROG.names.length) + (M.pair ? '   pairs/' : '   moves/') + seg.name + '.js', W - 48, 104, 16, 600, '#ffffff', 'right', 0.6);
  }

  /* ---------------------------------------------------------------- every move at once */
  function drawGrid(ctx, b, seg) {
    const F = window.FIGURE, AP = window.AP, K = AP.kit, pal = AP.PAL.finalhook;
    const n = seg.names.length, cols = Math.max(1, Math.round(Math.sqrt(n * 1.7))), rows = Math.ceil(n / cols);
    const top = 96, cw = W / cols, ch = (H - top - 8) / rows, fh = Math.min(ch * 0.68, cw * 0.95);
    /* i: the move's index in the whole library (looks and seeds stay distinct across catalog pages); j: its cell */
    const cells = seg.names.map((name, j) => ({ name, i: (seg.first || 0) + j, x: cw * (j % cols + 0.5), y: top + ch * (Math.floor(j / cols) + 1) - 34 }));
    stage(ctx, b, pal, cells.map((c) => ({ x: c.x, y: c.y, h: fh * 0.9, flat: 0.16 })), H);
    const ANG = ['3q', 'side', 'front'];
    cells.forEach((c) => {
      const M = F.moves[c.name], ph = phaseOf(F, b, c.name, seg);
      const view = { x: c.x, y: c.y, h: fh, angle: (M.views && M.views[0]) || ANG[c.i % 3], dir: c.i % 2 ? -1 : 1, tilt: 0.12, follow: !!M.travel };
      const st = lit(F, c.i % 5 === 0 ? Object.assign(F.person(c.i * 5 + 2), { glass: { brain: '#e682b4' } }) : F.person(c.i * 5 + 2), pal);
      accents(ctx, F, M, ph, b, view, c.x, c.y, fh);
      if (M.pair) F.drawPair(ctx, c.name, ph, [st, lit(F, F.person(c.i * 5 + 3, { glass: 0 }), pal)], Object.assign({}, view, { h: fh * 0.75, angle: 'side', dir: 1 }), { opts: { seed: c.i } });
      else F.draw(ctx, F.pose(c.name, ph, { seed: c.i }), st, view);
      label(ctx, c.name, c.x, c.y + 28, Math.min(19, Math.round(cw / 6)), 800, '#ffffff', 'center', 0.92, cw - 8);
    });
    K.vignette(ctx, 0.3);
    label(ctx, seg.label || ('FIGURE  ·  ' + n + ' moves  ·  one rig, any view'), 48, 52, 32, 800, '#ffffff');
    label(ctx, 'scenes/musicvideo/figure.js  ·  review reel  ·  locked to the song\'s beat grid', 50, 80, 17, 600, pal.hi, 'left', 0.85);
    beatDots(ctx, b, W - 152, 44);
  }

  /* ---------------------------------------------------------------- the scene */
  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();                         // the song's timeline, kit and palettes (AP's scenes register, unused)
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');       // the pair moves (FIGURE-PAIRS.md)
      await window.FIGURE.load();
      await window.FIGURE.loadPairs();
      const F = window.FIGURE, T = window.AP.T;
      if (ONLY && !F.moves[ONLY]) throw new Error('musicvideo-moves: no move "' + ONLY + '" (registered: ' + F.list().join(', ') + ')');
      // &moves=a,b,c (Claude, 2026-12-04): a batch reel of just these moves, in this order (the grid shows only them)
      const LIST = (q.get('moves') || '').split(',').map((s) => s.trim()).filter(Boolean);
      const lost = LIST.filter((n) => !F.moves[n]);
      if (lost.length) throw new Error('musicvideo-moves: no move ' + lost.join(', ') + ' (registered: ' + F.list().join(', ') + ')');
      const names = ONLY ? [ONLY] : LIST.length ? LIST : ORDER.filter((n) => F.moves[n]).concat(F.list().filter((n) => !ORDER.includes(n)));
      let j = T.bars.findIndex((x) => x >= START - 0.02);
      const barAt = (k) => (k < T.bars.length ? T.bars[k] : T.bars[T.bars.length - 1] + (k - T.bars.length + 1) * T.bar_period);
      const take = (nb) => { const t0 = barAt(j), t1 = barAt(j + nb); j += nb; return { t0, t1, beat0: beatIndexAt(T, t0) }; };
      const segs = [];
      if (CATALOG) {
        /* &catalog=1 (Claude, 2026-12-04): every move at once, then pages of PAGE moves, 2 bars each: the whole
           library in about a minute */
        segs.push(Object.assign({ kind: 'grid', names, label: 'FIGURE  ·  ' + names.length + ' moves  ·  one rig, any view' }, take(GRID_BARS)));
        for (let k = 0; k < names.length; k += PAGE) {
          const page = names.slice(k, k + PAGE);
          segs.push(Object.assign({ kind: 'grid', names: page, first: k, label: 'moves ' + (k + 1) + '-' + (k + page.length) + ' of ' + names.length }, take(2)));
        }
      } else {
        if (!ONLY) segs.push(Object.assign({ kind: 'grid', names }, take(GRID_BARS)));
        names.forEach((name, i) => segs.push(Object.assign({ kind: 'move', name, i: ONLY ? ORDER.indexOf(name) >= 0 ? ORDER.indexOf(name) : 0 : i }, take(ONLY ? ONLY_BARS : MOVE_BARS))));
      }
      PROG = { names, segs, end: segs[segs.length - 1].t1 };
      sc.duration = Math.round((PROG.end - START) * FPS) / FPS;
    },
    draw(ctx, t, frame) {
      const AP = window.AP, ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame);
      const seg = PROG.segs.find((s) => ft < s.t1 - 1e-6) || PROG.segs[PROG.segs.length - 1];
      if (seg.kind === 'grid') drawGrid(ctx, b, seg); else drawMove(ctx, b, seg);
    },
    info() {
      return { source: 'scenes/musicvideo-moves.js', total: sc.duration, test: { from: START }, moves: PROG ? PROG.names : [],
        segments: PROG ? PROG.segs.map((s) => ({ kind: s.kind, name: s.name || null, from: +s.t0.toFixed(3), to: +s.t1.toFixed(3) })) : [] };
    },
  };
})();
