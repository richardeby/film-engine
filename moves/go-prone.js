/* goProne: from standing to lying flat on the belly, propped on the forearms.
   MOVES.goProne({ speed = 1 })
   Drops onto both knees (the feet roll onto the toes where they stand), the hands go out to
   the ground ahead and take the weight, then the hips lower forward until the body is flat and
   the forearms are on the ground; the head stays up. A carried rifle is slung on the back first.
   The body ends about 0.9 m ahead of where the feet were (the root is committed there). */
(function () {
  const M = MOVES, V = M.V;
  M.def('goProne', { group: 1, call: 'goProne({ speed:1 })', params: 'speed (time scale, 1 = 1.5 s)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, k = 1 / (o.speed || 1);
    const w = B.stanceHalf;
    const T = (t) => t * k;
    const ground = (f, s) => X.pt(f, s, 0.03 * H);
    const prone = M.P.prone(B, { pf: 0.92 });
    X.mx.prone = true;
    return {
      dur: T(1.7),
      steps: [0, 1].map((i) => ({ foot: i, t0: T(0.18), t1: T(0.42), to: [X.plants[i].f - 0.04, X.plants[i].s], th: X.plants[i].th, lift: 0.01, pOff: 0.2, pStrike: 0.9, hold: 1.3 })),
      keys: [
        { t: T(0.15), c: { ph: B.stand - 0.03 * H, pitch: 0.12, bend: 0.1, nod: 0.08, lFlex: 0.3, rFlex: 0.3 } },
        // knees hit the ground
        { t: T(0.5), c: { ph: 0.29 * H, pf: 0.33, pitch: 0.25, bend: 0.18, nod: -0.05, lFlex: 0.7, rFlex: 0.7, lElb: 0.5, rElb: 0.5 }, e: 'in' },
        // hands out to the ground ahead, weight onto them
        { t: T(0.82), c: { ph: 0.26 * H, pf: 0.42, pitch: 0.95, bend: 0.25, nod: -0.55, lIK: 1, rIK: 1, lT: ground(0.95, -0.17 * H), rT: ground(0.95, 0.17 * H),
          lHint: V.norm([-X.fr.F[0], 0.2, -X.fr.F[2]]), rHint: V.norm([-X.fr.F[0], 0.2, -X.fr.F[2]]) }, e: 'io' },
        // the hips lower forward, the body goes flat, onto the forearms
        { t: T(1.3), c: Object.assign({}, prone, { pitch: 1.45, nod: -0.95, lIK: 1, rIK: 1, lT: ground(1.32, -0.12 * H), rT: ground(1.34, 0.1 * H),
          lHint: V.norm([X.fr.F[0] * 0.2 - X.fr.R[0] * 0.5, -1, X.fr.F[2] * 0.2 - X.fr.R[2] * 0.5]), rHint: V.norm([X.fr.F[0] * 0.2 + X.fr.R[0] * 0.5, -1, X.fr.F[2] * 0.2 + X.fr.R[2] * 0.5]) }), e: 'io' },
        { t: T(1.45), c: { ph: prone.ph - 0.01 * H }, e: 'out' },    // settles onto the ground
        { t: T(1.7), c: { ph: prone.ph, pitch: 1.5, nod: -1.05 }, e: 'io' },
      ],
      wpn: { mode: 'back' },
    };
  }));
})();
