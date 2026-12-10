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
    H.title(ctx,o,'Embeddings: a map of meanings');
    H.part(ctx,o,'map','axes',hot=>{H.line(ctx,[[100,145],[100,555],[1180,555]],hot||C.blue);if(o.labels)H.text(ctx,'Two projected dimensions',650,555-15,hot||C.textDim);});
    [['animals',0,3,C.tealLt],['fruit',3,6,C.blueLt],['vehicles',6,9,C.teal]].forEach(([id,a,b,color],i)=>H.part(ctx,o,id,'group',hot=>{
      points.slice(a,b).forEach(([word,x,y])=>{H.dot(ctx,x,y,12,hot||color);H.text(ctx,word,x+22,y+12,hot||C.text);});
    },i));
    H.part(ctx,o,'neighbours','edge',hot=>nearest().forEach(q=>{
      H.line(ctx,[query,[q.x,q.y]],hot||C.amber,3);ctx.beginPath();ctx.arc(q.x,q.y,22+2*Math.sin(o.t*2),0,Math.PI*2);ctx.strokeStyle=hot||C.amber;ctx.lineWidth=4;ctx.stroke();
    }));
    H.part(ctx,o,'query','node',hot=>{H.dot(ctx,...query,14,hot||C.coral);H.text(ctx,'pet?',query[0]+22,query[1]-12,hot||C.text);});
    H.note(ctx,o,['Real vectors: hundreds or thousands of dimensions.', 'Toy map projected to two; distances can be distorted.']);
  });}
  H.register('aiEmbeddings',{draw,nearest});
})();
