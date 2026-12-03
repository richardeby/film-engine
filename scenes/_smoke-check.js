/* Check scene (not a film): library steam and column smoke with their default soft (canvas blur) puffs
   on the neon street, for check_determinism.py (the city lab saw 1 pixel at 1 level on a fresh
   browser's first frame from these). */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 4,
    set: { name: 'neon-street', steam: false },
    cast: [],
    effects: [
      FX.make('rain', { intensity: 0.7, density: 0.75, start: -5, dur: 100, ramp: 0.05, wind: 1.2, grade: false, seed: 4 }),
      FX.make('steam', { at: [0.9, 0.0, 2.6], seed: 3 }),
      FX.make('smoke', { kind: 'column', at: [-2.4, 0.2, 10.5], start: -6, dur: 100, seed: 2 }),
    ],
    shots: [{ start: 0, end: 4, at: 0, cam: { x: -0.6, y: 1.75, z: -3.0, yaw: 0.0, F: 1020, py: 370 } }],
  });
})();
