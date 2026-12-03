/* ============================================================================
   HISTORY STAGING 3: h3-courtyard  -  the castle courtyard at night.
   4.5 s at 24 fps, two shots and one continuity cut.
   - Shot 1 (wide): the ward by moonlight, the gatehouse with the portcullis,
     the keep with lit windows, torches on the walls; a hooded traveller crosses
     to the well while a guard in mail walks his round with a spear.
   - Shot 2 (medium-wide, lower, from the left): the guard stops by the torch and
     points to the gate; a second guard waits at the keep door.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  const T = { cut: 2.25, end: 4.5 };
  /* the torches (brackets and flames) are the courtyard's own: set.torches, the set's default list (port-back 2
     moved the FX fires from this scene into the set with the same options) */
  const traveller = {
    name: 'A', costume: 'hooded-cloak', look: { cloak: '#2e2a30', cape: '#2e2a30', hood: '#2e2a30', skin: '#b07a56' }, body: { height: 1.76 },
    x: 1.2, z: 26.0, th: -Math.PI / 2 - 0.4,
    perf: M.seq(M.idle({ dur: 0.2 }), M.walk({ path: [[-0.6, 21.0], [-2.2, 16.4]], speed: 1.1 }), M.idle({ dur: 4, keep: true })),
  };
  const guard = {
    name: 'B', costume: 'mail-surcoat', look: { surcoat: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross', helm: 'kettle', skin: '#a8704e' }, body: { height: 1.8 },
    x: -9.5, z: 9.0, th: 0.15, items: [FILM.hold('spear', { hand: 1, aim: 0.05 }), FILM.hold('shield', { hand: 0, field: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross', face: 0.8 })],
    perf: M.seq(M.walk({ path: [[-7.0, 10.2], [-5.6, 11.2]], speed: 1.0 }), M.idle({ dur: 0.3 }), M.point({ at: [1.0, 3.0, 38], dur: 1.5 }), M.idle({ dur: 4, keep: true })),
  };
  const guard2 = {
    name: 'C', costume: 'mail-surcoat', look: { surcoat: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross', helm: 'nasal', skin: '#8a5a3c' }, body: { height: 1.74 },
    x: 7.6, z: 21.0, th: -Math.PI / 2 - 0.5, items: [FILM.hold('spear', { hand: 1, aim: 0.03 })],
    perf: M.seq(M.idle({ dur: 6 })),
  };
  window.SCENE = FILM.make({
    duration: T.end,
    set: { name: 'castle-courtyard' },
    cast: [traveller, guard, guard2],
    uses: { costumes: ['hooded-cloak', 'mail-surcoat'], props: ['spear', 'shield'] },
    shots: [
      { start: 0, end: T.cut, at: 0, cam: { from: { x: 0.6, y: 1.8, z: -1.0, yaw: 0.0, F: 760, py: 430 }, to: { x: 0.6, y: 1.75, z: -0.3, yaw: 0.0, F: 760, py: 430 }, ease: 'io' } },
      { start: T.cut, end: T.end, at: T.cut, cam: { from: { x: -9.6, y: 1.35, z: 4.6, yaw: 0.42, F: 900, py: 390 }, to: { x: -9.4, y: 1.35, z: 4.8, yaw: 0.46, F: 900, py: 390 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
