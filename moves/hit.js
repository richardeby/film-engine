/* ============================================================================
   HIT REACTION  [moves2-lab]
   MOVES.hit({ from: 'A' | 'front' | 'back' | 'left' | 'right' | [x, z], by: 'blade' | 'bullet',
               react: 'flinch' | 'stagger' | 'fall', at: [f, s, y] (the wound, optional), t })
   - The blow arrives at the move's start (give t: the attacker's impact time).
   - IMPACT (every kind): the chest is driven along the blow (a blade pushes through for
     0.07 s, a bullet snaps in 0.035 s and is smaller), the head lags the other way, the hips
     follow late; then the body folds round the wound and the near hand comes to it.
   - flinch: the fold, a short catch, back up (0.75 s). No step.
   - stagger: the impact, then two or three steps going with the blow (each shorter), the arms
     out for balance, the body still bent; it rights itself (about 1.6 s).
   - fall: the impact, then MOVES.fall: backward when the blow came from in front (two
     staggering steps, the seat, the back), forward when from behind, onto the knees from a side.
   Directions are the blow's own: from an actor, from the side it came from, or from a point.
   ========================================================================== */
(function () {
  const M = MOVES, V = M.V;
  /* the blow's push in the action frame [forward, right] (unit) */
  function pushOf(X, from) {
    if (from === 'front' || from === undefined) return [-1, 0];
    if (from === 'back') return [1, 0];
    if (from === 'left') return [0, 1];
    if (from === 'right') return [0, -1];
    let p = null;
    if (typeof from === 'string') { const T = X.get(from); if (T) p = [T.root.x, T.root.z]; }
    else if (Array.isArray(from)) p = M.xz(from);
    if (!p) return [-1, 0];
    const l = X.local(p), d = Math.hypot(l[0], l[1]) || 1;
    return [-l[0] / d, -l[1] / d];
  }
  M.HIT = { pushOf };
  function impact(o, react) {
    return M.act({ t: o.t }, (X) => {
      const B = X.B, H = X.H, c0 = X.c0;
      const bullet = o.by === 'bullet';
      const push = pushOf(X, o.from);
      const pf = push[0], ps = push[1];
      const mag = (bullet ? 0.6 : 1) * (react === 'flinch' ? 0.8 : 1);
      const ts = bullet ? 0.035 : 0.07;                  // the blow's own time
      const st = M.P.stand(B);
      const base = Object.assign({}, st, { lIK: 0, rIK: 0 });
      // impact: the chest goes with the blow, the head lags, the arms fly a little
      const hitC = Object.assign({}, base, {
        pitch: st.pitch - 0.2 * pf * mag, side: -0.28 * ps * mag, twist: 0.42 * ps * mag + (pf > 0 ? 0 : 0.12 * mag),
        bend: st.bend - 0.12 * pf * mag, nod: st.nod + 0.28 * pf * -1 * mag * 0.6 - 0.1 * mag, tilt: 0.2 * ps * mag,
        ph: B.stand - 0.03 * H, shrugL: 0.02 * H * mag, shrugR: 0.02 * H * mag,
        lFlex: 0.5 - 0.3 * pf, lAbd: 0.35 + 0.25 * Math.max(0, ps), lElb: 0.9, rFlex: 0.5 - 0.3 * pf, rAbd: 0.35 + 0.25 * Math.max(0, -ps), rElb: 0.9,
      });
      // the fold round the wound (a hit from the front folds forward; from behind, an arch then the fold)
      const fold = Object.assign({}, base, {
        pitch: st.pitch + 0.18 * mag + (pf > 0 ? 0.12 : 0), bend: st.bend + 0.32 * mag, nod: st.nod + 0.22 * mag, side: -0.16 * ps * mag, twist: 0.2 * ps * mag,
        ph: B.stand - 0.09 * H, shrugL: 0.012 * H, shrugR: 0.012 * H,
        lFlex: 0.9, lAbd: 0.15, lElb: 1.9, rFlex: 0.7, rAbd: 0.3, rElb: 1.5,
      });
      const keys = [{ t: ts, c: hitC, e: 'out' }, { t: ts + 0.22, c: fold, e: 'io' }];
      const steps = [];
      let dur;
      // the wound: where the near hand goes
      const hand = ps > 0.3 ? 0 : ps < -0.3 ? 1 : 0;      // the hand on the struck side goes to the wound
      const wound = o.at ? o.at : [0.12, (hand ? 0.08 : -0.08), 1.22];
      if (react === 'flinch') {
        keys.push({ t: ts + 0.34, c: fold }, { t: ts + 0.75, c: Object.assign({}, st, { lIK: 0, rIK: 0 }), e: 'io' });
        dur = ts + 0.8;
      } else if (react === 'stagger') {
        const n = 3, lens = [0.34, 0.26, 0.14].map((x) => x * mag), w = B.stanceHalf;
        let tt = ts + 0.04, f = 0, s = 0;
        // which foot goes first: the one on the side the body is going toward
        let i = pf < 0 ? (X.plants[0].f > X.plants[1].f ? 0 : 1) : (X.plants[0].f < X.plants[1].f ? 0 : 1);
        if (Math.abs(ps) > 0.7) i = ps > 0 ? 1 : 0;
        const root = [{ t: 0, f: 0, s: 0 }];
        for (let k = 0; k < n; k++) {
          f += pf * lens[k]; s += ps * lens[k];
          const sd = i ? 1 : -1, d = 0.24 - k * 0.04;
          steps.push({ foot: i, t0: tt, t1: tt + d, to: [f + (pf < 0 ? -0.02 : 0.02), s + sd * w * 1.05], lift: 0.04 - k * 0.008, pStrike: pf < 0 ? 0.08 : -0.12 });
          root.push({ t: tt + d, f, s, e: 'io' });
          tt += d * 0.92; i = 1 - i;
        }
        const bal = Object.assign({}, fold, { lAbd: 0.75, rAbd: 0.75, lFlex: 0.35, rFlex: 0.35, lElb: 0.7, rElb: 0.7, bend: st.bend + 0.2, pitch: st.pitch + 0.1 - 0.08 * pf, nod: st.nod + 0.1 });
        keys.push({ t: ts + 0.45, c: bal }, { t: tt + 0.1, c: Object.assign({}, bal, { lAbd: 0.45, rAbd: 0.45, ph: B.stand - 0.06 * H }) }, { t: tt + 0.75, c: Object.assign({}, st, { lIK: 0, rIK: 0 }), e: 'io' });
        dur = tt + 0.8;
        return { dur, keys, steps, root, post: (c, tl, A) => clutch(c, tl, A, X, hand, wound, ts, ts + 0.5) };
      } else {   // fall: the impact only; MOVES.fall follows
        keys.push({ t: ts + 0.12, c: fold });
        dur = ts + 0.14;
      }
      return { dur, keys, steps, post: (c, tl, A) => clutch(c, tl, A, X, hand, wound, ts, react === 'flinch' ? ts + 0.5 : dur) };
    });
  }
  /* the near hand comes to the wound between t0 and t1 (IK in the body's frame) */
  function clutch(c, tl, A, X, hand, wound, t0, t1) {
    const S = A.skel; if (!S) return;
    const u = M.smooth(t0, t0 + 0.14, tl) * (1 - M.smooth(t1 - 0.12, t1, tl));
    if (u <= 0.001) return;
    const pre = hand ? 'r' : 'l';
    const p = V.madd(V.madd(V.madd(S.chest, S.fc.F, 0.14 * A.B.H / 1.76), S.fc.R, wound[1]), S.fc.U, -0.1);
    c[pre + 'IK'] = Math.max(c[pre + 'IK'] || 0, u); c[pre + 'T'] = p;
    c[pre + 'Hint'] = V.norm(V.add(V.mul(S.fc.R, hand ? 0.8 : -0.8), [0, -0.6, 0]));
  }
  M.def('hit', { group: 4, call: "hit({ from: 'A', by: 'blade', react: 'stagger', t })", params: 'from (actor|front|back|left|right|point), by (blade|bullet), react (flinch|stagger|fall), at (wound), t' }, (o) => {
    const react = o.react || 'flinch';
    if (react !== 'fall') return impact(o, react);
    const a = impact(o, 'fall');
    // which way to go down: the fall follows the blow
    const dirOf = (from) => (from === 'back' ? 'forward' : from === 'left' || from === 'right' ? 'knees' : 'backward');
    let dir = o.fallDir;
    if (!dir) dir = typeof o.from === 'string' && ['front', 'back', 'left', 'right'].indexOf(o.from) < 0 ? 'backward' : dirOf(o.from);
    return [a, M.fall({ dir, label: o.label ? o.label + '-fall' : 'hit-fall' })];
  });
})();
