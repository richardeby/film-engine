/* EXPLAIN.circlePi.draw(ctx,V,{p,t,labels,highlight,alpha,u,diameter:1}).
   u=0..1 traces circumference and an equal-length straight segment together.
   radius on screen is fixed; diameter changes displayed units, not C/d.
   highlight:'diameter'|'circumference'. Not a physical rolling simulation. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math, M = EXPLAIN.motion, K = EXPLAIN.kit;
  const ratio = d => ({ diameter: d, circumference: Math.PI * d, ratio: Math.PI });
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, {...o,p:1,t:16}); if (!s) return;
    const time=H.limit(o.u,H.num(o.t,0)/16,0,1)*16;
    const u = F.smooth(F.seg(time,1.2,12.8)), d = H.limit(o.diameter, 1, 0.01, 1000), r = 135, x = 300, y = 330, lineX = 180, lineY = 565;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'π is circumference / diameter', 'The same ratio for every Euclidean circle.')));
    H.group(ctx, s, 0, 3, () => {
      ctx.strokeStyle = C.teal; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); window.EXPLAIN.parts.part(ctx,'circle','region',()=>window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())));
      window.EXPLAIN.parts.fragment(ctx, "diameter", 'region', null, () => (H.line(ctx, [[x-r,y],[x+r,y]], window.EXPLAIN.parts.hot(null, s.highlight === 'diameter') ? C.coral : C.blueLt, 4)));
      ctx.strokeStyle = window.EXPLAIN.parts.hot(null, s.highlight === 'circumference') ? C.coral : C.amber; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + F.TAU * u); window.EXPLAIN.parts.fragment(ctx,'circumference','region',null,()=>window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())));
      // The ruler is complete before measuring; the moving arc feeds its amber length.
      if(u<1)window.EXPLAIN.parts.unowned(ctx,()=>K.path(ctx,{points:[[lineX,lineY],[lineX+F.TAU*r,lineY]],stroke:C.blueLt,width:2,alpha:.25}));
      window.EXPLAIN.parts.fragment(ctx, "straight-length", 'region', null, () => (H.line(ctx, [[lineX,lineY],[lineX+F.TAU*r*u,lineY]], C.amber, 7)));
      for (let k = 0; k <= 3; k++) { const _partC1444 = window.EXPLAIN.parts.begin(ctx, 'diameter-tick-'+k, 'axis', undefined); try {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[lineX+k*2*r,lineY-12],[lineX+k*2*r,lineY+12]], C.blueLt, 2)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, k + 'd', lineX + k * 2 * r, 622, { align: 'center' })));
      } finally { window.EXPLAIN.parts.end(_partC1444); } }
    });
    window.EXPLAIN.parts.fragment(ctx, "diameter", 'region', null, () => (H.callout(ctx, s, { x: 335, y, lx: 540, ly: 220, text: 'Diameter d = ' + H.fmt(d), color: C.blueLt })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'Circumference C = πd', 540, 340)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'C ≈ ' + H.fmt(Math.PI * d * u, 4), 540, 394, { color: C.amber })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, 'π ≈ 3.14159', 540, 456, { size: 42 })));
    M.mover(ctx,time,{start:1.2,end:12.8,position:t=>{
      const angle=-Math.PI/2+F.TAU*F.smooth(F.seg(t,1.2,12.8));
      return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
    }});
    M.mover(ctx,time,{start:12.8,end:14.3,path:[[x,y-r],[480,170],[760,170],[760,405]],label:H.fmt(Math.PI*d,4)});
    M.arrival(ctx,F.seg(time,14.3,14.6),[530,355,380,54]);
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Matching amber lengths: one full turn is just over 3 diameters.'))); ctx.restore();
  }
  H.register('circlePi', { draw, ratio });
})();
