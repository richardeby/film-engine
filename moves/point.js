/* point: point at a place or a person, the head leading.
   MOVES.point({ at: [x,y,z] | 'Name', hand = auto (side of the target) | 'r' | 'l', dur = 1.2 })
   The head turns first, the arm gathers then shoots out straight along the line to the target,
   the chest turns with it and the weight goes forward; held, then returned. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('point', { group: 2, call: "point({ at:[x,y,z] | 'B', dur:1.2 })", params: 'at (point or actor), hand (auto|r|l), dur (s held)' }, (o) => M.act({}, (X) => {
    const B = X.B, dur = o.dur === undefined ? 1.2 : o.dur;
    const tgt0 = D.targetOf(X, o.at);
    const live = typeof o.at === 'string' ? D.head(X.W, o.at) : () => o.at;
    const l = X.local(tgt0);
    const side = o.hand ? (o.hand === 'l' ? 'l' : 'r') : (l[1] >= 0 ? 'r' : 'l');
    const sg = side === 'r' ? 1 : -1;
    const yaw = Math.atan2(l[1], l[0]);
    const reach = (B.upperArm + B.forearm) * 0.985;
    const tgtFn = (A) => { const S = A.skel, sh = side === 'r' ? S.shR : S.shL; const d = V.norm(V.sub(live(), sh)); return V.madd(sh, d, reach); };
    const hint = (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.45), [0, -0.9, 0]));
    const head = D.headTo(X, tgt0);
    const base = D.relax(B);
    const tw = M.clamp(yaw * 0.3, -0.4, 0.4);
    const t1 = 0.4, t2 = t1 + dur;
    const P = (k) => side + k;
    (X.A.handKeys = X.A.handKeys || []).push({ t: X.t0 + t1 - 0.02, side, pose: 'point', blend: 0.28 }, { t: X.t0 + t2 + 0.4, side, pose: 'relaxed', blend: 0.4 });   // [closeup-lab] the hand points
    const keys = [
      { t: 0.16, c: { turn: head.turn * 0.8, nod: head.nod * 0.6, [P('Flex')]: 0.5, [P('Abd')]: 0.18, [P('Elb')]: 1.45, [P('IK')]: 0, twist: tw * 0.3 }, e: 'io' },
      { t: t1, c: { [P('IK')]: 1, [P('T')]: tgtFn, [P('Hint')]: hint, lookW: 1, lookAt: live, twist: tw, pf: 0.035, pitch: 0.07, bend: 0.06 }, e: 'out' },
      { t: t1 + 0.18, c: { pf: 0.05, pitch: 0.09 }, e: 'io' },
      { t: t2, c: { pf: 0.045, twist: tw * 0.9 }, e: 'io' },
      { t: t2 + 0.5, c: Object.assign({}, base, { lookW: 0 }), e: 'io' },
    ];
    return { keys, dur: t2 + 0.6 };
  }));
})();
