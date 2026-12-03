/* Vehicle test 6: the lunar rover with its two-suited crew crosses a flat stretch of the Moon (the
   shore-dawn set regraded with VEH.moonPalette and its shore pushed to the horizon). Rooster tails
   of dust arc off the wheels and fall; the springs float over the bumps. The landed shuttle sits in
   the background. Shot 1: three-quarter front, against the low sun.  Shot 2: from the far side, sun
   behind the camera (the bright, front-lit lunar look), trucking with it. */
(function () {
  'use strict';
  const rover = VEH.rover({
    x: -15, z: 9.2, v0: 3.4, duration: 8,
    legs: [{ path: [[-8, 9.0], [-2, 9.6], [4, 9.2]], speed: 3.5, accel: 1, decel: 1.6, stop: true }],
    showSeats: !!window.SHOW_SEATS,
  });
  const ship = VEH.shuttle({ x: 16, z: 34, th: 2.5, alt: [[0, 0]], thrust: [[0, 0]], main: [[0, 0]], gear: [[0, 1]], dust: 0, lights: true });
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0: 420, headX: 600, palU: 0.5, palFn: VEH.moonPalette, sunElev: 0.2, houses: false, reeds: false, boats: false, birds: false, posts: false, tufts: false },
    props: [rover, ship],
    shots: [
      { start: 0, end: 2.4, at: 0.3, cam: (sceneT, W) => ({ x: 3.5, y: 1.2, z: 3.2, yaw: W.trk1(sceneT), F: 1050, py: 300 }) },
      { start: 2.4, end: 5.0, at: 2.4, cam: (sceneT, W) => ({ x: W.trk2(sceneT) + 0.4, y: 1.5, z: 17.5, yaw: Math.PI - 0.06, F: 1150, py: 330 }) },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = rover.motion(fi / 24); return Math.atan2(m.x + 0.3 * m.v - 3.5, m.z - 3.2); }, 0.8, 0.9);
      W.trk2 = FILM.smoothTrack(W, (fi) => { const m = rover.motion(fi / 24); return m.x + 0.4 * m.v; }, 0.8, 1.0);
    },
  });
})();
