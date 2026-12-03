/* EXPLAIN.triangleAngles.draw(ctx,V,{p,t,labels,highlight,alpha,u,apex:0.4,height:0.65}).
   apex in [.2,.8], height in [.35,.9] build a Euclidean triangle on a fixed base.
   Copies of its three angle wedges rotate/translate to one straight angle.
   u=0..1 (default clamp(t/3)); highlight:0|1|2. Degrees rounded to 0.1°. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function geometry(o = {}) {
    const apex = H.limit(o.apex, 0.4, 0.2, 0.8), h = H.limit(o.height, 0.65, 0.35, 0.9);
    const pts = [[150, 525], [650, 525], [150 + 500 * apex, 525 - 450 * h]];
    const angles = pts.map((q, i) => {
      const a = pts[(i + 1) % 3], b = pts[(i + 2) % 3];
      let start = Math.atan2(a[1] - q[1], a[0] - q[0]), end = Math.atan2(b[1] - q[1], b[0] - q[0]);
      let angle = F.mod(end - start, F.TAU); if (angle > Math.PI) { start = end; angle = F.TAU - angle; }
      return { start, angle };
    }); return { pts, angles };
  }
  function wedge(ctx, x, y, start, angle, color, alpha) {
    window.EXPLAIN.parts.outline(ctx,[[x,y],...Array.from({length:33},(_,i)=>[x+95*Math.cos(start+angle*i/32),y+95*Math.sin(start+angle*i/32)]),[x,y]]);ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 95, start, start + angle); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const d = geometry(o), u = F.ease.inOut(H.limit(o.u, s.t / 3, 0, 1));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'A triangle’s angles make a straight angle', 'Euclidean plane geometry')));
    window.EXPLAIN.parts.part(ctx, 'triangle', 'group', () => (H.group(ctx, s, 0, 3, () => {
      window.EXPLAIN.parts.leaf(ctx, "poly", 'mark', () => (H.poly(ctx, d.pts, C.tealDk, 0.45, C.tealLt)));
      let targetStart = Math.PI;
      d.angles.forEach((a, i) => { const _partC1729 = window.EXPLAIN.parts.begin(ctx, 'angle-'+(i+1), 'region', undefined); try {
        const color = window.EXPLAIN.parts.hot(null, i === s.highlight) ? C.coral : [C.tealLt, C.blueLt, C.amber][i], q = d.pts[i];
        window.EXPLAIN.parts.part(ctx, 'original', 'region', () => (wedge(ctx, q[0], q[1], a.start, a.angle, color, 0.6)));
        const delta = F.mod(targetStart - a.start + Math.PI, F.TAU) - Math.PI;
        if (u > 0) window.EXPLAIN.parts.part(ctx, 'copy', 'region', () => (wedge(ctx, F.lerp(q[0], 990, u), F.lerp(q[1], 445, u), a.start + delta * u, a.angle, color, 0.9)));
        targetStart += a.angle;
        const labelPos = i === 0 ? [145, 580] : i === 1 ? [630, 580] : [q[0], q[1] - 30];
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, H.fmt(a.angle * 180 / Math.PI, 1) + '°', labelPos[0], labelPos[1], { align: 'center', color })));
      } finally { window.EXPLAIN.parts.end(_partC1729); } });
    })));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[810, 445], [1170, 445]], C.blueLt, 3, window.EXPLAIN.parts.progress(s.p))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx, s, { x: 990, y: 445, lx: 825, ly: 245, text: '180° in total', sub: 'α + β + γ = 180°' })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Wedges preserve their angles. Displayed degrees are rounded.'))); ctx.restore();
  }
  H.register('triangleAngles', { draw, geometry });
})();
