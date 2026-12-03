/* listen: attentive listening with nods.
   MOVES.listen({ dur = 3, to: 'Name' | [x,y,z], arms = 'clasped'|'crossed'|'hips'|'down', nods = 1, weight = 'r'|'l' })
   Weight settles onto one leg (hip drops on the other side, shoulders counter-tilt), the head tilts
   a little toward the speaker and nods slowly (sometimes twice); a weight shift on long listens.
   Holds the listening pose at the end (the next move starts from it). */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('listen', { group: 2, call: "listen({ dur:3, to:'A', arms:'clasped' })", params: 'dur, to (actor or point), arms (clasped|crossed|hips|down), nods (0-2 rate), weight (r|l)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, dur = o.dur || 3;
    const tgt = o.to ? D.targetOf(X, o.to) : null;
    const head = tgt ? D.headTo(X, tgt) : { turn: 0, nod: 0.06 };
    const wt = o.weight === 'l' ? -1 : 1;
    const pose = (w) => D.relax(B, { ps: 0.032 * w, roll: -0.05 * w, side: 0.04 * w, pitch: 0.0, turn: head.turn, nod: head.nod + 0.05, tilt: 0.07 * w });
    const arms = o.arms || 'clasped';
    const S = (A) => A.skel;
    let A1 = {};
    if (arms === 'clasped') {
      A1 = { lIK: 1, rIK: 1,
        lT: (A) => V.madd(V.madd(V.madd(S(A).pel, S(A).fp.F, 0.1 * H), S(A).fp.U, -0.07 * H), S(A).fp.R, -0.02 * H),
        rT: (A) => V.madd(V.madd(V.madd(S(A).pel, S(A).fp.F, 0.115 * H), S(A).fp.U, -0.06 * H), S(A).fp.R, 0.012 * H),
        lHint: (A) => V.norm(V.add(V.add(V.mul(S(A).fc.F, -0.35), V.mul(S(A).fc.R, -0.75)), [0, -0.55, 0])),
        rHint: (A) => V.norm(V.add(V.add(V.mul(S(A).fc.F, -0.35), V.mul(S(A).fc.R, 0.75)), [0, -0.55, 0])) };
    } else if (arms === 'crossed') {
      A1 = { lIK: 1, rIK: 1,
        lT: (A) => V.madd(V.madd(V.madd(S(A).chest, S(A).fc.F, 0.115 * H), S(A).fc.R, 0.075 * H), S(A).fc.U, -0.09 * H),
        rT: (A) => V.madd(V.madd(V.madd(S(A).chest, S(A).fc.F, 0.135 * H), S(A).fc.R, -0.075 * H), S(A).fc.U, -0.075 * H),
        lHint: (A) => V.norm(V.add(V.mul(S(A).fc.R, -0.8), [0, -0.6, 0])), rHint: (A) => V.norm(V.add(V.mul(S(A).fc.R, 0.8), [0, -0.6, 0])) };
    } else if (arms === 'hips') {
      A1 = { lIK: 1, rIK: 1,
        lT: (A) => V.madd(V.madd(S(A).pel, S(A).fp.R, -0.135 * H), S(A).fp.U, 0.07 * H),
        rT: (A) => V.madd(V.madd(S(A).pel, S(A).fp.R, 0.135 * H), S(A).fp.U, 0.07 * H),
        lHint: (A) => V.norm(V.add(V.mul(S(A).fc.R, -0.9), V.mul(S(A).fc.F, -0.45))), rHint: (A) => V.norm(V.add(V.mul(S(A).fc.R, 0.9), V.mul(S(A).fc.F, -0.45))) };
    }
    const keys = [{ t: 0.55, c: Object.assign(pose(wt), A1), e: 'io' }];
    const r = SE.rng(o.seed || Math.round(X.A.seed * 7 + 1));
    const rate = o.nods === undefined ? 1 : o.nods;
    let t = 0.9 + r() * 0.3, w = wt, n = 0;
    while (rate > 0 && t < dur - 0.7) {
      const nb = pose(w).nod;
      keys.push({ t, c: { nod: nb }, e: 'io' });
      keys.push({ t: t + 0.22, c: { nod: nb + 0.24 }, e: 'io' });
      keys.push({ t: t + 0.48, c: { nod: nb + 0.02 }, e: 'io' });
      if (r() < 0.4) { keys.push({ t: t + 0.66, c: { nod: nb + 0.17 }, e: 'io' }); keys.push({ t: t + 0.88, c: { nod: nb }, e: 'io' }); t += 0.4; }
      t += (1.2 + r() * 0.9) / rate;
      n++;
      if (dur > 3.6 && n === 2) { w = -w; const p = pose(w); keys.push({ t: t - 0.5, c: { ps: p.ps, roll: p.roll, side: p.side, tilt: p.tilt }, e: 'io' }); }
    }
    return { keys, dur, breathe: 1, breatheFrom: 0.6, breathT: 3.4 };
  }));
})();
