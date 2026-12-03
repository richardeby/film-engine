/* Vehicle test 5: the small landing craft comes down on the beach at dawn: drifting in on its belly
   thrusters, main engines fading, legs unfolding, a ring of dust blown out by the burn, touchdown,
   the burn cuts. Shot 1: wide and low, looking up, operator pan.  Shot 2: side view as it lands. */
(function () {
  'use strict';
  const ship = VEH.shuttle({
    x: -10, z: 14.5, v0: 5.2, duration: 8,
    legs: [{ path: [[-4, 12.2], [1, 11.2]], speed: 5.2, accel: 1, decel: 1.25, stop: true }],
    alt: [[0, 15], [2.2, 6.5], [3.6, 1.5], [4.45, 0]],
    thrust: [[0, 0.75], [2.4, 1], [4.45, 1], [4.75, 0]],
    main: [[0, 0.6], [1.4, 0.15], [2.2, 0]],
    gear: [[0.4, 0], [2.0, 1]],
    showSeats: !!window.SHOW_SEATS,
  });
  window.SCENE = FILM.make({
    duration: 6.0,
    set: { z0: 15.5, palU: 0.6, posts: false, boats: true, tuftX0: -8, tuftX1: 12, tuftZ0: 4, tuftZ1: 14, tuftN: 60 },
    props: [ship],
    shots: [
      { start: 0, end: 3.0, at: 0.4, cam: (sceneT, W) => ({ x: 8.5, y: 1.3, z: -9, yaw: W.trk1(sceneT), F: 780, py: 520 }) },
      { start: 3.0, end: 6.0, at: 3.0, cam: { x: 0.6, y: 1.5, z: -5.0, yaw: 0.0, F: 950, py: 390 } },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = ship.motion(fi / 24); return Math.atan2(m.x + 0.5 * m.v - 8.5, m.z + 9); }, 0.7, 0.9);
    },
  });
})();
