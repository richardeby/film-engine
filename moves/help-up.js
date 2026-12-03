/* helpUp: one person pulls another up off the ground by the hand (two people).
   const h = MOVES.helpUp({ helper: 'A', down: 'B' });  A's perf: h.A   B's perf: h.B
   B sits on the ground (sit({on:'ground'})) facing A; A stands about 0.9 - 1.2 m from B's seat.
   A reaches a hand down, B reaches up and they clasp; A sets his feet, leans back and pulls, B's
   feet tuck in and he comes up over them, rising straight into A's grip; they finish standing,
   hands still joined for a beat, then let go. B's hand follows A's hand the whole time. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('helpUp', { group: 2, call: "helpUp({ helper:'A', down:'B' }) -> { A, B }", params: 'helper, down (actor names), hand (helper: r|l)' }, (o) => {
    const L = M.link();
    const tc = 0.75, tp = 0.95, tu = 1.85;      // clasp, pull starts, up
    const helper = M.lead(L, M.act({}, (X) => {
      const B = X.B, H = X.H;
      const side = o.hand === 'l' ? 'l' : 'r', sg = side === 'r' ? 1 : -1, P = (k) => side + k;
      const Dn = X.get(o.down);
      const dp = X.local([Dn.skel.pel[0], Dn.skel.pel[2]]);          // the sitter's seat in A's frame
      // meeting point: above the sitter's knees, 0.55 m up
      const meet = X.pt(Math.max(0.35, dp[0] - 0.5), dp[1] * 0.5 + sg * 0.12, 0.55);
      const top = X.pt(Math.max(0.3, dp[0] - 0.55) * 0.6, sg * 0.15, 1.0);
      L.meet = meet; L.side = side;
      const hint = (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.4), [0, -0.9, 0]));
      const look = D.head(X.W, o.down);
      return {
        dur: tu + 0.75,
        steps: [{ foot: 1 - (side === 'r' ? 1 : 0), t0: 0.05, t1: 0.32, rel: [0.12, 0], lift: 0.04 }],
        keys: [
          { t: 0.15, c: { lookW: 1, lookAt: look, nod: 0.2 } },
          { t: tc - 0.05, c: { ph: B.stand - 0.07 * H, pf: 0.08, pitch: 0.42, bend: 0.3, [P('IK')]: 1, [P('T')]: meet, [P('Hint')]: hint }, e: 'io' },
          { t: tp, c: { ph: B.stand - 0.1 * H, pf: -0.02, pitch: 0.12, bend: 0.1, shrugL: 0.01 * H, shrugR: 0.01 * H }, e: 'io' },          // set and lean back
          { t: tp + 0.45, c: { ph: B.stand - 0.09 * H, pf: -0.08, pitch: -0.08, bend: -0.04, [P('T')]: V.vlerp(meet, top, 0.55) }, e: 'io' },  // the pull
          { t: tu, c: { ph: B.stand - 0.03 * H, pf: -0.03, pitch: 0.02, bend: 0.02, [P('T')]: top, shrugL: 0, shrugR: 0 }, e: 'io' },
          { t: tu + 0.25, c: { [P('T')]: V.add(top, [0, 0.01, 0]), nod: 0.08 }, e: 'io' },
          { t: tu + 0.7, c: Object.assign(D.relax(B), { pf: -0.03, lookW: 1, lookAt: look }), e: 'io' },
        ],
      };
    }));
    const down = M.follow(L, M.act({}, (X) => {
      const B = X.B, H = X.H, A0 = L.A;
      D.kneeUp(X.A);
      const side = o.hand === 'l' ? 'r' : 'l';            // mirror hand: right-to-right across means left for him when facing
      const hs = (L.side === 'r') ? 'r' : 'l';
      const my = hs, P = (k) => my + k;
      const pl = X.plants;
      const fF = (pl[0].f - 0.18 + pl[1].f - 0.12) / 2;
      const grip = (A) => { const S = A0.skel, h = S.arms[L.side === 'r' ? 1 : 0]; return V.madd(h.wr, h.hd, 0.07 * H); };
      X.mx.seat = null;
      return {
        dur: tu + 0.75,
        steps: [
          { foot: 1, t0: tp - 0.1, t1: tp + 0.15, rel: [-0.18, 0.0], lift: 0.03 },
          { foot: 0, t0: tp, t1: tp + 0.25, rel: [-0.12, 0.0], lift: 0.03 },
        ],
        keys: [
          { t: 0.3, c: { lookW: 1, lookAt: D.head(X.W, A0.name), nod: -0.1 } },
          { t: tc, c: { [P('IK')]: 1, [P('T')]: grip, pitch: 0.05, bend: 0.2 }, e: 'io' },
          { t: tp + 0.25, c: { ph: 0.16 * H, pf: fF * 0.45, pitch: 0.55, bend: 0.4, nod: -0.15 }, e: 'io' },
          { t: tp + 0.55, c: { ph: 0.34 * H, pf: fF - 0.1, pitch: 0.55, bend: 0.32, nod: -0.1 }, e: 'io' },
          { t: tu, c: { ph: B.stand - 0.01 * H, pf: fF, pitch: 0.04, bend: 0.04, nod: 0.02 }, e: 'out' },
          { t: tu + 0.3, c: { [P('IK')]: 1 }, e: 'io' },
          { t: tu + 0.7, c: Object.assign(D.relax(B), { pf: fF, lookW: 1, lookAt: D.head(X.W, A0.name) }), e: 'io' },
        ],
        post: (c, tl, A) => { A.mx.kneeUpW = 1 - M.smooth(tp + 0.1, tp + 0.5, tl); },
      };
    }));
    return { [o.helper]: helper, [o.down]: down };
  });
})();
