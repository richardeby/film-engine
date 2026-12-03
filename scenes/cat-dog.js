/* Catalog run for the dog: walk -> trot -> gallop -> stop, then sit, down, stand, alert and bark,
   turn round. One side-on camera that travels with it (the catalog crops filmstrips from it). */
(function () {
  'use strict';
  const Z = 9.0;
  const bark = { type: 'act', pose: 'stand', dur: 1.7, keys: [
    { t: 0.3, c: { neck: 1.15, head: 0.1, tail: -0.4, ear: -0.1, shH: 0.435 } },                     // alert: head up, ears forward, tail up
    { t: 0.55, c: { neck: 1.15, head: 0.1, tail: -0.4, ear: -0.1, shH: 0.435 } },
    { t: 0.68, c: { neck: 0.95, head: 0.0, mouth: 1.0, tail: -0.35, shH: 0.425, pf: 0.02 }, e: 'out' },   // bark
    { t: 0.85, c: { neck: 1.1, head: 0.12, mouth: 0.1, tail: -0.4, shH: 0.435 } },
    { t: 1.0, c: { neck: 0.95, head: 0.0, mouth: 1.0, tail: -0.35, shH: 0.425, pf: 0.02 }, e: 'out' },    // bark
    { t: 1.2, c: { neck: 1.1, head: 0.12, mouth: 0.1, tail: -0.4, shH: 0.435 } },
    { t: 1.7, c: { neck: 0.95, head: 0.3, mouth: 0.0, tail: -0.9 } },
  ] };
  window.SCENE = FILM.make({
    duration: 18.6,
    set: { name: 'shore-dawn', z0: 15.0, palU: 0.62, posts: false, tuftZ0: 3, tuftZ1: 6.5, tuftN: 18 },
    cast: [{
      animal: 'dog', name: 'dog', x: -14, z: Z, th: 0, coat: 'shepherd',
      perf: [
        { type: 'hold', dur: 0.3 },
        { type: 'move', path: [[16, Z]], speed: 7.6, v0: 0, accel: 2.4, decel: 3.0, speedAt: (s) => (s < 3.6 ? 1.3 : s < 11 ? 3.2 : 7.6) },
        { type: 'hold', dur: 0.7, pant: 0.8 },
        { type: 'sit', dur: 1.6, pant: 0.8 },
        { type: 'down', dur: 1.7, pant: 0.6 },
        { type: 'stand', dur: 1.0 },
        bark,
        { type: 'turn', by: Math.PI, dur: 1.4 },
        { type: 'hold', wag: 0.5 },
      ],
    }],
    shots: [{ start: 0, end: 18.6, at: 0, cam: (t, W) => ({ x: W.dx(t), y: 0.7, z: Z - 4.2, yaw: 0, F: 1100, py: 380 }) }],
    init(W) { W.dx = FILM.smoothTrack(W, (fi) => W.get('dog').frames[fi].root.x, 1.4, 0.9); },
  });
})();
