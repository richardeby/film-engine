/* sitTalk: seated at a table, talking with the hands (after sit on a chair facing the table).
   MOVES.sitTalk({ table: box, dur = 3, to: 'Name' | [x,y,z], energy = 1, seed })
   The forearms rest on the table edge; on each beat one hand lifts off the table into a gesture
   (open palm, raised hand, a tap on the table to make a point, both hands out) and comes back
   down; the chest leans in on the stressed beats, the head stays on the listener. Loops for any
   duration and ends with both hands resting on the table. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('sitTalk', { group: 2, call: "sitTalk({ table, dur:3, to:'B' })", params: 'table (box), dur, to (actor or point), energy (0.5-1.5), seed' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, dur = o.dur || 3, e = o.energy === undefined ? 1 : o.energy, tb = o.table;
    const tl = X.local([tb.x, tb.z]);
    const ext = Math.abs(X.fr.F[0]) * tb.w / 2 + Math.abs(X.fr.F[2]) * tb.d / 2;
    const fE = tl[0] - ext, top = tb.y1;
    const rest = (s) => X.pt(fE + 0.13, s, top + 0.035);
    const lift = (s, up, fwd) => X.pt(fE + 0.13 + fwd, s, top + 0.035 + up);
    const tgt = o.to ? D.targetOf(X, o.to) : null;
    const head = tgt ? D.headTo(X, tgt) : { turn: 0, nod: 0.05 };
    const hint = (sg) => (A) => V.norm(V.add(V.mul(A.skel.fc.R, sg * 0.75), [0, -0.65, 0]));
    const sL = -0.13 * H, sR = 0.13 * H;
    const base = { lIK: 1, rIK: 1, lT: rest(sL), rT: rest(sR), lHint: hint(-1), rHint: hint(1), pitch: 0.2, bend: 0.22, nod: head.nod + 0.04, turn: head.turn, shrugL: 0, shrugR: 0, lookW: 0 };
    const keys = [{ t: 0.45, c: Object.assign({}, base), e: 'io' }];
    const r = SE.rng(o.seed || Math.round(X.A.seed * 17 + 5));
    let t = 0.7;
    const kinds = ['open', 'raise', 'tap', 'both', 'open', 'tap', 'still'];
    while (t < dur - 0.6) {
      const k = kinds[Math.floor(r() * kinds.length)];
      const sd = r() < 0.6 ? 'r' : 'l', s = sd === 'r' ? sR : sL, P = sd + 'T';
      const c = {}, acc = {};
      if (k === 'open') { c[P] = lift(s * 1.25, 0.2 * e, 0.06); acc[P] = lift(s * 1.25, 0.14 * e, 0.07); }
      else if (k === 'raise') { c[P] = lift(s * 0.9, 0.32 * e, -0.02); acc[P] = lift(s * 0.9, 0.27 * e, 0.0); }
      else if (k === 'tap') { c[P] = lift(s * 0.6, 0.12 * e, 0.12); acc[P] = X.pt(fE + 0.25, s * 0.6, top + 0.03); }
      else if (k === 'both') { c.lT = lift(sL * 1.5, 0.16 * e, 0.05); c.rT = lift(sR * 1.5, 0.16 * e, 0.05); acc.lT = lift(sL * 1.6, 0.12 * e, 0.06); acc.rT = lift(sR * 1.6, 0.12 * e, 0.06); c.shrugL = c.shrugR = 0.02 * H; }
      Object.assign(c, { turn: head.turn + (r() - 0.5) * 0.15, tilt: (r() - 0.5) * 0.12, pitch: 0.2 + 0.05 * r() });
      Object.assign(acc, { nod: head.nod + 0.13 * e, pitch: 0.27, shrugL: 0, shrugR: 0 });
      keys.push({ t, c, e: 'io' });
      keys.push({ t: t + 0.22, c: acc, e: 'out' });
      const back = { lT: rest(sL), rT: rest(sR), nod: head.nod + 0.04, pitch: 0.2 };
      const tb2 = t + 0.5 + 0.3 * r();
      if (k !== 'still' && r() < 0.6) keys.push({ t: tb2, c: back, e: 'io' });
      t = tb2 + (0.15 + 0.35 * r()) / (0.7 + 0.3 * e);
    }
    keys.push({ t: dur, c: Object.assign({}, base), e: 'io' });
    return { keys, dur, breathe: 0.7, breathT: 3.0 };
  }));
})();
