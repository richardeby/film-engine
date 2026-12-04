/* scenes/neuron-tree.js: THE NEURON AS A TREE.
   Verse 1, lines 11-12 (shot 46.40-49.87):
     11 "dendrites catch the message, branches reachin' like hands,"  a neuron stands on a hill like a tree against a big
                                                                      pale moon. Messages (glowing seeds from other cells)
                                                                      fall to its branch tips ON THE BEAT; each tip is a
                                                                      hand that closes on its catch. On "reachin'" the
                                                                      crown stretches and the fingers splay.
     12 "cell body counts the votes and decides where it stands,"   each catch runs down its branch to the cell body and
                                                                      becomes a bead in the ring around it: warm beads
                                                                      (go: excitatory inputs) fill one way, cool beads
                                                                      (stop: inhibitory inputs) the other. ON "votes" the
                                                                      tally flares; ON "decides" the beads are drawn into
                                                                      the cell body, which settles to a held, charged glow
                                                                      at the axon's start ("loaded, on hold" comes next).
   Facts: dendrites receive inputs; the cell body sums them (excitatory and inhibitory); the axon carries the result on.
   The axon leaves the cell body as the tree's root, diving into the hill toward the next shot (inside the axon).
   Setting: dusk hills in the membrane plum, a far forest of small neurons twinkling (86 billion, never alone), motes.
   Nothing important sits in the lyric zone (bottom left): the tree stands right of centre, the ground is calm there. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const WARM = '#ff9a3d', COOL = '#2fd2c4', BODY = '#d9529a', BODY_D = '#8e2a6e', RIM = '#ffc0dc';

  /* ---------------------------------------------------------------- the tree (constant): branches as relative angles */
  function makeTree(seed, prim, len0) {
    const r = K.rng(seed), nodes = [];
    const add = (parent, ang, len, depth) => {
      const n = { parent, ang, len, depth, kids: [], w1: (r() - 0.5) * 0.22, w2: (r() - 0.5) * 0.22, ph: r() * TAU, id: nodes.length };
      nodes.push(n);
      if (parent >= 0) nodes[parent].kids.push(n.id);
      if (depth < 3) {
        const k = depth === 0 ? 2 : (r() < 0.3 ? 3 : 2);
        for (let i = 0; i < k; i++) {
          const spread = depth === 0 ? 0.5 : 0.62;
          const a = (k === 1 ? 0 : (i / (k - 1) - 0.5) * 2 * spread) + (r() - 0.5) * 0.25;
          add(n.id, a, len * (0.7 + 0.12 * r()), depth + 1);
        }
      }
      return n.id;
    };
    const roots = prim.map((a) => add(-1, a, len0 * (0.85 + 0.3 * r()), 0));
    return { nodes, roots, tips: nodes.filter((n) => !n.kids.length).map((n) => n.id) };
  }
  const MAIN = makeTree(2211, [-2.62, -2.12, -1.62, -1.12, -0.62], 92);

  /* positions this frame: every node's start, two bend points and end; sway grows toward the tips */
  function pose(tree, ox, oy, t, scale, reach, swayAmp) {
    const P = [];
    for (const n of tree.nodes) {
      const base = n.parent < 0 ? { x: ox, y: oy, a: 0 } : P[n.parent];
      const sway = swayAmp * (0.025 + 0.03 * n.depth) * Math.sin(TAU * t / 3.47 + n.ph) + swayAmp * 0.012 * Math.sin(t * 2.1 + n.ph * 2);
      const a = (n.parent < 0 ? n.ang : base.a + n.ang) + sway;
      const L = n.len * scale * (1 + reach * (0.04 + 0.05 * n.depth));
      const x0 = base.x, y0 = base.y, x3 = x0 + Math.cos(a) * L, y3 = y0 + Math.sin(a) * L;
      const nx = -Math.sin(a), ny = Math.cos(a);
      const p1 = [x0 + (x3 - x0) / 3 + nx * n.w1 * L, y0 + (y3 - y0) / 3 + ny * n.w1 * L];
      const p2 = [x0 + 2 * (x3 - x0) / 3 + nx * n.w2 * L, y0 + 2 * (y3 - y0) / 3 + ny * n.w2 * L];
      P[n.id] = { x: x3, y: y3, a, pts: [[x0, y0], p1, p2, [x3, y3]], depth: n.depth };
    }
    return P;
  }
  const WID = [17, 11, 7, 4.2];

  /* ---------------------------------------------------------------- story times and the messages (a constant list) */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const c = {
      msg: onFrame(b.cue(11, 'message')), reach: onFrame(b.cue(11, "reachin'")), hands: onFrame(b.cue(11, 'hands')),
      cell: onFrame(b.cue(12, 'cell')), votes: onFrame(b.cue(12, 'votes')), decides: onFrame(b.cue(12, 'decides')),
      stands: onFrame(b.cue(12, 'stands')), seventy: onFrame(b.cue(13, 'seventy')),
    };
    // two messages land on every beat (three on the downbeat), each at a branch tip; warm = go, cool = stop
    const beats = b.T.beats.filter((x) => x > 45.2 && x < 50.4);
    c.msgs = [];
    beats.forEach((tb, bi) => {
      const down = AP.beatAt(tb + 0.01).down;
      const n = down ? 3 : 2;
      for (let j = 0; j < n; j++) {
        const h = K.hash(Math.round(tb * 100) * 3 + j, 17);
        const tip = MAIN.tips[Math.floor(h * MAIN.tips.length)];
        c.msgs.push({ tb: onFrame(tb), tip, warm: K.hash(Math.round(tb * 100) + j * 13, 29) < 0.7, id: bi * 4 + j, sx: (K.hash(bi * 4 + j, 3) - 0.5) * 260, sy: -160 - 90 * K.hash(bi * 4 + j, 5) });
      }
    });
    return c;
  })());

  const polyLen = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  const along = (pts, d) => {
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= l) { const u = l ? d / l : 0; return [K.lerp(pts[i - 1][0], pts[i][0], u), K.lerp(pts[i - 1][1], pts[i][1], u)]; }
      d -= l;
    }
    return pts[pts.length - 1];
  };
  /* the path from a tip down to the cell body (tip first) */
  const pathDown = (P, id, soma) => {
    const out = [];
    let n = MAIN.nodes[id];
    while (n) { const q = P[n.id].pts; for (let i = q.length - 1; i >= 1; i--) out.push(q[i]); n = n.parent >= 0 ? MAIN.nodes[n.parent] : null; }
    out.push([soma.x, soma.y]);
    return out;
  };

  /* ---------------------------------------------------------------- drawing pieces */
  function strokePts(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
  function drawHills(ctx, b, px) {
    const t = b.t;
    // far hills (0.2x) with a far forest of small neurons, tip lights twinkling
    const f = px * 0.2;
    ctx.fillStyle = K.lin(ctx, 0, 380, 0, 560, [[0, '#4a1a68'], [1, '#2a0b3d']]);
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = -40; x <= W + 40; x += 20) ctx.lineTo(x + f, 468 - 26 * Math.sin(x * 0.006 + 1.3) - 16 * Math.sin(x * 0.017));
    ctx.lineTo(W + 40, H); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 9; k++) {
      const x = 40 + k * 150 + 40 * K.hash(k, 3) + f, y = 468 - 26 * Math.sin((x - f) * 0.006 + 1.3) - 16 * Math.sin((x - f) * 0.017) + 4;
      const s = 0.16 + 0.1 * K.hash(k, 5);
      const tr = FAR[k % FAR.length];
      const P = pose(tr, x, y - 18 * s * 4, t, s, 0, 0.4);
      ctx.strokeStyle = '#5a2380'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const n of tr.nodes) { ctx.lineWidth = Math.max(1, WID[n.depth] * s * 1.2); strokePts(ctx, P[n.id].pts); }
      ctx.fillStyle = '#5a2380'; ctx.beginPath(); ctx.arc(x, y - 18 * s * 4, 30 * s, 0, TAU); ctx.fill();
      for (const id of tr.tips) {
        const tw = K.hash(id * 11 + k, b.beat.i + 40);
        if (tw < 0.5) continue;
        K.dot(ctx, P[id].x, P[id].y, 3 + 4 * b.beat.kick * tw, tw > 0.8 ? WARM : '#ffb3d1', 0.35 + 0.5 * b.beat.kick * tw);
      }
    }
    // the near hill the neuron stands on (0.5x), with a rim of moonlight on its crest
    const m = px * 0.5;
    const hill = (x) => 486 - 70 * Math.exp(-Math.pow((x - 980 - m) / 260, 2)) - 10 * Math.sin(x * 0.01);
    ctx.fillStyle = K.lin(ctx, 0, 400, 0, H, [[0, '#3a0f55'], [0.5, '#260a38'], [1, '#170422']]);
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = -20; x <= W + 20; x += 16) ctx.lineTo(x, hill(x));
    ctx.lineTo(W + 20, H); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.strokeStyle = K.rgba('#ff9ccf', 0.4 + 0.2 * b.hit); ctx.lineWidth = 3;
    ctx.beginPath(); for (let x = 600; x <= W + 20; x += 16) (x === 600 ? ctx.moveTo(x, hill(x)) : ctx.lineTo(x, hill(x))); ctx.stroke(); ctx.restore();
    return hill;
  }
  const FAR = [makeTree(71, [-2.3, -1.6, -0.9], 110), makeTree(73, [-2.1, -1.4, -0.8], 110), makeTree(79, [-2.4, -1.8, -1.2, -0.7], 100)];

  /* the cell body: a rounded pyramid (a pyramidal neuron), lit from the moon's side; charge = 0..1 */
  function drawSoma(ctx, x, y, R, b, charge, flare) {
    const shape = () => {
      ctx.beginPath();
      ctx.moveTo(x, y - R * 1.25);
      ctx.bezierCurveTo(x + R * 0.55, y - R * 0.9, x + R * 1.15, y - R * 0.1, x + R * 0.95, y + R * 0.55);
      ctx.bezierCurveTo(x + R * 0.7, y + R * 1.0, x - R * 0.7, y + R * 1.0, x - R * 0.95, y + R * 0.55);
      ctx.bezierCurveTo(x - R * 1.15, y - R * 0.1, x - R * 0.55, y - R * 0.9, x, y - R * 1.25);
      ctx.closePath();
    };
    ctx.save();
    ctx.shadowColor = 'rgba(10,0,20,0.5)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
    shape(); ctx.fillStyle = K.rad(ctx, x - R * 0.35, y - R * 0.45, R * 0.1, R * 1.4, [[0, '#ff8cc4'], [0.55, BODY], [1, BODY_D]]); ctx.fill();
    ctx.restore();
    // rim light (moon side, upper left) and the nucleus, glowing with the charge it holds
    ctx.save(); shape(); ctx.clip();
    ctx.lineWidth = 7; ctx.strokeStyle = K.rgba(RIM, 0.75);
    ctx.beginPath(); ctx.arc(x + R * 0.25, y + R * 0.2, R * 1.2, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
    ctx.restore();
    const core = K.mix('#5a1a5e', '#ffd34d', charge);
    ctx.fillStyle = K.rad(ctx, x - 6, y - 4, 2, R * 0.46, [[0, K.mix('#ffe9a8', '#ffffff', flare)], [0.5, core], [1, K.mix('#3a0f4a', '#ff9a3d', charge * 0.6)]]);
    ctx.beginPath(); ctx.arc(x, y + R * 0.05, R * 0.44, 0, TAU); ctx.fill();
    K.glow(ctx, x, y, R * (1.6 + 1.2 * flare), '#ffb347', 0.12 + 0.35 * charge + 0.4 * flare);
  }

  AP.scenes['neuron-tree'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, pal = b.pal;
      const px = -16 * Math.sin(t * 0.22);                                   // the landscape's slow pan (near = 1x)
      // ---------------------------------------------------------- sky, moon, stars
      K.sky(ctx, pal);
      ctx.fillStyle = K.lin(ctx, 0, 250, 0, 500, [[0, 'rgba(255,90,140,0)'], [1, 'rgba(255,110,120,0.28)']]); ctx.fillRect(0, 250, W, 250);
      K.field(ctx, { seed: 44, n: 70, t, vx: -2, vy: 0, w: W, h: 380, col: '#ffe3f1', alpha: 0.55, size: [0.4, 1.2], wobble: 1 });
      const mx = 735 + px * 0.2, my = 200;
      K.glow(ctx, mx, my, 330 + 40 * b.hit, '#ff8fc8', 0.22 + 0.12 * b.hit);
      ctx.fillStyle = K.rad(ctx, mx - 30, my - 30, 10, 118, [[0, '#ffe0ee'], [0.7, '#ffb6d6'], [1, '#ee8cbc']]);
      ctx.beginPath(); ctx.arc(mx, my, 112, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(214,110,170,0.35)';
      [[-40, -20, 22], [30, 34, 15], [44, -44, 11], [-14, 50, 9]].forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.arc(mx + dx, my + dy, rr, 0, TAU); ctx.fill(); });
      const hill = drawHills(ctx, b, px);

      // ---------------------------------------------------------- the neuron: pose, root (axon), branches
      const sx = 925 + px, sy = 396, R = 56;
      const reach = K.smooth(K.seg(t, c.reach - 0.1, c.reach + 0.35)) * (1 - 0.6 * K.smooth(K.seg(t, c.cell, c.votes)));
      const P = pose(MAIN, sx, sy - R * 0.9, t, 1, reach, 1);
      // the axon: from the hillock down into the hill and away to the right (on to the next shot)
      const decided = K.smooth(K.seg(t, c.decides, c.decides + 0.45));
      ctx.save(); ctx.lineCap = 'round';
      const ax = [[sx + 22, sy + 40], [sx + 60, sy + 95], [sx + 140, sy + 132], [sx + 260, sy + 150], [W + 60, sy + 170]];
      ctx.strokeStyle = BODY_D; ctx.lineWidth = 15; strokePts(ctx, ax);
      ctx.strokeStyle = BODY; ctx.lineWidth = 10; strokePts(ctx, ax);
      ctx.strokeStyle = K.rgba(RIM, 0.55); ctx.lineWidth = 2.5; strokePts(ctx, ax.map(([x, y]) => [x - 2, y - 4]));
      ctx.restore();
      // the axon hillock (where the decision is held): a cone glowing gold once decided, breathing "on hold"
      const hold = decided * (0.75 + 0.25 * Math.sin(TAU * (t - c.decides) / 0.87));
      K.glow(ctx, sx + 30, sy + 52, 46 + 20 * hold, '#ffd34d', 0.55 * hold);
      // branches: shadow, body, rim
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const pass of [0, 1, 2]) {
        for (const n of MAIN.nodes) {
          const pts = P[n.id].pts, w = WID[n.depth];
          if (pass === 0) { ctx.strokeStyle = 'rgba(20,2,30,0.4)'; ctx.lineWidth = w + 3; strokePts(ctx, pts.map(([x, y]) => [x + 4, y + 5])); }
          else if (pass === 1) { ctx.strokeStyle = n.depth < 2 ? BODY : '#e0609f'; ctx.lineWidth = w; strokePts(ctx, pts); }
          else { ctx.strokeStyle = K.rgba(RIM, 0.6); ctx.lineWidth = Math.max(1.2, w * 0.28); strokePts(ctx, pts.map(([x, y]) => [x - w * 0.22, y - w * 0.22])); }
        }
      }
      // spines: small buds along the outer branches (where inputs land on real dendrites)
      ctx.fillStyle = '#ef74b0';
      for (const n of MAIN.nodes) {
        if (n.depth < 2) continue;
        const pts = P[n.id].pts;
        for (let q = 1; q < 3; q++) {
          const [x, y] = along(pts, polyLen(pts) * (q / 3)), a = P[n.id].a + (q % 2 ? 1 : -1) * Math.PI / 2;
          ctx.beginPath(); ctx.arc(x + Math.cos(a) * WID[n.depth] * 0.7, y + Math.sin(a) * WID[n.depth] * 0.7, 2.2, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();

      // ---------------------------------------------------------- messages: fall to a tip on the beat; the hand closes
      const lastCatch = {};
      for (const m of c.msgs) if (t >= m.tb && (!lastCatch[m.tip] || m.tb > lastCatch[m.tip])) lastCatch[m.tip] = m.tb;
      for (const m of c.msgs) {
        const age = t - m.tb;
        if (age < -0.6 || age > 0) continue;
        const u = K.ease.inOut(1 + age / 0.6), tip = P[m.tip];
        const x = tip.x + m.sx * (1 - u) + 30 * Math.sin(u * Math.PI) * (m.sx > 0 ? -1 : 1), y = tip.y + m.sy * (1 - u);
        const col = m.warm ? WARM : COOL;
        K.dot(ctx, x, y, 16, col, 0.35 * u + 0.15);
        K.ball(ctx, x, y, 6.5, col, '#ffffff');
      }
      // hands: four fingers at every tip, splaying wider while reaching, closing on each catch
      ctx.save(); ctx.lineCap = 'round';
      for (const id of MAIN.tips) {
        const tip = P[id], lc = lastCatch[id];
        const grip = lc !== undefined ? Math.exp(-(t - lc) / 0.2) : 0;
        const spread = (0.42 + 0.16 * reach) * (1 - 0.7 * grip);
        for (let f = 0; f < 4; f++) {
          const a = tip.a + (f / 3 - 0.5) * 2 * spread, L = (13 + 3 * (f % 2)) * (1 + 0.15 * reach) * (1 - 0.25 * grip);
          ctx.strokeStyle = '#e0609f'; ctx.lineWidth = 3.6;
          ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x + Math.cos(a) * L, tip.y + Math.sin(a) * L); ctx.stroke();
        }
        if (grip > 0.05) K.dot(ctx, tip.x, tip.y, 10 + 18 * grip, '#fff1d0', 0.8 * grip);
      }
      ctx.restore();

      // ---------------------------------------------------------- pulses: each catch runs down to the cell body
      const SPEED = 560;
      const soma = { x: sx, y: sy };
      const arrivals = [];
      for (const m of c.msgs) {
        const age = t - m.tb;
        const path = pathDown(P, m.tip, soma), L = polyLen(path);
        const ta = m.tb + L / SPEED;
        arrivals.push({ ta, warm: m.warm });
        if (age < 0 || t > ta) continue;
        const d = age * SPEED, col = m.warm ? WARM : COOL;
        const [x, y] = along(path, d);
        // a short glowing trail behind the bead
        for (let k = 1; k <= 3; k++) { const [x2, y2] = along(path, Math.max(0, d - k * 12)); K.dot(ctx, x2, y2, 9 - k * 1.5, col, 0.4 - k * 0.1); }
        K.dot(ctx, x, y, 15, col, 0.7);
        K.ball(ctx, x, y, 5.5, col, '#ffffff');
      }

      // ---------------------------------------------------------- the tally: beads in a ring around the cell body
      const epoch0 = 45.9, reset = c.decides + 0.05;
      const SLOTS = 26, RR = R + 30;
      const inEpoch = (a) => (t < reset ? a.ta >= epoch0 && a.ta <= t : a.ta >= reset && a.ta <= t);
      const cur = arrivals.filter(inEpoch).sort((p, q) => p.ta - q.ta);
      const pop = Math.exp(-Math.max(0, t - c.votes) / 0.3) * (t >= c.votes ? 1 : 0);
      const absorb = K.ease.in(K.seg(t, c.decides, c.decides + 0.4));
      const beadsOld = t >= reset ? arrivals.filter((a) => a.ta >= epoch0 && a.ta < reset).sort((p, q) => p.ta - q.ta) : [];
      const place = (list, shrink, inward) => {
        let w = 0, k = 0;
        for (const a of list) {
          const slot = a.warm ? w++ : k++;
          if (slot >= SLOTS / 2) continue;
          const ang = -Math.PI / 2 + (a.warm ? -1 : 1) * (slot + 0.5) * (Math.PI / (SLOTS / 2));
          const rr = RR * (1 - inward);
          const x = sx + Math.cos(ang) * rr, y = sy + 6 + Math.sin(ang) * rr * 0.92;
          const born = Math.exp(-Math.max(0, t - a.ta) / 0.15);
          const sz = (6.5 + 4 * born + 4 * pop) * (1 - shrink);
          if (sz < 0.5) continue;
          K.dot(ctx, x, y, sz * 2.4, a.warm ? WARM : COOL, 0.45 + 0.3 * pop);
          K.ball(ctx, x, y, sz, a.warm ? WARM : COOL, '#ffffff');
        }
      };
      // the ring's track, flaring on "votes"
      ctx.save();
      ctx.strokeStyle = K.rgba('#ffd0e4', 0.22 + 0.5 * pop); ctx.lineWidth = 2 + 3 * pop;
      ctx.setLineDash([4, 9]); ctx.lineDashOffset = -t * 18;
      ctx.beginPath(); ctx.ellipse(sx, sy + 6, RR, RR * 0.92, 0, 0, TAU); ctx.stroke();
      ctx.restore();
      if (pop > 0.02) K.glow(ctx, sx, sy, RR * 1.7, '#ffd34d', 0.4 * pop);
      const charge = K.clamp(0.25 + 0.04 * cur.length + 0.6 * decided);
      drawSoma(ctx, sx, sy, R, b, charge, Math.exp(-Math.max(0, t - c.decides - 0.3) / 0.35) * (t >= c.decides + 0.3 ? 1 : 0));
      if (beadsOld.length && absorb < 1) place(beadsOld, absorb, absorb);
      place(t < reset ? cur : cur, 0, 0);

      // ---------------------------------------------------------- near layer (1x): motes drifting up, foreground grass
      K.field(ctx, { seed: 61, n: 22, t, x0: 300, y0: 0, w: 980, h: 440, vx: 8, vy: -14, col: '#ffcfa0', alpha: 0.55, size: [1, 2.2], wobble: 12 });
      ctx.fillStyle = K.lin(ctx, 0, 600, 0, H, [[0, 'rgba(18,3,28,0)'], [1, 'rgba(18,3,28,0.8)']]); ctx.fillRect(0, 600, W, 120);
      K.vignette(ctx, 0.45);
      void hill;
    },
  };
})();
