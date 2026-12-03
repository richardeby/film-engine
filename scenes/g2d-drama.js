/* Moves lab, group 2d: argue (two people), startle, lookAround, helpUp (two people).
   Five people in one wide shot: an argument on the left, someone startled in the middle who then
   looks around, and on the right a helper pulling a seated friend to his feet. */
(function () {
  'use strict';
  const M = MOVES, S = STAGE;
  const Z = 9.0;
  const g = M.argue({ a: 'A', b: 'B', dur: 4.6, heat: 1.1, label: 'argue' });
  const h = M.helpUp({ helper: 'D', down: 'E', label: 'helpUp' });
  const A = S.who('A', -3.55, Z, 0, 'civ', { body: { height: 1.78, bulk: 1.1 }, perf: M.seq(M.idle({ dur: 0.4 }), g.A, M.idle({ dur: 3 })) });
  const B = S.who('B', -2.3, Z, Math.PI, 'guard', { body: { height: 1.72, bulk: 1.0 }, perf: M.seq(M.idle({ dur: 0.4 }), g.B, M.idle({ dur: 3 })) });
  const C = S.who('C', 0.5, Z, 0, 'scout', { body: { height: 1.7, bulk: 0.95 },
    perf: M.seq(M.idle({ dur: 1.1 }), M.startle({ from: [3.0, 0.9, 12.5], label: 'startle' }), M.idle({ dur: 0.4, keep: true }), M.lookAround({ dur: 2.8, label: 'lookAround' }), M.idle({ dur: 2 })) });
  const E = S.who('E', 4.05, Z, Math.PI, 'civ3', { body: { height: 1.72, bulk: 1.05 },
    perf: M.seq(M.idle({ dur: 0.2 }), M.sit({ on: 'ground', label: 'sit-ground-E' }), M.idle({ dur: 0.6, keep: true }), h.E, M.idle({ dur: 2 })) });
  const Dh = S.who('D', 3.35, Z, 0, 'soldier', { body: { height: 1.76, bulk: 1.05 },
    perf: M.seq(M.idle({ dur: 2.9 }), h.D, M.idle({ dur: 2 })) });
  window.SCENE = S.film({ duration: 7.6, cast: [A, B, C, E, Dh], cam: { x: 0.25, dz: 7.6, F: 1100, py: 340 }, zMid: Z });
})();
