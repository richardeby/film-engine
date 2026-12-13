/* EXPLAIN.qubit.draw(ctx,V,{p,t,alpha,labels,highlight:{state,probability},
     theta:Math.PI/2 [0,pi], phi:0 radians, measured:false, outcome:0|1}).
   Pure qubit on a simplified Bloch sphere, measurement in the Z basis.
   model(o) returns Bloch x,y,z and P0,P1 (premeasurement probabilities), plus
   displayed vector. Outcome is caller-selected, not a simulated Born draw.
   No mixed states, global phase, multi-qubit entanglement or physical spin path. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C,K=window.EXPLAIN.kit;
  function model(o = {}) {
    const theta = H.bound(o.theta, Math.PI / 2, 0, Math.PI), phi = F.mod(K.num(o.phi), F.TAU);
    const P0 = Math.cos(theta / 2) ** 2, P1 = Math.sin(theta / 2) ** 2;
    const before = [Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta)];
    // Impossible requested outcomes are mapped to the certain result at the poles.
    let outcome = o.outcome === 1 ? 1 : 0;
    if (P0 < 1e-14) outcome = 1; else if (P1 < 1e-14) outcome = 0;
    return { theta, phi, P0, P1, before, outcome, vector: o.measured === true ? [0, 0, outcome ? -1 : 1] : before };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o), cx = 350, cy = 365, r = 165;
    const tilt = 0.94, depth = Math.sqrt(1 - tilt * tilt);
    const project = (v) => [cx + r * v[0], cy - r * (tilt * v[2] + depth * v[1])];
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'A qubit on the Bloch sphere', '|ψ⟩ = cos(θ/2)|0⟩ + exp(iφ) sin(θ/2)|1⟩')));
    H.scope(ctx, "sphere", 'region', () => (H.part(ctx, s, 0, 4, () => {
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, cx, cy, r, F.rgba(C.blue, 0.14))));
      ctx.strokeStyle = C.tealLt; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, F.TAU); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      ctx.beginPath(); ctx.ellipse(cx, cy, r, r * depth, 0, 0, F.TAU); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      const meridian = [];
      for (let i = 0; i <= 100; i++) { const a = i * F.TAU / 100; meridian.push(project([Math.cos(a) / Math.SQRT2, Math.cos(a) / Math.SQRT2, Math.sin(a)])); }
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, meridian, C.tealLt, 2)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [project([0, 0, -1.1]), project([0, 0, 1.1])], C.blueLt, 2)));
      const q = project(m.vector);
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[cx, cy], q], 1, { color: H.accent(s, 'state', C.coral), width: 5 })));
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, q[0], q[1], 9, C.coral)));
    })));
    H.leaf(ctx, "|0⟩", 'label', () => (H.content(ctx, s, '|0⟩', cx, 175, { align: 'center' })));
    H.leaf(ctx, "|1⟩", 'label', () => (H.content(ctx, s, '|1⟩', cx, 580, { align: 'center' })));
    H.leaf(ctx, "Z measurement probabilities", 'label', () => (H.label(ctx, s, 'Z measurement probabilities', 690, 220)));
    [m.P0, m.P1].forEach((p, i) => { return H.scope(ctx, "P" + i, 'region', () => {
      H.scope(ctx, "probability", 'region', () => (H.part(ctx, s, i + 1, 4, () => {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 700, 280 + i * 140, 430, 34, C.ink, 12)));
        if (p > 0) H.reference(ctx, 'probability', 'region', () => (H.box(ctx, 700, 280 + i * 140, 430 * p, 34, H.accent(s, 'probability', i ? C.blueLt : C.tealLt), 12)));
      })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, 'P(' + i + ') = ' + H.fixed(p * 100, 1) + '%', 700, 365 + i * 140)));
    }); });
    const q = project(m.vector);
    H.reference(ctx, "call", 'label', () => (H.call(ctx, s, o.measured === true ? 'recorded |' + m.outcome + '⟩' : 'state vector', q[0], q[1], 60, 615)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, o.measured === true ? 'Bars show prior probabilities; arrow shows the selected result.' : 'Pure state, not a physical ball; θ and φ specify its direction.')));
    ctx.restore();
  }
  H.register('qubit', { draw, model });
})();
