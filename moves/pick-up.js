/* pickUp: pick an object up from the ground or a surface.
   MOVES.pickUp({ thing, hand = 'r', step = true })
   thing = MOVES.drama.thing(...). The actor should stand within about a metre of it, roughly
   facing it. The near foot steps in beside it, the knees bend and the back folds (deeper the
   lower it is), the eyes go to it, the free hand braces on the knee, the hand closes on it and
   the legs drive back up; it hangs from the hand at the side. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('pickUp', { group: 2, call: 'pickUp({ thing })', params: 'thing (MOVES.drama.thing), hand (r|l), step (bool)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, T = o.thing;
    const side = o.hand === 'l' ? 'l' : 'r', sg = side === 'r' ? 1 : -1, hi = side === 'r' ? 1 : 0, fr = 1 - hi;
    const P = (k) => side + k, Q = (k) => (side === 'r' ? 'l' : 'r') + k;
    const c = T.center, l = X.local(c);
    const gy = c[1] - X.gy;                         // height of the object above the ground here
    const k = M.clamp((gy - 0.1) / 0.75, 0, 1);       // 0 on the ground .. 1 at table height
    const grip = T.gripFor(c);
    const steps = [];
    if (o.step !== false) steps.push({ foot: hi, t0: 0.08, t1: 0.36, to: [M.clamp(l[0] - 0.22, X.plants[hi].f - 0.1, X.plants[hi].f + 0.45), l[1] + sg * 0.1], lift: 0.045 });
    const tg = 0.72;
    T.attach(X.t0 + tg, X.A.name, hi);
    const relax = D.relax(B);
    const bend = { ph: M.lerp(0.4 * H, B.stand - 0.06 * H, k), pf: M.lerp(-0.08, 0.0, k) + (o.step !== false ? 0.06 : 0), pitch: M.lerp(0.62, 0.35, k), bend: M.lerp(0.38, 0.22, k), nod: M.lerp(-0.12, 0.05, k) };
    return {
      dur: 1.55, steps,
      keys: [
        { t: 0.14, c: { pitch: 0.12, bend: 0.1, nod: 0.18, lookW: 0.8, lookAt: c.slice() } },
        { t: 0.6, c: Object.assign({}, bend, { [P('IK')]: 1, [P('T')]: grip, [P('Hint')]: (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.5), V.mul(A.skel.fc.F, -0.3))),
          [Q('IK')]: k < 0.5 ? 1 : 0, [Q('T')]: (A) => V.madd(A.skel.legs[fr].knee, [0, 1, 0], 0.05 * H) }), e: 'io' },
        { t: tg, c: { ph: bend.ph - 0.01 * H }, e: 'io' },
        { t: tg + 0.12, c: { ph: bend.ph - 0.004 * H, pitch: bend.pitch + 0.03 }, e: 'io' },   // the effort before the lift
        { t: 1.15, c: { ph: B.stand - 0.012 * H, pf: 0.03, pitch: 0.06, bend: 0.05, nod: 0.06, [P('IK')]: 0, [Q('IK')]: 0, [P('Flex')]: 0.25, [P('Elb')]: 0.55, [P('Abd')]: 0.18, lookW: 0.4 }, e: 'io' },
        { t: 1.5, c: Object.assign({}, relax, { [P('Flex')]: 0.16, [P('Elb')]: 0.4, [P('Abd')]: 0.17, lookW: 0, pf: 0.03 }), e: 'io' },
      ],
    };
  }));
})();
