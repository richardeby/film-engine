/* Proof scene for the v3 library (no story): three astronauts lope across the moon surface;
   the last one trips and goes down on one knee; the one ahead turns back and reaches down a
   hand; they clasp and he is pulled up.
   Uses only library modules: set moon-surface, costume space-suit, props flag, lander-leg
   and sample-case (held). Two shots: a wide that follows the group, then a straight
   continuity cut to a lower medium on the pair (same side of the line, so screen direction
   holds: they travel right, the helper faces back left). */
(function () {
  'use strict';
  const V = FIG.V;
  let WW = null;
  const BC = FIG.body({ height: 1.8, bulk: 1.0 }), BB = FIG.body({ height: 1.82, bulk: 1.05 });
  const HC = BC.H, HB = BB.H;
  const sk = (n) => WW && WW.get(n) && WW.get(n).skel;
  const front = (A, f, u, s) => { const fr = V.headingFrame(A.root.th); return [A.root.x + fr.F[0] * f + fr.R[0] * s, u, A.root.z + fr.F[2] * f + fr.R[2] * s]; };
  // where the two hands meet: in front of and above the kneeling man's left shoulder
  const meet = () => { const S = sk('rear'); if (!S) return [0, 1, 9]; return V.madd(V.madd(V.madd(S.shR, S.fc.F, 0.42 * HC), S.fc.R, 0.03 * HC), [0, 1, 0], 0.06 * HC); };
  const handOf = (n, i) => () => { const S = sk(n); return S ? S.arms[i].wr : [0, 1, 9]; };

  /* ---- the rear man: trips, stumbles, goes down on his right knee, braces, then takes the hand and rises ---- */
  const T_TRIP = 2.5;
  const stumble = {
    type: 'keys', gap: 0, breathe: 1, breatheFrom: 1.7, breathT: 1.4,
    root: [{ t: 0.45, f: 0.55, s: 0.0, e: 'out' }, { t: 1.0, f: 0.78, s: 0.02, e: 'out' }],
    steps: [
      { foot: 0, t0: 0.08, t1: 0.52, rel: [0.82, 0.05], lift: 0.05, pStrike: -0.25 },              // the catching step, long and floaty
      { foot: 1, t0: 0.55, t1: 0.86, rel: [-0.05, -0.02], lift: 0.02, pOff: 0.25, pStrike: 0.5, hold: 1.2 },   // the back foot tucks: toes down
    ],
    keys: [
      { t: 0.12, c: { pitch: 0.55, bend: 0.38, nod: -0.05, lFlex: 1.25, lElb: 0.5, rFlex: 0.95, rElb: 0.6, lAbd: 0.35, rAbd: 0.3, ph: BC.stand - 0.05 }, e: 'out' },   // the trip: pitched forward, arms thrown out
      { t: 0.5, c: { pitch: 0.42, bend: 0.32, nod: 0.05, ph: BC.stand * 0.86, pf: 0.1, lFlex: 0.9, rFlex: 1.1, rElb: 0.4 }, e: 'io' },
      { t: 0.92, c: { ph: 0.36 * HC, pf: 0.22, pitch: 0.3, bend: 0.36, nod: 0.25, rIK: 0.0, lFlex: 0.7, lElb: 0.9 }, e: 'in' },
      { t: 1.12, c: { ph: 0.262 * HC, pitch: 0.26, bend: 0.4, nod: 0.34, rIK: 1, rT: (A) => { const p = front(A, 0.6, 0, 0.12); p[1] = WW.ground(p[0], p[2]) + 0.06; return p; }, rHint: [0, 0.4, 0] }, e: 'out' },   // knee and hand hit the ground
      { t: 1.32, c: { ph: 0.272 * HC, pitch: 0.2, bend: 0.36, nod: 0.38, lIK: 1, lT: (A) => V.madd(A.skel.legs[0].knee, [0, 1, 0], 0.06 * HC) }, e: 'io' },
      { t: 2.0, c: { ph: 0.27 * HC, pitch: 0.16, bend: 0.32, nod: 0.3 }, e: 'io' },
      // looks up at the helper, the braced hand comes off the ground
      { t: 2.55, c: { nod: -0.1, turn: -0.15, pitch: 0.08, bend: 0.22, rIK: 0, rFlex: 0.5, rElb: 0.7, lookW: 1, lookAt: () => { const S = sk('mid'); return S ? S.head : [0, 1.6, 9]; } }, e: 'io' },
      { t: 3.05, c: { rIK: 1, rT: meet, rHint: [0, -0.3, -1] }, e: 'io' },         // reaches up
      { t: 3.4, c: { rIK: 1, rT: () => V.vlerp(meet(), handOf('mid', 0)(), 0.5) }, e: 'io' },   // the hands close
    ],
    dur: 3.55,
  };
  const rise = {
    type: 'keys', gap: 0,
    steps: [{ foot: 1, t0: 0.22, t1: 0.62, rel: [0.42, 0.04], lift: 0.06, pOff: 0.5, pStrike: -0.1 }],
    keys: [
      { t: 0.3, c: { ph: 0.3 * HC, pitch: 0.42, bend: 0.36, nod: -0.05, rIK: 1, rT: () => handOf('mid', 0)(), lIK: 0, lFlex: 0.4, lElb: 0.6 }, e: 'io' },   // weight forward, pulling
      { t: 0.95, c: { ph: BC.stand * 0.8, pitch: 0.32, bend: 0.24, pf: 0.12 }, e: 'io' },
      { t: 1.45, c: { ph: BC.stand - 0.03, pitch: 0.08, bend: 0.06, pf: 0.15, nod: 0.05, rIK: 0.6 }, e: 'out' },
      { t: 1.9, c: { rIK: 0, rFlex: 0.2, rElb: 0.4, lookW: 0.5 }, e: 'io' },
    ],
  };
  /* ---- the helper: lopes on with the case, stops, turns back, steps in and reaches down ---- */
  const reach = {
    type: 'keys', gap: 0.05,
    steps: [{ foot: 0, t0: 0.1, t1: 0.42, rel: [0.22, 0.03], lift: 0.04 }],
    keys: [
      { t: 0.45, c: { pitch: 0.5, bend: 0.42, nod: 0.3, ph: BB.stand - 0.2, pf: -0.05, lIK: 1, lT: meet, lHint: [0, -0.3, 1], lookW: 1, lookAt: () => { const S = sk('rear'); return S ? S.head : [0, 1, 9]; } }, e: 'io' },
      { t: 0.95, c: { lT: () => V.vlerp(meet(), handOf('rear', 1)(), 0.5) }, e: 'io' },
      { t: 1.3, c: { pitch: 0.2, bend: 0.14, ph: BB.stand - 0.15, pf: -0.22, lT: () => handOf('rear', 1)() }, e: 'io' },   // the pull: leans back, knees bent
      { t: 2.2, c: { pitch: 0.04, bend: 0.05, ph: BB.stand - 0.06, pf: -0.32 }, e: 'io' },
      { t: 2.7, c: { lIK: 0.5, lookW: 0.6 }, e: 'io' },
    ],
  };
  window.SCENE = FILM.make({
    duration: 7.5,
    set: { name: 'moon-surface', planetAz: 0.36, planetEl: 0.21 },
    preStep: (t, W) => { WW = W; },
    cast: [
      {
        name: 'rear', costume: 'space-suit', body: { height: 1.8 }, x: -8.6, z: 9.1, th: 0.02, look: { stripe: null },
        perf: [
          { type: 'move', t: 0, path: [[-8.6 + 1.6 * T_TRIP, 9.15]], speed: 1.6, v0: 1.6, stop: false },
          stumble,
          rise,
          { type: 'hold', gap: 0, dur: 2, keep: true, sway: 0.3 },
        ],
      },
      {
        name: 'mid', costume: 'space-suit', body: { height: 1.82, bulk: 1.05 }, x: -6.4, z: 8.6, th: 0.0, look: { stripe: '#3a6ab0' },
        items: [FILM.hold('sample-case', { hand: 1 })],
        perf: [
          { type: 'move', t: 0, path: [[-2.0, 8.65]], speed: 1.55, v0: 1.55, decel: 1.3 },
          { type: 'turn', gap: 0.1, by: Math.PI * 0.92, dur: 1.15 },
          { type: 'move', gap: 0.0, get path() { const S = sk('rear'); return [[S ? S.root.x + 1.75 : -3.0, 8.85]]; }, speed: 0.6, v0: 0, accel: 1.2, decel: 1.4, lope: 0 },
          reach,
          { type: 'hold', gap: 0, dur: 2, keep: true, sway: 0.2 },
        ],
      },
      {
        name: 'lead', costume: 'space-suit', body: { height: 1.78 }, x: -3.6, z: 9.6, th: 0.0, look: { stripe: '#b8402e' },
        perf: [
          { type: 'move', t: 0, path: [[3.2, 9.65]], speed: 1.6, v0: 1.6, decel: 1.2 },
          { type: 'turn', gap: 0.35, by: Math.PI * 0.62, dur: 1.4 },
          { type: 'hold', gap: 0, dur: 5, sway: 0.3, pose: { lookW: 1, lookAt: [-3, 1.0, 9.0] } },
        ],
      },
    ],
    props: [
      { prop: 'flag', x: 1.6, z: 15.5, yaw: -0.25 },
      { prop: 'lander-leg', x: 17.5, z: 21.0, yaw: 0.35 },
    ],
    shots: [
      // the wide: follows the group with operator lag
      { start: 0, end: 4.0, at: 0.35, cam: (sceneT, W) => ({ x: W.camX(sceneT), y: 1.55, z: 0.6, yaw: 0.0, F: 900, py: 340 }) },
      // straight continuity cut to a lower medium on the pair
      { start: 4.0, end: 7.5, at: 4.35, cam: (sceneT, W, u) => { const c = W.pairX; return { x: c + 0.3 + 0.15 * u, y: 1.05, z: 3.9 + 0.25 * SE.smooth(0, 1, u), yaw: 0.08, F: 1060, py: 375 }; } },
    ],
    init(W) {
      W.camX = FILM.smoothTrack(W, (fi) => { let sx = 0; for (const n of ['rear', 'mid', 'lead']) sx += W.get(n).frames[fi].root.x; return sx / 3 + 0.4; }, 0.45, 0.9);
      const fi = Math.round(5.0 * 24);
      W.pairX = (W.get('rear').frames[fi].root.x + W.get('mid').frames[fi].root.x) / 2;
    },
  });
})();
