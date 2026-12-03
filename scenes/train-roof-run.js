/* TRANSIT LAB, place 3: a moving train roof at dusk (5.0 s).
   Shot A (0-2.6 s), from above and behind, down the length of the train: the low sun ahead, the
   country streaking past, the headwind. One figure crouch-walks forward along the roof toward the
   other, who kneels braced near the next car's end, coat and hair streaming back.
   Shot B (2.6-5.0 s), a new angle: alongside the train at roof height, the two in profile against
   the fields and poles flicking past. */
(function () {
  'use strict';
  const M = MOVES;
  const a = { name: 'a', costume: 'street', body: { height: 1.8 }, x: -3.2, z: -0.25, th: 0,
    look: { garment: 'coat', top: '#3a3430', coat: '#3a3430', shirt: '#7a7266', legs: '#24242a', belt: '#2a2420' },
    perf: M.seq(M.crouchWalk({ to: [2.6, -0.15], speed: 0.95 }), M.idle({ dur: 3 })) };
  const b = { name: 'b', costume: 'street', body: { height: 1.7 }, x: 4.6, z: 0.3, th: Math.PI,
    look: { garment: 'jacket', top: '#5a2a2a', shirt: '#b8b0a0', legs: '#2c2c38', hairStyle: 'long', hair: '#2a1a12' },
    perf: M.seq(M.kneel({ dur: 6 })) };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'train-roof', sunAz: 1.25, sunElev: 0.07 },
    cast: [a, b],
    shots: [
      { start: 0, end: 2.6, at: 0, cam: { from: { x: -12, y: 3.1, z: -3.0, yaw: 1.36, F: 820, py: 380 }, to: { x: -11.4, y: 3.0, z: -3.0, yaw: 1.38, F: 840, py: 380 }, ease: 'io' } },
      { start: 2.6, end: 5.0, at: 2.6, cam: { from: { x: 1.2, y: 1.15, z: -5.2, yaw: 0.1, F: 900, py: 380 }, to: { x: 1.8, y: 1.15, z: -5.2, yaw: 0.12, F: 900, py: 380 }, ease: 'io' } },
    ],
  });
})();
