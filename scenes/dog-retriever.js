/* Animals staging: the second dog type. A yellow retriever trots in, slows to a walk, stops and sits;
   a black one waits, then bounds after it at a gallop. A three-quarter shot, then a side view. */
(function () {
  'use strict';
  const Z = 9.2;
  window.SCENE = FILM.make({
    duration: 6.0,
    set: { name: 'shore-dawn', z0: 15.0, palU: 0.6, posts: false, tuftZ0: 3, tuftZ1: 7.5, tuftN: 22, tuftAvoid: (x, z) => Math.abs(z - Z) < 1.4 },
    cast: [
      { animal: 'dog', breed: 'retriever', coat: 'yellow', name: 'ret', x: -7, z: Z, th: 0,
        perf: [
          { type: 'move', path: [[-2.4, Z], [-1.0, Z + 0.05]], speed: 3.0, v0: 3.0, decel: 1.6, speedAt: (s) => (s < 3.0 ? 3.0 : 1.2) },
          { type: 'hold', dur: 0.35, pant: 0.7 },
          { type: 'sit', pant: 0.7, wag: 0.3, look: 'ret2' },
        ] },
      { animal: 'dog', breed: 'retriever', coat: 'black', name: 'ret2', x: -6.0, z: Z + 1.4, th: 0, seed: 3,
        perf: [
          { type: 'hold', dur: 3.4, pant: 0.4, wag: 0.4, look: 'ret' },
          { type: 'move', path: [[-1.8, Z + 1.3], [-0.3, Z + 1.0]], speed: 6.0, accel: 3.6, decel: 4.5 },
          { type: 'hold', pant: 0.8, wag: 0.5, look: 'ret' },
        ] },
    ],
    shots: [
      { start: 0, end: 2.9, at: 0, cam: (t, W) => ({ x: W.dx(t) + 2.6, y: 0.85, z: Z - 4.6, yaw: -0.5, F: 1150, py: 375 }) },
      { start: 2.9, end: 6.0, at: 2.9, cam: (t, W, u) => ({ x: -1.6 - 0.3 * SE.smooth(0, 1, u), y: 0.75, z: Z - 5.0, yaw: 0.02, F: 1150, py: 385 }) },
    ],
    init(W) { W.dx = FILM.smoothTrack(W, (fi) => W.get('ret').frames[fi].root.x, 1.1, 0.9); },
  });
})();
