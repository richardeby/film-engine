/* setDown: put a held object down on the ground or a surface.
   MOVES.setDown({ thing, at: [x, y, z] })   (y = the surface height under it; 0 for the ground)
   Mirror of pickUp: the near foot steps in, the body lowers to the surface height (a squat for the
   ground, a lean for a table), the hand sets the object down and lets go, a last look, back up. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('setDown', { group: 2, call: 'setDown({ thing, at:[x,y,z] })', params: 'thing, at [x, surface y, z], step (bool)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, T = o.thing;
    const hi = T.hand !== undefined ? T.hand : 1, side = hi ? 'r' : 'l', sg = hi ? 1 : -1, fr = 1 - hi;
    const P = (k) => side + k, Q = (k) => (side === 'r' ? 'l' : 'r') + k;
    const at = o.at;
    const place = [at[0], at[1] + T.size[1] / 2, at[2]];
    const l = X.local(place);
    const k = M.clamp((at[1] - X.gy) / 0.75, 0, 1);
    const steps = [];
    if (o.step !== false) steps.push({ foot: hi, t0: 0.08, t1: 0.36, to: [M.clamp(l[0] - 0.22, X.plants[hi].f - 0.1, X.plants[hi].f + 0.45), l[1] + sg * 0.1], lift: 0.045 });
    const tr = 0.78;
    T.release(X.t0 + tr, null);
    const relax = D.relax(B);
    const bend = { ph: M.lerp(0.4 * H, B.stand - 0.06 * H, k), pf: M.lerp(-0.08, 0.0, k) + (o.step !== false ? 0.06 : 0), pitch: M.lerp(0.62, 0.35, k), bend: M.lerp(0.38, 0.22, k), nod: M.lerp(-0.12, 0.05, k) };
    const grip = T.gripFor(place);
    return {
      dur: 1.55, steps,
      keys: [
        { t: 0.14, c: { pitch: 0.1, bend: 0.08, nod: 0.15, lookW: 0.8, lookAt: place.slice() } },
        { t: 0.66, c: Object.assign({}, bend, { [P('IK')]: 1, [P('T')]: grip, [P('Hint')]: (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.5), V.mul(A.skel.fc.F, -0.3))),
          [Q('IK')]: k < 0.5 ? 1 : 0, [Q('T')]: (A) => V.madd(A.skel.legs[fr].knee, [0, 1, 0], 0.05 * H) }), e: 'io' },
        { t: tr, c: { ph: bend.ph - 0.006 * H }, e: 'io' },
        { t: tr + 0.16, c: { [P('T')]: V.add(grip, [0, 0.06, 0]) }, e: 'io' },      // the hand lifts off
        { t: 1.2, c: { ph: B.stand - 0.012 * H, pf: 0.03, pitch: 0.06, bend: 0.05, nod: 0.1, [P('IK')]: 0, [Q('IK')]: 0, lookW: 0.5 }, e: 'io' },
        { t: 1.5, c: Object.assign({}, relax, { lookW: 0, pf: 0.03 }), e: 'io' },
      ],
    };
  }));
})();
