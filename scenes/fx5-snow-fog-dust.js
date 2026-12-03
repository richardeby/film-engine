/* FX staging 5: four shots, four weathers. A snowfall, B blizzard, C fog bank rolling in,
   D dust storm. The same two people in each. */
(function () {
  'use strict';
  const cast = [
    { name: 'a', body: { height: 1.72 }, x: -1.2, z: 8.0, th: 0.3,
      look: { top: '#7a3a30', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'wrap', wrap: '#c4b494', sleeves: 'long', skirt: 'robe', skirtCol: '#5a3a3a', belt: '#c8b89a' },
      perf: [{ type: 'hold', t: 0, dur: 9, sway: 0.5, pose: { bend: 0.14, nod: 0.18, lElb: 1.1, rElb: 1.1, lFlex: 0.5, rFlex: 0.5 } }] },
    { name: 'b', body: { height: 1.78, bulk: 1.05 }, x: 3.0, z: 12.5, th: Math.PI,
      look: { top: '#4a5038', legs: '#3a3632', skin: '#6a4430', hair: '#141012', hairStyle: 'short', sleeves: 'long', belt: '#2a2420' },
      perf: [{ type: 'move', t: 0, path: [[-8, 13.5]], speed: 1.25, v0: 1.25 }] },
  ];
  const cam = { x: 0.4, y: 1.5, z: 1.4, yaw: 0.06, F: 950, py: 330 };
  window.SCENE = FILM.make({
    duration: 9.0,
    set: { z0: 15.5, palU: 0.55, posts: true, tuftZ0: 3, tuftZ1: 13, tuftN: 30 },
    cast,
    effects: [
      FX.make('snow', { intensity: 0.7, start: -3, dur: 5.0, ramp: 0.02, seed: 1 }),
      FX.make('snow', { intensity: 1.0, blizzard: 1.0, start: 2.0, dur: 2.0, ramp: 0.02, seed: 2, cover: 1 }),
      FX.make('fog', { density: 0.045, start: 4.0, dur: 2.0, ramp: 0.02, seed: 3, drift: 0.5 }),
      FX.make('duststorm', { intensity: 1.0, start: 6.0, dur: 5, ramp: 0.02, seed: 4, wind: 9, wall: { z0: 95, v: 19 } }),
    ],
    shots: [
      { start: 0, end: 2, at: 0, cam },
      { start: 2, end: 4, at: 2, cam },
      { start: 4, end: 6, at: 4, cam },
      { start: 6, end: 9, at: 6, cam },
    ],
  });
})();
