/* dragBody (two people): drag someone lying on his back, by the armpits, walking backward.
   const dr = MOVES.dragBody({ by:'A', body:'B', dist:2 });  A: [..., dr.A]   B: [..., dr.B]
   A walks round to behind B's head (engine gait), turns to face along the body, squats and
   hooks both hands under B's arms, lifts his shoulders, then drags him with short backward
   steps, hips low and back, leaning against the weight. B's shoulders come off the ground, his
   head hangs, his heels slide along the sand (sliding is right for a dragged body: they are
   not planted). B starts when A's grab starts. */
(function () {
  const M = MOVES, V = M.V;
  M.def('dragBody', { group: 1, call: "dragBody({ by:'A', body:'B', dist:2 })  // returns { A: [segs], B: seg }", params: 'by (dragger), body (lying actor), dist (m), speed (m/s)' }, (o) => {
    const L = M.link(), dist = o.dist || 2, v = o.speed || 0.55;
    const Tg = 0.9, Td = dist / v;
    const pts = { at: null, th: 0 };
    const where = (W) => { const S = W.get(o.body).skel; const ax = V.norm([S.head[0] - S.pel[0], 0, S.head[2] - S.pel[2]]); return { p: [S.head[0] + ax[0] * 0.55, S.head[2] + ax[2] * 0.55], th: Math.atan2(-ax[2], -ax[0]) }; };
    const go = M.walk({ to: [0, 0], speed: 1.1, accel: 1.6, decel: 1.6 });
    go.pre = (A) => { const q = where(go.world); go.core.o.path = [q.p]; pts.th = q.th; };
    const face = M.turnTo({ to: 0, dur: 0.6 });
    face.pre = (A) => { face.core.o.to = pts.th; };
    const grab = M.lead(L, M.act({}, (X) => {
      const B = X.B, H = X.H, Bd = X.get(o.body);
      const arm = (i) => (A) => { const S = Bd.skel; const sh = i ? S.shR : S.shL; return V.madd(V.madd(sh, [0, 1, 0], -0.03 * Bd.B.H), S.fc.U, -0.04 * Bd.B.H); };
      const g = M.gaitSteps(X, M.line([0, 0, 0], [-dist, 0, 0], Tg, Tg + Td, 'io'), Tg, Tg + Td, Math.max(4, Math.round(dist / 0.32)), { lift: 0.035, swing: 0.8, lead: 0.2 });
      const low = M.P.stand(B, { ph: B.stand - 0.2 * H, pf: -0.12, pitch: 0.72, bend: 0.42, nod: -0.45, lIK: 1, rIK: 1, lT: arm(0), rT: arm(1), shrugL: 0.02 * H, shrugR: 0.02 * H });
      const pull = Object.assign({}, low, { ph: B.stand - 0.16 * H, pf: -0.2, pitch: 0.5, bend: 0.32, nod: -0.25 });
      return {
        dur: Tg + Td + 0.4, steps: g.steps, root: [{ t: 0, f: 0, s: 0 }].concat(g.root),
        keys: [
          { t: 0.55, c: low, e: 'io' },
          { t: Tg, c: pull, e: 'io' },               // lifts his shoulders
          { t: Tg + Td, c: pull, e: 'lin' },
          { t: Tg + Td + 0.4, c: Object.assign({}, pull, { ph: B.stand - 0.12 * H, pitch: 0.4 }), e: 'io' },
        ],
        post: (c, tl) => { if (tl > Tg && tl < Tg + Td) { const b = g.bob(tl); c.ph -= 0.012 * H * b; c.pitch += 0.04 * b; } },
        wpn: { mode: 'back' },
      };
    }));
    const body = M.follow(L, M.act({}, (X) => {
      const B = X.B, H = X.H, A2 = X.leadA;
      // A drags along A's backward direction; express it in B's frame
      const Af = V.headingFrame(A2.root.th);
      const back = [-Af.F[0] * dist, -Af.F[2] * dist];
      const lb = [back[0] * X.fr.F[0] + back[1] * X.fr.F[2], back[0] * X.fr.R[0] + back[1] * X.fr.R[2]];
      const pl = X.plants;
      return {
        dur: Tg + Td + 0.4,
        root: [{ t: 0, f: 0, s: 0 }, { t: Tg, f: 0, s: 0 }, { t: Tg + Td, f: lb[0], s: lb[1], e: 'io' }],
        steps: [0, 1].map((i) => ({ foot: i, t0: Tg, t1: Tg + Td + 0.05, to: [pl[i].f + lb[0], pl[i].s + lb[1]], th: pl[i].th, lift: 0.0, pOff: -0.35, pStrike: -0.35, hold: -0.35 })),
        keys: [
          { t: Tg * 0.7, c: { pitch: -1.38, ph: 0.07 * H }, e: 'io' },
          { t: Tg, c: { pitch: -1.05, ph: 0.11 * H, nod: -0.25, lFlex: 1.3, rFlex: 1.25, lAbd: 0.5, rAbd: 0.5, lElb: 0.6, rElb: 0.5 }, e: 'io' },
          { t: Tg + Td, c: { pitch: -1.02, ph: 0.11 * H, nod: -0.3 }, e: 'lin' },
          { t: Tg + Td + 0.4, c: { pitch: -1.36, ph: 0.07 * H, nod: 0.2, lFlex: 0.6, rFlex: 0.5 }, e: 'in' },
        ],
        post: (c, tl) => { if (tl > Tg && tl < Tg + Td) { c.nod += 0.08 * Math.sin(tl * 7); c.turn += 0.12 * Math.sin(tl * 3.1); } },
      };
    }));
    const out = {}; out[o.by] = [go, face, grab]; out[o.body] = body; return out;
  });
})();
