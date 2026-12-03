/* EXPLAIN.robotKinematics.draw(ctx,V,{p,t,alpha,labels,mode:'forward'|'inverse',
     l1=2,l2=1.4,q1,q2,target:[x,y],highlight:'tip'|'first'|'second'}).
   fk(q1,q2,l1,l2) -> {elbow,tip}; ik(x,y,l1,l2) -> {reachable,singular,continuum,solutions}.
   World y up, radians CCW, q2 RELATIVE to first link. Interior IK: two branches.
   Boundaries: one distinct branch. Equal links at origin: infinite q1, one representative.
   Invalid lengths use defaults; nonfinite IK targets are unreachable. No joint limits/collisions. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    const l1 = H.length(o.l1, 2), l2 = H.length(o.l2, 1.4), scale = 300 / (l1 + l2), base = [360, 455];
    const inv = o.mode === 'inverse', q1 = H.num(o.q1, Math.PI / 6), q2 = H.num(o.q2, Math.PI / 3);
    const def = H.fk2(q1, q2, l1, l2).tip;
    const target = Array.isArray(o.target) && o.target.length === 2 && o.target.every(Number.isFinite) ? o.target : def;
    const solution = H.ik2(...target, l1, l2);
    window.EXPLAIN.parts.part(ctx, 'diagram', 'group', () => (H.part(ctx, o, 0, 3, ...base, () => {
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[90, 455], [705, 455]], window.EXPLAIN.parts.progress(1), { color: C.blueLt, width: 2 })));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[360, 590], [360, 153]], window.EXPLAIN.parts.progress(1), { color: C.blueLt, width: 2 })));
      window.EXPLAIN.parts.leaf(ctx, "x", 'label', () => (H.text(ctx, 'x', 716, 465, o))); window.EXPLAIN.parts.leaf(ctx, "y", 'label', () => (H.text(ctx, 'y', 337, 147, o)));
      window.EXPLAIN.parts.leaf(ctx, "0", 'label', () => (H.text(ctx, '0', 333, 500, o, { color: C.textDim })));
      if (!inv) {
        const a = window.EXPLAIN.parts.part(ctx, 'arm', 'group', () => (H.arm(ctx, base, scale, q1, q2, l1, l2)));
        window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...base, 58, 0, -q1, C.amber, 3, true)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [a.elbow, [a.elbow[0] + 83 * Math.cos(q1), a.elbow[1] - 83 * Math.sin(q1)]], C.blueLt, 2, 0.6, [6, 6])));
        window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...a.elbow, 51, -q1, -q1 - q2, C.amber, 3, true)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'θ₁', base[0] + 75, base[1] - 13, o, { color: C.amber })));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'θ₂', a.elbow[0] + 50, a.elbow[1] - 44, o, { color: C.amber })));
        window.EXPLAIN.parts.leaf(ctx, "l", 'label', () => (H.text(ctx, 'L₁', (base[0] + a.elbow[0]) / 2 - 30, (base[1] + a.elbow[1]) / 2 - 24, o)));
        window.EXPLAIN.parts.leaf(ctx, "l", 'label', () => (H.text(ctx, 'L₂', a.elbow[0] - 60, (a.elbow[1] + a.tip[1]) / 2, o)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [a.tip, [a.tip[0], base[1]]], C.amber, 2, 0.5, [6, 6])));
        window.EXPLAIN.parts.leaf(ctx, "endpoint-x-y", 'label', () => (H.call(ctx, 'Endpoint (x, y)', ...a.tip, 72, 200, o)));
        window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.tip, 24, window.EXPLAIN.parts.hot(null, o.highlight === 'tip'), o.t)));
      } else {
        solution.solutions.forEach((q, i) => { const _partC2402 = window.EXPLAIN.parts.begin(ctx, i?'second':'first', 'group', undefined); try {
          const a = window.EXPLAIN.parts.part(ctx, 'arm', 'group', () => (H.arm(ctx, base, scale, q.q1, q.q2, l1, l2, i ? C.blue : C.teal, 0.85)));
          window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.elbow, 30, window.EXPLAIN.parts.hot(null, o.highlight === (i ? 'second' : 'first')), o.t)));
        } finally { window.EXPLAIN.parts.end(_partC2402); } });
        const tx = base[0] + target[0] * scale, ty = base[1] - target[1] * scale;
        if (tx >= 80 && tx <= 720 && ty >= 150 && ty <= 590) {
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[tx - 13, ty], [tx + 13, ty]], C.amber, 3))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[tx, ty - 13], [tx, ty + 13]], C.amber, 3)));
          window.EXPLAIN.parts.leaf(ctx, "target-position", 'label', () => (H.call(ctx, 'Target position', tx, ty, 72, 200, o, { color: C.amber })));
        }
      }
    })));
    window.EXPLAIN.parts.part(ctx, 'equations', 'group', () => (H.part(ctx, o, 1, 3, 980, 380, () => {
      if (!inv) {
        ['x = L₁ cos θ₁', '    + L₂ cos(θ₁ + θ₂)', 'y = L₁ sin θ₁', '    + L₂ sin(θ₁ + θ₂)'].forEach((s, i) => window.EXPLAIN.parts.part(ctx, 'row-'+(i+1), 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 790, 247 + i * 65, o))))));
        window.EXPLAIN.parts.leaf(ctx, "angles-position", 'label', () => (H.annotation(ctx, 'Angles → position', 790, 560, o, { color: C.tealLt })));
      } else {
        const status = !solution.reachable ? 'Target is unreachable' : solution.continuum ? 'Infinitely many angles' : solution.singular ? 'One distinct branch' : 'Two angle solutions';
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "solution-status") ? H.text(ctx, status, 790, 235, o, { color: C.tealLt }) : undefined)));
        solution.solutions.forEach((q, i) => { const _partC3568 = window.EXPLAIN.parts.begin(ctx, i?'second':'first', 'group', undefined); try {
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'θ₁ = ' + (q.q1 * 180 / Math.PI).toFixed(1) + '°', 790, 325 + i * 155, o, { color: i ? C.blueLt : C.tealLt })));
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'θ₂ = ' + (q.q2 * 180 / Math.PI).toFixed(1) + '°', 790, 375 + i * 155, o, { color: i ? C.blueLt : C.tealLt })));
        } finally { window.EXPLAIN.parts.end(_partC3568); } });
      }
    })));
    window.EXPLAIN.parts.leaf(ctx, "planar-two-link-arm-is-relative-to-link-1", 'label', () => (H.annotation(ctx, 'Planar two-link arm • θ₂ is relative to link 1', 640, 640, o, { align: 'center', color: C.textDim })));
    ctx.restore();
  }
  H.register('robotKinematics', { draw, fk: H.fk2, ik: H.ik2 });
})();
