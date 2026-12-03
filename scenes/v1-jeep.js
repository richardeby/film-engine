/* Vehicle test 1: the jeep. It comes along the beach at 9 m/s, brakes hard (nose dives, the
   body rocks back) and stops; its own dust rolls up and over it.
   Shot 1: three-quarter front, a fixed camera panning with lag.  Shot 2: side view, trucking with it. */
(function () {
  'use strict';
  const jeep = VEH.jeep({
    x: -17, z: 9.2, th: 0.0, v0: 9, duration: 7,
    legs: [{ path: [[-9, 9.5], [-2, 8.7], [4.5, 8.5]], speed: 9, accel: 3, decel: 5.2, stop: true }],
    col: '#5d6a3c', wear: 0.5, rough: 0.05, showSeats: !!window.SHOW_SEATS,
  });
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0: 15.5, palU: 0.6, posts: false, tuftZ0: 3, tuftZ1: 13, tuftN: 46, tuftAvoid: (x, z) => Math.abs(z - 8.9) < 1.3 },
    props: [jeep],
    shots: [
      { start: 0, end: 2.2, at: 0.55, cam: (sceneT, W) => { const y = W.trk1(sceneT); return { x: 4.2, y: 1.05, z: 2.2, yaw: y, F: 1150, py: 330 }; } },
      { start: 2.2, end: 5.0, at: 2.2, cam: (sceneT, W) => { const p = W.trk2(sceneT); return { x: p - 1.3, y: 1.45, z: 0.6, yaw: 0.04, F: 1050, py: 320 }; } },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = jeep.motion(fi / 24); return Math.atan2(m.x + 0.25 * m.v - 4.2, m.z - 2.2); }, 0.9, 0.9);
      W.trk2 = FILM.smoothTrack(W, (fi) => { const m = jeep.motion(fi / 24); return m.x + 0.36 * m.v; }, 0.75, 1.0);
      W.jeep = jeep;
    },
  });
})();
