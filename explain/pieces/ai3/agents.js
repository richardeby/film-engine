/* EXPLAIN.aiAgents.draw(ctx,V,{p,t,alpha,labels,highlight})
   Bounded illustrative goal/model/tool/observation loop with approval before
   risky tool actions. Two steps, then stop and answer; not a live agent.
   Tool options search/calculator/code; denied approval prevents execution.
   Source: docs/ai3/FACTS-AI3.md [REACT], [RN], [OWASP]. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function draw(ctx,V,options={}){((state)=>K.view(ctx,{view:V,alpha:state.alpha,skip:!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(state.p))||!state.alpha},()=>(o=>{
    const t=H.clock(o),legs=[{start:1,end:2,points:[[280,200],[315,200],[315,278],[355,278]],target:'model'}];
    for(let i=0;i<2;i++){
      const a=2.4+i*5;
      legs.push({start:a,end:a+.9,points:[[355,278],[840,278]],target:'approval'});
      legs.push({start:a+1.3,end:a+2.1,points:[[840,278],[825,278],[825,315],[1025,315],[1025,380]],target:'tool'});
      legs.push({start:a+2.5,end:a+3.3,points:[[1025,380],[825,380],[825,517],[715,517]],target:'observation',label:'result'});
      legs.push({start:a+3.7,end:a+4.6,points:[[715,517],[735,517],[735,377],[335,377],[335,278],[355,278]],target:'model',label:'result'});
    }
    legs.push({start:12.6,end:14.3,points:[[355,278],[170,278],[170,380]],target:'answer',label:'Answer'});
    const box=(id,x,y,w,h,lines)=>K.scope(ctx,{id:id,kind:'card'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:id,index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{K.box(ctx,{x:x,y:y,w:w,h:h,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});lines.forEach((s,i)=>K.text(ctx,{text:s,x:x+w/2,y:y+48+i*43,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'}));for(const leg of legs)if(leg.target===id)EX.motion.arrival(ctx,window.FLAT.seg(t,leg.end,(leg.end)+.3),[x,y,w,h]);})(accent?C.coral:null));});
    (o.labels?K.scope(ctx,{id:'title',kind:'title'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'title',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:'An agent: choose, act, observe, repeat',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}))(accent?C.coral:null));}):undefined);
    box('goal',65,150,210,105,['Goal']);box('model',365,150,340,145,['Model chooses','the next step']);box('approval',850,150,350,145,['Risky action?','Person approves']);
    box('tool',850,390,350,145,['Tool call','Search / calc','or code']);box('observation',365,390,340,145,['Observation','Tool result']);box('answer',65,390,210,145,['Stop','Answer']);
    K.scope(ctx,{id:'loop',kind:'edge'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'loop',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      const c=hot||C.blueLt;K.path(ctx,{points:[[280,200],[315,200],[315,278],[355,278]],stroke:c,width:3,isolate:false});K.path(ctx,{points:[[715,278],[840,278]],stroke:c,width:3,isolate:false});
      K.path(ctx,{points:[[1025,305],[1025,380]],stroke:c,width:3,isolate:false});K.path(ctx,{points:[[840,460],[715,460]],stroke:c,width:3,isolate:false});K.path(ctx,{points:[[535,380],[535,305]],stroke:c,width:3,isolate:false});
      K.path(ctx,{points:[[355,278],[170,278],[170,380]],stroke:c,width:3,isolate:false});K.text(ctx,{text:'if allowed',x:1040,y:345,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'repeat',x:550,y:345,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
    })(accent?C.coral:null));});
    K.scope(ctx,{id:'counter',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'counter',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>{
      K.text(ctx,{text:'Step '+Math.round(1+window.FLAT.smooth(window.FLAT.seg(t,7,7.4)))+' / 2',x:65,y:575,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      ctx.save();ctx.beginPath();ctx.rect(263,540,220*window.FLAT.smooth(window.FLAT.seg(t,14.3,14.9)),44);ctx.clip();K.text(ctx,{text:' - stopped',x:263,y:575,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});ctx.restore();
    })(accent?C.coral:null));});
    (o.labels?K.scope(ctx,{id:'limits',kind:'label'},()=>{const progress=window.EXPLAIN.parts.progress(o.p);if(progress<=0)return;const accent=K.hot(o.highlight,{id:'limits',index:0,arrays:'map'});return K.paint(ctx,{p:progress},()=>(hot=>K.text(ctx,{text:['Stop when done, at a limit, or when permission is denied.', 'Illustrative loop; approval is required before risky actions.'],x:64,y:620,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44}))(accent?C.coral:null));}):undefined);
  })(state)))(K.state(options,{labels:'boolean'}));}
  K.register('aiAgents',{draw});
})();
