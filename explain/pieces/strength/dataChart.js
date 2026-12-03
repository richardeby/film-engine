/* EXPLAIN.dataChart.draw(ctx,V,{data:[{x,y}],p,t,labels,highlight,title,
   subtitle,xLabel,yLabel,note,yMin,yMax,color,values:true,alpha}).
   Generic linear chart: up to 200 finite points, numeric x sorted ascending.
   highlight selects a zero-based point index (string/array/object). Empty data
   is valid. Constant domains are expanded. At most 6 x and 4 y tick labels.
   plot(ctx,rect,data,o) is shared by this pack; it returns mapped data points.
   No extrapolation, curve smoothing, or implied biological measurements. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.strengthHelpers;
  const clean=(data)=>Array.isArray(data)?data.filter(d=>d&&Number.isFinite(d.x)&&Number.isFinite(d.y)).slice(0,200).map(d=>({x:d.x,y:d.y,...(d.id==null?{}:{id:String(d.id)})})).sort((a,b)=>a.x-b.x):[];
  const fmt=(v)=>Number(v.toFixed(2)).toString();
  function plot(ctx,r,input,o={}){
    const s=H.state(o),data=clean(input),[x,y,w,h]=r;
    if(!data.length){window.EXPLAIN.parts.leaf(ctx, "label-no-data", 'label', () => (H.label(ctx,'No data',x+w/2,y+h/2,s.p,{align:'center'})));return [];}
    const x0=data[0].x,x1=data[data.length-1].x,xSpan=x1-x0||1;
    let lo=H.num(o.yMin,Math.min(0,...data.map(d=>d.y))),hi=H.num(o.yMax,Math.max(...data.map(d=>d.y)));
    if(hi<=lo){hi=lo+1;}
    const map=(d)=>[x+(x1===x0?0.5:(d.x-x0)/xSpan)*w,y+h-(d.y-lo)/(hi-lo)*h];
    const points=data.map(map);
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.item(ctx,s.p,0,3,x+w/2,y+h/2,()=>{
      for(let j=0;j<4;j++){
        const yy=y+h-j*h/3;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,yy],[x+w,yy]],F.rgba(C.blueLt,0.18),2)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,fmt(lo+(hi-lo)*j/3),x-20,yy+12,s.p,{align:'right',color:C.textDim})));
      }
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,y],[x,y+h],[x+w,y+h]],C.blueLt,3)));
    })));
    // Clip intentionally, including user-supplied points outside an explicit domain.
    ctx.save(); if(!window.EXPLAIN.parts.enabled(ctx)){ctx.beginPath();ctx.rect(x-10,y-10,w+20,h+20);ctx.clip();}
    if(points.length>1){
      const P=F.poly(points),built=F.sub(P,0,F.ease.out(H.part(s.p,1,3)));
      if(window.EXPLAIN.parts.enabled(ctx)){window.EXPLAIN.parts.part(ctx,'curve','region',()=>{ctx.save();try{ctx.beginPath();ctx.rect(x-10,y-10,w+20,h+20);ctx.clip();window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,built,o.color||C.tealLt,5)));}finally{ctx.restore();}});}else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,built,o.color||C.tealLt,5)));
    }
    points.forEach((pt,i)=>window.EXPLAIN.parts.enabled(ctx) && (pt[0]<x-10||pt[0]>x+w+10||pt[1]<y-10||pt[1]>y+h+10) ? undefined : window.EXPLAIN.parts.part(ctx, data[i].id || ('point-' + data[i].x), 'node', () => (H.item(ctx,s.p,i,data.length,...pt,()=>{
      window.EXPLAIN.parts.leaf(ctx, String(i), 'mark', () => (H.dot(ctx,...pt,7,H.hot(o.highlight,String(i))?C.coral:o.color||C.tealLt)));
      if(H.hot(o.highlight,String(i)))window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,...pt,s.t)));
    }))));ctx.restore();
    {
      const n=Math.min(6,data.length),indices=Array.from({length:n},(_,i)=>n===1?0:Math.round(i*(data.length-1)/(n-1)));
      indices.forEach(i=>{
        window.EXPLAIN.parts.link(ctx, "label", 'label', data[i].id || ('point-' + data[i].x), () => (H.label(ctx,fmt(data[i].x),points[i][0],y+h+47,H.part(s.p,i,data.length),{align:'center',color:C.textDim})));
        if(o.values===true)window.EXPLAIN.parts.link(ctx, "label", 'label', data[i].id || ('point-' + data[i].x), () => (H.label(ctx,fmt(data[i].y),points[i][0],Math.max(y+38,Math.min(y+h-20,points[i][1]-24)),H.part(s.p,i,data.length),{align:'center'})));
      });
    }
    return points;
  }
  function draw(ctx,V,o={}){
    const s=H.state(o);if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o.title||'Data chart',o.subtitle||'Linear axes | supplied data',s)));
    window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,o.yLabel||'Value',145,190,s.p,{color:C.textDim})));
    plot(ctx,[145,235,980,300],o.data||[],o);
    window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,o.xLabel||'Time',635,625,s.p,{align:'center',color:C.textDim})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o.note||'Values come from the supplied dataset.',s)));ctx.restore();
  }
  H.register('dataChart',{draw,plot,clean});
window.EXPLAIN.parts.attach(window.EXPLAIN.dataChart, 'dataChart', 3, ['plot']);
})();
