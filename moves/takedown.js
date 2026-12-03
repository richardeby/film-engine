/* takedown (two people): a rear choke takedown.
   const td = MOVES.takedown({ by:'A', on:'B' });   A's perf: [..., td.A]   B's perf: [..., td.B]
   A must be close behind B (about 0.5 m; sneak there first). B's part starts exactly when A's
   does, whatever B was doing.
   A steps in, the left arm hooks round B's neck and the right hand goes to B's back, then A
   steps back twice dropping the hips and pulls B off balance; B grabs at the arm, stumbles
   back, his legs go, he lands on his seat and then his back; A follows him down onto one knee,
   hands staying on him (pinned). Hands are IK-locked to the other body throughout. */
(function () {
  const M = MOVES, V = M.V;
  M.def('takedown', { group: 1, call: "takedown({ by:'A', on:'B' })  // returns { A: seg, B: seg }", params: 'by (attacker), on (victim)' }, (o) => {
    const L = M.link();
    const segA = M.lead(L, M.act({}, (X) => {
      const B = X.B, H = X.H, V2 = X.get(o.on);
      const neck = (A) => { const S = V2.skel; return V.madd(V.madd(V.madd(S.neck, S.fc.F, 0.06 * V2.B.H), S.fc.R, 0.06 * V2.B.H), [0, 1, 0], -0.02); };
      const back = (A) => { const S = V2.skel; return V.madd(V.madd(S.chest, S.fc.F, -0.11 * V2.B.H), S.fc.R, -0.04 * V2.B.H); };
      const chest = (A) => { const S = V2.skel; return V.madd(V.madd(S.chest, [0, 1, 0], 0.09 * V2.B.H), S.fc.R, 0.05 * V2.B.H); };
      const d0 = X.rel(X.headingTo(M.xz(V2.skel.pel)));
      const pl = X.plants, w = B.stanceHalf;
      return {
        dur: 2.6, breathe: 1, breatheFrom: 2.1, breathT: 1.5,
        root: [{ t: 0.0, f: 0, s: 0, th: 0 }, { t: 0.2, f: 0, s: 0, th: d0, e: 'io' }],
        steps: [
          { foot: 0, t0: 0.02, t1: 0.22, to: [0.3, -w], th: d0, lift: 0.03 },
          { foot: 1, t0: 0.5, t1: 0.72, to: [-0.32, w * 1.2], th: d0 - 0.2, lift: 0.04 },
          { foot: 0, t0: 0.72, t1: 0.94, to: [-0.36, -w * 1.1], th: d0, lift: 0.04 },
          // down onto the right knee beside him
          { foot: 0, t0: 1.3, t1: 1.55, to: [-0.2, -w * 1.2], th: d0, lift: 0.05 },
          { foot: 1, t0: 1.45, t1: 1.75, to: [-0.95, w * 1.0], th: d0, lift: 0.02, pOff: 0.25, pStrike: 0.6, hold: 1.2 },
        ],
        keys: [
          { t: 0.22, c: M.P.stand(B, { pf: 0.24, ph: B.stand - 0.05 * H, pitch: 0.2, bend: 0.12, nod: 0.1, lIK: 1, rIK: 1, lT: neck, rT: back }), e: 'io' },
          // the pull: hips drop, lean back, steps back
          { t: 0.55, c: { pf: 0.0, ph: B.stand - 0.14 * H, pitch: -0.12, bend: 0.0, nod: 0.25, twist: 0.15 }, e: 'io' },
          { t: 0.95, c: { pf: -0.36, ph: B.stand - 0.18 * H, pitch: -0.05, bend: 0.05, twist: 0.2 }, e: 'io' },
          // follows him down, onto the knee, the hands move to his chest
          { t: 1.5, c: { pf: -0.42, ph: 0.4 * H, pitch: 0.4, bend: 0.3, nod: -0.2, lT: chest, rT: back }, e: 'io' },
          { t: 1.85, c: { pf: -0.5, ph: 0.29 * H, pitch: 0.55, bend: 0.35, nod: -0.3, lT: chest, rT: chest }, e: 'io' },
          { t: 2.6, c: { pf: -0.5, ph: 0.29 * H, pitch: 0.5, bend: 0.33, nod: -0.25 }, e: 'io' },
        ],
        wpn: { mode: 'back' },
      };
    }));
    const segB = M.follow(L, M.act({}, (X) => {
      const B = X.B, H = X.H, A2 = X.leadA;
      const forearm = (A) => { const S = A2.skel; return V.vlerp(S.arms[0].el, S.arms[0].wr, 0.55); };
      const pl = X.plants;
      return {
        dur: 2.6,
        steps: [
          // stumbling back, heels first, then the feet go out from under him
          { foot: 1, t0: 0.5, t1: 0.7, to: [pl[1].f - 0.3, pl[1].s], th: pl[1].th, lift: 0.04, pStrike: -0.3 },
          { foot: 0, t0: 0.72, t1: 0.92, to: [pl[0].f - 0.42, pl[0].s], th: pl[0].th, lift: 0.04, pStrike: -0.35 },
          { foot: 1, t0: 0.95, t1: 1.35, to: [pl[1].f - 0.15, pl[1].s + 0.04], th: pl[1].th, lift: 0.22, pStrike: -0.5, hold: -0.35 },
          { foot: 0, t0: 1.05, t1: 1.45, to: [pl[0].f - 0.25, pl[0].s - 0.04], th: pl[0].th, lift: 0.25, pStrike: -0.5, hold: -0.3 },
        ],
        keys: [
          // the arm closes: head jerks, hands fly to the forearm
          { t: 0.14, c: M.P.stand(B, { pf: 0.04, pitch: -0.12, bend: -0.1, nod: -0.25, shrugL: 0.02 * H, shrugR: 0.02 * H, lIK: 0.9, rIK: 0.9, lT: forearm, rT: forearm }), e: 'out3' },
          { t: 0.55, c: { pf: -0.3, ph: B.stand - 0.04 * H, pitch: -0.4, bend: -0.25, nod: -0.1 }, e: 'io' },
          { t: 0.95, c: { pf: -0.66, ph: B.stand * 0.8, pitch: -0.5, bend: -0.2, nod: 0.1 }, e: 'io' },
          { t: 1.3, c: { pf: -0.92, ph: 0.085 * H, pitch: -0.4, bend: 0.2, nod: 0.5, lIK: 0.5, rIK: 0.5 }, e: 'in' },        // lands on his seat
          { t: 1.42, c: { ph: 0.09 * H, pitch: -0.75, nod: 0.45, lIK: 0, rIK: 0, lFlex: 0.6, rFlex: 0.5, lAbd: 0.7, rAbd: 0.7, lElb: 0.9, rElb: 0.8 }, e: 'out' },
          { t: 1.8, c: { pf: -1.0, ph: 0.068 * H, pitch: -1.38, bend: -0.05, nod: 0.3, lAbd: 1.1, rAbd: 0.9, lFlex: 0.15, rFlex: 0.05, lElb: 0.5, rElb: 0.6 }, e: 'out' },   // on his back
          { t: 2.6, c: { nod: 0.15, turn: -0.2 }, e: 'io' },
        ],
      };
    }));
    const out = {}; out[o.by] = segA; out[o.on] = segB; return out;
  });
})();
