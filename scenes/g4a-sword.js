/* [moves2-lab] staging g4a: sword and shield (moves/melee2.js, held with follow: true; moves/_grip.js).
   A attacks, B answers: cut from above / parry high, cut from the right / parry right, thrust / shield block,
   then a cut from the right that lands / a stagger (moves/hit.js). Side-on, the beach (the staging set). */
(function () {
  'use strict';
  const M = MOVES, I = M.MELEE2.IMPACT;
  const arms = (field, dev, devKind) => [FILM.hold('sword', { hand: 1, follow: true }), FILM.hold('shield', { hand: 0, follow: true, field, dev, devKind })];
  const T = { over: 0.5, side: 1.75, thrust: 3.0, strike: 4.2 };
  const A = STAGE.who('A', -0.82, 9.3, 0.0, { steel: '#9a9ca6', sash: '#2a3a6a', helm: 'sallet', skin: '#b07a56' }, { costume: 'plate-armour', body: { height: 1.8 }, seed: 11,
    items: arms('#2a3a6a', '#e8dcc0', 'cross'),
    perf: M.seq(
      M.swordGuard({ dur: T.over, at: 'B', label: 'swordGuard' }),
      M.cut({ kind: 'over', at: 'B', stopped: true, t: T.over, label: 'cut over (stopped)' }),
      M.swordGuard({ dur: 3, at: 'B' }),
      M.cut({ kind: 'side', at: 'B', stopped: true, t: T.side, label: 'cut side (stopped)' }),
      M.swordGuard({ dur: 3, at: 'B' }),
      M.thrust({ at: 'B', t: T.thrust, label: 'thrust' }),
      M.swordGuard({ dur: 3, at: 'B' }),
      M.strike({ kind: 'side', at: 'B', t: T.strike, label: 'strike side (lands)' }),
      M.swordGuard({ dur: 3, at: 'B' }),
    ) });
  const B = STAGE.who('B', 0.82, 9.3, Math.PI, { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron', helm: 'nasal', skin: '#a8704e' }, { costume: 'mail-surcoat', body: { height: 1.76 }, seed: 23,
    items: arms('#8a1e22', '#e0c070', 'chevron'),
    perf: M.seq(
      M.swordGuard({ dur: 3, at: 'A' }),
      M.parry({ kind: 'high', at: 'A', impact: 0.36, t: T.over + I.cut.over - 0.36, label: 'parry high' }),
      M.swordGuard({ dur: 3, at: 'A' }),
      M.parry({ kind: 'right', at: 'A', impact: 0.34, t: T.side + I.cut.side - 0.34, label: 'parry right' }),
      M.swordGuard({ dur: 3, at: 'A' }),
      M.shieldBlock({ at: 'A', impact: 0.34, t: T.thrust + I.thrust - 0.34, label: 'shieldBlock' }),
      M.swordGuard({ dur: 3, at: 'A', low: true, label: 'swordGuard low' }),
      M.hit({ from: 'A', by: 'blade', react: 'stagger', t: T.strike + I.strike.side, label: 'hit stagger (blade, from the front)' }),
      M.swordGuard({ dur: 3, at: 'A' }),
    ) });
  window.SCENE = STAGE.film({ duration: 7.0, cast: [A, B], cam: { lag: 0.5, dz: 5.4, F: 1000 }, zMid: 9.3 });
})();
