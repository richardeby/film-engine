/* [astro2] EXPLAIN.expansion.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'hubble'|'analogy', H0:70, scaleFactor:2, highlight:'law'|'space'|'wave'}).
   H0 in km/s/Mpc is illustrative, not a precision measurement.
   scaleFactor is a_observed/a_emitted (1..2); if omitted, t drives 1..2 in 6 s.
   .speed(distanceMpc,H0); .redshift(scaleFactor) = a_obs/a_emit - 1.
   Raisins stay the same size; the dough and inter-raisin distances expand.
   Wavelength ratios are geometric, not an animation-speed or Doppler claim. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  const speed = (d, h = 70) => A.num(d, 0, 0, 1e6) * A.num(h, 70, 1, 200);
  const redshift = (a = 2) => A.num(a, 2, 1, 2) - 1;
  function hubble(ctx, s) {
    const h = A.num(s.H0, 70, 1, 200), vmax = h * 200;
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'The expanding universe: Hubble’s law', 'Recession speed grows with distance')));
    const xy = A.reference(ctx, "chart", 'region', () => (A.chart(ctx, s, {x: 175, y: 220, w: 560, h: 320, xmax: 200, ymax: vmax * 1.1,
      xTicks: [0, 100, 200], yTicks: [0, h * 100, vmax], xLabel: 'Distance (Mpc)', yLabel: 'Recession speed (km/s)',
      series: [{id:"hubble-law",points: [[0, 0], [200, vmax]], color: A.light(s, 'law') ? C.coral : C.tealLt}]})));
    [50, 100, 150, 200].forEach((d, i) => { return A.scope(ctx, "distance-" + d + "-Mpc", 'region', () => {
      const q = xy(d, speed(d, h)); A.scope(ctx, "galaxy", 'region', () => (A.pop(ctx, q[0], q[1], window.EXPLAIN.parts.progress(A.build(s, i, 4)), () => A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, q[0], q[1], 7, 7, C.amber))))));
    }); });
    A.reference(ctx, "v = H₀ × d", 'label', () => (A.callout(ctx, s, 'v = H₀ × d', 'Nearby Hubble flow', ...xy(150, speed(150, h)), 830, 268)));
    A.reference(ctx, "Farther → faster", 'label', () => (A.callout(ctx, s, 'Farther → faster', 'Ideal trend', ...xy(80, speed(80, h)), 830, 455, {color: C.amber, i: 1, n: 2})));
    A.leaf(ctx, "note", 'label', () => (A.note(ctx, s, `H₀ = ${h} km/s/Mpc is illustrative; local motions omitted.`)));
  }
  const raisins = [[-0.34, -0.27], [0.12, -0.35], [0.34, 0.1], [-0.2, 0.3], [-0.05, 0.04]];
  function bread(ctx, x, y, factor, s, i) { return A.scope(ctx, i ? "after" : "before", 'region', () => {
    A.scope(ctx, "bread", 'region', () => (A.pop(ctx, x, y, window.EXPLAIN.parts.progress(A.build(s, i, 2)), () => {
      A.leaf(ctx, "box", 'region', () => (A.box(ctx, x - 88 * factor, y - 57 * factor, 176 * factor, 114 * factor, F.rgba(C.teal, 0.26), C.tealLt)));
      raisins.forEach((q, j) => { return A.scope(ctx, 'space', 'region', () => {
        const px = x + q[0] * 170 * factor, py = y + q[1] * 110 * factor;
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px, py, 8, 7, C.blueLt)));
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px - 2, py - 2, 2, 2, C.text)));
        if (j === 4 && A.light(s, 'space')) A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px, py, 13, 13, null, C.coral, 2)));
      }); });
    })));
  }); }
  function analogy(ctx, s) {
    const a = A.num(s.scaleFactor, 1 + A.phase(s), 1, 2);
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Expansion stretches light', 'Raisin-bread analogy: galaxies are the raisins')));
    bread(ctx, 190, 300, 1, s, 0); bread(ctx, 600, 300, a, s, 1);
    A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[310, 300], [385, 300]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: C.tealLt})));
    A.reference(ctx, 'space', 'label', () => (A.callout(ctx, s, 'Space expands', 'Bound galaxies do not', 600 + 88 * a, 300, 875, 225, {color: A.light(s, 'space') ? C.coral : C.tealLt})));
    A.leaf(ctx, "Emitted light", 'label', () => (A.text(ctx, s, 'Emitted light', 80, 475)));
    A.leaf(ctx, "Observed light", 'label', () => (A.text(ctx, s, 'Observed light', 700, 475)));
    for (let k = 0; k < 2; k++) { A.scope(ctx, "detail-" + k, 'region', () => {
      const x0 = k ? 700 : 80, lambda = 60 * (k ? a : 1), pts = [];
      for (let j = 0; j <= 220; j++) {
        const x = j * 2;
        pts.push([x0 + x, 529 + 22 * Math.sin(F.TAU * (x - s.t * 10) / lambda)]);
      }
      A.reference(ctx, 'wave', 'edge', () => (A.line(ctx, pts, k ? C.coral : C.blueLt, 4 + A.light(s, 'wave'), window.EXPLAIN.parts.progress(A.build(s, k, 2)))));
      // Wavelength rulers measure one complete cycle on each waveform.
      A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[x0 + 15, 571], [x0 + 15 + lambda, 571]], C.amber, 3, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
      for (const x of [x0 + 15, x0 + 15 + lambda]) A.scope(ctx, "detail-" + x, 'region', () => (A.line(ctx, [[x, 564], [x, 578]], C.amber, 3, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
    }); }
    A.leaf(ctx, "text", 'label', () => (A.text(ctx, s, `λobs / λemit = aobs / aemit = 1 + z = ${a.toFixed(2)}`, 80, 630, {size: 38})));
    A.leaf(ctx, "Analogy: bread has an edge; the universe need not.", 'label', () => (A.note(ctx, s, 'Analogy: bread has an edge; the universe need not.')));
  }
  function draw(ctx, V, o = {}) { A.stage(ctx, V, o, s => s.mode === 'analogy' ? analogy(ctx, s) : hubble(ctx, s)); }
  EX.expansion = {draw, speed, redshift}; EX.parts.attach(EX.expansion, "expansion"); EX.pieces.expansion = EX.expansion;
})();
