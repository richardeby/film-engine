/* EXPLAIN.lightClock.draw(ctx,V,{p,t,alpha,labels,highlight:{path,mirrors},
     beta:0.6 [0,.9], phase:0..1 optional}). phase is one LAB-frame round trip;
   absent phase loops with t (rest period 2 animation seconds). Same pair of
   emission/return events in two inertial frames. model(o) gives beta,gamma.
   Transverse mirror spacing is identical; no acceleration or twin paradox. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const model = (o = {}) => { const beta = H.bound(o.beta, 0.6, 0, 0.9); return { beta, gamma: 1 / Math.sqrt(1 - beta * beta) }; };
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o), h = 120;
    const u = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(s.t / (2 * m.gamma), 1);
    const dy = u < 0.5 ? -2 * h * u : -2 * h * (1 - u), dx = 2 * h * m.beta * m.gamma;
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'A light clock: time dilation', 'Two descriptions of the same emission and return')));
    H.reference(ctx, "rest-clock", 'label', () => (H.label(ctx, s, "Clock's rest frame", 95, 210)));
    H.reference(ctx, "lab-clock", 'label', () => (H.label(ctx, s, 'Lab frame: moving clock', 670, 210)));
    H.scope(ctx, "rest-clock", 'region', () => (H.part(ctx, s, 0, 4, () => {
      for (const y of [290, 410]) H.scope(ctx, "detail-" + y, 'region', () => (H.box(ctx, 265, y - 6, 70, 12, H.accent(s, 'mirrors', C.tealLt), 6)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[300, 410], [300, 290]], C.blueLt, 3, [6, 7])));
      H.leaf(ctx, "photon", 'region', () => (H.photon(ctx, 300, 410 + dy, s.t)));
    })));
    H.scope(ctx, "lab-clock", 'region', () => (H.part(ctx, s, 1, 4, () => {
      for (const y of [290, 410]) { H.scope(ctx, "detail-" + y, 'region', () => {
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[650, y], [650 + dx, y]], F.rgba(C.blueLt, 0.35), 2, [5, 7])));
        H.reference(ctx, 'mirrors', 'region', () => (H.box(ctx, 615 + dx * u, y - 6, 70, 12, H.accent(s, 'mirrors', C.tealLt), 6)));
      }); }
      const path = [[650, 410], [650 + dx / 2, 290], [650 + dx, 410]];
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, path, C.blueLt, 3, [7, 8])));
      H.leaf(ctx, "glowStroke", 'mark', () => (F.glowStroke(ctx, F.sub(F.poly(path), 0, u), H.accent(s, 'path', C.amber), 3, 0.75)));
      H.leaf(ctx, "photon", 'region', () => (H.photon(ctx, 650 + dx * u, 410 + dy, s.t)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[665, 250], [785, 250]], window.EXPLAIN.parts.progress(H.step(s, 1)), { color: C.tealLt })));
    })));
    H.reference(ctx, "rest-clock", 'label', () => (H.call(ctx, s, 'vertical light path', 300, 350, 80, 495)));
    H.reference(ctx, "lab-clock", 'label', () => (H.call(ctx, s, 'longer light path', 650 + dx / 2, 290, 805, 495)));
    H.reference(ctx, "rest-clock", 'label', () => (H.label(ctx, s, 'Δτ / T₀ = ' + H.fixed(u), 100, 555)));
    H.reference(ctx, "lab-clock", 'label', () => (H.label(ctx, s, 'Δt / T₀ = ' + H.fixed(u * m.gamma), 805, 555)));
    H.reference(ctx, "time-dilation", 'label', () => (H.label(ctx, s, 'Δt = γ Δτ', 100, 610, { size: 44 })));
    H.reference(ctx, "Lorentz-factor", 'label', () => (H.label(ctx, s, 'γ = 1 / √(1 − β²) = ' + H.fixed(m.gamma), 560, 610)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'T₀: rest round trip   •   β = v/c = ' + H.fixed(m.beta) + '   •   c unchanged; slowed.')));
    ctx.restore();
  }
  H.register('lightClock', { draw, model });
})();
