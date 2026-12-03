/* Staging test 5: one action (walk to a rock, turn, sit; later stand and walk off) cut across
   three shots: WIDE -> MEDIUM -> WIDE.
   - Cut 1 is an overlapping cut: the medium starts 0.25 s of scene time before the wide ended,
     so the start of the sit is seen twice, from two angles (the anime "double take" cut).
   - Cut 2 is a straight continuity cut (scene time continues exactly).
   - Both cameras stay on the same side of the line of action (the walk along z = 9), so screen
     direction holds: he arrives moving right, sits facing left, leaves to the left. */
(function () {
  'use strict';
  const V = FIG.V;
  const B = FIG.body({ height: 1.72, bulk: 0.95 });
  const H = B.H;
  const rock = FILM.rock({ x: 0.78, z: 9.05, w: 1.05, d: 0.85, h: 0.48, seed: 12, col: '#a6825c' });
  rock.depthBias = 0.35;
  const front = (A, f, u, s) => { const fr = V.headingFrame(A.root.th); return [A.root.x + fr.F[0] * f + fr.R[0] * s, u, A.root.z + fr.F[2] * f + fr.R[2] * s]; };
  const SEAT = 0.5;
  const sit = {
    type: 'keys', gap: 0.0, breathe: 1, breatheFrom: 1.6, breathT: 3.4,
    steps: [
      { foot: 1, t0: 0.3, t1: 0.58, rel: [-0.1, 0.03], lift: 0.03 },
      { foot: 0, t0: 0.42, t1: 0.68, rel: [0.06, -0.04], lift: 0.03 },
    ],
    keys: [
      { t: 0.22, c: { turn: 0.75, nod: 0.25, twist: 0.25 } },                                  // look back at the seat
      { t: 0.55, c: { turn: 0.1, nod: 0.1, twist: 0.05, ph: B.stand - 0.02, pitch: 0.08, bend: 0.06 } },
      { t: 0.95, c: { ph: 0.72 * H * 0.8, pf: -0.22, pitch: 0.55, bend: 0.32, nod: -0.25, lFlex: 0.55, rFlex: 0.5, lElb: 0.5, rElb: 0.45 }, e: 'in' },
      { t: 1.12, c: { ph: SEAT + 0.08 - 0.012, pf: -0.42, pitch: 0.45, bend: 0.27, nod: -0.12, lFlex: 0.32, rFlex: 0.3 }, e: 'in' },   // the last of the drop is a fall onto the rock
      { t: 1.2, c: { ph: SEAT + 0.08 - 0.03, pitch: 0.5, bend: 0.3, nod: 0.05, shrugL: -0.012 * H, shrugR: -0.012 * H }, e: 'out' },  // compresses on contact
      { t: 1.42, c: { ph: SEAT + 0.08, pitch: 0.3, nod: -0.05, shrugL: 0, shrugR: 0 }, e: 'io' },
      { t: 1.8, c: { pitch: 0.06, bend: 0.2, nod: 0.06, lIK: 1, rIK: 1, lT: (A) => V.madd(V.vlerp(A.skel.legs[0].knee, A.skel.hipL, 0.25), [0, 1, 0], 0.07 * H), rT: (A) => V.madd(V.vlerp(A.skel.legs[1].knee, A.skel.hipR, 0.35), [0, 1, 0], 0.07 * H) }, e: 'io' },
      { t: 2.6, c: { pitch: 0.02, bend: 0.17, nod: -0.05 }, e: 'io' },
    ],
    dur: 1.9,
  };
  const stand = {
    type: 'keys', gap: 0.55,
    steps: [{ foot: 0, t0: 0.12, t1: 0.36, rel: [-0.12, 0.0], lift: 0.03 }],
    keys: [
      { t: 0.3, c: { pitch: 0.4, bend: 0.32, nod: -0.2, lIK: 1, rIK: 1, lT: (A) => V.madd(A.skel.legs[0].knee, [0, 1, 0], 0.05 * H), rT: (A) => V.madd(A.skel.legs[1].knee, [0, 1, 0], 0.05 * H), shrugL: 0.015 * H, shrugR: 0.015 * H } },
      { t: 0.55, c: { pitch: 0.62, bend: 0.4, pf: -0.36, ph: SEAT + 0.085 } , e: 'io' },          // nose over toes
      { t: 0.95, c: { ph: B.stand * 0.82, pf: -0.12, pitch: 0.38, bend: 0.22, nod: -0.05, lIK: 0.4, rIK: 0.4 }, e: 'in' },
      { t: 1.25, c: { ph: B.stand - 0.01, pf: 0, pitch: 0.05, bend: 0.04, nod: 0.05, lIK: 0, rIK: 0, shrugL: 0, shrugR: 0 }, e: 'out' },
    ],
  };
  window.SCENE = FILM.make({
    duration: 8.0,
    set: { name: 'shore-dawn', z0: 15.5, palU: 0.6, tuftZ0: 3, tuftZ1: 12, tuftN: 36, tuftAvoid: (x, z) => Math.abs(z - 9) < 1.2 && x > -6 && x < 3 },
    cast: [{
      name: 'sitter', body: { height: 1.72, bulk: 0.95 }, x: -3.3, z: 9.0, th: 0,
      look: { top: '#3e6a66', legs: '#3a3038', skin: '#835438', hair: '#1c1614', hairStyle: 'long', skirt: 'robe', skirtCol: '#2e4a52', belt: '#c8b89a', sleeves: 'long', wrap: '#c4b494' },
      perf: [
        { type: 'move', t: 0, path: [[0.08, 9.0]], speed: 1.3, v0: 1.2, accel: 2, decel: 1.6 },
        { type: 'turn', gap: -0.05, by: Math.PI, dur: 0.95 },
        sit,
        stand,
        { type: 'move', gap: 0.0, path: [[-1.5, 9.05], [-7, 9.1]], speed: 1.35, v0: 0, accel: 1.8, stop: false },
      ],
    }],
    props: [rock],
    shots: [
      { start: 0.0, end: 4.125, at: 0.5, cam: { x: -1.0, y: 1.6, z: -2.0, yaw: 0.0, F: 960, py: 300 } },
      { start: 4.125, end: 6.375, at: 4.375, cam: (sceneT, W, u) => ({ x: -2.15 + 0.25 * SE.smooth(0, 1, u), y: 1.05, z: 4.75 + 0.35 * SE.smooth(0, 1, u), yaw: 0.52, F: 1300, py: 345 }) },
      { start: 6.375, end: 8.0, at: 6.625, cam: { x: -1.0, y: 1.6, z: -2.0, yaw: 0.0, F: 960, py: 300 } },
    ],
  });
})();
