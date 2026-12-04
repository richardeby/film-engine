/* scenes/intro.js: THE INTRO, 0-15.12 s (lines 0-4, spoken over a
   heartbeat and static), plus the shared people and street (AP.pkgA: used again by outro-charge and by the
   final hook's crowd; the other files read it at draw time, so the load order doesn't matter).

   The setting: a city street at night, seen from the side in layers (far skyline, mid blocks, the near kerb). One person
   stands alone under a sodium streetlight; the power lines above crackle with static. The head is a glass dome: inside,
   a faint neuron breathes on every heartbeat (b.hit).
     question  0-4.67    wide: "You ever wonder what a thought is?"  the head tips up on "wonder", the neuron glows
     electric  4.67-8.21 closer, low: "It's electric."  a spark runs along the wire, down the lamp, into the head ON "electric"
     chemical  8.21-11.68 inside the head: "It's chemical." vesicles bloom across the gap ON "chemical";
                          "And it's practice." each beat runs the same path again, brighter and thicker each time
     lightsoff 11.68-15.12 wide: the windows and lamps go out toward the person; "Watch it fire": the first spark ON
                          "fire"; the charge builds and the camera dives into the head (the skeleton's zap at 15.12)
   The words sit in the centre (the skeleton's), so the person keeps to the left third and the lamps to the top.
   No text is drawn here. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2;
  const A = AP.pkgA = AP.pkgA || {};
  const snapT = (s) => Math.round(s * 24) / 24;

  /* ================================================================ people: a flat figure on a joint rig
     pose angles in radians from straight down, + = forward (the way the figure faces): hip/knee per leg (the knee bends
     the shin back), shoulder/elbow per arm (the elbow bends the forearm forward), lean (torso), tilt (head), bob (x h). */
  A.POSE0 = { lean: 0, hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, shL: 0.1, elL: 0.2, shR: -0.1, elR: 0.2, tilt: 0, bob: 0 };
  A.stand = (t, s = 0) => ({
    lean: 0.015 * Math.sin(t * 0.9 + s), hipL: 0.05, kneeL: 0.06, hipR: -0.06, kneeR: 0.05,
    shL: 0.1 + 0.025 * Math.sin(t * 1.2 + s), elL: 0.28, shR: -0.07 + 0.02 * Math.sin(t * 1.1 + s + 1), elR: 0.3,
    tilt: 0.02 * Math.sin(t * 0.7 + s), bob: 0.004 * Math.sin(t * 1.7 + s),
  });
  /* a walk cycle: ph in cycles (one cycle = two steps), amt 0..1 blends in from standing */
  A.walk = (ph, amt = 1) => {
    const a = ph * TAU, sw = 0.42 * amt;
    return {
      lean: 0.07 * amt, hipL: sw * Math.sin(a), kneeL: 0.08 + 0.75 * amt * Math.pow(Math.max(0, Math.cos(a)), 1.4),
      hipR: -sw * Math.sin(a), kneeR: 0.08 + 0.75 * amt * Math.pow(Math.max(0, -Math.cos(a)), 1.4),
      shL: -0.45 * amt * Math.sin(a), elL: 0.25 + 0.25 * amt, shR: 0.45 * amt * Math.sin(a), elR: 0.25 + 0.25 * amt,
      tilt: -0.03 * amt, bob: 0,
    };
  };
  /* cheer: arms up, a jump on the beat (k = the beat's kick 0..1, up = how high the arms are 0..1) */
  A.cheer = (t, k, up = 1, s = 0) => ({
    lean: -0.04 + 0.03 * Math.sin(t * 3 + s), hipL: 0.08 + 0.1 * k, kneeL: 0.12 + 0.35 * k, hipR: -0.02 + 0.1 * k, kneeR: 0.1 + 0.35 * k,
    shL: K.lerp(0.2, 2.75 + 0.15 * Math.sin(t * 4.2 + s), up), elL: K.lerp(0.3, -0.25, up),
    shR: K.lerp(-0.1, 2.55 + 0.2 * Math.sin(t * 3.7 + s + 1), up), elR: K.lerp(0.3, 0.2, up),
    tilt: -0.12 * up, bob: 0.045 * k,
  });
  A.lerpPose = (P, Q, u) => { const o = {}; for (const k in A.POSE0) o[k] = K.lerp(P[k] || 0, Q[k] || 0, u); return o; };

  /* A.figure(ctx, {x, y (the ground), h (height px), face (1 right, -1 left), pose, col: {coat, coat2, legs, legs2, skin,
     shoe}, rim: {col, dx, dy}, head: {inner(ctx, x, y, r), glass, alpha}, fill: {y, col, a} (a light filling the
     body up to world y: the stored charge)}). Returns the head's centre and radius in the caller's space. */
  A.figure = function (ctx, o) {
    const h = o.h, P = Object.assign({}, A.POSE0, o.pose || {}), f = o.face || 1;
    const TH = 0.245 * h, SH = 0.245 * h, UA = 0.165 * h, FA = 0.155 * h, TOR = 0.29 * h, HR = (o.headR || 0.105) * h;
    const leg = (a1, k) => { const kx = TH * Math.sin(a1), ky = TH * Math.cos(a1); return { kx, ky, ax: kx + SH * Math.sin(a1 - k), ay: ky + SH * Math.cos(a1 - k) }; };
    const Lg = leg(P.hipL, P.kneeL), Rg = leg(P.hipR, P.kneeR);
    const hipY = o.y - Math.max(Lg.ay, Rg.ay) - 0.035 * h - P.bob * h;
    const neck = [TOR * Math.sin(P.lean), -TOR * Math.cos(P.lean)];
    const sh = [neck[0] * 0.9, neck[1] * 0.9];
    const arm = (s, e) => { const ex = sh[0] + UA * Math.sin(s), ey = sh[1] + UA * Math.cos(s); return { ex, ey, hx: ex + FA * Math.sin(s + e), hy: ey + FA * Math.cos(s + e) }; };
    const AL = arm(P.shL, P.elL), AR = arm(P.shR, P.elR);
    const ha = P.lean + P.tilt, hd = HR * 0.82 + 0.035 * h;
    const head = [neck[0] + hd * Math.sin(ha), neck[1] - hd * Math.cos(ha)];
    const C = Object.assign({ coat: '#3b2f86', coat2: '#2a2266', legs: '#1c1a3d', legs2: '#141230', skin: '#b98a78', shoe: '#0d0c1c' }, o.col || {});
    const rim = o.rim || null;
    ctx.save();
    ctx.translate(o.x, hipY); ctx.scale(f, 1);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const stroke = (pts, w, col) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); };
    const part = (pts, w, col, noRim) => {
      if (rim && !noRim) { ctx.save(); ctx.translate(rim.dx * f, rim.dy); stroke(pts, w, rim.col); ctx.restore(); }
      stroke(pts, w, col);
    };
    const legPts = (g) => [[0, 0], [g.kx, g.ky], [g.ax, g.ay]];
    const foot = (g, col) => part([[g.ax - 0.012 * h, g.ay + 0.014 * h], [g.ax + 0.065 * h, g.ay + 0.02 * h]], 0.058 * h, col);
    const armPts = (a) => [[sh[0], sh[1]], [a.ex, a.ey], [a.hx, a.hy]];
    const body = (fillCol) => {
      // far arm, far leg, near leg, torso, near arm (fillCol: one colour for the charge pass)
      part(armPts(AR), 0.072 * h, fillCol || C.coat2, !!fillCol);
      if (!fillCol) { ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(AR.hx, AR.hy, 0.03 * h, 0, TAU); ctx.fill(); }
      part(legPts(Rg), 0.098 * h, fillCol || C.legs2, !!fillCol); foot(Rg, fillCol || C.shoe);
      part(legPts(Lg), 0.1 * h, fillCol || C.legs, !!fillCol); foot(Lg, fillCol || C.shoe);
      part([[0, 0.01 * h], [sh[0] * 0.98, sh[1] * 0.98]], 0.19 * h, fillCol || C.coat, !!fillCol);
      part([[neck[0] * 0.9, neck[1] * 0.9], [neck[0] * 1.05, neck[1] * 1.08]], 0.05 * h, fillCol || C.skin, !!fillCol);
      part(armPts(AL), 0.074 * h, fillCol || C.coat, !!fillCol);
      if (!fillCol) { ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(AL.hx, AL.hy, 0.031 * h, 0, TAU); ctx.fill(); }
    };
    body(null);
    if (o.fill && o.fill.a > 0.01) {
      // the stored charge: the body filled with light up to a level (world y -> local y)
      const ly = o.fill.y - hipY;
      ctx.save();
      ctx.beginPath(); ctx.rect(-h, ly, 2 * h, 2 * h); ctx.clip();
      ctx.globalAlpha = o.fill.a;
      body(o.fill.col);
      ctx.restore();
      // the bright surface of the charge
      ctx.save(); ctx.globalAlpha = o.fill.a; ctx.beginPath(); ctx.rect(-h, ly - 0.012 * h, 2 * h, 0.024 * h); ctx.clip();
      body(o.fill.top || '#fff4c8'); ctx.restore();
    }
    ctx.restore();
    // the head (unflipped, so what is inside reads the same either way)
    const hx = o.x + head[0] * f, hy = hipY + head[1];
    if (o.headless !== true) A.head(ctx, hx, hy, HR, o.head || {});
    return { hx, hy, hr: HR, hipY, hand: [o.x + AL.hx * f, hipY + AL.hy], hand2: [o.x + AR.hx * f, hipY + AR.hy] };
  };

  /* the see-through head: a glass dome with what is inside drawn by inner(ctx, x, y, r), clipped */
  A.head = function (ctx, x, y, r, o = {}) {
    const glass = o.glass || '#c8d8ff', a = o.alpha === undefined ? 1 : o.alpha;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.fillStyle = K.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.05, [[0, K.rgba(glass, 0.24)], [0.7, K.rgba(glass, 0.1)], [1, K.rgba(glass, 0.16)]]);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    if (o.inner) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.97, 0, TAU); ctx.clip(); o.inner(ctx, x, y, r); ctx.restore(); }
    ctx.strokeStyle = K.rgba(o.edge || '#e6eeff', 0.55 + 0.25 * (o.edgeLit || 0)); ctx.lineWidth = Math.max(1.2, r * 0.07);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    if (r > 6) { ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(1, r * 0.09); ctx.beginPath(); ctx.arc(x, y, r * 0.78, Math.PI * 1.1, Math.PI * 1.42); ctx.stroke(); }
    ctx.restore();
  };

  /* a soft brain inside a head (dim pink-violet) */
  A.brain = function (ctx, x, y, r, col = '#c86aa8', a = 1) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + r * 0.08);
    ctx.fillStyle = col; ctx.beginPath();
    for (let q = 0; q <= 18; q++) { const an = q / 18 * TAU, rx = r * (0.7 + 0.06 * Math.sin(an * 5)), ry = r * (0.55 + 0.06 * Math.cos(an * 4)); ctx.lineTo(Math.cos(an) * rx, Math.sin(an) * ry); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.mix(col.length === 7 ? col : '#c86aa8', '#2a0b3d', 0.35); ctx.lineWidth = Math.max(1, r * 0.05);
    [[-0.4, -0.15, 0.22, 0.3, 2.6], [0.06, -0.26, 0.25, 3.4, 5.9], [0.32, 0.12, 0.2, 2.2, 4.8], [-0.2, 0.2, 0.18, 4.2, 6.8]].forEach(([px, py, rr, a0, a1]) => { ctx.beginPath(); ctx.arc(px * r, py * r, rr * r, a0, a1); ctx.stroke(); });
    ctx.restore();
  };

  /* a small neuron (soma, dendrites, an axon to a terminal): lit 0..1; spark = progress 0..1 of a spark soma -> terminal */
  A.miniNeuron = function (ctx, x, y, s, col, lit, spark, seed = 3) {
    ctx.save(); ctx.translate(x, y);
    ctx.lineCap = 'round';
    const dim = 0.35 + 0.65 * lit;
    ctx.strokeStyle = K.rgba(col, 0.55 * dim); ctx.lineWidth = Math.max(1, s * 0.07);
    for (let d = 0; d < 5; d++) {
      const an = Math.PI * 0.55 + d * 0.38 + 0.2 * K.hash(d, seed), L = s * (0.55 + 0.25 * K.hash(d, seed + 1));
      const ex = Math.cos(an) * L, ey = Math.sin(an) * L * 0.85 - L * 0.2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ex * 0.5 + s * 0.08, ey * 0.5, ex, ey); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex * 0.7, ey * 0.7); ctx.lineTo(ex * 0.7 + Math.cos(an - 0.6) * L * 0.35, ey * 0.7 + Math.sin(an - 0.6) * L * 0.35); ctx.stroke();
    }
    // the axon
    const ax = [[0, 0], [s * 0.35, s * 0.12], [s * 0.7, s * 0.05], [s * 0.95, s * 0.2]];
    ctx.strokeStyle = K.rgba(col, 0.6 * dim); ctx.lineWidth = Math.max(1, s * 0.06);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(ax[1][0], ax[1][1], ax[2][0], ax[2][1], ax[3][0], ax[3][1]); ctx.stroke();
    K.dot(ctx, 0, 0, s * (0.5 + 0.4 * lit), col, 0.35 + 0.5 * lit);
    K.ball(ctx, 0, 0, s * 0.17, K.mixHex(col, '#ffffff', 0.15), '#ffffff');
    if (spark > 0 && spark < 1) {
      const u = spark, v = 1 - u;
      const px = 3 * v * v * u * ax[1][0] + 3 * v * u * u * ax[2][0] + u * u * u * ax[3][0], py = 3 * v * v * u * ax[1][1] + 3 * v * u * u * ax[2][1] + u * u * u * ax[3][1];
      K.dot(ctx, px, py, s * 0.45, '#fff3c4', 1);
      K.dot(ctx, px, py, s * 0.9, AP.SIGNAL, 0.6);
    }
    ctx.restore();
  };

  /* ================================================================ the street at night (side view, in layers)
     S = {cx, cy, z}: the world point at the centre of the screen and the zoom (the near layer; far layers move less);
     look: colours; lampOn(i) / winOn(id, x, base) -> 0..1; staticAmt; actors(ctx) draws people in near space. */
  A.GY = 664;    // the top of the kerb (world y): feet stand at GY + 10
  const city = (() => {
    const far = [], mid = [];
    let x = -520, i = 0;
    while (x < 1800) { const w = 60 + 80 * K.hash(i, 501); far.push({ x, w, top: 250 + 170 * K.hash(i, 502), i }); x += w + 3 + 10 * K.hash(i, 503); i++; }
    x = -560; i = 0;
    while (x < 1900) { const w = 130 + 140 * K.hash(i, 601); mid.push({ x, w, top: 250 + 210 * K.hash(i, 602), i, tank: K.hash(i, 603) < 0.35, ant: K.hash(i, 604) < 0.4 }); x += w + 14 + 30 * K.hash(i, 605); i++; }
    return { far, mid };
  })();
  A.CITY = city;
  A.LAMPS = [-330, 60, 450, 840, 1230, 1620, 2010];      // streetlight pole x (the head hangs 64 px to the right)
  A.POLES = [-280, 1060, 2400];                     // utility poles (the wires sag between them)

  A.street = function (ctx, b, S) {
    const t = b.t, L = S.look;
    const enter = (p) => { const z = 1 + (S.z - 1) * p; ctx.save(); ctx.translate(640, 360); ctx.scale(z, z); ctx.translate(-(640 + (S.cx - 640) * p), -(360 + (S.cy - 360) * p)); };
    // ---- sky
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, L.sky[0]], [0.5, L.sky[1]], [1, L.sky[2]]]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K.rad(ctx, 640, 760, 40, 820, [[0, K.rgba(L.haze, 0.55 * (S.hazeA === undefined ? 1 : S.hazeA))], [0.6, K.rgba(L.haze, 0.18 * (S.hazeA === undefined ? 1 : S.hazeA))], [1, K.rgba(L.haze, 0)]]);
    ctx.fillRect(0, 0, W, H); ctx.restore();
    // stars
    enter(0.06);
    for (let i = 0; i < 70; i++) {
      const sx = -100 + 1480 * K.hash(i, 71), sy = 10 + 300 * Math.pow(K.hash(i, 72), 1.4), tw = 0.5 + 0.5 * Math.sin(t * (0.8 + K.hash(i, 73) * 2) + i);
      K.dot(ctx, sx, sy, 1.2 + 2.2 * K.hash(i, 74), L.star, (0.25 + 0.55 * tw) * (S.starA === undefined ? 1 : S.starA));
    }
    if (L.moon) {
      // the moon, high on the right (outside the words), with a soft halo
      const mx = 1150, my = 160;      // below the wires, right of the words
      K.glow(ctx, mx, my, 150, L.moonGlow, 0.35);
      ctx.fillStyle = K.rad(ctx, mx - 12, my - 10, 4, 40, [[0, '#fffaf0'], [1, L.moon]]); ctx.beginPath(); ctx.arc(mx, my, 34, 0, TAU); ctx.fill();
      ctx.fillStyle = K.rgba(L.moonShade, 0.35);
      ctx.beginPath(); ctx.arc(mx + 11, my + 8, 9, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(mx - 13, my - 12, 6, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // ---- far skyline (0.25x)
    enter(0.25);
    for (const B of city.far) {
      ctx.fillStyle = K.lin(ctx, 0, B.top, 0, A.GY, [[0, L.far[0]], [1, L.far[1]]]);
      ctx.fillRect(B.x, B.top, B.w, A.GY - B.top + 40);
      ctx.fillStyle = K.rgba(L.rimFar, 0.5); ctx.fillRect(B.x, B.top, B.w, 2.5);
      for (let yy = B.top + 12, r = 0; yy < A.GY - 30; yy += 15, r++) for (let xx = B.x + 6, c = 0; xx < B.x + B.w - 8; xx += 11, c++) {
        const id = B.i * 977 + r * 31 + c, lit = K.hash(id, 81) < 0.2 ? S.winOn(id, xx, 0) : 0;
        if (lit > 0.02) { ctx.fillStyle = K.rgba(K.hash(id, 82) < 0.8 ? L.win : L.win2, 0.55 * lit); ctx.fillRect(xx, yy, 4, 6); }
      }
    }
    ctx.restore();
    // ---- mid blocks (0.55x)
    enter(0.55);
    for (const B of city.mid) {
      ctx.fillStyle = K.lin(ctx, 0, B.top, 0, A.GY, [[0, L.mid[0]], [1, L.mid[1]]]);
      ctx.fillRect(B.x, B.top, B.w, A.GY - B.top + 60);
      ctx.fillStyle = K.rgba(L.rimMid, 0.55); ctx.fillRect(B.x, B.top, B.w, 3);
      ctx.fillStyle = K.rgba(L.rimMid, 0.18); ctx.fillRect(B.x + B.w - 5, B.top, 5, A.GY - B.top);
      if (B.tank) { const tx = B.x + B.w * 0.3; ctx.fillStyle = L.mid[0]; K.rr(ctx, tx, B.top - 34, 34, 28, 6); ctx.fill(); ctx.fillRect(tx + 4, B.top - 8, 4, 8); ctx.fillRect(tx + 26, B.top - 8, 4, 8); }
      if (B.ant) {
        const ax = B.x + B.w * 0.75; ctx.strokeStyle = L.mid[0]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax, B.top); ctx.lineTo(ax, B.top - 60); ctx.stroke();
        const blink = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + B.i * 1.7), 6);
        K.dot(ctx, ax, B.top - 62, 9, '#ff3b5c', 0.35 + 0.65 * blink * (S.blinkA === undefined ? 1 : S.blinkA));
      }
      for (let yy = B.top + 18, r = 0; yy < A.GY - 40; yy += 30, r++) for (let xx = B.x + 12, c = 0; xx < B.x + B.w - 22; xx += 24, c++) {
        const id = B.i * 1709 + r * 41 + c;
        let lit = K.hash(id, 91) < 0.38 ? S.winOn(id, xx, 1) : 0;
        if (lit > 0 && K.hash(id, 92) < 0.08) lit *= 0.55 + 0.45 * Math.sin(t * 5 + id);      // a TV flicker
        ctx.fillStyle = L.winOff; ctx.fillRect(xx, yy, 12, 16);
        if (lit > 0.02) { ctx.fillStyle = K.rgba(K.hash(id, 93) < 0.78 ? L.win : L.win2, lit); ctx.fillRect(xx, yy, 12, 16); }
        if (S.inWindow) S.inWindow(ctx, id, xx, yy);
      }
    }
    ctx.restore();
    // ---- near: wires, poles, lamps, the kerb, the people, the light
    enter(1);
    // utility poles and three sagging wires
    for (const px of A.POLES) {
      ctx.fillStyle = L.pole; ctx.fillRect(px - 7, 40, 14, A.GY - 30); ctx.fillRect(px - 46, 66, 92, 9);
      ctx.fillStyle = K.rgba(L.rimNear, 0.4); ctx.fillRect(px - 7, 40, 3, A.GY - 30);
    }
    const wire = (k, x0, x1) => { const y0 = 70 + k * 3, sag = 44 + 6 * k, xo = -36 + 36 * k; return { x0: x0 + xo, x1: x1 + xo, y0, sag }; };
    A.wireAt = (k, i, u) => { const w = wire(k, A.POLES[i], A.POLES[i + 1]); return [K.lerp(w.x0, w.x1, u), w.y0 + 4 * w.sag * u * (1 - u)]; };
    ctx.strokeStyle = L.wire; ctx.lineWidth = 2.2;
    for (let i = 0; i < A.POLES.length - 1; i++) for (let k = 0; k < 3; k++) {
      const w = wire(k, A.POLES[i], A.POLES[i + 1]);
      ctx.beginPath(); ctx.moveTo(w.x0, w.y0); ctx.quadraticCurveTo((w.x0 + w.x1) / 2, w.y0 + 2 * w.sag, w.x1, w.y0); ctx.stroke();
    }
    // static: brief crackles along the wires (each slot lives ~0.12 s), more on every heartbeat
    const sa = S.staticAmt || 0;
    if (sa > 0.01) {
      const rate = 9, n0 = Math.floor(t * rate);
      for (let n = n0 - 1; n <= n0; n++) for (let q = 0; q < 3; q++) {
        const id = n * 3 + q;
        if (K.hash(id, 121) > sa * (0.55 + 0.45 * b.hit)) continue;
        const age = t - (n + K.hash(id, 122)) / rate;
        if (age < 0 || age > 0.13) continue;
        const span = Math.floor(K.hash(id, 123) * (A.POLES.length - 1)), u = 0.1 + 0.8 * K.hash(id, 124), k = Math.floor(3 * K.hash(id, 125));
        const [wx, wy] = A.wireAt(k, span, u), fade = 1 - age / 0.13;
        K.dot(ctx, wx, wy, 16, L.spark, 0.9 * fade);
        K.trace(ctx, K.boltPts([wx, wy], [wx + (K.hash(id, 126) - 0.5) * 60, wy + 10 + 26 * K.hash(id, 127)], id, 0.3, 5), { col: L.spark, width: 1.6, alpha: fade });
      }
    }
    // streetlight poles and heads
    A.LAMPS.forEach((lx, i) => {
      const on = S.lampOn(i, lx);
      ctx.fillStyle = L.pole; ctx.fillRect(lx - 5, 176, 10, A.GY - 170);
      ctx.strokeStyle = L.pole; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx, 186); ctx.quadraticCurveTo(lx + 4, 160, lx + 40, 162); ctx.lineTo(lx + 64, 164); ctx.stroke();
      ctx.fillStyle = K.rgba(L.rimNear, 0.35); ctx.fillRect(lx - 5, 186, 2.5, A.GY - 180);
      ctx.fillStyle = L.pole; ctx.beginPath(); ctx.moveTo(lx + 40, 158); ctx.quadraticCurveTo(lx + 64, 146, lx + 92, 162); ctx.lineTo(lx + 88, 168); ctx.lineTo(lx + 44, 168); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.mix(L.lampOff, L.lamp, on); K.rr(ctx, lx + 46, 166, 40, 7, 3); ctx.fill();
    });
    // the kerb: pavement top, kerb face, road
    ctx.fillStyle = K.lin(ctx, 0, A.GY, 0, A.GY + 30, [[0, L.walk[0]], [1, L.walk[1]]]); ctx.fillRect(-600, A.GY, 3000, 30);
    ctx.fillStyle = K.rgba(L.rimNear, 0.3); ctx.fillRect(-600, A.GY, 3000, 2);
    ctx.fillStyle = L.kerb; ctx.fillRect(-600, A.GY + 30, 3000, 12);
    ctx.fillStyle = K.lin(ctx, 0, A.GY + 42, 0, A.GY + 140, [[0, L.road[0]], [1, L.road[1]]]); ctx.fillRect(-600, A.GY + 42, 3000, 200);
    if (S.ground) S.ground(ctx);
    if (S.actors) S.actors(ctx);
    // the sodium light: a cone and a pool under every lamp that is on (screen, so it lights whoever stands there)
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    A.LAMPS.forEach((lx, i) => {
      const on = S.lampOn(i, lx);
      if (on < 0.02) return;
      const hx = lx + 66, a = on * (L.coneA || 0.3);
      ctx.fillStyle = K.lin(ctx, 0, 170, 0, A.GY + 20, [[0, K.rgba(L.lamp, a)], [1, K.rgba(L.lamp, a * 0.15)]]);
      ctx.beginPath(); ctx.moveTo(hx - 20, 170); ctx.lineTo(hx + 20, 170); ctx.lineTo(hx + 165, A.GY + 22); ctx.lineTo(hx - 165, A.GY + 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.rad(ctx, hx, A.GY + 14, 4, 190, [[0, K.rgba(L.lamp, 0.55 * on)], [1, K.rgba(L.lamp, 0)]]);
      ctx.save(); ctx.translate(hx, A.GY + 14); ctx.scale(1, 0.12); ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.restore(); ctx.fill();
      K.dot(ctx, hx, 172, 60, L.lamp, 0.8 * on);
      K.dot(ctx, hx, 170, 18, '#fff3d6', on);
      // moths circling the lamp
      for (let m = 0; m < 4; m++) {
        const an = t * (2.2 + m * 0.7) + m * 1.9 + i, rr = 22 + 14 * Math.sin(t * 1.3 + m);
        K.dot(ctx, hx + Math.cos(an) * rr * 1.4, 186 + Math.sin(an) * rr * 0.7, 2.6, '#fff1d0', 0.8 * on);
      }
    });
    ctx.restore();
    if (S.over) S.over(ctx);
    ctx.restore();
  };

  /* the street's colours at night (intro) */
  A.NIGHT = {
    sky: ['#070a2c', '#141a5a', '#2a2478'], haze: '#5a3fd0', star: '#cfe6ff',
    far: ['#1c1f5c', '#151848'], rimFar: '#5f6ee0', mid: ['#141542', '#0f1034'], rimMid: '#6f7cf0', winOff: '#191b4c',
    win: '#ffc46b', win2: '#8fdcff', pole: '#0b0b26', rimNear: '#6fe3ff', wire: '#06061a', spark: '#9ff0ff',
    lamp: '#ffa04d', lampOff: '#2a2850', walk: ['#2b2b66', '#1f1f4e'], kerb: '#16163c', road: ['#0b0b24', '#07071a'], coneA: 0.3,
    moon: '#cfe0ff', moonGlow: '#6f8cff', moonShade: '#7f94d8',
  };

  /* ================================================================ the intro */
  let C = null;
  const cues = (b) => C || (C = {
    wonder: snapT(b.cue(0, 'wonder')), thought: snapT(b.cue(0, 'thought')),
    electric: snapT(b.cue(1, 'electric')), chemical: snapT(b.cue(2, 'chemical')), practice: snapT(b.cue(3, 'practice')),
    and: snapT(b.cue(3, 'and')), lights: snapT(b.cue(4, 'lights')), watch: snapT(b.cue(4, 'watch')), fire: snapT(b.cue(4, 'fire')),
    end: b.T.sections[0].end,
  });
  const PX = 150;                     // where the person stands (world x): under lamp 1, left of the words
  const PH = 270;                     // their height

  /* inside the head: the dim brain and the small neuron that breathes on the heartbeat */
  const innerFor = (b, lit, spark, gold = 0) => (ctx, x, y, r) => {
    ctx.fillStyle = K.rgba('#2a1f6a', 0.55 + 0.3 * gold); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    A.brain(ctx, x, y, r * 0.82, K.mixHex('#5a3a9a', '#7a2a9a', gold), 0.55 + 0.25 * lit);
    K.dot(ctx, x, y, r * (0.9 + 0.5 * lit), K.mixHex('#6fe3ff', AP.SIGNAL, gold), 0.18 + 0.5 * lit);
    A.miniNeuron(ctx, x - r * 0.2, y - r * 0.02, r * 0.62, K.mixHex('#8ff0ff', AP.SIGNAL, gold), lit, spark, 5);
  };

  function personAt(ctx, b, c, o) {
    const t = b.t;
    let pose = A.stand(t, 0.4);
    // "wonder": the head tips up toward the wires, and stays up a little
    const look = K.smooth(K.seg(t, c.wonder - 0.2, c.thought + 0.3));
    pose.tilt += -0.2 * look * (o.lookOff ? 0 : 1);
    pose.lean += -0.03 * look;
    return A.figure(ctx, {
      x: PX, y: A.GY + 10, h: PH, face: 1, pose,
      col: { coat: '#5a46d6', coat2: '#3f31a8', legs: '#2c2a78', legs2: '#211f60', skin: '#c99a86', shoe: '#0d0c26' },
      rim: { col: o.rimCol || '#6fe3ff', dx: -3, dy: -1 },
      head: { inner: innerFor(b, o.lit, o.spark, o.gold || 0), edgeLit: o.lit },
    });
  }

  /* intro lamps and windows: on, then (lightsoff) out in a wave toward the person */
  const offWave = (c, x) => c.lights + 0.3 + Math.max(0, (1900 - x) / 1900) * 0.75;   // far right first; the person's lamp last
  function look(b) { return A.NIGHT; }

  function drawStreetShot(ctx, b, c, cam, o) {
    const t = b.t;
    const lit = o.lit, spark = o.spark || 0;
    let headInfo = null;
    A.street(ctx, b, {
      cx: cam.cx, cy: cam.cy, z: cam.z, look: look(b), staticAmt: o.staticAmt === undefined ? 0.55 : o.staticAmt,
      hazeA: o.hazeA, starA: o.starA, blinkA: o.blinkA,
      lampOn: o.lampOn || (() => 1),
      winOn: o.winOn || ((id) => 0.85 + 0.15 * Math.sin(t * 0.7 + id)),
      actors: (ctx2) => { headInfo = personAt(ctx2, b, c, { lit, spark, rimCol: o.rimCol, gold: o.gold }); },
      over: o.over ? (ctx2) => o.over(ctx2, headInfo) : null,
    });
    return headInfo;
  }

  /* the heartbeat inside the head: b.hit (the heartbeat thumps) and a slow breath */
  const breath = (b) => 0.25 + 0.55 * b.hit + 0.08 * Math.sin(b.t * 2.1);

  function question(ctx, b, c) {
    const t = b.t;
    // a slow dolly along the street (the near layer drifts; the skyline barely moves)
    const cam = { cx: 600 + 22 * b.p, cy: 360, z: 1 };
    const lit = Math.min(1, breath(b) + 0.35 * K.smooth(K.seg(t, c.thought - 0.1, c.thought + 0.5)));
    drawStreetShot(ctx, b, c, cam, { lit, staticAmt: 0.5 });
    K.vignette(ctx, 0.5);
  }

  function electric(ctx, b, c) {
    const t = b.t;
    const cam = { cx: 428 - 14 * b.p, cy: 314, z: 1.5 };
    // the spark: along the wire from the right (2.1 s before "electric"), down the lamp, into the head ON "electric"
    const t0 = c.electric - 1.25, tw = c.electric - 0.38;
    const arrive = K.seg(t, tw, c.electric);
    const after = t >= c.electric ? Math.exp(-(t - c.electric) / 0.7) : 0;
    const lit = Math.min(1, breath(b) * 0.8 + 0.9 * after + 0.15 * K.seg(t, c.electric, c.electric + 2));
    drawStreetShot(ctx, b, c, cam, {
      lit, spark: t >= c.electric ? K.clamp((t - c.electric) / 0.5) : 0, staticAmt: 0.45 + 0.4 * K.bump(t, c.electric, 0.6),
      lampOn: (i) => (i === 1 ? 1 + 0.6 * K.bump(t, tw, 0.12) : 1),
      over: (ctx2, hd) => {
        if (t < t0 || t > c.electric + 0.6) return;
        // the run along the wire (wire 1, span 0 -> the pole at 520 -> then the drop to the lamp at 124,166)
        const pts = [];
        for (let u = 1; u >= 0.3; u -= 0.035) pts.push(A.wireAt(1, 0, u));
        const lampHead = [A.LAMPS[1] + 66, 172];
        const toHead = hd ? [hd.hx, hd.hy - hd.hr * 0.2] : [PX, 420];
        const run = pts.concat([lampHead, [K.lerp(lampHead[0], toHead[0], 0.5) + 14, K.lerp(lampHead[1], toHead[1], 0.5)], toHead]);
        // arc length param
        const seg = []; let tot = 0;
        for (let i = 1; i < run.length; i++) { const d = Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]); seg.push(d); tot += d; }
        const u = K.ease.in(K.seg(t, t0, c.electric)) * 0.6 + 0.4 * K.seg(t, t0, c.electric);
        const at = (q) => { let d = q * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const f = d / seg[i]; return [K.lerp(run[i][0], run[i + 1][0], f), K.lerp(run[i][1], run[i + 1][1], f)]; } d -= seg[i]; } return run[run.length - 1]; };
        if (t <= c.electric) {
          const p = at(u), tail = [];
          for (let k = 0; k < 10; k++) tail.push(at(Math.max(0, u - k * 0.018)));
          K.trace(ctx2, tail, { col: '#bff6ff', glow: '#6fe3ff', blur: 16, width: 5, alpha: 0.9, core: '#ffffff' });
          K.dot(ctx2, p[0], p[1], 34, '#9ff0ff', 0.9);
          K.dot(ctx2, p[0], p[1], 12, '#ffffff', 1);
          // the drop from the lamp to the head: a bolt
          if (arrive > 0) K.trace(ctx2, K.boltPts(lampHead, toHead, 300 + Math.floor(t * 24), 0.16, 9), { col: '#e6fcff', glow: '#6fe3ff', blur: 18, width: 3.5, alpha: 0.95 });
        }
        // the hit: a ring and sparks out of the head
        const age = t - c.electric;
        if (age >= 0 && hd) {
          const fade = Math.exp(-age / 0.3);
          ctx2.save(); ctx2.globalCompositeOperation = 'screen';
          ctx2.strokeStyle = K.rgba('#9ff0ff', 0.9 * fade); ctx2.lineWidth = 4;
          ctx2.beginPath(); ctx2.arc(hd.hx, hd.hy, hd.hr * (1.1 + 2.2 * K.ease.out(age / 0.5)), 0, TAU); ctx2.stroke();
          ctx2.restore();
          for (let q = 0; q < 14; q++) {
            const an = q / 14 * TAU + 0.3, d = hd.hr * (1 + 3.2 * K.ease.out(age / 0.6)) * (0.6 + 0.6 * K.hash(q, 41));
            K.dot(ctx2, hd.hx + Math.cos(an) * d, hd.hy + Math.sin(an) * d, 6, q % 3 ? '#9ff0ff' : AP.SIGNAL, fade);
          }
        }
      },
    });
    K.vignette(ctx, 0.5);
  }

  /* inside the head: a synapse along the bottom, the onward path to the upper right (the words float between) */
  function chemical(ctx, b, c) {
    const t = b.t, kick = b.beat.kick;
    // the inside: deep indigo-violet, far neurons as soft lights (two depths), drifting motes
    K.sky(ctx, { sky: ['#0a0b33', '#1c1356', '#2b1466'] });
    for (let i = 0; i < 14; i++) {
      const fx = K.fract(K.hash(i, 201) + t * 0.004 * (1 + K.hash(i, 202))) * 1500 - 110, fy = 60 + 600 * K.hash(i, 203);
      K.glow(ctx, fx, fy, 60 + 80 * K.hash(i, 204), i % 3 ? '#4a3fd0' : '#2fb2d8', 0.18 + 0.1 * Math.sin(t * 0.8 + i));
    }
    K.field(ctx, { seed: 211, n: 50, t, vx: 10, vy: -6, col: '#9fe8ff', alpha: 0.35, size: [0.8, 2.2], wobble: 12 });
    // the repeats ("practice"): the path runs again on every beat from "and", brighter and thicker each time
    const reps = b.T.beats.filter((x) => x >= c.and - 0.25 && x < c.end - 3.6).map(snapT);
    const nRep = reps.filter((x) => x <= t).length;
    const strength = Math.min(1, nRep / Math.max(1, reps.length));
    const fires = [c.chemical].concat(reps);
    // geometry: the axon comes down from the top left into the terminal; the next cell's dendrite leaves to the right and up
    const pre = { x: 470, y: 612, r: 118 }, post = { x: 812, y: 622, r: 112 };
    const sway = (k) => 6 * Math.sin(t * 0.9 + k);
    const axon = [[-60, 40], [120, 140 + sway(1)], [260, 330 + sway(2)], [400, 520]];
    const dend = [[880, 560], [1040, 520 + sway(3)], [1150, 300 + sway(4)], [1230, 60]];
    const bez = (P, u) => { const v = 1 - u; return [v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0], v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1]]; };
    const tube = (P, w, col, rimc) => {
      ctx.lineCap = 'round';
      ctx.strokeStyle = rimc; ctx.lineWidth = w + 8; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke();
    };
    // the path's own glow, growing with practice (drawn under the cells)
    const pathA = 0.12 + 0.6 * strength;
    const pathPts = []; for (let u = 0; u <= 1.0001; u += 0.04) pathPts.push(bez(dend, u));
    K.trace(ctx, pathPts, { col: K.mix('#6fe3ff', AP.SIGNAL, strength), glow: '#6fe3ff', blur: 10 + 20 * strength, width: 6 + 22 * strength, alpha: pathA });
    tube(axon, 46, '#6a4fd8', '#9a86ff');
    tube(dend, 40, '#5a3fc0', '#8a76f0');
    // the two bulbs (terminal and spine) with a soft rim light
    const bulb = (B, col, rimc) => {
      ctx.fillStyle = rimc; ctx.beginPath(); ctx.arc(B.x - 4, B.y - 5, B.r + 5, 0, TAU); ctx.fill();
      ctx.fillStyle = K.rad(ctx, B.x - B.r * 0.3, B.y - B.r * 0.35, B.r * 0.1, B.r * 1.05, [[0, K.mixHex(col, '#ffffff', 0.25)], [1, col]]);
      ctx.beginPath(); ctx.arc(B.x, B.y, B.r, 0, TAU); ctx.fill();
    };
    bulb(pre, '#6a4fd8', '#a796ff');
    bulb(post, '#5a3fc0', '#8f7cf6');
    // receptors on the spine's face (light up when transmitter lands)
    const land = (tf) => K.bump(t, tf + 0.32, 0.25);
    let landing = 0; for (const tf of fires) landing = Math.max(landing, land(tf));
    for (let q = 0; q < 6; q++) {
      const an = Math.PI + (q - 2.5) * 0.2, rx = post.x + Math.cos(an) * post.r, ry = post.y + Math.sin(an) * post.r;
      ctx.fillStyle = K.mix('#3a2a8a', '#ffb347', Math.min(1, landing + 0.4 * strength)); K.rr(ctx, rx - 7, ry - 11, 14, 22, 5); ctx.fill();
      K.dot(ctx, rx, ry, 18, '#ffb347', 0.8 * landing);
    }
    // vesicles inside the terminal; on each fire some move to the face, open and bloom across the gap
    for (let v = 0; v < 16; v++) {
      const an = K.hash(v, 301) * TAU, d = pre.r * (0.25 + 0.55 * K.hash(v, 302));
      let vx = pre.x + Math.cos(an) * d + 4 * Math.sin(t * 1.5 + v), vy = pre.y + Math.sin(an) * d * 0.85 + 4 * Math.cos(t * 1.3 + v);
      K.ball(ctx, vx, vy, 11 + 4 * K.hash(v, 303), '#2fd2c4', '#d4fffa');
    }
    const face = [pre.x + pre.r - 6, pre.y - 10];
    for (const tf of fires) {
      const age = t - tf;
      if (age < -0.25 || age > 1.4) continue;
      const big = tf === c.chemical ? 1 : 0.65;
      // the spark arriving down the axon
      if (age < 0) { const p = bez(axon, K.clamp(1 + age / 0.25)); K.dot(ctx, p[0], p[1], 30, '#fff3c4', 0.9); K.dot(ctx, p[0], p[1], 60, '#6fe3ff', 0.5); continue; }
      // the terminal flashes, vesicles fuse, droplets bloom across the gap and land on the receptors
      K.glow(ctx, face[0], face[1], 120 * big, '#6fe3ff', 0.6 * Math.exp(-age / 0.25));
      const nd = Math.round(18 * big);
      for (let q = 0; q < nd; q++) {
        const u = K.clamp((age - 0.03 * K.hash(q, 311)) / 0.42);
        if (u <= 0) continue;
        const sy = face[1] + (K.hash(q, 312) - 0.5) * 120, ey = post.y + (K.hash(q, 313) - 0.5) * 120;
        const x = K.lerp(face[0], post.x - post.r + 6, K.ease.out(u)), y = K.lerp(sy, ey, u) + Math.sin(u * 6 + q) * 6;
        const fade = 1 - K.seg(age, 0.55, 1.1);
        const r = (5 + 7 * K.hash(q, 314)) * (0.6 + 0.6 * Math.sin(Math.PI * Math.min(1, u * 1.2)));
        K.dot(ctx, x, y, r * 2.6, '#7ff6e6', 0.45 * fade);
        K.ball(ctx, x, y, r, '#46e0d0', '#e8fffb');
      }
      // the bloom: petals opening at the face
      const bl = K.ease.out(K.clamp(age / 0.35)), fa = 1 - K.seg(age, 0.4, 1.0);
      for (let q = 0; q < 6; q++) {
        const an = (q / 6) * TAU + 0.3;
        ctx.fillStyle = K.rgba('#7ff6e6', 0.45 * fa);
        ctx.beginPath(); ctx.ellipse(face[0] + 10 + Math.cos(an) * 26 * bl, face[1] + Math.sin(an) * 26 * bl, 16 * bl * big, 7 * bl * big, an, 0, TAU); ctx.fill();
      }
      // the signal leaving up the path on the far side (faster as the path gets practised)
      const runT = K.lerp(0.9, 0.42, Math.min(1, fires.indexOf(tf) / 4));
      const pu = K.clamp((age - 0.38) / runT);
      if (pu > 0 && pu < 1) { const p = bez(dend, pu); K.dot(ctx, p[0], p[1], 46, AP.SIGNAL, 0.8); K.dot(ctx, p[0], p[1], 14, '#ffffff', 1); }
    }
    // the next cell's body glows at the top right as the path strengthens
    K.glow(ctx, 1230, 60, 220 + 60 * kick, AP.SIGNAL, 0.15 + 0.45 * strength);
    K.ball(ctx, 1228, 58, 58, '#7b5cf0', '#d8ccff');
    K.vignette(ctx, 0.55);
  }

  function lightsoff(ctx, b, c) {
    const t = b.t;
    // the dive: from a wide frame into the head over the last ~1.3 s (eased in), the head ends centred above the words
    const dive = K.ease.in(K.seg(t, c.end - 1.35, c.end));
    const headW = { x: PX + 8, y: A.GY + 10 - PH * 0.935 };
    const z = 1 + 11 * dive, u = K.smooth(K.seg(t, c.end - 1.35, c.end - 0.35));
    const sx = K.lerp(640 + (headW.x - 560), 640, u), sy = K.lerp(360 + (headW.y - 360), 300, u);
    const cam = { cx: headW.x - (sx - 640) / z, cy: headW.y - (sy - 360) / z, z };
    // the charge: a first spark ON "fire", then it builds to the cut
    const fireAge = t - c.fire;
    const charge = K.smooth(K.seg(t, c.fire, c.end));
    const lit = Math.min(1, 0.2 + 0.4 * b.hit + (fireAge >= 0 ? 0.8 * Math.exp(-fireAge / 0.35) : 0) + 0.8 * charge);
    drawStreetShot(ctx, b, c, cam, {
      lit, spark: fireAge >= 0 && fireAge < 0.6 ? fireAge / 0.6 : (charge > 0.4 ? K.fract((t - c.fire) * (1 + 2 * charge)) : 0), gold: K.smooth(K.seg(charge, 0.2, 0.8)),
      staticAmt: 0.3 + 0.7 * charge, hazeA: 1 - 0.55 * K.seg(t, c.lights, c.watch) + 0.5 * charge, starA: 1 + 0.6 * K.seg(t, c.lights, c.watch), blinkA: 1 - 0.8 * K.seg(t, c.lights, c.watch),
      rimCol: K.mixHex('#6fe3ff', '#3a3aa0', K.seg(t, c.lights + 0.6, c.watch)),
      lampOn: (i, lx) => 1 - K.smooth(K.seg(t, offWave(c, lx + 66), offWave(c, lx + 66) + 0.06)),
      winOn: (id, x, layer) => 1 - K.smooth(K.seg(t, offWave(c, x * (layer ? 1.2 : 1.6)) - 0.15 + 0.2 * K.hash(id, 7), offWave(c, x * (layer ? 1.2 : 1.6)) - 0.1 + 0.2 * K.hash(id, 7))),
      over: (ctx2, hd) => {
        if (!hd) return;
        // the head glows brighter than anything left on the street; sparks orbit as the charge builds
        const keep = 1 - Math.min(1, dive * 1.3);
        K.glow(ctx2, hd.hx, hd.hy, hd.hr * (5 + 9 * charge), '#2fb8ff', (0.35 + 0.55 * charge) * keep);
        K.glow(ctx2, hd.hx, hd.hy, hd.hr * (2.2 + 2 * charge), '#9ff0ff', (0.3 + 0.4 * charge) * keep);
        K.glow(ctx2, hd.hx, A.GY + 16, hd.hr * (4 + 6 * charge), '#6fe3ff', (0.2 + 0.35 * charge) * keep);
        if (fireAge >= 0) {
          const fade = Math.exp(-fireAge / 0.4);
          K.glow(ctx2, hd.hx, hd.hy, hd.hr * 7, AP.SIGNAL, 0.7 * fade);
          for (let q = 0; q < 10; q++) {
            const an = t * (2 + charge * 5) + q * TAU / 10, d = hd.hr * (1.5 + 0.6 * Math.sin(t * 3 + q)) * (1 - 0.3 * charge);
            K.dot(ctx2, hd.hx + Math.cos(an) * d, hd.hy + Math.sin(an) * d * 0.8, (3 + 3 * charge) / (1 + 2 * dive), q % 2 ? '#9ff0ff' : AP.SIGNAL, 0.2 + 0.8 * charge);
          }
        }
      },
    });
    // at the end of the dive the head's light fills the frame
    K.vignette(ctx, 0.45 * (1 - dive));
    if (dive > 0.6) {
      const a = K.seg(dive, 0.6, 1);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.rad(ctx, 640, 300, 0, 760, [[0, K.rgba(AP.SIGNAL, 0.85 * a)], [0.25, K.rgba('#ff9a3d', 0.45 * a)], [0.6, K.rgba('#2fb8ff', 0.4 * a)], [1, K.rgba('#3a2aa8', 0.3 * a)]]);
      ctx.fillRect(0, 0, W, H); ctx.restore();
    }
  }

  AP.scenes.intro = {
    draw(ctx, b) {
      const c = cues(b), v = b.opts.v;
      if (v === 'electric') electric(ctx, b, c);
      else if (v === 'chemical') chemical(ctx, b, c);
      else if (v === 'lightsoff') lightsoff(ctx, b, c);
      else question(ctx, b, c);
    },
  };
})();
