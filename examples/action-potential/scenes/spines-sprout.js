/* scenes/spines-sprout.js: NEW SPINES, MORE MYELIN.
   Shot 108.98-114.19 (3 bars). One living picture at dusk: a dendrite branch (cool violet, the same colour as the
   spine in ltp-synapse) reaching in from the left, and the myelinated axon that feeds it running in from the right.
     36 (tail) "...'cause it practiced that song"         messages (warm glutamate sparks) drift down and land on the old
                                                         spines, which pulse; a slow signal crawls along the thin axon
     37 "new spines sproutin' on the branches where the messages land"
                                                         from "spines", two messages land on each beat and a NEW spine
                                                         sprouts where each lands: a thin shoot, then a mushroom head
     38 "more myelin wrappin' when you practice, now it's faster on command"
                                                         an oligodendrocyte above the axon wraps one more layer of myelin
                                                         round every segment on each beat (a bright band sweeps along
                                                         it); the signal then leaps node to node, faster every time,
                                                         and lands on the branch on "faster" and "command"
   Science: new dendritic spines form with learning (Xu 2009, Yang 2009, in mice); practice adds myelin (McKenzie 2014,
   Gibson 2014; Scholz 2009 in people learning to juggle); myelinated signals jump node to node (saltatory). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- story times */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c;
    const i0 = V.beatIdx(B, b.T.sections.find((s) => s.id === 'verse2').start + 0.02) + 24;   // verse bar 6 = this shot
    const c = {
      shot0: B[i0], spines: b.cue(37, 'spines'), land: b.cue(37, 'land'), myelin: b.cue(38, 'myelin'),
      wrap: b.cue(38, "wrappin'"), faster: b.cue(38, 'faster'), command: b.cue(38, 'command'),
    };
    // new spines: two per beat from the beat after "spines" (5 beats)
    const j = V.beatIdx(B, c.spines) + 1;
    c.sprout = [];
    for (let k = 0; k < 10; k++) c.sprout.push(B[j + Math.floor(k / 2)] + (k % 2) * 0.06);
    // myelin layers: one more on each beat from the beat after "myelin"
    const m = V.beatIdx(B, c.myelin) + 1;
    c.wraps = [B[m], B[m + 1], B[m + 2], B[m + 3]];
    // signals along the axon: slow while bare-ish, then they leap; the last two land on "faster" and "command"
    c.signals = [B[i0 + 1], B[i0 + 4], B[i0 + 7], c.wraps[1], c.faster - 0.2, c.command - 0.14];
    return c;
  })());

  /* ---------------------------------------------------------------- geometry helpers */
  const bez = (P, u) => { const v = 1 - u; return [v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0], v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1]]; };
  const frame = (P, u) => { const a = bez(P, Math.max(0, u - 0.005)), z = bez(P, Math.min(1, u + 0.005)), dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy) || 1; return { p: bez(P, u), tx: dx / l, ty: dy / l, nx: dy / l, ny: -dx / l }; };
  /* a tapered tube along a cubic (widths w0 -> w1); the normal (nx, ny) points to its upper side */
  function tube(ctx, P, w0, w1, fill, rim, sway) {
    const L = [], R = [];
    for (let i = 0; i <= 28; i++) {
      const u = i / 28, f = frame(P, u), w = K.lerp(w0, w1, u) / 2, s = sway ? sway(u) : 0;
      L.push([f.p[0] + f.nx * w, f.p[1] + f.ny * w + s]); R.push([f.p[0] - f.nx * w, f.p[1] - f.ny * w + s]);
    }
    K.poly(ctx, L.concat(R.reverse())); ctx.fillStyle = fill; ctx.fill();
    if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); L.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
    return L;
  }

  /* ---------------------------------------------------------------- the setting: warm dusk light from the right */
  function space(ctx, b) {
    ctx.fillStyle = K.lin(ctx, 0, 0, W, H, [[0, '#24103a'], [0.55, '#4a1c45'], [1, '#7a2a4a']]); ctx.fillRect(0, 0, W, H);
    K.glow(ctx, 1180, 80, 520, '#ff7a5a', 0.32 + 0.12 * b.hit);
    for (let i = 0; i < 16; i++) {
      const x = K.fract(K.hash(i, 13) - b.t * 0.003 * (1 + K.hash(i, 14))) * (W + 200) - 100, y = K.hash(i, 15) * H;
      K.glow(ctx, x, y, 30 + 60 * K.hash(i, 16), i % 3 ? '#c0506a' : '#8a4ac0', 0.16 + 0.06 * b.hit);
    }
  }

  /* ---------------------------------------------------------------- the branch, its spines, the messages */
  const BR = [[-60, 540], [170, 420], [380, 350], [622, 278]];
  const SIDE = [[300, 380], [330, 292], [384, 208], [458, 128]];
  const OLD = [[BR, 0.22], [BR, 0.5], [SIDE, 0.55], [BR, 0.86]];
  const NEW = [[BR, 0.12], [BR, 0.36], [SIDE, 0.3], [BR, 0.62], [SIDE, 0.78], [BR, 0.74], [BR, 0.43], [SIDE, 0.92], [BR, 0.94], [BR, 0.29]];
  const sway = (t, k) => (u) => 4 * u * Math.sin(t * 1.5 + k);
  function spineAt(ctx, b, P, u, g, isNew, pulse, t, k) {
    if (g <= 0) return null;
    const f = frame(P, u), sw = sway(t, P === SIDE ? 1 : 0)(u);
    const wid = P === BR ? K.lerp(96, 30, u) : K.lerp(38, 14, u);
    const base = [f.p[0] + f.nx * wid * 0.42, f.p[1] + f.ny * wid * 0.42 + sw];
    const lean = 0.35 * Math.sin(k * 2.3), dx = f.nx + f.tx * lean, dy = f.ny + f.ty * lean, dl = Math.hypot(dx, dy);
    const len = (32 + 13 * K.hash(k, 3)) * K.ease.out(K.clamp(g / 0.55)) + 2 * Math.sin(t * 2 + k);
    const tip = [base[0] + dx / dl * len, base[1] + dy / dl * len];
    const head = K.ease.back(K.clamp((g - 0.4) / 0.6), 2.2) * (15 + 4 * K.hash(k, 4));
    const col = isNew ? '#9a7aff' : '#7a5ad0';
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
    if (head > 0.5) {
      K.ball(ctx, tip[0], tip[1], head * (1 + 0.15 * pulse), col, '#e8e0ff', '#24103a');
      if (pulse > 0.02) K.glow(ctx, tip[0], tip[1], 40 + 30 * pulse, b.pal.warm, 0.7 * pulse);
    }
    return tip;
  }
  function branch(ctx, b, c) {
    const t = b.t;
    // side branch first (behind), then the main branch
    tube(ctx, SIDE, 38, 14, K.lin(ctx, 0, 380, 0, 140, [[0, '#5a3aa8'], [1, '#7a5ad0']]), K.rgba('#b8d8ff', 0.6), sway(t, 1));
    tube(ctx, BR, 96, 30, K.lin(ctx, 0, 560, 0, 250, [[0, '#2e1c5e'], [0.55, '#5a3aa8'], [1, '#8a68e0']]), K.rgba('#b8d8ff', 0.7 + 0.2 * b.hit), sway(t, 0));
    // the old spines (pulse when messages land on them) and the new ones (sprout where messages land)
    OLD.forEach(([P, u], k) => { const land = K.fract((t - 0.1 * k) / 0.87); spineAt(ctx, b, P, u, 1, false, Math.exp(-land * 6) * (t < c.spines ? 1 : 0.4), t, 20 + k); });
    const tips = [];
    NEW.forEach(([P, u], k) => {
      const T = c.sprout[k], g = K.clamp((t - T) / 0.4);
      const tip = spineAt(ctx, b, P, u, g, true, Math.exp(-Math.max(0, t - T) / 0.25) * (t >= T ? 1 : 0), t, k);
      if (tip && t - T < 0.5) {
        // the bud bursts out with a small spray of light
        const e = (t - T) / 0.5;
        for (let i = 0; i < 6; i++) { const a = i / 6 * K.TAU + k; K.dot(ctx, tip[0] + Math.cos(a) * 30 * e, tip[1] + Math.sin(a) * 30 * e, 4, '#fff2c0', 1 - e); }
      }
      tips.push(tip);
    });
    // the messages: warm sparks falling onto where each new spine will sprout, landing on its beat
    NEW.forEach(([P, u], k) => {
      const T = c.sprout[k], a = t - (T - 0.55);
      if (a < 0 || a > 0.6) return;
      const f = frame(P, u), tx = f.p[0] + f.nx * 30, ty = f.p[1] + f.ny * 30, e = K.ease.in(Math.min(1, a / 0.55));
      const x = K.lerp(tx - 60 + 120 * K.hash(k, 7), tx, e), y = K.lerp(-20, ty, e);
      K.glow(ctx, x, y, 34, b.pal.warm, 0.7 * (1 - K.seg(a, 0.55, 0.6)));
      K.dot(ctx, x, y, 9, '#fff0c8', 1 - K.seg(a, 0.55, 0.6));
    });
    // a soft drizzle of messages onto the old spines (the song it practised)
    for (let i = 0; i < 10; i++) {
      const u = K.fract(t * 0.55 + K.hash(i, 30)), x = 60 + K.hash(i, 31) * 520, y = -10 + u * (300 + 120 * K.hash(i, 32));
      K.dot(ctx, x, y, 5, b.pal.warm, 0.55 * Math.sin(Math.PI * u));
    }
  }

  /* ---------------------------------------------------------------- the axon, its myelin and the oligodendrocyte */
  const AX = [[1330, 300], [1100, 250], [860, 210], [640, 262]];
  const SEG = [[0.04, 0.22], [0.27, 0.45], [0.5, 0.68], [0.73, 0.9]];
  const NODES = [0, 0.245, 0.475, 0.705, 0.93, 1.0];
  const OLIGO = [985, 92];
  function axon(ctx, b, c) {
    const t = b.t;
    const layers = 1 + c.wraps.reduce((s, T) => s + K.smooth((t - T) / 0.3), 0);
    // the bare axon core
    tube(ctx, AX, 16, 14, '#d89ac8', null);
    // the oligodendrocyte: its arms reach down to every segment; it brightens as it wraps
    const busy = c.wraps.reduce((m, T) => Math.max(m, K.bump(t, T + 0.12, 0.25)), 0);
    ctx.lineCap = 'round';
    SEG.forEach(([a, z], k) => {
      const m = bez(AX, (a + z) / 2), arm = [K.lerp(OLIGO[0], m[0], 0.5) + 10 * Math.sin(t * 1.2 + k), K.lerp(OLIGO[1], m[1], 0.5) - 20];
      ctx.strokeStyle = K.mix('#e8b0c8', '#fff0e0', busy); ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(OLIGO[0], OLIGO[1]); ctx.quadraticCurveTo(arm[0], arm[1], m[0], m[1] - 10); ctx.stroke();
    });
    K.glow(ctx, OLIGO[0], OLIGO[1], 70 + 40 * busy, '#ffc8d8', 0.4 + 0.4 * busy);
    K.ball(ctx, OLIGO[0], OLIGO[1], 26, '#f0a8c8', '#fff4f8', '#5a2050');
    // the myelin segments: thicker with every layer; each new layer sweeps along them as a bright band
    SEG.forEach(([a, z], k) => {
      const th = 12 + 7 * layers;
      const pts = [];
      for (let i = 0; i <= 12; i++) pts.push(bez(AX, K.lerp(a, z, i / 12)));
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#7a3a6a'; ctx.lineWidth = th + 16 + 4; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1] + 2) : ctx.moveTo(p[0], p[1] + 2))); ctx.stroke();
      ctx.strokeStyle = K.lin(ctx, 0, pts[0][1] - 30, 0, pts[0][1] + 30, [[0, '#fff2e4'], [0.5, '#f8c8c0'], [1, '#d88a9a']]);
      ctx.lineWidth = th + 16; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      // the wraps, seen as layer lines along its edges
      const n = Math.floor(layers + 0.5);
      for (let l = 0; l < n; l++) {
        const off = (th + 16) / 2 - 4 - l * 5;
        if (off < 4) break;
        ctx.strokeStyle = 'rgba(160,70,100,0.4)'; ctx.lineWidth = 1.6;
        for (const sgn of [1, -1]) {
          ctx.beginPath();
          pts.forEach((p, i) => { const f = frame(AX, K.lerp(a, z, i / 12)); const x = p[0] + f.nx * off * sgn, y = p[1] + f.ny * off * sgn; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
          ctx.stroke();
        }
      }
      ctx.restore();
      c.wraps.forEach((T, j) => {
        const e = (t - T) / 0.36; if (e < 0 || e > 1) return;
        const u = K.lerp(a, z, e), f = frame(AX, u), r = (th + 16) / 2 + 4;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        ctx.strokeStyle = K.rgba('#fff6d8', 0.9 * Math.sin(Math.PI * e)); ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(f.p[0] + f.nx * r + f.tx * 8, f.p[1] + f.ny * r + f.ty * 8); ctx.lineTo(f.p[0] - f.nx * r - f.tx * 8, f.p[1] - f.ny * r - f.ty * 8); ctx.stroke();
        ctx.restore();
      });
    });
    // the nodes between the segments: bare axon, a teal-gold ring where the signal re-fires
    NODES.slice(1, 5).forEach((u) => { const p = bez(AX, u); ctx.fillStyle = '#5a2a5a'; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, K.TAU); ctx.fill(); });
    // the terminal on the branch tip
    const end = bez(AX, 1);
    K.ball(ctx, end[0] - 6, end[1] + 6, 24, '#d8628a', '#ffe0ea', '#3a1030');
    return layers;
  }
  /* the signals along the axon: a slow crawl while it is thin, node-to-node leaps once it is wrapped */
  function signals(ctx, b, c, layers) {
    const t = b.t;
    c.signals.forEach((T, j) => {
      const a = t - T; if (a < 0 || a > 1.6) return;
      const lay = 1 + c.wraps.reduce((s, x) => s + (T >= x - 0.05 ? 1 : 0), 0);
      const fast = lay >= 3;
      const dur = fast ? (lay >= 4 ? 0.22 : 0.32) : 1.2;
      const u = a / dur;
      if (u > 1.2) return;
      if (!fast) {
        const p = bez(AX, Math.min(1, u));
        K.glow(ctx, p[0], p[1], 46, GOLD, 0.6 * (1 - K.seg(u, 1, 1.2)));
        K.dot(ctx, p[0], p[1], 11, '#fff2c0', 0.9 * (1 - K.seg(u, 1, 1.2)));
      } else {
        // leap node to node: the light sits on a node, then arcs to the next
        const n = NODES.length - 1, x = Math.min(n - 0.001, u * n), i = Math.floor(x), f = x - i;
        const p0 = bez(AX, NODES[i]), p1 = bez(AX, NODES[i + 1]);
        const arc = [];
        for (let q = 0; q <= 10; q++) { const v = q / 10 * Math.min(1, f * 1.6); const pp = V2(p0, p1, v); arc.push([pp[0], pp[1] - 40 * Math.sin(Math.PI * v)]); }
        if (arc.length > 1) { const hd = arc[arc.length - 1]; K.glow(ctx, hd[0], hd[1], 50, GOLD, 0.8 * (1 - K.seg(u, 1, 1.2))); K.dot(ctx, hd[0], hd[1], 14, '#fff6d0', 1 - K.seg(u, 1, 1.2)); }
        if (arc.length > 1) K.trace(ctx, arc, { col: GOLD, glow: '#ffb020', blur: 22, width: 7, alpha: 0.9 * (1 - K.seg(u, 1, 1.2)), core: '#fff6d0' });
        for (let k = 0; k <= i; k++) { const pk = bez(AX, NODES[k]); K.glow(ctx, pk[0], pk[1], 40, GOLD, 0.5 * Math.exp(-(a - k / n * dur) / 0.12)); }
        if (u >= 1) { const e = bez(AX, 1); K.glow(ctx, e[0], e[1], 120, GOLD, 0.9 * (1 - K.seg(u, 1, 1.2))); }
      }
    });
  }
  const V2 = (a, z, u) => [K.lerp(a[0], z[0], u), K.lerp(a[1], z[1], u)];

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['spines-sprout'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      space(ctx, b);
      K.field(ctx, { seed: 37, n: 30, t, vx: -8, vy: 6, col: '#ffd0e0', alpha: 0.3, size: [0.7, 2], wobble: 10 });
      // other dendrites out of focus behind (depth, slow drift)
      const dd = t * 3;
      [[[-80, 140], [300, 60], [700, 150], [980, 40], 44, '#3a1a5e'], [[520, 760], [700, 560], [1000, 600], [1360, 470], 60, '#3d1752'], [[1360, 640], [1100, 520], [980, 380], [1060, 320], 30, '#45195a']].forEach((Q, i) => {
        const P = Q.slice(0, 4).map(([x, y]) => [x - dd * 0.3, y + 6 * Math.sin(t * 0.6 + i)]);
        ctx.globalAlpha = 0.75; tube(ctx, P, Q[4], Q[4] * 0.45, Q[5], K.rgba('#8a6ac0', 0.25)); ctx.globalAlpha = 1;
      });
      const layers = axon(ctx, b, c);
      branch(ctx, b, c);
      signals(ctx, b, c, layers);
      K.vignette(ctx, 0.5);
    },
  };
})();
