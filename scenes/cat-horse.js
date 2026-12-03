/* Catalog run for the horse, no rider: walk -> trot -> canter -> halt, stand (tail swish, head,
   weight shift), then graze. One side-on travelling camera. */
(function () {
  'use strict';
  const Z = 10.5;
  window.SCENE = FILM.make({
    duration: 21.0,
    set: { name: 'shore-dawn', z0: 15.8, palU: 0.62, posts: false, boats: false, tuftZ0: 3, tuftZ1: 7, tuftN: 18 },
    cast: [{
      animal: 'horse', name: 'horse', x: -26, z: Z, th: 0, coat: 'bay',
      perf: [
        { type: 'hold', dur: 0.3 },
        { type: 'move', path: [[26, Z]], speed: 6.2, v0: 0, accel: 1.8, decel: 2.2, speedAt: (s) => (s < 5 ? 1.6 : s < 17 ? 3.5 : 6.2) },
        { type: 'hold', dur: 2.6 },
        { type: 'hold', pose: 'graze', blend: 1.2 },
      ],
    }],
    shots: [{ start: 0, end: 21.0, at: 0, cam: (t, W) => ({ x: W.hx(t), y: 1.2, z: Z - 8.0, yaw: 0, F: 1100, py: 330 }) }],
    init(W) { W.hx = FILM.smoothTrack(W, (fi) => W.get('horse').frames[fi].root.x, 1.3, 0.9); },
  });
})();
