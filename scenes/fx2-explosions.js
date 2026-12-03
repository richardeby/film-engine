/* FX staging 2: explosions. Shot A: a big blast far across the bay (mid layer, hazed,
   reflected in the water), watched from the beach. Shot B: a shell lands on the beach 6 m
   from a man, who is silhouetted against the fireball and lit by the flash. */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 6.5,
    set: { z0: 15.5, palU: 0.5, posts: false, tuftZ0: 3, tuftZ1: 13, tuftN: 30, tuftAvoid: (x, z) => Math.abs(x - 4) < 2.5 && Math.abs(z - 13.5) < 2.5 },
    cast: [
      { name: 'watcher', body: { height: 1.72 }, x: -2.2, z: 7.0, th: Math.PI / 2 + 0.25,
        look: { top: '#5a4a3a', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'tail', sleeves: 'long', belt: '#2a2420' },
        perf: [{ type: 'hold', t: 0, dur: 7, sway: 0.4, pose: { bend: 0.06, nod: 0.06 } }] },
      { name: 'soldier', body: { height: 1.76, bulk: 1.05 }, x: 0.4, z: 8.4, th: 0.45,
        look: { top: '#4a5038', legs: '#3a3632', skin: '#6a4430', hair: '#141012', hairStyle: 'short', sleeves: 'long', belt: '#2a2420' },
        perf: [{ type: 'hold', t: 0, dur: 7, sway: 0.3, pose: { bend: 0.2, pitch: 0.1, nod: 0.15, lElb: 1.2, rElb: 1.2, lFlex: 0.5, rFlex: 0.5 } }] },
    ],
    effects: [
      FX.make('explosion', { at: [22, 0, 180], start: 0.55, intensity: 7, layer: 'mid', seed: 2, smokeDur: 6, light: { r: 70, k: 10 } }),
      FX.make('explosion', { at: [4.2, 0, 13.6], start: 3.35, intensity: 1.2, seed: 5, smokeDur: 4 }),
    ],
    shots: [
      { start: 0, end: 3.0, at: 0, cam: { x: 0.2, y: 1.6, z: -1.5, yaw: 0.1, F: 950, py: 335 } },
      { start: 3.0, end: 6.5, at: 3.0, cam: { x: -1.2, y: 1.2, z: 2.2, yaw: 0.12, F: 1000, py: 345 } },
    ],
  });
})();
