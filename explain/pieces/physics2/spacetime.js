/* EXPLAIN.spacetime.draw(ctx,V,{p,t,alpha,labels,highlight:{mass,path},
     curvature:1 [0,1], phase:0..1 optional}). A qualitative teaching diagram:
   the warped grid is an analogy, not a metric or numerical geodesic solution.
   phase moves a marker along a schematic free-fall path, not at physical speed. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), bend = H.bound(o.curvature, 1, 0, 1);
    const warp = (x, y) => [x, y + bend * 90 * Math.exp(-((x - 575) ** 2 / 95000 + (y - 350) ** 2 / 22000))];
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Gravity and curved spacetime', 'Mass and energy affect geometry; free fall follows geodesics')));
    for (let j = 0; j < 9; j++) H.scope(ctx, "grid-line-" + j, 'region', () => (H.part(ctx, s, j, 12, () => {
      const pts = []; for (let i = 0; i <= 45; i++) pts.push(warp(100 + i * 23, 225 + j * 30));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, F.rgba(C.tealLt, 0.45), 2)));
    })));
    H.scope(ctx, "grid-columns", 'region', () => (H.part(ctx, s, 6, 12, () => {
      for (let j = 0; j < 17; j++) { H.scope(ctx, "grid-line-" + j, 'region', () => {
        const pts = []; for (let i = 0; i <= 24; i++) pts.push(warp(100 + j * 64, 225 + i * 10));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, F.rgba(C.blueLt, 0.4), 2)));
      }); }
      H.reference(ctx, 'mass', 'region', () => (H.dot(ctx, 575, 395, 52, H.accent(s, 'mass', C.blue))));
      ctx.save(); ctx.beginPath(); ctx.arc(575, 395, 52, 0, F.TAU); ctx.clip();
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[540, 355], [570, 375], [565, 405], [590, 430]], C.teal, 24)));
      ctx.restore();
    })));
    const path = F.sample([[150, 240], [355, 250], [535, 280], [740, 345], [1080, 500]], false, 16);
    H.scope(ctx, "path", 'region', () => (H.part(ctx, s, 9, 12, () => {
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, path, 1, { smooth: false, color: H.accent(s, 'path', C.tealLt), width: 4 })));
      const u = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(s.t * 0.14, 1), q = F.at(F.poly(path), u);
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, q[0], q[1], 10, C.blueLt)));
    })));
    H.reference(ctx, "mass", 'label', () => (H.call(ctx, s, 'mass', 575, 395, 100, 545)));
    H.reference(ctx, "free-fall path", 'label', () => (H.call(ctx, s, 'free-fall path', 740, 345, 850, 545)));
    H.leaf(ctx, "Curvature includes time, not just space.", 'label', () => (H.label(ctx, s, 'Curvature includes time, not just space.', 160, 610)));
    H.leaf(ctx, "Grid and path are analogies; no rubber sheet or external pull.", 'label', () => (H.note(ctx, s, 'Grid and path are analogies; no rubber sheet or external pull.')));
    ctx.restore();
  }
  H.register('spacetime', { draw });
})();
