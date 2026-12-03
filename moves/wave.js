/* wave: a raised-hand wave (hello / over here).
   MOVES.wave({ hand = 'r', dur = 1.6, at: 'Name' | [x,y,z], hz = 2.1, big = 1, swing = 'diag'|'side'|'fwd' })
   The hand goes up beside the head, the forearm swings from the elbow (about two swings a second;
   'side' is the true side-to-side wave, 'diag' (default) and 'fwd' add fore-aft so it reads in profile), the body sways a little against it, the head looks at whoever is waved at. */
(function () {
  const M = MOVES, V = M.V, D = M.drama, TAU = Math.PI * 2;
  M.def('wave', { group: 2, call: "wave({ dur:1.6, at:'B' })", params: 'hand (r|l), dur (s), at (actor or point), hz, big (0.6-1.4)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, dur = o.dur || 1.6, hz = o.hz || 2.1, big = o.big || 1;
    const side = o.hand === 'l' ? 'l' : 'r', sg = side === 'r' ? 1 : -1;
    const tgt = o.at ? D.targetOf(X, o.at) : null;
    const head = tgt ? D.headTo(X, tgt) : { turn: 0, nod: -0.02 };
    const t0 = X.t0, t1 = 0.34, t2 = t1 + dur;
    const hand = (A, t) => {
      const S = A.skel, tl = t - t0, sh = side === 'r' ? S.shR : S.shL;
      const env = M.smooth(t1 - 0.05, t1 + 0.2, tl) * (1 - M.smooth(t2 - 0.2, t2, tl));
      const sw = Math.sin(TAU * hz * (tl - t1)) * 0.095 * H * big * env;
      // the swing runs across the body and a little fore-aft, so it reads from the side as well
      const kf = o.swing === 'side' ? 0 : o.swing === 'fwd' ? 1 : 0.8;
      const ax = V.norm(V.add(V.mul(S.fc.R, sg * Math.sqrt(1 - kf * kf)), V.mul(S.fc.F, kf)));
      return V.add(V.add(V.add(V.add(sh, V.mul(S.fc.U, 0.12 * H * Math.min(big, 1.3))), V.mul(S.fc.R, sg * 0.12 * H)), V.mul(S.fc.F, 0.1 * H)), V.mul(ax, sw));
    };
    const hint = (A) => V.norm(V.add(V.add(V.mul(A.skel.fc.R, sg * 0.55), V.mul(A.skel.fc.F, 0.55)), [0, -0.55, 0]));
    const P = (k) => side + k;
    const shr = side === 'r' ? 'shrugR' : 'shrugL';
    const keys = [
      { t: 0.14, c: { [P('Flex')]: 0.9, [P('Abd')]: 0.55, [P('Elb')]: 1.3, turn: head.turn, nod: head.nod, tilt: 0.05 * sg }, e: 'io' },
      { t: t1, c: { [P('IK')]: 1, [P('T')]: hand, [P('Hint')]: hint, side: -0.03 * sg, pitch: 0.0, [shr]: 0.012 * H }, e: 'out' },
      { t: t2, c: { [P('IK')]: 1, side: -0.025 * sg }, e: 'io' },
      { t: t2 + 0.42, c: Object.assign(D.relax(B), { turn: head.turn * 0.5, nod: head.nod }), e: 'io' },
    ];
    return { keys, dur: t2 + 0.5, post: (c, tl) => { const e = M.smooth(t1, t1 + 0.2, tl) * (1 - M.smooth(t2 - 0.2, t2, tl)); c.side += 0.025 * sg * Math.sin(TAU * hz * (tl - t1) + 0.6) * e; } };
  }));
})();
