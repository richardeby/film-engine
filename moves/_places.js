/* Group 3 helpers (moving through places), shared by fall, collapse, stumble, runPanic, jump,
   vault, climbLedge and climbLadder. Also a staging prop: MOVES.places.ladder (rails and rungs,
   rim-lit like everything else).
   Heights: the scenes keep the sand flat (ground = 0), so anything off the ground (a ledge top,
   a rung, a wall top) is given as an ABSOLUTE height: step `y` and pelvis `ph` are world metres. */
(function () {
  'use strict';
  const M = MOVES, V = M.V, { clamp, lerp, smooth } = SE;
  const PL = M.places = {};

  /* local time (s after the move begins) at which foot i is planted again (0 = planted now) */
  PL.footFree = (X, i) => {
    const st = X.A.feet[i].steps; let k = -1;
    for (let j = 0; j < st.length; j++) { if (st[j].t0 <= X.t0 + 1e-9) k = j; else break; }
    return k >= 0 && st[k].t1 > X.t0 ? st[k].t1 - X.t0 : 0;
  };
  /* height of the planted foot i (absolute) */
  PL.footY = (X, i) => X.plants[i].p.y;
  /* sample fn(t) -> channels into linear keys every dt between t0 and t1 */
  PL.curve = (t0, t1, dt, fn) => { const out = []; const n = Math.max(1, Math.round((t1 - t0) / dt)); for (let k = 0; k <= n; k++) { const t = t0 + (t1 - t0) * k / n; out.push({ t, c: fn(t), e: 'lin' }); } return out; };
  /* where the actor's heading ray enters and leaves a box (distances along the heading, from the root) */
  PL.crossing = (X, b) => {
    const F = X.fr.F, o = [X.x0, X.z0];
    let t0 = -1e9, t1 = 1e9;
    for (const [lo, hi, oi, di] of [[b.x0, b.x1, o[0], F[0]], [b.z0, b.z1, o[1], F[2]]]) {
      if (Math.abs(di) < 1e-6) { if (oi < lo || oi > hi) return null; continue; }
      let a = (lo - oi) / di, c = (hi - oi) / di; if (a > c) { const s = a; a = c; c = s; }
      t0 = Math.max(t0, a); t1 = Math.min(t1, c);
    }
    return t1 >= t0 ? { near: t0, far: t1, top: b.y1 } : null;
  };
  /* a bump: 0 before t0, rises over `rise`, holds `hold`, falls over `fall` */
  PL.bump = (t, t0, rise, hold, fall) => (t < t0 ? 0 : t < t0 + rise ? smooth(0, 1, (t - t0) / rise) : t < t0 + rise + hold ? 1 : 1 - smooth(0, 1, (t - t0 - rise - hold) / fall));
  /* elbow hints for hands braced on the ground: elbows back, out and up */
  PL.braceHints = (X) => ({
    lHint: V.norm(V.add(V.add(V.mul(X.fr.F, -0.5), V.mul(X.fr.R, -0.65)), [0, 0.55, 0])),
    rHint: V.norm(V.add(V.add(V.mul(X.fr.F, -0.5), V.mul(X.fr.R, 0.65)), [0, 0.55, 0])),
  });

  /* A foot moved along any path (the engine's swing is one fixed arc): a chain of short swings,
     one per ~frame, through fn(u) -> [f, s, y, pitch] (action frame, absolute y). The foot is not
     planted while on the path; the last point is where it lands (then planted, with `hold`). */
  PL.footPath = (foot, t0, t1, fn, o) => {
    o = o || {};
    const n = Math.max(2, Math.ceil((t1 - t0) / (o.dt || 0.042)));
    const out = [];
    for (let k = 1; k <= n; k++) {
      const u = k / n, p = fn(u), pp = fn((k - 1) / n);
      out.push({ foot, t0: t0 + (t1 - t0) * (k - 1) / n, t1: t0 + (t1 - t0) * u, to: [p[0], p[1]], y: p[2], th: o.th || 0, lift: 0,
        pOff: pp[3] || 0, pStrike: p[3] || 0, hold: k === n ? (o.hold || 0) : (p[3] || 0) });
    }
    return out;
  };

  /* a path through waypoints [[f, s, y, pitch], ...] at u = 0..1 (piecewise smooth) */
  PL.via = (pts) => (u) => {
    const n = pts.length - 1, x = Math.min(Math.max(u, 0), 1) * n, k = Math.min(Math.floor(x), n - 1), v = SE.smooth(0, 1, x - k);
    return pts[k].map((a, j) => a + ((pts[k + 1][j] === undefined ? a : pts[k + 1][j]) - a) * v);
  };
  /* walk to a point at begin time (the target can depend on where the actor is) */
  PL.walkTo = (fn, o) => { const w = M.walk(Object.assign({ to: [0, 0] }, o || {})); w.pre = (A) => { w.core.o.path = [fn(A)]; }; return w; };

  /* ---------------- staging prop: a ladder ----------------
     PLACES ladder: { x, z (foot of the rails), w, h (top), lean (how far the top sits toward +z),
     spacing (rungs), first (first rung height), col }. zAt(y) is the rails' z at height y. */
  PL.ladder = function (o) {
    const L = Object.assign({ w: 0.46, h: 2.7, lean: 0.42, spacing: 0.3, first: 0.3, col: '#6a4c38', depthBias: 0 }, o);
    L.kind = 'ladder'; L.layer = 'near';
    L.zAt = (y) => L.z + L.lean * y / L.h;
    L.rungs = []; for (let y = L.first; y < L.h + 0.01; y += L.spacing) L.rungs.push(+y.toFixed(3));
    L.rungAt = (k) => ({ y: L.rungs[k], z: L.zAt(L.rungs[k]) });
    L.depth = (cam) => cam.toCam(L.x, 0, L.z + L.lean * 0.5)[2];
    L.draw = function (ctx, cam, st, mirror) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const pr = (p) => cam.pk(p[0], p[1], p[2], mirror);
      const polys = [];
      for (const sx of [-1, 1]) {
        const a = [L.x + sx * L.w / 2, -0.02, L.z], b = [L.x + sx * L.w / 2, L.h + 0.16, L.zAt(L.h + 0.16)];
        const pts = [a, V.vlerp(a, b, 0.33), V.vlerp(a, b, 0.66), b].map(pr);
        polys.push(FIG.chaikin(FIG.ribbon(pts, pts.map((p) => 0.026 * p[3]), 0.5, 0.6), 1));
      }
      for (const y of L.rungs) {
        const z = L.zAt(y);
        const pts = [[L.x - L.w / 2, y, z], [L.x, y, z], [L.x + L.w / 2, y, z]].map(pr);
        polys.push(FIG.chaikin(FIG.ribbon(pts, pts.map((p) => 0.017 * p[3]), 0.3, 0.3), 1));
      }
      const c = pr([L.x, L.h * 0.6, L.zAt(L.h * 0.6)]);
      let lx = st.sunXY[0] - c[0], ly = st.sunXY[1] - c[1]; const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
      const rw = clamp(0.012 * c[3], 0.8, 2.4);
      SE.Paint.rim(ctx, FIG.pathOf(polys), SE.css(st.shade(L.col, 0.82)), SE.css(st.pal.rim), lx * rw, ly * rw, st.rimA * 0.95);
    };
    L.shadow = function (ctx, cam, sd, tanE) {
      ctx.strokeStyle = '#000'; ctx.lineCap = 'round';
      const g = (p) => { const hh = p[1] / tanE; return cam.p(p[0] + sd[0] * hh, 0, p[2] + sd[2] * hh); };
      for (const sx of [-1, 1]) {
        const pa = g([L.x + sx * L.w / 2, 0, L.z]), pb = g([L.x + sx * L.w / 2, L.h, L.zAt(L.h)]);
        ctx.lineWidth = Math.max(1, 0.05 * cam.pxPerMXZ(L.x, L.z)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      }
    };
    return L;
  };
})();
