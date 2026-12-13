/* EXPLAIN.aiEmbeddings.draw(ctx,V,{p,t,alpha,labels,highlight})
   Toy semantic map: animal, fruit and vehicle clusters; pet query and two
   Euclidean nearest neighbours. Coordinates are invented, not model output.
   Real embeddings may have hundreds/thousands of dimensions; projection to
   two can distort neighbours. Source: docs/ai3/FACTS-AI3.md [M13], [GBC]. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  const points=[['cat',250,230],['dog',345,290],['wolf',220,365],['apple',655,400],['pear',780,450],['peach',600,465],['car',945,220],['bus',1080,300],['truck',1010,375]];
  const query=[370,205];
  function nearest(){return points.map(([word,x,y])=>({word,x,y,d:Math.hypot(x-query[0],y-query[1])})).sort((a,b)=>a.d-b.d).slice(0,2);}
  function draw(ctx,V,options={}){((state)=>K.view(ctx,{view:V,alpha:state.alpha,skip:!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(state.p))||!state.alpha},()=>(o=>{
    const t=H.clock(o),near=nearest(),legs=[];
    near.forEach((q,i)=>{
      const start=1.5+i*6.5;
      legs.push({start,end:start+2.6,points:[query,[q.x,q.y]]});
      legs.push({start:start+3.2,end:start+5.8,points:[[q.x,q.y],query],label:q.word});
    });
    (o.labels?K.scope(ctx,{id:'title',kind:'title'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'title',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'Embeddings: a map of meanings',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));}):undefined);
    K.scope(ctx,{id:'map',kind:'axes'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'map',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{K.path(ctx,{points:[[100,145],[100,555],[1180,555]],stroke:hot||C.blue,width:3,isolate:false});if(o.labels)K.text(ctx,{text:'Two projected dimensions',x:650,y:555-15,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});})(accent?C.coral:null));});
    [['animals',0,3,C.tealLt],['fruit',3,6,C.blueLt],['vehicles',6,9,C.teal]].forEach(([id,a,b,color],i)=>K.scope(ctx,{id:id,kind:'group'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id,index:i,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      points.slice(a,b).forEach(([word,x,y])=>{K.marker(ctx,{x:x,y:y,rx:12,fill:hot||color,isolate:false});K.text(ctx,{text:word,x:x+22,y:y+12,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    })(accent?C.coral:null));}));
    K.scope(ctx,{id:'neighbours',kind:'edge'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'neighbours',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>near.forEach((q,i)=>{
      const arrival=4.1+i*6.5,color=hot||window.FLAT.mixHex(C.blue,C.amber,window.FLAT.smooth(window.FLAT.seg(t,arrival,arrival+.4)));
      K.path(ctx,{points:[query,[q.x,q.y]],stroke:color,width:3,isolate:false});ctx.beginPath();ctx.arc(q.x,q.y,22,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=4;ctx.stroke();
      EX.motion.arrival(ctx,window.FLAT.seg(t,arrival,(arrival)+.3),[q.x-29,q.y-29,58,58]);
    }))(accent?C.coral:null));});
    K.scope(ctx,{id:'query',kind:'node'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'query',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{((point)=>K.marker(ctx,{x:point[0],y:point[1],rx:14,fill:hot||C.coral,isolate:false}))(query);K.text(ctx,{text:'pet?',x:query[0]+22,y:query[1]-12,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});})(accent?C.coral:null));});
    (o.labels?K.scope(ctx,{id:'limits',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'limits',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:['Real vectors: hundreds or thousands of dimensions.', 'Toy map projected to two; distances can be distorted.'],x:64,y:620,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44}))(accent?C.coral:null));}):undefined);
  })(state)))(K.state(options,{labels:'boolean'}));}
  K.register('aiEmbeddings',{draw,nearest});
})();
