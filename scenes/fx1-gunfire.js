/* FX staging 1: muzzle flash, tracers, impacts. A rifleman on the left fires three bursts:
   into a steel drum (sparks), into the sand (dust), into a crate (splinters). Then incoming
   tracer fire from across the bay lands in the sand near the second figure. */
(function () {
  'use strict';
  const X0 = -2.7, Z0 = 9.2;
  const butt = [X0 + 0.06, 1.37, Z0 - 0.15];
  const aimC = [2.8, 0.45, 10.0];
  const dv = [aimC[0] - butt[0], aimC[1] - butt[1], aimC[2] - butt[2]], dl = Math.hypot(...dv), dn = dv.map((v) => v / dl);
  const muzzle = [butt[0] + dn[0] * 0.98, butt[1] + dn[1] * 0.98, butt[2] + dn[2] * 0.98];
  const along = (u, dy, dz) => [butt[0] + dn[0] * u, butt[1] + dn[1] * u + dy, butt[2] + dn[2] * u + dz];
  const drum = FXP.drum({ x: 2.4, z: 10.6 });
  const crate = FXP.crate({ x: 3.7, z: 9.3, w: 0.8, d: 0.8, h: 0.72 });
  const aimPose = { ph: 0.89, bend: 0.1, pitch: 0.06, nod: 0.18, turn: -0.1, twist: -0.25, lIK: 1, rIK: 1, lT: along(0.5, -0.05, 0.06), rT: along(0.22, -0.09, 0.02), lElb: 0.9, rElb: 1.4 };
  const fx = [];
  // burst 1: the drum (sparks on metal)
  fx.push(...FX.burst({ gun: muzzle, aim: [2.13, 0.5, 10.45], start: 0.45, dur: 0.6, rate: 10, spread: 0.35, material: 'metal', normal: [-1, 0, -0.25], tracerEvery: 2, seed: 3 }));
  // burst 2: the sand in front of the crate (dust)
  fx.push(...FX.burst({ gun: muzzle, aim: [2.9, 0.0, 9.0], start: 1.55, dur: 0.7, rate: 10, spread: 1.4, material: 'dust', hitY: () => 0, tracerEvery: 2, seed: 4 }));
  // burst 3: the crate (splinters)
  fx.push(...FX.burst({ gun: muzzle, aim: [3.29, 0.42, 9.25], start: 2.75, dur: 0.5, rate: 10, spread: 0.3, material: 'wood', normal: [-1, 0, 0], tracerEvery: 2, seed: 5 }));
  // incoming fire from the far headland, landing near the second figure
  fx.push(...FX.burst({ gun: [34, 3.0, 62], aim: [4.6, 0, 12.6], start: 3.25, dur: 0.9, rate: 8, spread: 2.2, material: 'dust', hitY: () => 0, tracerEvery: 1, speed: 120, len: 6, seed: 9, smoke: false, casings: false, impactI: 1.2 }));
  window.SCENE = FILM.make({
    duration: 4.75,
    set: { z0: 15.5, palU: 0.55, posts: false, tuftZ0: 4, tuftZ1: 13, tuftN: 30, tuftAvoid: (x, z) => (Math.abs(z - Z0) < 1.0 && x < -1) || (x > 1.5 && x < 4.6 && z > 8.6 && z < 11.4) },
    cast: [
      { name: 'rifleman', body: { height: 1.76, bulk: 1.05 }, x: X0, z: Z0, th: 0.06, items: [FXP.rifle(butt, muzzle)],
        look: { top: '#4a5038', legs: '#3a3632', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'short', belt: '#2a2420', sleeves: 'long' },
        perf: [{ type: 'hold', t: 0, dur: 5, sway: 0.15, pose: aimPose }] },
      { name: 'watcher', body: { height: 1.68, bulk: 0.95 }, x: 5.6, z: 13.4, th: Math.PI - 0.3,
        look: { top: '#7a3a30', legs: '#3a3038', skin: '#6a4430', hair: '#141012', hairStyle: 'tail', sleeves: 'short', belt: '#c8b89a' },
        perf: [{ type: 'hold', t: 0, dur: 5, sway: 0.5, pose: { bend: 0.12, nod: 0.1, lElb: 0.5, rElb: 0.5 } }] },
    ],
    props: [drum, crate],
    effects: fx,
    shots: [{ start: 0, end: 4.75, at: 0, cam: { x: 0.8, y: 1.3, z: 2.6, yaw: 0.02, F: 1000, py: 330 } }],
  });
})();
