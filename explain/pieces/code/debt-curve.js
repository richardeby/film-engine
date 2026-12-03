/* EXPLAIN.debtCurve.draw(ctx,V,{p,t,labels,highlight,draw:0..1,
     data:[{x,y}],xLabel:'Change steps',yLabel:'Extra effort',
     annotation:'Accumulated friction'}).
   Linear interpolation of supplied data. Default curve is invented, unitless,
   illustrative cumulative interest from technical debt, never a forecast.
   Negative/nonfinite points are rejected; empty/constant series are safe.
   y-axis starts at zero. No exponential growth law is asserted. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  const example=[{x:0,y:0},{x:1,y:1},{x:2,y:2.5},{x:3,y:4.5},{x:4,y:7.5},{x:5,y:12}];
  function series(o={}){return H.list(o.data,example,100).filter(d=>Number.isFinite(d.x)&&Number.isFinite(d.y)&&d.x>=0&&d.y>=0).map(d=>({x:d.x,y:d.y})).sort((a,b)=>a.x-b.x).filter((d,i,a)=>i===0||d.x!==a[i-1].x);}
  H.register('debtCurve',(ctx,o)=>{
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Technical debt: interest','Illustrative accumulated extra work over later changes')));
    const data=series(o),xmax=Math.max(1,...data.map(d=>d.x)),ymax=Math.max(1,...data.map(d=>d.y));
    const pts=data.map(d=>[170+d.x/xmax*820,540-d.y/ymax*315]);
    const reveal=H.unit(o.draw,1),p=F.ease.out(window.EXPLAIN.parts.progress(o.p))*reveal;
    window.EXPLAIN.parts.part(ctx, 'x-axis', 'axis', () => (H.link(ctx,[[170,540],[1080,540]],window.EXPLAIN.parts.progress(o.p),{color:C.blueLt})));window.EXPLAIN.parts.part(ctx, 'y-axis', 'axis', () => (H.link(ctx,[[170,540],[170,178]],window.EXPLAIN.parts.progress(o.p),{color:C.blueLt})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,H.str(o.yLabel,'Extra effort'),185,185,o,{max:700})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,H.str(o.xLabel,'Change steps'),630,593,o,{align:'center',max:800})));
    H.pop(ctx,640,360,window.EXPLAIN.parts.progress(o.p),()=>{for(let i=1;i<=3;i++){ const _partC1536 = window.EXPLAIN.parts.begin(ctx, 'grid-line-'+i, 'axis', undefined); try {ctx.strokeStyle=F.rgba(C.blueLt,.12);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(170,540-i*105);ctx.lineTo(1080,540-i*105);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));} finally { window.EXPLAIN.parts.end(_partC1536); } }});
    window.EXPLAIN.parts.leaf(ctx, "0", 'label', () => (H.text(ctx,'0',140,551,o,{align:'right',max:80})));
    if(pts.length>=2&&window.EXPLAIN.parts.build(p)>0){ window.EXPLAIN.parts.fragment(ctx,'interest','region',null,()=>{ const p=window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(o.p))*reveal);
      const path=F.poly(pts),partial=F.sub(path,0,p);
      window.EXPLAIN.parts.leaf(ctx, "points", 'mark', () => (H.points(ctx,[[pts[0][0],540],...partial,[partial[partial.length-1][0],540]],F.rgba(C.amber,.10),1)));
      window.EXPLAIN.parts.leaf(ctx, "glowStroke", 'mark', () => (F.glowStroke(ctx,partial,C.amber,4,.65)));
      const tip=F.at(path,p);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,tip[0],tip[1],8,C.amber,1)));
      if(window.EXPLAIN.parts.hot('interest', H.hot(o,'interest')))window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,tip[0],tip[1],13,35,F.mod(o.t*.5,1),C.coral,3,.7)));
      if(p>.98)window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,tip[0],tip[1],650,158,H.str(o.annotation,'Accumulated friction'),null,C.amber)));
    });}else if(pts.length===1)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,pts[0][0],pts[0][1],8,C.amber,window.EXPLAIN.parts.progress(o.p))));
    if(!data.length)window.EXPLAIN.parts.leaf(ctx, "no-valid-data", 'label', () => (H.text(ctx,'No valid data',420,360,o,{max:700})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Schematic, unitless example; the curve is not measured data.','Debt can add future work; its cost need not compound like a loan.')));
  },{series,example:()=>example.map(d=>({...d}))});
})();
