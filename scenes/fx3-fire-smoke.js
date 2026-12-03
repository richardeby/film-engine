/* FX staging 3: fire and smoke at nightfall. A campfire with two people (one lit from the front,
   one with his back to the camera), a burning oil drum with a thin column, a stilt house burning
   across the water with a thick black plume, and low battlefield haze over the beach. */
(function () {
  'use strict';
  const drum = FXP.drum({ x: 3.4, z: 11.2, col: '#3a3434' });
  const house = { x: 9.6, z: 28.2 };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0: 15.5, palU: 0.35, posts: false, tuftZ0: 3, tuftZ1: 13, tuftN: 26, tuftAvoid: (x, z) => Math.abs(x + 1) < 1.5 && Math.abs(z - 8.6) < 1.5 },
    cast: [
      { name: 'facing', body: { height: 1.7 }, x: -1.5, z: 9.75, th: -Math.PI / 2 + 0.2,
        look: { top: '#7a3a30', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'long', sleeves: 'long', skirt: 'robe', skirtCol: '#5a3a3a', belt: '#c8b89a' },
        perf: [{ type: 'hold', t: 0, dur: 6, sway: 0.5, pose: { bend: 0.1, nod: 0.12, lElb: 0.9, rElb: 0.9, lFlex: 0.4, rFlex: 0.4 } }] },
      { name: 'back', body: { height: 1.76, bulk: 1.05 }, x: -0.35, z: 7.4, th: Math.PI / 2 + 0.5,
        look: { top: '#4a5038', legs: '#3a3632', skin: '#6a4430', hair: '#141012', hairStyle: 'short', sleeves: 'long', belt: '#2a2420' },
        perf: [{ type: 'hold', t: 0, dur: 6, sway: 0.3, pose: { bend: 0.08, nod: 0.2 } }] },
    ],
    props: [drum],
    effects: [
      FX.make('grade', { night: 0.72 }),
      FX.make('fire', { at: [-1.0, 0, 8.6], size: 0.62, w: 0.5, d: 0.4, logs: true, seed: 3 }),
      FX.make('smoke', { kind: 'column', at: [-0.95, 0.6, 8.6], start: -8, dur: 30, seed: 2, intensity: 0.8 }),
      FX.make('fire', { at: [3.4, 0.88, 11.2], size: 0.42, w: 0.42, d: 0.42, seed: 7, light: { k: 1.4 } }),
      FX.make('smoke', { kind: 'plume', at: [3.45, 1.3, 11.2], start: -8, dur: 30, seed: 4, size: 0.18, grow: 0.3, rise: 1.2, intensity: 0.75, warm: 0.6 }),
      FX.make('fire', { at: [house.x, 4.3, house.z], size: 2.0, w: 3.6, d: 3.0, layer: 'mid', seed: 11, light: { k: 6, r: 9 } }),
      FX.make('smoke', { kind: 'plume', at: [house.x + 0.4, 5.6, house.z], start: -10, dur: 30, seed: 6, layer: 'mid', size: 1.1, grow: 0.8, rise: 2.2, spread: 2.2, rate: 2.2, life: 10, warm: 0.8 }),
      FX.make('smoke', { kind: 'haze', area: { x0: -14, x1: 14, z0: 9.5, z1: 26 }, n: 6, seed: 5, intensity: 1.0 }),
    ],
    shots: [{ start: 0, end: 5.0, at: 0, cam: { x: 0.6, y: 1.5, z: 0.8, yaw: 0.22, F: 900, py: 330 } }],
  });
})();
