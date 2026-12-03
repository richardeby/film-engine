/* FX staging 6: small life at night. A man sweeps a flashlight over the sand; a searchlight on the
   stilt house sweeps the beach; a parachute flare drifts down over the bay; a cut cable arcs and
   spits sparks; a steam vent breathes; a red hand flare burns on the sand. */
(function () {
  'use strict';
  const X = -1.6, Z = 8.4, TH = 0.45;
  const F = [Math.cos(TH), 0, Math.sin(TH)], R = [Math.sin(TH), 0, -Math.cos(TH)];
  const hand = [X + F[0] * 0.42 + R[0] * 0.16, 1.12, Z + F[2] * 0.42 + R[2] * 0.16];
  const lamp = [hand[0] + F[0] * 0.1, hand[1] + 0.02, hand[2] + F[2] * 0.1];
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0: 15.5, palU: 0.4, posts: false, tuftZ0: 3, tuftZ1: 13, tuftN: 26 },
    cast: [
      { name: 'searcher', body: { height: 1.74 }, x: X, z: Z, th: TH,
        look: { top: '#4a5038', legs: '#3a3632', skin: '#6a4430', hair: '#141012', hairStyle: 'short', sleeves: 'long', belt: '#2a2420' },
        perf: [{ type: 'hold', t: 0, dur: 6, sway: 0.3, pose: { bend: 0.1, nod: 0.25, rIK: 1, rT: hand, rElb: 1.0 } }] },
    ],
    effects: [
      FX.make('grade', { night: 0.85 }),
      FX.make('beam', { at: lamp, dir: (t) => { const a = TH + 0.25 * Math.sin(t * 0.9); return [Math.cos(a), -0.32, Math.sin(a)]; }, len: 9, spread: 0.13, haze: 0.55, start: 0, dur: 10, seed: 1 }),
      FX.make('beam', { at: [8.0, 5.6, 26.5], dir: (t) => [-1.5 + 4.5 * Math.sin(t * 0.6 + 0.3) - 8.0, -5.6, 14.5 + 1.2 * Math.cos(t * 0.5) - 26.5], len: 60, spread: 0.045, haze: 0.9, color: '#e8eeff', start: 0, dur: 10, seed: 2, light: { k: 2.6, r: 3.5 } }),
      FX.make('flare', { kind: 'para', at: [-14, 20, 70], start: -1, dur: 12, fall: 1.2, seed: 3 }),
      FX.make('sparks', { at: [2.4, 1.35, 10.6], cable: [2.0, 4.5, 11.0], start: 0, dur: 10, rate: 2.2, count: 12, seed: 4 }),
      FX.make('steam', { at: [4.3, 0.05, 12.6], start: -5, dur: 20, seed: 5 }),
      FX.make('flare', { kind: 'hand', at: [5.6, 0.04, 11.2], start: -4, dur: 20, seed: 6 }),
    ],
    shots: [{ start: 0, end: 5.0, at: 0, cam: { x: 0.6, y: 1.5, z: 1.0, yaw: 0.12, F: 900, py: 330 } }],
  });
})();
