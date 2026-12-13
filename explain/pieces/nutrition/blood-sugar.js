/* EXPLAIN.bloodSugar.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'response'|'insulin', progress:0..1, curves:[{id,color,points}]})
   .curves: two ILLUSTRATIVE normalized curves, not measurements or GI values.
   progress reveals the chart in elapsed-time order (independent of build p).
   Custom curves use [relative time, relative rise], both 0..1. Equal portions
   of available carbohydrate are assumed; food and person alter the response.
   Insulin panel shows regulation (not insulin carrying glucose molecules). */
(function(){
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P,motion:M}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const curves=[
    {id:'faster',color:C.coral,points:[[0,0],[.08,.2],[.18,.77],[.27,.9],[.38,.65],[.52,.31],[.7,.09],[.86,.02],[1,0]]},
    {id:'slower',color:C.tealLt,points:[[0,0],[.08,.07],[.18,.2],[.3,.38],[.43,.48],[.56,.42],[.72,.26],[.87,.11],[1,.03]]},
  ];
  function crop(points,u){
    const a=points.filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])).slice().sort((x,y)=>x[0]-y[0]);
    const out=a.filter(p=>p[0]<=u);
    const next=a.find(p=>p[0]>u);
    if(next&&out.length){const prev=out[out.length-1],d=next[0]-prev[0];if(d>0)out.push([u,F.lerp(prev[1],next[1],(u-prev[0])/d)]);}
    return out;
  }
  function response(ctx,q,o){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Blood glucose after carbohydrate',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Illustrative responses; equal available-carbohydrate portions',p:P.progress(q.p)});
})));
    const x=160,y=220,w=920,h=320,u=F.clamp(K.number(o.progress,{fallback:1}));
    P.part(ctx, "axes", 'axis', () => (H.item(ctx,q,0,3,p=>{
      H.stroke(ctx,[[x,y-16],[x,y+h],[x+w+28,y+h]],C.blueLt,3,F.ease.out(p),false);
      for(let i=1;i<4;i++)H.stroke(ctx,[[x,y+i*h/4],[x+w,y+i*h/4]],F.rgba(C.blueLt,0.15),2,F.ease.out(p),false);
    })));
    const data=(Array.isArray(o.curves)?o.curves:curves).filter(d=>d&&Array.isArray(d.points));
    H.series(ctx,data.map(d=>({...d,points:crop(d.points,u)})),{...q,x,y,w,h});
    // Name the actual supplied curves, and attach the leader to an existing
    // revealed point. No invented fast/slow interpretation for caller data.
    data.slice(0,2).forEach((d,i)=>{ return P.link(ctx, "caption", 'label', d.id, () => {
      const points=crop(d.points,u);if(!points.length)return;
      const peak=points.reduce((a,b)=>b[1]>a[1]?b:a,points[0]);
      const label=typeof d.label==='string'?d.label:Array.isArray(o.curves)?'Series '+(i+1):i===0?'Faster rise':'Slower rise';
      K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx,q,[x+w*F.clamp(peak[0]),y+h*(1-F.clamp(peak[1]))],i===0?610:812,i===0?198:384,label,null,d.color||C.tealLt)));
    }); });
    {
      [
      {id:"label-glucose-rise",text:'Glucose rise',x:48,y:179},
      {id:"label-meal",text:'Meal',x:x,y:589,align:'center'},
      {id:"label-time-after-a-meal",text:'Time after a meal',x:774,y:589,align:'center'}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,p:P.progress(q.p),color:C.textDim,...caption})));
    }
    // A tiny time cursor breathes; it does not change the data or curve height.
    if(P.build(q.p)>0.95){const xx=x+w*u;P.part(ctx, "time-cursor", 'mark', () => (K.marker(ctx,{...H.dotInk,x:xx,y:y+h,rx:5+Math.sin(q.t*2)*0.7,fill:C.amber})));}
    P.leaf(ctx, "label-processing-fibre-mixed-meals-and-the-person-all-matter", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Processing, fibre, mixed meals and the person all matter.',p:P.progress(q.p)});
})));
  }
  function insulin(ctx,q){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Insulin helps regulate blood glucose',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Simplified response after a carbohydrate-containing meal',p:P.progress(q.p)});
})));
    const nodes=[['pancreas',200,308,C.blue],['muscle',1000,300,C.teal],['liver',1000,478,C.teal]];
    nodes.forEach((a,i)=>P.part(ctx, a[0], 'edge', () => (H.item(ctx,q,i,3,p=>{
      if(a[0]==='pancreas'){
        H.shape(ctx,[[108,298],[169,273],[239,282],[291,316],[223,340],[159,332]],a[3]);
        for(let k=0;k<8;k++)K.marker(ctx,{...H.dotInk,x:137+k*18,y:304+Math.sin(k)*9,rx:5,fill:C.blueLt});
      }else{K.box(ctx,{...H.boxInk,x:a[1]-112,y:a[2]-57,w:224,h:114,fill:F.mixHex(F.mixHex(C.tealDk,a[3],.4),a[3],F.smooth(F.seg(q.clock,a[0]==='muscle'?6:13,a[0]==='muscle'?6.8:13.8))),stroke:K.hot(q.highlight,{id:a[0]})?F.rgba(C.coral,K.hot(q.highlight,{id:a[0]})):undefined,radius:42});for(let k=0;k<5;k++)H.stroke(ctx,[[924,a[2]-32+k*16],[1074,a[2]-32+k*16]],C.tealDk,4);}
      if(K.hot(q.highlight,{id:a[0]}))K.marker(ctx,{...H.dotInk,x:a[1],y:a[2]-69,rx:8,fill:F.rgba(C.coral,K.hot(q.highlight,{id:a[0]}))});
    }))));
    P.part(ctx, "bloodstream", 'group', () => (H.item(ctx,q,1,3,p=>{
      // Signalling arrows stay distinct from the glucose flow below.
      F.arrow(ctx,[[300,291],[560,200],[872,290]],p,{color:C.coral,width:4,dash:[8,9]});
      F.arrow(ctx,[[300,330],[587,437],[872,475]],p,{color:C.coral,width:4,dash:[8,9]});
      K.box(ctx,{...H.boxInk,x:367,y:302,w:424,h:69,stroke:C.blueLt,radius:34});
      for(let k=0;k<7;k++){const xx=390+F.mod(q.t*20+k*53,370);K.marker(ctx,{...H.dotInk,x:xx,y:336,rx:6,fill:C.amber});}
      F.arrow(ctx,[[786,322],[840,319],[882,320]],p,{color:C.amber,width:5});
      F.arrow(ctx,[[787,353],[841,444],[883,463]],p,{color:C.amber,width:5});
    })));
    // A signal travels first; a separate glucose token then enters that tissue.
    // Glucose never rides the insulin rail. Existing arrows retain their weight.
    // The signal skirts the two captions where the fixed rail passes too close.
    const responses=[
      {start:1.2,signal:[[300,291],[375,275],[430,235],[560,200],[872,290]],uptake:[[700,336],[786,322],[840,319],[882,320],[1000,320]],x:1000,y:300},
      {start:8.2,signal:[[300,330],[587,410],[730,430],[790,450],[872,475]],uptake:[[700,336],[787,353],[841,444],[883,463],[1000,478]],x:1000,y:478}
    ];
    for(const r of responses){
      M.mover(ctx,q.clock,{start:r.start,end:r.start+2.5,path:F.sample(r.signal,false,12)});
      M.arrival(ctx,F.seg(q.clock,r.start+2.5,r.start+3),{x:r.x-112,y:r.y-57,w:224,h:114},{color:C.coral});
      M.mover(ctx,q.clock,{start:r.start+3,end:r.start+4.8,path:F.sample(r.uptake,false,12)});
      M.arrival(ctx,F.seg(q.clock,r.start+4.8,r.start+5.6),{x:r.x-112,y:r.y-57,w:224,h:114});
    }
    P.link(ctx, "label", 'label', "pancreas", () => (H.nameCall(ctx,q,[194,298],48,191,'Pancreas','Releases insulin',C.coral)));
    P.link(ctx, "label", 'label', "muscle", () => (H.nameCall(ctx,q,[890,300],894,160,'Muscle','Increases uptake')));
    P.link(ctx, "label", 'label', "liver", () => (H.nameCall(ctx,q,[890,477],894,541,'Liver','Stores glycogen')));
    P.link(ctx, "label", 'label', "bloodstream", () => (H.nameCall(ctx,q,[592,337],433,486,'Glucose in blood',null,C.amber)));
    if(q.labels)P.leaf(ctx, "label-insulin-also-reduces-liver-glucose-release", 'label', () => (K.text(ctx,{...H.ink,text:'Insulin also reduces liver glucose release.',x:48,y:625,p:P.progress(q.p),color:C.textDim})));
    P.leaf(ctx, "label-dashed-coral-insulin-signal-amber-glucose", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    K.text(ctx,{...H.noteInk,text:'Dashed coral: insulin signal. Amber: glucose.',p:P.progress(q.p)});
})));
  }
  function draw(ctx,V,o={}){const q=K.state(o,{labels:'boolean'});
    if(o.mode==='insulin'){q.clock=F.clamp(q.t,0,16);q.p=1;q.t=16;}
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{if(o.mode==='insulin')insulin(ctx,q);else response(ctx,q,o);});}
  K.register('bloodSugar',{draw,curves});
})();
