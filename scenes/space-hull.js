/* Staging shot (space-lab): a spacewalk on the hull. Two suited crew at the handrail on the hull's
   crest, the planet's curve below them and the sun just above its limb. A pushes off the rail and
   drifts along it with no gravity, arms out for the next hold, tether paying out behind; he catches
   the rail and settles. B, clipped in, holds the rail and turns to watch him come. A wide from behind
   the crest, then a cut to a lower angle on the catch. */
(function () {
  'use strict';
  const V = FIG.V, PI = Math.PI;
  let WW = null;
  const ZC = 9, RZ = ZC - 0.85, RH = 0.26, R = 10;
  const gr = (x, z) => { const dz = z - ZC; return Math.sqrt(R * R - dz * dz) - R; };
  const rail = (x) => [x, gr(x, RZ) + RH, RZ];
  const BA = FIG.body({ height: 1.8 }), BB = FIG.body({ height: 1.76 });
  const sk = (n) => WW && WW.get(n) && WW.get(n).skel;
  const X0 = -2.7, DIST = 2.3, T0 = 0.6, T1 = 3.1;

  /* A: crouched at the rail, the push-off, a long drift with the arms out, the catch, the settle */
  const drift = {
    type: 'keys', gap: 0,
    root: [{ t: T0 + 0.05, f: 0.04, s: 0, e: 'in' }, { t: T0 + 0.45, f: 0.32, s: 0, e: 'in' }, { t: T1 - 0.1, f: DIST - 0.12, s: 0, e: 'lin' }, { t: T1 + 0.45, f: DIST, s: 0, e: 'out' }],
    steps: [
      { foot: 0, t0: T0 + 0.12, t1: T1 + 0.35, rel: [DIST, 0.02], lift: 0.24, pOff: 0.9, pStrike: 0.15 },
      { foot: 1, t0: T0 + 0.2, t1: T1 + 0.5, rel: [DIST, -0.02], lift: 0.2, pOff: 1.0, pStrike: 0.15 },
    ],
    keys: [
      { t: 0.0, c: { ph: BA.stand * 0.74, pf: -0.04, pitch: 0.5, bend: 0.32, nod: -0.2, rIK: 1, rT: rail(X0 + 0.3), rHint: [0, -0.3, -1], lFlex: 0.5, lElb: 0.9, lookW: 0.6, lookAt: [X0 + 4, 0.6, ZC] }, e: 'io' },
      { t: T0, c: { ph: BA.stand * 0.68, pitch: 0.58, bend: 0.36, nod: -0.25 }, e: 'io' },                       // the load before the push
      { t: T0 + 0.35, c: { ph: BA.stand + 0.04, pf: 0.06, pitch: 0.78, bend: 0.18, nod: -0.4, rIK: 0, rFlex: 1.3, rElb: 0.35, lFlex: 1.45, lElb: 0.3, lAbd: 0.25, rAbd: 0.2 }, e: 'out' },   // the push: hands off, arms out ahead
      { t: T0 + 1.3, c: { ph: BA.stand + 0.2, pitch: 1.08, bend: 0.08, nod: -0.62, lFlex: 1.7, rFlex: 1.55, lAbd: 0.35, rAbd: 0.3, lElb: 0.15, rElb: 0.2 }, e: 'io' },   // drifting: slow, stretched out
      { t: T1 - 0.45, c: { ph: BA.stand + 0.16, pitch: 0.98, nod: -0.55, rFlex: 1.3, rElb: 0.35 }, e: 'io' },
      { t: T1 - 0.05, c: { rIK: 1, rT: rail(X0 + DIST + 0.42), ph: BA.stand * 0.9, pitch: 0.62, bend: 0.26 }, e: 'io' },  // the hand finds the rail
      { t: T1 + 0.35, c: { ph: BA.stand * 0.74, pitch: 0.55, bend: 0.34, nod: -0.2, lFlex: 0.7, lElb: 0.8, lAbd: 0.2 }, e: 'out' },     // the body swings in and is caught
      { t: T1 + 1.0, c: { ph: BA.stand * 0.8, pitch: 0.4, bend: 0.28, nod: -0.1, lookW: 1, lookAt: () => { const S = sk('B'); return S ? S.head : [2, 1.6, ZC]; } }, e: 'io' },
    ],
    dur: T1 + 1.6,
  };
  /* B: clipped in at the rail, the left hand on it, turns to watch A come and reaches out */
  const watch = {
    type: 'keys', gap: 0,
    keys: [
      { t: 0.0, c: { ph: BB.stand * 0.93, pitch: 0.2, bend: 0.12, lIK: 1, lT: rail(1.35), lHint: [0, -0.3, -1], rFlex: 0.2, rElb: 0.5, lookW: 0.5, lookAt: [4, 1, 14] }, e: 'io' },
      { t: 1.0, c: { turn: -0.2, lookW: 1, lookAt: () => { const S = sk('A'); return S ? S.head : [0, 1.5, ZC]; } }, e: 'io' },
      { t: 2.7, c: { pitch: 0.32, bend: 0.2, rIK: 1, rT: () => { const S = sk('A'); return S ? V.vlerp(S.arms[0].wr, [1.4, 1.2, ZC - 0.2], 0.55) : [0.6, 1.2, ZC]; }, rHint: [0, -0.4, -1] }, e: 'io' },
      { t: 4.4, c: { pitch: 0.26, rIK: 0.6 }, e: 'io' },
    ],
    dur: 5.2,
  };

  /* the tether: from A's belt to the anchor ring, a slack line that pays out (no gravity: it floats in lazy curves) */
  const ANCHOR = [-3.2, 8.4];
  const tether = {
    x: ANCHOR[0], z: ANCHOR[1], layer: 'near', cullR: 8,
    depth(cam, fi) { const S = WW && WW.get('A').frames[fi]; return S ? cam.toCam(S.pel[0], 0, S.pel[2])[2] + 0.25 : 9; },
    draw(ctx, cam, st, mirror, fi, W) {
      const A = W.get('A'), S = A.frames[fi]; if (!S) return;
      const t = fi / 24;
      const a = [ANCHOR[0], gr(ANCHOR[0], ANCHOR[1]) + 0.08, ANCHOR[1]];
      const b = V.madd(V.madd(S.pel, S.fp.F, -0.12), [0, 1, 0], 0.02);
      const L = Math.hypot(b[0] - a[0], b[2] - a[2]);
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        const sag = Math.sin(PI * u) * (0.35 + 0.12 * Math.sin(t * 0.9 + u * 3)) * Math.max(0.2, 3.2 - L) * 0.35;   // slack bows up and sideways
        const p = V.vlerp(a, b, u);
        pts.push(cam.pk(p[0] + 0.05 * Math.sin(u * 9 + t * 1.3), p[1] + sag * 0.6 + 0.12 * Math.sin(u * PI), p[2] - sag * 0.8));
      }
      const k = pts[12][3];
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = css(st.shade('#d8c8a0', 0.9)); ctx.lineWidth = Math.max(1, 0.018 * k);
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      ctx.strokeStyle = css(st.pal.rim, 0.8 * st.rimA); ctx.lineWidth = Math.max(0.6, 0.007 * k);
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0] + 0.6, p[1] - 0.8) : ctx.moveTo(p[0] + 0.6, p[1] - 0.8))); ctx.stroke();
    },
  };
  const css = SE.css;

  window.SCENE = FILM.make({
    duration: 5.2,
    set: { name: 'hull-orbit', planetDown: 1.25, anchor: ANCHOR },
    preStep: (t, W) => { WW = W; },
    cast: [
      { name: 'A', costume: 'space-suit', body: { height: 1.8 }, x: X0, z: ZC - 0.3, th: 0, look: { stripe: '#b8402e' }, perf: [drift, { type: 'hold', gap: 0, dur: 2, keep: true, sway: 0.15 }] },
      { name: 'B', costume: 'space-suit', body: { height: 1.76 }, x: 1.5, z: ZC - 0.25, th: PI, look: { stripe: '#3a6ab0' }, perf: [watch, { type: 'hold', gap: 0, dur: 2, keep: true, sway: 0.15 }] },
    ],
    props: [tether],
    shots: [
      // the wide from behind the crest: the hull, the planet's limb, the sun over it
      { start: 0, end: 3.0, at: 0, cam: { from: { x: -1.2, y: 1.25, z: 2.2, yaw: 0.04, F: 860, py: 318 }, to: { x: -0.4, y: 1.2, z: 2.6, yaw: 0.06, F: 880, py: 318 }, ease: 'io' } },
      // lower and to the side, on the catch: the sun in the frame's upper right
      { start: 3.0, end: 5.2, at: 3.0, cam: { from: { x: 1.9, y: 0.8, z: 5.1, yaw: -0.42, F: 980, py: 330 }, to: { x: 1.75, y: 0.8, z: 5.35, yaw: -0.4, F: 1000, py: 330 }, ease: 'io' } },
    ],
  });
})();
