/* punchCombo: jab, cross, hook (or any sequence) from a guard, at a target.
   MOVES.punchCombo({ at:'B' | [x,y,z], seq:['jab','cross','hook'], tempo = 1 })
   Orthodox stance (left foot forward). Each punch has a small wind (anticipation), a fast
   extension driven from the floor (the lead foot steps in on the jab, the rear heel turns
   and the hips rotate on the cross, the torso whips round on the hook), a hold on the
   impact frame and a quicker retraction to guard. The fist reaches the target by IK. */
(function () {
  const M = MOVES, V = M.V;
  M.guardFeet = (X, dth) => {
    const ax = M.axes(dth), w = X.B.stanceHalf;
    const at = (f, s) => [ax.F[0] * f + ax.R[0] * s, ax.F[1] * f + ax.R[1] * s];
    return { l: at(0.2, -w * 1.1), r: at(-0.2, w * 1.25), at };
  };
  M.def('punchCombo', { group: 1, call: "punchCombo({ at:'B', seq:['jab','cross','hook'] })", params: 'at (actor or point), seq (jab|cross|hook|uppercut), tempo' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, k = 1 / (o.tempo || 1);
    const tgtFn = typeof o.at === 'string' ? (() => { const T = X.get(o.at); return () => { const S = T.skel; return V.madd(S.head, S.fh.F, 0.02); }; })() : () => o.at;
    const p = tgtFn();
    const d0 = X.rel(X.headingTo(p)) - 0.35;    // bladed a little
    const G = M.guardFeet(X, d0);
    const guard = M.P.guard(B, { twist: 0.25 });
    const seq = o.seq || ['jab', 'cross', 'hook'];
    const keys = [{ t: 0.18 * k, c: guard, e: 'io' }];
    const steps = [
      { foot: 0, t0: 0.02, t1: 0.2 * k, to: G.l, th: d0 + 0.2, lift: 0.03 },
      { foot: 1, t0: 0.08, t1: 0.26 * k, to: G.r, th: d0 - 0.45, lift: 0.03 },
    ];
    const root = [{ t: 0.05, f: 0, s: 0, th: 0 }, { t: 0.24 * k, f: 0, s: 0, th: d0, e: 'io' }];
    const ik = [];               // windows where a fist goes to the target
    let t = 0.3 * k, fwd = 0;
    for (const pn of seq) {
      const wind = 0.07 * k, ext = (pn === 'hook' ? 0.13 : 0.1) * k, hold = 0.06 * k, back = 0.16 * k;
      const ti = t + wind + ext;
      if (pn === 'jab') {
        keys.push({ t: t + wind, c: { twist: 0.32, pitch: 0.1, lFlex: 0.85 }, e: 'io' });
        keys.push({ t: ti, c: { twist: 0.05, pitch: 0.2, bend: 0.14, pf: fwd + 0.08, turn: 0.1 }, e: 'in3' });
        steps.push({ foot: 0, t0: t, t1: t + wind + ext * 0.9, to: [G.l[0] + 0.12 + fwd, G.l[1]], th: d0 + 0.2, lift: 0.025 });
        ik.push({ side: 0, t0: t + wind, t1: ti, t2: ti + hold, t3: ti + hold + back });
        fwd += 0.08;
      } else if (pn === 'cross') {
        keys.push({ t: t + wind, c: { twist: 0.4, pitch: 0.08, rFlex: 0.6, ph: B.stand - 0.08 * H }, e: 'io' });
        keys.push({ t: ti, c: { twist: -0.55, pitch: 0.28, bend: 0.2, pf: fwd + 0.12, side: -0.06, turn: 0.2 }, e: 'in3' });
        steps.push({ foot: 1, t0: t + wind, t1: ti, to: [G.r[0] + fwd + 0.04, G.r[1]], th: d0 - 0.05, lift: 0.0, pOff: 0.6, pStrike: 0.5, hold: 0.45 });   // the rear heel turns out
        ik.push({ side: 1, t0: t + wind, t1: ti, t2: ti + hold, t3: ti + hold + back });
        fwd += 0.06;
      } else if (pn === 'hook' || pn === 'uppercut') {
        keys.push({ t: t + wind, c: { twist: -0.3, pitch: 0.12, ph: B.stand - 0.09 * H, lAbd: 0.9, lFlex: 0.7, lElb: 1.7 }, e: 'io' });
        keys.push({ t: ti, c: pn === 'hook' ? { twist: 0.55, pitch: 0.22, side: 0.1, lAbd: 1.35, lFlex: 1.05, lElb: 1.55, lTw: 0.5, turn: 0.15 } : { twist: 0.35, pitch: 0.05, ph: B.stand - 0.04 * H, lFlex: 1.6, lElb: 1.9 }, e: 'in3' });
        if (pn === 'hook') ik.push({ side: 0, t0: t + wind + ext * 0.5, t1: ti, t2: ti + hold, t3: ti + hold + back, w: 0.75 });
      }
      keys.push({ t: ti + hold, c: {}, e: 'lin' });
      keys.push({ t: ti + hold + back, c: Object.assign({}, guard, { pf: fwd, twist: 0.2 }), e: 'out' });
      t = ti + hold + back + 0.04 * k;
    }
    keys.push({ t: t + 0.3, c: Object.assign({}, guard, { pf: fwd }), e: 'io' });
    return {
      keys, steps, root, dur: t + 0.3,
      post: (c, tl, A) => {
        for (const q of ik) {
          if (tl < q.t0 || tl > q.t3) continue;
          const w = (q.w || 1) * (tl < q.t1 ? M.EASE.in(M.clamp((tl - q.t0) / (q.t1 - q.t0), 0, 1)) : tl < q.t2 ? 1 : 1 - M.EASE.io(M.clamp((tl - q.t2) / (q.t3 - q.t2), 0, 1)));
          const pre = q.side ? 'r' : 'l';
          const S = A.skel; if (!S) continue;
          const sh = q.side ? S.shR : S.shL;
          let tg = tgtFn();
          const reach = (A.B.upperArm + A.B.forearm) * 0.97, dv = V.sub(tg, sh), dl = V.len(dv);
          if (dl > reach) tg = V.madd(sh, dv, reach / dl);
          c[pre + 'IK'] = w; c[pre + 'T'] = tg; c[pre + 'Hint'] = V.norm(V.add(V.mul(S.fc.R, q.side ? 0.6 : -0.6), [0, -0.7, 0]));
        }
      },
    };
  }));
})();
