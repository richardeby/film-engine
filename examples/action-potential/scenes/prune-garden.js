/* scenes/prune-garden.js: USE IT OR LOSE IT.
   Shot 114.19-117.67. A garden at twilight: the brain's connections grow as a flowering vine on a trellis. Its cells
   are glowing blossoms; its paths are vines.
     39 "and the paths you never use, the brain prunes 'em away,"
                                       the used paths carry a gold pulse on every beat (it spreads out from the root);
                                       the paths no pulse ever runs are dull, wilted and overgrown. From "prunes", a pair
                                       of garden shears snips one unused path on each beat: it parts, droops and falls
                                       away in leaves
     40 "use it or you lose it, that's the rent that you pay"
                                       the snipping goes on (one on "lose it"); every pulse makes the used vines a little
                                       thicker and brighter. By "pay" only the used network is left, lit
   Science: synapses and branches that are not used are removed (pruning); used ones are kept and strengthened. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- the network */
  const NODE = [[118, 300], [318, 168], [352, 392], [552, 104], [598, 282], [812, 176], [858, 380], [1068, 96], [1112, 286]];
  // [from, to, used, bend]
  const EDGE = [
    [0, 1, 1, -30], [1, 4, 1, 26], [4, 5, 1, -24], [5, 8, 1, 30], [1, 3, 1, -20], [3, 5, 1, 24], [5, 7, 1, -26],
    [0, 2, 0, 34], [2, 4, 0, -30], [4, 6, 0, 26], [6, 8, 0, -28], [3, 7, 0, -34], [6, 5, 0, 22],
  ];
  // depth of each node from the root along used paths (the pulse spreads in this order)
  const DEPTH = [0, 1, 9, 2, 2, 3, 9, 4, 4];
  const ctrl = (e) => { const a = NODE[e[0]], z = NODE[e[1]], mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2, dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy); return [mx - dy / l * e[3], my + dx / l * e[3]]; };
  const qpt = (a, m, z, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * m[0] + u * u * z[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * m[1] + u * u * z[1]];

  /* ---------------------------------------------------------------- story times */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c;
    const i0 = V.beatIdx(B, b.T.sections.find((s) => s.id === 'verse2').start + 0.02) + 36;   // verse bar 9 = this shot
    const c = { shot0: B[i0], prunes: b.cue(39, 'prunes'), lose: b.cue(40, 'lose'), pay: b.cue(40, 'pay') };
    c.pulses = []; for (let k = -2; k < 9; k++) c.pulses.push(B[i0 + k]);
    // snips: one unused path on each beat from the beat after "prunes" (the fourth lands on "lose it")
    const j = V.beatIdx(B, c.prunes) + 1;
    c.snip = {};
    [11, 9, 7, 12, 10, 8].forEach((ei, k) => { c.snip[ei] = B[j + k]; });
    // a blossom left with no path withers after its last one is cut
    c.wither = { 2: Math.max(c.snip[7], c.snip[8]), 6: Math.max(c.snip[9], c.snip[10], c.snip[12]) };
    return c;
  })());
  const used = (t, c) => c.pulses.reduce((s, T) => s + K.smooth((t - T) / 0.3), 0);

  /* ---------------------------------------------------------------- the garden at twilight */
  function garden(ctx, b) {
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#1d0d2e'], [0.42, '#4a1c45'], [0.66, '#a8434a'], [1, '#3a1430']]); ctx.fillRect(0, 0, W, H);
    K.glow(ctx, 640, 470, 620, '#ff7a5a', 0.3 + 0.1 * b.hit);
    // a crescent moon, high
    ctx.fillStyle = '#ffe9c8'; ctx.beginPath(); ctx.arc(1160, 70, 24, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#251032'; ctx.beginPath(); ctx.arc(1170, 63, 22, 0, K.TAU); ctx.fill();
    // the trellis the vine grows on (wood, in shadow)
    ctx.save(); ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#2a0f26'; ctx.lineWidth = 7;
    for (let k = -8; k < 16; k++) {
      ctx.beginPath(); ctx.moveTo(k * 110, 40); ctx.lineTo(k * 110 + 420, 460); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(k * 110 + 420, 40); ctx.lineTo(k * 110, 460); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,150,110,0.25)'; ctx.lineWidth = 2;
    for (let k = -8; k < 16; k++) { ctx.beginPath(); ctx.moveTo(k * 110 - 2, 40); ctx.lineTo(k * 110 + 418, 460); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = '#2a0f26'; K.rr(ctx, 30, 30, W - 60, 14, 7); ctx.fill(); K.rr(ctx, 30, 452, W - 60, 14, 7); ctx.fill();
    // hedges and topiary along the bottom (calm, dark, under the words), swaying slightly
    const hedge = (y, col, amp, seed, par) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, y - amp * (0.5 + 0.5 * Math.abs(Math.sin((x + b.t * 6 * par) * 0.011 + seed))) - 6 * K.noise(x * 0.03, seed));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    };
    hedge(500, '#3a1238', 40, 2, 0.2);
    hedge(560, '#280b2a', 50, 5, 0.5);
  }
  /* a vine (one path): used = warm and lit, thicker with use; unused = dull, wilted, overgrown with leaves */
  function vine(ctx, b, c, e, ei, use, cut) {
    const t = b.t, a = NODE[e[0]], z = NODE[e[1]], m = ctrl(e);
    const sw = 4 * Math.sin(t * 1.4 + ei);
    const mm = [m[0], m[1] + sw];
    if (e[2]) {
      const w = 5 + 1.1 * Math.min(6, use);
      ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 6 + 2 * Math.min(6, use);
      ctx.strokeStyle = K.mix('#ff9a5a', GOLD, Math.min(1, use / 6)); ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mm[0], mm[1], z[0], z[1]); ctx.stroke();
      ctx.restore();
      // leaves along it, fresh and bright
      for (let k = 1; k < 4; k++) leaf(ctx, qpt(a, mm, z, k / 4), ei * 7 + k, '#ff8a6a', 1, t);
      return;
    }
    // unused: overgrown, dull; after the snip, the two halves droop and fall away
    if (cut === null) {
      ctx.strokeStyle = '#6a4a6e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mm[0], mm[1], z[0], z[1]); ctx.stroke();
      // the overgrowth: tendrils and limp leaves
      for (let k = 1; k < 7; k++) {
        const p = qpt(a, mm, z, k / 7), q = K.hash(ei * 13 + k, 2);
        ctx.strokeStyle = '#5a3a60'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + 14 * (q - 0.5), p[1] + 16, p[0] + 22 * (q - 0.5), p[1] + 22 + 4 * Math.sin(t * 1.8 + k)); ctx.stroke();
        leaf(ctx, p, ei * 13 + k, '#7a5a72', 0.85, t);
      }
      return;
    }
    const e2 = K.clamp(cut / 0.8);
    if (e2 >= 1) return;
    const drop = 260 * e2 * e2, alpha = 1 - K.smooth(K.seg(e2, 0.4, 1));
    const half = qpt(a, mm, z, 0.5);
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#6a4a6e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const [anchor, sgn] of [[a, -1], [z, 1]]) {
      const end = [half[0] + sgn * 30 * e2, half[1] + drop];
      const mid = [K.lerp(anchor[0], end[0], 0.5), K.lerp(anchor[1], end[1], 0.5) + 20 * e2];
      ctx.beginPath(); ctx.moveTo(anchor[0], anchor[1]); ctx.quadraticCurveTo(mid[0], mid[1], end[0], end[1]); ctx.stroke();
    }
    ctx.restore();
    // its leaves fall and tumble
    for (let k = 0; k < 9; k++) {
      const p = qpt(a, mm, z, (k + 0.5) / 9), id = ei * 31 + k;
      const x = p[0] + (K.hash(id, 1) - 0.5) * 90 * e2 + 12 * Math.sin(t * 5 + k), y = p[1] + (180 + 160 * K.hash(id, 2)) * e2 * e2 + 30 * e2;
      ctx.save(); ctx.globalAlpha = alpha; leaf(ctx, [x, y], id, '#7a5a72', 0.85, t * 4 + k); ctx.restore();
    }
  }
  function leaf(ctx, p, id, col, s, t) {
    const a = K.hash(id, 7) * K.TAU + 0.3 * Math.sin(t * 1.6 + id);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(7, -7, 16, 0); ctx.quadraticCurveTo(7, 7, 0, 0); ctx.fill();
    ctx.restore();
  }
  /* the blossoms (cells): lit by the pulses that reach them */
  function blossom(ctx, b, c, i, lit) {
    const t = b.t, wi = c.wither[i] !== undefined ? K.seg(t, c.wither[i] + 0.1, c.wither[i] + 0.7) : 0;
    if (wi >= 1) return;
    const x = NODE[i][0], y = NODE[i][1] + 140 * wi * wi, br = (1 + 0.04 * Math.sin(t * 2.2 + i)) * (1 - 0.5 * wi);
    ctx.save(); ctx.globalAlpha = 1 - wi;
    const live = DEPTH[i] < 9;
    if (live) K.glow(ctx, x, y, 60 + 60 * lit, lit > 0.2 ? GOLD : '#ff8a6a', 0.35 + 0.55 * lit);
    // petals
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2 + i);
    for (let k = 0; k < 5; k++) {
      ctx.rotate(K.TAU / 5);
      ctx.fillStyle = live ? K.mix('#ff7a8a', '#ffd34d', lit) : '#7a5a7a';
      ctx.beginPath(); ctx.ellipse(0, -15 * br, 8, 13 * br, 0, 0, K.TAU); ctx.fill();
    }
    ctx.restore();
    K.ball(ctx, x, y, 12 * br, live ? '#ffb347' : '#8a6a8a', '#fff4d8', '#3a1030');
    ctx.restore();
  }

  /* ---------------------------------------------------------------- the shears: travel to the next path, snip on its beat */
  function shears(ctx, b, c) {
    const t = b.t, list = Object.keys(c.snip).map((k) => [+k, c.snip[k]]).sort((p, q) => p[1] - q[1]);
    const first = list[0][1] - 0.6, last = list[list.length - 1][1] + 0.45;
    const vis = K.seg(t, first - 0.25, first) * (1 - K.seg(t, last, last + 0.3));
    if (vis <= 0.01) return;
    // where they are: at the cut point of the next snip, gliding between cuts
    let k = list.findIndex(([, T]) => T > t - 0.12);
    if (k < 0) k = list.length - 1;
    const cutAt = (ei) => qpt(NODE[EDGE[ei][0]], ctrl(EDGE[ei]), NODE[EDGE[ei][1]], 0.5);
    const tgt = cutAt(list[k][0]), prev = k > 0 ? cutAt(list[k - 1][0]) : [tgt[0] + 160, tgt[1] - 140];
    const t0 = k > 0 ? list[k - 1][1] + 0.08 : first, t1 = list[k][1] - 0.1;
    const m = K.ease.inOut(K.seg(t, t0, t1));
    const x = K.lerp(prev[0], tgt[0], m) + 18, y = K.lerp(prev[1], tgt[1], m) - 26 - 10 * Math.sin(Math.PI * m);
    // the blades close on the beat
    const T = list[k][1], open = 1 - K.bump(t, T + 0.02, 0.09);
    const ang = 0.08 + 0.42 * open;
    ctx.save(); ctx.globalAlpha = vis; ctx.translate(x, y); ctx.rotate(-0.85);
    V_shadow(ctx);
    for (const s of [-1, 1]) {
      ctx.save(); ctx.rotate(s * ang);
      // handle
      ctx.strokeStyle = s > 0 ? '#ff5a6a' : '#e04a5e'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-74, s * 6); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,200,190,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-68, s * 6 - 4); ctx.stroke();
      // blade
      ctx.fillStyle = K.lin(ctx, 0, -10, 0, 10, [[0, '#f4f0ff'], [1, '#a8a0c0']]);
      ctx.beginPath(); ctx.moveTo(-6, -5 * s); ctx.quadraticCurveTo(30, -12 * s, 64, -2 * s); ctx.quadraticCurveTo(36, 4 * s, -6, 5 * s); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,190,140,0.8)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, K.TAU); ctx.fill();
    ctx.restore();
    // the snip: a flash and a spray at the cut
    const a = t - T;
    if (a >= 0 && a < 0.35) {
      const p = cutAt(list[k][0]), e = a / 0.35;
      K.glow(ctx, p[0], p[1], 70, '#fff2d0', 0.8 * (1 - e));
      for (let i = 0; i < 8; i++) { const an = i / 8 * K.TAU; K.dot(ctx, p[0] + Math.cos(an) * 40 * e, p[1] + Math.sin(an) * 40 * e, 4, '#ffe0c0', 1 - e); }
    }
  }
  const V_shadow = (ctx) => { ctx.shadowColor = 'rgba(10,0,20,0.45)'; ctx.shadowBlur = 0; };

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['prune-garden'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      garden(ctx, b);
      const use = used(t, c);
      EDGE.forEach((e, ei) => { const T = c.snip[ei]; vine(ctx, b, c, e, ei, use, T !== undefined && t >= T ? t - T : null); });
      // the pulses: on every beat a gold pulse spreads from the root along the used vines
      let lit = NODE.map(() => 0);
      for (const T of c.pulses) {
        EDGE.forEach((e) => {
          if (!e[2]) return;
          const a = t - T - DEPTH[e[0]] * 0.1; if (a < 0 || a > 0.4) return;
          const u = K.ease.inOut(a / 0.3), p = qpt(NODE[e[0]], ctrl(e), NODE[e[1]], Math.min(1, u));
          if (a <= 0.3) { K.glow(ctx, p[0], p[1], 34, GOLD, 0.8); K.dot(ctx, p[0], p[1], 10, '#fff6d0', 1); }
        });
        NODE.forEach((n, i) => { if (DEPTH[i] < 9) lit[i] = Math.max(lit[i], Math.exp(-Math.max(0, t - T - DEPTH[i] * 0.1 - 0.05) / 0.2) * (t >= T + DEPTH[i] * 0.1 ? 1 : 0)); });
      }
      NODE.forEach((n, i) => blossom(ctx, b, c, i, lit[i]));
      K.field(ctx, { seed: 39, n: 26, t, x0: 40, y0: 40, w: 1200, h: 440, vx: 5, vy: -6, col: '#ffe08a', alpha: 0.6, size: [0.8, 2.2], wobble: 16 });
      shears(ctx, b, c);
      K.vignette(ctx, 0.5);
    },
  };
})();
