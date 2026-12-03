/* EXPLAIN.integral.draw(ctx,V,{p,t,labels,highlight,alpha,kind:'quadratic',
   a:0,b:2,n:8,method:'left'|'right'|'midpoint',u}). n=1..128; if omitted,
   u (or clamp(t/5)) increases n from 4 to 64. linear/quadratic/sine presets.
   partition(o) returns actual rectangles, sum and analytic signed integral.
   highlight:'rectangles'|'curve'. Bounds are ordered, no reverse integral. */
(function () {
  'use strict';const F=FLAT,C=F.C,H=EXPLAIN.math;
  const primitives={linear:x=>x*x/2+x,quadratic:x=>x*x*x/3,sine:x=>-Math.cos(x)};
  function partition(o={}){
    const kind=Object.prototype.hasOwnProperty.call(primitives,o.kind)?o.kind:'quadratic',k=EXPLAIN.functionGraph.library[kind];
    const a=H.limit(o.a,0,-5,5),b=Math.max(a+0.01,H.limit(o.b,2,-5,5)),n=H.integer(o.n,8,1,128),dx=(b-a)/n;
    const method=['left','right','midpoint'].includes(o.method)?o.method:'left',f=method==='left'?0:method==='right'?1:0.5;
    const rectangles=Array.from({length:n},(_,i)=>{const left=a+i*dx,x=left+f*dx;return{left,right:left+dx,x,height:k.f(x)};});
    return{kind,k,a,b,n,dx,method,rectangles,sum:rectangles.reduce((v,r)=>v+r.height*dx,0),exact:primitives[kind](b)-primitives[kind](a)};
  }
  function draw(ctx,V,o={}){
    const s=H.begin(ctx,V,o);if(!s)return;
    const n=H.integer(o.n,Math.round(4+60*H.limit(o.u,s.t/5,0,1)),1,128),d=partition(Object.assign({},o,{n}));
    const ys=Array.from({length:101},(_,i)=>d.k.f(F.lerp(d.a,d.b,i/100))),lo=Math.min(0,...ys),hi=Math.max(0,...ys),pad=Math.max(0.1,(hi-lo)*0.13);
    const g=H.plot({x:145,y:215,w:690,h:340,xmin:d.a,xmax:d.b,ymin:lo<0?lo-pad:0,ymax:hi+pad});
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Integral: rectangles approach signed area',d.k.formula+' on ['+H.fmt(d.a)+', '+H.fmt(d.b)+']')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx,s,g,[d.a,(d.a+d.b)/2,d.b],[lo,(lo+hi)/2,hi].filter((v,i,a)=>a.indexOf(v)===i),{x:'x'})));
    window.EXPLAIN.parts.fragment(ctx, "area", 'region', null, () => (H.area(ctx,s,g,d.k.f,d.a,d.b,C.teal)));
    d.rectangles.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, 'rectangle-'+(i+1), 'bar', () => (H.group(ctx,s,i,d.n,()=>{
      const x=g.X(r.left),y=g.Y(Math.max(0,r.height)),w=g.X(r.right)-x,h=Math.abs(g.Y(r.height)-g.Y(0));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,y,w,h,window.EXPLAIN.parts.hot(null, s.highlight==='rectangles')?C.coral:C.blue,0.55,0)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,g.Y(0)],[x,g.Y(r.height)],[x+w,g.Y(r.height)],[x+w,g.Y(0)]],C.blueLt,Math.min(2,w/5))));
    }))));
    window.EXPLAIN.parts.fragment(ctx, "curve", 'region', null, () => (H.curve(ctx,s,g,d.k.f,window.EXPLAIN.parts.hot(null, s.highlight==='curve')?C.coral:C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,d.n+' rectangles',900,220)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "sampling-caption") ? H.text(ctx,s,d.method+' samples',900,275,{color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,'Sum ≈ '+H.fmt(d.sum,4),900,365,{color:C.blueLt})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,'Integral ≈',900,455,{color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,H.fmt(d.exact,4),900,510,{color:C.amber,size:44})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,'Rectangle sum = Σ f(sample) Δx. Below-axis contributions are negative.')));ctx.restore();
  }
  H.register('integral',{draw,partition});
})();
