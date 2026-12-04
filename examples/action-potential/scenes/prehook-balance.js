/* scenes/prehook-balance.js: GO AGAINST WHOA, BALANCED ON THE LINE.
   Pre-hooks 1 and 2 (lines 25-26 at 70.74-77.69, lines 47-48 at 128.09-135.04), two shots each (plan.js v):
   'split' "Glutamate says go (go!), GABA says whoa (whoa!),"
       the frame splits warm (left) against cool (right). A glutamate molecule (warm, ball and stick: five carbons, two
       acid groups, an amine) and a GABA molecule (cool: four carbons, one acid group, an amine at the far end) sit in
       their halves. "Glutamate": it brightens; the heard "go!": it surges, warm rays burst and the warm side's signals
       race. "GABA": it brightens; the heard "whoa!": a cool ripple rolls out and the cool side's drift slows to a hover.
   'line'  "balance on the line, that's the way the signals flow (fire!)"
       one gold line across the frame (the threshold); a signal balances on it, nudged by warm pushes from the left and
       cool pushes from the right on alternate beats. Pulses flow along the line, faster as the riser builds; on the
       heard "fire!" the signal races to the end and a gold spike shoots up toward the "FIRE!" ad-lib; then "Action po-"
       whips everything sideways into the hook (the skeleton's zap cut follows).
   Pre-hook 2 is the night version from another angle: the split runs on a diagonal with the molecules larger and
   closer, and the line is tilted, seen from below. Facts: glutamate is the main excitatory ("go") transmitter, GABA the
   main inhibitory ("stop") one. No text: the names, "go!", "whoa!" and "fire!" are the skeleton's.
   The words sit in the centre (the lyric zone): the subjects keep to the bottom corners, the edges and the line. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL;
  const onFrame = (s) => Math.round(s * 24) / 24;

  /* ---------------------------------------------------------------- the two molecules (ball and stick, bond = 1) */
  const GLU = {
    atoms: [['C', 0, 0], ['O', -0.8, -0.62], ['O', -0.8, 0.62], ['C', 1, -0.55], ['N', 1, -1.62], ['C', 2, 0], ['C', 3, -0.55], ['C', 4, 0], ['O', 4.8, -0.62], ['O', 4.8, 0.62]],
    bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1], [3, 5, 1], [5, 6, 1], [6, 7, 1], [7, 8, 2], [7, 9, 1]], cx: 2, cy: -0.3,
  };
  const GABA = {
    atoms: [['N', 0, 0], ['C', 1, -0.55], ['C', 2, 0], ['C', 3, -0.55], ['C', 4, 0], ['O', 4.8, -0.62], ['O', 4.8, 0.62]],
    bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 2], [4, 6, 1]], cx: 2.4, cy: -0.15,
  };
  function molecule(ctx, M, x, y, unit, rot, cols, glow, stretch) {
    const P = M.atoms.map(([, ax, ay]) => {
      const lx = (ax - M.cx) * unit * (1 + stretch), ly = (ay - M.cy) * unit;
      return [x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)];
    });
    if (glow > 0.01) K.glow(ctx, x, y, unit * 4.2, cols.C, 0.55 * glow);
    ctx.save(); ctx.lineCap = 'round';
    for (const [a, z, n] of M.bonds) {
      const [x0, y0] = P[a], [x1, y1] = P[z], L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
      const offs = n === 2 ? [-0.13, 0.13] : [0];
      for (const o of offs) {
        ctx.strokeStyle = 'rgba(10,0,25,0.55)'; ctx.lineWidth = unit * 0.3;
        ctx.beginPath(); ctx.moveTo(x0 + nx * o * unit, y0 + ny * o * unit); ctx.lineTo(x1 + nx * o * unit, y1 + ny * o * unit); ctx.stroke();
        ctx.strokeStyle = cols.bond; ctx.lineWidth = unit * 0.17;
        ctx.beginPath(); ctx.moveTo(x0 + nx * o * unit, y0 + ny * o * unit); ctx.lineTo(x1 + nx * o * unit, y1 + ny * o * unit); ctx.stroke();
      }
    }
    ctx.restore();
    M.atoms.forEach(([el], i) => {
      const r = unit * (el === 'C' ? 0.42 : el === 'O' ? 0.37 : 0.39);
      K.ball(ctx, P[i][0] + 3, P[i][1] + 5, r, '#12031c', '#12031c');     // shadow
      K.ball(ctx, P[i][0], P[i][1], r, cols[el], cols.hi);
    });
  }

  /* ---------------------------------------------------------------- times: per pre-hook, from its own sung words */
  const CACHE = {};
  function cues(b) {
    const two = b.section.id === 'prehook2' || b.t > 100;
    const key = two ? 2 : 1;
    if (CACHE[key]) return CACHE[key];
    const l1 = two ? 47 : 25, l2 = two ? 48 : 26, hook = two ? 49 : 27;
    const ad = (li, w) => { const a = b.T.adlibs.find((x) => x.line === li && x.w.toLowerCase().replace(/[^a-z]/g, '') === w); return a ? onFrame(a.start) : null; };
    const S = b.T.sections.find((s) => s.id === (two ? 'prehook2' : 'prehook1'));
    const c = {
      two, start: S.start, end: S.end,
      glu: onFrame(b.cue(l1, 'Glutamate')), gaba: onFrame(b.cue(l1, 'GABA')),
      go: ad(l1, 'go') || onFrame(b.cue(l1, 'go')), whoa: ad(l1, 'whoa') || onFrame(b.cue(l1, 'whoa')),
      balance: onFrame(b.cue(l2, 'balance')), line: onFrame(b.cue(l2, 'line')), signals: onFrame(b.cue(l2, 'signals')),
      flow: onFrame(b.cue(l2, 'flow')), fire: ad(l2, 'fire') || onFrame(b.cue(l2, 'flow', 'end')),
      action: onFrame(b.cue(hook, 'Action')),
    };
    c.splitEnd = b.T.bars.find((x) => x > c.start + 3);
    return (CACHE[key] = c);
  }

  /* the integral of a speed that ramps linearly from v0 to v1 between a and z (a pure function of t) */
  const ramp = (t, a, z) => (t <= a ? 0 : t >= z ? (z - a) / 2 + (t - z) : (t - a) * (t - a) / (2 * (z - a)));
  const flowOf = (t, v0, v1, a, z) => v0 * t + (v1 - v0) * ramp(t, a, z);

  function colsFor(pal, warm) {
    return warm
      ? { C: pal.warm, O: '#ff3d5a', N: '#fff0e0', hi: '#fff1dc', bond: '#ffd9c0' }
      : { C: pal.cool, O: '#8a7bff', N: '#eaf6ff', hi: '#e8f6ff', bond: '#cfe9ff' };
  }

  /* ---------------------------------------------------------------- the two halves (shared by both shots) */
  function halves(ctx, b, c, dim) {
    const pal = b.pal, t = b.t;
    K.sky(ctx, pal);
    if (c.two) K.field(ctx, { seed: 77, n: 90, t, vx: -1.5, vy: 0, col: '#f0f4ff', alpha: 0.55, size: [0.4, 1.3], wobble: 1 });
    // the warm side (left) and the cool side (right): soft blends that meet in the middle (diagonal at night)
    const ax = c.two ? 0.62 : 0, dx = Math.cos(ax), dy = -Math.sin(ax);
    const x0 = 640 - dx * 700, y0 = 360 - dy * 700, x1 = 640 + dx * 700, y1 = 360 + dy * 700;
    const goF = c.go ? Math.exp(-Math.max(0, t - c.go) / 0.5) * (t >= c.go ? 1 : 0) : 0;
    const whoaF = c.whoa ? Math.exp(-Math.max(0, t - c.whoa) / 0.7) * (t >= c.whoa ? 1 : 0) : 0;
    const wA = (0.55 + 0.25 * goF + 0.12 * b.hit) * dim, cA = (0.5 + 0.25 * whoaF + 0.08 * b.hit) * dim;
    ctx.fillStyle = K.lin(ctx, x0, y0, x1, y1, [[0, K.rgba(pal.warm, wA)], [0.42, K.rgba(pal.warm, wA * 0.35)], [0.5, K.rgba(pal.warm, 0)], [1, K.rgba(pal.warm, 0)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = K.lin(ctx, x0, y0, x1, y1, [[0, K.rgba(pal.cool, 0)], [0.5, K.rgba(pal.cool, 0)], [0.58, K.rgba(pal.cool, cA * 0.35)], [1, K.rgba(pal.cool, cA)]]);
    ctx.fillRect(0, 0, W, H);
    // big soft forms in each half (depth): warm suns low left, cool moons high right
    K.glow(ctx, c.two ? 90 : 120, c.two ? 700 : 620, 420, pal.warm, 0.35 * dim + 0.3 * goF);
    K.glow(ctx, c.two ? 1210 : 1160, c.two ? 60 : 110, 420, pal.cool, 0.3 * dim + 0.3 * whoaF);
    if (c.two) {
      // the night pre-hook's own setting: two big worlds in a starry sky, a warm one rising bottom left, a cool one
      // hanging top right; their rims breathe with the drums and flare on "go!" / "whoa!"
      const orb = (x, y, r, col, dark, f, lx, ly) => {
        K.glow(ctx, x, y, r * 1.35, col, (0.25 + 0.35 * f) * dim);
        ctx.fillStyle = K.rad(ctx, x + lx * r * 0.45, y + ly * r * 0.45, r * 0.1, r * 1.05, [[0, K.mix(col, '#ffffff', 0.25)], [0.55, col], [1, dark]]);
        ctx.globalAlpha = 0.9 * dim; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
        ctx.strokeStyle = K.rgba('#ffffff', (0.25 + 0.35 * b.hit + 0.3 * f) * dim); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, y, r - 2, Math.atan2(ly, lx) - 0.9, Math.atan2(ly, lx) + 0.9); ctx.stroke();
        // slow bands across each world (flat stripes, drifting)
        ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
        for (let k = -4; k <= 4; k++) {
          ctx.fillStyle = K.rgba(dark, 0.16 * dim);
          ctx.fillRect(x - r, y + k * r * 0.22 + 10 * Math.sin(t * 0.4 + k), 2 * r, r * 0.07);
        }
        ctx.restore();
      };
      orb(-40 + 6 * Math.sin(t * 0.3), 820, 430, pal.warm, '#7a1f10', goF, 0.6, -0.8);
      orb(1330 + 6 * Math.cos(t * 0.27), -120, 400, pal.cool, '#10306a', whoaF, -0.6, 0.8);
    }
    return { goF, whoaF };
  }

  /* ---------------------------------------------------------------- 'split' */
  function drawSplit(ctx, b, c) {
    const t = b.t, pal = b.pal;
    const { goF, whoaF } = halves(ctx, b, c, 1);
    // the warm side's signals: streaks running right, much faster after "go!"
    const fw = flowOf(t, 90, 520, c.go - 0.05, c.go + 0.25);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 70; i++) {
      const lane = K.hash(i, 3), sp = 0.7 + 0.6 * K.hash(i, 4);
      const x = -60 + K.fract(K.hash(i, 5) + fw * sp / 760) * 760;
      let y = 30 + lane * 660;
      if (c.two) y += (x - 300) * -0.45;
      const v = (t < c.go ? 90 : 90 + 430 * K.smooth(K.seg(t, c.go - 0.05, c.go + 0.25))) * sp;
      const len = 6 + v * 0.06;
      const a = K.smooth(K.seg(x, -60, 40)) * (1 - K.smooth(K.seg(x, 520, 700)));
      ctx.strokeStyle = K.rgba(i % 3 ? pal.warm : '#ffd9a0', 0.75 * a); ctx.lineWidth = 2 + 2.5 * K.hash(i, 6);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len, y); ctx.stroke();
    }
    ctx.restore();
    // the cool side's signals: a slow drift that settles to a hover after "whoa!"
    const fc = flowOf(t, 60, 6, c.whoa - 0.05, c.whoa + 0.5);
    for (let i = 0; i < 60; i++) {
      const sp = 0.7 + 0.6 * K.hash(i, 14);
      const x = 600 + K.fract(K.hash(i, 15) + fc * sp / 760) * 760;
      let y = 30 + K.hash(i, 13) * 660 + 6 * Math.sin(t * 1.3 + i);
      if (c.two) y += (x - 980) * -0.45;
      const a = K.smooth(K.seg(x, 600, 700)) * (1 - K.smooth(K.seg(x, 1260, 1360)));
      K.dot(ctx, x, y, 5 + 4 * K.hash(i, 16), i % 3 ? pal.cool : '#e8f6ff', 0.7 * a);
    }
    // "go!": rays burst from the glutamate side; "whoa!": cool rings roll out from GABA
    const G = c.two ? { x: 240, y: 610, u: 52 } : { x: 230, y: 596, u: 50 };
    const B = c.two ? { x: 1100, y: 604, u: 46 } : { x: 1050, y: 596, u: 50 };
    if (goF > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let k = 0; k < 14; k++) {
        const a = -Math.PI * 0.85 + (k / 13) * Math.PI * 0.9, r0 = 60, r1 = 160 + 420 * (1 - goF);
        ctx.strokeStyle = K.rgba(k % 2 ? pal.warm : '#ffe2b8', 0.7 * goF); ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(G.x + Math.cos(a) * r0, G.y + Math.sin(a) * r0); ctx.lineTo(G.x + Math.cos(a) * r1, G.y + Math.sin(a) * r1); ctx.stroke();
      }
      ctx.restore();
    }
    if (c.whoa && t >= c.whoa) {
      for (let k = 0; k < 3; k++) {
        const age = t - c.whoa - k * 0.22;
        if (age < 0 || age > 1.6) continue;
        const u = age / 1.6;
        ctx.strokeStyle = K.rgba(pal.cool, 0.7 * (1 - u)); ctx.lineWidth = 6 * (1 - u) + 1;
        ctx.beginPath(); ctx.ellipse(B.x, B.y, 60 + 520 * K.ease.out(u), (60 + 520 * K.ease.out(u)) * 0.55, 0, 0, TAU); ctx.stroke();
      }
    }
    // the molecules: each brightens when it is named; glutamate surges on "go!", GABA spreads calm on "whoa!"
    const gN = K.bump(t, c.glu + 0.15, 0.45), bN = K.bump(t, c.gaba + 0.15, 0.45);
    const surge = c.go && t >= c.go ? Math.sin(Math.min(1, (t - c.go) / 0.35) * Math.PI) : 0;
    molecule(ctx, GLU, G.x + 40 * surge + 6 * Math.sin(t * 1.4), G.y - 8 * Math.abs(Math.sin(TAU * (t - c.start) / (2 * b.T.beat_period))) * (0.5 + 0.5 * b.beat.kick),
      G.u * (1 + 0.12 * gN + 0.1 * surge), (c.two ? -0.55 : -0.12) + 0.05 * Math.sin(t * 0.9), colsFor(pal, true), Math.max(gN, goF), 0.08 * surge);
    molecule(ctx, GABA, B.x + 5 * Math.sin(t * 0.8 + 1), B.y + 4 * Math.sin(t * 1.1),
      B.u * (1 + 0.12 * bN), (c.two ? -0.5 : 0.1) + 0.04 * Math.sin(t * 0.7), colsFor(pal, false), Math.max(bN, whoaF), -0.04 * whoaF);
  }

  /* ---------------------------------------------------------------- 'line' */
  function drawLine(ctx, b, c, shotEnd) {
    const t = b.t, pal = b.pal;
    // the whip into the hook: in the last moments everything slides left with streaks
    const whip = K.ease.in(K.seg(t, shotEnd - 0.42, shotEnd));
    halves(ctx, b, c, 0.8);
    ctx.save();
    ctx.translate(-whip * 520, 0);
    // the signals flowing in both halves toward the line's far end (warm streaks left, cool beads right)
    const fs = flowOf(t, 120, 420, c.signals - 0.4, c.fire);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 56; i++) {
      const sp = 0.7 + 0.6 * K.hash(i, 24), x = -80 + K.fract(K.hash(i, 25) + fs * sp / 1500) * 1500;
      const y = 40 + K.hash(i, 26) * 500 + (c.two ? (x - 640) * -0.11 : 0);
      const warm = x < 640;
      const a = 0.45 * K.smooth(K.seg(x, -80, 20)) * (1 - K.smooth(K.seg(x, 1300, 1420)));
      if (warm) { ctx.strokeStyle = K.rgba(i % 3 ? pal.warm : '#ffd9a0', a); ctx.lineWidth = 2 + 2 * K.hash(i, 27); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y); ctx.stroke(); }
      else K.dot(ctx, x, y, 4 + 3 * K.hash(i, 28), i % 3 ? pal.cool : '#e8f6ff', a * 1.3);
    }
    ctx.restore();
    // the line: horizontal (pre-hook 1), tilted and seen from below at night (pre-hook 2)
    const A = c.two ? [-40, 676] : [-40, 590], Z = c.two ? [W + 560, 468] : [W + 560, 590];
    const lineAt = (u) => [K.lerp(A[0], Z[0], u), K.lerp(A[1], Z[1], u)];
    const uEnd = (1150 + 40) / (W + 600);                                 // where the spike will rise (near the right edge)
    const riser = K.smooth(K.seg(t, c.signals - 0.4, c.fire));
    const fired = c.fire && t >= c.fire ? 1 : 0;
    const wake = K.smooth(K.seg(t, c.line - 0.1, c.line + 0.3));
    ctx.save();
    ctx.strokeStyle = 'rgba(10,0,25,0.45)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(A[0], A[1] + 6); ctx.lineTo(Z[0], Z[1] + 6); ctx.stroke();
    ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 20 + 18 * riser;
    ctx.strokeStyle = K.rgba(GOLD, 0.7 + 0.3 * Math.max(wake * 0.6, riser)); ctx.lineWidth = 7 + 4 * riser;
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Z[0], Z[1]); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,250,225,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Z[0], Z[1]); ctx.stroke();
    ctx.restore();
    // pulses flowing along it, faster as the riser builds (on the eighths, then sixteenths)
    const fl = flowOf(t, 0.35, 1.6, c.signals - 0.4, c.fire);
    for (let k = 0; k < 9; k++) {
      const u = K.fract(fl + k / 9), [x, y] = lineAt(u * 0.95);
      K.dot(ctx, x, y, 18 + 10 * riser, k % 2 ? '#ffe9a8' : GOLD, 0.6 + 0.4 * riser);
      K.dot(ctx, x, y, 5, '#ffffff', 0.8);
    }
    // warm pushes from the left on beats 1 and 3, cool pushes from the right on 2 and 4: the signal sways, balanced
    const bt = b.beat, side = bt.n % 2 === 0 ? -1 : 1;
    const nudge = 26 * bt.kick * side * (1 - fired);
    const sway = 18 * Math.sin(TAU * (t - c.start) / (2 * b.T.beat_period)) * (1 - riser * 0.7) * (1 - fired);
    const u0 = 0.36;
    const run = fired ? K.ease.in(K.clamp((t - c.fire) / 0.16)) : 0;          // on "fire!" it races to the end
    const uS = K.lerp(u0, uEnd, run);
    const [bx, by] = lineAt(uS);
    const sx = bx + (fired ? 0 : sway + nudge), sy = by - 36;
    // the pushers: small warm and cool beads hitting from each side on their beats
    const hitP = bt.kick;
    if (!fired) {
      K.ball(ctx, sx + (side < 0 ? -52 - 70 * (1 - hitP) : 52 + 70 * (1 - hitP)), sy + 6, 14, side < 0 ? pal.warm : pal.cool, '#ffffff');
    }
    K.glow(ctx, sx, sy, 110 + 60 * riser + 40 * b.hit, GOLD, 0.6 + 0.3 * riser);
    K.ball(ctx, sx, sy, 32 + 5 * riser + 3 * b.beat.kick, GOLD, '#fff8dc');
    // the molecules at each end of the line, small, still in play
    const mG = c.two ? [160, 596] : [150, 664], mB = c.two ? [1150, 612] : [1130, 664];
    molecule(ctx, GLU, mG[0] + 4 * Math.sin(t * 1.3), mG[1] - 10 * bt.kick * (side < 0 ? 1 : 0), 30, -0.2, colsFor(pal, true), side < 0 ? bt.kick : 0, 0);
    molecule(ctx, GABA, mB[0] + 4 * Math.sin(t * 1.1), mB[1] - 10 * bt.kick * (side > 0 ? 1 : 0), 30, 0.2, colsFor(pal, false), side > 0 ? bt.kick : 0, 0);
    // "fire!": a gold spike shoots up from the end of the line toward the ad-lib
    if (fired) {
      const age = t - c.fire, [ex, ey] = lineAt(uEnd);
      const up = K.ease.out(K.clamp((age - 0.12) / 0.14));
      if (up > 0) {
        const top = ey - 36 - (ey - 236) * up;
        const pts = [[ex - 90, ey], [ex - 26, ey], [ex - 6, top], [ex + 12, ey + 30], [ex + 34, ey], [ex + 100, ey]];
        const fadeS = 1 - K.smooth(K.seg(age, 0.6, 1.1));
        K.trace(ctx, pts, { col: GOLD, glow: '#ffb020', blur: 34, width: 12, alpha: fadeS, core: '#ffffff' });
        K.glow(ctx, ex - 6, top, 170, GOLD, 0.85 * (1 - K.smooth(K.seg(age, 0.3, 1.0))));
        const ring = K.clamp((age - 0.2) / 0.5);
        if (ring > 0 && ring < 1) { ctx.strokeStyle = K.rgba('#fff1c4', 0.8 * (1 - ring)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ex - 6, top, 20 + 120 * K.ease.out(ring), 0, TAU); ctx.stroke(); }
      }
      if (run >= 1) K.glow(ctx, ex, ey - 30, 120, '#fff1c4', 0.7 * Math.exp(-age / 0.4));
    }
    ctx.restore();
    // the whip's streaks
    if (whip > 0.01) {
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
      for (let i = 0; i < 40; i++) {
        const y = 20 + K.hash(i, 9) * 680, x = K.hash(i, 10) * (W + 400), L = 200 + 900 * whip * K.hash(i, 11);
        ctx.strokeStyle = K.rgba(i % 3 === 0 ? GOLD : i % 3 === 1 ? pal.warm : pal.cool, 0.8 * whip); ctx.lineWidth = 2 + 5 * K.hash(i, 12);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L, y); ctx.stroke();
      }
      ctx.fillStyle = K.rgba(pal.flash || '#ffffff', 0.25 * whip * whip); ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  }

  AP.scenes['prehook-balance'] = {
    draw(ctx, b) {
      const c = cues(b);
      if (b.opts.v === 'line') drawLine(ctx, b, c, b.shot.end);
      else drawSplit(ctx, b, c);
      K.vignette(ctx, 0.4);
    },
  };
})();
