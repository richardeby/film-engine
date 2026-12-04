/* scenes/maze-print.js: EVERY REP LEAVES A PRINT IN THE MAZE.
   Verse 2, lines 31-32 (shot 98.56-102.03; "print" and "maze" are sung just after the cut, the trail is done by then):
     31 "Now here's the part that'll change how you look at your days,"   dusk over a maze of tall grass; a lifter on a
                                                                          platform at its edge starts his squats
     32 "every rep you put in leaves a print in the maze,"                each rep locks out ON a beat (beats 2, 4, 6 of the
                                                                          verse) and sends a gold pulse from the platform
                                                                          through the maze: rep 1 tramples a trail with
                                                                          glowing footprints, rep 2 wears it into a path,
                                                                          rep 3 (on "rep") paves it into a lit road
   The setting IS the story: the maze is the brain's paths; the road is the practised one.

   This file also holds the helpers the verse-2 scenes share, AP.v2c (joint rig, figure, rep clock). The other verse-2
   files read AP.v2c when they draw (all scene files load before the first frame), never at load time. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720;

  /* ===================================================================== AP.v2c: the verse-2 helpers */
  const V = AP.v2c = AP.v2c || {};
  /* two-link joint: the middle joint of a limb a -> c (lengths l1, l2), on the side `prefer` points to */
  V.ik = (a, c, l1, l2, prefer) => {
    const dx = c[0] - a[0], dy = c[1] - a[1], raw = Math.hypot(dx, dy);
    const d = K.clamp(raw, Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-4);
    const ux = raw > 1e-6 ? dx / raw : 0, uy = raw > 1e-6 ? dy / raw : 1;
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    let px = -uy, py = ux;
    if (px * prefer[0] + py * prefer[1] < 0) { px = -px; py = -py; }
    return [a[0] + ux * along + px * h, a[1] + uy * along + py * h];
  };
  V.add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  V.lerp2 = (a, b, u) => [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u)];
  /* last beat index with beats[i] <= t */
  V.beatIdx = (beats, t) => {
    let lo = 0, hi = beats.length - 1, ans = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (beats[m] <= t + 1e-6) { ans = m; lo = m + 1; } else hi = m - 1; }
    return ans;
  };
  /* a rep clock: tops land on every n-th grid beat counted from the beat at `anchor`.
     returns {k, u, t0, t1}: rep k runs t0 -> t1 (u = 0..1); t1 is the beat the rep locks out on */
  V.reps = (b, anchor, n) => {
    const B = b.T.beats, i0 = V.beatIdx(B, anchor + 0.02);
    const j = V.beatIdx(B, b.t);
    const k = Math.floor((j - i0) / n);
    const a = Math.max(0, Math.min(B.length - 1, i0 + n * k)), z = Math.max(0, Math.min(B.length - 1, i0 + n * (k + 1)));
    const t0 = B[a], t1 = z > a ? B[z] : t0 + n * 0.434;
    return { k, u: K.clamp((b.t - t0) / (t1 - t0)), t0, t1 };
  };
  /* a tapered capsule path from a (radius ra) to b (radius rb) */
  V.capsule = (ctx, a, b, ra, rb) => {
    const th = Math.atan2(b[1] - a[1], b[0] - a[0]);
    ctx.beginPath();
    ctx.arc(b[0], b[1], rb, th - Math.PI / 2, th + Math.PI / 2);
    ctx.arc(a[0], a[1], ra, th + Math.PI / 2, th + Math.PI * 1.5);
    ctx.closePath();
  };
  /* a side-view figure from its joints (facing the way the toes point). Rounded flat silhouette, rim light, no face.
     J: hip, shoulder, head, kneeN/ankleN/toeN (near leg), kneeF/ankleF/toeF, elbowN/handN, elbowF/handF
     o: {s, shirt, pants, skin, hair, shoe, rim, rimDir:[x,y], behind(ctx), mid(ctx), front(ctx)} */
  V.figure = (ctx, J, o) => {
    const s = o.s || 1, rim = o.rim || '#ffb36b', rd = o.rimDir || [1, -0.5];
    const rl = Math.hypot(rd[0], rd[1]) || 1, off = [rd[0] / rl * 2.8 * s, rd[1] / rl * 2.8 * s];
    const far = (c) => K.mixHex(c, '#14061e', 0.4);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = (pts, dx, dy) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0] + dx, p[1] + dy) : ctx.moveTo(p[0] + dx, p[1] + dy))); };
    const limb = (pts, w, col, lit) => {
      ctx.lineWidth = w;
      if (lit) { ctx.strokeStyle = rim; path(pts, off[0], off[1]); ctx.stroke(); }
      ctx.strokeStyle = col; path(pts, 0, 0); ctx.stroke();
    };
    const hand = (p, col, lit) => {
      if (lit) { ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(p[0] + off[0], p[1] + off[1], 7 * s, 0, K.TAU); ctx.fill(); }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0], p[1], 7 * s, 0, K.TAU); ctx.fill();
    };
    // far side, in shade
    limb([J.hip, J.kneeF, J.ankleF], 21 * s, far(o.pants), false);
    limb([J.ankleF, J.toeF], 12 * s, far(o.shoe), false);
    if (o.behind) o.behind(ctx);
    if (J.handF) { limb([J.shoulder, J.elbowF, J.handF], 13 * s, far(o.skin), false); hand(J.handF, far(o.skin), false); }
    // torso and neck
    limb([J.shoulder, V.lerp2(J.shoulder, J.head, 0.62)], 12 * s, o.skin, true);
    ctx.fillStyle = rim; V.capsule(ctx, V.add(J.hip, off), V.add(J.shoulder, off), 16 * s, 19 * s); ctx.fill();
    ctx.fillStyle = o.shirt; V.capsule(ctx, J.hip, J.shoulder, 16 * s, 19 * s); ctx.fill();
    // a soft fold of shade down the front of the shirt (flat depth)
    ctx.save(); V.capsule(ctx, J.hip, J.shoulder, 16 * s, 19 * s); ctx.clip();
    ctx.fillStyle = 'rgba(20,6,40,0.22)'; V.capsule(ctx, V.add(J.hip, off, -3.2), V.add(J.shoulder, off, -3.2), 16 * s, 19 * s); ctx.fill();
    ctx.restore();
    // near leg
    limb([J.hip, J.kneeN, J.ankleN], 22 * s, o.pants, true);
    limb([J.ankleN, J.toeN], 13 * s, o.shoe, true);
    // head: a round silhouette with a hair cap, no features
    const hr = 15 * s;
    ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(J.head[0] + off[0], J.head[1] + off[1], hr, 0, K.TAU); ctx.fill();
    ctx.fillStyle = o.skin; ctx.beginPath(); ctx.arc(J.head[0], J.head[1], hr, 0, K.TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(J.head[0], J.head[1], hr, 0, K.TAU); ctx.clip();
    const fx = o.facing || 1;
    ctx.fillStyle = o.hair; ctx.beginPath(); ctx.arc(J.head[0] - fx * hr * 0.42, J.head[1] - hr * 0.5, hr * 1.02, 0, K.TAU); ctx.fill();
    ctx.restore();
    if (o.mid) o.mid(ctx);
    if (J.handN) { limb([J.shoulder, J.elbowN, J.handN], 14 * s, o.skin, true); hand(J.handN, o.skin, true); }
    if (o.front) o.front(ctx);
    ctx.restore();
  };
  /* a soft contact shadow on the ground */
  V.shadow = (ctx, x, y, rx, ry, a = 0.45) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    ctx.fillStyle = K.rad(ctx, 0, 0, 0, rx, [[0, 'rgba(10,2,20,' + a + ')'], [1, 'rgba(10,2,20,0)']]);
    ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
  };
  /* a lifting plate seen side-on */
  V.plate = (ctx, x, y, r, col, rimCol, a = 1) => {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = K.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.1, [[0, K.mixHex(col, '#ffffff', 0.35)], [0.6, col], [1, K.mixHex(col, '#2a0c30', 0.4)]]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = rimCol; ctx.lineWidth = Math.max(1.5, r * 0.12); ctx.beginPath(); ctx.arc(x, y, r * 0.9, 0, K.TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,8,40,0.35)'; ctx.lineWidth = Math.max(1, r * 0.06); ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, K.TAU); ctx.stroke();
    ctx.fillStyle = '#2a1232'; ctx.beginPath(); ctx.arc(x, y, r * 0.2, 0, K.TAU); ctx.fill();
    ctx.restore();
  };
  /* polyline helpers: cumulative length and a point / prefix at a fraction of the length */
  V.measure = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return L; };
  V.at = (pts, L, u) => {
    const d = K.clamp(u) * L[L.length - 1];
    let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const f = (d - L[i - 1]) / Math.max(1e-9, L[i] - L[i - 1]);
    return { i, f, p: V.lerp2(pts[i - 1], pts[i], K.clamp(f)) };
  };
  V.prefix = (pts, L, u) => {
    if (u <= 0) return [];
    const q = V.at(pts, L, u);
    return pts.slice(0, q.i).concat([q.p]);
  };

  /* ===================================================================== the maze (a 9x9 block maze, seeded) */
  const N = 9;
  const ISO = { ox: 800, oy: 128, cw: 33, ch: 18, hh: 13 };
  const P = (gx, gy, h = 0) => [ISO.ox + (gx - gy) * ISO.cw, ISO.oy + (gx + gy) * ISO.ch - h];
  let MZ = null;
  const maze = () => MZ || (MZ = (() => {
    const wall = [];
    for (let x = 0; x < N; x++) { wall.push([]); for (let y = 0; y < N; y++) wall[x].push(true); }
    const R = (N - 1) / 2, r = K.rng(4242), seen = { '0,0': 1 }, stack = [[0, 0]];
    wall[1][1] = false;
    while (stack.length) {
      const [i, j] = stack[stack.length - 1];
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([di, dj]) => [i + di, j + dj, di, dj])
        .filter(([a, c]) => a >= 0 && c >= 0 && a < R && c < R && !seen[a + ',' + c]);
      if (!nb.length) { stack.pop(); continue; }
      const [a, c, di, dj] = nb[Math.floor(r() * nb.length)];
      wall[2 * i + 1 + di][2 * j + 1 + dj] = false; wall[2 * a + 1][2 * c + 1] = false;
      seen[a + ',' + c] = 1; stack.push([a, c]);
    }
    wall[1][N - 1] = false;          // the entrance: the near-left edge, by the lifter
    wall[N - 2][0] = false;          // the exit: the far-right edge, toward the sun
    // the route (BFS)
    const key = (x, y) => x * N + y, prev = {}, q = [[1, N - 1]];
    prev[key(1, N - 1)] = -1;
    while (q.length) {
      const [x, y] = q.shift();
      if (x === N - 2 && y === 0) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = x + dx, c = y + dy;
        if (a < 0 || c < 0 || a >= N || c >= N || wall[a][c] || prev[key(a, c)] !== undefined) continue;
        prev[key(a, c)] = key(x, y); q.push([a, c]);
      }
    }
    const route = [];
    for (let k = key(N - 2, 0); k !== -1; k = prev[k]) route.unshift([Math.floor(k / N) + 0.5, (k % N) + 0.5]);
    // keep the corners only
    const corners = [route[0]];
    for (let i = 1; i < route.length - 1; i++) {
      const a = route[i - 1], m = route[i], z = route[i + 1];
      if ((m[0] - a[0]) * (z[1] - m[1]) - (m[1] - a[1]) * (z[0] - m[0]) !== 0) corners.push(m);
    }
    corners.push(route[route.length - 1]);
    // the approach from the lifting platform (a curve over the field) and the way out toward the sun
    const app = [[0.6, 16.6], [1.3, 14.9], [1.9, 13.2], [1.6, 11.4], [1.5, 9.6]];
    const sm = [];
    for (let i = 0; i < app.length - 1; i++) {
      const p0 = app[Math.max(0, i - 1)], p1 = app[i], p2 = app[i + 1], p3 = app[Math.min(app.length - 1, i + 2)];
      for (let s = 0; s < 1; s += 0.125) {
        const s2 = s * s, s3 = s2 * s;
        sm.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * s + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * s2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * s3)));
      }
    }
    const G = sm.concat(corners).concat([[N - 1.5, -0.9], [N - 1.2, -2.2]]);
    const S = G.map(([x, y]) => P(x, y));
    return { wall, G, S, L: V.measure(S) };
  })());

  /* ===================================================================== story times */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, v0 = b.T.sections.find((s) => s.id === 'verse2').start;
    const i0 = V.beatIdx(B, v0 + 0.02);
    return {
      v0, tops: [2, 4, 6, 8, 10].map((n) => B[i0 + n]),      // the reps lock out on verse beats 2, 4, 6 (8 = the cut)
      rep: b.cue(32, 'rep'),
    };
  })());
  const PULSE = 0.9;   // seconds for a rep's pulse to run the whole route

  /* ===================================================================== the setting */
  function sky(ctx, b) {
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 260, [[0, '#1d0d2e'], [0.45, '#4a1c45'], [0.8, '#a8434a'], [1, '#ff8a5a']]);
    ctx.fillRect(0, 0, W, 262);
    // the sun, low over the far side of the maze; it breathes with the beat
    const sx = 1042, sy = 196, pulse = 0.5 * b.hit + 0.3 * b.beat.kick;
    K.glow(ctx, sx, sy, 330 + 40 * pulse, '#ff7a4a', 0.55 + 0.2 * pulse);
    ctx.fillStyle = K.rad(ctx, sx - 14, sy - 18, 4, 70, [[0, '#fff6d8'], [0.45, '#ffd27a'], [1, '#ff8a4a']]);
    ctx.beginPath(); ctx.arc(sx, sy, 62, 0, K.TAU); ctx.fill();
    // long dusk clouds drifting across it (far layer: slow), lit from below by the low sun
    [[1130, 120, 1.0, '#6a2450'], [640, 92, 0.8, '#55204a'], [250, 140, 0.9, '#7a2c55']].forEach(([x0, y, k, col], i) => {
      const x = x0 - ((b.t * (5 + 2 * i)) % 1600) + (i === 0 ? 0 : 0);
      const xx = ((x + 300) % 1600 + 1600) % 1600 - 300;
      ctx.save(); ctx.translate(xx, y); ctx.scale(k, k);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, 150, 13, 0, 0, K.TAU); ctx.ellipse(-40, -9, 60, 16, 0, 0, K.TAU); ctx.ellipse(36, -7, 46, 13, 0, 0, K.TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,160,110,0.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 1, 146, 12, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.restore();
    });
    // far hills (0.2x), then nearer hills (0.5x): soft rolling silhouettes lit from the sun side
    const hills = (base, amp, col, lit, par, seed) => {
      const sh = b.t * 3 * par;
      ctx.beginPath(); ctx.moveTo(0, 262);
      for (let x = 0; x <= W; x += 16) ctx.lineTo(x, base - amp * (0.6 + 0.4 * K.noise((x + sh) * 0.006, seed)) - amp * 0.35 * Math.sin((x + sh) * 0.004 + seed));
      ctx.lineTo(W, 262); ctx.closePath();
      ctx.fillStyle = K.lin(ctx, 0, base - amp, W, base, [[0, col], [1, lit]]); ctx.fill();
    };
    hills(214, 30, '#5a1f50', '#9a3d5a', 0.2, 3);
    hills(236, 26, '#3f1546', '#7a2c55', 0.5, 9);
  }
  function field(ctx, b) {
    ctx.fillStyle = K.lin(ctx, 0, 230, 0, H, [[0, '#5a2152'], [0.35, '#3f1645'], [1, '#1f0b2a']]);
    ctx.fillRect(0, 230, W, H - 230);
    // the low sun's sheen across the field
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K.rad(ctx, 1040, 240, 0, 520, [[0, 'rgba(255,120,80,0.35)'], [1, 'rgba(255,120,80,0)']]);
    ctx.fillRect(400, 230, 880, 490); ctx.restore();
  }
  /* tall grass tufts across the field (screen space, rows by depth) */
  function grass(ctx, b, y0, y1, n, seed, size, alpha) {
    const t = b.t, base = [], tips = [];
    for (let i = 0; i < n; i++) {
      const y = K.lerp(y0, y1, K.hash(i, seed)), x = K.hash(i, seed + 1) * (W + 80) - 40;
      const k = size * (0.6 + 0.8 * (y - y0) / Math.max(1, y1 - y0));
      const sway = (5 + 4 * K.hash(i, seed + 2)) * k * Math.sin(t * 1.9 - x * 0.012 + i) + 3 * k * K.noise(t * 0.7 + i * 0.3, seed);
      for (let j = -1; j <= 1; j++) {
        const bx = x + j * 5 * k, hgt = (22 + 14 * K.hash(i * 3 + j, seed + 4)) * k;
        const tx = bx + sway + j * 4 * k, ty = y - hgt;
        base.push([bx - 2 * k, y, bx + 2 * k, y, tx, ty, bx + sway * 0.4, y - hgt * 0.5]);
        tips.push([tx, ty, bx + sway * 0.55 + j * 3 * k, y - hgt * 0.55, 1.6 * k]);
      }
    }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#6a2860';
    ctx.beginPath();
    for (const [ax, ay, cx, cy, tx, ty, mx, my] of base) { ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.quadraticCurveTo(mx + 2, my, cx, cy); }
    ctx.fill();
    ctx.strokeStyle = K.rgba('#ff9f7a', 0.55 + 0.25 * b.hit); ctx.lineCap = 'round';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const [tx, ty, mx, my] of tips) { ctx.moveTo(mx, my); ctx.lineTo(tx, ty); }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  /* ===================================================================== the maze: floor, trail, hedges */
  function floor(ctx) {
    ctx.fillStyle = '#3a1340';
    K.poly(ctx, [P(0, 0), P(N, 0), P(N, N), P(0, N)]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,150,120,0.12)'; ctx.lineWidth = 1;
    ctx.stroke();
  }
  /* the trail, drawn on the ground in grid space (the iso transform lays every stroke flat) */
  function trail(ctx, b, c, M) {
    const t = b.t;
    const pre = (k) => V.prefix(M.G, M.L, (t - c.tops[k]) / PULSE);
    const strokeG = (pts, w, col, dash, off) => {
      if (pts.length < 2) return;
      ctx.strokeStyle = col; ctx.lineWidth = w;
      if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = off; } else ctx.setLineDash([]);
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    };
    ctx.save();
    ctx.transform(ISO.cw, ISO.ch, -ISO.cw, ISO.ch, ISO.ox, ISO.oy);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const p1 = pre(0), p2 = pre(1), p3 = pre(2);
    // 1: a trail trampled through the grass, footprints glowing in it
    strokeG(p1, 0.34, '#8a3a5e');
    strokeG(p1, 0.22, '#c0605e');
    if (p1.length > 1) {
      const fade = 1 - K.seg(t, c.tops[2] + 0.1, c.tops[2] + PULSE);   // the road covers them
      const Ls = V.measure(p1), tot = Ls[Ls.length - 1];
      for (let d = 0.18, n = 0; d < tot; d += 0.34, n++) {
        const q = V.at(p1, Ls, d / tot), a = p1[Math.max(0, q.i - 1)], z = p1[q.i];
        const ux = z[0] - a[0], uy = z[1] - a[1], ul = Math.hypot(ux, uy) || 1, side = n % 2 ? 0.07 : -0.07;
        const age = (tot - d) / tot;
        ctx.fillStyle = K.rgba('#ffe2a6', (0.55 + 0.45 * Math.exp(-age * 3)) * fade);
        ctx.beginPath(); ctx.ellipse(q.p[0] - uy / ul * side, q.p[1] + ux / ul * side, 0.06, 0.045, Math.atan2(uy, ux), 0, K.TAU); ctx.fill();
      }
    }
    // 2: worn into a path
    strokeG(p2, 0.56, '#7a2f50');
    strokeG(p2, 0.48, '#d98a62');
    strokeG(p2, 0.2, 'rgba(255,214,160,0.35)');
    // 3: paved into a lit road, its centre line flowing toward the sun
    if (p3.length > 1) {
      ctx.save(); ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 14 + 10 * b.hit;
      strokeG(p3, 0.78, '#ffcf5a'); ctx.restore();
      strokeG(p3, 0.68, '#2b1638');
      strokeG(p3, 0.08, K.rgba('#ffe08a', 0.9), [0.22, 0.2], -t * 3.2);
    }
    ctx.setLineDash([]);
    ctx.restore();
  }
  function hedges(ctx, b, M) {
    const t = b.t, hh = ISO.hh, blades = [], tips = [];
    const lit = 0.5 + 0.3 * b.hit;
    for (let s = 0; s <= 2 * (N - 1); s++) {
      for (let x = Math.max(0, s - N + 1); x <= Math.min(N - 1, s); x++) {
        const y = s - x;
        if (!M.wall[x][y]) continue;
        const A = P(x, y, hh), B = P(x + 1, y, hh), Cc = P(x + 1, y + 1, hh), D = P(x, y + 1, hh);
        const Bg = P(x + 1, y), Cg = P(x + 1, y + 1), Dg = P(x, y + 1);
        // the two faces we see, then the top (rim-lit on the sun side)
        K.poly(ctx, [Dg, Cg, Cc, D]); ctx.fillStyle = '#3a1144'; ctx.fill();
        K.poly(ctx, [Bg, Cg, Cc, B]); ctx.fillStyle = '#5c1f58'; ctx.fill();
        K.poly(ctx, [A, B, Cc, D]); ctx.fillStyle = '#7a2a6a'; ctx.fill();
        ctx.strokeStyle = K.rgba('#ff9a6a', lit); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
        // tall blades on top, swaying in a wave that rolls across the maze
        for (let k = 0; k < 4; k++) {
          const id = x * 31 + y * 7 + k, u = K.hash(id, 1), v = K.hash(id, 2);
          const base = P(x + 0.15 + 0.7 * u, y + 0.15 + 0.7 * v, hh);
          const hg = 10 + 9 * K.hash(id, 3);
          const sw = 3.5 * Math.sin(t * 2.3 - (x + y) * 0.55 + u * 2) + 1.5 * K.noise(t * 0.9 + id, 5);
          blades.push([base[0], base[1], base[0] + sw, base[1] - hg]);
          tips.push([base[0] + sw * 0.6, base[1] - hg * 0.55, base[0] + sw, base[1] - hg]);
        }
      }
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#8f3a7c'; ctx.lineWidth = 3;
    ctx.beginPath(); for (const [x0, y0, x1, y1] of blades) { ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0, y0 - 6, x1, y1); } ctx.stroke();
    ctx.strokeStyle = K.rgba('#ffb08a', 0.75 + 0.2 * b.hit); ctx.lineWidth = 2;
    ctx.beginPath(); for (const [x0, y0, x1, y1] of tips) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); } ctx.stroke();
  }

  /* ===================================================================== the lifter on his platform */
  const PLAT = { gx0: -2.3, gy0: 15.5, gx1: 1.1, gy1: 18.9, h: 10 };
  function platform(ctx, b) {
    const { gx0, gy0, gx1, gy1, h } = PLAT;
    const A = P(gx0, gy0, h), B = P(gx1, gy0, h), Cc = P(gx1, gy1, h), D = P(gx0, gy1, h);
    V.shadow(ctx, (D[0] + B[0]) / 2, (A[1] + Cc[1]) / 2 + 16, 170, 52, 0.5);
    K.poly(ctx, [P(gx0, gy1), P(gx1, gy1), Cc, D]); ctx.fillStyle = '#3b1c2c'; ctx.fill();
    K.poly(ctx, [P(gx1, gy0), P(gx1, gy1), Cc, B]); ctx.fillStyle = '#5a2a36'; ctx.fill();
    K.poly(ctx, [A, B, Cc, D]); ctx.fillStyle = K.lin(ctx, D[0], 0, B[0], 0, [[0, '#9a5a44'], [1, '#d99560']]); ctx.fill();
    // the rubber border and the wood planks of a lifting platform
    ctx.strokeStyle = 'rgba(40,10,30,0.45)'; ctx.lineWidth = 1.5;
    for (let k = 1; k < 4; k++) { const u = k / 4, p = V.lerp2(A, B, u), q = V.lerp2(D, Cc, u); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    ctx.strokeStyle = K.rgba('#ffcf9a', 0.5 + 0.3 * b.hit); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
    return { x: (A[0] + Cc[0]) / 2, y: (A[1] + Cc[1]) / 2 };
  }
  /* deadlift height (0 plates on the floor .. 1 locked out): lower under control, touch, pull, lock out ON the beat */
  const lift = (u) => (u < 0.1 ? 1 : u < 0.5 ? 1 - K.ease.inOut((u - 0.1) / 0.4) : u < 0.58 ? 0 : K.ease.inOut((u - 0.58) / 0.42));
  function lifter(ctx, b, c, at) {
    const s = 1.42, R = V.reps(b, c.v0, 2), h = lift(R.u);
    const ax = at.x - 10, ay = at.y + 2;
    const thigh = 50 * s, shin = 48 * s, torso = 64 * s, arm = 66 * s, plateR = 30 * s;
    // the hips rise and come through; the torso goes from over the bar to tall
    const hip = [ax - K.lerp(36, 5, h) * s, ay - K.lerp(63, 95, K.ease.out(h)) * s];
    const ang = K.lerp(-38, -87, K.smooth(h)) * Math.PI / 180, up = [Math.cos(ang), Math.sin(ang)], front = [-up[1], up[0]];
    const shoulder = V.add(hip, up, torso);
    const head = V.add(V.add(shoulder, up, 22 * s), front, 6 * s);
    // straight arms hang to the bar, which travels straight up over the middle of the foot
    const bx = ax + 12 * s, dx = bx - shoulder[0];
    let by = shoulder[1] + Math.sqrt(Math.max(0, arm * arm - dx * dx));
    by = Math.min(by, ay - plateR);                    // the plates rest on the platform
    const bar = [bx, by];
    const ankleN = [ax, ay], ankleF = [ax - 7 * s, ay - 2];
    const J = {
      hip, shoulder, head,
      ankleN, toeN: [ax + 17 * s, ay + 1], kneeN: V.ik(hip, ankleN, thigh, shin, [1, 0]),
      ankleF, toeF: [ax + 10 * s, ay - 1], kneeF: V.ik(hip, ankleF, thigh, shin, [1, 0]),
      handN: bar, elbowN: V.ik(shoulder, bar, 34 * s, 32 * s, [-1, 0.2]),
      handF: [bar[0] - 3, bar[1] - 2], elbowF: V.ik(shoulder, [bar[0] - 3, bar[1] - 2], 34 * s, 32 * s, [-1, 0.2]),
    };
    V.shadow(ctx, ax, ay + 4, 70, 14, 0.5);
    // the plates land on the platform: a puff of chalk dust
    const land = R.t0 + 0.5 * (R.t1 - R.t0), dust = b.t >= land ? K.clamp((b.t - land) / 0.45) : -1;
    V.figure(ctx, J, {
      s, shirt: '#21b8b0', pants: '#2b1d5c', skin: '#c98a6a', hair: '#2a1222', shoe: '#f2e8ff', rim: '#ffb46a', rimDir: [1, -0.6],
      behind: (g) => V.plate(g, bar[0] - 7, bar[1] - 3, plateR, '#a8405a', '#d8984a', 0.95),
      front: (g) => {
        g.strokeStyle = '#d8d0e8'; g.lineWidth = 5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(bar[0] - 10, bar[1] - 4); g.lineTo(bar[0] + 8, bar[1] + 3); g.stroke();
        V.plate(g, bar[0] + 4, bar[1] + 2, plateR, '#ff6f61', '#ffd06a');
      },
    });
    if (dust >= 0 && dust < 1) {
      for (let i = 0; i < 9; i++) {
        const a = Math.PI * (0.05 + 0.9 * K.hash(i, 3)), r = 18 + 70 * K.ease.out(dust) * (0.5 + 0.5 * K.hash(i, 4));
        K.dot(ctx, bar[0] + Math.cos(a) * r * (i % 2 ? 1 : -1), ay - 4 - Math.sin(a) * r * 0.35, 9 + 8 * dust, '#ffe0d0', 0.45 * (1 - dust));
      }
    }
    return { ax, ay, R };
  }

  /* ===================================================================== the pulses: each rep sends one through the maze */
  function pulses(ctx, b, c, M, L) {
    const t = b.t;
    c.tops.forEach((T, k) => {
      const age = t - T;
      // the lockout: a ring kicks out across the platform
      if (age >= 0 && age < 0.6) {
        const e = K.ease.out(age / 0.6);
        ctx.save(); ctx.translate(L.ax - 6, L.ay + 2); ctx.scale(1, 0.42);
        ctx.strokeStyle = K.rgba('#ffd34d', 0.85 * (1 - e)); ctx.lineWidth = 6 * (1 - e) + 1;
        ctx.beginPath(); ctx.arc(0, 0, 30 + 120 * e, 0, K.TAU); ctx.stroke(); ctx.restore();
      }
      const u = age / PULSE;
      if (u < 0 || u > 1.25) return;
      if (u <= 1) {
        // the bright head and a short comet tail along the route
        const tail = [];
        for (let q = 0; q <= 10; q++) tail.push(V.at(M.S, M.L, Math.max(0, u - 0.06 * q / 10)).p);
        const head = tail[0];
        K.trace(ctx, tail, { col: '#ffd34d', glow: '#ffb020', blur: 18, width: 7, alpha: 0.9, core: '#fff6d0' });
        K.glow(ctx, head[0], head[1] - 4, 60, '#ffb347', 0.75);
        K.dot(ctx, head[0], head[1] - 4, 13, '#fff4c8', 1);
      }
      // it bursts out of the far side, toward the sun
      const out = V.at(M.S, M.L, 0.985).p, f = K.bump(u, 1.02, 0.2);
      if (f > 0) { K.glow(ctx, out[0], out[1] - 6, 110 * f + 20, '#ffd34d', 0.8 * f); }
    });
    // once the road is paved, small signals keep running it, fast
    const paved = K.seg(t, c.tops[2] + PULSE * 0.9, c.tops[2] + PULSE * 1.3);
    if (paved > 0) {
      for (let i = 0; i < 7; i++) {
        const u = K.fract(t * 0.95 + i / 7), p = V.at(M.S, M.L, u).p;
        K.dot(ctx, p[0], p[1] - 3, 7, '#ffe08a', paved * 0.9 * Math.sin(Math.PI * u));
      }
    }
  }

  /* ===================================================================== the scene */
  AP.scenes['maze-print'] = {
    draw(ctx, b) {
      const c = cues(b), M = maze();
      sky(ctx, b);
      field(ctx, b);
      grass(ctx, b, 236, 300, 70, 11, 0.55, 0.85);          // far grass behind the maze
      floor(ctx);
      trail(ctx, b, c, M);
      hedges(ctx, b, M);
      grass(ctx, b, 300, 440, 46, 23, 0.95, 0.9);           // tall grass around the maze and the platform
      const at = platform(ctx, b);
      const L = lifter(ctx, b, c, at);
      pulses(ctx, b, c, M, L);
      // fireflies over the field, more with the energy
      K.field(ctx, { seed: 77, n: Math.round(18 + 18 * b.energy), t: b.t, x0: 120, y0: 120, w: 1080, h: 330, vx: 10, vy: -7, col: '#ffd58a', alpha: 0.7, size: [0.8, 2.2], wobble: 18 });
      // the near grass, dark and slow, where the words sit
      grass(ctx, b, 470, 760, 40, 37, 2.2, 0.55);
      K.vignette(ctx, 0.5);
    },
  };
})();
