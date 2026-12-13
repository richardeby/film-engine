/* EXPLAIN.aiEmbeddings.draw(ctx,V,{p,t,alpha,labels,highlight})
   Toy semantic map: animal, fruit and vehicle clusters; pet query and two
   Euclidean nearest neighbours. Coordinates are invented, not model output.
   Real embeddings may have hundreds/thousands of dimensions; projection to
   two can distort neighbours. Source: docs/ai3/FACTS-AI3.md [M13], [GBC]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  const points=[['cat',250,230],['dog',345,290],['wolf',220,365],['apple',655,400],['pear',780,450],['peach',600,465],['car',945,220],['bus',1080,300],['truck',1010,375]];
  const query=[370,205];
  function nearest(){return points.map(([word,x,y])=>({word,x,y,d:Math.hypot(x-query[0],y-query[1])})).sort((a,b)=>a.d-b.d).slice(0,2);}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=H.clock(o),near=nearest(),legs=[];
    near.forEach((q,i)=>{
      const start=1.5+i*6.5;
      legs.push({start,end:start+2.6,points:[query,[q.x,q.y]]});
      legs.push({start:start+3.2,end:start+5.8,points:[[q.x,q.y],query],label:q.word});
    });
    H.title(ctx,o,'Embeddings: a map of meanings');
    H.part(ctx,o,'map','axes',hot=>{H.line(ctx,[[100,145],[100,555],[1180,555]],hot||C.blue);if(o.labels)H.text(ctx,'Two projected dimensions',650,555-15,hot||C.textDim);});
    [['animals',0,3,C.tealLt],['fruit',3,6,C.blueLt],['vehicles',6,9,C.teal]].forEach(([id,a,b,color],i)=>H.part(ctx,o,id,'group',hot=>{
      points.slice(a,b).forEach(([word,x,y])=>{H.dot(ctx,x,y,12,hot||color);H.text(ctx,word,x+22,y+12,hot||C.text);});
    },i));
    H.part(ctx,o,'neighbours','edge',hot=>near.forEach((q,i)=>{
      const arrival=4.1+i*6.5,color=hot||H.mix(C.blue,C.amber,H.ease(t,arrival,arrival+.4));
      H.line(ctx,[query,[q.x,q.y]],color,3);ctx.beginPath();ctx.arc(q.x,q.y,22,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=4;ctx.stroke();
      EX.motion.arrival(ctx,window.FLAT.seg(t,arrival,(arrival)+.3),[q.x-29,q.y-29,58,58]);
    }));
    H.part(ctx,o,'query','node',hot=>{H.dot(ctx,...query,14,hot||C.coral);H.text(ctx,'pet?',query[0]+22,query[1]-12,hot||C.text);EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});});
    H.note(ctx,o,['Real vectors: hundreds or thousands of dimensions.', 'Toy map projected to two; distances can be distorted.']);
  });}
  H.register('aiEmbeddings',{draw,nearest});
})();
