/* ============================================================================
   PROOF [moves2-lab]: duel-battlefield  -  a sword duel on the battlefield. 5.6 s.
   Two knights, sword and shield, the swords and shields held with follow: true
   (moves/_grip.js): A cuts from above and B parries (blade flat over the head),
   A cuts from the right and B's shield comes up to block, then A's cut from above
   lands on B's sword-side shoulder (the side the shield doesn't cover) and B
   staggers and falls on his back.
   - Shot 1 (medium-wide, side on, the red sun and the smoke behind): the cut and
     the parry, the side cut and the block.
   - Shot 2 (closer, closeups: true, over A's shoulder side): the strike lands,
     B staggers and falls; the painted hands grip the hilts.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES, I = M.MELEE2.IMPACT;
  const T = { over: 0.35, side: 1.55, strike: 2.85 };
  const hitOver = T.over + I.cut.over, hitSide = T.side + I.cut.side, hitStrike = T.strike + I.strike.over;
  const Z = 8.2;
  const A = { name: 'A', costume: 'plate-armour', look: { steel: '#9a9ca6', sash: '#2a3a6a', helm: 'sallet', skin: '#b07a56' }, body: { height: 1.8 },
    x: -0.82, z: Z, th: 0.0, seed: 11,
    items: [FILM.hold('sword', { hand: 1, follow: true }), FILM.hold('shield', { hand: 0, follow: true, field: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross', kind: 'heater' })],
    perf: M.seq(
      M.swordGuard({ dur: T.over, at: 'B' }),
      M.cut({ kind: 'over', at: 'B', stopped: true, t: T.over }),
      M.swordGuard({ dur: 2, at: 'B' }),
      M.cut({ kind: 'side', at: 'B', stopped: true, t: T.side }),
      M.swordGuard({ dur: 2, at: 'B' }),
      M.strike({ kind: 'over', at: 'B', t: T.strike }),
      M.swordGuard({ dur: 3, at: 'B' }),
    ) };
  const B = { name: 'B', costume: 'mail-surcoat', look: { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron', helm: 'nasal', skin: '#a8704e' }, body: { height: 1.76 },
    x: 0.82, z: Z, th: Math.PI, seed: 23,
    items: [FILM.hold('sword', { hand: 1, follow: true }), FILM.hold('shield', { hand: 0, follow: true, field: '#8a1e22', dev: '#e0c070', devKind: 'chevron', kind: 'heater' })],
    perf: M.seq(
      M.swordGuard({ dur: 3, at: 'A' }),
      M.parry({ kind: 'high', at: 'A', impact: 0.36, t: hitOver - 0.36 }),
      M.swordGuard({ dur: 3, at: 'A' }),
      M.shieldBlock({ at: 'A', impact: 0.34, t: hitSide - 0.34 }),
      M.swordGuard({ dur: 3, at: 'A', low: true }),   // the block costs him: the shield drops
      M.hit({ from: 'A', by: 'blade', react: 'fall', t: hitStrike }),
    ) };
  window.SCENE = FILM.make({
    duration: 5.6,
    set: { name: 'battlefield' },
    cast: [A, B],
    props: [
      { prop: 'spear', x: -3.2, z: 10.5, yaw: 0.9, lean: 0.5, pennon: '#2a3a6a' },
      { prop: 'shield', x: 2.6, z: 10.2, yaw: 0.5, field: '#8a1e22', dev: '#e0c070', devKind: 'chevron' },
      { prop: 'sword', x: 3.4, z: 11.4, yaw: 0.3, placed: 'stuck' },
    ],
    uses: { costumes: ['mail-surcoat', 'plate-armour'], props: ['sword', 'spear', 'shield'] },
    shots: [
      { start: 0, end: T.strike, at: 0, cam: { from: { x: -2.7, y: 1.45, z: Z - 4.7, yaw: 0.56, F: 900, py: 380 }, to: { x: -2.5, y: 1.42, z: Z - 4.4, yaw: 0.58, F: 900, py: 380 }, ease: 'io' } },
      { closeups: true, start: T.strike, end: 5.6, at: T.strike, cam: { from: { x: -0.95, y: 1.45, z: Z - 3.3, yaw: 0.46, F: 1000, py: 330 }, to: { x: -0.8, y: 1.3, z: Z - 3.4, yaw: 0.52, F: 1000, py: 300 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
