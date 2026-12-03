/* [astro2] EXPLAIN.rocket.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'thrust'|'staging', phase:0..1, exhaustSpeed:3000, massRatio:4,
     highlight:'forces'|'equation'|'stage'}).
   exhaustSpeed (m/s); massRatio m0/mf (1..20); .deltaV(ve,ratio) is ideal m/s.
   Staging phase overrides clamped t/6 separation; spent stage is already empty.
   Thrust arrows are an equal/opposite interaction pair acting on different bodies.
   Geometry, plume animation and separation path are symbolic, not a flight sim. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  const deltaV = (ve = 3000, ratio = 4) => A.num(ve, 3000, 1, 1e6) * Math.log(A.num(ratio, 4, 1, 20));
  function plume(ctx, x, y, length, t) { return A.scope(ctx, "exhaust", 'region', () => {
    for (let j = 0; j < 18; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
      const u = F.mod(t * 0.8 + j / 18, 1), px = x - u * length, py = y + Math.sin(j * 2.3) * u * 22;
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px, py, 3 + 3 * (1 - u), 2 + 2 * (1 - u), F.rgba(j % 3 ? C.amber : C.coral, 1 - u))));
    }); }
    A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x - 16, y, 42, C.amber, 0.22)));
  }); }
  function body(ctx, x, y, length, col, fuel, nose = true) { return A.scope(ctx, "rocket", 'region', () => {
    A.leaf(ctx, "box", 'region', () => (A.box(ctx, x, y - 39, length, 78, col)));
    A.leaf(ctx, "box", 'region', () => (A.box(ctx, x + 18, y - 23, Math.max(0, (length - 40) * fuel), 46, F.rgba(C.amber, 0.55))));
    A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[x + 16, y - 19], [x + length - 18, y - 19]], C.blueLt, 2)));
    if (nose) {
      ctx.fillStyle = C.blueLt; ctx.beginPath(); ctx.moveTo(x + length - 3, y - 39);
      ctx.quadraticCurveTo(x + length + 65, y - 24, x + length + 72, y);
      ctx.quadraticCurveTo(x + length + 65, y + 24, x + length - 3, y + 39); ctx.closePath(); A.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x + length + 13, y, 13, 13, C.navy, C.tealLt, 2)));
    }
    ctx.fillStyle = C.tealDk; ctx.beginPath(); F.line(ctx, [[x, y - 23], [x - 24, y - 33], [x - 24, y + 33], [x, y + 23]]); ctx.closePath(); A.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    for (let j = 0; j < 4; j++) A.scope(ctx, "ring-" + j, 'region', () => (A.ellipse(ctx, x + 16 + j * (length - 30) / 3, y + 29, 2, 2, C.blueLt)));
  }); }
  function thrust(ctx, s) {
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Rockets: action and reaction', 'Equal, opposite forces act on different bodies')));
    A.pop(ctx, 485, 335, window.EXPLAIN.parts.progress(A.build(s, 0, 3)), () => { A.scope(ctx, "exhaust", 'region', () => (plume(ctx, 380, 335, 185, s.t))); A.scope(ctx, "rocket", 'region', () => (body(ctx, 405, 335, 160, C.teal, 0.55))); });
    const b = window.EXPLAIN.parts.progress(A.build(s, 1, 3)), col = A.light(s, 'forces') ? C.coral : C.amber;
    A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[360, 280], [130, 280]], b, {color: col, width: 6})));
    A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[650, 280], [880, 280]], b, {color: col, width: 6})));
    A.reference(ctx, "Force on exhaust", 'label', () => (A.callout(ctx, s, 'Force on exhaust', '', 245, 280, 65, 193, {color: col})));
    A.reference(ctx, "Force on rocket", 'label', () => (A.callout(ctx, s, 'Force on rocket', '', 765, 280, 850, 193, {color: col, i: 1, n: 3})));
    A.reference(ctx, 'equation', 'label', () => (A.text(ctx, s, 'Δv = ve ln(m₀ / mf)', 640, 481, {size: 44, align: 'center', color: A.light(s, 'equation') ? C.coral : C.text, i: 2, n: 3})));
    A.leaf(ctx, "ve: exhaust speed", 'label', () => (A.text(ctx, s, 've: exhaust speed', 65, 555)));
    A.leaf(ctx, "m₀: initial mass", 'label', () => (A.text(ctx, s, 'm₀: initial mass', 480, 555)));
    A.leaf(ctx, "mf: final mass", 'label', () => (A.text(ctx, s, 'mf: final mass', 885, 555)));
    A.leaf(ctx, "The rocket carries propellant; no air to push against.", 'label', () => (A.note(ctx, s, 'The rocket carries propellant; no air to push against.', 638)));
    A.leaf(ctx, "Ideal burn equation: no gravity or drag losses.", 'label', () => (A.note(ctx, s, 'Ideal burn equation: no gravity or drag losses.')));
  }
  function staging(ctx, s) {
    const q = A.phase(s), x1 = 285 - 60 * q, y1 = 334 + 82 * q, x2 = 465 + 230 * q, y2 = 334 - 35 * q;
    const ve = A.num(s.exhaustSpeed, 3000, 1, 1e6), ratio = A.num(s.massRatio, 4, 1, 20);
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Staging and the rocket equation', 'Dropping empty hardware helps the next stage')));
    A.scope(ctx, "lower-stage", 'region', () => (A.pop(ctx, x1, y1, window.EXPLAIN.parts.progress(A.build(s, 0, 3)), () => A.scope(ctx, "rocket", 'region', () => (body(ctx, x1, y1, 180, C.blue, 0, false))))));
    A.scope(ctx, "upper-stage", 'region', () => (A.pop(ctx, x2, y2, window.EXPLAIN.parts.progress(A.build(s, 1, 3)), () => {
      if (q > 0.15) A.scope(ctx, "exhaust", 'region', () => (plume(ctx, x2 - 25, y2, 120 * F.seg(q, 0.15, 0.7), s.t)));
      A.scope(ctx, "rocket", 'region', () => (body(ctx, x2, y2, 125, A.light(s, 'stage') ? C.coral : C.teal, 0.6)));
    })));
    A.reference(ctx, "Empty lower stage", 'label', () => (A.callout(ctx, s, 'Empty lower stage', '', x1 + 70, y1, 65, 202, {color: C.blueLt})));
    A.reference(ctx, "Upper stage", 'label', () => (A.callout(ctx, s, 'Upper stage', 'Carries remaining fuel', x2 + 70, y2, 840, 202, {i: 1, n: 3})));
    A.leaf(ctx, "Mass ratio 2 → Δv ≈ 0.69 ve", 'label', () => (A.text(ctx, s, 'Mass ratio 2 → Δv ≈ 0.69 ve', 65, 543, {i: 2, n: 3})));
    A.leaf(ctx, "Mass ratio 4 → Δv ≈ 1.39 ve", 'label', () => (A.text(ctx, s, 'Mass ratio 4 → Δv ≈ 1.39 ve', 65, 591, {i: 2, n: 3})));
    A.leaf(ctx, "text", 'label', () => (A.text(ctx, s, `Example: ve = ${ve} m/s; ratio ${ratio} → ${Math.round(deltaV(ve, ratio))} m/s`, 65, 639, {size: 36, color: C.amber})));
    A.leaf(ctx, "Ideal Δv; separation motion is schematic, not a trajectory.", 'label', () => (A.note(ctx, s, 'Ideal Δv; separation motion is schematic, not a trajectory.')));
  }
  function draw(ctx, V, o = {}) { A.stage(ctx, V, o, s => s.mode === 'staging' ? staging(ctx, s) : thrust(ctx, s)); }
  EX.rocket = {draw, deltaV}; EX.parts.attach(EX.rocket, "rocket"); EX.pieces.rocket = EX.rocket;
})();
