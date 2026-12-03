/* ============================================================================
   STAGING (places2-lab): sea-storm  -  a brig runs before a night gale. [places2-lab]
   The set is sea-storm (the swells, the storm cloud with the moon's gap). The ship
   is VEH.sailship with the storm options (places2-lab): it rides the set's own waves
   (pitching and rolling on them), close-reefed topsails and a storm jib, the rest
   furled, a foam collar at the waterline, spray off the bow, a stern lantern.
   Heavy rain and two lightning strikes. A wide from the crest of a swell (the camera
   rides the sea), then a lower angle off the ship's quarter as the bow buries itself.
   5.5 s at 24 fps.
   ========================================================================== */
(function () {
  'use strict';
  let WV = null;
  const waves = (x, z, t) => (WV || (WV = LIB.set('sea-storm').waves(1)))(x, z, t);
  const ship = VEH.sailship({
    x: -14, z: 62, th: 0.12, v0: 4.2, duration: 7, sails: 'storm', wind: 1.4, wake: 0, reflect: false,
    waves, pitchK: 1.15, rollK: 0.55, rollSpan: 6, spring: 0.2, grid: [8, 9], lantern: true, spray: 1, windDir: [0.98, 0.15],
    canvas: '#c8c0a8', legs: [{ path: [[30, 67]], speed: 4.2, stop: false }],
  });
  // the camera rides the sea: its height follows the swell under it, smoothed over a few metres
  const ride = (x, z, t, up) => { let h = 0; for (const [dx, dz] of [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]]) h += waves(x + dx, z + dz, t); return h / 5 + up; };
  window.SCENE = FILM.make({
    duration: 5.5,
    set: { name: 'sea-storm', occludeTo: (cam) => cam.toCam(ship.x, 0, ship.z)[2] - 12 },
    props: [ship],
    effects: [
      FX.make('rain', { intensity: 1.0, start: -5, dur: 20, ramp: 0.05, seed: 2, wind: 2.6, grade: false }),
      FX.make('lightning', { at: [150, 0, 520], strikes: [1.25, 3.9], intensity: 1.2, seed: 4 }),
    ],
    shots: [
      { start: 0, end: 2.8, at: 0.0, cam: (t) => ({ x: -2, y: ride(-2, 6, t, 10.5), z: 6, yaw: 0.02, F: 820, py: 290 }) },
      { start: 2.8, end: 5.5, at: 2.8, cam: (t) => ({ x: 24, y: ride(24, 36, t, 7.5), z: 36, yaw: -0.36, F: 960, py: 300 }) },
    ],
  });
})();
