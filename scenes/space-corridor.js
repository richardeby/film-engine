/* Staging shot (space-lab): the station corridor. Two crew walk up the corridor out of the bay
   window's light, stop, turn to each other and talk; a third crosses away toward the window. The
   camera trucks right and turns left with them (a 0.25 rad pan), then cuts to the reverse: looking
   back down the corridor at the pair, front-lit by the window. */
(function () {
  'use strict';
  const M = MOVES, PI = Math.PI;
  window.SCENE = FILM.make({
    duration: 6.0,
    set: { name: 'station-corridor' },
    cast: [
      { name: 'A', costume: 'flight-suit', body: { height: 1.8 }, x: -0.42, z: 11.4, th: -PI / 2, look: { skin: '#8a5a40', hair: '#1a1210' },
        perf: M.seq(
          M.walk({ to: [-0.4, 7.4], speed: 1.25 }),
          M.turnTo({ to: [0.55, 7.6], dur: 0.6 }),
          M.talk({ dur: 3.0, to: 'B', energy: 1.1 }),
        ) },
      { name: 'B', costume: 'flight-suit', body: { height: 1.7, bulk: 0.95 }, x: 0.5, z: 11.9, th: -PI / 2, look: { top: '#5a5e4a', legs: '#5a5e4a', patch: '#3a74b0', skin: '#c89a7a', hair: '#6a4a2a', hairStyle: 'bun' },
        perf: M.seq(
          M.walk({ to: [0.55, 7.75], speed: 1.22 }),
          M.turnTo({ to: [-0.4, 7.4], dur: 0.7 }),
          M.listen({ dur: 3.0, to: 'A', arms: 'clasped' }),
        ) },
      { name: 'C', costume: 'flight-suit', body: { height: 1.76 }, x: 0.85, z: 12.6, th: PI / 2, look: { top: '#6a4a3a', legs: '#6a4a3a', patch: '#d0b040' },
        perf: M.seq(M.walk({ to: [0.45, 15.9], speed: 1.0 }), M.idle({ dur: 3 })) },
    ],
    shots: [
      // down the corridor toward the bay window; the camera trucks right and turns left with the pair
      { start: 0, end: 4.2, at: 0, cam: { from: { x: -0.1, y: 1.55, z: -2.2, yaw: 0.02, F: 820, py: 372 }, to: { x: 1.0, y: 1.46, z: 2.4, yaw: -0.23, F: 960, py: 372 }, ease: 'io' } },
      // the reverse: looking back toward the door, the pair lit by the window behind the camera
      { start: 4.2, end: 6.0, at: 4.2, cam: { from: { x: -1.0, y: 1.5, z: 12.6, yaw: PI + 0.2, F: 980, py: 372 }, to: { x: -0.95, y: 1.5, z: 12.2, yaw: PI + 0.17, F: 1000, py: 372 }, ease: 'io' } },
    ],
    init(W) { if (window.MOVES && MOVES.closeLog) MOVES.closeLog(W); },
  });
})();
