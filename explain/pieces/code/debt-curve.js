/* EXPLAIN.debtCurve.draw(ctx,V,{p,t,labels,highlight,draw:0..1,
     data:[{x,y}],xLabel:'Change steps',yLabel:'Extra effort',
     annotation:'Accumulated friction'}).
   Linear interpolation of supplied data. Default curve is invented, unitless,
   illustrative cumulative interest from technical debt, never a forecast.
   Negative/nonfinite points are rejected; empty/constant series are safe.
   y-axis starts at zero. No exponential growth law is asserted. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  const example=[{x:0,y:0},{x:1,y:1},{x:2,y:2.5},{x:3,y:4.5},{x:4,y:7.5},{x:5,y:12}];
  function series(o={}){return H.list(o.data,example,100).filter(d=>Number.isFinite(d.x)&&Number.isFinite(d.y)&&d.x>=0&&d.y>=0).map(d=>({x:d.x,y:d.y})).sort((a,b)=>a.x-b.x).filter((d,i,a)=>i===0||d.x!==a[i-1].x);}
  K.register('debtCurve',{series,example:()=>example.map(d=>({...d})),draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Technical debt: interest','Illustrative accumulated extra work over later changes')));
    const data=series(o),xmax=Math.max(1,...data.map(d=>d.x)),ymax=Math.max(1,...data.map(d=>d.y));
    const pts=data.map(d=>[170+d.x/xmax*820,540-d.y/ymax*315]);
    const reveal=K.number(o.draw,{fallback:1,min:0,max:1}),p=F.ease.out(P.progress(o.p))*reveal;
    P.part(ctx, 'x-axis', 'axis', () => (H.link(ctx,[[170,540],[1080,540]],P.progress(o.p),{color:C.blueLt})));P.part(ctx, 'y-axis', 'axis', () => (H.link(ctx,[[170,540],[170,178]],P.progress(o.p),{color:C.blueLt})));
    P.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(o.yLabel??'Extra effort'),185,185,o,{max:700})));
    P.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(o.xLabel??'Change steps'),630,593,o,{align:'center',max:800})));
    H.pop(ctx,640,360,P.progress(o.p),()=>{for(let i=1;i<=3;i++){ const _partC1536 = P.begin(ctx, 'grid-line-'+i, 'axis', undefined); try {ctx.strokeStyle=F.rgba(C.blueLt,.12);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(170,540-i*105);ctx.lineTo(1080,540-i*105);P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));} finally { P.end(_partC1536); } }});
    P.leaf(ctx, "0", 'label', () => (H.text(ctx,'0',140,551,o,{align:'right',max:80})));
    if(pts.length>=2&&P.build(p)>0){ P.fragment(ctx,'interest','region',null,()=>{ const p=P.progress(F.ease.out(P.progress(o.p))*reveal);
      const path=F.poly(pts),partial=F.sub(path,0,p);
      P.leaf(ctx, "points", 'mark', () => (H.points(ctx,[[pts[0][0],540],...partial,[partial[partial.length-1][0],540]],F.rgba(C.amber,.10),1)));
      P.leaf(ctx, "glowStroke", 'mark', () => (F.glowStroke(ctx,partial,C.amber,4,.65)));
      const tip=F.at(path,p);P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,tip[0],tip[1],8,C.amber,1)));
      if(P.hot('interest', H.hot(o,'interest')))P.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,tip[0],tip[1],13,35,F.mod(o.t*.5,1),C.coral,3,.7)));
      if(p>.98)P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:tip[0],y:tip[1],lx:650,ly:158,text:String(o.annotation??'Accumulated friction'),sub:null,color:C.amber,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    });}else if(pts.length===1)P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,pts[0][0],pts[0][1],8,C.amber,P.progress(o.p))));
    if(!data.length)P.leaf(ctx, "no-valid-data", 'label', () => (H.text(ctx,'No valid data',420,360,o,{max:700})));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Schematic, unitless example; the curve is not measured data.','Debt can add future work; its cost need not compound like a loan.')));
  
    });
  }});
})();
