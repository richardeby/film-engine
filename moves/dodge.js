/* dodge: get out of the way of a blow.
   MOVES.dodge({ dir:'back'|'duck'|'left'|'right', t:<scene time> optional, from:'A' })
   back: sway the upper body back and step the rear foot back; duck: drop under a swing with the
   knees, chest folding; left/right: slip to the side with a step and a lean. Fast out (0.18 s),
   a beat, a slower recovery to guard. Facing `from` if given. */
(function () {
  const M = MOVES, V = M.V;
  M.def('dodge', { group: 1, call: "dodge({ dir:'back' })", params: 'dir (back|duck|left|right), from (actor to face)' }, (o) => M.act({ t: o.t }, (X) => {
    const B = X.B, H = X.H, dir = o.dir || 'back';
    const d0 = o.from ? X.rel(X.headingTo(M.xz(X.get(o.from).skel.pel))) : 0;
    const guard = M.P.guard(B, { twist: 0.15 });
    const pl = X.plants, w = B.stanceHalf;
    const back = pl[0].f < pl[1].f ? 0 : 1, front = 1 - back;
    let steps = [], hit;
    if (dir === 'back') {
      steps = [{ foot: back, t0: 0.02, t1: 0.2, to: [pl[back].f - 0.24, pl[back].s], th: pl[back].th, lift: 0.03 }];
      hit = { pf: -0.14, ph: B.stand - 0.05 * H, pitch: -0.36, bend: -0.22, nod: 0.38, lFlex: 0.6, rFlex: 0.5, lElb: 2.2, rElb: 2.2 };
    } else if (dir === 'duck') {
      hit = { ph: B.stand - 0.22 * H, pf: -0.06, pitch: 0.55, bend: 0.35, nod: -0.25, lFlex: 1.1, rFlex: 1.0 };
    } else {
      const s = dir === 'right' ? 1 : -1, ft = s > 0 ? 1 : 0;
      steps = [{ foot: ft, t0: 0.02, t1: 0.2, to: [pl[ft].f, pl[ft].s + 0.22 * s], th: pl[ft].th, lift: 0.03 }];
      hit = { ps: 0.12 * s, side: 0.32 * s, roll: 0.08 * s, ph: B.stand - 0.1 * H, pitch: 0.22, bend: 0.15, twist: 0.2 * s, nod: 0.1 };
    }
    return {
      dur: 0.95, steps,
      root: d0 ? [{ t: 0.0, f: 0, s: 0, th: 0 }, { t: 0.15, f: 0, s: 0, th: d0, e: 'out' }] : undefined,
      keys: [
        { t: 0.18, c: Object.assign({}, guard, hit), e: 'out3' },
        { t: 0.4, c: Object.assign({}, guard, hit, { pitch: hit.pitch * 0.9 }), e: 'io' },
        { t: 0.95, c: Object.assign({}, guard, { pf: hit.pf || 0, ps: hit.ps || 0 }), e: 'io' },
      ],
    };
  }));
})();
