/* Vehicle test 2: the transport helicopter comes in over the bay, flares (nose up) to kill its
   speed, settles onto the beach on its skids. The downwash throws a ring of dust and flattens the grass.
   Shot 1: wide and low from the beach, an operator pan following it in.  Shot 2: side view as it lands. */
(function () {
  'use strict';
  const shoreZ = FILM.shoreZ({ z0: 15.5 });
  const heli = VEH.heli({
    x: -30, z: 27, v0: 15, duration: 8,
    legs: [{ path: [[-16, 19.5], [-5, 12.8], [2, 11.2]], speed: 15, accel: 2, decel: 3.4, stop: true }],
    alt: [[0, 14], [2.0, 8.5], [3.8, 2.6], [4.9, 0.8], [5.7, 0]],
    col: '#535a3c', lights: true, doors: 'open', dryAt: (x, z) => z < shoreZ(x) - 0.6, showSeats: !!window.SHOW_SEATS,
  });
  window.SCENE = FILM.make({
    duration: 6.5,
    set: { z0: 15.5, palU: 0.6, posts: false, boats: true, tuftX0: -9, tuftX1: 13, tuftZ0: 4.5, tuftZ1: 14.5, tuftN: 90 },
    props: [heli],
    shots: [
      { start: 0, end: 3.4, at: 0.3, cam: (sceneT, W) => ({ x: -2, y: 1.3, z: -6, yaw: W.trk1(sceneT), F: 850, py: 470 }) },
      { start: 3.4, end: 6.5, at: 3.4, cam: { x: 1.0, y: 1.6, z: -8.5, yaw: 0.02, F: 980, py: 380 } },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = heli.motion(fi / 24); return Math.atan2(m.x + 0.5 * m.v * Math.cos(m.th) + 2, m.z + 0.5 * m.v * Math.sin(m.th) + 6); }, 0.8, 0.9);
    },
  });
})();
