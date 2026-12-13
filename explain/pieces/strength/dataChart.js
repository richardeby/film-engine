/* EXPLAIN.dataChart.draw(ctx,V,{data:[{x,y}],p,t,labels,highlight,title,
   subtitle,xLabel,yLabel,note,yMin,yMax,color,values:true,alpha}).
   Generic linear chart: up to 200 finite points, numeric x sorted ascending.
   highlight selects a zero-based point index (string/array/object). Empty data
   is valid. Constant domains are expanded. At most 6 x and 4 y tick labels.
   plot(ctx,rect,data,o) is shared by this pack; it returns mapped data points.
   No extrapolation, curve smoothing, or implied biological measurements. */
(function(){
  'use strict';
  const {strengthHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const clean=(data)=>Array.isArray(data)?data.filter(d=>d&&Number.isFinite(d.x)&&Number.isFinite(d.y)).slice(0,200).map(d=>({x:d.x,y:d.y,...(d.id==null?{}:{id:String(d.id)})})).sort((a,b)=>a.x-b.x):[];
  const fmt=(v)=>Number(v.toFixed(2)).toString();
  function plot(ctx,r,input,o={}){
    const s=K.state(o,{labels:'boolean'}),data=clean(input),[x,y,w,h]=r;
    if(!data.length){P.leaf(ctx, "label-no-data", 'label', () => (K.text(ctx,{...H.ink,text:'No data',x:x+w/2,y:y+h/2,p:P.progress(s.p),align:'center'})));return [];}
    const x0=data[0].x,x1=data[data.length-1].x,xSpan=x1-x0||1;
    let lo=K.number(o.yMin,{fallback:Math.min(0,...data.map(d=>d.y))}),hi=K.number(o.yMax,{fallback:Math.max(...data.map(d=>d.y))});
    if(hi<=lo){hi=lo+1;}
    const map=(d)=>[x+(x1===x0?0.5:(d.x-x0)/xSpan)*w,y+h-(d.y-lo)/(hi-lo)*h];
    const points=data.map(map);
    P.leaf(ctx, "axes", 'axis', () => (H.item(ctx,s.p,0,3,x+w/2,y+h/2,()=>{
      for(let j=0;j<4;j++){
        const yy=y+h-j*h/3;
        H.line(ctx,[[x,yy],[x+w,yy]],F.rgba(C.blueLt,0.18),2);
        K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:fmt(lo+(hi-lo)*j/3),x:x-20,y:yy+12,p:P.progress(s.p),align:'right',color:C.textDim})));
      }
      H.line(ctx,[[x,y],[x,y+h],[x+w,y+h]],C.blueLt,3);
    })));
    // Clip intentionally, including user-supplied points outside an explicit domain.
    ctx.save(); if(!P.enabled(ctx)){ctx.beginPath();ctx.rect(x-10,y-10,w+20,h+20);ctx.clip();}
    if(points.length>1){
      const pathModel=F.poly(points),built=F.sub(pathModel,0,F.ease.out(K.progress(s.p,{i:1,n:3,spread:.42})));
      if(P.enabled(ctx)){P.part(ctx,'curve','region',()=>{ctx.save();try{ctx.beginPath();ctx.rect(x-10,y-10,w+20,h+20);ctx.clip();H.line(ctx,built,o.color||C.tealLt,5);}finally{ctx.restore();}});}else H.line(ctx,built,o.color||C.tealLt,5);
    }
    points.forEach((pt,i)=>P.enabled(ctx) && (pt[0]<x-10||pt[0]>x+w+10||pt[1]<y-10||pt[1]>y+h+10) ? undefined : P.part(ctx, data[i].id || ('point-' + data[i].x), 'node', () => (H.item(ctx,s.p,i,data.length,...pt,()=>{
      H.dot(ctx,...pt,7,K.hot(o.highlight,{id:String(i)})?C.coral:o.color||C.tealLt);
      if(K.hot(o.highlight,{id:String(i)}))H.pulse(ctx,...pt,s.t);
    }))));ctx.restore();
    {
      const n=Math.min(6,data.length),indices=Array.from({length:n},(_,i)=>n===1?0:Math.round(i*(data.length-1)/(n-1)));
      indices.forEach(i=>{
        P.link(ctx, "label", 'label', data[i].id || ('point-' + data[i].x), () => (K.text(ctx,{...H.ink,text:fmt(data[i].x),x:points[i][0],y:y+h+47,p:K.progress(s.p,{i,n:data.length,spread:.42}),align:'center',color:C.textDim})));
        if(o.values===true)P.link(ctx, "label", 'label', data[i].id || ('point-' + data[i].x), () => (K.text(ctx,{...H.ink,text:fmt(data[i].y),x:points[i][0],y:Math.max(y+38,Math.min(y+h-20,points[i][1]-24)),p:K.progress(s.p,{i,n:data.length,spread:.42}),align:'center'})));
      });
    }
    return points;
  }
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:o.title||'Data chart',x:60,y:65,p:P.progress(s.p),size:46});
    if (o.subtitle||'Linear axes | supplied data') K.text(ctx,{...H.ink,text:o.subtitle||'Linear axes | supplied data',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:o.yLabel||'Value',x:145,y:190,p:P.progress(s.p),color:C.textDim})));
    const points=plot(ctx,[145,235,980,300],o.data||[],o);
    K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:o.xLabel||'Time',x:635,y:625,p:P.progress(s.p),align:'center',color:C.textDim})));
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:o.note||'Values come from the supplied dataset.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));return points;});
  }
  K.register('dataChart',{draw,plot,clean});
P.attach(window.EXPLAIN.dataChart, 'dataChart', 3, ['plot']);
})();
