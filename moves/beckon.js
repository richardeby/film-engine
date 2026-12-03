/* beckon: "come here" - a big arm sweep in toward the body, repeated.
   MOVES.beckon({ hand = 'r', reps = 3, at: 'Name' | [x,y,z], small = false })
   The arm reaches out toward whoever is called, then sweeps back up past the shoulder, the
   body rocking back on each pull and the head jerking "come on". small: true is the forearm-only
   version (elbow at the side, the hand curling in), for closer shots. */
(function () {
  const M = MOVES, V = M.V, D = M.drama, TAU = Math.PI * 2;
  M.def('beckon', { group: 2, call: "beckon({ reps:3, at:'B' })", params: 'hand (r|l), reps, at (actor or point), small (bool)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, reps = o.reps || 3, small = !!o.small, per = small ? 0.38 : 0.55;
    const side = o.hand === 'l' ? 'l' : 'r', sg = side === 'r' ? 1 : -1;
    const tgt = o.at ? D.targetOf(X, o.at) : null;
    const head = tgt ? D.headTo(X, tgt) : { turn: 0, nod: 0.0 };
    const t0 = X.t0, t1 = 0.3, t2 = t1 + reps * per;
    const phase = (tl) => M.clamp((tl - t1) / per, 0, reps);
    const pull = (tl) => { const p = phase(tl); return p >= reps ? 1 : 0.5 - 0.5 * Math.cos(TAU * p); };
    const hand = (A, t) => {
      const S = A.skel, tl = t - t0, sh = side === 'r' ? S.shR : S.shL, u = pull(tl);
      const far = small ? V.add(V.add(V.add(sh, V.mul(S.fc.F, 0.25 * H)), V.mul(S.fc.U, -0.12 * H)), V.mul(S.fc.R, sg * 0.06 * H))
        : V.add(V.add(V.add(sh, V.mul(S.fc.F, 0.31 * H)), V.mul(S.fc.U, -0.04 * H)), V.mul(S.fc.R, sg * 0.03 * H));
      const near = small ? V.add(V.add(V.add(sh, V.mul(S.fc.F, 0.12 * H)), V.mul(S.fc.U, -0.02 * H)), V.mul(S.fc.R, sg * 0.08 * H))
        : V.add(V.add(V.add(sh, V.mul(S.fc.F, 0.1 * H)), V.mul(S.fc.U, 0.04 * H)), V.mul(S.fc.R, sg * 0.07 * H));
      return V.vlerp(far, near, u);
    };
    const hint = (A) => V.norm(V.add(V.add(V.mul(A.skel.fc.R, sg * 0.6), V.mul(A.skel.fc.F, -0.2)), [0, -0.75, 0]));
    const P = (k) => side + k;
    const keys = [
      { t: 0.14, c: { [P('Flex')]: 1.1, [P('Abd')]: 0.2, [P('Elb')]: 0.8, turn: head.turn, nod: head.nod }, e: 'io' },
      { t: t1, c: { [P('IK')]: 1, [P('T')]: hand, [P('Hint')]: hint }, e: 'io' },
      { t: t2, c: { [P('IK')]: 1 }, e: 'io' },
      { t: t2 + 0.45, c: Object.assign(D.relax(B), { turn: head.turn * 0.6, nod: head.nod }), e: 'io' },
    ];
    return { keys, dur: t2 + 0.55, post: (c, tl) => { const u = tl > t1 && tl < t2 ? pull(tl) : 0; c.pitch -= 0.05 * u; c.bend -= 0.03 * u; c.nod += -0.08 * u + 0.04 * (tl > t1 && tl < t2 ? 1 : 0); c.tilt += 0.06 * sg * u; } };
  }));
})();
