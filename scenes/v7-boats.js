/* Vehicle test 7: the bay. A motorboat planes across, leaning through a gentle turn, leaving its
   propwash and a spreading V of wake; behind it an old brig runs before the wind, sails full,
   pitching slowly in the swell. Both are on the water layer (mirrored in the water).
   Shot 1: wide from the beach, panning with the motorboat.  Shot 2: long lens tracking the
   motorboat side-on.  Shot 3: the brig from its bow quarter, a long lens from down the beach. */
(function () {
  'use strict';
  const boat = VEH.motorboat({
    x: 8, z: 33, th: Math.PI + 0.25, v0: 11, duration: 8,
    legs: [{ path: [[-2, 30.5], [-12, 27.2], [-24, 26.5], [-60, 28]], speed: 11, accel: 2, decel: 3, stop: false }],
    showSeats: !!window.SHOW_SEATS,
  });
  const ship = VEH.sailship({
    x: -6, z: 78, th: Math.PI, v0: 2.4, duration: 8,
    legs: [{ path: [[-80, 78]], speed: 2.4, stop: false }],
  });
  window.SCENE = FILM.make({
    duration: 6.0,
    set: { z0: 15.5, palU: 0.6, posts: false, boats: false, tufts: true, tuftZ0: 3, tuftZ1: 12, tuftN: 30 },
    props: [boat, ship],
    shots: [
      { start: 0, end: 2.4, at: 0.3, cam: (sceneT, W) => ({ x: 0.5, y: 1.7, z: 6.5, yaw: W.trk1(sceneT), F: 1000, py: 330 }) },
      { start: 2.4, end: 4.2, at: 2.4, cam: (sceneT, W) => ({ x: -9, y: 1.5, z: 9.5, yaw: W.trk2(sceneT), F: 2300, py: 340 }) },
      { start: 4.2, end: 6.0, at: 4.2, cam: { x: -46, y: 2.2, z: 14.0, yaw: 0.52, F: 1900, py: 360 } },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = boat.motion(fi / 24); return Math.atan2(m.x - 0.5 - 1.5, m.z - 6.5); }, 0.8, 0.9);
      W.trk2 = FILM.smoothTrack(W, (fi) => { const m = boat.motion(fi / 24); return Math.atan2(m.x + 9 - 2.0, m.z - 9.5); }, 0.9, 0.9);
    },
  });
})();
