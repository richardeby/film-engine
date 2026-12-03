/* City place 2: rooftops at dusk (5.6 s).
   A runner in a hoodie sprints across roof A, plants at the edge and leaps the gap down onto roof B,
   lands, and runs on. Shot A (0-2.8 s, from scene 0.6 s, once the run has settled: a run that starts at
   speed from a standing pose folds in its first 0.5 s): wide, side-on, the camera trucking with him
   against the skyline and the low sun, cut mid-leap. Shot B (2.8-5.6 s): a cut on the action back to
   the take-off, low on roof B, the leap against the sky, the landing, and the run off. */
(function () {
  'use strict';
  const M = MOVES;
  const Z = 8.5;
  const runner = { name: 'runner', costume: 'street', body: { height: 1.76 }, x: -9.6, z: Z, th: 0,
    look: { garment: 'hoodie', top: '#4a3e5a', legs: '#2a3044', feet: '#d4cfc4', hairStyle: 'short' },
    perf: M.seq(
      M.walk({ to: [-0.45, Z], speed: 4.6, v0: 4.6, decel: 7, stop: true }),
      M.jump({ dist: 2.15, height: 0.5, label: 'gap' }),
      M.walk({ to: [10, Z], speed: 3.8, accel: 4.5 }),
      M.idle({ dur: 2 })) };
  window.SCENE = FILM.make({
    duration: 5.6,
    sceneDuration: 6.0,
    set: { name: 'roof-dusk' },
    cast: [runner],
    effects: [FX.make('steam', { at: [-2.4, 1.95, 14.0], body: '#a898ac', alpha: 0.16, rate: 6, rise: 0.9, size: 0.1, grow: 0.4, life: 3.2, soft: 0, wind: [1.1, 0.2], seed: 5 })],
    shots: [
      { start: 0, end: 2.8, at: 0.6, cam: (sceneT, W) => ({ x: W.camX(sceneT), y: 1.45, z: 1.2, yaw: 0.0, F: 860, py: 380 }) },
      { start: 2.8, end: 5.6, at: 2.75, cam: { from: { x: 3.5, y: -0.24, z: 4.5, yaw: -0.64, F: 800, py: 390 }, to: { x: 3.7, y: -0.22, z: 4.6, yaw: -0.5, F: 800, py: 390 }, ease: 'io' } },
    ],
    init(W) {
      MOVES.closeLog(W);
      W.camX = FILM.smoothTrack(W, (fi) => W.get('runner').frames[Math.min(fi, W.sceneFrames)].root.x + 1.0, 0.55, 1.0);
    },
  });
})();
