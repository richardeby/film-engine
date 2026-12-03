/* ============================================================================
   STAGING SHOT for the jungle-river set: jungle-dawn. 5 s at 24 fps, two shots.
   - Shot 1 (wide): dawn on the river; the sun comes through the gap in the far canopy,
     light shafts in the mist, the jetty and the wreck. Two figures crouch-walk along the
     near bank from the left, rifles low.
   - Shot 2 (medium-wide, low, from the right): they come on along the bank toward the
     jetty, the river and the low sun beside them; the leader stops and looks round.
   Uses: the tactical costume (woodland), MOVES (crouchWalk, lookAround), the rifle.
   ========================================================================== */
(function () {
  'use strict';
  const M = MOVES;
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'jungle-river', palU: 0.3 },
    cast: [
      { name: 'A', costume: 'tactical', look: { camo: 'woodland', headgear: 'cap' }, x: -7.2, z: 6.2, th: 0.06, body: { height: 1.76 },
        items: [FILM.hold('rifle')],
        perf: M.seq(M.crouchWalk({ to: [-1.6, 6.6], speed: 1.15 }), M.lookAround({ dur: 2.2, wide: 0.9, first: 'right' }), M.idle({ dur: 3, keep: true })) },
      { name: 'B', costume: 'tactical', look: { camo: 'woodland' }, x: -9.4, z: 5.7, th: 0.05, body: { height: 1.8 },
        items: [FILM.hold('rifle')],
        perf: M.seq(M.idle({ dur: 0.4 }), M.crouchWalk({ to: [-3.6, 6.1], speed: 1.1 }), M.idle({ dur: 3, keep: true })) },
    ],
    shots: [
      { start: 0, end: 2.5, at: 0, cam: { x: -1.2, y: 1.5, z: -3.2, yaw: -0.02, F: 860, py: 330 } },
      { start: 2.5, end: 5.0, at: 2.5, cam: { x: 2.4, y: 0.95, z: 1.8, yaw: -0.36, F: 920, py: 360 } },
    ],
    init(W) { if (window.MOVES) MOVES.closeLog(W); },
  });
})();
