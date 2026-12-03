/* PROOF 2: a rider trots along the waterline, then canters. One travelling shot; the camera
   swings round the horse from a front three-quarter, through the side, to a rear three-quarter. */
(function () {
  'use strict';
  const Z = 14.2;
  window.SCENE = FILM.make({
    duration: 7.0,
    set: { name: 'shore-dawn', z0: 15.6, palU: 0.66, posts: false, boats: true, tuftZ0: 3, tuftZ1: 9, tuftN: 26 },
    cast: [{
      animal: 'horse', name: 'horse', coat: 'bay', x: -15, z: Z, th: 0,
      rider: { name: 'rider', costume: 'work-vest', body: { height: 1.74 } },
      perf: [{ type: 'move', path: [[30, Z]], speed: 6.2, v0: 3.3, accel: 2.4, stop: false, speedAt: (s) => (s < 11 ? 3.3 : 6.2) }],
    }],
    shots: [{
      start: 0, end: 7.0, at: 0.6,
      cam: (t, W, u) => {
        const hx = W.hx(t), ph = 0.75 - 1.35 * SE.smooth(0.05, 0.95, u), D = 8.6;
        return { x: hx + D * Math.sin(ph), y: 1.45, z: Z - D * Math.cos(ph), yaw: -ph, F: 1100, py: 330 };
      },
    }],
    init(W) { W.hx = FILM.smoothTrack(W, (fi) => W.get('horse').frames[fi].root.x, 1.2, 0.9); },
  });
})();
