/* reload: change magazines (rifle or pistol), then come back up on aim (or to low ready).
   MOVES.reload({ then:'aim'|'low' })
   The weapon comes down and cants toward the support hand; the left hand strips the empty
   magazine (it drops and lands on the ground), goes to the pouch on the left hip, brings the
   new one, seats it with a slap (the rifle jolts), then returns to the fore-end / the grip.
   The head watches the magazine well. */
(function () {
  const M = MOVES, V = M.V;
  M.def('reload', { group: 1, call: "reload({ then:'aim' })", params: "then ('aim' | 'low')" }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, mx = X.mx, rifle = mx.kit !== 'pistol';
    const base = Object.assign({}, mx.aimPose || M.P.stand(B, { ph: B.stand - 0.03 * H }));
    const T = { well: 0.3, strip: 0.46, pouch: 0.85, back: 1.2, seat: 1.32, done: 1.62 };
    let dropped = false;
    const hold = (A, S) => {
      const fr = V.headingFrame(A.root.th);
      if (rifle) {
        const O = V.madd(V.madd(V.madd(S.shR, S.fc.U, -0.085 * H), S.fc.F, 0.03 * H), S.fc.R, -0.02 * H);
        const d = V.norm(V.add(V.add(V.mul(fr.F, 0.86), V.mul(fr.R, -0.32)), [0, 0.12, 0]));
        return { O, d };
      }
      const O = V.madd(V.madd(S.chest, S.fc.F, 0.2 * H), S.fc.U, -0.05 * H);
      return { O, d: V.norm(V.add(V.mul(fr.F, 0.7), [0, 0.55, 0])) };
    };
    const well = (A) => { const m = A.mx; if (!m.O) return A.skel.arms[0].wr; return rifle ? M.rp(m.O, m.d, m.u, [M.RIFLE.well[0], M.RIFLE.well[1] - 0.05]) : V.madd(V.madd(m.O, m.u, -0.1), m.d, -0.03); };
    const pouch = (A) => { const S = A.skel; return V.madd(V.madd(V.madd(S.pel, S.fp.F, 0.07 * H), S.fp.R, -0.13 * H), [0, 1, 0], 0.0); };
    const low = Object.assign({}, base, { pitch: base.pitch + 0.06, nod: (base.nod || 0) + 0.28, turn: 0.15, tilt: 0.05, twist: (base.twist || 0) * 0.5 });
    return {
      dur: T.done + 0.35,
      keys: [
        { t: 0.25, c: low, e: 'io' },
        { t: T.pouch, c: { nod: low.nod + 0.08, turn: -0.2, twist: low.twist - 0.06 }, e: 'io' },     // a glance at the pouch
        { t: T.back, c: low, e: 'io' },
        { t: T.seat, c: { pitch: low.pitch + 0.03 }, e: 'out' },
        { t: T.done, c: base, e: 'io' },
      ],
      wpn: (tl) => {
        const mag = tl < T.strip ? 'in' : tl < T.pouch ? 'out' : tl < T.seat ? 'hand' : 'in';
        if (tl < T.done - 0.12) return { mode: 'free', pose: hold, left: false, mag, look: false, hz: 3.2 };
        return { mode: o.then === 'low' ? 'low' : (mx.mode === 'aim1' ? 'aim1' : 'aim'), at: mx.at, mag: 'in' };
      },
      after: (c, tl, A, t) => {
        if (tl >= T.done - 0.12) return;
        const S = A.skel; if (!S) return;
        let p;
        const fore = A.mx.O ? (rifle ? M.rp(A.mx.O, A.mx.d, A.mx.u, M.RIFLE.fore) : V.madd(A.mx.O, A.mx.u, -0.03)) : S.arms[0].wr;
        const seg = (a, b, u, lift) => { const q = V.vlerp(a, b, M.EASE.io(M.clamp(u, 0, 1))); q[1] += (lift || 0) * Math.sin(Math.PI * M.clamp(u, 0, 1)); return q; };
        if (tl < T.well) p = seg(fore, well(A), tl / T.well);
        else if (tl < T.strip) p = seg(well(A), V.madd(well(A), [0, 1, 0], -0.12), (tl - T.well) / (T.strip - T.well));
        else if (tl < T.pouch) p = seg(V.madd(well(A), [0, 1, 0], -0.12), pouch(A), (tl - T.strip) / (T.pouch - T.strip), 0.04);
        else if (tl < T.back) p = seg(pouch(A), V.madd(well(A), [0, 1, 0], -0.07), (tl - T.pouch) / (T.back - T.pouch), 0.05);
        else if (tl < T.seat) p = seg(V.madd(well(A), [0, 1, 0], -0.07), V.madd(well(A), [0, 1, 0], 0.02), (tl - T.back) / (T.seat - T.back));
        else p = seg(well(A), fore, (tl - T.seat) / (T.done - 0.12 - T.seat));
        c.lIK = 1; c.lT = p; c.lHint = V.norm(V.add(V.mul(S.fc.R, -0.5), [0, -0.8, 0]));
        if (!dropped && tl >= T.strip) {
          dropped = true;
          A.mx.drops.push({ t0: t, p0: S.arms[0].wr.slice(), v0: [0, -0.4, 0], d: A.mx.d.slice() });
        }
        // the slap seats the magazine: a jolt through the gun
        if (tl > T.seat && tl < T.seat + 0.15) c.shrugR += 0.008 * H * Math.sin(Math.PI * (tl - T.seat) / 0.15);
      },
    };
  }));
})();
