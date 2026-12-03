/* sit: sit down on a chair, the ground or a ledge.
   MOVES.sit({ on: 'chair'|'ground'|'ledge', seat: { x, z, h, th }, walk = true, turn = true, speed })
   seat: the seat centre, its height h (chair ~0.45, ledge ~0.8) and th, the way the sitter faces
   once seated. With walk, the actor first walks to stand just in front of the seat, then turns
   his back to it.
   - chair: glance back at the seat, hips go back and down with the arms forward as counterweight,
     the last few centimetres are a drop, the body compresses on contact, then settles with the
     hands on the thighs (leans back a touch if the chair has a back: back = true).
   - ledge (waist high): hands back onto the edge, a dip, a push up and back onto it, the feet
     leave the ground and hang; settles with the hands on the edge.
   - ground: squat, one hand reaches back to the ground, the seat lands, knees come up and the
     forearms rest round them. seat optional (sits where he stands).
   Records the seat on the actor (A.mx.seat) for standUp. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  const lerp = M.lerp;
  function chairSit(X, seat, o) {
    const B = X.B, H = X.H, h = seat.h;
    const sl = X.local([seat.x, seat.z]);
    const pfS = sl[0] + 0.07, phS = h + 0.095;
    const back = o.back !== false;
    const thigh = (i, k) => (A) => V.madd(V.vlerp(A.skel.legs[i].knee, i ? A.skel.hipR : A.skel.hipL, k), [0, 1, 0], 0.07 * H);
    X.mx.seat = { kind: 'chair', h, phS };
    return {
      dur: 1.95, breathe: 1, breatheFrom: 1.6, breathT: 3.4,
      steps: [
        { foot: 1, t0: 0.3, t1: 0.55, rel: [-0.07, 0.02], lift: 0.025 },
        { foot: 0, t0: 0.42, t1: 0.66, rel: [0.04, -0.03], lift: 0.025 },
      ],
      keys: [
        { t: 0.2, c: { turn: 0.55, nod: 0.22, twist: 0.18 } },
        { t: 0.5, c: { turn: 0.06, nod: 0.06, twist: 0.03, ph: B.stand - 0.02 * H, pitch: 0.1, bend: 0.06 } },
        { t: 0.95, c: { ph: lerp(B.stand, phS, 0.62), pf: pfS * 0.5, pitch: 0.55, bend: 0.32, nod: -0.25, lFlex: 0.55, rFlex: 0.5, lElb: 0.5, rElb: 0.45, lAbd: 0.12, rAbd: 0.12, turn: 0, twist: 0, lIK: 0, rIK: 0 }, e: 'in' },
        { t: 1.12, c: { ph: phS + 0.012, pf: pfS, pitch: 0.45, bend: 0.27, nod: -0.12, lFlex: 0.32, rFlex: 0.3 }, e: 'in' },
        { t: 1.2, c: { ph: phS - 0.022, pitch: 0.5, bend: 0.3, nod: 0.05, shrugL: -0.012 * H, shrugR: -0.012 * H }, e: 'out' },
        { t: 1.42, c: { ph: phS, pitch: 0.3, nod: -0.05, shrugL: 0, shrugR: 0 }, e: 'io' },
        { t: 1.85, c: { pitch: back ? -0.04 : 0.06, bend: back ? 0.1 : 0.17, nod: back ? 0.1 : 0.06, lIK: 1, rIK: 1, lT: thigh(0, 0.3), rT: thigh(1, 0.4) }, e: 'io' },
      ],
    };
  }
  function ledgeSit(X, seat, o) {
    const B = X.B, H = X.H, h = seat.h, w = B.stanceHalf;
    const sl = X.local([seat.x, seat.z]);
    const pfS = sl[0] + 0.02, phS = h + 0.095;
    const edge = (f, s) => X.pt(f, s, h + 0.015);
    const backHint = (A) => V.norm(V.add(V.mul(A.skel.fc.F, -0.9), [0, 0.15, 0]));
    X.mx.seat = { kind: 'ledge', h, phS };
    return {
      dur: 1.8, breathe: 1, breatheFrom: 1.4, breathT: 3.2,
      steps: [
        { foot: 0, t0: 0.6, t1: 0.92, to: [pfS + 0.36, -w * 1.1], y: h - 0.4, lift: 0.03, pOff: 0.5, pStrike: 0.55, hold: 0.55 },
        { foot: 1, t0: 0.64, t1: 0.96, to: [pfS + 0.39, w * 1.1], y: h - 0.42, lift: 0.03, pOff: 0.5, pStrike: 0.5, hold: 0.5 },
      ],
      keys: [
        { t: 0.2, c: { turn: 0.55, nod: 0.2, twist: 0.15, lFlex: -0.25, rFlex: -0.25, lElb: 0.35, rElb: 0.35 } },
        { t: 0.48, c: { turn: 0, twist: 0, nod: 0.05, lIK: 1, rIK: 1, lT: edge(sl[0] + 0.04, -0.19 * H), rT: edge(sl[0] + 0.04, 0.19 * H), lHint: backHint, rHint: backHint,
          ph: B.stand - 0.07 * H, pitch: 0.2, bend: 0.1 }, e: 'io' },
        { t: 0.74, c: { ph: phS + 0.06, pf: pfS * 0.7, pitch: -0.05, bend: 0.0, shrugL: 0.025 * H, shrugR: 0.025 * H }, e: 'out' },
        { t: 0.92, c: { ph: phS - 0.012, pf: pfS, pitch: 0.18, bend: 0.15, shrugL: 0.01 * H, shrugR: 0.01 * H }, e: 'io' },
        { t: 1.15, c: { ph: phS, pitch: 0.1, bend: 0.16, nod: 0.05, shrugL: 0.004 * H, shrugR: 0.004 * H }, e: 'io' },
        { t: 1.65, c: { lT: edge(pfS + 0.1, -0.2 * H), rT: edge(pfS + 0.1, 0.2 * H), lHint: null, rHint: null, pitch: 0.14, nod: 0.08 }, e: 'io' },
      ],
    };
  }
  function groundSit(X, o) {
    const B = X.B, H = X.H;
    D.kneeUp(X.A);
    X.mx.seat = { kind: 'ground' };
    const kneeFront = (i) => (A) => V.madd(V.madd(A.skel.legs[i].knee, A.skel.fp.F, 0.05 * H), [0, 1, 0], -0.035 * H);
    return {
      dur: 1.75, breathe: 1, breatheFrom: 1.5, breathT: 3.6,
      keys: [
        { t: 0.15, c: { ph: B.stand - 0.02 * H, pitch: 0.12, bend: 0.1, nod: 0.05 } },
        { t: 0.55, c: { ph: 0.36 * H, pf: -0.16, pitch: 0.6, bend: 0.38, nod: -0.25, rIK: 1, rT: X.pt(-0.36, 0.16 * H, 0.04), rHint: (A) => V.norm(V.add(V.mul(A.skel.fc.R, 0.7), V.mul(A.skel.fc.F, -0.45))), lFlex: 0.75, lElb: 0.7, lAbd: 0.15 }, e: 'io' },
        { t: 0.85, c: { ph: 0.19 * H, pf: -0.38, pitch: 0.25, bend: 0.28, nod: -0.1 }, e: 'in' },
        { t: 1.0, c: { ph: 0.086 * H, pf: -0.5, pitch: -0.2, bend: 0.22, nod: 0.12 }, e: 'in' },
        { t: 1.12, c: { ph: 0.081 * H, pitch: -0.26, shrugL: -0.01 * H, shrugR: -0.01 * H }, e: 'out' },
        { t: 1.6, c: { ph: 0.088 * H, pitch: -0.18, bend: 0.3, nod: 0.06, lIK: 1, rIK: 1, lT: kneeFront(0), rT: kneeFront(1), rHint: null, shrugL: 0, shrugR: 0, lFlex: 0.6, lElb: 0.6 }, e: 'io' },
      ],
      post: (c, tl, A) => { A.mx.kneeUpW = M.smooth(0.55, 0.95, tl); },
    };
  }
  M.def('sit', { group: 2, call: "sit({ on:'chair', seat:{ x, z, h:0.45, th } })", params: 'on (chair|ledge|ground), seat {x,z,h,th}, walk, turn, back (chair has a back), speed' }, (o) => {
    const on = o.on || 'chair', seat = o.seat;
    const segs = [];
    if (on === 'ground') {
      if (seat && o.walk !== false) segs.push(M.walk({ to: [seat.x, seat.z], speed: o.speed || 1.2 }));
      if (seat && seat.th !== undefined && o.turn !== false) segs.push(M.turnTo({ to: seat.th, dur: 0.7 }));
      segs.push(M.act({}, (X) => groundSit(X, o)));
      return segs;
    }
    const back = on === 'chair' ? 0.44 : 0.4;
    const ap = [seat.x + Math.cos(seat.th) * back, seat.z + Math.sin(seat.th) * back];
    if (o.walk !== false) segs.push(M.walk({ to: ap, speed: o.speed || 1.2 }));
    if (o.turn !== false) segs.push(M.turnTo({ to: seat.th, dur: 0.85 }));
    segs.push(M.act({}, (X) => (on === 'ledge' ? ledgeSit(X, seat, o) : chairSit(X, seat, o))));
    return segs;
  });
})();
