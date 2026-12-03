/* EXPLAIN.bloodSugar.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'response'|'insulin', progress:0..1, curves:[{id,color,points}]})
   .curves: two ILLUSTRATIVE normalized curves, not measurements or GI values.
   progress reveals the chart in elapsed-time order (independent of build p).
   Custom curves use [relative time, relative rise], both 0..1. Equal portions
   of available carbohydrate are assumed; food and person alter the response.
   Insulin panel shows regulation (not insulin carrying glucose molecules). */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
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
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Blood glucose after carbohydrate','Illustrative responses; equal available-carbohydrate portions')));
    const x=160,y=220,w=920,h=320,u=F.clamp(H.num(o.progress,1));
    window.EXPLAIN.parts.part(ctx, "axes", 'axis', () => (H.item(ctx,q,0,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[x,y-16],[x,y+h],[x+w+28,y+h]],C.blueLt,3,F.ease.out(p),false)));
      for(let i=1;i<4;i++)window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[x,y+i*h/4],[x+w,y+i*h/4]],F.rgba(C.blueLt,0.15),2,F.ease.out(p),false)));
    })));
    const data=(Array.isArray(o.curves)?o.curves:curves).filter(d=>d&&Array.isArray(d.points));
    H.series(ctx,data.map(d=>({...d,points:crop(d.points,u)})),{...q,x,y,w,h});
    // Name the actual supplied curves, and attach the leader to an existing
    // revealed point. No invented fast/slow interpretation for caller data.
    data.slice(0,2).forEach((d,i)=>{ return window.EXPLAIN.parts.link(ctx, "caption", 'label', d.id, () => {
      const points=crop(d.points,u);if(!points.length)return;
      const peak=points.reduce((a,b)=>b[1]>a[1]?b:a,points[0]);
      const label=typeof d.label==='string'?d.label:Array.isArray(o.curves)?'Series '+(i+1):i===0?'Faster rise':'Slower rise';
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx,q,[x+w*F.clamp(peak[0]),y+h*(1-F.clamp(peak[1]))],i===0?610:812,i===0?198:384,label,null,d.color||C.tealLt)));
    }); });
    {
      window.EXPLAIN.parts.leaf(ctx, "label-glucose-rise", 'label', () => (H.text(ctx,'Glucose rise',48,179,q.p,36,C.textDim)));
      window.EXPLAIN.parts.leaf(ctx, "label-meal", 'label', () => (H.text(ctx,'Meal',x,589,q.p,36,C.textDim,'center')));
      window.EXPLAIN.parts.leaf(ctx, "label-time-after-a-meal", 'label', () => (H.text(ctx,'Time after a meal',774,589,q.p,36,C.textDim,'center')));
    }
    // A tiny time cursor breathes; it does not change the data or curve height.
    if(window.EXPLAIN.parts.build(q.p)>0.95){const xx=x+w*u;window.EXPLAIN.parts.part(ctx, "time-cursor", 'mark', () => (H.dot(ctx,xx,y+h,5+Math.sin(q.t*2)*0.7,C.amber)));}
    window.EXPLAIN.parts.leaf(ctx, "label-processing-fibre-mixed-meals-and-the-person-all-matter", 'label', () => (H.note(ctx,q,'Processing, fibre, mixed meals and the person all matter.')));
  }
  function insulin(ctx,q){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Insulin helps regulate blood glucose','Simplified response after a carbohydrate-containing meal')));
    const nodes=[['pancreas',200,308,C.blue],['muscle',1000,300,C.teal],['liver',1000,478,C.teal]];
    nodes.forEach((a,i)=>window.EXPLAIN.parts.part(ctx, a[0], 'edge', () => (H.item(ctx,q,i,3,p=>{
      if(a[0]==='pancreas'){
        window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (H.shape(ctx,[[108,298],[169,273],[239,282],[291,316],[223,340],[159,332]],a[3])));
        for(let k=0;k<8;k++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,137+k*18,304+Math.sin(k)*9,5,C.blueLt)));
      }else{window.EXPLAIN.parts.leaf(ctx, a[0], 'mark', () => (H.box(ctx,a[1]-112,a[2]-57,224,114,a[3],H.hot(q,a[0])?F.rgba(C.coral,H.hot(q,a[0])):undefined,42)));for(let k=0;k<5;k++)window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[924,a[2]-32+k*16],[1074,a[2]-32+k*16]],C.tealDk,4)));}
      if(H.hot(q,a[0]))window.EXPLAIN.parts.leaf(ctx, a[0], 'mark', () => (H.dot(ctx,a[1],a[2]-69,8,F.rgba(C.coral,H.hot(q,a[0])))));
    }))));
    window.EXPLAIN.parts.part(ctx, "bloodstream", 'group', () => (H.item(ctx,q,1,3,p=>{
      // Signalling arrows stay distinct from the glucose flow below.
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[300,291],[560,200],[872,290]],p,{color:C.coral,width:4,dash:[8,9]})));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[300,330],[587,437],[872,475]],p,{color:C.coral,width:4,dash:[8,9]})));
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,367,302,424,69,C.navy,C.blueLt,34)));
      for(let k=0;k<7;k++){const xx=390+F.mod(q.t*20+k*53,370);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,xx,336,6,C.amber)));}
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[786,322],[840,319],[882,320]],p,{color:C.amber,width:5})));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[787,353],[841,444],[883,463]],p,{color:C.amber,width:5})));
    })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "pancreas", () => (H.nameCall(ctx,q,[194,298],48,191,'Pancreas','Releases insulin',C.coral)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "muscle", () => (H.nameCall(ctx,q,[890,300],894,160,'Muscle','Increases uptake')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "liver", () => (H.nameCall(ctx,q,[890,477],894,541,'Liver','Stores glycogen')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "bloodstream", () => (H.nameCall(ctx,q,[592,337],433,486,'Glucose in blood',null,C.amber)));
    if(q.labels)window.EXPLAIN.parts.leaf(ctx, "label-insulin-also-reduces-liver-glucose-release", 'label', () => (H.text(ctx,'Insulin also reduces liver glucose release.',48,625,q.p,36,C.textDim)));
    window.EXPLAIN.parts.leaf(ctx, "label-dashed-coral-insulin-signal-amber-glucose", 'label', () => (H.key(ctx,q,'Dashed coral: insulin signal. Amber: glucose.')));
  }
  function draw(ctx,V,o={}){const q=H.begin(ctx,V,o);if(!q)return;if(o.mode==='insulin')insulin(ctx,q);else response(ctx,q,o);H.end(ctx);}
  EX.bloodSugar={draw,curves};window.EXPLAIN.parts.attach(EX.bloodSugar,'bloodSugar',2); EX.pieces.bloodSugar=EX.bloodSugar;
})();
