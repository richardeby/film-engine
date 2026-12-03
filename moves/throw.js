/* throwAt: an overarm throw of a small object (stone, grenade) at a point.
   MOVES.throwAt({ at:[x,z], power = 1, what:'stone'|'grenade' })
   Turns side-on, weight back, the throwing arm cocks behind the head while the other arm points
   at the target, the front foot steps toward it, hips then chest then arm whip through, release
   high and in front, follow-through over the front leg with the back foot stepping up.
   The object is a temporary item: in the hand, then a ballistic arc that lands on the point,
   bounces once and rolls to a stop. */
(function () {
  const M = MOVES, V = M.V;
  function missile(o, getHand) {
    return {
      kind: 'thrown', frames: [], cur: null, rel: null,
      update(t, A, S) {
        if (this.rel === null || t < this.rel.t) { const h = getHand(A, S); this.cur = h ? { p: h } : null; return; }
        const r = this.rel, u = t - r.t;
        let p, land = r.T;
        if (u < land) { p = V.add(r.p0, V.mul(r.v0, u)); p[1] -= 4.9 * u * u; }
        else {
          const u2 = u - land, vb = [r.v0[0] * 0.35, -(r.v0[1] - 9.8 * land) * 0.28, r.v0[2] * 0.35], tb = 2 * vb[1] / 9.8;
          if (u2 < tb) { p = V.add(r.p1, V.mul(vb, u2)); p[1] -= 4.9 * u2 * u2; }
          else { const u3 = u2 - tb, roll = 0.45 * (1 - Math.exp(-u3 / 0.35)); p = V.add(V.add(r.p1, [vb[0] * tb, 0, vb[2] * tb]), V.mul(V.norm([vb[0], 0, vb[2]]), roll)); }
          p[1] = Math.max(p[1], A.ground(p[0], p[2]) + 0.04);
        }
        this.cur = { p };
      },
      store(fi) { this.frames[fi] = this.cur ? { p: this.cur.p.slice() } : null; },
      part(S, cam, st, fi, A, mirror) {
        const f = this.frames[fi]; if (!f) return null;
        const q = cam.pk(f.p[0], f.p[1], f.p[2], mirror);
        return { d: q[2] - 0.01, kind: 'thrown', draw(ctx, P) {
          const r = Math.max(2, 0.045 * q[3]);
          SE.Paint.rim(ctx, (c) => { c.beginPath(); c.ellipse(q[0], q[1], r, r * 0.85, 0.3, 0, Math.PI * 2); }, P.col(o.what === 'grenade' ? '#3a4234' : '#5a4e46', 0.9), P.rimC, P.ox * 0.6, P.oy * 0.6, P.ra);
        } };
      },
    };
  }
  M.def('throwAt', { group: 1, call: 'throwAt({ at:[x,z], power:1 })', params: "at [x,z] landing point, power (speed of the throw), what ('stone'|'grenade')" }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, A = X.A;
    const tgt = M.xz(o.at);
    const thT = X.headingTo(tgt), d0 = X.rel(thT);
    const side = d0 - 0.9;                                   // side-on: left shoulder to the target
    const ax = M.axes(d0), w = B.stanceHalf;
    const at = (f, s) => [ax.F[0] * f + ax.R[0] * s, ax.F[1] * f + ax.R[1] * s];
    const pw = o.power || 1;
    const tRel = 0.86 / pw > 0.7 ? 0.86 : 0.86;
    const hand = (A2, S) => V.madd(S.arms[1].wr, S.arms[1].hd, 0.05 * H);
    const item = missile(o, hand);
    A.items.push(item);
    return {
      dur: 1.55,
      begin(A2, t) { item.t0 = t; },
      root: [{ t: 0.05, f: 0, s: 0, th: 0 }, { t: 0.4, f: 0, s: 0, th: side, e: 'io' }, { t: 0.95, f: 0.1, s: 0, th: d0 - 0.25, e: 'io' }, { t: 1.2, f: 0.2, s: 0, th: d0 - 0.1, e: 'io' }],
      steps: [
        { foot: 1, t0: 0.1, t1: 0.38, to: at(-0.18, w * 1.3), th: side - 0.2, lift: 0.03 },
        { foot: 0, t0: 0.5, t1: 0.74, to: at(0.42, -w * 0.6), th: side + 0.25, lift: 0.07, pStrike: -0.2 },     // the stride toward the target
        { foot: 1, t0: 1.02, t1: 1.32, to: at(0.34, w * 0.9), th: d0, lift: 0.06, pOff: 0.6 },                    // follow-through step
      ],
      keys: [
        // wind up: weight back, arm cocked behind the head, the other arm points
        { t: 0.45, c: M.P.stand(B, { ph: B.stand - 0.05 * H, pf: -0.1, pitch: -0.1, bend: -0.06, twist: 0.45, roll: -0.06, nod: 0.05, turn: -0.45,
          rFlex: 1.2, rAbd: 1.25, rElb: 2.0, rTw: 0.3, lFlex: 1.45, lAbd: 0.35, lElb: 0.25 }), e: 'io' },
        { t: 0.68, c: { pf: 0.05, ph: B.stand - 0.08 * H, twist: 0.35, pitch: 0.0, rFlex: 1.0, rAbd: 1.4, rElb: 2.2 }, e: 'io' },       // the stride lands, arm lags
        // the whip: hips, chest, then the arm
        { t: tRel, c: { pf: 0.2, twist: -0.45, pitch: 0.3, bend: 0.22, turn: 0.1, rFlex: 2.6, rAbd: 0.45, rElb: 0.3, lFlex: 0.4, lAbd: 0.3, lElb: 1.2 }, e: 'in' },
        // follow-through
        { t: 1.1, c: { pf: 0.25, ph: B.stand - 0.09 * H, pitch: 0.55, bend: 0.35, twist: -0.55, nod: -0.2, rFlex: 0.6, rAbd: -0.1, rElb: 0.6, lFlex: 0.1, lElb: 0.6 }, e: 'out' },
        { t: 1.55, c: M.P.stand(B, { pf: 0.12, pitch: 0.06, nod: 0.08, turn: 0.15, lookW: 0.6, lookAt: [tgt[0], 0.2, tgt[1]] }), e: 'io' },
      ],
      post: (c, tl, A2, t) => {
        if (item.rel === null && tl >= tRel - 0.02 && A2.skel) {
          const p0 = hand(A2, A2.skel), p1 = [tgt[0], A2.ground(tgt[0], tgt[1]) + 0.04, tgt[1]];
          const dist = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]);
          const T = 0.45 + dist / (11 * pw);
          const v0 = [(p1[0] - p0[0]) / T, (p1[1] - p0[1]) / T + 4.9 * T, (p1[2] - p0[2]) / T];
          item.rel = { t, p0, p1, v0, T };
        }
      },
      wpn: { mode: 'back' },
    };
  }));
})();
