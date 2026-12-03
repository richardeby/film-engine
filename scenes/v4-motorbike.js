/* Vehicle test 4: the motorbike with its rider (the engine's own figure, seated on the bike's
   attachment points). It weaves along the beach (the bike leans into each bend), brakes, stops,
   and the rider puts his left foot down as the bike settles onto it.
   Shot 1: three-quarter front, operator pan.  Shot 2: side view, trucking with it. */
(function () {
  'use strict';
  const bike = VEH.motorbike({
    x: -19, z: 9.6, v0: 9, duration: 7,
    legs: [{ path: [[-12, 9.0], [-5, 10.0], [0.5, 9.25], [4.2, 9.25]], speed: 9, accel: 2.5, decel: 4.2, stop: true }],
    col: '#8a2a22', lights: true, rider: true, showSeats: !!window.SHOW_SEATS,
  });
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0: 15.5, palU: 0.6, posts: false, tuftZ0: 3, tuftZ1: 13, tuftN: 40, tuftAvoid: (x, z) => Math.abs(z - 9.5) < 1.2 },
    props: [bike],
    shots: [
      { start: 0, end: 2.3, at: 0.5, cam: (sceneT, W) => ({ x: 1.5, y: 1.15, z: 4.2, yaw: W.trk1(sceneT), F: 1250, py: 330 }) },
      { start: 2.3, end: 5.0, at: 2.3, cam: (sceneT, W) => ({ x: W.trk2(sceneT) - 0.7, y: 1.35, z: 3.6, yaw: 0.03, F: 1150, py: 330 }) },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = bike.motion(fi / 24); return Math.atan2(m.x + 0.25 * m.v - 1.5, m.z - 4.2); }, 0.9, 0.9);
      W.trk2 = FILM.smoothTrack(W, (fi) => { const m = bike.motion(fi / 24); return m.x + 0.33 * m.v; }, 0.8, 1.0);
    },
  });
})();
