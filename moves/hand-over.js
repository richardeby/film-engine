/* handOver: one person gives a held object to another (two people).
   const h = MOVES.handOver({ from: 'A', to: 'B', thing });  A's perf: h.A   B's perf: h.B
   The giver's segment leads; the receiver's starts on the same tick wherever it is in its own
   performance. They should stand facing each other about 0.8 - 1.4 m apart (a step closes a
   longer gap). The giver offers it out at waist height, looking at the receiver; the receiver
   reaches, takes it (the object changes hands on one tick, keeping its place), the giver lets go
   and draws back, the receiver brings it in and gives a small nod. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('handOver', { group: 2, call: "handOver({ from:'A', to:'B', thing }) -> { A: seg, B: seg }", params: 'from, to (actor names), thing, hand (giver: r|l, default the hand holding it), take (receiver hand r|l)' }, (o) => {
    const L = M.link(), T = o.thing;
    const tx = 0.85;    // exchange time
    let meet = null;    // shared meeting point (world), fixed at the start
    const giver = M.lead(L, M.act({}, (X) => {
      const B = X.B, H = X.H;
      const R = X.get(o.to);
      const hi = T.hand !== undefined && T.owner === X.A.name ? T.hand : (o.hand === 'l' ? 0 : 1);
      const side = hi ? 'r' : 'l', sg = hi ? 1 : -1;
      const P = (k) => side + k;
      const rp = [R.root.x, R.root.z], d = Math.hypot(rp[0] - X.x0, rp[1] - X.z0);
      const stepIn = d > 1.25 ? Math.min(0.35, d - 1.0) : 0;
      // meeting point: between them, a little toward the giver's hand side, at waist-chest height
      const mid = X.local([(X.x0 + rp[0]) / 2, (X.z0 + rp[1]) / 2]);
      meet = X.pt(mid[0] + stepIn * 0.5, mid[1] * 0.5 + sg * 0.06, 0.98 * H / 1.74);
      L.meet = meet;
      const wr = T.gripFor ? [meet[0], meet[1] + T.size[1] / 2 + 0.075, meet[2]] : meet;
      const steps = stepIn > 0 ? [{ foot: 1 - hi, t0: 0.05, t1: 0.35, rel: [stepIn, 0], lift: 0.04 }] : [];
      const look = D.head(X.W, o.to);
      (X.A.handKeys = X.A.handKeys || []).push({ t: X.t0 + tx + 0.12, side, pose: 'open', blend: 0.22 }, { t: X.t0 + 1.5, side, pose: 'relaxed', blend: 0.5 });   // [closeup-lab] the giver's hand lets go and opens
      return {
        dur: 1.6, steps,
        keys: [
          { t: 0.15, c: { lookW: 1, lookAt: look, nod: 0.05 }, e: 'io' },
          { t: 0.6, c: { [P('IK')]: 1, [P('T')]: wr, [P('Hint')]: (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.5), [0, -0.85, 0])), pf: 0.06 + stepIn * 0.5, pitch: 0.1, bend: 0.08, lookAt: meet }, e: 'io' },
          { t: tx, c: { lookAt: meet }, e: 'io' },
          { t: tx + 0.3, c: { [P('T')]: V.add(V.madd(wr, X.fr.F, -0.06), [0, 0.02, 0]), lookAt: look }, e: 'io' },
          { t: 1.55, c: Object.assign(D.relax(B), { pf: stepIn * 0.5, lookW: 1, lookAt: look }), e: 'io' },
        ],
      };
    }));
    const receiver = M.follow(L, M.act({}, (X) => {
      const B = X.B, H = X.H;
      const side = o.take === 'l' ? 'l' : 'r', hi = side === 'r' ? 1 : 0, sg = hi ? 1 : -1;
      const P = (k) => side + k;
      const m = L.meet || X.pt(0.5, 0, 1.0);
      const ml = X.local(m);
      // the receiving hand closes on the bundle's near side
      const take = V.add(V.madd(m, [m[0] - X.x0, 0, m[2] - X.z0], -0.12 / Math.max(0.3, Math.hypot(m[0] - X.x0, m[2] - X.z0))), [0, T.size[1] / 2 + 0.06, 0]);
      const steps = ml[0] > 0.75 ? [{ foot: 1 - hi, t0: 0.15, t1: 0.45, rel: [Math.min(0.3, ml[0] - 0.6), 0], lift: 0.04 }] : [];
      T.attach(X.tLead + tx, X.A.name, hi);
      const look = D.head(X.W, L.A ? L.A.name : o.from);
      (X.A.handKeys = X.A.handKeys || []).push({ t: X.t0 + 0.55, side, pose: 'reach', blend: 0.35 }, { t: X.t0 + tx + 0.02, side, pose: 'grip', blend: 0.1 });   // [closeup-lab] the receiver reaches, then grips
      return {
        dur: 1.8, steps,
        keys: [
          { t: 0.25, c: { lookW: 1, lookAt: m, nod: 0.1 }, e: 'io' },
          { t: tx - 0.05, c: { [P('IK')]: 1, [P('T')]: take, [P('Hint')]: (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.5), [0, -0.85, 0])), pf: 0.05, pitch: 0.1 }, e: 'io' },
          { t: tx + 0.1, c: { [P('T')]: V.add(take, [0, 0.015, 0]) }, e: 'io' },
          { t: tx + 0.5, c: { [P('T')]: (A) => V.madd(V.madd(A.skel.chest, A.skel.fc.F, 0.2 * H), [0, 1, 0], -0.12 * H), pf: 0.0, pitch: 0.04, lookAt: look }, e: 'io' },
          { t: tx + 0.7, c: { nod: 0.22 }, e: 'io' },
          { t: tx + 0.9, c: Object.assign(D.relax(B), { [P('Flex')]: 0.22, [P('Elb')]: 0.6, lookW: 1, lookAt: look, nod: 0.04 }), e: 'io' },
        ],
      };
    }));
    return { [o.from]: giver, [o.to]: receiver };
  });
})();
