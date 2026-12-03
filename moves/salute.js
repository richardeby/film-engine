/* salute: come to attention and salute.
   MOVES.salute({ dur = 1.2, hand = 'r' })
   The heels come together, the body straightens (chin up, shoulders down), the hand snaps up to
   the brow with the elbow out to the side (a small overshoot on arrival), holds, snaps down to
   the side; the attention stance is kept to the end. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('salute', { group: 2, call: 'salute({ dur:1.2 })', params: 'dur (s held), hand (r|l)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, dur = o.dur || 1.2;
    const side = o.hand === 'l' ? 'l' : 'r', sg = side === 'r' ? 1 : -1;
    const P = (k) => side + k;
    const pl = X.plants;
    // heels together: the left foot closes to the right
    const mid = (pl[0].f + pl[1].f) / 2;
    const steps = [{ foot: 0, t0: 0.04, t1: 0.24, to: [mid, pl[1].s - 0.15], th: 0.1, lift: 0.03, pStrike: -0.04 }];
    const brow = (A) => { const S = A.skel; return V.add(V.add(V.add(S.head, V.mul(S.fh.R, sg * 0.105 * H)), V.mul(S.fh.F, 0.05 * H)), V.mul(S.fh.U, -0.005 * H)); };
    const hint = (A) => V.norm(V.add(V.add(V.mul(A.skel.fc.R, sg * 0.9), V.mul(A.skel.fc.F, 0.35)), [0, 0.05, 0]));
    const att = M.P.stand(B, { pitch: 0.0, bend: 0.0, nod: -0.06, shrugL: -0.006 * H, shrugR: -0.006 * H, lFlex: 0.02, lAbd: 0.06, lElb: 0.1, rFlex: 0.02, rAbd: 0.06, rElb: 0.1, ps: pl[1].s - 0.075 });
    const t1 = 0.44, t2 = t1 + dur;
    return {
      dur: t2 + 0.6, steps,
      keys: [
        { t: 0.24, c: att, e: 'out' },
        { t: t1, c: { [P('IK')]: 1, [P('T')]: brow, [P('Hint')]: hint }, e: 'back' },
        { t: t2, c: { [P('IK')]: 1 }, e: 'io' },
        { t: t2 + 0.2, c: { [P('IK')]: 0, [P('Flex')]: 0.02, [P('Elb')]: 0.1, [P('Abd')]: 0.06 }, e: 'in' },
        { t: t2 + 0.55, c: Object.assign({}, att, { nod: -0.02 }), e: 'out' },
      ],
    };
  }));
})();
