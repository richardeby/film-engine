/* EXPLAIN.uncertainty.draw(ctx,V,{p,t,alpha,labels,highlight:{position,momentum},
     squeeze:0 [-1,1]}). Minimum-uncertainty Gaussian state; squeeze changes
   widths reciprocally. model(o) gives sigmaX (x/x0), sigmaP (p*x0/hbar),
   product=.5. Curves are probability densities on fixed axes; area=1 on the
   infinite domain. Δ denotes standard deviation, not instrument error. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const model = (o = {}) => { const sigmaX = Math.exp(H.bound(o.squeeze, 0, -1, 1)); return { sigmaX, sigmaP: 0.5 / sigmaX, product: 0.5 }; };
  const density = (x, sigma) => Math.exp(-x * x / (2 * sigma * sigma)) / (Math.sqrt(2 * Math.PI) * sigma);
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o);
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Uncertainty: a trade-off in spreads', 'Δx Δp ≥ ℏ/2   •   Δ means standard deviation')));
    const cols = [[330, m.sigmaX, 'position', C.tealLt, 'x / x₀'], [950, m.sigmaP, 'momentum', C.amber, 'p x₀ / ℏ']];
    cols.forEach(([cx, sigma, key, col, unit], j) => { return H.scope(ctx, key, 'region', () => {
      H.scope(ctx, "distribution", 'region', () => (H.part(ctx, s, j, 3, () => {
        const pts = [], scale = 39, height = 100;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[cx - 225, 485], [cx + 225, 485]], C.blueLt, 2)));
        for (let k = -5; k <= 5; k++) H.scope(ctx, "detail-" + k, 'region', () => (H.line(ctx, [[cx + k * scale, 480], [cx + k * scale, 492]], C.blueLt, 2)));
        for (let i = 0; i <= 240; i++) { const u = -5.75 + 11.5 * i / 240; pts.push([cx + u * scale, 485 - density(u, sigma) * height]); }
        ctx.fillStyle = F.rgba(col, 0.16); ctx.beginPath(); ctx.moveTo(cx - 224.25, 485); F.line(ctx, pts); ctx.lineTo(cx + 224.25, 485); ctx.closePath(); H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, H.accent(s, key, col), 4)));
        const yy = 540;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[cx - sigma * scale, yy], [cx + sigma * scale, yy]], col, 4)));
        for (const sign of [-1, 1]) H.scope(ctx, "detail-" + sign, 'region', () => (H.line(ctx, [[cx + sign * sigma * scale, yy - 9], [cx + sign * sigma * scale, yy + 9]], col, 3)));
      })));
      H.reference(ctx, "call", 'label', () => (H.call(ctx, s, key + ' spread', cx, 485 - density(0, sigma) * 100, cx - 205, 220, { color: col })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, unit, cx + 40, 590, { color: C.textDim })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, 'σ = ' + H.fixed(sigma), cx - 200, 590)));
    }); });
    H.leaf(ctx, "Gaussian example: equality holds. Fixed axes; tails extend beyond view.", 'label', () => (H.note(ctx, s, 'Gaussian example: equality holds. Fixed axes; tails extend beyond view.')));
    ctx.restore();
  }
  H.register('uncertainty', { draw, model, density });
})();
