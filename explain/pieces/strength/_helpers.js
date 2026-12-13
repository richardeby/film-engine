/* Strength pack shared helpers. Load after flat.js/film.js and before this pack.
   Every public piece: draw(ctx, V, {p:1,t:0,labels:true,highlight,alpha:1,...}).
   V maps a 1280x720 local panel to screen: {ox:0,oy:0,s:1} by default.
   No canvas creation, external assets, random state, or frame accumulation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, K=EX.kit, P=EX.parts;
  const H = {labelPart:{id:'label',kind:'label',mode:'leaf'}};

  // not in EXPLAIN.kit: back-rise and exact transform order.
  H.item = (ctx, p, i, n, x, y, fn) => {
    const q = K.progress(p,{i,n,spread:.42}); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 10 * (1 - e)); ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e); ctx.translate(-x, -y);
    fn(q); ctx.restore();
  };
  // not in EXPLAIN.kit: pre-path stroke style order.
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash = []) => { return P.leaf(ctx, "line", 'edge', () => {
    if (pts.length < 2) return;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.setLineDash([]);
  }); };
  // not in EXPLAIN.kit: pre-path fill style order.
  H.dot = (ctx, x, y, r, color) => { return P.leaf(ctx, "dot", 'mark', () => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill(); }); };
  // not in EXPLAIN.kit: pre-path fill style order.
  H.box = (ctx, x, y, w, h, color = C.indigo, r = 18) => { return P.leaf(ctx, "box", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, Math.max(0, w), Math.max(0, h), r); ctx.fill();
  }); };
  // not in EXPLAIN.kit: closed FLAT.spline geometry.
  H.blob = (ctx, pts, color) => { ctx.fillStyle = color; ctx.beginPath(); F.spline(ctx, pts, true); ctx.fill(); };

  // not in EXPLAIN.kit: authored sinusoidal glow radius
  H.pulse = (ctx, x, y, t, p = 1) => P.leaf(ctx, "pulse", 'mark', () => (F.glow(ctx, x, y, 22 + 3 * Math.sin(t * 2), C.amber, 0.3 * p)));
  
  // Shared authored options are data; EXPLAIN.kit owns their drawing.
  H.ink={shadow:true,part:H.labelPart};
  H.unit={fallback:1,min:0,max:1};
  H.callInk={color:C.tealLt,part:H.labelPart};

  H.titlePart={id:'title',kind:'title',mode:'leaf'};

  EX.strengthHelpers = H;
})();
