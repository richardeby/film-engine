/* Staging shot (space-lab): the alien world. Two explorers in suits walk up the plain toward the ruined
   gate under the ringed planet; the leader stops and points at the glyphs on a standing stone, the
   other stops and looks up at the gate. A low wide from behind them (the sun behind the gate), then
   a cut to the side as he points, the ringed planet over them. */
(function () {
  'use strict';
  const M = MOVES, PI = Math.PI;
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'alien-ruins' },
    cast: [
      { name: 'E1', costume: 'space-suit', body: { height: 1.8 }, x: -1.45, z: 7.6, th: PI / 2 + 0.05, look: { stripe: '#c8743a', visor: '#b88a3c' },
        perf: M.seq(
          M.walk({ to: [-1.15, 10.7], speed: 1.15 }),
          M.point({ at: [-4.2, 2.3, 13.2], dur: 2.2 }),
        ) },
      { name: 'E2', costume: 'space-suit', body: { height: 1.74 }, x: 0.75, z: 7.0, th: PI / 2 - 0.05, look: { stripe: '#3a8a8a' },
        perf: M.seq(
          M.walk({ to: [0.95, 9.9], speed: 1.08 }),
          M.idle({ dur: 3, pose: { lookW: 1, lookAt: [0.6, 5.2, 15], nod: -0.25 } }),
        ) },
    ],
    shots: [
      // the low wide from behind: the gate and the stones against the sun, the ringed planet high right
      { start: 0, end: 2.7, at: 0, cam: { from: { x: -0.5, y: 1.25, z: 1.6, yaw: 0.05, F: 800, py: 400 }, to: { x: -0.4, y: 1.25, z: 2.6, yaw: 0.04, F: 820, py: 400 }, ease: 'io' } },
      // the side: he points at the glyphs; the planet and its rings over them
      { start: 2.7, end: 5.0, at: 2.7, cam: { from: { x: -6.6, y: 1.4, z: 6.4, yaw: 0.86, F: 1000, py: 390 }, to: { x: -6.45, y: 1.4, z: 6.6, yaw: 0.84, F: 1020, py: 390 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES && MOVES.closeLog) MOVES.closeLog(W); },
  });
})();
