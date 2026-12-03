/* EXPLAIN.radialVelocity.draw(ctx,V,{p,t,alpha,labels,highlight,phase})
   phase default mod(t/8,1); observer BELOW the top-view orbit schematic,
   lying in its plane (the orbit is therefore edge-on to that observer).
   state(phase) -> starX,starY,planetX,planetY,vr (positive = receding).
   Displacements and spectral shifts exaggerated; circular orbit. Highlight
   star, planet, barycentre, spectrum. Spectrum is a generic absorption line. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  function state(phase) {
    const a = H.num(phase, 0) * F.TAU;
    return { starX: 35 * Math.cos(a), starY: 35 * Math.sin(a),
      planetX: -210 * Math.cos(a), planetY: -210 * Math.sin(a), vr: -Math.cos(a) };
  }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const phase = H.unit(o.phase, F.mod(o.t / 8, 1)), s = state(phase), toward = s.vr < -0.001;
    const col = toward ? C.blueLt : s.vr > 0.001 ? C.coral : C.text;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Finding planets: radial velocity', 'Star and planet orbit their shared centre of mass')));
    H.item(ctx, o, 0, 3, 350, 337, () => {
      // The orbit is seen from above; the observer lies below in its plane.
      // Stellar orbital radius is exaggerated independently of the planet's.
      H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 210, C.blueLt, 0.22, 2))); H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 35, C.blueLt, 0.35, 2)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-10, 0], [10, 0]], C.tealLt))); H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[0, -10], [0, 10]], C.tealLt)));
      H.reference(ctx, 'star', 'region', () => (H.star(ctx, s.starX, s.starY, 24, C.amber, o.t, H.hot(o, 'star'))));
      H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, s.planetX, s.planetY, 12, C.tealLt)));
      if (H.hot(o, 'planet')) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, s.planetX, s.planetY, 20, C.coral)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[s.starX, s.starY], [s.starX - 48 * Math.sin(phase * F.TAU), s.starY + 48 * Math.cos(phase * F.TAU)]],
        1, { color: col, width: 3 })));
    });
    H.reference(ctx, 'barycentre', 'label', () => (H.callout(ctx, o, 'barycentre', 350, 337, 70, 185, 'Shared centre')));
    H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[350, 555], [350, 575]], F.ease.out(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))), { color: C.tealLt })));
    H.leaf(ctx, "Observer below ↓", 'label', () => (H.label(ctx, o, 'Observer below ↓', 350, 648, { align: 'center' })));
    H.leaf(ctx, "Top view of orbit", 'label', () => (H.label(ctx, o, 'Top view of orbit', 350, 610, { align: 'center', color: C.textDim })));
    H.leaf(ctx, "Absorption line", 'label', () => (H.label(ctx, o, 'Absorption line', 900, 186, { align: 'center' })));
    H.scope(ctx, "spectrum", 'region', () => (H.item(ctx, o, 1, 3, 0, 0, () => {
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, 650, 218, 550, 104, C.textDim, 1)));
      const rest = 925, shifted = rest + s.vr * 95;
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[rest, 211], [rest, 330]], C.tealDk, 2, 0.8)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[shifted, 229], [shifted, 310]], C.ink, 12)));
      H.reference(ctx, 'spectrum', 'edge', () => (H.line(ctx, [[shifted - 12, 333], [shifted + 12, 333]], H.hot(o, 'spectrum') ? C.coral : col, 4)));
    })));
    H.leaf(ctx, "Shorter λ", 'label', () => (H.content(ctx, o, 'Shorter λ', 650, 372, { color: C.blueLt })));
    H.leaf(ctx, "Longer λ", 'label', () => (H.content(ctx, o, 'Longer λ', 1200, 372, { align: 'right', color: C.coral })));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, o, toward ? 'Toward us → blueshift' : s.vr > 0.001 ? 'Away from us → redshift' : 'No radial shift at this instant',
      925, 438, { align: 'center', color: col })));
    const pts = Array.from({ length: 161 }, (_, i) => [i / 160, state(i / 160).vr]);
    const map = H.leaf(ctx, "chart", 'region', () => (H.chart(ctx, pts, [695, 485, 460, 100], [0, 1, -1.2, 1.2], C.tealLt, window.EXPLAIN.parts.progress(H.build(o, 2, 3)))));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [map(0, 0), map(1, 0)], C.blueLt, 1, 0.4 * window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    const xy = map(phase, s.vr); H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, xy[0], xy[1], 7 * F.ease.out(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))), col)));
    H.leaf(ctx, "Radial velocity vs time", 'label', () => (H.content(ctx, o, 'Radial velocity vs time', 925, 641, { align: 'center' })));
    H.leaf(ctx, "Wobble and shift exaggerated. Thin line: rest wavelength.", 'label', () => (H.note(ctx, o, 'Wobble and shift exaggerated. Thin line: rest wavelength.')));
    ctx.restore();
  }
  EX.radialVelocity = { draw, state }; EX.parts.attach(EX.radialVelocity, "radialVelocity"); EX.pieces.radialVelocity = EX.radialVelocity;
})();
