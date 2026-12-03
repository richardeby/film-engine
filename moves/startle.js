/* startle: a sudden fright from something seen or heard.
   MOVES.startle({ from: [x,y,z] | 'Name', big = 1, hold = 0.8 })
   A reflex with no anticipation: in 0.1 s the shoulders jump, the head snaps back and round to
   the source, the hands fly up in front of the chest, the knees dip and the body pulls away; one
   foot jumps back. It overshoots, freezes staring, then the breath goes out and the shoulders
   come down, still guarded and still looking. */
(function () {
  const M = MOVES, V = M.V, D = M.drama;
  M.def('startle', { group: 2, call: 'startle({ from:[x,y,z] })', params: 'from (point or actor), big (0.5-1.5), hold (s frozen)' }, (o) => M.act({}, (X) => {
    const B = X.B, H = X.H, big = o.big || 1, hold = o.hold === undefined ? 0.8 : o.hold;
    const src = o.from ? D.targetOf(X, o.from) : X.pt(3, 1, 1.5);
    const l = X.local(src), dl = Math.hypot(l[0], l[1]) || 1;
    const dir = [l[0] / dl, l[1] / dl], away = [-dir[0], -dir[1]];
    const head = D.headTo(X, src);
    const pl = X.plants;
    // the foot on the source's side jumps back (away from it)
    const ft = dir[1] >= 0 ? 1 : 0;
    const look = typeof o.from === 'string' ? D.head(X.W, o.from) : src;
    const t2 = 0.3 + hold;
    return {
      dur: t2 + 0.75,
      steps: [{ foot: ft, t0: 0.05, t1: 0.25, to: [pl[ft].f + away[0] * 0.24 * big, pl[ft].s + away[1] * 0.24 * big], lift: 0.05, pStrike: -0.05 }],
      keys: [
        { t: 0.09, c: { shrugL: 0.042 * H * big, shrugR: 0.042 * H * big, nod: -0.18 * big, turn: head.turn * 0.7, pitch: -0.12 * big, bend: -0.06, ph: B.stand - 0.04 * H * big,
          lFlex: 0.8, rFlex: 0.75, lElb: 1.85, rElb: 1.8, lAbd: 0.35, rAbd: 0.35, lIK: 0, rIK: 0, pf: away[0] * 0.05, ps: away[1] * 0.05 }, e: 'out3' },
        { t: 0.3, c: { turn: head.turn, nod: head.nod - 0.06, lookW: 1, lookAt: look, pf: away[0] * 0.1 * big, ps: away[1] * 0.1 * big, ph: B.stand - 0.05 * H * big, shrugL: 0.034 * H * big, shrugR: 0.034 * H * big }, e: 'out' },
        { t: t2, c: { shrugL: 0.03 * H * big, shrugR: 0.03 * H * big, lFlex: 0.62, rFlex: 0.58, lElb: 1.95, rElb: 1.9 }, e: 'io' },
        { t: t2 + 0.65, c: { shrugL: 0.006 * H, shrugR: 0.006 * H, ph: B.stand - 0.02 * H, pitch: 0.03, bend: 0.04, lFlex: 0.2, rFlex: 0.18, lElb: 0.75, rElb: 0.7, lAbd: 0.16, rAbd: 0.16, nod: head.nod }, e: 'io' },
      ],
      breathe: 1.6, breatheFrom: t2, breathT: 1.6,
    };
  }));
})();
