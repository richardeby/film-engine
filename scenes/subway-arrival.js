/* TRANSIT LAB, place 2: a subway station (8 s). [painter-lab: repainted set; the two at the door now board]
   Shot A (0-2.6 s), down the platform: tiled walls and pillars, the hanging signs, people waiting;
   a train comes in out of the far end in its own light, braking along the track on the left.
   Shot B (2.6-8 s), a new angle from the back wall, across the platform to the track: the train
   slides in and stops in front of the waiting people, its windows lit; the doors open, the man in the
   coat steps in and turns into the car, the woman in the red jacket follows him on. */
(function () {
  'use strict';
  const M = MOVES;
  const TR = { stop: 10, tStop: 4.6, a: 4.0, cars: 3, carL: 16, doorsAt: 4.75 };
  const p1 = { name: 'p1', costume: 'street', body: { height: 1.78 }, x: 13.7, z: 1.25, th: Math.PI / 2 - 0.25,
    look: { garment: 'coat', top: '#4a3a30', coat: '#4a3a30', shirt: '#8c8476', legs: '#24242c', hat: 'fedora', hatCol: '#2c2826', band: '#121010' },
    perf: M.seq(M.idle({ dur: 4.95 }), M.walk({ path: [[14.25, 2.35], [14.34, 3.3], [15.2, 3.95]], speed: 1.0 }), M.idle({ dur: 2 })) };
  const p2 = { name: 'p2', costume: 'street', body: { height: 1.68 }, x: 11.4, z: 0.7, th: Math.PI / 2 + 0.2,
    look: { garment: 'jacket', top: '#6a2a2e', shirt: '#c8c0b0', legs: '#2c3448', hairStyle: 'long', hair: '#2a1a14' },
    perf: M.seq(M.idle({ dur: 5.6 }), M.walk({ path: [[13.5, 2.1], [14.3, 2.75], [14.32, 3.35], [13.6, 3.95]], speed: 1.05 }), M.idle({ dur: 2 })) };
  const p3 = { name: 'p3', costume: 'street', body: { height: 1.75 }, x: 1.5, z: -1.6, th: 0.1,
    look: { garment: 'hoodie', top: '#3a5060', hood: '#3a5060', legs: '#26262c', feet: '#cfcac0' },
    perf: M.seq(M.walk({ to: [8.6, -0.6], speed: 1.35, v0: 1.3 }), M.turnTo({ to: [9.5, 4], dur: 0.7 }), M.idle({ dur: 5 })) };
  window.SCENE = FILM.make({
    duration: 8,
    set: { name: 'subway-station', train: TR },
    cast: [p1, p2, p3],
    shots: [
      { start: 0, end: 2.6, at: 0, cam: { from: { x: -14, y: 1.6, z: -1.7, yaw: 1.42, F: 820, py: 380 }, to: { x: -13.4, y: 1.6, z: -1.7, yaw: 1.45, F: 820, py: 380 }, ease: 'io' } },
      { start: 2.6, end: 8, at: 2.6, cam: { from: { x: 9.2, y: 1.5, z: -3.7, yaw: 0.34, F: 800, py: 370 }, to: { x: 10.0, y: 1.5, z: -3.5, yaw: 0.37, F: 800, py: 370 }, ease: 'io' } },
    ],
  });
})();
