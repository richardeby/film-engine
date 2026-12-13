/* EXPLAIN.aiAgents.draw(ctx,V,{p,t,alpha,labels,highlight})
   Bounded illustrative goal/model/tool/observation loop with approval before
   risky tool actions. Two steps, then stop and answer; not a live agent.
   Tool options search/calculator/code; denied approval prevents execution.
   Source: docs/ai3/FACTS-AI3.md [REACT], [RN], [OWASP]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=H.clock(o),legs=[{start:1,end:2,points:[[280,200],[315,200],[315,278],[355,278]],target:'model'}];
    for(let i=0;i<2;i++){
      const a=2.4+i*5;
      legs.push({start:a,end:a+.9,points:[[355,278],[840,278]],target:'approval'});
      legs.push({start:a+1.3,end:a+2.1,points:[[840,278],[825,278],[825,315],[1025,315],[1025,380]],target:'tool'});
      legs.push({start:a+2.5,end:a+3.3,points:[[1025,380],[825,380],[825,517],[715,517]],target:'observation',label:'result'});
      legs.push({start:a+3.7,end:a+4.6,points:[[715,517],[735,517],[735,377],[335,377],[335,278],[355,278]],target:'model',label:'result'});
    }
    legs.push({start:12.6,end:14.3,points:[[355,278],[170,278],[170,380]],target:'answer',label:'Answer'});
    const box=(id,x,y,w,h,lines)=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,y,w,h,hot||C.tealLt);lines.forEach((s,i)=>H.text(ctx,s,x+w/2,y+48+i*43,hot||C.text,36,'center'));for(const leg of legs)if(leg.target===id)EX.motion.arrival(ctx,window.FLAT.seg(t,leg.end,(leg.end)+.3),[x,y,w,h]);});
    H.title(ctx,o,'An agent: choose, act, observe, repeat');
    box('goal',65,150,210,105,['Goal']);box('model',365,150,340,145,['Model chooses','the next step']);box('approval',850,150,350,145,['Risky action?','Person approves']);
    box('tool',850,390,350,145,['Tool call','Search / calc','or code']);box('observation',365,390,340,145,['Observation','Tool result']);box('answer',65,390,210,145,['Stop','Answer']);
    H.part(ctx,o,'loop','edge',hot=>{
      const c=hot||C.blueLt;H.line(ctx,[[280,200],[315,200],[315,278],[355,278]],c);H.line(ctx,[[715,278],[840,278]],c);
      H.line(ctx,[[1025,305],[1025,380]],c);H.line(ctx,[[840,460],[715,460]],c);H.line(ctx,[[535,380],[535,305]],c);
      H.line(ctx,[[355,278],[170,278],[170,380]],c);H.text(ctx,'if allowed',1040,345,hot||C.textDim);H.text(ctx,'repeat',550,345,hot||C.textDim);
      EX.motion.mover(ctx,t,{start:legs[0].start,end:legs.at(-1).end+.55,sample:at=>H.itinerarySample(ctx,at,t,legs),color:hot||C.amber});
    });
    H.part(ctx,o,'counter','label',hot=>{
      H.text(ctx,'Step '+Math.round(1+H.ease(t,7,7.4))+' / 2',65,575,hot||C.amber);
      ctx.save();ctx.beginPath();ctx.rect(263,540,220*H.ease(t,14.3,14.9),44);ctx.clip();H.text(ctx,' - stopped',263,575,hot||C.amber);ctx.restore();
    });
    H.note(ctx,o,['Stop when done, at a limit, or when permission is denied.', 'Illustrative loop; approval is required before risky actions.']);
  });}
  H.register('aiAgents',{draw});
})();
