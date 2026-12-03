/* Animals staging 1: a dog walks, breaks into a trot, then a gallop (speed drives the gait).
   Two shots: a three-quarter front view that travels with it, then a straight continuity
   cut to a side view (same side of the line). */
(function () {
  'use strict';
  const Z = 9.0;
  window.SCENE = FILM.make({
    duration: 6.5,
    set: { name: 'shore-dawn', z0: 15.0, palU: 0.62, posts: false, tuftZ0: 3, tuftZ1: 7.5, tuftN: 26, tuftAvoid: (x, z) => Math.abs(z - Z) < 1.2 },
    cast: [{
      animal: 'dog', name: 'dog', x: -9, z: Z, th: 0, coat: 'shepherd',
      perf: [
        { type: 'hold', dur: 0.4 },
        { type: 'move', path: [[40, Z]], speed: 7.5, v0: 0, accel: 2.6, stop: false,
          speedAt: (s) => (s < 2.6 ? 1.3 : s < 9.2 ? 3.2 : 7.6) },
      ],
    }],
    shots: [
      { start: 0, end: 3.2, at: 0.2, cam: (t, W) => { const x = W.dx(t); return { x: x + 3.2, y: 0.95, z: Z - 5.2, yaw: -0.55, F: 1250, py: 360 }; } },
      { start: 3.2, end: 6.5, at: 3.4, cam: (t, W) => { const x = W.dx(t); return { x: x + 0.6, y: 0.8, z: Z - 6.0, yaw: 0.0, F: 1200, py: 360 }; } },
    ],
    init(W) { W.dx = FILM.smoothTrack(W, (fi) => W.get('dog').frames[fi].root.x, 1.1, 0.9); },
  });
})();
