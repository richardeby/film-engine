/* ============================================================================
   HANDS  -  painted hands for medium and close shots  [closeup-lab]
   Below HANDS.MIN_PX (the hand's length on screen) the figure keeps its one-shape
   mitten hand, so wide shots and every existing frame are unchanged. Above it the
   hand is a palm and five fingers, each a tapered gouache mass with its own rim on
   the light side, so the fingers separate by light, not by outlines.

   The pose of each hand (per simulation tick, in S.handPose) comes from, in order:
     1. the default: relaxed;
     2. the cast entry's own keys: hands: { r: [[t, 'point'], [t, 'relaxed']], l: [...] };
     3. keys the moves push (A.handKeys: point points, handOver opens, reaches and grips);
     4. what the hand holds: a held prop or a thing grips; a rifle or pistol in the hands grips.
   Poses: relaxed, fist, point, open (palm up, an offer), grip, reach, flat. They blend.
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp, smooth, css } = SE;
  const V = SE.FIG.V;
  const { add, sub, mul, madd, dot, norm, cross } = V;
  const HANDS = {};
  HANDS.MIN_PX = 46;   // hand length (wrist to fingertip) on screen where the painted hand starts

  HANDS.POSES = {
    relaxed: { curl: 0.38, spread: 0.08, point: 0, thumb: 0.3, palm: 0 },
    fist: { curl: 1.0, spread: 0, point: 0, thumb: 1.0, palm: 0 },
    point: { curl: 1.0, spread: 0, point: 1, thumb: 0.85, palm: 0 },
    open: { curl: 0.06, spread: 0.55, point: 0, thumb: 0.0, palm: 1 },
    grip: { curl: 0.78, spread: 0.04, point: 0, thumb: 0.8, palm: 0, grip: 1 },
    reach: { curl: 0.22, spread: 0.4, point: 0, thumb: 0.15, palm: 0.35 },
    flat: { curl: 0.02, spread: 0.06, point: 0, thumb: 0.1, palm: 0 },
  };
  const KEYS = ['curl', 'spread', 'point', 'thumb', 'palm', 'grip'];
  const vec = (p) => { const P = typeof p === 'string' ? HANDS.POSES[p] || HANDS.POSES.relaxed : p; const o = {}; for (const k of KEYS) o[k] = P[k] || 0; return o; };
  const blend = (a, b, u) => { const o = {}; for (const k of KEYS) o[k] = lerp(a[k], b[k], u); return o; };
  /* keys [[t, pose], ...] (scene seconds) -> pose at t; blends over 0.18 s into each key */
  function fromKeys(keys, t, base) {
    let cur = base;
    for (const k of keys) {
      if (t < k[0] - (k[2] || 0.18)) break;
      const u = SE.easeInOut(clamp((t - (k[0] - (k[2] || 0.18))) / (k[2] || 0.18), 0, 1));
      cur = blend(cur, vec(k[1]), u);
    }
    return cur;
  }

  HANDS.poseOf = function (A, chan, S, t, W) {
    const out = [vec('relaxed'), vec('relaxed')];
    const own = A.o && A.o.hands;
    const mk = A.handKeys;   // pushed by the moves: {t, side: 'l'|'r', pose, blend}
    for (let i = 0; i < 2; i++) {
      const sd = i ? 'r' : 'l';
      let p = out[i];
      if (mk && mk.length) { const ks = mk.filter((k) => k.side === sd).map((k) => [k.t, k.pose, k.blend]).sort((a, b) => a[0] - b[0]); if (ks.length) p = fromKeys(ks, t, p); }
      if (own && own[sd]) p = fromKeys(own[sd], t, p);
      out[i] = p;
    }
    // what the hands hold
    for (const it of A.items || []) {
      if (!it) continue;
      if (it.weapon && A.mx && A.mx.mode && A.mx.mode !== 'back') {
        const wR = A.mx.wR === undefined ? 1 : A.mx.wR, wL = A.mx.wL === undefined ? 0 : A.mx.wL;
        out[1] = blend(out[1], vec('grip'), clamp(wR, 0, 1)); out[0] = blend(out[0], vec('grip'), clamp(wL, 0, 1));
      } else if (it.thing) {
        const T = it.thing; if (T.owner === A.name) out[T.hand] = blend(out[T.hand], vec('grip'), smooth(0, 0.12, t - (T.ta || 0)));
      } else if (it.kind && it.kind.indexOf('held-') === 0 && it.o && !it.weapon) {
        const o = it.o; if ((o.from === undefined || t >= o.from) && (o.until === undefined || t < o.until)) { const h = o.hand === undefined ? 1 : o.hand; out[h] = vec('grip'); if (o.hand2 !== undefined && S && S.gripT && S.gripT[o.hand2]) out[o.hand2] = vec('grip'); }   // [moves2-lab] hand2: a two-handed hold grips with both (while both are on the shaft)
      }
    }
    return out;
  };

  /* like FACE.wants: only in a shot with closeups: true (or look.hands: true), and only when the hand is big */
  HANDS.wants = function (look, px, mirror, L) {
    if (mirror) return false;
    const f = look.hands;
    if (f === false) return false;
    if (f === true) return true;
    const shot = L && L.st && L.st.shot;
    if (!shot || !shot.closeups) return false;
    return px >= HANDS.MIN_PX;
  };

  const ribbon = (pts, ws, a, b) => SE.FIG.ribbon(pts, ws, a, b);
  const chaikin = (p, n) => SE.FIG.chaikin(p, n);
  const rotTo = (v, toward, ang) => { // rotate unit v toward unit 'toward' (perpendicular-ised) by ang
    const w = norm(sub(toward, mul(v, dot(toward, v))));
    return norm(add(mul(v, Math.cos(ang)), mul(w, Math.sin(ang))));
  };

  /* hand = { i, A (the arm), d } ; K = { S, B, look, L, cam, ox, oy, ra, rimC, col } */
  HANDS.draw = function (ctx, hand, K) {
    const { S, B, look, L, cam } = K;
    const i = hand.i, Arm = S.arms[i], sg = i ? 1 : -1;
    const pose = (S.handPose && S.handPose[i]) || vec('relaxed');
    const H = B.H;
    const pk = (p) => cam.pk(p[0], p[1], p[2], false);
    const fc = S.fc;
    const D = norm(Arm.hd);
    // the thumb side (the body's front) and the palm normal (toward the body's middle), then the palm turned up for an offer
    let T = sub(fc.F, mul(D, dot(fc.F, D))); if (Math.hypot(T[0], T[1], T[2]) < 1e-3) T = sub(fc.U, mul(D, dot(fc.U, D))); T = norm(T);
    if (S.gripT && S.gripT[i]) { const g = sub(S.gripT[i], mul(D, dot(S.gripT[i], D))); if (Math.hypot(g[0], g[1], g[2]) > 1e-3) T = norm(g); }   // [moves2-lab] a follow prop: the thumb side is the prop's axis, so the fist wraps it
    let N = mul(fc.R, -sg); N = norm(sub(sub(N, mul(D, dot(N, D))), mul(T, dot(N, T))));
    if (pose.palm > 0.01) {   // turn the palm up (an offering hand): roll about D
      let up = sub([0, 1, 0], mul(D, dot([0, 1, 0], D)));
      if (Math.hypot(up[0], up[1], up[2]) > 1e-3) {
        up = norm(up);
        const N2 = norm(add(mul(N, 1 - pose.palm), mul(up, -pose.palm * 1.0)));   // the palm faces up: its normal (out of the palm) points up -> N toward up... the fingers curl toward N
        N = norm(sub(N2, mul(D, dot(N2, D))));
        T = norm(cross(N, D)); if (dot(T, fc.F) < 0) T = mul(T, -1);
      }
    }
    // N: the side the palm faces (fingers curl toward it). For the offer the palm faces up, so the fingers curl up.
    if (pose.palm > 0.01) N = mul(N, -1);
    const wr = Arm.wr;
    const hl = B.hand;                    // wrist to fingertip
    const pw = B.wHand * 0.95;            // palm half width
    const palmL = hl * 0.5;
    const kn = madd(wr, D, palmL);
    const fingers = [
      { x: 0.74, len: 0.45, w: 0.255 }, { x: 0.25, len: 0.5, w: 0.265 }, { x: -0.24, len: 0.47, w: 0.25 }, { x: -0.7, len: 0.37, w: 0.22 },
    ];
    const rimC = K.rimC, ra = K.ra;
    const kH = pk(kn)[3];
    const rimW = clamp(0.006 * H * kH, 1.2, 4.5);
    const ol = Math.hypot(K.ox, K.oy) || 1, ox = K.ox / ol * rimW, oy = K.oy / ol * rimW;
    const skin = look.skin || '#7a4c34';
    const parts = [];
    const add2 = (d, poly, k, rk) => parts.push({ d, poly, k: k === undefined ? 1 : k, rk: rk === undefined ? 1 : rk });
    const palmC = pk(madd(wr, D, palmL * 0.5));
    fingers.forEach((fg, j) => {
      const curlJ = j === 0 ? lerp(pose.curl, 0, pose.point) : pose.curl;
      const spreadA = (j === 0 ? 0.16 : j === 1 ? 0.05 : j === 2 ? -0.05 : -0.16) * (pose.spread * 1.6 + 0.15);
      let dir = norm(add(mul(D, Math.cos(spreadA)), mul(T, Math.sin(spreadA))));
      const base = madd(madd(kn, T, fg.x * pw), D, -Math.abs(fg.x) * 0.06 * hl);
      const L3 = fg.len * hl;
      const segs = [0.46, 0.31, 0.23];
      const angs = [1.5, 1.65, 1.2].map((a) => a * curlJ * (pose.grip ? 0.92 : 1));
      const pts = [madd(base, D, -0.04 * hl), base];
      let p = base;
      for (let s = 0; s < 3; s++) { dir = rotTo(dir, N, angs[s]); p = madd(p, dir, segs[s] * L3); pts.push(p); }
      const sp = pts.map(pk);
      const w0 = fg.w * pw;
      const ws = sp.map((q, s) => w0 * q[3] * [1.05, 1.0, 0.92, 0.82, 0.7][s]);
      const poly = chaikin(ribbon(sp.map((q) => [q[0], q[1]]), ws, 0.6, 1), 1);
      const dTip = sp[sp.length - 1][2], dMid = sp[2][2];
      add2(Math.min(dTip, dMid) - 0.0005 + (dTip > palmC[2] + 0.002 ? 0.004 : -0.002), poly, 1 - 0.04 * j, 1);
      parts[parts.length - 1].axis = sp.map((q) => [q[0], q[1]]); parts[parts.length - 1].ws = ws; parts[parts.length - 1].finger = j;
    });
    // the thumb: from the heel of the palm on the thumb side; across the palm when it closes
    {
      const tb = madd(madd(madd(wr, D, 0.13 * hl), T, pw * 0.72), N, pw * 0.18);
      const open = norm(add(mul(D, 0.55), mul(T, 0.85)));
      const closed = norm(add(add(mul(D, 0.62), mul(N, 0.62)), mul(T, -0.25)));
      let dir = norm(V.vlerp(open, closed, pose.thumb));
      const L1 = 0.21 * hl, L2 = 0.16 * hl;
      const p1 = madd(tb, dir, L1);
      dir = rotTo(dir, N, 0.5 * pose.thumb + 0.1);
      const p2 = madd(p1, dir, L2);
      const sp = [madd(tb, D, -0.05 * hl), tb, p1, p2].map(pk);
      const ws = sp.map((q, s) => pw * 0.3 * q[3] * [1.3, 1.15, 0.95, 0.78][s]);
      const poly = chaikin(ribbon(sp.map((q) => [q[0], q[1]]), ws, 0.6, 1), 1);
      add2(Math.min(sp[2][2], sp[3][2]) - 0.0008 + (sp[3][2] > palmC[2] + 0.002 ? 0.004 : -0.002), poly, 1.02, 1);
    }
    // the palm: wrist to the knuckles, a little wider at the knuckles, the heel of the thumb
    {
      const c = (a, b) => pk(madd(madd(wr, D, a * hl), T, b * pw));
      const pts = [c(-0.02, -0.62), c(0.18, -0.9), c(0.47, -0.98), c(0.53, -0.4), c(0.54, 0.35), c(0.49, 0.98), c(0.3, 1.02), c(0.12, 0.85), c(-0.02, 0.6)];
      const poly = chaikin(pts.map((q) => [q[0], q[1]]), 2);
      add2(palmC[2], poly, 0.98, 1);
    }
    parts.sort((a, b) => b.d - a.d);
    /* the hand is ONE painted mass (palm, fingers and thumb in one rim-lit fill), so the rim runs only on its
       outline; the fingers then separate by value: a darker stroke along each finger's shadow side */
    const all = SE.FIG.pathOf(parts.map((p) => p.poly));
    SE.Paint.rim(ctx, all, K.col(skin, 1), rimC, ox, oy, ra);
    ctx.save(); all(ctx); ctx.clip();
    const lx = K.ox / ol, ly = K.oy / ol;
    for (const p of parts) {
      if (p.finger === undefined) continue;
      const ax = p.axis; if (!ax || ax.length < 3) continue;
      // the side of the finger away from the light
      const side = ax.map((q, s2) => { const a = ax[Math.max(s2 - 1, 0)], b = ax[Math.min(s2 + 1, ax.length - 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl; let nx = -ty, ny = tx; if (nx * lx + ny * ly > 0) { nx = -nx; ny = -ny; } return [q[0] + nx * p.ws[s2] * 0.62, q[1] + ny * p.ws[s2] * 0.62]; });
      ctx.fillStyle = K.col(skin, 0.62); ctx.globalAlpha = 0.55;
      const pts = side.slice(1), n = pts.length;
      const L2 = [], R2 = [];
      for (let s2 = 0; s2 < n; s2++) { const a = pts[Math.max(s2 - 1, 0)], b = pts[Math.min(s2 + 1, n - 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const w = Math.max(0.6, p.ws[s2 + 1] * 0.32) * (1 - s2 / (n + 0.5)); L2.push([pts[s2][0] - dy * w, pts[s2][1] + dx * w]); R2.push([pts[s2][0] + dy * w, pts[s2][1] - dx * w]); }
      ctx.beginPath(); L2.forEach((q, s2) => (s2 ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); for (let s2 = n - 1; s2 >= 0; s2--) ctx.lineTo(R2[s2][0], R2[s2][1]); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.restore();
    // knuckle accents on a fist or a grip (value, not outline)
    if (pose.curl > 0.6 && kH * hl > 70) {
      ctx.fillStyle = K.col(skin, 0.7); ctx.globalAlpha = 0.35 * smooth(0.6, 1, pose.curl);
      for (const fg of fingers.slice(1)) { const q = pk(madd(madd(kn, T, fg.x * pw), D, 0.02 * hl)); ctx.beginPath(); ctx.ellipse(q[0], q[1], 0.05 * pw * q[3], 0.035 * pw * q[3], 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
  };

  SE.HANDS = HANDS;
  window.HANDS = HANDS;
})(window.SE);
