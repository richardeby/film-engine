/* Nine stills: outlined, exploded, pulled out for three representative pieces.
   Native part scopes; no bitmap crops. Text remains >=36 px in the review.
   Diagnostics IDs from parts.debug are the shared kit's smaller debug overlay. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts;
  const cases=[
    {name:'longevityHealthspan',options:{mode:'compare'},pick:'healthspan'},
    {name:'longevityHallmarks',options:{page:0},pick:'disabled-macroautophagy'},
    {name:'longevityCandidates',options:{},pick:'rapamycin'}
  ];
  const modes=['outlined','exploded','pulled-out'];
  const frames=cases.flatMap((c,i)=>modes.map((m,j)=>({frame:i*3+j,label:c.name+' — '+m})));
  function invoke(ctx,item,o={}){EX[item.name].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:2.4,labels:true,...item.options,...o});}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:16,seed:83},pool:.25});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        const parts={};
        for(const p of top){
          if(['title','limits','legend'].includes(p.id))continue;
          const dx=p.anchor[0]-640,dy=p.anchor[1]-360,l=Math.hypot(dx,dy)||1;
          parts[p.id]={dx:dx/l*18,dy:dy/l*14};
        }
        invoke(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick);
        if(!selected)throw Error('longevity parts: missing '+item.pick);
        invoke(ctx,item,{except:[item.pick],alpha:.15});
        const dx=640-selected.anchor[0],dy=360-selected.anchor[1];
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx,dy,highlight:1}}});
      }
      // The frame label lives in parts.json/info; do not cover teaching labels
      // with a diagnostic title strip. Only shared parts.debug adds tiny IDs.
    }
  };
})();
