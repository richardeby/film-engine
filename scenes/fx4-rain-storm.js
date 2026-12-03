/* FX staging 4: rain. Shot A light rain at dusk, shot B heavy rain, shot C heavy rain at night
   with lightning over the bay. One person stands in it, another waits under the stilt house. */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 6.5,
    set: { z0: 15.5, palU: 0.45, posts: true, tuftZ0: 3, tuftZ1: 13, tuftN: 30 },
    cast: [
      { name: 'stander', body: { height: 1.72 }, x: -0.8, z: 8.2, th: Math.PI / 2 + 0.6,
        look: { top: '#5a4a3a', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'long', sleeves: 'long', skirt: 'robe', skirtCol: '#3a3a4a', belt: '#2a2420' },
        perf: [{ type: 'hold', t: 0, dur: 7, sway: 0.4, pose: { bend: 0.16, nod: 0.25, lElb: 0.8, rElb: 0.8, lFlex: 0.3, rFlex: 0.3 } }] },
      { name: 'walker', body: { height: 1.76 }, x: 4.5, z: 11.5, th: Math.PI,
        look: { top: '#4a5038', legs: '#3a3632', skin: '#6a4430', hair: '#141012', hairStyle: 'short', sleeves: 'long', belt: '#2a2420' },
        perf: [{ type: 'move', t: 0, path: [[-6, 12.2]], speed: 1.3, v0: 1.3 }] },
    ],
    effects: [
      FX.make('rain', { intensity: 0.35, start: -5, dur: 7.0, ramp: 0.05, seed: 1 }),
      FX.make('rain', { intensity: 1.0, start: 2.0, dur: 10, ramp: 0.05, seed: 2, wind: 2.5 }),
      FX.make('grade', { night: 0.65, start: 4.5, dur: 10 }),
      FX.make('lightning', { at: [-60, 0, 420], strikes: [4.9, 5.75], intensity: 1.0, seed: 3 }),
    ],
    shots: [
      { start: 0, end: 2.0, at: 0, cam: { x: 0.4, y: 1.5, z: 1.0, yaw: 0.05, F: 950, py: 330 } },
      { start: 2.0, end: 4.5, at: 2.0, cam: { x: -1.6, y: 1.35, z: 4.4, yaw: 0.25, F: 1050, py: 335 } },
      { start: 4.5, end: 6.5, at: 4.5, cam: { x: 0.4, y: 1.5, z: 1.0, yaw: -0.12, F: 900, py: 330 } },
    ],
  });
})();
