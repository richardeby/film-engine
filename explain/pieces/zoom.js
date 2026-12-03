/* ============================================================================
   explain/pieces/zoom.js [explain-lab]: a seamless zoom from one level to the next.
   ----------------------------------------------------------------------------
   EXPLAIN.zoom.portal(ctx, W, H, p, o)
     The outer level keeps flying in toward its focus while the inner level
     opens from that same point in a growing circle, itself zooming from small
     to its resting size, so the two scales read as one continuous move.
     o: {outer(ctx, V), V0, V1: the outer level's views (V1 is zoomed in on the
         focus), inner(ctx, V), U0, U1: the inner level's views, focus: [x, y]
         screen point (default: the screen centre), ring: colour}
     p 0..1. The camera eases in and out; the circle opens over the second half.
   EXPLAIN.zoom.levelChip(ctx, text, p): a small chip naming the new level.
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;

  function portal(ctx, W, H, p, o) {
    p = F.clamp(p);
    const e = F.ease.inOut(p);
    const Vo = F.zoomView(o.V0, o.V1, e, W, H);
    const fw = o.focusWorld ? F.pt(o.focusWorld, Vo) : null;   // the focus rides with the outer camera
    const fx = fw ? fw[0] : o.focus ? o.focus[0] : W / 2, fy = fw ? fw[1] : o.focus ? o.focus[1] : H / 2;
    const q = F.seg(p, 0.35, 1), r = Math.hypot(W, H) * F.ease.in(q) * 1.02;
    if (r < Math.hypot(W, H)) EX.parts.part(ctx,'outer','group',()=>o.outer(ctx, Vo, e));
    if (q > 0) {
      const Vi = F.zoomView(o.U0, o.U1, F.ease.out(q), W, H);
      const _parts0=EX.parts.begin(ctx, 'inner', 'group', undefined);
    ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, Math.max(0.5, r), 0, F.TAU); ctx.clip();
      o.inner(ctx, Vi, q);
      ctx.restore();
EX.parts.end(_parts0);
          if (q < 1) {   const _parts1=EX.parts.begin(ctx, 'rim', 'mark', undefined, 'inner');
    // the lens rim
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = F.rgba(o.ring || C.tealLt, 0.55 * (1 - q)); ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(fx, fy, r, 0, F.TAU); ctx.stroke();
        ctx.strokeStyle = F.rgba(o.ring || C.tealLt, 0.18 * (1 - q)); ctx.lineWidth = 22;
        ctx.beginPath(); ctx.arc(fx, fy, r + 4, 0, F.TAU); ctx.stroke();
        ctx.restore();
EX.parts.end(_parts1);
          }
    }
    return { outerView: Vo };
  }

  EX.zoom = { portal };
  EX.parts.attach(EX.zoom, 'zoom', 4, ['portal']);
  EX.pieces.zoom = EX.zoom;
})();
