/* Staging check: a riderless horse canters on the left lead (lead: 'left'), seen side-on then from a
   three-quarter rear. */
(function () {
  'use strict';
  const Z = 11;
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'shore-dawn', z0: 15.8, palU: 0.62, posts: false, boats: false, tuftZ0: 3, tuftZ1: 7, tuftN: 16 },
    cast: [{ animal: 'horse', name: 'horse', coat: 'grey', lead: 'left', x: -16, z: Z, th: 0,
      perf: [{ type: 'move', path: [[30, Z]], speed: 6.0, v0: 6.0, stop: false }] }],
    shots: [
      { start: 0, end: 2.5, at: 0, cam: (t, W) => ({ x: W.hx(t), y: 1.2, z: Z - 8, yaw: 0, F: 1100, py: 330 }) },
      { start: 2.5, end: 5.0, at: 2.5, cam: (t, W) => ({ x: W.hx(t) - 5, y: 1.4, z: Z - 6.5, yaw: 0.6, F: 1100, py: 330 }) },
    ],
    init(W) { W.hx = FILM.smoothTrack(W, (fi) => W.get('horse').frames[fi].root.x, 1.3, 0.9); },
  });
})();
