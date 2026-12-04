/* scenes/amygdala-alarm.js: THE ALARM IN THE HALLWAY.
   The breakdown's hallway, seen from the side as a cut-away corridor at
   night, so the walker's see-through head shows the brain in profile (the amygdala sits deep and low, just behind the
   temporal pole; the thalamus in the middle; the front of the brain to the right, the way the walker faces).

   v 'threat' (155.89-166.31; lines 53-55):
     53 "Deep in your brain, almond-sized. The amygdala."     the walker walks down the hall (a stride per bar, a footfall
        on every other beat); the view pushes into the glass head on "Deep"; the almond lights on "almond-sized" and
        flares on "amygdala"
     54 "It spots the threat before you even know it's there." a shadow rises out of a doorway ahead on "spots"; on
        "threat" the walker freezes mid-step (one foot in the air), the smoke alarm overhead fires its red cone and the
        amygdala burns red; the slow signal is still crawling round the cortex and only reaches it on "there"
     55 "Fast road. No permission."                          inside the head: the short red road (eye -> thalamus ->
        amygdala, LeDoux's low road) races; the long road round the cortex meets a closed gate at the front of the brain
   v 'name' (173.26-183.67; lines 58-62), closer, the light coming from the right:
     58 "So name it. Say what you feel, out loud."            sound rings leave the front of the head on each word; the
        front of the brain lights blue and sends a calming signal down to the amygdala
     59 "Name it, and the alarm turns down."                  over about two bars the red cools to calm blue: the alarm's
        cone fades, the amygdala cools, the shadow shrinks back to what it was (a coat on a hook)
     60 "Name it to tame it."  61 "Breathe."                  a long exhale: shoulders drop, a blue breath drifts out
     62 "Then run it back."                                   the walker steps forward again into the beat switch
   Near-black with one red pulse per heard beat (b.hit, the heartbeat). No words are drawn here: the lyrics are the
   skeleton's (right side). Every frame is a pure function of b.t.

   This file also holds the drawing helpers it shares with brakes-cortex, seahorse-writer, sleep-replay and
   cab-streets (AP.pkgD): the side-view brain, the jointed walker, the seahorse (hippocampus), a flat-roof skyline.
   Those files read AP.pkgD at draw time. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, TAU = Math.PI * 2, W = 1280, H = 720;
  const D = AP.pkgD = AP.pkgD || {};

  /* =================================================================== shared helpers (AP.pkgD) */
  /* sample a Catmull-Rom curve through pts into points (m per segment) */
  D.sample = (pts, m = 8, closed = false) => {
    const n = pts.length, out = [];
    const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    const segs = closed ? n : n - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      for (let k = 0; k < m; k++) {
        const u = k / m, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
      }
    }
    if (!closed) out.push(pts[n - 1].slice());
    return out;
  };
  /* a smooth path through pts (Catmull-Rom as Beziers); closed or open */
  D.spline = (c, pts, closed) => {
    const n = pts.length;
    const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    c.moveTo(pts[0][0], pts[0][1]);
    const segs = closed ? n : n - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
    if (closed) c.closePath();
  };
  D.line = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
  /* a tube along spine points, width w(s) (s = 0..1 along it): a closed outline path */
  D.tube = (c, sp, w) => {
    const n = sp.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = sp[Math.max(0, i - 1)], z = sp[Math.min(n - 1, i + 1)];
      const dx = z[0] - a[0], dy = z[1] - a[1], d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d, ny = dx / d, ww = w(i / (n - 1)) / 2;
      L.push([sp[i][0] + nx * ww, sp[i][1] + ny * ww]); R.push([sp[i][0] - nx * ww, sp[i][1] - ny * ww]);
    }
    c.beginPath();
    L.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    for (let i = n - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
    c.closePath();
  };
  /* point and angle at fraction u along a polyline */
  D.along = (pts, u) => {
    let tot = 0; const L = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let s = K.clamp(u) * tot;
    for (let i = 0; i < L.length; i++) {
      if (s <= L[i] || i === L.length - 1) {
        const f = L[i] ? Math.min(1, s / L[i]) : 0, a = pts[i], z = pts[i + 1];
        return { x: a[0] + (z[0] - a[0]) * f, y: a[1] + (z[1] - a[1]) * f, ang: Math.atan2(z[1] - a[1], z[0] - a[0]) };
      }
      s -= L[i];
    }
    return { x: pts[0][0], y: pts[0][1], ang: 0 };
  };
  /* the first k (0..1) of a polyline */
  D.part = (pts, k0, k1) => {
    const n = 40, out = [];
    for (let i = 0; i <= n; i++) { const p = D.along(pts, K.lerp(k0, k1, i / n)); out.push([p.x, p.y]); }
    return out;
  };
  /* a two-bone limb's middle joint (knee/elbow): a -> b with lengths l1, l2; side +1/-1 picks the bend */
  D.ik = (a, b, l1, l2, side) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    const dd = K.clamp(d, Math.abs(l1 - l2) + 1e-6, l1 + l2 - 1e-6);
    const ux = d > 1e-6 ? dx / d : 0, uy = d > 1e-6 ? dy / d : 1;
    const al = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - al * al));
    return [a[0] + ux * al - uy * h * side, a[1] + uy * al + ux * h * side];
  };
  /* time integral of a speed that is 1 from t0, eases to 0 over d after tStop, and back to 1 over d after tGo:
     a walk that stops and starts without a jerk (all pure functions of t) */
  D.walkTime = (t, t0, tStop, tGo, d = 0.3) => {
    const ramp = (x) => (x <= 0 ? 0 : x >= d ? x - d / 2 : (x * x) / (2 * d));   // integral of a 0 -> 1 ramp
    let s = Math.min(t, tStop) - t0;
    if (t > tStop) s += Math.min(t - tStop, d) - ramp(Math.min(t - tStop, d));     // decelerating
    if (tGo !== undefined && t > tGo) s += ramp(t - tGo);                          // accelerating again
    return s;
  };

  /* ---------- the brain, side view, facing +x (the front of the brain to the right). Units: cerebrum x -100..100. */
  const CB = [[100, -2], [96, -30], [80, -52], [56, -68], [24, -78], [-12, -78], [-46, -70], [-74, -52], [-92, -30], [-100, -4],
    [-96, 16], [-82, 28], [-62, 31], [-38, 40], [-8, 48], [24, 51], [47, 47], [63, 37], [70, 24], [67, 14], [77, 11], [90, 11], [99, 6]];
  const SULCI = [
    [[67, 13], [44, 4], [16, -3], [-12, -9], [-30, -4]],                       // lateral (Sylvian) fissure
    [[16, -77], [22, -56], [28, -36], [33, -16]],                              // central sulcus
    [[44, -71], [48, -50], [52, -30]],                                         // precentral
    [[-6, -77], [-4, -56], [-14, -38]],                                        // postcentral
    [[78, -50], [64, -40], [70, -22], [60, -10]],                              // frontal
    [[92, -24], [80, -16], [86, -2]],
    [[56, 31], [30, 26], [4, 26], [-22, 22]],                                  // superior temporal
    [[-36, -70], [-40, -48], [-58, -36]], [[-70, -50], [-66, -30], [-84, -16]], // parietal, occipital
    [[-48, 34], [-62, 16], [-82, 8]],
  ];
  D.BR = { amy: [47, 27], thal: [2, 2], eye: [118, 26], occ: [-90, -8], pfc: [74, -28], stem: [-14, 70], hip0: [40, 32] };
  D.BR.hippo = [[40, 32], [22, 36], [2, 35], [-16, 28], [-27, 16], [-24, 6]];
  D.cerebrumPath = (c) => { c.beginPath(); D.spline(c, CB, true); };
  /* the prefrontal region (front of the brain, above the lateral fissure), as a clip/fill shape */
  D.pfcPath = (c) => { c.beginPath(); D.spline(c, [[40, -84], [112, -80], [112, 12], [70, 12], [50, 4], [38, -24]], true); };
  /* draw the brain. o: {top, bot, edge, sulcus, alpha, stem, cere, pfc:{col,a}, lit:{col,a}, amy:{col,a,s}, thal:{col,a},
     hippo:{col,a}, t} */
  D.brain = (c, o = {}) => {
    const t = o.t || 0, A = o.alpha === undefined ? 1 : o.alpha;
    c.save();
    c.globalAlpha *= A;
    // brainstem and cerebellum (behind; left out when only the cortex is wanted)
    if (!o.cortexOnly) {
    c.fillStyle = K.lin(c, 0, 30, 0, 100, [[0, o.stem || '#c45f86'], [1, K.mixHex(o.stem || '#c45f86', '#1a0820', 0.5)]]);
    c.beginPath(); D.spline(c, [[-2, 30], [-10, 64], [-12, 98], [-28, 98], [-28, 62], [-24, 34]], true); c.fill();
    c.save(); c.translate(-60, 42); c.rotate(-0.12);
    c.fillStyle = K.lin(c, 0, -18, 0, 18, [[0, o.cere || '#e07aa6'], [1, K.mixHex(o.cere || '#e07aa6', '#2a0a2a', 0.45)]]);
    c.beginPath(); c.ellipse(0, 0, 31, 18, 0, 0, TAU); c.fill();
    c.strokeStyle = K.rgba(o.sulcus || '#8a2f62', 0.7); c.lineWidth = 1.8;
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(0, 3 + k * 2, 26 - Math.abs(k) * 3, 9 + k * 2.2, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
    c.restore();
    }
    // the cerebrum
    D.cerebrumPath(c);
    c.fillStyle = K.lin(c, 0, -80, 0, 52, [[0, o.top || '#f3a6cf'], [0.55, o.mid || o.top || '#e682b4'], [1, o.bot || '#b04f86']]);
    c.fill();
    c.save(); D.cerebrumPath(c); c.clip();
    if (o.lit && o.lit.a > 0.01) { c.fillStyle = K.rgba(o.lit.col, o.lit.a); c.fillRect(-110, -90, 220, 150); }
    if (o.pfc && o.pfc.a > 0.01) {
      D.pfcPath(c); c.fillStyle = K.rgba(o.pfc.col, o.pfc.a); c.fill();
      c.globalCompositeOperation = 'screen';
      c.fillStyle = K.rad(c, 76, -30, 0, 52, [[0, K.rgba(o.pfc.col, 0.55 * o.pfc.a)], [1, K.rgba(o.pfc.col, 0)]]);
      c.fillRect(20, -90, 100, 110);
      c.globalCompositeOperation = 'source-over';
    }
    // shading: a soft shadow along the underside, a sheen on top
    c.fillStyle = K.lin(c, 0, 10, 0, 55, [[0, 'rgba(40,0,40,0)'], [1, 'rgba(40,0,40,0.28)']]); c.fillRect(-110, 10, 220, 50);
    c.fillStyle = K.rad(c, -10, -60, 0, 90, [[0, 'rgba(255,255,255,0.16)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(-110, -90, 220, 120);
    // gyri: each sulcus as a dark groove with a lit lip
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const s of SULCI) {
      const wob = s.map(([x, y], i) => [x + 0.8 * Math.sin(t * 0.9 + i + x * 0.05), y]);
      c.strokeStyle = K.rgba('#ffffff', 0.18); c.lineWidth = 2.2; c.beginPath(); D.spline(c, wob.map(([x, y]) => [x + 1, y + 1.6]), false); c.stroke();
      c.strokeStyle = o.sulcus || '#8a2f62'; c.lineWidth = 2.6; c.beginPath(); D.spline(c, wob, false); c.stroke();
    }
    c.restore();
    // the rim
    D.cerebrumPath(c); c.strokeStyle = o.edge || '#ffd0e6'; c.lineWidth = 2.4; c.stroke();
    c.restore();
    // deep structures, seen through the cortex (additive glow)
    if (o.thal && o.thal.a > 0.01) {
      c.save(); c.globalAlpha *= o.thal.a;
      c.fillStyle = K.rad(c, D.BR.thal[0], D.BR.thal[1], 0, 20, [[0, K.rgba('#ffffff', 0.9)], [0.4, K.rgba(o.thal.col, 0.85)], [1, K.rgba(o.thal.col, 0.15)]]);
      c.beginPath(); c.ellipse(D.BR.thal[0], D.BR.thal[1], 15, 9.5, 0.05, 0, TAU); c.fill(); c.restore();
    }
    if (o.hippo && o.hippo.a > 0.01) {
      c.save(); c.globalAlpha *= o.hippo.a;
      const sp = D.sample(D.BR.hippo, 6);
      D.tube(c, sp, (s) => 9 - 5 * s); c.fillStyle = o.hippo.col; c.fill();
      c.restore();
    }
    if (o.amy && o.amy.a > 0.01) {
      const [ax, ay] = D.BR.amy, s = o.amy.s || 1;
      c.save();
      K.glow(c, ax, ay, 30 * s, o.amy.col, 0.75 * o.amy.a);
      c.globalAlpha *= Math.min(1, o.amy.a * 1.3);
      c.translate(ax, ay); c.rotate(-0.35); c.scale(s, s);
      c.fillStyle = K.rad(c, -3, -2, 0, 13, [[0, '#ffffff'], [0.35, K.mixHex(o.amy.col, '#ffffff', 0.35)], [1, o.amy.col]]);
      c.beginPath(); c.moveTo(-13, 0); c.bezierCurveTo(-11, -8, 7, -9, 13, -1); c.bezierCurveTo(9, 7, -9, 8, -13, 0); c.fill();   // an almond
      c.restore();
    }
  };

  /* ---------- the walker: a rounded flat figure, side view, facing +x. Local units: feet at y 0, about 310 tall. */
  /* pose: ph = stride phase (1 = two steps), amt = 0..1 walking, startle 0..1, breath 0..1 (chest up), calm 0..1 */
  D.pose = (ph, o = {}) => {
    const amt = o.amt === undefined ? 1 : o.amt, st = o.startle || 0, br = o.breath || 0;
    const stride = 50 * amt, lift = 22 * amt;
    const foot = (u) => {
      u = K.fract(u);
      if (u < 0.6) return [stride - 2 * stride * (u / 0.6), 0];
      const v = (u - 0.6) / 0.4;
      return [-stride + 2 * stride * K.smooth(v), -lift * Math.sin(Math.PI * v)];
    };
    const bob = amt * 4.5 * (1 - Math.cos(4 * Math.PI * (ph - 0.15))) / 2;
    const hip = [0, -122 - bob + 7 * st];
    const fN = foot(ph), fF = foot(ph + 0.5);
    const ankN = [fN[0], fN[1] - 9], ankF = [fF[0], fF[1] - 9];
    const kneeN = D.ik(hip, ankN, 66, 64, -1), kneeF = D.ik(hip, ankF, 66, 64, -1);
    const lean = 0.07 * amt - 0.1 * st;
    const up = [Math.sin(lean), -Math.cos(lean)];
    const sh = [hip[0] + up[0] * 84, hip[1] + up[1] * 84 - 4 * br - 5 * st];
    const neck = [sh[0] + up[0] * 6 + 2, sh[1] + up[1] * 6];
    const head = [neck[0] + 6 + 3 * Math.sin(lean), neck[1] - 48];
    const arm = (sgn) => {
      const th = sgn * -0.42 * amt * Math.cos(TAU * ph) + st * (sgn > 0 ? 0.55 : 0.35) - 0.05 * br;
      const el = [sh[0] + 54 * Math.sin(th), sh[1] + 54 * Math.cos(th)];
      const ph2 = th + 0.28 + 0.22 * amt * Math.max(0, Math.sin(TAU * ph * sgn)) + st * 1.25;
      const hd = [el[0] + 48 * Math.sin(ph2), el[1] + 48 * Math.cos(ph2)];
      return { el, hd };
    };
    return { hip, sh, neck, head, kneeN, kneeF, ankN, ankF, toeN: [ankN[0] + 26, ankN[1] + 6], toeF: [ankF[0] + 26, ankF[1] + 6], armN: arm(1), armF: arm(-1), lean };
  };
  /* draw a posed figure in local units (caller transforms). o: {body:[a,b], limb, limbFar, skin, shoe, rims:[{col,dx,dy,a}],
     head(c, J): draws the head (the glass globe) } */
  D.figure = (c, J, o) => {
    const rims = o.rims || [];
    const far = o.limbFar || '#2a1f52', near = o.limb || '#3c2a72', skin = o.skin || '#e0a582', shoeC = o.shoe || '#120c1c';
    const ux = Math.sin(J.lean), uy = -Math.cos(J.lean), px = -uy, py = ux;   // up and its right-hand normal (front)
    const at = (v, n) => [J.hip[0] + ux * v + px * n, J.hip[1] + uy * v + py * n];
    const torso = [at(-16, -30), at(30, -35), at(70, -33), at(93, -14), at(96, 10), at(78, 34), at(46, 32), at(14, 31), at(-14, 26), at(-22, 0)];
    const limb = (pts, w, col, rc) => { c.strokeStyle = rc || col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; D.line(c, pts); c.stroke(); };
    const shoe = (ank, toe, col, rc) => { c.fillStyle = rc || col; c.beginPath(); c.ellipse((ank[0] + toe[0]) / 2 + 3, ank[1] + 4, 23, 11, Math.atan2(toe[1] - ank[1], toe[0] - ank[0]) * 0.5, 0, TAU); c.fill(); };
    const hand = (p, col, rc) => { c.fillStyle = rc || col; c.beginPath(); c.arc(p[0], p[1], 12, 0, TAU); c.fill(); };
    /* the whole silhouette, in its colours or (rc) all in one rim colour: the rims are the silhouette drawn first,
       offset toward each light, so they edge only the outside */
    const all = (rc) => {
      limb([J.sh, J.armF.el, J.armF.hd], 25, far, rc); hand(J.armF.hd, K.mixHex(skin, '#000000', 0.25), rc);
      limb([J.hip, J.kneeF, J.ankF], 31, far, rc); shoe(J.ankF, J.toeF, shoeC, rc);
      limb([J.sh, J.neck], 22, skin, rc);
      c.fillStyle = rc || K.lin(c, J.hip[0] - 34, 0, J.hip[0] + 34, 0, [[0, o.body ? o.body[0] : '#5b3a9e'], [1, o.body ? o.body[1] : '#7d4cc4']]);
      c.beginPath(); D.spline(c, torso, true); c.fill();
      if (!rc) {   // a soft fold of shade down the back, a collar
        c.save(); c.beginPath(); D.spline(c, torso, true); c.clip();
        c.fillStyle = 'rgba(20,0,40,0.28)'; c.beginPath(); D.spline(c, [at(-30, -40), at(100, -40), at(100, -18), at(-30, -14)], true); c.fill();
        c.restore();
      }
      limb([J.hip, J.kneeN, J.ankN], 32, near, rc); shoe(J.ankN, J.toeN, shoeC, rc);
      limb([J.sh, J.armN.el, J.armN.hd], 26, near, rc); hand(J.armN.hd, skin, rc);
    };
    for (const r of rims) { if (r.a <= 0.01) continue; c.save(); c.globalAlpha *= r.a; c.translate(r.dx, r.dy); all(r.col); c.restore(); }
    all(null);
    if (o.head) o.head(c, J);
  };
  /* the glass head: a lit globe of radius r at p with the brain inside (facing +x). brain: options for D.brain */
  D.glassHead = (c, p, r, brain, o = {}) => {
    c.save();
    c.fillStyle = K.rad(c, p[0] - r * 0.3, p[1] - r * 0.35, r * 0.1, r * 1.05, [[0, K.rgba(o.tint || '#e8ecff', 0.3)], [1, K.rgba(o.tint || '#c8d0ff', 0.08)]]);
    c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fill();
    c.save(); c.beginPath(); c.arc(p[0], p[1], r * 0.985, 0, TAU); c.clip();
    c.translate(p[0] + r * 0.04, p[1] + r * 0.02); const s = r / 128; c.scale(s, s);
    D.brain(c, brain);
    if (o.inside) o.inside(c);
    c.restore();
    c.strokeStyle = K.rgba(o.rim || '#eef0ff', 0.75); c.lineWidth = Math.max(1.5, r * 0.055); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = Math.max(1.5, r * 0.07); c.lineCap = 'round';
    c.beginPath(); c.arc(p[0], p[1], r * 0.8, Math.PI * 1.08, Math.PI * 1.38); c.stroke();
    if (o.rimLight) { c.strokeStyle = K.rgba(o.rimLight.col, o.rimLight.a); c.lineWidth = r * 0.09; c.beginPath(); c.arc(p[0], p[1], r * 0.97, o.rimLight.a0, o.rimLight.a1); c.stroke(); }
    c.restore();
  };

  /* ---------- the seahorse (the hippocampus): friendly, snout to +x, about 100 units tall (head at the top).
     o: {t, body:[a,b], belly, fin, eye, write:0..1 (snout nods), finA} */
  D.SEA = [[6, -44], [0, -30], [-4, -14], [2, 2], [4, 18], [-4, 32], [-14, 40], [-18, 52], [-10, 60], [0, 57], [2, 48], [-6, 44]];
  D.seahorse = (c, o = {}) => {
    const t = o.t || 0, wr = o.write || 0;
    const sp = D.sample(D.SEA, 7);
    const widthAt = (s) => (s < 0.08 ? 18 + 40 * s : s < 0.2 ? 21 - 30 * (s - 0.08) : s < 0.45 ? 17 + 18 * Math.sin((s - 0.2) / 0.25 * Math.PI) : Math.max(2, 17 * (1 - (s - 0.45) / 0.55) + 1.5));
    c.save();
    // dorsal fin (behind): a fan that flutters
    const fp = D.along(sp, 0.3), fa = (o.finA === undefined ? 1 : o.finA);
    c.save(); c.translate(fp.x - 6, fp.y + 4); c.rotate(-0.2);
    for (let k = 0; k < 6; k++) {
      const a0 = Math.PI * (0.75 + k * 0.1), fl = 3 * Math.sin(t * 14 + k * 0.9);
      c.fillStyle = K.rgba(o.fin || '#7fd3ff', 0.55 * fa);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a0) * (20 + fl), Math.sin(a0) * (20 + fl)); c.lineTo(Math.cos(a0 + 0.1) * (19 - fl), Math.sin(a0 + 0.1) * (19 - fl)); c.closePath(); c.fill();
    }
    c.restore();
    // body
    D.tube(c, sp, widthAt);
    c.fillStyle = K.lin(c, -20, -50, 20, 60, [[0, o.body ? o.body[0] : '#ffd36b'], [1, o.body ? o.body[1] : '#ff8f6b']]);
    c.fill();
    c.save(); D.tube(c, sp, widthAt); c.clip();
    // belly plates (lit rings along the front)
    c.strokeStyle = K.rgba(o.belly || '#fff1c9', 0.75); c.lineWidth = 1.6;
    for (let k = 3; k < 16; k++) {
      const q = D.along(sp, k / 22), nx = -Math.sin(q.ang), ny = Math.cos(q.ang), ww = widthAt(k / 22) / 2;
      c.beginPath(); c.moveTo(q.x - nx * ww * 0.2 + 3, q.y - ny * ww * 0.2); c.lineTo(q.x - nx * ww * 1.2 + 3, q.y - ny * ww * 1.2); c.stroke();
    }
    c.fillStyle = 'rgba(60,10,60,0.22)'; c.beginPath(); D.spline(c, sp.map(([x, y]) => [x - 9, y + 2]), false); c.lineTo(-40, 70); c.lineTo(-40, -60); c.closePath(); c.fill();
    c.restore();
    // head: the snout (a tube) nods while it writes, and the crown
    const hx = 6, hy = -44, nod = 0.18 * wr * Math.sin(t * 22) - 0.05;
    c.save(); c.translate(hx, hy); c.rotate(0.38 + nod);
    c.fillStyle = o.body ? o.body[0] : '#ffd36b';
    K.rr(c, 4, -4.5, 26, 9, 4.5); c.fill();
    c.beginPath(); c.ellipse(30, 0, 3.5, 6.5, 0, 0, TAU); c.fill();
    c.restore();
    c.fillStyle = o.body ? o.body[0] : '#ffd36b';
    c.beginPath(); c.arc(hx - 1, hy - 1, 12, 0, TAU); c.fill();
    for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(hx - 6 + k * 5, hy - 12 - (k === 1 ? 3 : 0), 3.6, 0, TAU); c.fill(); }   // crown
    // eye: friendly, with a highlight
    c.fillStyle = o.eye || '#2a1a55'; c.beginPath(); c.arc(hx + 3, hy - 3, 3.6, 0, TAU); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(hx + 4.3, hy - 4.4, 1.3, 0, TAU); c.fill();
    c.restore();
    return { snout: [hx + Math.cos(0.38 + nod) * 32, hy + Math.sin(0.38 + nod) * 32], tail: [-2, 50], sp };
  };

  /* ---------- a flat-roof skyline (modern, no domes or spires): rects with lit windows, seeded.
     o: {x0, x1, base, hMin, hMax, col, lit, litA, seed, t, winA} */
  D.skyline = (c, o) => {
    const r = K.rng(o.seed || 7);
    let x = o.x0;
    while (x < o.x1) {
      const bw = 34 + r() * 70, bh = o.hMin + r() * (o.hMax - o.hMin), id = Math.floor(x);
      c.fillStyle = o.col; c.fillRect(x, o.base - bh, bw, bh + 2);
      if (r() < 0.35) { c.fillRect(x + bw * 0.2, o.base - bh - 8, bw * 0.3, 8); }   // a flat rooftop box
      const lit = o.lit || '#ffd27a';
      for (let yy = o.base - bh + 9; yy < o.base - 8; yy += 15) {
        for (let xx = x + 6; xx < x + bw - 8; xx += 11) {
          const h = K.hash(Math.floor(xx * 7 + yy * 13), o.seed || 7);
          if (h < (o.winA === undefined ? 0.3 : o.winA)) {
            const tw = 0.7 + 0.3 * Math.sin((o.t || 0) * (0.5 + h * 3) + h * 40);
            c.fillStyle = K.rgba(lit, (o.litA || 0.8) * tw); c.fillRect(xx, yy, 4.5, 6.5);
          }
        }
      }
      x += bw + 3 + r() * 6;
    }
  };

  /* =================================================================== the hallway scene */
  const S = 1.42;              // the walker's scale (units -> px), at the walker's depth
  const XW = 300, FY = 642;    // the walker's place on screen (un-zoomed): x, feet y
  const SPEED = (2 * 50 / 0.6) * S;   // px of floor per stride (a stride = one bar)
  const RED = '#ff2a3d', BLUE = '#5fb4ff', CALM = '#a8dcff';

  let C = null;
  const onF = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = (() => {
    const c = {
      start: 155.89,
      deep: onF(b.cue(53, 'deep')), almond: onF(b.cue(53, 'almond-sized')), amyg: onF(b.cue(53, 'amygdala')),
      spots: onF(b.cue(54, 'spots')), threat: onF(b.cue(54, 'threat')), there: onF(b.cue(54, 'there')),
      fast: onF(b.cue(55, 'fast')), road: onF(b.cue(55, 'road')), no: onF(b.cue(55, 'no')), perm: onF(b.cue(55, 'permission')),
      name1: onF(b.cue(58, 'name')), say: onF(b.cue(58, 'say')), feel: onF(b.cue(58, 'feel')), loud: onF(b.cue(58, 'loud')),
      name2: onF(b.cue(59, 'name')), alarm: onF(b.cue(59, 'alarm')), turns: onF(b.cue(59, 'turns')), down: onF(b.cue(59, 'down')),
      name3: onF(b.cue(60, 'name')), tame: onF(b.cue(60, 'tame')),
      breathe: onF(b.cue(61, 'breathe')), then: onF(b.cue(62, 'then')), run: onF(b.cue(62, 'run')), back: onF(b.cue(62, 'back')),
      bar: b.T.bar_period,
    };
    // the walk: a stride per bar from the breakdown's first downbeat (so every footfall lands on a beat); it eases to a
    // stop just before "threat" with the far foot in the air (stride phase n + 0.3), and starts again on "run"
    c.t0 = 155.89;
    c.stop = c.t0 + c.bar * (Math.round((c.threat - c.t0 + 0.14) / c.bar - 0.3) + 0.3) - 0.14;
    c.words58 = b.T.lines[58].words.map((w) => onF(w.start));
    c.words59 = b.T.lines[59].words.map((w) => onF(w.start));
    c.words60 = b.T.lines[60].words.map((w) => onF(w.start));
    return c;
  })());
  /* walking time (s) and the stride phase */
  const walkT = (t, c) => D.walkTime(t, c.t0, c.stop, c.run, 0.28);
  const phaseAt = (t, c) => walkT(t, c) / c.bar;
  const scrollAt = (t, c) => SPEED * phaseAt(t, c);
  const SF = (c) => SPEED * phaseAt(c.threat + 1, c);    // the scroll where the walker stopped

  /* the red alarm (0..1) and the calm (0..1) over the two shots */
  const alarmAt = (t, c) => K.smooth(K.seg(t, c.threat - 0.05, c.threat + 0.12)) * (1 - 0.85 * K.smooth(K.seg(t, c.name2, c.down + 0.9)));
  const calmAt = (t, c) => 0.18 * K.smooth(K.seg(t, c.name1, c.name1 + 0.8)) + 0.3 * K.smooth(K.seg(t, c.say, c.loud + 0.3))
    + 0.52 * K.smooth(K.seg(t, c.name2, c.down + 0.9));
  const shadowAt = (t, c) => K.ease.out(K.seg(t, c.spots, c.threat + 0.2)) * (1 - K.smooth(K.seg(t, c.alarm - 0.3, c.down + 0.8)));

  /* ---------- the corridor, side-on. sc = the scroll at the walker's depth (px). Layers: outside 0.12x, back wall 0.86x,
     walker and ceiling 1x, foreground 1.3x. */
  function corridor(c, b, cc, sc, red, calm, shadow) {
    const t = b.t, wall = 0.86 * sc, sf = SF(cc), wallF = 0.86 * sf;
    const yC = 58, yB = 540;             // the ceiling line and the wall's bottom (the floor's back edge)
    // back wall: dark plum with a soft stripe paper
    c.fillStyle = K.lin(c, 0, yC, 0, yB, [[0, '#1b0a20'], [0.6, '#2a0e28'], [1, '#341230']]);
    c.fillRect(0, yC, W, yB - yC);
    for (let k = -2; k < 26; k++) {
      const x = k * 64 - (wall % 64);
      c.fillStyle = k % 2 ? 'rgba(255,170,220,0.025)' : 'rgba(0,0,0,0.05)'; c.fillRect(x, yC, 32, yB - yC);
    }
    // a dado rail
    c.fillStyle = 'rgba(255,190,220,0.07)'; c.fillRect(0, 352, W, 5); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 357, W, 3);
    // windows (back-wall coords): one with the moon behind us, one that ends up behind the frozen walker
    const winA = 150, winB = wallF + XW - 120;
    for (const [wx0, moon, id] of [[winA, true, 1], [winB, false, 2]]) {
      const x = wx0 - wall, w = 200, y = 120, h = 200;
      if (x > W + 20 || x + w < -20) continue;
      c.save(); K.rr(c, x, y, w, h, 10); c.clip();
      c.fillStyle = K.lin(c, 0, y, 0, y + h, [[0, '#070b24'], [1, '#1b2c66']]); c.fillRect(x, y, w, h);
      const ox = x - 0.12 * sc * 0.15;   // the outside barely moves (far away)
      for (let i = 0; i < 14; i++) { const sx = ox + K.hash(i, id * 9) * (w + 60), sy = y + K.hash(i, id * 9 + 1) * h * 0.5; K.dot(c, sx, sy, 1.6 + K.hash(i, 3), '#cfe0ff', 0.5 + 0.4 * Math.sin(t * 2 + i)); }
      if (moon) { c.fillStyle = '#f6e7c4'; c.beginPath(); c.arc(ox + 140, y + 54, 17, 0, TAU); c.fill(); K.glow(c, ox + 140, y + 54, 60, '#bcd4ff', 0.35); }
      D.skyline(c, { x0: ox - 30, x1: x + w + 30, base: y + h, hMin: 30, hMax: 90, col: '#0a0f26', seed: 31 + id, t, lit: '#ffcf7a', litA: 0.55, winA: 0.22 });
      c.restore();
      c.strokeStyle = '#140612'; c.lineWidth = 10; K.rr(c, x, y, w, h, 10); c.stroke();
      c.strokeStyle = '#140612'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke();
      c.fillStyle = '#21091c'; K.rr(c, x - 14, y + h + 2, w + 28, 12, 4); c.fill();
      // moonlight spilling on the wall and floor
      c.save(); c.globalCompositeOperation = 'screen';
      c.fillStyle = K.rad(c, x + w / 2, y + h * 0.6, 10, 260, [[0, 'rgba(90,130,255,0.22)'], [1, 'rgba(90,130,255,0)']]); c.fillRect(x - 260, y - 160, w + 520, 560);
      c.restore();
    }
    // a framed picture (abstract shapes, no writing) and a closed door, passed early on
    {
      const x = 520 - wall;
      if (x > -160 && x < W + 40) {
        c.fillStyle = '#12050f'; K.rr(c, x - 4, 176, 128, 98, 6); c.fill();
        c.fillStyle = '#3c1640'; K.rr(c, x + 6, 186, 108, 78, 3); c.fill();
        c.fillStyle = '#b4486e'; c.beginPath(); c.arc(x + 44, 228, 20, 0, TAU); c.fill();
        c.fillStyle = '#4a6fc0'; K.poly(c, [[x + 64, 262], [x + 92, 206], [x + 112, 262]]); c.fill();
      }
      const dx = 760 - wall;
      if (dx > -160 && dx < W + 40) {
        c.fillStyle = '#2a0f14'; K.rr(c, dx, 172, 116, yB - 172, 6); c.fill();
        c.strokeStyle = '#4a1d22'; c.lineWidth = 5; K.rr(c, dx + 14, 190, 88, 140, 4); c.stroke(); K.rr(c, dx + 14, 350, 88, 160, 4); c.stroke();
        c.fillStyle = '#c9913f'; c.beginPath(); c.arc(dx + 98, 360, 6, 0, TAU); c.fill();
      }
    }
    // the doorway ahead (where the shadow comes from), and the coat on its hook that the light shows at the end
    const dwx = wallF + 470 - wall, dwy = 168, dww = 112;
    if (dwx > -200 && dwx < W + 60) {
      c.fillStyle = '#16060f'; K.rr(c, dwx - 10, dwy - 10, dww + 20, yB - dwy + 10, 8); c.fill();
      c.fillStyle = K.lin(c, 0, dwy, 0, yB, [[0, '#030103'], [1, '#0b0308']]); c.fillRect(dwx, dwy, dww, yB - dwy);
      const reveal = calm * (1 - shadow);
      if (reveal > 0.02) {
        // blue light finds a coat on a hook: what the shadow was
        c.save(); c.globalAlpha = K.clamp(reveal * 1.4);
        c.fillStyle = K.rad(c, dwx + dww / 2, dwy + 120, 0, 170, [[0, 'rgba(95,180,255,0.35)'], [1, 'rgba(95,180,255,0)']]); c.fillRect(dwx, dwy, dww, yB - dwy);
        c.fillStyle = '#c9913f'; c.beginPath(); c.arc(dwx + dww / 2, dwy + 34, 5, 0, TAU); c.fill();
        c.fillStyle = K.lin(c, dwx, 0, dwx + dww, 0, [[0, '#24365e'], [1, '#3b5e9a']]);
        c.beginPath(); c.moveTo(dwx + dww / 2, dwy + 36); c.bezierCurveTo(dwx + 20, dwy + 60, dwx + 18, dwy + 150, dwx + 24, dwy + 250);
        c.lineTo(dwx + dww - 24, dwy + 250); c.bezierCurveTo(dwx + dww - 18, dwy + 150, dwx + dww - 20, dwy + 60, dwx + dww / 2, dwy + 36); c.fill();
        c.strokeStyle = 'rgba(168,220,255,0.6)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(dwx + dww / 2, dwy + 50); c.lineTo(dwx + dww / 2, dwy + 240); c.stroke();
        c.restore();
      }
    }
    // the floor: boards in perspective, a runner rug, the baseboard
    c.fillStyle = K.lin(c, 0, yB, 0, H, [[0, '#1d0a14'], [1, '#30101e']]); c.fillRect(0, yB, W, H - yB);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2;
    for (const y of [556, 578, 606, 642, 686]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (let k = -2; k < 24; k++) {
      const x = k * 90 - (sc % 90);
      c.beginPath(); c.moveTo(x + 0.2 * (x - 640) * 0.0, yB); c.lineTo(x + (x - 400) * 0.35, H); c.stroke();
    }
    c.fillStyle = K.lin(c, 0, 600, 0, 690, [[0, '#5a1236'], [1, '#741a44']]); c.fillRect(0, 604, W, 74);
    c.fillStyle = 'rgba(224,150,80,0.45)'; c.fillRect(0, 610, W, 3); c.fillRect(0, 669, W, 3);
    for (let k = -1; k < 18; k++) {
      const x = k * 84 - (sc % 84);
      c.fillStyle = 'rgba(80,140,220,0.35)'; c.beginPath(); c.moveTo(x, 641); c.lineTo(x + 14, 631); c.lineTo(x + 28, 641); c.lineTo(x + 14, 651); c.closePath(); c.fill();
    }
    c.fillStyle = '#0f040b'; c.fillRect(0, yB - 16, W, 18);
    // the ceiling: a strip, lamps (off), the smoke alarm above where the walker stops
    c.fillStyle = K.lin(c, 0, 0, 0, yC, [[0, '#060208'], [1, '#14060f']]); c.fillRect(0, 0, W, yC);
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, yC, W, 4);
    for (let k = -1; k < 6; k++) {
      const x = k * 300 + 120 - (sc % 300);
      c.fillStyle = '#2a1426'; c.beginPath(); c.ellipse(x, yC + 3, 36, 8, 0, 0, Math.PI); c.fill();
    }
    const ax = sf + XW + 30 - sc;
    return { ax, ay: yC + 12, dwx, dww, dwy, yB };
  }
  function smokeAlarm(c, b, cc, A, red, calm) {
    const t = b.t, x = A.ax, y = A.ay;
    if (x < -120 || x > W + 120) return;
    c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 10;
    c.fillStyle = '#d9d4e4'; c.beginPath(); c.ellipse(x, y - 4, 44, 13, 0, 0, TAU); c.fill(); c.restore();
    c.fillStyle = '#b8b0c8'; c.beginPath(); c.ellipse(x, y + 2, 38, 8, 0, 0, Math.PI); c.fill();
    // the LED: a slow idle blink once a bar; red and steady with the alarm; blue when calm
    const idle = K.bump(K.fract((t - 155.89) / cc.bar), 0.08, 0.05);
    const ledCol = K.mixHex(RED, BLUE, calm);
    const ledA = Math.max(0.35 * idle, red * (0.65 + 0.35 * b.hit), 0.8 * calm);
    c.save(); c.shadowColor = ledCol; c.shadowBlur = 10 + 20 * ledA; c.fillStyle = K.mix('#5a1020', ledCol, ledA);
    c.beginPath(); c.arc(x, y + 7, 5.5, 0, TAU); c.fill(); c.restore();
    if (red > 0.01) {
      // sound rings from the alarm, one per heard beat
      for (let k = 0; k < 3; k++) {
        const ph = K.fract((t - cc.threat) / 0.434 - k / 3);
        c.strokeStyle = K.rgba('#ff4664', red * 0.7 * (1 - ph)); c.lineWidth = 3;
        c.beginPath(); c.arc(x, y + 8, 30 + 70 * ph, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      }
    }
  }
  /* the shadow: an ambiguous dark shape rising out of the doorway, reaching along the wall toward the walker */
  /* a hooded figure's shadow (it is the coat's, cast huge by the light behind it): body, hooded head, one long arm
     reaching for the walker. s = 0..1 grows it up out of the doorway; it wavers like a cast shadow does. */
  function drawShadow(c, b, A, s) {
    if (s < 0.01) return;
    const t = b.t, x0 = A.dwx + A.dww * 0.5, yB = A.yB, g = K.ease.out(s);
    const w1 = Math.sin(t * 1.9) * 6, w2 = Math.sin(t * 2.7 + 1) * 8;
    c.save();
    c.globalAlpha = K.clamp(s * 1.5);
    c.fillStyle = '#070108'; c.strokeStyle = '#070108';
    c.translate(x0, yB); c.scale(1, g); c.translate(-x0, -yB);
    // body and hood
    // broad shoulders, a hooded head leaning toward the walker
    c.beginPath(); D.spline(c, [[x0 + 78, yB], [x0 + 80, yB - 190], [x0 + 70, yB - 282 + w1], [x0 + 30, yB - 312 + w1], [x0 + 22, yB - 360 + w1], [x0 - 4, yB - 408 + w1],
      [x0 - 50, yB - 412 + w1], [x0 - 78, yB - 372 + w1], [x0 - 74, yB - 318], [x0 - 96, yB - 292], [x0 - 84, yB - 180], [x0 - 66, yB]], true);
    c.save(); c.globalAlpha *= 0.3; c.lineWidth = 26; c.lineJoin = 'round'; c.stroke(); c.restore();
    c.fill();
    // the arm, reaching left toward the walker, with long fingers
    const hx = x0 - 120 - 170 * g, hy = yB - 238 + w2;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.lineWidth = 44; D.line(c, [[x0 - 40, yB - 300], [x0 - 110, yB - 262 + w2 * 0.5], [hx, hy]]); c.stroke();
    c.lineWidth = 12;
    for (let k = 0; k < 4; k++) { const a = Math.PI * (0.92 + 0.09 * k) + 0.06 * Math.sin(t * 2 + k); D.line(c, [[hx, hy], [hx + Math.cos(a) * 44, hy + Math.sin(a) * 44 + 6]]); c.stroke(); }
    c.restore();
  }

  /* ---------- the view inside the scene: screen = P + z (world - F), with F = the head */
  function viewFor(b, c, head) {
    const t = b.t;
    let z, px, py;
    if (b.opts.v === 'name') {
      // close on the frozen walker, opening up as the alarm turns down and the walker breathes and steps on
      const open = K.ease.inOut(K.seg(t, c.name2, c.down + 1.0)), out = K.ease.inOut(K.seg(t, c.breathe - 0.4, c.back + 0.3));
      z = 2.05 - 0.35 * open - 0.45 * out;
      px = 330 - 20 * open - 10 * out; py = 300 + 10 * open + 50 * out;
    } else {
      const inA = K.ease.inOut(K.seg(t, c.deep - 0.1, c.almond + 0.5));
      const back = K.ease.out(K.seg(t, c.threat, c.threat + 0.45));
      const inB = K.ease.inOut(K.seg(t, c.fast - 0.15, c.road + 0.5));
      z = 1 + 0.72 * inA - 0.42 * back + 0.75 * inB;
      px = K.lerp(head[0], 330, inA); py = K.lerp(head[1], 290, inA);
      px = K.lerp(px, 300, back); py = K.lerp(py, 300, back);
      px = K.lerp(px, 295, inB); py = K.lerp(py, 300, inB);
    }
    return { z, P: [px, py], F: head };
  }

  /* ---------- the roads inside the brain (brain units): the fast low road and the long road round the cortex */
  const FAST = [[118, 26], [84, 22], [40, 14], [8, 6], [2, 2], [22, 16], [47, 27]];
  const SLOW = [[2, 2], [-30, 0], [-70, -8], [-88, -12], [-82, -46], [-50, -68], [-10, -72], [30, -66], [64, -50], [80, -30], [70, -6], [56, 14], [47, 27]];
  const GATE = 0.83;   // where the long road meets the front of the brain (the gate that stays shut)

  AP.scenes['amygdala-alarm'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, isName = b.opts.v === 'name';
      const red = alarmAt(t, c), calm = calmAt(t, c), shadow = shadowAt(t, c);
      const sc = scrollAt(t, c), ph = phaseAt(t, c);
      // the walker's state
      const startle = K.ease.out(K.seg(t, c.threat - 0.02, c.threat + 0.18)) * (1 - 0.8 * K.smooth(K.seg(t, c.name2, c.tame)));
      const exhale = K.bump(t, c.breathe + 0.35, 0.75), inhale = K.bump(t, c.breathe - 0.35, 0.45);
      const scared = red * (1 - calm);
      const quick = scared * 0.35 * (0.5 + 0.5 * Math.sin(TAU * t * 1.6));   // shallow fast breaths while afraid
      const slow = (1 - scared) * 0.25 * (0.5 + 0.5 * Math.sin(TAU * t * 0.35));
      const J = D.pose(ph, { amt: 1, startle, breath: quick + slow + 0.9 * inhale - 0.5 * exhale });
      const head = [XW + 14, FY - 266 * S];   // the view's focus: the head without the walk's bob
      const V = viewFor(b, c, head);
      ctx.save();
      ctx.translate(V.P[0], V.P[1]); ctx.scale(V.z, V.z); ctx.translate(-V.F[0], -V.F[1]);
      // a margin of paint so a zoomed-out edge is never empty
      ctx.fillStyle = '#0c0410'; ctx.fillRect(-400, -400, W + 800, H + 800);
      const A = corridor(ctx, b, c, sc, red, calm, shadow);
      // light: the moon's cool fill, the alarm's red cone on every beat, the calm blue rising from the right
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const beat = 0.35 + 0.65 * b.hit;
      if (red > 0.01) {
        const ax = A.ax, ay = A.ay + 8, a = red * (0.32 + 0.4 * b.hit);
        ctx.fillStyle = K.lin(ctx, 0, ay, 0, H, [[0, K.rgba(RED, a)], [1, K.rgba(RED, 0)]]);
        K.poly(ctx, [[ax - 16, ay], [ax + 16, ay], [ax + 250, H + 40], [ax - 250, H + 40]]); ctx.fill();
        ctx.fillStyle = K.rad(ctx, ax, ay, 0, 760, [[0, K.rgba(RED, 0.6 * red * beat)], [0.45, K.rgba(RED, 0.26 * red * beat)], [1, K.rgba(RED, 0)]]);
        ctx.fillRect(ax - 800, ay - 800, 1600, 1600);
        // the alarm light catches the wall where the shadow stands, so the shadow reads as a cut-out of the light
        ctx.fillStyle = K.rad(ctx, A.dwx + 40, 300, 0, 420, [[0, K.rgba('#ff3048', 0.32 * red * (0.6 + 0.4 * b.hit))], [1, K.rgba('#ff3048', 0)]]);
        ctx.fillRect(A.dwx - 400, -120, 900, 840);
      }
      // the heartbeat in the dark before the alarm: a faint red breath of light
      const pre = (1 - red) * (1 - calm) * 0.16 * b.hit;
      if (pre > 0.004) { ctx.fillStyle = K.rad(ctx, XW, 330, 0, 700, [[0, K.rgba('#ff3048', pre)], [1, K.rgba('#ff3048', 0)]]); ctx.fillRect(-300, -300, W + 600, H + 600); }
      if (calm > 0.01) {
        ctx.fillStyle = K.rad(ctx, 1150, 300, 0, 900, [[0, K.rgba(BLUE, 0.5 * calm)], [0.5, K.rgba(BLUE, 0.2 * calm)], [1, K.rgba(BLUE, 0)]]);
        ctx.fillRect(-300, -300, W + 900, H + 600);
      }
      ctx.restore();
      drawShadow(ctx, b, A, shadow);    // after the light: a shadow is where the light doesn't reach
      // the walker (rim light: red from the alarm above-left, blue from the right as it calms)
      ctx.save(); ctx.translate(XW, FY); ctx.scale(S, S);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(4, 2, 78, 10, 0, 0, TAU); ctx.fill();
      const redRim = K.clamp(0.25 + 0.75 * red * beat) * (1 - calm), blueRim = 0.25 + 0.75 * calm;
      const rims = [{ col: '#ff3a52', dx: -2.6, dy: -2.2, a: redRim }, { col: '#7fc4ff', dx: 2.6, dy: -0.6, a: blueRim }];
      // the brain's state
      const amyHeat = K.clamp(0.25 + 0.2 * K.bump(t, c.almond + 0.15, 0.45) + 0.45 * K.bump(t, c.amyg + 0.2, 0.6) + 0.95 * red * (0.75 + 0.25 * b.hit));
      const amyCol = K.mixHex(K.mixHex('#ff8aa8', RED, K.clamp(red + 0.4)), '#7fc4ff', calm);
      const know = K.smooth(K.seg(t, c.there - 0.1, c.there + 0.6)) * (1 - calm);   // the slow road reaches the cortex
      const pfcOn = calm > 0.05 ? K.clamp(calm * 1.6) : 0;
      const brainOpts = {
        t, alpha: 0.92, top: '#e9a9e2', mid: '#c582cc', bot: '#874a9e', sulcus: '#6a2a7a', edge: '#ffd6f4', stem: '#a8528e', cere: '#c96aae',
        lit: { col: '#ffe0f0', a: 0.22 * know },
        pfc: { col: pfcOn > 0 ? '#5fb4ff' : '#40305e', a: pfcOn > 0 ? 0.8 * pfcOn : 0.45 * K.smooth(K.seg(t, c.no, c.perm + 0.2)) },
        amy: { col: amyCol, a: K.clamp(0.55 + 0.45 * amyHeat), s: 1.25 + 0.5 * amyHeat * (1 - calm) + 0.12 * b.hit * red },
        thal: { col: '#ffd34d', a: 0.25 + 0.6 * K.bump(t, c.threat + 0.05, 0.35) + 0.5 * K.smooth(K.seg(t, c.fast - 0.2, c.fast + 0.2)) * (1 - calm) },
      };
      J.headR = 44;
      D.figure(ctx, J, {
        body: ['#5b3a9e', '#7d4cc4'], limb: '#3c2a72', limbFar: '#2a1f52', skin: '#e0a582', rims,
        head: (cx, J2) => {
          const hp = J2.head;
          D.glassHead(cx, hp, 44, brainOpts, {
            rimLight: { col: calm > 0.3 ? CALM : '#ff6a80', a: 0.35 + 0.4 * (calm > 0.3 ? calm : red * beat), a0: calm > 0.3 ? -0.9 : 2.4, a1: calm > 0.3 ? 0.9 : 4.0 },
            inside: (bc) => roads(bc, b, c, red, calm, isName),
          });
        },
      });
      // naming: sound rings leave the front of the head on each word ("so NAME it, SAY what you FEEL, out LOUD")
      if (isName) speech(ctx, b, c, J);
      // breath: a soft blue plume on the exhale
      if (exhale > 0.02) {
        for (let k = 0; k < 16; k++) {
          const u = K.fract(k / 16 + (t - c.breathe) * 0.5), x = J.head[0] + 40 + 120 * u + 8 * Math.sin(k * 2.1 + t * 2), y = J.head[1] + 22 - 30 * u + 10 * Math.sin(k * 1.3 + t);
          K.dot(ctx, x, y, 6 + 14 * u, CALM, 0.35 * exhale * (1 - u));
        }
      }
      ctx.restore();
      // dust in the light, slow (it drifts through the cone when the alarm is on)
      K.field(ctx, { seed: 53, n: 26, t, x0: -100, y0: 60, w: 900, h: 600, vx: 6, vy: -5, col: K.mixHex('#ff9aa8', CALM, calm), alpha: 0.25 + 0.35 * red, size: [0.8, 2.2], wobble: 12 });
      smokeAlarm(ctx, b, c, A, red, calm);
      ctx.restore();
      // the grade: the red cools to calm blue as it is named (hue only; the light above carries the brightness)
      if (calm > 0.01) {
        ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = K.rgba('#3d7fe0', 0.42 * calm); ctx.fillRect(0, 0, W, H); ctx.restore();
      }
      K.vignette(ctx, 0.62, W, H, '6,0,10');
    },
  };

  /* inside the head (brain units): the fast road, the long road and its gate, the calming signal when naming */
  function roads(c, b, cc, red, calm, isName) {
    const t = b.t;
    const showFast = K.smooth(K.seg(t, cc.threat - 0.1, cc.threat + 0.1)) * 0.55 + 0.45 * K.smooth(K.seg(t, cc.fast - 0.25, cc.fast + 0.15));
    const fastA = showFast * (1 - calm) * (isName ? 0.6 : 1);
    if (fastA > 0.02) {
      const pts = D.sample(FAST, 6);
      // a road: dark casing, a hot red surface, bright dashes racing along it
      K.trace(c, pts, { col: '#3a0610', width: 15, alpha: 0.8 * fastA });
      K.trace(c, pts, { col: '#ff3a4e', glow: '#ff2a3d', blur: 16, width: 10, alpha: fastA });
      c.save(); c.setLineDash([7, 9]); c.lineDashOffset = -t * 160;
      K.trace(c, pts, { col: '#fff0c0', width: 3, alpha: fastA });
      c.restore();
      // signals racing the short road, one per beat (and one exactly at "threat")
      for (let k = 0; k < 3; k++) {
        const u = K.fract((t - cc.threat) / 0.434 - k / 3);
        const p = D.along(pts, K.ease.out(u));
        K.dot(c, p.x, p.y, 13, '#fff0c0', fastA * (1 - u * 0.4));
      }
    }
    // the long road round the cortex: the slow signal crawls it, reaching the cortex only on "there"
    const slowA = K.smooth(K.seg(t, cc.threat - 0.1, cc.threat + 0.3)) * (1 - 0.6 * calm);
    if (slowA > 0.02 && !isName) {
      const pts = D.sample(SLOW, 6);
      c.save(); c.setLineDash([6, 6]); c.lineDashOffset = -t * 8;
      K.trace(c, pts, { col: '#c4d2ff', width: 4.5, alpha: 0.75 * slowA });
      c.restore();
      const u = K.clamp((t - cc.threat) / (cc.there - cc.threat + 0.25)) * GATE;
      const p = D.along(pts, u);
      K.dot(c, p.x, p.y, 12, '#e8eeff', slowA);
      // the gate at the front of the brain: a barrier that drops shut on "No permission"
      const g = D.along(pts, GATE), shut = K.ease.back(K.seg(t, cc.no - 0.05, cc.no + 0.3));
      if (shut > 0.01) {
        c.save(); c.translate(g.x, g.y); c.rotate(g.ang + Math.PI / 2 - (1 - shut) * 1.2);
        c.fillStyle = '#f4f6ff'; K.rr(c, -22, -5, 44, 10, 5); c.fill();
        c.fillStyle = '#ff3a4e'; for (let k = -2; k <= 1; k += 2) { c.fillRect(-22 + (k + 2) * 11 + 4, -5, 8, 10); }
        c.strokeStyle = '#3a2a6a'; c.lineWidth = 1.5; K.rr(c, -22, -5, 44, 10, 5); c.stroke();
        c.fillStyle = '#3a2a6a'; c.beginPath(); c.arc(-22, 0, 5, 0, TAU); c.fill();
        c.restore();
      }
    }
    // naming: the front of the brain sends a calming (blue) signal down to the amygdala
    if (isName && calm > 0.02) {
      const path = D.sample([[78, -34], [70, -10], [60, 10], [47, 27]], 6);
      K.trace(c, path, { col: '#7fc4ff', glow: '#5fb4ff', blur: 12, width: 5, alpha: K.clamp(calm * 1.5), core: '#e8f6ff' });
      for (const w of cc.words58.concat(cc.words59, cc.words60)) {
        const u = (t - w) / 0.45;
        if (u < 0 || u > 1) continue;
        const p = D.along(path, K.ease.inOut(u));
        K.dot(c, p.x, p.y, 10, '#e8f6ff', 0.9 * (1 - u * 0.3));
      }
    }
  }
  /* sound rings from the front of the head on each spoken word of the naming lines */
  function speech(c, b, cc, J) {
    const t = b.t, words = cc.words58.concat(cc.words59, cc.words60);
    const mx = J.head[0] + 40, my = J.head[1] + 16;
    for (const w of words) {
      const u = (t - w) / 0.9;
      if (u < 0 || u > 1) continue;
      for (let k = 0; k < 2; k++) {
        const v = u - k * 0.18;
        if (v < 0) continue;
        c.strokeStyle = K.rgba(CALM, 0.85 * (1 - v)); c.lineWidth = 4 - 2 * v;
        c.beginPath(); c.arc(mx, my, 10 + 90 * K.ease.out(v), -0.7, 0.7); c.stroke();
      }
    }
  }
})();
