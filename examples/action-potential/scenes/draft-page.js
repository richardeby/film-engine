/* scenes/draft-page.js: "BRAIN'S A DRAFT, NOT A STATUE".
   Verse 3, lines 71-72, one shot of 2 bars (197.56-201.03 s). A night gallery of statues.
     71 "so it ain't too late, at forty, fifty, any age,"
        three stone statues of adults of different ages stand on plinths. "too late": the room warms up;
        "forty", "fifty", "any age": one statue per word floods with colour from the feet up, sheds its stone chips and
        comes alive, learning something (a notebook, a guitar, dumbbell curls), a small spark of growth over each head.
     72 "brain's a draft, not a statue, keep on writin' the page,"
        "brain's": the spotlight finds the stone brain on the tall plinth; "draft": glowing cracks race through it;
        "statue": the stone shell bursts into shards, and inside is a living page: the brain drawn in fresh ink, still
        being drawn by a pen; "keep on writin'": the pen writes on, line after line (loops only, nothing readable).
   On-screen text: none (the words are the skeleton's).

   ALSO HERE: AP.pkgE, the shared helpers: E.rig / E.drawFigure (a flat figure on a joint rig, rounded,
   no facial features), E.ik, E.spline, E.brain (the brain's side outline, lobes and sulci, from explain/pieces/brain.js).
   energy-myth.js, chunk-memory.js and repeat-grow.js read AP.pkgE when they draw; every scene file is loaded before
   the first frame, so the order doesn't matter. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;

  /* ======================================================================================= AP.pkgE (shared) */
  const E = AP.pkgE = AP.pkgE || {};
  const addv = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
  E.addv = addv;
  /* Catmull-Rom through pts; n samples per span */
  E.spline = (pts, closed, n) => {
    const out = [], N = pts.length;
    const get = (i) => (closed ? pts[((i % N) + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
    const spans = closed ? N : N - 1;
    for (let i = 0; i < spans; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    if (!closed) out.push(pts[N - 1].slice());
    return out;
  };
  E.inPoly = (poly, x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  };
  E.path = (ctx, pts, closed = true) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (closed) ctx.closePath(); };
  E.lineTo = (ctx, pts) => { pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  /* two-link IK: the elbow (or knee) between a and b; sign picks the bend side */
  E.ik = (a, b, l1, l2, sign = 1) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], raw = Math.hypot(dx, dy) || 1e-6;
    const d = K.clamp(raw, Math.abs(l1 - l2) + 1e-3, l1 + l2 - 1e-3);
    const ux = dx / raw, uy = dy / raw, along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    return [a[0] + ux * along - uy * h * sign, a[1] + uy * along + ux * h * sign];
  };

  /* ---------- the brain from the left side (front to the LEFT), in brain units: x 0..1 front to back, y down.
     The outline, lobe borders, lobes and sulci are explain/pieces/brain.js's (a standard lateral view). ---------- */
  E.brain = (() => {
    const sp = E.spline;
    const OUT = [[0.000, 0.40], [0.008, 0.28], [0.05, 0.155], [0.15, 0.06], [0.30, 0.005], [0.46, -0.015], [0.62, 0.0], [0.78, 0.065],
      [0.91, 0.175], [0.98, 0.285], [1.0, 0.40], [0.985, 0.47], [0.93, 0.515], [0.82, 0.575], [0.68, 0.635], [0.52, 0.672],
      [0.40, 0.665], [0.325, 0.635], [0.287, 0.592], [0.276, 0.556], [0.24, 0.548], [0.16, 0.546], [0.09, 0.528],
      [0.04, 0.497], [0.01, 0.455]];
    const LF = [[0.262, 0.556], [0.31, 0.522], [0.36, 0.497], [0.43, 0.466], [0.52, 0.422], [0.595, 0.372], [0.63, 0.328], [0.645, 0.29]];
    const CS = [[0.60, -0.10], [0.585, -0.03], [0.565, 0.05], [0.53, 0.14], [0.50, 0.22], [0.47, 0.29], [0.455, 0.34]];
    const J = [0.445, 0.459];
    const PO = [[0.875, -0.10], [0.862, 0.10], [0.83, 0.25], [0.805, 0.37], [0.785, 0.50], [0.775, 0.62], [0.77, 0.95]];
    const TP = [[0.632, 0.325], [0.72, 0.352], [0.805, 0.37]];
    const LFs = sp(LF, false, 8), CSs = sp(CS, false, 8), POs = sp(PO, false, 8);
    const lfFrom = (x0, x1) => LFs.filter((p) => p[0] >= x0 && p[0] <= x1);
    const regions = {
      frontal: [[-0.4, -0.4], [0.60, -0.4], ...CSs, J, ...lfFrom(0, J[0]).reverse(), [0.265, 0.95], [-0.4, 0.95]],
      parietal: [[0.60, -0.4], [0.875, -0.4], ...POs.filter((p) => p[1] <= 0.37), ...TP.slice().reverse(), ...lfFrom(J[0], 0.632).reverse(), J, ...CSs.slice().reverse(), [0.60, -0.4]],
      temporal: [...lfFrom(0, 0.632), ...TP, ...POs.filter((p) => p[1] > 0.37), [0.265, 0.95], [0.262, 0.556]],
      occipital: [[0.875, -0.4], [1.4, -0.4], [1.4, 0.95], ...POs.slice().reverse()],
    };
    const cereb = [];
    for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; cereb.push([0.805 + 0.165 * Math.cos(a) * (1 - 0.08 * Math.sin(a)), 0.655 + 0.112 * Math.sin(a)]); }
    const SULCI = [
      [[0.515, 0.02], [0.49, 0.10], [0.465, 0.18]], [[0.445, 0.22], [0.42, 0.30], [0.405, 0.36]],
      [[0.64, 0.03], [0.615, 0.12], [0.585, 0.20]], [[0.57, 0.24], [0.545, 0.31]],
      [[0.485, 0.11], [0.38, 0.10], [0.26, 0.115], [0.14, 0.16]],
      [[0.445, 0.235], [0.36, 0.25], [0.25, 0.28], [0.13, 0.33]],
      [[0.60, 0.21], [0.68, 0.19], [0.76, 0.20], [0.83, 0.24]],
      [[0.30, 0.575], [0.40, 0.545], [0.50, 0.51], [0.60, 0.455], [0.68, 0.40], [0.71, 0.36]],
      [[0.36, 0.625], [0.48, 0.61], [0.60, 0.575], [0.72, 0.53]],
      [[0.85, 0.36], [0.92, 0.37], [0.975, 0.39]],
      [[0.08, 0.24], [0.16, 0.22]], [[0.05, 0.40], [0.14, 0.425], [0.22, 0.44]],
      [[0.70, 0.08], [0.76, 0.13]], [[0.88, 0.24], [0.95, 0.27]],
    ].map((s) => (s.length > 2 ? sp(s, false, 5) : s));
    return { out: sp(OUT, true, 8), cereb, cs: CSs, lf: LFs, po: POs, sulci: SULCI, regions, J };
  })();
  E.mapPts = (pts, ox, oy, S) => pts.map(([x, y]) => [ox + x * S, oy + y * S]);

  /* ---------- a flat figure on a joint rig (rounded, no facial features). Units: the figure is about 1 unit tall.
     P = {x, y: the hip centre (px); s: px per unit; dir: 1 faces +x, -1 faces -x; view: 'side' | 'front';
          lean: torso tilt (rad, + = forward); head: head tilt (rad, + = chin down / forward);
          arms: [near, far] each [shoulder, elbow] (rad; 0 = hanging, + = swung forward; elbow + bends up/forward)
                or {target: [x, y], sign} (IK to a hand target);
          legs: [near, far] each [hip, knee(, foot)] (hip + = forward; knee + bends the shin back)}
     In the front view, [0] is screen-right and [1] screen-left, and both sides are drawn in full colour. ---------- */
  E.LEN = { torso: 0.29, neck: 0.05, head: 0.078, upper: 0.165, fore: 0.15, thigh: 0.235, shin: 0.235, foot: 0.072 };
  E.THK = { upper: 0.062, fore: 0.05, thigh: 0.088, shin: 0.068, torso: 0.165, hand: 0.034, foot: 0.05, neck: 0.05 };
  E.rig = (P) => {
    const s = P.s, d = P.dir || 1, lean = P.lean || 0, L = E.LEN, front = P.view === 'front';
    const V = (a, l) => [d * Math.sin(a) * l * s, Math.cos(a) * l * s];
    const up = [d * Math.sin(lean), -Math.cos(lean)], side = [-up[1], up[0]];
    const hip = [P.x, P.y], shC = addv(hip, up, L.torso * s), neck = addv(shC, up, L.neck * s);
    const ht = lean + (P.head || 0), hup = [d * Math.sin(ht), -Math.cos(ht)];
    const head = addv(neck, hup, L.head * s * 0.92);
    const sw = (P.sw !== undefined ? P.sw : front ? 0.2 : 0.03) * s / 2, hw = (P.hw !== undefined ? P.hw : front ? 0.11 : 0.025) * s / 2;
    const sh = [addv(shC, side, sw), addv(shC, side, -sw)], hp = [addv(hip, side, hw), addv(hip, side, -hw)];
    const arms = [0, 1].map((i) => {
      const a = (P.arms || [])[i] || [0.1, 0.2];
      if (a.target) {
        const l1 = L.upper * s, l2 = L.fore * s, el = E.ik(sh[i], a.target, l1, l2, a.sign || 1);
        const dx = a.target[0] - el[0], dy = a.target[1] - el[1], m = Math.hypot(dx, dy) || 1;
        return { sh: sh[i], el, hand: [el[0] + dx / m * l2, el[1] + dy / m * l2] };
      }
      const el = addv(sh[i], V(a[0], L.upper));
      return { sh: sh[i], el, hand: addv(el, V(a[0] + a[1], L.fore)) };
    });
    const legs = [0, 1].map((i) => {
      const l = (P.legs || [])[i] || [0, 0];
      const kn = addv(hp[i], V(l[0], L.thigh)), sa = l[0] - l[1], an = addv(kn, V(sa, L.shin));
      const toe = front ? null : addv(an, V(sa + Math.PI / 2 * (l[2] !== undefined ? l[2] : 1), L.foot));
      return { hip: hp[i], knee: kn, ankle: an, toe };
    });
    return { s, d, front, hip, shC, neck, head, hr: L.head * s, sh, hp, arms, legs, up, side, ht };
  };
  /* the height of the lowest ankle below the hip for given legs (to stand a figure on a floor) */
  E.legDrop = (legs, s) => Math.max(...legs.map((l) => (Math.cos(l[0]) * E.LEN.thigh + Math.cos(l[0] - l[1]) * E.LEN.shin) * s)) + E.THK.foot * s * 0.5;
  /* a tapered limb with round ends (filled), plus its rim light on the lit side */
  E.limb = (ctx, a, b, ra, rb, col, rimCol, rimA, lx, ly) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-3, ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(a[0] + nx * ra, a[1] + ny * ra); ctx.lineTo(b[0] + nx * rb, b[1] + ny * rb);
    ctx.arc(b[0], b[1], rb, Math.atan2(ny, nx), Math.atan2(-ny, -nx), true);
    ctx.lineTo(a[0] - nx * ra, a[1] - ny * ra);
    ctx.arc(a[0], a[1], ra, Math.atan2(-ny, -nx), Math.atan2(ny, nx), true);
    ctx.closePath(); ctx.fill();
    if (rimA > 0.01) {
      const sgn = nx * lx + ny * ly >= 0 ? 1 : -1, o = 0.56;
      ctx.save(); ctx.globalAlpha *= rimA; ctx.strokeStyle = rimCol; ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1, (ra + rb) * 0.22);
      ctx.beginPath(); ctx.moveTo(a[0] + sgn * nx * ra * o, a[1] + sgn * ny * ra * o); ctx.lineTo(b[0] + sgn * nx * rb * o, b[1] + sgn * ny * rb * o); ctx.stroke();
      ctx.restore();
    }
  };
  const hairPath = (ctx, style, r, front) => {
    ctx.beginPath();
    if (front) {
      const lift = style === 'short' ? 0.5 : 0.22;
      ctx.arc(0, 0, r * 1.07, Math.PI + lift, TAU - lift, false);
      ctx.quadraticCurveTo(0, -r * (style === 'short' ? 0.95 : 0.6), Math.cos(Math.PI + lift) * r * 1.07, Math.sin(Math.PI + lift) * r * 1.07);
      return;
    }
    const a0 = style === 'short' ? -1.2 : -0.6, a1 = style === 'short' ? -Math.PI - 0.5 : -Math.PI - 0.8;
    ctx.arc(0, 0, r * 1.07, a0, a1, true);
    ctx.quadraticCurveTo(style === 'short' ? -r * 0.35 : -r * 0.05, style === 'short' ? -r * 0.45 : -r * 0.08, Math.cos(a0) * r * 1.07, Math.sin(a0) * r * 1.07);
  };
  /* draw a rigged figure. look = {shirt, fore, pants, skin, shoe, hair, hairStyle, rim, lx, ly, alpha}
     hooks: back(ctx, R) after the far limbs, mid(ctx, R) before the near arm, front(ctx, R) last */
  E.drawFigure = (ctx, R, look, hooks = {}) => {
    const s = R.s, T = E.THK, lx = look.lx !== undefined ? look.lx : -0.6, ly = look.ly !== undefined ? look.ly : -0.8;
    const rimC = look.rim || '#fff1c9', dark = (c, k) => K.mixHex(c, '#140a30', k);
    ctx.save();
    if (look.alpha !== undefined) ctx.globalAlpha *= look.alpha;
    const leg = (L, far) => {
      const pc = far ? dark(look.pants, 0.3) : look.pants, ra = far ? 0 : 0.5;
      E.limb(ctx, L.hip, L.knee, T.thigh * s / 2, T.thigh * s * 0.42, pc, rimC, ra, lx, ly);
      E.limb(ctx, L.knee, L.ankle, T.shin * s * 0.46, T.shin * s * 0.36, pc, rimC, ra, lx, ly);
      const sc = far ? dark(look.shoe, 0.25) : look.shoe;
      if (R.front) E.limb(ctx, [L.ankle[0] - 0.014 * s, L.ankle[1] + 0.018 * s], [L.ankle[0] + 0.014 * s, L.ankle[1] + 0.018 * s], T.foot * s / 2, T.foot * s / 2, sc, rimC, 0, lx, ly);
      else E.limb(ctx, L.ankle, L.toe, T.foot * s * 0.5, T.foot * s * 0.42, sc, rimC, far ? 0 : 0.35, lx, ly);
    };
    const arm = (A, far) => {
      const sc = far ? dark(look.shirt, 0.3) : look.shirt, fc = far ? dark(look.fore || look.shirt, 0.3) : (look.fore || look.shirt), ra = far ? 0 : 0.55;
      E.limb(ctx, A.sh, A.el, T.upper * s / 2, T.upper * s * 0.44, sc, rimC, ra, lx, ly);
      E.limb(ctx, A.el, A.hand, T.fore * s * 0.48, T.fore * s * 0.38, fc, rimC, ra, lx, ly);
      ctx.fillStyle = far ? dark(look.skin, 0.25) : look.skin;
      ctx.beginPath(); ctx.arc(A.hand[0], A.hand[1], T.hand * s, 0, TAU); ctx.fill();
    };
    const torso = () => {
      const w = T.torso * s;
      if (R.front) {
        // hips (pants) then a rounded, tapered shirt
        E.limb(ctx, R.hp[1], R.hp[0], T.thigh * s * 0.55, T.thigh * s * 0.55, look.pants, rimC, 0, lx, ly);
        const a = addv(addv(R.sh[1], R.up, 0.02 * s), R.side, -0.01 * s), b2 = addv(addv(R.sh[0], R.up, 0.02 * s), R.side, 0.01 * s);
        const c2 = addv(addv(R.hp[0], R.side, 0.03 * s), R.up, 0.03 * s), d2 = addv(addv(R.hp[1], R.side, -0.03 * s), R.up, 0.03 * s);
        ctx.fillStyle = K.lin(ctx, R.shC[0] - w, 0, R.shC[0] + w, 0, [[0, look.shirt], [1, dark(look.shirt, 0.18)]]);
        ctx.strokeStyle = ctx.fillStyle; ctx.lineJoin = 'round'; ctx.lineWidth = 0.06 * s;
        E.path(ctx, [a, b2, c2, d2]); ctx.fill(); ctx.stroke();
        ctx.save(); E.path(ctx, [a, b2, c2, d2]); ctx.clip();
        ctx.globalAlpha *= 0.5; ctx.strokeStyle = rimC; ctx.lineWidth = 0.035 * s;
        const rs = lx < 0 ? [a, d2] : [b2, c2];
        ctx.beginPath(); ctx.moveTo(rs[0][0], rs[0][1]); ctx.lineTo(rs[1][0], rs[1][1]); ctx.stroke();
        ctx.restore();
      } else {
        E.limb(ctx, R.hip, addv(R.hip, R.up, 0.05 * s), w * 0.47, w * 0.47, look.pants, rimC, 0, lx, ly);
        const mid = addv(R.hip, R.up, 0.15 * s);
        E.limb(ctx, addv(R.hip, R.up, 0.06 * s), mid, w * 0.45, w * 0.5, look.shirt, rimC, 0.5, lx, ly);
        E.limb(ctx, mid, addv(R.shC, R.up, -0.012 * s), w * 0.5, w * 0.44, look.shirt, rimC, 0.5, lx, ly);
      }
    };
    const head = () => {
      const hr = R.hr, hx = R.head[0], hy = R.head[1];
      E.limb(ctx, R.shC, R.neck, T.neck * s * 0.5, T.neck * s * 0.45, dark(look.skin, 0.15), rimC, 0, lx, ly);
      ctx.fillStyle = K.rad(ctx, hx + lx * hr * 0.4, hy + ly * hr * 0.4, hr * 0.1, hr * 1.15, [[0, K.mixHex(look.skin, '#ffffff', 0.22)], [1, look.skin]]);
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, TAU); ctx.fill();
      if (look.hairStyle !== 'none') {
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(R.d * (R.ht || 0)); ctx.scale(R.d, 1);
        hairPath(ctx, look.hairStyle || 'crop', hr, R.front);
        ctx.fillStyle = look.hair || '#2a1830'; ctx.fill();
        if (look.hairStyle === 'bun') { ctx.beginPath(); if (R.front) ctx.arc(0, -hr * 1.08, hr * 0.42, 0, TAU); else ctx.arc(-hr * 0.62, -hr * 0.82, hr * 0.44, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
      ctx.save(); ctx.globalAlpha *= 0.6; ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(1, hr * 0.16); ctx.lineCap = 'round';
      const la = Math.atan2(ly, lx);
      ctx.beginPath(); ctx.arc(hx, hy, hr * 0.88, la - 0.75, la + 0.75); ctx.stroke(); ctx.restore();
    };
    if (R.front) {
      leg(R.legs[1], false); leg(R.legs[0], false);
      if (hooks.back) hooks.back(ctx, R);
      torso(); head();
      if (hooks.mid) hooks.mid(ctx, R);
      arm(R.arms[1], false); arm(R.arms[0], false);
    } else {
      leg(R.legs[1], true); arm(R.arms[1], true);
      if (hooks.back) hooks.back(ctx, R);
      torso(); leg(R.legs[0], false); head();
      if (hooks.mid) hooks.mid(ctx, R);
      arm(R.arms[0], false);
    }
    if (hooks.front) hooks.front(ctx, R);
    ctx.restore();
  };
  /* a modern night skyline (flat roofs only): a constant list of buildings for a seed, then drawn with lit windows */
  E.skyline = (seed, x0, x1, base, hMin, hMax, wMin, wMax) => {
    const r = K.rng(seed), out = [];
    let x = x0;
    while (x < x1) {
      const w = wMin + r() * (wMax - wMin), h = hMin + r() * (hMax - hMin);
      out.push({ x, w, h, top: base - h, roof: r() < 0.35 ? 1 : 0, seed: Math.floor(r() * 1e6) });
      x += w + 2 + r() * 6;
    }
    return { list: out, base };
  };
  E.drawSkyline = (ctx, S, col, winCol, t, lit = 0.35, winA = 1, rimCol) => {
    const ga = ctx.globalAlpha;
    for (const bd of S.list) {
      ctx.fillStyle = col; ctx.fillRect(bd.x, bd.top, bd.w, S.base - bd.top + 2);
      if (bd.roof) ctx.fillRect(bd.x + bd.w * 0.2, bd.top - 6, bd.w * 0.3, 6);   // a rooftop box (flat)
      if (rimCol) { ctx.fillStyle = rimCol; ctx.fillRect(bd.x, bd.top, bd.w, 1.5); }
      if (winA <= 0.01) continue;
      ctx.fillStyle = winCol;
      let k = 0;
      for (let yy = bd.top + 7; yy < S.base - 8; yy += 11) {
        for (let xx = bd.x + 4; xx < bd.x + bd.w - 6; xx += 8) {
          k++;
          const hsh = K.hash(bd.seed + k, 7);
          if (hsh > lit) continue;
          ctx.globalAlpha = ga * winA * (0.55 + 0.45 * K.hash(bd.seed + k, Math.floor(t * 0.7 + hsh * 9)));
          ctx.fillRect(xx, yy, 4, 5);
        }
      }
      ctx.globalAlpha = ga;
    }
  };

  /* ======================================================================================= the scene: draft-page */
  let C = null;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    too: onFrame(b.cue(71, 'too')), forty: onFrame(b.cue(71, 'forty')), fifty: onFrame(b.cue(71, 'fifty')),
    any: onFrame(b.cue(71, 'any')),
    brain: onFrame(b.cue(72, "brain's")), draft: onFrame(b.cue(72, 'draft')), statue: onFrame(b.cue(72, 'statue')),
    keep: onFrame(b.cue(72, 'keep')), writ: onFrame(b.cue(72, "writin'")),
  });

  const FLOOR = 452, PLINTH = 436, FS = 218;          // the floor line, the plinths' top, a figure's scale (px per unit)
  const STONE = { shirt: '#b3aad6', fore: '#b3aad6', pants: '#978dc0', skin: '#c3bbe2', shoe: '#867cb0', hair: '#a59cc9', rim: '#f3efff' };
  /* the three learners: 40s, 50s, any age (70s), each alive on their sung word */
  const FIG = [
    { x: 150, cue: 'forty', act: 'write', look: { shirt: '#ff6f91', fore: '#c98a64', pants: '#3a2f7a', skin: '#c98a64', shoe: '#1c1040', hair: '#2b1830', hairStyle: 'crop' }, spark: '#ff9fbf' },
    { x: 336, cue: 'fifty', act: 'guitar', look: { shirt: '#38c2ff', fore: '#38c2ff', pants: '#5b2a6e', skin: '#8f5c43', shoe: '#2a1838', hair: '#b4aec8', hairStyle: 'bun' }, spark: '#9fe6ff' },
    { x: 522, cue: 'any', act: 'lift', look: { shirt: '#ffb24d', fore: '#e2b48e', pants: '#2d4f8f', skin: '#e2b48e', shoe: '#2a1838', hair: '#f6f2ff', hairStyle: 'short' }, spark: '#ffe08a' },
  ];

  /* the pose of each learner: a base pose plus its activity, scaled by amp (0 while it is stone) */
  function poseOf(f, t, amp, bp, kick) {
    const P = { s: FS, dir: 1, view: 'side' };
    const nod = 0.07 * amp * kick, bounce = 2.2 * amp * kick;
    if (f.act === 'write') {
      const sc = Math.sin(TAU * 5.5 * t), sc2 = Math.sin(TAU * 5.5 * t + 1.3);
      Object.assign(P, { lean: 0.07, head: 0.32 + nod, legs: [[0.05, 0.07], [-0.07, 0.04]],
        arms: [[0.34 + 0.06 * amp * sc, 1.72 + 0.14 * amp * sc2], [0.62, 1.42]] });
    } else if (f.act === 'guitar') {
      const strum = Math.sin(Math.PI * 2 * bp);       // down and up once per beat
      Object.assign(P, { lean: -0.04, head: 0.16 + 1.6 * nod, legs: [[0.12, 0.26 + 0.12 * amp * kick], [-0.05, 0.04]],
        arms: [[0.1 + 0.05 * amp * strum, 1.42 + 0.24 * amp * strum], [1.02, 0.42]] });
    } else {
      // alternating dumbbell curls: the near arm up on even beats, the far arm on odd beats
      const curl = (ph) => 0.5 - 0.5 * Math.cos(Math.PI * ph);
      const near = curl(bp), far = curl(bp + 1);
      Object.assign(P, { lean: 0.0, head: 0.04 + nod, legs: [[0.06, 0.12], [-0.06, 0.1]],
        arms: [[0.06 + 0.16 * amp * near, 0.14 + 2.15 * amp * near], [0.03 + 0.16 * amp * far, 0.14 + 2.15 * amp * far]] });
    }
    P.x = f.x;
    P.y = PLINTH - E.legDrop(P.legs, FS) + bounce;
    return P;
  }

  /* ---------------------------------------------------------------- the room */
  let SKY = null;
  function room(ctx, b, c) {
    const t = b.t;
    const warm = K.smooth(K.seg(t, c.too - 0.1, c.forty));        // the room warms up as "too late" is sung
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, FLOOR, [[0, '#1d1145'], [0.55, K.mix('#33215f', '#3c2366', warm)], [1, K.mix('#4a338a', '#5a3a8e', warm)]]);
    ctx.fillRect(0, 0, W, FLOOR);
    // wall panels: wide soft bands with lit edges (a modern gallery wall)
    for (let i = 0; i < 6; i++) {
      const x = -40 + i * 230;
      ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(x, 0, 120, FLOOR);
      ctx.fillStyle = 'rgba(190,160,255,0.06)'; ctx.fillRect(x + 118, 0, 2, FLOOR);
    }
    // the floor: polished, catching the light
    ctx.fillStyle = K.lin(ctx, 0, FLOOR, 0, H, [[0, '#3f2878'], [0.25, '#2c1a5c'], [1, '#140a32']]);
    ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.fillStyle = '#6a4fb0'; ctx.fillRect(0, FLOOR - 4, W, 4);
    ctx.fillStyle = 'rgba(255,240,220,0.18)'; ctx.fillRect(0, FLOOR - 4, W, 1.5);
    // the window: night sky, a moon, a modern skyline (flat roofs), drifting clouds
    const wx = 616, wy = 46, ww = 196, wh = 290;
    ctx.save(); K.rr(ctx, wx, wy, ww, wh, 10); ctx.clip();
    ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, '#0e1748'], [0.65, '#283f92'], [1, '#5a58bd']]);
    ctx.fillRect(wx, wy, ww, wh);
    for (let i = 0; i < 16; i++) K.dot(ctx, wx + K.hash(i, 3) * ww, wy + K.hash(i, 4) * wh * 0.5, 1.6 + 1.4 * K.hash(i, 5), '#ffffff', 0.45 + 0.4 * Math.sin(t * (1.4 + 2 * K.hash(i, 6)) + i));
    K.glow(ctx, wx + 140, wy + 64, 70, '#fff1c9', 0.35);
    ctx.fillStyle = '#fff1c9'; ctx.beginPath(); ctx.arc(wx + 140, wy + 64, 22, 0, TAU); ctx.fill();
    ctx.fillStyle = '#25387e'; ctx.beginPath(); ctx.arc(wx + 151, wy + 56, 19, 0, TAU); ctx.fill();
    for (let i = 0; i < 3; i++) {
      const cx = wx - 60 + K.fract(0.03 * t + i * 0.37) * (ww + 120), cy = wy + 40 + i * 46;
      ctx.fillStyle = 'rgba(180,170,255,0.16)'; K.rr(ctx, cx, cy, 70 + 20 * i, 13, 7); ctx.fill();
    }
    if (!SKY) SKY = [E.skyline(41, wx - 6, wx + ww + 6, wy + wh, 60, 170, 22, 46), E.skyline(42, wx - 10, wx + ww + 10, wy + wh, 30, 100, 26, 52)];
    E.drawSkyline(ctx, SKY[0], '#223a86', '#ffd27a', t, 0.3, 0.8);
    E.drawSkyline(ctx, SKY[1], '#14205a', '#ffcf86', t, 0.35, 1, 'rgba(160,190,255,0.5)');
    ctx.restore();
    ctx.strokeStyle = '#1a0f3c'; ctx.lineWidth = 12; K.rr(ctx, wx, wy, ww, wh, 10); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.strokeStyle = 'rgba(190,200,255,0.35)'; ctx.lineWidth = 2; K.rr(ctx, wx + 5, wy + 5, ww - 10, wh - 10, 7); ctx.stroke();
    // moonlight through the window onto the floor
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    K.poly(ctx, [[wx, wy + wh], [wx + ww, wy + wh], [wx + ww - 150, FLOOR + 160], [wx - 260, FLOOR + 160]]);
    ctx.fillStyle = K.lin(ctx, 0, wy + wh, 0, FLOOR + 160, [[0, 'rgba(127,170,255,0.16)'], [1, 'rgba(127,170,255,0)']]); ctx.fill();
    ctx.restore();
  }
  /* a spotlight cone from the ceiling; on = 0..1 */
  function spot(ctx, cx, y1, w0, w1, col, a) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    K.poly(ctx, [[cx - w0 / 2, -20], [cx + w0 / 2, -20], [cx + w1 / 2, y1], [cx - w1 / 2, y1]]);
    ctx.fillStyle = K.lin(ctx, 0, -20, 0, y1, [[0, K.rgba(col, 0.32 * a)], [1, K.rgba(col, 0.1 * a)]]); ctx.fill();
    ctx.fillStyle = K.rad(ctx, cx, y1, 0, w1 * 0.75, [[0, K.rgba(col, 0.45 * a)], [1, K.rgba(col, 0)]]);
    ctx.fillRect(cx - w1, y1 - w1 * 0.75, 2 * w1, w1 * 1.5);
    ctx.restore();
  }
  function plinth(ctx, x, w, top, lit) {
    ctx.fillStyle = K.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#6c5fa3'], [0.5, K.mix('#8a7dc2', '#a596d8', lit)], [1, '#4c4182']]);
    ctx.fillRect(x - w / 2, top + 12, w, H - top);
    ctx.fillStyle = K.mix('#b6abe0', '#e6dcff', lit); K.rr(ctx, x - w / 2 - 8, top, w + 16, 14, 4); ctx.fill();
    ctx.fillStyle = 'rgba(30,12,70,0.35)'; ctx.fillRect(x - w / 2, top + 14, w, 8);
  }

  /* ---------------------------------------------------------------- the learners */
  function drawLearner(ctx, b, c, f, i) {
    const t = b.t, at = c[f.cue], amp = K.smooth(K.seg(t, at, at + 0.22));
    const bp = b.beat.i + b.beat.phase;
    const P = poseOf(f, t, amp, bp, b.beat.kick);
    const R = E.rig(P);
    const props = (look) => ({
      back: (cx, R2) => {
        if (f.act === 'lift') dumbbell(cx, R2.arms[1].hand, FS, look === STONE ? STONE.shoe : '#4b4f9a', true);
      },
      mid: (cx, R2) => {
        if (f.act === 'write') notebook(cx, R2, t, look === STONE ? null : at);
        if (f.act === 'guitar') guitar(cx, R2, look === STONE);
      },
      front: (cx, R2) => {
        if (f.act === 'lift') dumbbell(cx, R2.arms[0].hand, FS, look === STONE ? STONE.shoe : '#5a5fb4', false);
      },
    });
    const top = R.head[1] - R.hr * 1.3, bot = PLINTH + 6;
    const wipe = K.ease.inOut(K.seg(t, at, at + 0.2));
    if (wipe < 1) E.drawFigure(ctx, R, Object.assign({}, STONE, { hairStyle: f.look.hairStyle, lx: -0.5, ly: -0.85 }), props(STONE));
    if (wipe > 0) {
      ctx.save();
      const yw = K.lerp(bot, top - 10, wipe);
      ctx.beginPath(); ctx.rect(f.x - 160, yw, 320, bot - yw + 4); ctx.clip();
      E.drawFigure(ctx, R, Object.assign({ rim: '#fff1c9', lx: 0.55, ly: -0.8 }, f.look), props(f.look));
      ctx.restore();
      // the bright edge of the colour as it climbs
      if (wipe < 1) K.glow(ctx, f.x, yw, 60, '#fff1c9', 0.6 * (1 - wipe));
    }
    // stone chips flying off as it wakes (a burst on its word)
    const s = t - at;
    if (s >= 0 && s < 0.7) {
      const r = K.rng(300 + i * 17);
      for (let k = 0; k < 9; k++) {
        const ang = -Math.PI * (0.15 + 0.7 * r()), sp = 140 + 160 * r(), y0 = K.lerp(bot, top, r());
        const x = f.x + (r() - 0.5) * 40 + Math.cos(ang) * sp * s * (r() < 0.5 ? -1 : 1), y = y0 + Math.sin(ang) * sp * s + 700 * s * s;
        const a = 1 - s / 0.7, sz = 3 + 4 * r();
        ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 6 + s * 9); ctx.globalAlpha = a;
        ctx.fillStyle = '#d8d0f4'; ctx.fillRect(-sz / 2, -sz / 2, sz, sz * 0.7); ctx.restore();
      }
      K.glow(ctx, f.x, (top + bot) / 2, 150, f.spark, 0.5 * Math.exp(-s / 0.25));
    }
    // a spark of growth over the head: a few new branches with glowing tips, pulsing on the beat
    if (amp > 0.01) {
      const hx = R.head[0] + 4 * Math.sin(t * 1.7 + i), hy = R.head[1] - R.hr * 3.1 - 3 * Math.sin(t * 2.3 + i * 2), g = K.ease.out(K.seg(t, at + 0.05, at + 0.45));
      ctx.save(); ctx.globalAlpha = amp; ctx.lineCap = 'round';
      K.glow(ctx, hx, hy, 34 + 10 * b.beat.kick, f.spark, 0.35);
      for (let k = 0; k < 5; k++) {
        const ang = -Math.PI / 2 + k * TAU / 5 + 0.25 * Math.sin(t * 1.9 + k * 1.3), len = (12 + 5 * (k % 2)) * g * (1 + 0.15 * b.beat.kick);
        const ex = hx + Math.cos(ang) * len, ey = hy + Math.sin(ang) * len;
        ctx.strokeStyle = K.rgba(f.spark, 0.9); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke();
        K.dot(ctx, ex, ey, 4.5 + 2.5 * b.beat.kick, f.spark, 0.95);
      }
      ctx.fillStyle = f.spark; ctx.beginPath(); ctx.arc(hx, hy, 4.5, 0, TAU); ctx.fill();
      K.dot(ctx, hx, hy, 7, '#ffffff', 0.85);
      ctx.restore();
    }
  }
  function notebook(ctx, R, t, at) {
    const h = R.arms[1].hand, s = FS;
    ctx.save(); ctx.translate(h[0] + 0.02 * s, h[1] - 0.03 * s); ctx.rotate(-0.55);
    const pw = 0.12 * s, ph = 0.15 * s;
    ctx.fillStyle = at === null ? '#8d83b8' : '#4a2f8a'; K.rr(ctx, -pw - 3, -ph / 2 - 3, 2 * pw + 6, ph + 6, 4); ctx.fill();
    ctx.fillStyle = at === null ? '#cfc8ea' : '#fff4dc';
    K.rr(ctx, -pw, -ph / 2, pw - 1, ph, 3); ctx.fill(); K.rr(ctx, 1, -ph / 2, pw - 1, ph, 3); ctx.fill();
    if (at !== null) {
      // loops of writing appear, line by line (unreadable)
      const prog = K.clamp((t - at) / 1.6);
      ctx.strokeStyle = '#7a4fd0'; ctx.lineWidth = 1.3; ctx.lineJoin = 'round';
      for (let row = 0; row < 5; row++) {
        const p = K.clamp(prog * 5 - row); if (p <= 0) break;
        const side = row < 3 ? -1 : 1, y0 = -ph / 2 + 7 + (row % 3) * 9, x0 = side < 0 ? -pw + 4 : 5, len = (pw - 9) * p;
        ctx.beginPath();
        for (let k = 0; k <= len; k += 1) { const x = x0 + k, y = y0 - 1.8 * Math.abs(Math.sin(k * 0.55 + row)); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function guitar(ctx, R, stone) {
    const s = FS, bx = R.hip[0] + 0.07 * s, by = R.hip[1] - 0.075 * s, hand = R.arms[1].hand;
    const ang = Math.atan2(hand[1] - by, hand[0] - bx), len = Math.hypot(hand[0] - bx, hand[1] - by) + 0.06 * s;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(ang);
    ctx.fillStyle = stone ? '#8277ad' : '#4a1f38'; K.rr(ctx, 0, -0.018 * s, len, 0.036 * s, 3); ctx.fill();
    ctx.fillStyle = stone ? '#8277ad' : '#2a1020'; K.rr(ctx, len - 0.05 * s, -0.026 * s, 0.07 * s, 0.052 * s, 4); ctx.fill();
    ctx.fillStyle = stone ? '#b1a7da' : K.lin(ctx, -0.1 * s, -0.08 * s, 0.1 * s, 0.08 * s, [[0, '#ffd08a'], [0.6, '#ff9a4d'], [1, '#d4602e']]);
    ctx.beginPath(); ctx.ellipse(-0.035 * s, 0, 0.085 * s, 0.075 * s, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0.05 * s, 0, 0.06 * s, 0.056 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = stone ? '#6c6198' : '#2a1020'; ctx.beginPath(); ctx.arc(0.02 * s, 0, 0.022 * s, 0, TAU); ctx.fill();
    if (!stone) { ctx.strokeStyle = 'rgba(255,240,210,0.7)'; ctx.lineWidth = 0.8; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(-0.07 * s, k * 3); ctx.lineTo(len, k * 2); ctx.stroke(); } }
    ctx.restore();
    // the fretting hand sits on the neck
    ctx.fillStyle = stone ? STONE.skin : '#7a4c38'; ctx.beginPath(); ctx.arc(hand[0], hand[1], E.THK.hand * s, 0, TAU); ctx.fill();
  }
  function dumbbell(ctx, h, s, col, far) {
    const r = 0.046 * s;
    ctx.fillStyle = far ? K.mixHex(col, '#140a30', 0.3) : col; ctx.beginPath(); ctx.arc(h[0], h[1], r, 0, TAU); ctx.fill();
    ctx.strokeStyle = far ? 'rgba(160,190,255,0.35)' : 'rgba(170,210,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(h[0], h[1], r * 0.62, 0, TAU); ctx.stroke();
  }

  /* ---------------------------------------------------------------- the stone brain, its cracks, its shards, the page */
  const BS = 300, BX = 838, BY = 140;                 // the statue brain: px per brain unit, origin
  let G = null;
  const geo = () => G || (G = (() => {
    const B = E.brain, m = (p) => E.mapPts(p, BX, BY, BS);
    // cracks: a jittered grid over the brain; its inner edges are the cracks, its cells the shards
    const nx = 6, ny = 4, x0 = -0.04, x1 = 1.04, y0 = -0.06, y1 = 0.8, r = K.rng(77), diag = [];
    const V = [];
    for (let j = 0; j <= ny; j++) {
      V.push([]);
      for (let i = 0; i <= nx; i++) {
        const inner = i > 0 && i < nx && j > 0 && j < ny;
        V[j].push([BX + (x0 + (x1 - x0) * i / nx + (inner ? (r() - 0.5) * 0.14 : 0)) * BS, BY + (y0 + (y1 - y0) * j / ny + (inner ? (r() - 0.5) * 0.16 : 0)) * BS]);
      }
    }
    const org = [BX + 0.47 * BS, BY + 0.02 * BS], edges = [];
    const jag = (a, z, seed) => {
      const rr = K.rng(seed), pts = [a], dx = z[0] - a[0], dy = z[1] - a[1], L = Math.hypot(dx, dy), ux = -dy / L, uy = dx / L;
      for (let k = 1; k < 4; k++) { const o = (rr() - 0.5) * 14; pts.push([a[0] + dx * k / 4 + ux * o, a[1] + dy * k / 4 + uy * o]); }
      pts.push(z); return pts;
    };
    const addE = (a, z, seed) => {
      const da = Math.hypot(a[0] - org[0], a[1] - org[1]), dz = Math.hypot(z[0] - org[0], z[1] - org[1]);
      const pts = da <= dz ? jag(a, z, seed) : jag(z, a, seed);
      edges.push({ pts, delay: Math.min(da, dz) / 900 });
    };
    for (let j = 1; j < ny; j++) for (let i = 0; i < nx; i++) addE(V[j][i], V[j][i + 1], 500 + j * 10 + i);
    for (let i = 1; i < nx; i++) for (let j = 0; j < ny; j++) addE(V[j][i], V[j + 1][i], 700 + j * 10 + i);
    const shards = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const A = V[j][i], B = V[j][i + 1], Cc = V[j + 1][i + 1], D = V[j + 1][i], flip = K.hash(j * nx + i, 9) < 0.5;
      // each cell breaks along one diagonal into two triangles (the diagonal is a crack too)
      if (flip) addE(A, Cc, 900 + j * 10 + i); else addE(B, D, 900 + j * 10 + i);
      const tris = flip ? [[A, B, Cc], [A, Cc, D]] : [[A, B, D], [B, Cc, D]];
      tris.forEach((poly, q) => {
        const cx = poly.reduce((s, p) => s + p[0], 0) / 3, cy = poly.reduce((s, p) => s + p[1], 0) / 3;
        const k = (j * nx + i) * 2 + q, ang = Math.atan2(cy - (BY + 0.36 * BS), cx - (BX + 0.5 * BS));
        shards.push({ poly, cx, cy, vx: Math.cos(ang) * (260 + 280 * K.hash(k, 1)), vy: Math.sin(ang) * (160 + 200 * K.hash(k, 2)) - 300, w: (K.hash(k, 3) - 0.5) * 16 });
      });
    }
    return { out: m(B.out), cereb: m(B.cereb), cs: m(B.cs), lf: m(B.lf), po: m(B.po), sulci: B.sulci.map(m), edges, shards,
      sketch: B.out, sketchCereb: B.cereb, sketchSulci: B.sulci };
  })());
  function brainPath(ctx, g) { ctx.beginPath(); for (const poly of [g.cereb, g.out]) { E.lineTo(ctx, poly); ctx.closePath(); } }
  function stoneBrain(ctx, g, lit) {
    ctx.fillStyle = K.lin(ctx, BX, BY + 0.5 * BS, BX, BY + 0.78 * BS, [[0, '#9a90c6'], [1, '#6c6298']]);
    E.path(ctx, g.cereb); ctx.fill();
    ctx.save(); E.path(ctx, g.cereb); ctx.clip();
    ctx.strokeStyle = 'rgba(60,40,110,0.45)'; ctx.lineWidth = 3;
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(BX + 0.805 * BS, BY + (0.6 + k * 0.035) * BS, 0.16 * BS, 0.05 * BS, 0, 0.1, Math.PI - 0.1); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = K.lin(ctx, BX + 0.1 * BS, BY, BX + 0.85 * BS, BY + 0.7 * BS, [[0, K.mix('#d7cff0', '#f4efff', lit)], [0.5, K.mix('#ada3d4', '#c9bfe8', lit)], [1, '#7a70a8']]);
    E.path(ctx, g.out); ctx.fill();
    ctx.save(); E.path(ctx, g.out); ctx.clip();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of [g.cs, g.lf, ...g.sulci]) {
      ctx.strokeStyle = 'rgba(70,52,130,0.62)'; ctx.lineWidth = 5; ctx.beginPath(); E.lineTo(ctx, s); ctx.stroke();
      ctx.save(); ctx.translate(0, 2.4); ctx.strokeStyle = 'rgba(250,246,255,0.45)'; ctx.lineWidth = 1.6; ctx.beginPath(); E.lineTo(ctx, s); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle = K.rad(ctx, BX + 0.4 * BS, BY + 0.05 * BS, 0, 0.5 * BS, [[0, K.rgba('#ffffff', 0.18 + 0.3 * lit)], [1, 'rgba(255,255,255,0)']]);
    ctx.fillRect(BX - 20, BY - 20, BS + 40, BS * 0.8);
    ctx.restore();
    ctx.strokeStyle = K.rgba('#f6f0ff', 0.5 + 0.3 * lit); ctx.lineWidth = 2.4; E.path(ctx, g.out); ctx.stroke();
  }
  function cracks(ctx, g, b, c) {
    const s = b.t - c.draft;
    if (s < 0) return;
    ctx.save(); brainPath(ctx, g); ctx.clip();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const heat = 0.75 + 0.25 * K.seg(b.t, c.draft, c.statue) + 0.2 * b.beat.kick;
    for (const e of g.edges) {
      const p = K.clamp((s - e.delay) / 0.07);
      if (p <= 0) continue;
      const n = e.pts.length - 1, upto = p * n, pts = [];
      for (let k = 0; k <= Math.floor(upto); k++) pts.push(e.pts[k]);
      if (upto < n) { const k = Math.floor(upto), f = upto - k; pts.push([K.lerp(e.pts[k][0], e.pts[k + 1][0], f), K.lerp(e.pts[k][1], e.pts[k + 1][1], f)]); }
      ctx.globalAlpha = 0.45 * heat; ctx.strokeStyle = '#ffb26b'; ctx.lineWidth = 9; ctx.beginPath(); E.lineTo(ctx, pts); ctx.stroke();
      ctx.globalAlpha = heat; ctx.strokeStyle = '#fff1c9'; ctx.lineWidth = 2.6; ctx.beginPath(); E.lineTo(ctx, pts); ctx.stroke();
    }
    ctx.restore();
    K.glow(ctx, BX + 0.47 * BS, BY + 0.3 * BS, 200, '#ffb26b', 0.3 * heat * K.seg(s, 0, 0.3));
  }
  function shards(ctx, g, b, c) {
    const s = b.t - c.statue;
    for (const sh of g.shards) {
      const a = 1 - K.seg(s, 0.16, 0.55);
      if (a <= 0.01) continue;
      const dx = sh.vx * s, dy = sh.vy * s + 1100 * s * s, rot = sh.w * s, sc = 1 - 0.3 * K.seg(s, 0, 0.55);
      ctx.save(); ctx.globalAlpha = a;
      ctx.translate(sh.cx + dx, sh.cy + dy); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-sh.cx, -sh.cy);
      E.path(ctx, sh.poly); ctx.clip();
      stoneBrain(ctx, g, 1);
      // the broken edge glows for a moment (only where there was stone)
      brainPath(ctx, g); ctx.clip();
      ctx.strokeStyle = K.rgba('#fff1c9', 0.95 * (1 - K.seg(s, 0, 0.3))); ctx.lineWidth = 5; E.path(ctx, sh.poly); ctx.stroke();
      ctx.restore();
    }
  }
  /* the living page: the brain drawn in fresh ink, still being drawn; then rows of writing (loops, unreadable) */
  function livingPage(ctx, b, c, g) {
    const t = b.t, s = t - c.statue;
    if (s < -0.02) return;
    const pin = K.ease.back(K.seg(s, 0, 0.25), 1.8), cx = BX + 0.52 * BS, cy = 252 + 5 * Math.sin(t * 1.9);
    const pw = 330, ph = 250;
    // the light behind it, breathing on the beat
    K.glow(ctx, cx, cy, 300 + 40 * b.hit, '#ffb26b', (0.55 + 0.25 * b.beat.kick) * K.seg(s, 0, 0.2));
    K.glow(ctx, cx, cy, 200, '#b07cff', 0.4 * K.seg(s, 0, 0.2));
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(-0.06 + 0.02 * Math.sin(t * 1.3)); ctx.scale(0.62 + 0.38 * pin, 0.62 + 0.38 * pin);
    ctx.globalAlpha = K.seg(s, 0, 0.1);
    // the sheet: shadow, paper, a turned corner
    ctx.fillStyle = 'rgba(20,6,50,0.4)'; K.rr(ctx, -pw / 2 + 10, -ph / 2 + 14, pw, ph, 10); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, -ph / 2, 0, ph / 2, [[0, '#fffaf0'], [1, '#f6e6ff']]);
    ctx.beginPath(); ctx.moveTo(-pw / 2 + 10, -ph / 2); ctx.lineTo(pw / 2 - 10, -ph / 2); ctx.quadraticCurveTo(pw / 2, -ph / 2, pw / 2, -ph / 2 + 10);
    ctx.lineTo(pw / 2, ph / 2 - 34); ctx.lineTo(pw / 2 - 34, ph / 2); ctx.lineTo(-pw / 2 + 10, ph / 2); ctx.quadraticCurveTo(-pw / 2, ph / 2, -pw / 2, ph / 2 - 10);
    ctx.lineTo(-pw / 2, -ph / 2 + 10); ctx.quadraticCurveTo(-pw / 2, -ph / 2, -pw / 2 + 10, -ph / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e2c9ff'; K.poly(ctx, [[pw / 2, ph / 2 - 34], [pw / 2 - 30, ph / 2 - 30], [pw / 2 - 34, ph / 2]]); ctx.fill();
    // faint ruled lines
    ctx.strokeStyle = 'rgba(176,124,255,0.18)'; ctx.lineWidth = 1;
    for (let y = -ph / 2 + 30; y < ph / 2 - 10; y += 22) { ctx.beginPath(); ctx.moveTo(-pw / 2 + 16, y); ctx.lineTo(pw / 2 - 16, y); ctx.stroke(); }
    // the brain, drawn in passes: a faint pencil pass, an ink pass, then a warm ink pass while "keep on writin'"
    const S2 = 190, ox = -S2 * 0.5, oy = -ph / 2 + 22;
    const sk = (pts, j) => pts.map(([x, y], k) => [ox + x * S2 + 1.6 * K.noise(k * 0.35, 11 + j), oy + y * S2 + 1.6 * K.noise(k * 0.35, 31 + j)]);
    const passes = [
      { p: K.seg(s, 0.0, 0.45), col: 'rgba(90,56,147,0.45)', w: 1.6, j: 1 },
      { p: K.seg(s, 0.12, 0.6), col: '#5a2fc0', w: 3, j: 2 },
      { p: K.seg(t, c.keep - 0.05, c.keep + 0.4), col: '#ff4f8a', w: 3.4, j: 3 },
    ];
    let pen = null;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    passes.forEach((P, pi) => {
      if (P.p <= 0) return;
      const out = sk(g.sketch, P.j), n = Math.floor(P.p * (out.length - 1));
      ctx.strokeStyle = P.col; ctx.lineWidth = P.w;
      ctx.beginPath(); E.lineTo(ctx, out.slice(0, n + 1)); ctx.stroke();
      if (pi > 0) {
        // the cerebellum and the folds follow the outline
        const q = K.seg(P.p, 0.5, 1);
        if (q > 0) {
          const cb = sk(g.sketchCereb, P.j + 4), m = Math.floor(q * (cb.length - 1));
          ctx.beginPath(); E.lineTo(ctx, cb.slice(0, m + 1)); ctx.stroke();
          g.sketchSulci.forEach((sl, k) => { if (k / g.sketchSulci.length < q) { ctx.lineWidth = P.w * 0.7; ctx.beginPath(); E.lineTo(ctx, sk(sl, P.j + 9 + k)); ctx.stroke(); } });
          ctx.lineWidth = P.w;
        }
      }
      if (P.p < 1) pen = out[n];
    });
    // rows of writing under the drawing: cursive loops, never letters
    const rows = [
      { y: 74, a: c.keep, d: 0.24 }, { y: 96, a: c.keep + 0.16, d: 0.24 }, { y: 118, a: c.writ + 0.02, d: 0.32 },
    ];
    ctx.strokeStyle = '#4a2a9a'; ctx.lineWidth = 2;
    rows.forEach((rw, ri) => {
      const p = K.seg(t, rw.a, rw.a + rw.d);
      if (p <= 0) return;
      const xa = -pw / 2 + 26, xb = pw / 2 - 30, xe = K.lerp(xa, xb, p), rr = K.rng(900 + ri);
      let x = xa, last = null;
      while (x < xe) {
        const wl = 26 + rr() * 40, xw = Math.min(xe, x + wl);
        ctx.beginPath();
        for (let k = 0; x + 1.6 * k <= xw; k++) {
          const px = x + 1.6 * k - 3 * Math.sin(0.8 * k), py = rw.y - 4.5 * (1 - Math.cos(0.8 * k)) * (0.55 + 0.45 * K.hash(k + ri * 50, 3));
          k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          last = [px, py];
        }
        ctx.stroke();
        x = xw + 9;
      }
      if (p < 1 && last) pen = last;
    });
    // the pen, writing
    if (pen) {
      ctx.save(); ctx.translate(pen[0], pen[1]); ctx.rotate(-0.7);
      ctx.fillStyle = '#2a1a55'; K.rr(ctx, -4, -52, 8, 46, 4); ctx.fill();
      ctx.fillStyle = '#ffb26b'; ctx.fillRect(-4, -20, 8, 6);
      ctx.fillStyle = '#ffd36b'; K.poly(ctx, [[-4, -7], [4, -7], [0, 1]]); ctx.fill();
      ctx.restore();
      K.dot(ctx, pen[0], pen[1], 12, '#ffb26b', 0.9);
    }
    ctx.restore();
    // a few sparks lifting off the page
    for (let k = 0; k < 10; k++) {
      const u = K.fract(t * 0.6 + K.hash(k, 2)), x = cx - 150 + 300 * K.hash(k, 3) + 12 * Math.sin(t * 2 + k), y = cy + 80 - 220 * u;
      K.dot(ctx, x, y, 3 + 3 * K.hash(k, 4), k % 2 ? '#ffb26b' : '#fff1c9', 0.8 * Math.sin(Math.PI * u) * K.seg(s, 0.05, 0.3));
    }
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['draft-page'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, g = geo();
      room(ctx, b, c);
      // dust in the air, slow (the far layer)
      K.field(ctx, { seed: 61, n: 34, t, vx: 6, vy: -5, col: '#e6dcff', alpha: 0.28, size: [0.7, 1.8], wobble: 12 });
      // the spotlights: one per learner on its word, the statue's on "brain's"
      FIG.forEach((f) => {
        const on = K.smooth(K.seg(t, c[f.cue] - 0.02, c[f.cue] + 0.1));
        spot(ctx, f.x, PLINTH, 60, 190, '#fff1c9', (0.18 + 0.82 * on) * (1 + 0.2 * b.hit));
      });
      // before "forty": one beam searches the gallery from the right and lands on the first statue as its word is sung
      const t0 = AP.rangeOf('draft-page')[0], sweep = K.ease.inOut(K.seg(t, t0, c.forty));
      if (t < c.forty) spot(ctx, K.lerp(1060, FIG[0].x, sweep), PLINTH, 60, 190, '#fff1c9', 0.55 * (1 + 0.2 * b.hit));
      const statueOn = K.smooth(K.seg(t, c.brain - 0.02, c.brain + 0.15));
      spot(ctx, 1020, 392, 80, 330, statueOn > 0 ? '#fff1c9' : '#b9c8ff', (0.2 + 0.8 * statueOn) * (1 + 0.2 * b.hit));
      // plinths
      FIG.forEach((f) => plinth(ctx, f.x, 118, PLINTH, K.smooth(K.seg(t, c[f.cue], c[f.cue] + 0.15))));
      plinth(ctx, 1020, 200, 392, statueOn);
      // the pedestal the brain sits on: a turned stone neck and foot
      ctx.fillStyle = K.lin(ctx, 996, 0, 1044, 0, [[0, '#8c80bf'], [0.45, K.mix('#a99ed6', '#d6ccf4', statueOn)], [1, '#564b8a']]);
      K.rr(ctx, 1003, 318, 34, 60, 8); ctx.fill(); K.rr(ctx, 984, 370, 72, 24, 6); ctx.fill();
      // the learners
      FIG.forEach((f, i) => drawLearner(ctx, b, c, f, i));
      // the statue: whole until "statue", cracked from "draft", then shards and the living page
      if (t < c.statue) {
        stoneBrain(ctx, g, statueOn);
        cracks(ctx, g, b, c);
      } else {
        livingPage(ctx, b, c, g);
        shards(ctx, g, b, c);
      }
      // a flash where it breaks
      const br = t - c.statue;
      if (br >= 0 && br < 0.5) K.glow(ctx, BX + 0.5 * BS, BY + 0.35 * BS, 260 + 300 * br, '#fff1c9', 0.85 * (1 - br / 0.5));
      // motes near us (the near layer, faster)
      K.field(ctx, { seed: 62, n: 16, t, vx: 14, vy: -12, col: '#fff1c9', alpha: 0.35, size: [1.2, 2.6], wobble: 18 });
      K.vignette(ctx, 0.45);
    },
  };
})();
