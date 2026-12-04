/* scenes/myelin-highway.js: THE AXON AS A NIGHT HIGHWAY.
   Verse 1, lines 19-22, two shots (plan.js v):
   'sleeve' 60.31-63.78
     19 "down the axon in a sleeve of fat, that's myelin,"         the axon is an elevated road across a night city,
                                                                    wrapped in cream myelin sleeves; between them, short
                                                                    bare gaps (the nodes), each with a lamp and orange
                                                                    sodium channels. A sheen runs along the sleeves on
                                                                    "sleeve"; they glow on "myelin".
     20 "node to node it's jumpin', that's the speed you been feelin',"  the gold signal leaps over each sleeve from node
                                                                    to node, landing on the eighth-note grid; each node
                                                                    flashes orange (sodium in) as it lands; the lamps flare
                                                                    on "node to node".
   'speed' 63.78-67.26 (a new angle: we ride the road, looking down it)
     21 "two-seventy miles an hour on the fastest track,"          nodes rush past on the eighths, light streaks; "270"
                                                                    and "mph" appear once "two-seventy" is sung
     22 "strip the sleeve and it's crawlin' with the weight on its back,"  ON "strip" the sleeves split and peel away;
                                                                    the bare road: the signal slows to a heavy glow that
                                                                    creeps on, every patch of membrane behind it lighting
                                                                    in turn (continuous conduction).
   Facts: saltatory conduction, node to node; fastest myelinated fibres about 120 m/s (about 270 mph); bare fibres about
   0.5 to 2 m/s. On-screen text: only "270" and "mph" (sung). The lyric zone (bottom left) holds only dim ground. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, BP = window.BLUEPRINT;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL, NA = AP.SODIUM;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const CREAM = ['#fff3e6', '#f6d2dc', '#d9a2c0'];   // myelin: light top, pink middle, shadowed underside

  let C = null;
  const cues = (b) => C || (C = (() => {
    const c = {
      axon: onFrame(b.cue(19, 'axon')), sleeve: onFrame(b.cue(19, 'sleeve')), myelin: onFrame(b.cue(19, 'myelin')),
      node: onFrame(b.cue(20, 'node')), node2: onFrame(b.cue(20, 'node#2')), jump: onFrame(b.cue(20, "jumpin'")),
      t270: onFrame(b.cue(21, 'two-seventy')), fastest: onFrame(b.cue(21, 'fastest')),
      strip: onFrame(b.cue(22, 'strip')), sleeve2: onFrame(b.cue(22, 'sleeve')), crawl: onFrame(b.cue(22, "crawlin'")),
      weight: onFrame(b.cue(22, 'weight')),
    };
    c.e8 = b.T.beat_period / 2;
    c.bar0 = b.T.bars.find((x) => x > 60.2);
    return c;
  })());

  /* ================================================================ shared: the night city behind both shots */
  function city(ctx, b, horizon, pan, scale) {
    const t = b.t;
    // two layers of flat-roofed towers, far (0.2x) and near (0.5x), with lit windows in warm and pink
    [[0.2, '#2c0f45', 0.5, 41], [0.5, '#1f0833', 0.85, 47]].forEach(([par, col, hk, seed]) => {
      const off = (pan * par) % 2000;
      let x = -200 - off % 160;
      let i = 0;
      while (x < W + 200) {
        const idx = Math.floor((x + off) / 160) * 7 + i;
        const bw = (50 + 70 * K.hash(idx, seed)) * scale, bh = (60 + 150 * K.hash(idx, seed + 1)) * hk * scale;
        ctx.fillStyle = col; ctx.fillRect(x, horizon - bh, bw, bh + 2);
        for (let wy = horizon - bh + 10; wy < horizon - 8; wy += 15 * scale) {
          for (let wx = x + 6; wx < x + bw - 8; wx += 12 * scale) {
            const h = K.hash(Math.round(wx * 7 + wy * 13), seed + 5);
            if (h > 0.22) continue;
            const blink = h < 0.03 ? 0.5 + 0.5 * Math.sin(t * 2 + wx) : 1;
            ctx.fillStyle = h < 0.08 ? K.rgba('#ffb347', 0.75 * blink) : K.rgba('#ff9ccf', 0.55 * blink);
            ctx.fillRect(wx, wy, 4 * scale, 6 * scale);
          }
        }
        x += bw + 6; i++;
      }
    });
  }

  /* ================================================================ 'sleeve': the road across the city (3/4 view) */
  const F = { x: 80, y: 250 }, NEAR = { x: 1360, y: 452 };
  const roadAt = (u) => ({ x: K.lerp(F.x, NEAR.x, u), y: K.lerp(F.y, NEAR.y, u) - 46 * Math.sin(u * Math.PI) });
  const roadW = (u) => 9 + 66 * Math.pow(u, 1.45);
  const zToU = (z) => Math.pow(K.clamp(z), 1.55);            // perspective: far nodes crowd together
  const NN = 11;                                              // nodes along the visible road
  const nodeU = (k) => zToU(k / (NN - 1));
  const normalAt = (u) => { const a = roadAt(Math.max(0, u - 0.01)), z = roadAt(Math.min(1, u + 0.01)); const dx = z.x - a.x, dy = z.y - a.y, L = Math.hypot(dx, dy) || 1; return { nx: -dy / L, ny: dx / L, tx: dx / L, ty: dy / L }; };

  function band(ctx, u0, u1, widthMul, n = 14) {
    const L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const u = K.lerp(u0, u1, i / n), p = roadAt(u), q = normalAt(u), w = roadW(u) * widthMul / 2;
      L.push([p.x + q.nx * w, p.y + q.ny * w]); R.push([p.x - q.nx * w, p.y - q.ny * w]);
    }
    return L.concat(R.reverse());
  }

  function drawSleeveShot(ctx, b, c) {
    const t = b.t;
    // sky and city
    K.sky(ctx, b.pal);
    ctx.fillStyle = K.lin(ctx, 0, 200, 0, 520, [[0, 'rgba(255,90,150,0)'], [1, 'rgba(255,110,140,0.3)']]); ctx.fillRect(0, 200, W, 320);
    K.field(ctx, { seed: 7, n: 60, t, w: W, h: 300, vx: -2, vy: 0, col: '#ffe3f1', alpha: 0.5, size: [0.4, 1.2], wobble: 1 });
    K.glow(ctx, 1080, 130, 260, '#ff7a3d', 0.16 + 0.08 * b.hit);
    city(ctx, b, 520, t * 14, 1);
    // a far road below with its own tiny traffic (parallax life)
    ctx.fillStyle = '#18052a'; ctx.fillRect(0, 512, W, 208);
    for (let i = 0; i < 14; i++) {
      const x = K.fract(K.hash(i, 3) + t * (0.05 + 0.04 * K.hash(i, 4)) * (i % 2 ? 1 : -1)) * (W + 200) - 100;
      K.dot(ctx, x, 540 + 10 * (i % 2), 5, i % 2 ? '#ff5d6c' : '#fff1d0', 0.6);
    }
    // pillars under the elevated road
    for (let k = 1; k < NN; k += 2) {
      const u = nodeU(k), p = roadAt(u), w = roadW(u);
      ctx.fillStyle = K.lin(ctx, p.x - w * 0.2, 0, p.x + w * 0.2, 0, [[0, '#3a1252'], [1, '#22082f']]);
      ctx.fillRect(p.x - w * 0.16, p.y, w * 0.32, H - p.y);
    }
    // the road (the axon itself): membrane plum, a dashed lane line down its middle
    K.poly(ctx, band(ctx, 0, 1, 1, 40));
    ctx.fillStyle = K.lin(ctx, 0, 220, 0, 500, [[0, '#b2489e'], [1, '#5a1a6e']]); ctx.fill();
    ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = 'rgba(255,230,190,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = roadAt(i / 40); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); ctx.restore();

    // the signal: one leaves the far end every bar; it lands on node k at T + k eighths
    const T0 = c.bar0 - 3 * c.e8, period = 8 * c.e8;
    const flashAt = (k) => {              // the latest landing on node k, and how long ago
      let best = Infinity;
      for (let j = -2; j < 4; j++) { const tk = T0 + j * period + k * c.e8; if (tk <= t + 1e-6) best = Math.min(best, t - tk); }
      return best;
    };
    const sheen = K.seg(t, c.sleeve - 0.05, c.sleeve + 0.7), glowM = K.bump(t, c.myelin + 0.1, 0.45);
    const lamp = K.bump(t, (c.node + c.node2) / 2 + 0.1, 0.5);
    // sleeves (myelin), far to near; each sits between two nodes
    for (let k = 0; k < NN - 1; k++) {
      const ua = nodeU(k), ub = nodeU(k + 1), gap = 0.12 * (ub - ua);
      const P = band(ctx, ua + gap, ub - gap, 1.6, 10);
      const pm = roadAt((ua + ub) / 2), q = normalAt((ua + ub) / 2), w = roadW((ua + ub) / 2) * 0.8;
      ctx.save();
      ctx.shadowColor = 'rgba(20,0,30,0.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
      K.poly(ctx, P);
      ctx.fillStyle = K.lin(ctx, pm.x + q.nx * w, pm.y + q.ny * w, pm.x - q.nx * w, pm.y - q.ny * w, [[0, '#a8558e'], [0.35, '#e7a6c8'], [0.75, '#f8d4e2'], [1, '#fff3f6']]);
      ctx.fill();
      ctx.restore();
      // the sleeve's near end: its cut face shows the wrapped layers round the axon
      { const ue = ub - gap, pe = roadAt(ue), qe = normalAt(ue), we = roadW(ue) * 0.8;
        ctx.save(); ctx.translate(pe.x, pe.y); ctx.rotate(Math.atan2(qe.ny, qe.nx));
        ctx.fillStyle = '#eab2cf'; ctx.beginPath(); ctx.ellipse(0, 0, we, we * 0.34, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(160,70,130,0.55)'; ctx.lineWidth = 1 + 1.5 * ue;
        for (const k2 of [0.82, 0.64, 0.48]) { ctx.beginPath(); ctx.ellipse(0, 0, we * k2, we * 0.34 * k2, 0, 0, TAU); ctx.stroke(); }
        ctx.fillStyle = '#7a2a7e'; ctx.beginPath(); ctx.ellipse(0, 0, we * 0.33, we * 0.34 * 0.33, 0, 0, TAU); ctx.fill();
        ctx.restore(); }
      // the wraps (myelin is many layers wound round the axon): slanted lines
      ctx.save(); K.poly(ctx, P); ctx.clip();
      ctx.strokeStyle = 'rgba(170,90,140,0.3)'; ctx.lineWidth = 1 + 2 * (ua + ub) / 2;
      for (let s = 1; s < 6; s++) {
        const u = K.lerp(ua + gap, ub - gap, s / 6), p = roadAt(u), qq = normalAt(u), ww = roadW(u);
        ctx.beginPath(); ctx.moveTo(p.x + qq.nx * ww + qq.tx * ww * 0.35, p.y + qq.ny * ww + qq.ty * ww * 0.35); ctx.lineTo(p.x - qq.nx * ww - qq.tx * ww * 0.35, p.y - qq.ny * ww - qq.ty * ww * 0.35); ctx.stroke();
      }
      // the sheen on "sleeve" runs along each sleeve; all glow on "myelin"
      if (sheen > 0 && sheen < 1) {
        const u = K.lerp(ua + gap, ub - gap, sheen), p = roadAt(u);
        K.glow(ctx, p.x, p.y, roadW(u) * 1.4, '#ffffff', 0.5 * Math.sin(sheen * Math.PI));
      }
      ctx.restore();
      if (glowM > 0.02) { ctx.save(); ctx.globalCompositeOperation = 'screen'; K.poly(ctx, P); ctx.fillStyle = K.rgba('#ffd0e4', 0.35 * glowM); ctx.fill(); ctx.restore(); }
    }
    // nodes: the bare gaps, with sodium channels (orange) and a lamp; they flash as the signal lands
    for (let k = 0; k < NN; k++) {
      const u = nodeU(k), p = roadAt(u), q = normalAt(u), w = roadW(u);
      const age = flashAt(k), f = age < 0.6 ? Math.exp(-age / 0.16) : 0;
      // channels on the bare membrane
      for (let s = -2; s <= 2; s++) {
        const x = p.x + q.nx * w * 0.42 * (s / 2), y = p.y + q.ny * w * 0.42 * (s / 2);
        K.dot(ctx, x, y, 3 + 5 * u + 8 * f, NA, 0.55 + 0.45 * f);
      }
      // the lamp post beside the road (night highway), its head flaring with the node
      const top = { x: p.x + q.nx * w * 0.9, y: p.y - 70 - 120 * u };
      ctx.strokeStyle = '#2a0b3d'; ctx.lineWidth = 2 + 4 * u;
      ctx.beginPath(); ctx.moveTo(p.x + q.nx * w * 0.6, p.y + q.ny * w * 0.6); ctx.lineTo(top.x, top.y); ctx.stroke();
      K.glow(ctx, top.x, top.y, 30 + 60 * u + 70 * f, '#ffb347', 0.35 + 0.5 * Math.max(f, lamp));
      K.dot(ctx, top.x, top.y, 4 + 6 * u, '#fff1d0', 0.9);
      if (f > 0.02) K.glow(ctx, p.x, p.y, w * 1.6, NA, 0.7 * f);
    }
    // the signal itself: arcs from node to node, on the eighths
    for (let j = -2; j < 4; j++) {
      const Tj = T0 + j * period, s = (t - Tj) / c.e8;
      if (s < 0 || s >= NN - 1 + 0.6) continue;
      const k = Math.floor(s), p = s - k;
      if (k >= NN - 1) continue;
      const A = roadAt(nodeU(k)), Z = roadAt(nodeU(k + 1));
      const hgt = 0.45 * Math.hypot(Z.x - A.x, Z.y - A.y) + 20;
      const M = { x: (A.x + Z.x) / 2, y: (A.y + Z.y) / 2 - hgt };
      const at = (u) => ({ x: (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * M.x + u * u * Z.x, y: (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * M.y + u * u * Z.y });
      const e = K.ease.inOut(p), pts = [];
      for (let i = 0; i <= 16; i++) { const q2 = at(Math.max(0, e - 0.5) + (e - Math.max(0, e - 0.5)) * i / 16); pts.push([q2.x, q2.y]); }
      K.trace(ctx, pts, { col: GOLD, glow: '#ffb020', blur: 22, width: 4 + 8 * nodeU(k + 1), alpha: 0.95, core: '#fff6d6' });
      const hd = at(e);
      K.glow(ctx, hd.x, hd.y, 60 + 80 * nodeU(k + 1), GOLD, 0.85);
      K.dot(ctx, hd.x, hd.y, 10 + 12 * nodeU(k + 1), '#ffffff', 1);
    }
  }

  /* ================================================================ 'speed': riding the road, looking down it */
  const VP = { x: 520, y: 248 };
  const N2 = 9;
  const at2 = (d) => { const e = Math.pow(K.clamp(d), 0.62); return { x: K.lerp(1070, VP.x, e), y: K.lerp(830, VP.y, e), hw: 5 + 245 * Math.pow(1 - K.clamp(d), 2.2) }; };
  const flow2 = (t, c) => {
    const vF = 1 / c.e8, tau = 0.3, vS = 0.06;                 // fast: one node per eighth; after "strip", a crawl
    if (t < c.strip) return vF * (t - 63.7);
    const s = t - c.strip;
    return vF * (c.strip - 63.7) + vF * tau * (1 - Math.exp(-s / tau)) + vS * s;
  };
  function roadPoly(d0, d1, mul, n = 12) {
    const L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const d = K.lerp(d0, d1, i / n), p = at2(d);
      L.push([p.x - p.hw * mul * 0.82, p.y + p.hw * mul * 0.18]); R.push([p.x + p.hw * mul * 0.82, p.y - p.hw * mul * 0.18]);
    }
    return L.concat(R.reverse());
  }
  function drawSpeedShot(ctx, b, c) {
    const t = b.t;
    const stripP = K.smooth(K.seg(t, c.strip, c.sleeve2 + 0.25));      // 0 sleeved .. 1 bare
    const fast = 1 - K.smooth(K.seg(t, c.strip, c.strip + 0.5));
    K.sky(ctx, b.pal);
    ctx.fillStyle = K.lin(ctx, 0, 120, 0, VP.y + 30, [[0, 'rgba(255,90,150,0)'], [1, K.rgba('#ff7a8a', 0.35)]]); ctx.fillRect(0, 120, W, VP.y - 90);
    K.field(ctx, { seed: 9, n: 50, t, w: W, h: VP.y - 20, vx: -1, vy: 0, col: '#ffe3f1', alpha: 0.5, size: [0.4, 1.1], wobble: 1 });
    city(ctx, b, VP.y + 8, t * 10, 0.55);
    // the plain: dark ground running to the horizon
    ctx.fillStyle = K.lin(ctx, 0, VP.y, 0, H, [[0, '#2a0b3d'], [1, '#12021c']]); ctx.fillRect(0, VP.y + 6, W, H - VP.y);
    K.glow(ctx, VP.x, VP.y, 300, '#ff8fc8', 0.25 + 0.1 * b.hit);
    // speed streaks from the vanishing point (only while fast)
    if (fast > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
      for (let i = 0; i < 46; i++) {
        const a = TAU * K.hash(i, 5), sp = 1.6 + 1.4 * K.hash(i, 6);
        const u = K.fract(K.hash(i, 7) + t * sp * 0.9);
        const r0 = 30 + 900 * u * u, r1 = r0 + 40 + 260 * u * u;
        const col = i % 3 === 0 ? GOLD : i % 3 === 1 ? '#ff9ccf' : '#ffffff';
        ctx.strokeStyle = K.rgba(col, 0.5 * fast * K.smooth(u * 4)); ctx.lineWidth = 1 + 3 * u;
        ctx.beginPath(); ctx.moveTo(VP.x + Math.cos(a) * r0, VP.y + Math.sin(a) * r0 * 0.6); ctx.lineTo(VP.x + Math.cos(a) * r1, VP.y + Math.sin(a) * r1 * 0.6); ctx.stroke();
      }
      ctx.restore();
    }
    // the road (axon)
    K.poly(ctx, roadPoly(0, 1, 1, 30)); ctx.fillStyle = K.lin(ctx, 0, VP.y, 0, H, [[0, '#9a3a8e'], [1, '#5a1a6e']]); ctx.fill();
    const f = flow2(t, c);
    const nodes = [];
    for (let i = 0; i < N2; i++) nodes.push({ i, d: K.fract((i - f) / N2) });
    nodes.sort((p, q) => q.d - p.d);                                   // far first
    // the crawling signal on the bare road: its front creeps away from us (continuous conduction)
    const crawlFront = 0.4 + 0.035 * Math.max(0, t - c.strip);
    for (const nd of nodes) {
      const d0 = nd.d, d1 = Math.min(0.999, d0 + 1 / N2);
      // the sleeve between this node and the next one out, splitting and peeling away after "strip"
      if (stripP < 1 && d0 < 0.97) {
        const P = roadPoly(d0 + 0.012, d1 - 0.012, 1.55, 10);
        const p = at2((d0 + d1) / 2);
        const off = stripP * (60 + p.hw * 1.2);
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.globalAlpha = 1 - stripP;
          ctx.translate(side * off * 0.9, -off * 0.5 + side * off * 0.2);
          ctx.beginPath();
          const half = P.length / 2;
          const pts = side < 0 ? P.slice(0, half).concat([[p.x, p.y]]) : P.slice(half).concat([[p.x, p.y]]);
          if (stripP > 0.01) K.poly(ctx, pts); else K.poly(ctx, P);
          ctx.fillStyle = K.lin(ctx, 0, p.y - p.hw * 0.7, 0, p.y + p.hw * 0.5, [[0, '#fff3f6'], [0.4, '#f6cadd'], [1, '#b0609a']]);
          ctx.fill();
          ctx.strokeStyle = 'rgba(170,90,140,0.32)'; ctx.lineWidth = 1 + 3 * (1 - d0);
          for (let s2 = 1; s2 < 5; s2++) {
            const q = at2(K.lerp(d0, d1, s2 / 5));
            ctx.beginPath(); ctx.moveTo(q.x - q.hw * 1.1, q.y + q.hw * 0.3); ctx.lineTo(q.x + q.hw * 1.1, q.y - q.hw * 0.3); ctx.stroke();
          }
          if (stripP <= 0.01 && d0 > 0.1) {
            // the near end's cut face, facing us: the sleeve's wall in section, standing under the slab's near edge.
            // Its wrapped layers run round the plum axon core like the rings of a cut cable
            const e = at2(d0 + 0.012), hw2 = e.hw * 1.55 * Math.hypot(0.82, 0.18), th = 0.3 * e.hw;
            ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(-0.215);
            const band = (k) => { const ix = k * th * 0.5, iy = k * th * 0.5; K.rr(ctx, -hw2 + ix, iy, 2 * (hw2 - ix), th - 2 * iy, (th - 2 * iy) / 2); };
            band(0); ctx.fillStyle = K.lin(ctx, 0, 0, 0, th, [[0, '#f6d2dc'], [1, '#c07aa6']]); ctx.fill();
            ctx.strokeStyle = 'rgba(150,60,120,0.6)'; ctx.lineWidth = Math.max(1, th * 0.05);
            for (const k2 of [0.16, 0.32, 0.48]) { band(k2); ctx.stroke(); }
            band(0.64); ctx.fillStyle = '#8a3088'; ctx.fill();
            ctx.fillStyle = 'rgba(255,243,246,0.55)'; ctx.fillRect(-hw2 + th * 0.5, 0, 2 * hw2 - th, Math.max(1, th * 0.06));
            ctx.restore();
          }
          ctx.restore();
          if (stripP <= 0.01) break;
        }
      }
      // the node: orange channels across the bare gap; it flares as it passes under the signal (before "strip")
      const p = at2(d0);
      const pass = fast * Math.exp(-Math.pow((d0 - 0.4) / 0.05, 2));
      for (let s = -2; s <= 2; s++) K.dot(ctx, p.x + p.hw * 0.7 * (s / 2), p.y - p.hw * 0.15 * (s / 2), 2 + 9 * (1 - d0) + 14 * pass, NA, 0.6 + 0.4 * pass);
      if (pass > 0.05) K.glow(ctx, p.x, p.y, p.hw * 2.2, NA, 0.6 * pass);
      // lamp posts on both sides (they whoosh past while fast)
      for (const side of [-1, 1]) {
        const lx = p.x + side * p.hw * 1.9, ly = p.y - side * p.hw * 0.4;
        ctx.strokeStyle = '#1c0629'; ctx.lineWidth = 1 + 7 * (1 - d0);
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly - 30 - 380 * Math.pow(1 - d0, 2)); ctx.stroke();
        K.glow(ctx, lx, ly - 30 - 380 * Math.pow(1 - d0, 2), 18 + 90 * (1 - d0), '#ffb347', 0.4 + 0.4 * pass);
      }
    }
    // the bare road after "strip": every patch of membrane lights as the slow front passes it
    if (stripP > 0.01) {
      for (let k = 0; k < 70; k++) {
        const d = 0.05 + k * 0.012;
        const p = at2(d), behind = crawlFront - d;
        const lit = behind >= 0 ? Math.exp(-behind / 0.08) : 0;
        for (const side of [-1, 1]) K.dot(ctx, p.x + side * p.hw * 0.62, p.y - side * p.hw * 0.12, 2 + 6 * (1 - d), NA, stripP * (0.18 + 0.75 * lit));
      }
      // the front: a low, heavy glow, sagging and heaving as it drags itself on
      const fp = at2(crawlFront), heave = 0.5 + 0.5 * Math.sin(TAU * (t - c.strip) / 0.87);
      K.glow(ctx, fp.x, fp.y, fp.hw * 2.4, '#ff9a3d', (0.45 + 0.15 * heave) * stripP);
      ctx.save(); ctx.globalAlpha = stripP;
      ctx.fillStyle = K.rad(ctx, fp.x - fp.hw * 0.2, fp.y - fp.hw * 0.35, 2, fp.hw * 0.9, [[0, '#ffe0bf'], [0.5, '#ff9a3d'], [1, '#c2541f']]);
      ctx.beginPath(); ctx.ellipse(fp.x, fp.y - fp.hw * 0.18, fp.hw * (0.62 + 0.05 * heave), fp.hw * (0.3 - 0.04 * heave), -0.12, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // the signal we ride (before "strip"): a gold comet just ahead, leaping to the next node on every eighth
    if (fast > 0.02) {
      const p = at2(0.4);
      const ph = K.fract(f);
      const nxt = at2(0.4 + (1 - ph) / N2);
      const A = [p.x, p.y - p.hw * 0.25], Z = [nxt.x, nxt.y - nxt.hw * 0.2], M = [(A[0] + Z[0]) / 2, Math.min(A[1], Z[1]) - 70];
      const arc = [];
      for (let i = 0; i <= 18; i++) { const u = i / 18; arc.push([(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * M[0] + u * u * Z[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * M[1] + u * u * Z[1]]); }
      K.trace(ctx, arc, { col: GOLD, glow: '#ffb020', blur: 22, width: 6, alpha: 0.85 * fast, core: '#fff6d6' });
      K.glow(ctx, p.x, p.y - p.hw * 0.25, 110, GOLD, 0.8 * fast);
      K.glow(ctx, p.x, p.y - p.hw * 0.25, 40, '#fff6d6', 0.9 * fast);
      K.dot(ctx, p.x, p.y - p.hw * 0.25, 16, '#ffffff', fast);
    }
    // "270" (sung) and "mph" (the unit it speaks), from "two-seventy" until the sleeves come off
    const showN = K.smooth(K.seg(t, c.t270, c.t270 + 0.12)) * (1 - K.smooth(K.seg(t, c.strip, c.strip + 0.35)));
    if (showN > 0.01) {
      const pop = 1 + 0.18 * Math.exp(-Math.max(0, t - c.t270) / 0.12);
      ctx.save();
      ctx.translate(1040, 150); ctx.scale(pop, pop); ctx.rotate(-0.04);
      ctx.globalAlpha = showN;
      ctx.font = BP.font(128, 900); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
      ctx.shadowColor = 'rgba(255,170,30,0.95)'; ctx.shadowBlur = 34; ctx.fillStyle = GOLD;
      ctx.fillText('270', 70, 30);
      ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.strokeText('270', 70, 30);
      ctx.font = BP.font(40, 800); ctx.fillStyle = '#fff1d0'; ctx.textAlign = 'left';
      ctx.fillText('mph', 82, 30);
      ctx.restore();
    }
  }

  AP.scenes['myelin-highway'] = {
    draw(ctx, b) {
      const c = cues(b);
      if (b.opts.v === 'speed') drawSpeedShot(ctx, b, c);
      else drawSleeveShot(ctx, b, c);
      K.vignette(ctx, 0.45);
    },
  };
})();
