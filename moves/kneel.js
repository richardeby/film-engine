/* kneel: go down on one knee (or both) and stay.
   MOVES.kneel({ knee = 'r'|'l'|'both', bow = true, hand = true })
   The front foot steps forward, the body lowers over it, the kneeling foot slides back onto its
   toes and the knee touches down (a small settle), a hand rests on the front knee, the head bows.
   'both': from one knee, the front foot comes back and the second knee goes down beside it,
   hands on the thighs. Records A.mx.kneel for standUp. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('kneel', { group: 2, call: "kneel({ knee:'r', bow:true })", params: 'knee (r|l|both), bow (bool), hand (bool)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, w = B.stanceHalf;
    const both = o.knee === 'both';
    const kn = o.knee === 'l' ? 0 : 1, fr = 1 - kn;          // kneeling foot, front foot
    const sF = fr ? 1 : -1;
    const P = fr === 0 ? 'l' : 'r', Q = fr === 0 ? 'r' : 'l';
    const bow = o.bow !== false ? 1 : 0;
    const knee = (i) => (A) => V.madd(A.skel.legs[i].knee, [0, 1, 0], 0.05 * H);
    const pl = X.plants;
    const steps = [
      { foot: fr, t0: 0.06, t1: 0.4, to: [pl[fr].f + 0.5, sF * w * 1.05], lift: 0.06, pStrike: -0.2 },
      { foot: kn, t0: 0.42, t1: 0.66, to: [pl[kn].f - 0.12, -sF * w * 0.95], lift: 0.015, pOff: 0.25, pStrike: 0.5, hold: 1.2 },
    ];
    const keys = [
      { t: 0.22, c: { ph: B.stand + 0.012, pf: 0.06, pitch: 0.1, bend: 0.12, nod: 0.05, [P + 'Flex']: 0.25, [Q + 'Flex']: -0.05, lIK: 0, rIK: 0, lookW: 0, turn: 0, twist: 0 } },
      { t: 0.55, c: { ph: B.stand * 0.8, pf: 0.24, pitch: 0.22, bend: 0.26, nod: 0.12, [P + 'Flex']: 0.5, [P + 'Elb']: 0.6, [Q + 'Flex']: 0.1 }, e: 'in' },
      { t: 0.86, c: { ph: 0.272 * H, pf: 0.27, pitch: 0.14, bend: 0.28, nod: 0.22, [P + 'Flex']: 0.7, [P + 'Elb']: 0.9, [Q + 'Flex']: 0.25, [Q + 'Elb']: 0.5 }, e: 'out' },
      { t: 0.98, c: { ph: 0.262 * H, pitch: 0.17, bend: 0.32, nod: 0.3 }, e: 'out' },
      { t: 1.18, c: { ph: 0.27 * H, pitch: 0.12, bend: 0.3, nod: 0.3 * bow + 0.05, [P + 'IK']: o.hand === false ? 0 : 1, [P + 'T']: knee(fr), [Q + 'Flex']: 0.35, [Q + 'Elb']: 0.7 }, e: 'io' },
      { t: 1.9, c: { ph: 0.272 * H, pitch: 0.1, bend: 0.26, nod: 0.36 * bow + 0.04, [Q + 'Flex']: 0.4, [Q + 'Elb']: 0.85 }, e: 'io' },
    ];
    X.mx.kneel = { front: fr, both: false };
    if (!both) return { dur: 2.0, steps, keys, breathe: 1, breatheFrom: 1.3, breathT: 2.6 };
    // second knee: the front foot comes back beside the kneeling knee, onto its toes
    steps.push({ foot: fr, t0: 2.0, t1: 2.4, to: [pl[kn].f - 0.12, sF * w * 0.95], lift: 0.05, pOff: 0.3, pStrike: 0.5, hold: 1.2 });
    keys.push({ t: 2.05, c: { [P + 'IK']: 0, pf: 0.22, pitch: 0.2, ph: 0.29 * H }, e: 'io' });
    keys.push({ t: 2.45, c: { pf: 0.06, ph: 0.285 * H, pitch: 0.04, bend: 0.12, nod: 0.3 * bow + 0.05 }, e: 'io' });
    keys.push({ t: 2.9, c: { pf: 0.05, ph: 0.29 * H, pitch: 0.02, bend: 0.1, lIK: 1, rIK: 1, lT: (A) => V.madd(V.vlerp(A.skel.legs[0].knee, A.skel.hipL, 0.45), [0, 1, 0], 0.06 * H), rT: (A) => V.madd(V.vlerp(A.skel.legs[1].knee, A.skel.hipR, 0.45), [0, 1, 0], 0.06 * H) }, e: 'io' });
    X.mx.kneel = { front: fr, both: true };
    return { dur: 3.0, steps, keys, breathe: 1, breatheFrom: 2.5, breathT: 2.8 };
  }));
})();
