/* standUp: get up from whatever the actor is sitting or kneeling on (after sit or kneel).
   MOVES.standUp({ from = auto (A.mx.seat / A.mx.kneel) | 'chair'|'ledge'|'ground'|'kneel' })
   - chair: one foot tucks back, hands on the knees, nose over toes, then the legs drive up and
     the hands push off; ends standing over the feet.
   - ledge: the hands push, the hips slide off the edge, the feet drop to the ground and the
     knees absorb the landing.
   - ground: feet tuck in, a hand goes to the ground beside the hip, the body rocks forward
     onto the feet into a squat, then stands.
   - kneel: hand on the front knee, rise over the front foot, the back foot comes through. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('standUp', { group: 2, call: 'standUp()', params: 'from (auto|chair|ledge|ground|kneel)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, A = X.A, w = B.stanceHalf;
    const kind = o.from || (X.mx.kneel ? 'kneel' : X.mx.seat ? X.mx.seat.kind : 'chair');
    const pl = X.plants;
    const relax = D.relax(B);
    const knee = (i) => (A2) => V.madd(A2.skel.legs[i].knee, [0, 1, 0], 0.05 * H);
    X.mx.seat = null;
    if (kind === 'chair') {
      const fF = (pl[0].f - 0.1 + pl[1].f) / 2;
      const phS = X.c0.ph;
      return {
        dur: 1.55,
        steps: [{ foot: 0, t0: 0.12, t1: 0.36, rel: [-0.1, 0.0], lift: 0.025 }],
        keys: [
          { t: 0.3, c: { pitch: 0.42, bend: 0.32, nod: -0.15, lIK: 1, rIK: 1, lT: knee(0), rT: knee(1), lHint: null, rHint: null, shrugL: 0.015 * H, shrugR: 0.015 * H, lookW: 0 }, e: 'io' },
          { t: 0.55, c: { pitch: 0.66, bend: 0.4, pf: 0.08, ph: phS + 0.005 }, e: 'io' },
          { t: 0.95, c: { ph: B.stand * 0.8, pf: (fF - 0.04) * 0.8, pitch: 0.4, bend: 0.24, nod: -0.05, lIK: 0.4, rIK: 0.4 }, e: 'in' },
          { t: 1.25, c: { ph: B.stand - 0.006 * H, pf: fF - 0.04, pitch: 0.05, bend: 0.04, nod: 0.05, lIK: 0, rIK: 0, shrugL: 0, shrugR: 0 }, e: 'out' },
          { t: 1.55, c: Object.assign({}, relax, { pf: fF - 0.04 }), e: 'io' },
        ],
      };
    }
    if (kind === 'ledge') {
      const fl = (pl[0].f + pl[1].f) / 2 + 0.08;
      return {
        dur: 1.3,
        steps: [
          { foot: 0, t0: 0.24, t1: 0.52, to: [fl, -w], lift: 0.0, pOff: 0.5, pStrike: -0.03 },
          { foot: 1, t0: 0.27, t1: 0.55, to: [fl + 0.03, w], lift: 0.0, pOff: 0.5, pStrike: -0.03 },
        ],
        keys: [
          { t: 0.2, c: { pitch: 0.28, bend: 0.22, nod: -0.05, shrugL: 0.02 * H, shrugR: 0.02 * H }, e: 'io' },
          { t: 0.46, c: { ph: B.stand * 0.92, pf: fl - 0.06, pitch: 0.3, bend: 0.2, lIK: 0.3, rIK: 0.3 }, e: 'in' },
          { t: 0.6, c: { ph: B.stand * 0.84, pf: fl - 0.02, pitch: 0.32, bend: 0.24, shrugL: 0, shrugR: 0, lIK: 0, rIK: 0 }, e: 'out' },
          { t: 1.0, c: { ph: B.stand - 0.005 * H, pf: fl, pitch: 0.04, bend: 0.04, nod: 0.04 }, e: 'io' },
          { t: 1.3, c: Object.assign({}, relax, { pf: fl }), e: 'io' },
        ],
      };
    }
    if (kind === 'ground') {
      D.kneeUp(A);
      const fF = (pl[0].f - 0.16 + pl[1].f - 0.1) / 2;
      return {
        dur: 1.6,
        steps: [
          { foot: 1, t0: 0.1, t1: 0.34, rel: [-0.16, 0.0], lift: 0.03 },
          { foot: 0, t0: 0.2, t1: 0.44, rel: [-0.1, 0.0], lift: 0.03 },
        ],
        keys: [
          { t: 0.3, c: { pitch: 0.4, bend: 0.38, nod: -0.05, lIK: 0, rIK: 1, rT: X.pt(0.06, 0.17 * H, 0.03), rHint: (A2) => V.norm(V.add(V.mul(A2.skel.fc.R, 0.8), V.mul(A2.skel.fc.F, -0.3))), lFlex: 0.9, lElb: 0.6, lAbd: 0.15, shrugL: 0.01 * H, shrugR: 0.01 * H }, e: 'io' },
          { t: 0.62, c: { ph: 0.2 * H, pf: fF * 0.55, pitch: 0.8, bend: 0.45, nod: -0.25 }, e: 'io' },
          { t: 0.9, c: { ph: 0.36 * H, pf: fF - 0.1, pitch: 0.62, bend: 0.38, nod: -0.2, rIK: 0, lFlex: 0.5 }, e: 'io' },
          { t: 1.3, c: { ph: B.stand - 0.005 * H, pf: fF, pitch: 0.05, bend: 0.04, nod: 0.04, shrugL: 0, shrugR: 0 }, e: 'out' },
          { t: 1.6, c: Object.assign({}, relax, { pf: fF }), e: 'io' },
        ],
        post: (c, tl, A2) => { A2.mx.kneeUpW = 1 - M.smooth(0.35, 0.85, tl); },
      };
    }
    // kneel
    const kn = X.mx.kneel || { front: 0 };
    X.mx.kneel = null;
    const fr = kn.front, bk = 1 - fr, sF = fr ? 1 : -1;
    const pfF = pl[fr].f;
    const P = fr === 0 ? 'l' : 'r';
    return {
      dur: 1.45,
      steps: [{ foot: bk, t0: 0.55, t1: 0.9, to: [pfF, -sF * w], th: 0, lift: 0.05, pOff: 1.0, pStrike: -0.1 }],
      keys: [
        { t: 0.25, c: { pitch: 0.32, bend: 0.3, nod: -0.05, [P + 'IK']: 1, [P + 'T']: knee(fr), lookW: 0 }, e: 'io' },
        { t: 0.6, c: { ph: B.stand * 0.72, pf: pfF - 0.12, pitch: 0.38, bend: 0.28 }, e: 'io' },
        { t: 0.95, c: { ph: B.stand - 0.03 * H, pf: pfF - 0.04, pitch: 0.12, bend: 0.08, [P + 'IK']: 0 }, e: 'out' },
        { t: 1.45, c: Object.assign({}, relax, { pf: pfF }), e: 'io' },
      ],
    };
  }));
})();
