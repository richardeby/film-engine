/* EXPLAIN.aiAgents.draw(ctx,V,{p,t,alpha,labels,highlight})
   Bounded illustrative goal/model/tool/observation loop with approval before
   risky tool actions. Two steps, then stop and answer; not a live agent.
   Tool options search/calculator/code; denied approval prevents execution.
   Source: docs/ai3/FACTS-AI3.md [REACT], [RN], [OWASP]. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.ai3,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const tick=Math.min(10,Math.floor(Math.max(0,o.t))),step=Math.min(2,Math.floor(tick/4)+1),stage=tick>=8?'answer':['model','approval','tool','observation'][tick%4];
    const box=(id,x,y,w,h,lines)=>H.part(ctx,o,id,'card',hot=>{const c=hot||(stage===id?C.amber:C.tealLt);H.box(ctx,x,y,w,h,c);lines.forEach((s,i)=>H.text(ctx,s,x+w/2,y+48+i*43,hot||C.text,36,'center'));});
    H.title(ctx,o,'An agent: choose, act, observe, repeat');
    box('goal',65,150,210,105,['Goal']);box('model',365,150,340,145,['Model chooses','the next step']);box('approval',850,150,350,145,['Risky action?','Person approves']);
    box('tool',850,390,350,145,['Tool call','Search / calc','or code']);box('observation',365,390,340,145,['Observation','Tool result']);box('answer',65,390,210,145,['Stop','Answer']);
    H.part(ctx,o,'loop','edge',hot=>{
      const c=hot||C.blueLt;H.arrow(ctx,[[280,200],[355,200]],c);H.arrow(ctx,[[715,200],[840,200]],c);
      H.arrow(ctx,[[1025,305],[1025,380]],c);H.arrow(ctx,[[840,460],[715,460]],c);H.arrow(ctx,[[535,380],[535,305]],c);
      H.arrow(ctx,[[365,265],[170,265],[170,380]],c);H.text(ctx,'if allowed',1040,345,hot||C.textDim);H.text(ctx,'repeat',550,345,hot||C.textDim);
    });
    H.part(ctx,o,'counter','label',hot=>H.text(ctx,'Step '+step+' / 2'+(tick>=8?' - stopped':''),65,575,hot||C.amber));
    H.note(ctx,o,['Stop when done, at a limit, or when permission is denied.', 'Illustrative loop; approval is required before risky actions.']);
  });}
  H.register('aiAgents',{draw});
})();
