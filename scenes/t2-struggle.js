/* Staging test 2: two people struggle; one falls and gets up.
   A (left, facing right) and B (right, facing left) grapple, push and pull; B breaks free with a
   shove; A throws a punch, B blocks it; A shoves B, who stumbles back, falls onto his seat and
   back, then sits up, rolls onto a knee and stands. Hands are IK-locked to the other body.
   Shots: a wide-medium side view (the camera drifts with the struggle and takes a small shake
   on the impacts), then an over-the-shoulder from behind A for the punch and the shove, then
   back to the side view for the fall and the get-up. */
(function () {
  'use strict';
  const V = FIG.V;
  let WW = null;
  const BA = FIG.body({ height: 1.78, bulk: 1.12 }), BB = FIG.body({ height: 1.74, bulk: 1.0 });
  const sk = (n) => WW && WW.get(n) && WW.get(n).skel;
  const at = (n, f) => (A) => { const S = sk(n); return S ? f(S) : A.skel.arms[0].wr; };
  const up = (p, k) => [p[0], p[1] + k, p[2]];
  const guard = (B, k) => ({ ph: B.stand - 0.07 * (k || 1), pitch: 0.12, bend: 0.12, nod: 0.12, lFlex: 0.95, lAbd: 0.25, lElb: 2.05, rFlex: 0.75, rAbd: 0.22, rElb: 2.15, lIK: 0, rIK: 0 });
  const g = (B, extra) => Object.assign(guard(B), extra || {});
  const HA = BA.H, HB = BB.H;
  /* ---------------- A ---------------- */
  const perfA = {
    type: 'keys', t: 0, breathe: 1, breatheFrom: 5.8, breathT: 1.6,
    steps: [
      { foot: 0, t0: 0.32, t1: 0.56, rel: [0.3, 0.02], lift: 0.04 },
      { foot: 1, t0: 0.9, t1: 1.12, rel: [0.22, 0.0], lift: 0.03 },
      { foot: 1, t0: 1.66, t1: 1.88, rel: [-0.3, 0.02], lift: 0.04 },
      { foot: 0, t0: 1.82, t1: 2.02, rel: [-0.16, 0.0], lift: 0.03 },
      { foot: 0, t0: 2.14, t1: 2.36, rel: [0.32, 0.0], lift: 0.04 },
      { foot: 1, t0: 2.86, t1: 3.08, rel: [0.34, 0.03], lift: 0.04 },
      { foot: 0, t0: 3.22, t1: 3.46, rel: [0.3, -0.02], lift: 0.05 },
      { foot: 1, t0: 4.55, t1: 4.85, rel: [-0.32, 0.05], lift: 0.04 },
      { foot: 0, t0: 4.75, t1: 5.05, rel: [-0.3, -0.03], lift: 0.04 },
    ],
    keys: [
      { t: 0.3, c: g(BA) },
      { t: 0.55, c: g(BA, { pf: 0.16, pitch: 0.3, bend: 0.2, lFlex: 1.2, lElb: 0.9, rFlex: 1.2, rElb: 0.9 }) },
      // grab B by the shoulders
      { t: 0.72, c: { pf: 0.2, pitch: 0.34, bend: 0.22, ph: BA.stand - 0.09, lIK: 1, rIK: 1, lT: at('B', (S) => up(S.shR, -0.02)), rT: at('B', (S) => up(S.shL, -0.02)) } },
      { t: 0.98, c: { pf: 0.46, pitch: 0.5, bend: 0.32, twist: -0.12, nod: 0.3, ph: BA.stand - 0.12 }, e: 'io' },     // drive in, head down
      { t: 1.26, c: { pf: 0.08, pitch: 0.2, bend: 0.12, twist: 0.38, nod: 0.12, ph: BA.stand - 0.07 }, e: 'io' },     // yanked round
      { t: 1.5, c: { pf: 0.3, pitch: 0.44, bend: 0.28, twist: -0.18, nod: 0.25 }, e: 'io' },
      // B's shove: hands torn off, chest knocked back, arms fly
      { t: 1.6, c: { lIK: 0.0, rIK: 0.0, lFlex: 0.9, lElb: 0.5, rFlex: 0.8, rElb: 0.6 }, e: 'out' },
      { t: 1.74, c: { pf: -0.12, pitch: -0.18, bend: -0.2, nod: 0.25, lFlex: 0.7, rFlex: 0.9, lAbd: 0.5, rAbd: 0.45 }, e: 'out3' },
      { t: 2.0, c: g(BA, { pf: -0.06 }) },
      // the punch: wind up (anticipation), whip through, impact on B's block, recover
      { t: 2.2, c: { pf: 0.02, pitch: 0.1, twist: 0.5, rFlex: 0.35, rElb: 2.3, rAbd: 0.3, lFlex: 1.0, nod: 0.1 }, e: 'io' },
      { t: 2.44, c: { pf: 0.32, pitch: 0.3, bend: 0.2, twist: -0.6, rIK: 1, rT: at('B', (S) => V.madd(S.head, S.fh.F, 0.26)), lFlex: 0.7, lElb: 1.9, nod: 0.18 }, e: 'in3' },
      { t: 2.56, c: { pf: 0.27, twist: -0.48 }, e: 'out' },
      { t: 2.8, c: g(BA, { pf: 0.12, twist: 0.0, rIK: 0 }) },
      // the shove: cock both arms, drive both hands into B's chest, follow through
      { t: 2.98, c: { pf: 0.05, pitch: 0.18, bend: 0.14, lFlex: 0.55, lElb: 1.9, rFlex: 0.55, rElb: 1.9, lAbd: 0.2, rAbd: 0.2 }, e: 'io' },
      { t: 3.14, c: { pf: 0.38, pitch: 0.48, bend: 0.3, lIK: 1, rIK: 1, lT: at('B', (S) => V.madd(S.chest, S.fc.R, 0.12 * HB)), rT: at('B', (S) => V.madd(S.chest, S.fc.R, -0.12 * HB)) }, e: 'in' },
      { t: 3.3, c: { pf: 0.6, pitch: 0.5, bend: 0.32 }, e: 'lin' },
      { t: 3.42, c: { lIK: 0, rIK: 0, lFlex: 1.3, lElb: 0.2, rFlex: 1.25, rElb: 0.25, pf: 0.66, pitch: 0.4 }, e: 'out' },
      { t: 3.9, c: g(BA, { pf: 0.6, lookW: 1, lookAt: at('B', (S) => S.head) }) },
      { t: 4.5, c: g(BA, { pf: 0.6, ph: BA.stand - 0.04, lFlex: 0.6, rFlex: 0.5, lElb: 1.5, rElb: 1.6, lookW: 1 }) },
      { t: 5.0, c: g(BA, { pf: 0.3, ph: BA.stand - 0.06, lookW: 1 }) },
      { t: 7.6, c: g(BA, { pf: 0.3, lookW: 1 }) },
    ],
  };
  /* ---------------- B ---------------- */
  const perfB = {
    type: 'keys', t: 0, breathe: 1, breatheFrom: 4.2, breathT: 1.4,
    // feet in B's own frame [forward, side]; forward is toward A (-x), side + is away from camera
    steps: [
      { foot: 1, t0: 0.36, t1: 0.6, to: [0.2, 0.1], lift: 0.04 },
      { foot: 0, t0: 0.92, t1: 1.12, to: [-0.3, -0.1], lift: 0.03 },
      { foot: 1, t0: 1.06, t1: 1.24, to: [0.02, 0.12], lift: 0.03 },
      { foot: 0, t0: 1.3, t1: 1.5, to: [-0.08, -0.1], lift: 0.03 },
      { foot: 1, t0: 1.52, t1: 1.72, to: [0.35, 0.1], lift: 0.03 },
      { foot: 0, t0: 2.5, t1: 2.72, to: [-0.32, -0.07], lift: 0.04 },
      // the shove lands: two stumbling steps back, then the feet go out from under him
      { foot: 1, t0: 3.2, t1: 3.42, to: [-0.15, 0.07], lift: 0.05 },
      { foot: 0, t0: 3.42, t1: 3.64, to: [-0.74, -0.02], lift: 0.05, pStrike: -0.3 },
      { foot: 1, t0: 3.66, t1: 4.12, to: [-0.42, 0.09], lift: 0.26, pStrike: -0.5, hold: -0.35 },
      { foot: 0, t0: 3.8, t1: 4.24, to: [-0.5, -0.09], lift: 0.3, pStrike: -0.5, hold: -0.3 },
      // sitting up: knees drawn in
      { foot: 1, t0: 5.0, t1: 5.3, to: [-0.68, 0.1], lift: 0.05, pStrike: -0.1 },
      { foot: 0, t0: 5.1, t1: 5.4, to: [-0.72, -0.1], lift: 0.05, pStrike: -0.1 },
      // onto the right knee: left foot plants forward, right foot tucks under on its toes
      { foot: 0, t0: 5.62, t1: 5.9, to: [-0.36, -0.1], lift: 0.06 },
      { foot: 1, t0: 5.74, t1: 6.04, to: [-1.0, 0.08], lift: 0.05, pOff: 0.3, pStrike: 0.9, hold: 1.2 },
      // stand: the back foot comes up beside the front one
      { foot: 1, t0: 6.64, t1: 6.96, to: [-0.36, 0.1], lift: 0.07, pOff: 1.0, pStrike: -0.1 },
    ],
    keys: [
      { t: 0.3, c: g(BB) },
      { t: 0.62, c: { pf: 0.12, pitch: 0.3, bend: 0.2, ph: BB.stand - 0.09, lIK: 1, rIK: 1, lT: at('A', (S) => S.arms[1].el), rT: at('A', (S) => S.arms[0].el), lFlex: 0.9, rFlex: 0.9 } },
      { t: 0.98, c: { pf: -0.3, pitch: 0.08, bend: 0.02, twist: 0.14, nod: 0.25, ph: BB.stand - 0.1 }, e: 'io' },      // driven back
      { t: 1.26, c: { pf: 0.1, pitch: 0.4, bend: 0.28, twist: -0.32, nod: 0.3 }, e: 'io' },        // yanks A round
      { t: 1.46, c: { pf: 0.02, pitch: 0.22 }, e: 'io' },
      // the shove that breaks the grip
      { t: 1.6, c: { pf: 0.3, pitch: 0.45, bend: 0.28, lT: at('A', (S) => V.madd(S.chest, S.fc.R, 0.12 * HA)), rT: at('A', (S) => V.madd(S.chest, S.fc.R, -0.12 * HA)) }, e: 'in' },
      { t: 1.78, c: { lIK: 0, rIK: 0, pf: 0.2, pitch: 0.3, lFlex: 1.2, lElb: 0.3, rFlex: 1.1, rElb: 0.35 }, e: 'out' },
      { t: 2.06, c: g(BB, { pf: 0.12 }) },
      // sees the punch: forearm up across the face, chin down
      { t: 2.32, c: g(BB, { pf: 0.06, pitch: 0.06, lFlex: 1.5, lAbd: 0.4, lElb: 1.85, lTw: 0.2, nod: 0.25, rFlex: 0.9, rElb: 2.0 }), e: 'io' },
      // the blow lands on the block: everything snaps back
      { t: 2.48, c: { pf: -0.08, pitch: -0.12, bend: -0.1, twist: 0.35, turn: 0.35, nod: 0.05, lFlex: 1.3, lElb: 2.2 }, e: 'out3' },
      { t: 2.85, c: g(BB, { pf: -0.1, twist: 0.08, turn: 0.1 }) },
      // the shove: chest knocked back, head and arms whip forward, stumbling, falling
      { t: 3.16, c: { pf: -0.18, pitch: -0.42, bend: -0.32, nod: 0.45, lFlex: 1.0, lElb: 0.5, lAbd: 0.4, rFlex: 0.95, rElb: 0.45, rAbd: 0.45, lTw: 0, twist: 0, turn: 0 }, e: 'out3' },
      { t: 3.42, c: { pf: -0.55, ph: BB.stand - 0.06, pitch: -0.5, bend: -0.3, nod: 0.3, lFlex: 1.4, rFlex: 0.6, lAbd: 0.9, rAbd: 0.8 }, e: 'io' },
      { t: 3.66, c: { pf: -0.86, ph: BB.stand * 0.72, pitch: -0.45, bend: -0.1, nod: 0.5, lFlex: 1.0, rFlex: 1.1, lAbd: 0.6, rAbd: 0.6, lElb: 0.4, rElb: 0.4 }, e: 'in' },
      { t: 3.9, c: { pf: -1.12, ph: 0.085 * HB, pitch: -0.35, bend: 0.25, nod: 0.65, lFlex: 0.5, rFlex: 0.4 }, e: 'in' },          // lands on his seat
      { t: 4.02, c: { ph: 0.09 * HB, pitch: -0.7, bend: 0.0, nod: 0.5, lAbd: 0.9, rAbd: 0.9, lFlex: 0.2, rFlex: 0.1 }, e: 'out' },
      { t: 4.3, c: { pf: -1.18, ph: 0.068 * HB, pitch: -1.38, bend: -0.05, nod: 0.35, lAbd: 1.25, rAbd: 1.2, lFlex: 0.1, rFlex: -0.1, lElb: 0.5, rElb: 0.4 }, e: 'out' },   // on his back
      { t: 4.45, c: { nod: 0.25 }, e: 'io' },
      { t: 4.85, c: { nod: 0.5, turn: -0.4, lookW: 0 }, e: 'io' },                                // looks at A
      // sit up, hands push on the sand behind
      { t: 5.3, c: { pf: -1.1, ph: 0.085 * HB, pitch: -0.3, bend: 0.25, nod: 0.25, turn: -0.2, lAbd: 0.35, rAbd: 0.35, lFlex: -0.5, rFlex: -0.55, lElb: 0.2, rElb: 0.2 }, e: 'io' },
      // lean forward over the feet, a hand to the ground
      { t: 5.72, c: { pf: -0.86, ph: 0.2 * HB, pitch: 0.55, bend: 0.4, nod: -0.1, turn: 0, lIK: 1, lT: (A) => { const S = A.skel; const fr = V.headingFrame(A.root.th); return [S.pel[0] + fr.F[0] * 0.25 + fr.R[0] * -0.32, 0.05, S.pel[2] + fr.F[2] * 0.25 + fr.R[2] * -0.32]; }, rFlex: 0.5, rElb: 0.6, lHint: [0, 1, 0] }, e: 'io' },
      // up onto the right knee
      { t: 6.1, c: { pf: -0.62, ph: 0.29 * HB, pitch: 0.28, bend: 0.3, nod: 0.05, lIK: 0, lFlex: 0.6, lElb: 1.0, rFlex: 0.7, rElb: 1.2 }, e: 'io' },
      { t: 6.3, c: { ph: 0.28 * HB, pitch: 0.2 }, e: 'io' },
      // push off the front knee and stand
      { t: 6.55, c: { pf: -0.52, pitch: 0.45, bend: 0.35, lIK: 1, lT: (A) => V.madd(A.skel.legs[0].knee, [0, 1, 0], 0.05 * HB) }, e: 'io' },
      { t: 6.95, c: { pf: -0.4, ph: BB.stand - 0.06, pitch: 0.1, bend: 0.1, lIK: 0, lFlex: 0.4, lElb: 0.8 }, e: 'out' },
      { t: 7.35, c: g(BB, { pf: -0.38, nod: 0.0 }) },
      { t: 7.9, c: g(BB, { pf: -0.36 }) },
    ],
  };
  window.SCENE = FILM.make({
    duration: 7.5,
    set: { name: 'shore-dawn', z0: 15.5, palU: 0.6, tuftZ0: 3, tuftZ1: 6.6, tuftN: 26, posts: false },
    preStep: (t, W) => { WW = W; },
    cast: [
      { name: 'A', body: { height: 1.78, bulk: 1.12 }, x: -0.62, z: 8.6, th: 0, perf: [perfA], springHz: 3.6,
        look: { top: '#5a3a3a', legs: '#2e2a30', skin: '#6a4430', hair: '#141012', hairStyle: 'short', belt: '#8a6a4a', sleeves: 'none', skirt: 'tunic', skirtCol: '#4a3030' } },
      { name: 'B', body: { height: 1.74, bulk: 1.0 }, x: 0.62, z: 8.6, th: Math.PI, perf: [perfB], springHz: 3.4,
        look: { top: '#3a4672', legs: '#3a3038', skin: '#835438', hair: '#1c1614', hairStyle: 'tail', belt: '#c4b494', sleeves: 'short' } },
    ],
    shots: [
      { start: 0, end: 2.125, at: 0.25, cam: (sceneT, W) => FILM.sideCam(W, sceneT) },
      { start: 2.125, end: 3.375, at: 2.375, cam: (sceneT, W) => {
        const S = W.get('A').frames[Math.round(sceneT * 24)];
        // over A's right shoulder, looking at B; locked off, a touch of shake on the impacts
        return { x: -1.55, y: 1.7, z: 7.72, yaw: 1.1, F: 1080, py: 250, shake: 1.5 * Math.exp(-Math.pow((sceneT - 2.5) / 0.08, 2)) + 2.0 * Math.exp(-Math.pow((sceneT - 3.18) / 0.1, 2)) };
      } },
      { start: 3.375, end: 7.5, at: 3.625, cam: (sceneT, W) => FILM.sideCam(W, sceneT) },
    ],
    init(W) {
      W.mid = FILM.smoothTrack(W, (fi) => { const a = W.get('A').frames[fi], b = W.get('B').frames[fi]; return (a.pel[0] + b.pel[0]) / 2; }, 0.35, 1.0);
      FILM.sideCam = (W2, sceneT) => ({ x: W2.mid(sceneT) - 0.2, y: 1.45, z: 3.0, yaw: -0.02, F: 1080, py: 330,
        shake: 1.2 * Math.exp(-Math.pow((sceneT - 3.9) / 0.09, 2)) });
    },
  });
})();
