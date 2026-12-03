/* Staging test 1: a person runs in, stops, turns and kneels. One shot; the camera pans
   with the runner (operator lag) and settles when he stops. */
(function () {
  'use strict';
  const B = FIG.body({ height: 1.74, bulk: 1.0 });
  const H = B.H;
  const kneel = {
    type: 'keys', gap: 0.12, breathe: 1, breatheFrom: 1.3, breathT: 2.2,
    steps: [
      { foot: 0, t0: 0.06, t1: 0.40, rel: [0.5, 0.03], lift: 0.06, pStrike: -0.2 },
      { foot: 1, t0: 0.42, t1: 0.66, rel: [-0.12, -0.02], lift: 0.015, pOff: 0.25, pStrike: 0.5, hold: 1.2 },
    ],
    keys: [
      { t: 0.22, c: { ph: B.stand + 0.012, pf: 0.06, pitch: 0.1, bend: 0.12, nod: 0.05, lFlex: 0.25, rFlex: -0.05 } },
      { t: 0.55, c: { ph: B.stand * 0.8, pf: 0.24, pitch: 0.22, bend: 0.26, nod: 0.12, lFlex: 0.5, lElb: 0.6, rFlex: 0.1 }, e: 'in' },
      { t: 0.86, c: { ph: 0.272 * H, pf: 0.27, pitch: 0.14, bend: 0.28, nod: 0.22, lIK: 0.0, lFlex: 0.7, lElb: 0.9, rFlex: 0.25, rElb: 0.5 }, e: 'out' },
      { t: 0.98, c: { ph: 0.262 * H, pitch: 0.17, bend: 0.32, nod: 0.3 }, e: 'out' },
      { t: 1.18, c: { ph: 0.27 * H, pitch: 0.12, bend: 0.3, nod: 0.3, lIK: 1, lT: (A) => FIG.V.madd(A.skel.legs[0].knee, [0, 1, 0], 0.05 * H), rFlex: 0.35, rElb: 0.7 }, e: 'io' },
      { t: 1.9, c: { ph: 0.272 * H, pitch: 0.1, bend: 0.26, nod: 0.36, lIK: 1, rFlex: 0.4, rElb: 0.85 }, e: 'io' },
    ],
  };
  const breathe = { type: 'hold', gap: 0, dur: 0.45, sway: 0.4, pose: { ph: B.stand - 0.02, bend: 0.16, pitch: 0.08, nod: 0.12, lFlex: 0.12, rFlex: 0.1, lElb: 0.35, rElb: 0.35 },
    over: { shrugL: (t) => 0.012 * H * Math.max(0, Math.sin(t * 9)), shrugR: (t) => 0.012 * H * Math.max(0, Math.sin(t * 9)) } };
  window.SCENE = FILM.make({
    duration: 7.0,
    set: { name: 'shore-dawn', z0: 14.5, palU: 0.62, posts: false, tuftZ0: 4, tuftZ1: 12, tuftAvoid: (x, z) => Math.abs(z - 8.6) < 1.1 },
    cast: [{
      name: 'runner', body: { height: 1.74 }, x: -15.5, z: 8.6, th: 0,
      look: { top: '#8a3e36', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'tail', belt: '#c8b89a', sleeves: 'short' },
      perf: [
        { type: 'move', t: 0, path: [[1.2, 8.6]], speed: 5.4, v0: 5.4, accel: 6, decel: 5.2, look: 0.5, turnIn: false, blend: 0 },
        breathe,
        { type: 'turn', gap: 0.05, by: Math.PI * 0.98, dur: 1.0 },
        kneel,
      ],
    }],
    shots: [{
      start: 0, end: 7.0, at: 0.9,
      cam: (sceneT, W) => {
        const x = W.camX(sceneT);
        const k = SE.smooth(5.5, 7.3, sceneT);                 // a small push in as he kneels
        return { x, y: 1.25 - 0.22 * k, z: 2.3 + 0.9 * k, yaw: -0.03, F: 1150, py: 330 + 25 * k };
      },
    }],
    init(W) {
      // the operator trucks with the runner and leads him a little in the direction he faces
      W.camX = FILM.smoothTrack(W, (fi) => { const S = W.get('runner').frames[fi]; return S.root.x + 0.9 * Math.cos(S.root.th); }, 1.3, 0.85);
    },
  });
})();
