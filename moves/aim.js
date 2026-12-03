/* aim: raise the carried rifle or pistol at a target, standing or kneeling.
   MOVES.aim({ at:[x,y,z] | 'ActorName', stance:'stand'|'kneel', hold = 0.6, oneHand = false })
   - rifle: bladed stance (left shoulder to the target, feet re-set with two small steps), knees
     soft, weight forward, stock in the shoulder, cheek down on it, support arm under the fore-end.
   - pistol: square stance, both arms out (isosceles), or one hand (oneHand:true).
   - kneel: drops onto the right knee first (left foot forward), then raises.
   The raise itself is the weapon layer's smoothed move from low ready to the aim line.
   Leaves A.mx.aimPose (the body pose) for fire() and reload(). */
(function () {
  const M = MOVES, V = M.V;
  M.targetOf = (X, at) => {
    if (typeof at === 'string') { const T = X.get(at); return () => { const S = T.skel; return V.madd(S.chest, [0, 1, 0], 0.06 * T.B.H); }; }
    return () => at;
  };
  M.def('aim', { group: 1, call: "aim({ at:[x,y,z] | 'B', stance:'stand'|'kneel', hold:0.6 })", params: 'at (point or actor), stance, hold (s), oneHand (pistol)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, mx = X.mx, rifle = mx.kit !== 'pistol';
    const tgt = M.targetOf(X, o.at);
    const p = tgt();
    const thT = X.headingTo(p);
    const dth = X.rel(thT) - (rifle ? 0.5 : 0.08);          // body heading relative to now
    const kneel = o.stance === 'kneel';
    const ax = M.axes(dth), w = B.stanceHalf;
    const at = (f, s) => [ax.F[0] * f + ax.R[0] * s, ax.F[1] * f + ax.R[1] * s];
    const lf = at(rifle ? 0.16 : 0.06, -w * 1.25), rf = at(rifle ? -0.14 : -0.04, w * 1.25);
    let steps, pose, keys;
    const tw = rifle ? -0.36 : -0.08;
    if (!kneel) {
      steps = [
        { foot: 0, t0: 0.04, t1: 0.28, to: lf, th: dth + 0.07, lift: 0.035 },
        { foot: 1, t0: 0.2, t1: 0.42, to: rf, th: dth - 0.25, lift: 0.03 },
      ];
      pose = M.P.stand(B, { ph: B.stand - 0.035 * H, pitch: rifle ? 0.1 : 0.06, bend: rifle ? 0.06 : 0.05, twist: tw, nod: 0.02 });
      keys = [{ t: 0.2, c: { ph: B.stand - 0.05 * H, pitch: 0.08, twist: tw * 0.6 } }, { t: 0.48, c: pose, e: 'out' }];
    } else {
      steps = [
        { foot: 0, t0: 0.04, t1: 0.3, to: at(0.34, -w * 1.1), th: dth + 0.1, lift: 0.05, pStrike: -0.15 },
        { foot: 1, t0: 0.24, t1: 0.5, to: at(-0.36, w * 0.9), th: dth - 0.3, lift: 0.02, pOff: 0.25, pStrike: 0.5, hold: 1.2 },
      ];
      pose = M.P.stand(B, { ph: 0.3 * H, pf: 0.06, pitch: 0.16, bend: 0.12, twist: tw, nod: 0.04 });
      keys = [{ t: 0.22, c: { ph: B.stand - 0.03 * H, pitch: 0.1 } }, { t: 0.5, c: { ph: B.stand * 0.72, pitch: 0.24, bend: 0.2, twist: tw * 0.5 }, e: 'in' },
        { t: 0.64, c: Object.assign({}, pose, { ph: 0.285 * H }), e: 'out' }, { t: 0.85, c: pose, e: 'io' }];
    }
    mx.aimPose = Object.assign({}, pose);
    mx.aimRoot = dth;
    const tRaise = kneel ? 0.45 : 0.12;
    const hold = o.hold === undefined ? 0.6 : o.hold;
    return {
      steps, keys, dur: (kneel ? 0.9 : 0.55) + hold,
      root: [{ t: 0.05, f: 0, s: 0, th: 0 }, { t: kneel ? 0.5 : 0.42, f: 0, s: 0, th: dth, e: 'io' }],
      wpn: (tl) => (tl >= tRaise ? { mode: rifle ? 'aim' : (o.oneHand ? 'aim1' : 'aim'), at: tgt() } : { mode: 'low' }),
    };
  }));
})();
