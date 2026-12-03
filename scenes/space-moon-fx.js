/* Check scene (space-lab): effects light the moon set now that it shades them itself
   (SET_FX_GROUND) and passes its palette through the grade. A red hand flare on the regolith,
   a flashlight beam from the astronaut, and an explosion out on the plain. */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 3.0,
    set: { name: 'moon-surface' },
    cast: [{ name: 'a', costume: 'space-suit', x: -1.2, z: 8.6, th: -0.4, look: { stripe: '#3a6ab0' }, perf: [{ type: 'hold', t: 0, dur: 3, sway: 0.3 }] }],
    effects: [
      FX.make('flare', { kind: 'hand', at: [0.6, 0.05, 8.0], start: -4, dur: 20, seed: 6 }),
      FX.make('beam', { at: [-0.9, 1.25, 8.4], dir: [0.8, -0.35, 0.6], len: 9, spread: 0.12, haze: 0.2, start: 0, dur: 10, seed: 1 }),
      FX.make('explosion', { at: [7.5, 0, 22], start: 0.6, intensity: 2.5, layer: 'near', light: { r: 30, k: 8 } }),
    ],
    shots: [{ start: 0, end: 3.0, at: 0, cam: { x: 0.4, y: 1.5, z: 2.6, yaw: 0.05, F: 950, py: 340 } }],
  });
})();
