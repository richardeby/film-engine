/* scenes/hook-world.js: THE HOOK WORLDS as the subject (19 shots).
   The worlds and the motif live in hook-spike.js (AP.pkgA); this file stages each line of the hook inside them.
     wide     the world itself: one neuron / a forest of neurons / the whole brain / the crowd; it fires on every downbeat
     cross    "Cross the line, then it's gone downstream": a signal pushes against a gold threshold line, crosses it on the
              downbeat after "line" and races away downstream, gone by "gone"
     wire     "Fire together, wire together, every rep cuts the path": two cells fire together on "Fire", on "wire" and on
              every beat after; the link between them thickens with each one
     path     "What you practice gets faster": one path lights up; the signal runs it again and again, each pass faster,
              the path brighter each time
     pullout  (hook 1's instrumental) pull out from the one neuron to many, all firing
     dark     (under "Eighty-six billion") the neurons fade to points of light, like stars, into verse 1
     climax   (the final hook's end) the whole crowd fires as one; the motif's spike fires on "math"
   The words sit at the bottom centre: the action stays above about y 470. No text is drawn. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const GOLD = '#ffd34d';
  const snapT = (s) => Math.round(s * 24) / 24;
  const A = () => AP.pkgA;

  /* ---------------------------------------------------------------- shared timing for the variants */
  /* the shot's downbeats (the world fires on each) */
  const downbeats = (b) => b.T.bars.filter((x) => x >= b.shot.start - 0.01 && x < b.shot.end - 0.05).map(snapT);
  /* wire: the together-fires: "Fire", "wire", then every beat to the end of the shot */
  const syncFires = (b, c) => {
    const L = [c.fireTog, c.wire].concat(b.T.beats.filter((x) => x > c.wire + 0.25 && x < b.shot.end - 0.05).map(snapT));
    return L.filter((x, i) => i === 0 || x - L[i - 1] > 0.15);
  };
  /* path: back-to-back passes, each faster (from the shot start) */
  const passes = (b) => {
    const out = []; let s = b.shot.start + 0.12, d = 1.05;
    while (s < b.shot.end - 0.1) { out.push({ s, d }); s += d + 0.07; d = Math.max(0.16, d * 0.66); }
    return out;
  };
  const passNow = (b) => {
    const P = passes(b); let cur = null, done = 0;
    for (let i = 0; i < P.length; i++) { if (b.t >= P[i].s) { cur = Object.assign({ i }, P[i]); if (b.t >= P[i].s + P[i].d) done = i + 1; } }
    return { cur, done, n: P.length };
  };
  /* cross: the crossing moment (the downbeat after "line"), and how far downstream the signal is (gone by "gone") */
  const crossT = (b, c) => Math.max(snapT(b.shot.start + 0.08), c.line);
  /* a signal running along a path with a tail */
  const runner = (ctx, P, u, col, r = 18, tail = 0.12) => {
    if (u <= 0 || u >= 1) return;
    const pts = [];
    for (let k = 0; k <= 10; k++) pts.push(A().pat(P, Math.max(0, u - tail * k / 10)));
    A().glowLine(ctx, pts.reverse(), col, r * 0.55, 0.9);
    const p = A().pat(P, u);
    K.glow(ctx, p[0], p[1], r * 4, col, 0.8);
    K.dot(ctx, p[0], p[1], r, '#ffffff', 1);
  };
  /* a threshold line (dashed gold) between two points, brighter as the signal nears it */
  const thrLine = (ctx, p0, p1, lit, t) => {
    ctx.save(); ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 40;
    ctx.strokeStyle = K.rgba(GOLD, 0.55 + 0.45 * lit); ctx.lineWidth = 5 + 4 * lit; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    ctx.restore();
    if (lit > 0.05) A().glowLine(ctx, [p0, p1], GOLD, 3, 0.35 * lit, null);
  };
  /* the link between two cells: thickens with each together-fire (n), flashes on each */
  const link = (ctx, P, n, flash, col, t) => {
    const w = 3 + 4.2 * n;
    A().glowLine(ctx, P, col, w, 0.55 + 0.45 * flash, '#fff6d8');
    // particles streaming along it both ways, more as it grows
    const N = 6 + n * 2;
    for (let q = 0; q < N; q++) {
      const u = K.fract(q / N + (q % 2 ? 1 : -1) * t * 0.55);
      const p = A().pat(P, u);
      K.dot(ctx, p[0], p[1], 5 + 0.6 * n, '#ffffff', 0.5 + 0.5 * flash);
    }
  };
  const syncState = (b, c) => {
    const F = syncFires(b, c), done = F.filter((x) => x <= b.t + 1e-6);
    const last = done.length ? done[done.length - 1] : -Infinity;
    return { F, n: done.length, last, age: b.t - last, flash: done.length ? Math.exp(-(b.t - last) / 0.2) : 0 };
  };

  /* ================================================================ neuron (hook 1) */
  const NEU_VIEW = { wide: { z: 1.0, cx: 600, cy: 292 }, cross: { z: 1.9, cx: 470, cy: 268 }, path: { z: 1.08, cx: 640, cy: 300 } };
  const OTHERS = [[-560, -360, 0.9], [1500, -320, 0.85], [-700, 520, 0.95], [1450, 560, 0.9], [420, -820, 0.8], [600, 1050, 0.85], [-1300, 120, 0.8], [2150, 160, 0.85], [-1100, -900, 0.7], [2000, -800, 0.75], [-1000, 1000, 0.75], [1900, 1100, 0.7]];

  function neuronScene(ctx, b, c, v) {
    const t = b.t;
    if (v === 'wire') return neuronWire(ctx, b, c);
    let V;
    if (v === 'pullout' || v === 'dark') {
      // pull out from the one neuron to many; then (dark) they fade to points of light
      const pu = v === 'pullout' ? K.ease.inOut(b.p) : 1;
      const dk = v === 'dark' ? K.smooth(K.seg(b.p, 0, 0.85)) : 0;
      const z = v === 'pullout' ? K.lerp(1.5, 0.42, pu) : K.lerp(0.42, 0.2, K.ease.out(b.p));
      V = {
        z, cx: K.lerp(420, 640, pu), cy: K.lerp(280, 300, pu), hits: downbeats(b), px: -40 * b.p,
        others: (ctx2) => {
          OTHERS.forEach(([x, y, k], i) => {
            const g = A().neuron(ctx2, b, { x, y, k, pal: b.pal, seed: i + 1, body: i % 2 ? '#ff5fb8' : '#d94ad8', bodyHi: '#ffd0ec', bodyLo: '#7a1a6a', sleeve: '#f0a0e0', kick: 0.6 });
            // a wave of firing passes through them on each downbeat (from the centre out)
            const lb = A().lastBefore(downbeats(b), t);
            if (lb > -Infinity) { const age = t - lb - Math.hypot(x - 300, y - 250) / 4000; A().fireAt(ctx2, g.soma[0], g.soma[1], 60 * k, GOLD, age, 1); A().axonPulse(ctx2, g, age, 0.6, GOLD, k); }
          });
        },
      };
      A().worldNeuron(ctx, b, V);
      if (dk > 0) {
        // into the dark: the cells step back to deep violet; countless points of light come up (86 billion, next)
        K.stepBack(ctx, 0.9 * dk, { deep: '#0a0216' });
        ctx.fillStyle = K.rgba('#0b0218', 0.55 * dk); ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 260; i++) {
          const x = 640 + (K.hash(i, 1101) - 0.5) * 1500 * (1 + 0.15 * b.p), y = 330 + (K.hash(i, 1102) - 0.5) * 820 * (1 + 0.15 * b.p);
          const tw = 0.55 + 0.45 * Math.sin(t * (1 + 2 * K.hash(i, 1103)) + i);
          const on = K.seg(dk, K.hash(i, 1104) * 0.7, K.hash(i, 1104) * 0.7 + 0.3);
          K.dot(ctx, x, y, 2 + 3 * K.hash(i, 1105), i % 5 ? '#ffd6f0' : GOLD, on * tw * 0.9);
        }
      }
      K.vignette(ctx, 0.45);
      return;
    }
    V = Object.assign({}, NEU_VIEW[v] || NEU_VIEW.wide);
    V.z *= 1 + 0.025 * b.p; V.px = -24 * b.p;
    if (v === 'wide') V.hits = downbeats(b);
    if (v === 'cross') {
      const tc = crossT(b, c);
      V.hits = [];
      V.cx = K.lerp(470, 900, K.ease.inOut(K.seg(t, tc, c.gone + 0.35)));
      V.extra = (ctx2, g) => {
        // the threshold at the hillock: a gold line across the axon just past the cell body
        const hx = g.soma[0] + g.R + 26, hy = g.soma[1] + 14;
        const pre = K.seg(t, b.shot.start, tc);
        thrLine(ctx2, [hx, hy - 120], [hx, hy + 120], Math.max(pre, t >= tc ? Math.exp(-(t - tc) / 0.5) : 0), t);
        // sodium crowding in at the hillock before the crossing
        for (let q = 0; q < 14; q++) {
          const an = q / 14 * TAU + t * 1.5, d = 70 * (1 - 0.6 * pre) + 14 * Math.sin(t * 5 + q);
          if (t < tc + 0.1) K.ball(ctx2, hx - 30 + Math.cos(an) * d, hy + Math.sin(an) * d * 0.7, 7, AP.SODIUM, '#ffe0bf');
        }
        if (t < tc) {
          // the signal presses against the line
          const p = [K.lerp(g.soma[0], hx - 16, K.ease.out(pre)), K.lerp(g.soma[1], hy, pre)];
          K.glow(ctx2, p[0], p[1], 70 + 30 * pre, GOLD, 0.6 + 0.3 * pre); K.dot(ctx2, p[0], p[1], 15, '#ffffff', 1);
        } else {
          // crossed: it races down the axon, node to node, and is gone downstream
          A().fireAt(ctx2, hx, hy, 40, GOLD, t - tc, 1);
          A().axonPulse(ctx2, g, t - tc, Math.max(0.3, c.gone - tc), GOLD, 1.2);
          // the downstream flow after it: particles streaming right along the axon
          const age = t - tc;
          for (let q = 0; q < 30; q++) {
            const u = K.fract(K.hash(q, 1201) + age * (0.6 + 0.6 * K.hash(q, 1202)));
            const p = A().pat(g.axon, u);
            K.dot(ctx2, p[0] + 10 * Math.sin(q + t * 3), p[1] + 12 * (K.hash(q, 1203) - 0.5), 4 + 4 * K.hash(q, 1204), q % 3 ? GOLD : AP.SODIUM, 0.75 * K.seg(age, 0, 0.3));
          }
        }
      };
    }
    if (v === 'path') {
      const P = passNow(b);
      V.hits = [];
      V.extra = (ctx2, g) => {
        // the practised path: a dendrite tip -> the cell body -> down the axon -> a terminal
        const leaves = g.segs.map((s, i) => (s.leaf ? i : -1)).filter((i) => i >= 0);
        const route = A().leafPath(g.segs, leaves[2]).concat([g.soma], g.axon.slice(1), [g.terms[1]]);
        const glow = 0.15 + 0.85 * K.clamp(P.done / Math.max(1, P.n - 1));
        A().glowLine(ctx2, route, GOLD, 4 + 10 * glow, 0.25 + 0.6 * glow, null);
        if (P.cur) {
          const u = K.clamp((t - P.cur.s) / P.cur.d);
          runner(ctx2, route, K.ease.inOut(u), GOLD, 16 + 4 * P.cur.i, 0.06 + 0.05 * P.cur.i);
          if (u > 0.92) A().fireAt(ctx2, g.terms[1][0], g.terms[1][1], 26, GOLD, t - (P.cur.s + P.cur.d * 0.95), 1);
        }
      };
    }
    A().worldNeuron(ctx, b, V);
    K.vignette(ctx, 0.4);
  }

  /* wire (hook 1): two neurons face each other; their cell bodies fire together and the bridge between them thickens */
  function neuronWire(ctx, b, c) {
    const t = b.t, S = syncState(b, c);
    A().bgNeuron(ctx, b, { px: -20 * b.p });
    ctx.save(); ctx.translate(640, 360); const z = 1.0 + 0.04 * b.p; ctx.scale(z, z); ctx.translate(-640, -360);
    const g1 = A().neuron(ctx, b, { x: 250, y: 270, k: 0.78, pal: b.pal, seed: 0, axonEnd: 560 });
    ctx.save(); ctx.translate(1280, 0); ctx.scale(-1, 1);
    const g2m = A().neuron(ctx, b, { x: 250, y: 300, k: 0.78, pal: b.pal, seed: 3, axonEnd: 560, body: '#ff6a5f', bodyHi: '#ffd2c8', bodyLo: '#9a2a4a', sleeve: '#ffb0a8' });
    ctx.restore();
    const s1 = g1.soma, s2 = [1280 - g2m.soma[0], g2m.soma[1]];
    // the bridge: from one cell body over to the other, a little higher in the middle
    const P = A().bez(s1, [640, 120 - 6 * S.n], s2, 24);
    link(ctx, P, S.n, S.flash, GOLD, b.t);
    for (const s of [s1, s2]) {
      A().fireAt(ctx, s[0], s[1], 52, GOLD, S.age, 1);
      K.glow(ctx, s[0], s[1], 90 + 10 * S.n, GOLD, 0.15 + 0.04 * S.n);
    }
    ctx.restore();
    K.vignette(ctx, 0.4);
  }

  /* ================================================================ forest (hook 2) */
  function forestScene(ctx, b, c, v) {
    const t = b.t;
    const V = { z: 1, cx: 640, cy: 360, px: -60 * b.p };
    if (v === 'wide') { V.hits = downbeats(b); V.z = 1.02 + 0.03 * b.p; }
    if (v === 'cross') {
      const tc = crossT(b, c);
      V.z = 1.3; V.cx = K.lerp(520, 760, K.ease.inOut(K.seg(t, tc, c.gone + 0.4))); V.cy = 420; V.hits = [];
      V.fireOf = (T, tt) => {
        // after the crossing the canopies light up one after another, downstream (left to right)
        if (tt < tc) return 0;
        const age = tt - tc - Math.max(0, T.x - 480) / 1400;
        return age >= 0 ? Math.exp(-age / 0.35) : 0;
      };
      V.extraRow = (ctx2, ri, G) => {
        if (ri !== 2) return;
        const g = G.find((q) => q.T.x > 300 && q.T.x < 700) || G[1];
        if (!g) return;
        // a gold threshold line across the trunk; the signal climbs from the roots, crosses it, and bursts into the canopy
        const yL = g.soma[1] + 46;
        const pre = K.seg(t, b.shot.start, tc);
        thrLine(ctx2, [g.base[0] - 150, yL], [g.base[0] + 150, yL], Math.max(pre, t >= tc ? Math.exp(-(t - tc) / 0.5) : 0), t);
        const trunk = [[g.base[0], g.base[1] - 10], [K.lerp(g.base[0], g.soma[0], 0.5), K.lerp(g.base[1], g.soma[1], 0.5)], g.soma];
        if (t < tc) {
          const p = A().pat(trunk, 0.45 + 0.37 * K.ease.out(pre));
          K.glow(ctx2, p[0], p[1], 80, GOLD, 0.8); K.dot(ctx2, p[0], p[1], 14, '#ffffff', 1);
        } else {
          const age = t - tc;
          A().fireAt(ctx2, trunk[1][0], yL, 30, GOLD, age, 1);
          const u = 0.84 + 0.16 * K.ease.in(K.clamp(age / 0.25));
          if (age < 0.25) { const p = A().pat(trunk, u); K.glow(ctx2, p[0], p[1], 90, GOLD, 0.9); K.dot(ctx2, p[0], p[1], 16, '#ffffff', 1); }
          // downstream: a bright runner along the canopy tops to the right, gone by "gone"
          const top = [g.soma, [g.soma[0] + 220, g.soma[1] - 210], [g.soma[0] + 700, g.soma[1] - 230], [g.soma[0] + 1500, g.soma[1] - 160]];
          const ru = K.clamp((age - 0.2) / Math.max(0.3, c.gone - tc));
          runner(ctx2, top, K.ease.in(ru), GOLD, 20, 0.2);
        }
      };
    }
    if (v === 'wire') {
      const S = syncState(b, c);
      V.z = 1.12; V.cx = 700; V.cy = 330; V.hits = [];
      V.fireOf = (T) => (T.ri === 2 && (T.id === 17 || T.id === 18) ? Math.exp(-S.age / 0.3) * (S.n ? 1 : 0) : 0);
      V.extraRow = (ctx2, ri, G) => {
        if (ri !== 2) return;
        const g1 = G.find((q) => q.T.id === 17), g2 = G.find((q) => q.T.id === 18);
        if (!g1 || !g2) return;
        // the bridge grows between the two canopies, thicker with every rep
        const a = [g1.soma[0] + 40, g1.soma[1] - 150], z = [g2.soma[0] - 40, g2.soma[1] - 150];
        link(ctx2, A().bez(a, [(a[0] + z[0]) / 2, Math.min(a[1], z[1]) - 90 - 8 * S.n], z, 22), S.n, S.flash, GOLD, b.t);
        for (const g of [g1, g2]) A().fireAt(ctx2, g.soma[0], g.soma[1], 40, GOLD, S.age, 1);
      };
    }
    if (v === 'path') {
      const P = passNow(b);
      V.z = 1.05; V.cx = 640; V.cy = 330; V.hits = [];
      V.extraRow = (ctx2, ri, G) => {
        if (ri !== 2) return;
        // the practised path: across the canopy tops of the near trees, left to right
        const S2 = G.slice().sort((p, q) => p.T.x - q.T.x);
        const route = [[-200, 200]];
        S2.forEach((g) => { route.push([g.soma[0] - 60, g.soma[1] - 160]); route.push([g.soma[0], g.soma[1] - 40]); route.push([g.soma[0] + 60, g.soma[1] - 170]); });
        route.push([1600, 180]);
        const glow = 0.15 + 0.85 * K.clamp(P.done / Math.max(1, P.n - 1));
        A().glowLine(ctx2, route, GOLD, 4 + 9 * glow, 0.25 + 0.6 * glow, null);
        if (P.cur) runner(ctx2, route, K.ease.inOut(K.clamp((t - P.cur.s) / P.cur.d)), GOLD, 18 + 3 * P.cur.i, 0.05 + 0.04 * P.cur.i);
      };
      V.fireOf = (T, tt) => {
        if (T.ri !== 2 || !P.cur) return 0;
        const u = K.clamp((tt - P.cur.s) / P.cur.d), ux = (T.x + 200) / 1800;
        return K.bump(u, ux, 0.12);
      };
    }
    A().worldForest(ctx, b, V);
    K.vignette(ctx, 0.4);
  }

  /* ================================================================ brain (hook 3) */
  function brainScene(ctx, b, c, v) {
    const t = b.t;
    const V = { z: 1, cx: 640, cy: 320 };
    if (v === 'wide') {
      V.hits = downbeats(b); V.z = 0.98 + 0.05 * b.p;
      // region by region on the beats
      V.lobeLit = (i, tt) => K.bump(K.fract((tt - b.shot.start) / 1.737), i * 0.25 + 0.12, 0.2);
      V.nodeLit = (n, tt) => 0.85 * K.bump(K.fract((tt - b.shot.start) / 1.737), n.lobe * 0.25 + 0.12, 0.16);
    }
    if (v === 'cross') {
      const tc = crossT(b, c);
      V.z = 1.35; V.cx = K.lerp(560, 700, K.ease.inOut(K.seg(t, tc, c.gone + 0.3))); V.cy = 300; V.hits = [];
      V.nodeLit = (n, tt) => {
        // after the crossing a front sweeps to the back of the brain (downstream)
        if (tt < tc) return n.x < -0.1 ? 0.3 * K.seg(tt, b.shot.start, tc) : 0;
        const age = tt - tc - (n.x + 0.05) * 0.5;
        return age >= 0 && age < 1 ? Math.exp(-age / 0.3) : 0;
      };
      V.extra = (ctx2, g) => {
        // the central sulcus as the line: a gold dashed curve over the top of the brain
        const p0 = g.tx([-0.06, -0.6]), p1 = g.tx([0.08, 0.3]);
        const pre = K.seg(t, b.shot.start, tc);
        thrLine(ctx2, p0, p1, Math.max(pre, t >= tc ? Math.exp(-(t - tc) / 0.5) : 0), t);
        const route = [g.tx([-0.75, -0.05]), g.tx([-0.3, -0.2]), g.tx([0.0, -0.15]), g.tx([0.4, -0.1]), g.tx([0.75, 0.05]), g.tx([1.4, 0.1])];
        if (t < tc) runner(ctx2, route, 0.08 + 0.25 * K.ease.out(pre), GOLD, 18, 0.06);
        else {
          A().fireAt(ctx2, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 40, GOLD, t - tc, 1);
          runner(ctx2, route, 0.34 + 0.66 * K.ease.in(K.clamp((t - tc) / Math.max(0.3, c.gone - tc + 0.15))), GOLD, 20, 0.16);
        }
      };
    }
    if (v === 'wire') {
      const S = syncState(b, c);
      V.z = 1.05; V.cy = 310; V.hits = [];
      const groupA = (n) => Math.hypot(n.x + 0.6, n.y + 0.05) < 0.26, groupB = (n) => Math.hypot(n.x - 0.58, n.y + 0.02) < 0.26;
      V.nodeLit = (n) => ((groupA(n) || groupB(n)) && S.n ? Math.max(0.35, Math.exp(-S.age / 0.25)) : 0);
      V.lobeLit = (i) => ((i === 0 || i === 2) && S.n ? 0.6 * Math.exp(-S.age / 0.3) + 0.25 : 0);
      V.extra = (ctx2, g) => {
        const a = g.tx([-0.6, -0.05]), z = g.tx([0.58, -0.02]);
        link(ctx2, A().bez(a, g.tx([0, -0.55 - 0.02 * S.n]), z, 24), S.n, S.flash, GOLD, b.t);
        for (const p of [a, z]) A().fireAt(ctx2, p[0], p[1], 50, GOLD, S.age, 1);
      };
    }
    if (v === 'path') {
      const P = passNow(b);
      V.z = 1.12; V.cx = 640; V.cy = 300; V.hits = [];
      V.extra = (ctx2, g) => {
        const route = [[-0.8, 0.0], [-0.55, -0.32], [-0.2, -0.45], [0.15, -0.38], [0.45, -0.2], [0.7, 0.05], [0.5, 0.32], [0.1, 0.36]].map(g.tx);
        const glow = 0.15 + 0.85 * K.clamp(P.done / Math.max(1, P.n - 1));
        A().glowLine(ctx2, route, GOLD, 4 + 10 * glow, 0.3 + 0.6 * glow, null);
        route.forEach((p) => K.dot(ctx2, p[0], p[1], 14 + 10 * glow, GOLD, 0.3 + 0.6 * glow));
        if (P.cur) runner(ctx2, route, K.ease.inOut(K.clamp((t - P.cur.s) / P.cur.d)), GOLD, 18 + 3 * P.cur.i, 0.06 + 0.04 * P.cur.i);
      };
    }
    A().worldBrain(ctx, b, V);
    K.vignette(ctx, 0.4);
  }

  /* ================================================================ crowd (the final hook) */
  function crowdScene(ctx, b, c, v) {
    const t = b.t;
    const V = { z: 1, cx: 640, cy: 360 };
    if (v === 'wide') { V.hits = downbeats(b); V.z = 1.0 + 0.04 * b.p; V.cy = 350; }
    if (v === 'cross') {
      const tc = crossT(b, c);
      V.z = 1.18; V.cx = K.lerp(520, 760, K.ease.inOut(K.seg(t, tc, c.gone + 0.3))); V.cy = 350; V.hits = [];
      // the line runs between two people in row 3; once crossed, the fire races person to person to the right
      V.fireOf = (p, tt) => {
        if (tt < tc) return p.ri === 3 && p.x < 560 ? 0.25 + 0.4 * K.seg(tt, b.shot.start, tc) : 0;
        const age = tt - tc - Math.max(0, p.x - 560) / 1500 - Math.abs(p.ri - 3) * 0.05;
        return age >= 0 && age < 1.1 ? Math.exp(-age / 0.3) : 0;
      };
      V.extra = (ctx2, heads) => {
        const pre = K.seg(t, b.shot.start, tc);
        thrLine(ctx2, [600, 200], [600, 470], Math.max(pre, t >= tc ? Math.exp(-(t - tc) / 0.5) : 0), t);
        // the arc of fire jumping from head to head in row 3, downstream
        const row = heads.filter((h) => h.p.ri === 3).sort((p, q) => p.hx - q.hx);
        const route = row.map((h) => [h.hx, h.hy]);
        if (route.length > 1 && t >= tc) runner(ctx2, route.concat([[1700, route[route.length - 1][1]]]), K.ease.in(K.clamp((t - tc) / Math.max(0.35, c.gone - tc + 0.25))) * 0.95 + 0.05, GOLD, 18, 0.12);
      };
    }
    if (v === 'wire') {
      const S = syncState(b, c);
      V.z = 1.25; V.cx = 640; V.cy = 400; V.hits = [];
      const pair = CROWD_PAIR();
      V.fireOf = (p) => (pair.includes(p.id) && S.n ? Math.max(0.3, Math.exp(-S.age / 0.28)) : 0);
      V.upOf = (p) => (pair.includes(p.id) ? 0.3 + 0.7 * (S.n ? Math.exp(-S.age / 0.4) : 0) : 0.55 + 0.4 * b.energy);
      V.extra = (ctx2, heads) => {
        const h1 = heads.find((h) => h.p.id === pair[0]), h2 = heads.find((h) => h.p.id === pair[1]);
        if (!h1 || !h2) return;
        link(ctx2, A().bez([h1.hx, h1.hy], [(h1.hx + h2.hx) / 2, Math.min(h1.hy, h2.hy) - 130 - 6 * S.n], [h2.hx, h2.hy], 22), S.n, S.flash, GOLD, b.t);
        for (const h of [h1, h2]) A().fireAt(ctx2, h.hx, h.hy, h.hr * 1.3, GOLD, S.age, 1);
      };
    }
    if (v === 'path') {
      const P = passNow(b);
      V.z = 1.05; V.cy = 350; V.hits = [];
      // a wave runs through the crowd, each pass faster; arms go up as it passes
      const at = (p, tt) => {
        let a = 0;
        passes(b).forEach((ps, i) => { const u = (tt - ps.s) / ps.d, ux = (p.x + 150) / 1600; a = Math.max(a, K.bump(u, ux, 0.08 + 0.02 * (5 - Math.min(5, i)) / 5)); });
        return a;
      };
      V.fireOf = at;
      V.upOf = (p, tt) => 0.25 + 0.75 * at(p, tt);
      V.extra = (ctx2, heads) => {
        if (!P.cur) return;
        const row = heads.filter((h) => h.p.ri === 2).sort((p, q) => p.hx - q.hx).map((h) => [h.hx, h.hy - 40]);
        const glow = 0.15 + 0.85 * K.clamp(P.done / Math.max(1, P.n - 1));
        A().glowLine(ctx2, row, GOLD, 3 + 8 * glow, 0.2 + 0.5 * glow, null);
      };
    }
    if (v === 'climax') {
      // everyone fires: arcs link the heads that fire together, the beams swing wide, the spike fires on "math"
      V.z = 0.98 + 0.06 * b.p; V.cy = 350; V.jump = 1.3; V.beamTilt = 0.3 * Math.sin(t * 1.7);
      V.hits = b.T.beats.filter((x) => x >= b.shot.start - 0.01 && x < b.shot.end).map(snapT);
      V.upOf = () => 1;
      V.extra = (ctx2, heads) => {
        const lit = heads.filter((h) => h.fire > 0.5 && h.p.ri >= 1);
        for (let i = 0; i < lit.length; i++) for (let j = i + 1; j < lit.length; j++) {
          const p = lit[i], q = lit[j];
          if (Math.abs(p.hx - q.hx) > 260 || Math.abs(p.p.ri - q.p.ri) > 1 || K.hash(p.p.id * 97 + q.p.id, b.beat.i) > 0.35) continue;
          K.trace(ctx2, K.boltPts([p.hx, p.hy], [q.hx, q.hy], p.p.id * 31 + q.p.id + b.beat.i * 7, 0.18, 6), { col: '#fff6d8', width: 2.2, alpha: 0.85 * Math.min(p.fire, q.fire) });
        }
      };
    }
    A().worldCrowd(ctx, b, V);
    if (v === 'climax') {
      // the motif returns for the last "math!": the summing steps, then the spike shoots up the frame
      K.stepBack(ctx, 0.15, b.pal);
      const o = A().scopeOpts(b, c, { hits: [c.math], beats: [] });
      o.sum = [{ t: c.brains, h: 0.42 * o.thrH, until: c.math + 0.03 }, { t: c.own, h: 0.4 * o.thrH, until: c.math + 0.03 }];
      A().motif(ctx, b, o);
    }
    K.vignette(ctx, 0.35);
  }
  /* the pair for wire: two people in row 3 near the middle */
  let pairC = null;
  const CROWD_PAIR = () => pairC || (pairC = (() => {
    const row = A().CROWD.ppl.filter((p) => p.ri === 3).sort((p, q) => Math.abs(p.x - 640) - Math.abs(q.x - 640));
    const a = row[0], bb = row.find((p) => Math.abs(p.x - a.x) > 260 && Math.abs(p.x - a.x) < 520) || row[1];
    return [a.id, bb.id];
  })());

  AP.scenes['hook-world'] = {
    draw(ctx, b) {
      const c = A().hookCues(b), kind = A().worldOf(b), v = b.opts.v || 'wide';
      if (kind === 'forest') forestScene(ctx, b, c, v);
      else if (kind === 'brain') brainScene(ctx, b, c, v);
      else if (kind === 'crowd') crowdScene(ctx, b, c, v);
      else neuronScene(ctx, b, c, v);
    },
  };
})();
