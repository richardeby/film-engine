/* Work psychology parts review: outlined, exploded and pulled out.
   Three representative structures: model/edges, nested speech acts, data bars.
   Nine independent stills. Diagnostic IDs are kit overlays, not teaching labels. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'workpsychJobDemands',pick:'resources',spread:['demands','strain','resources','engagement']},
    {name:'workpsychPsychologicalSafety',pick:'team/admit',spread:['team/ask','team/admit','team/challenge']},
    {name:'workpsychSelection',pick:'structured-interview',spread:['structured-interview','work-sample','cognitive-ability','unstructured-interview']}
  ];
  const modes=['outlined','exploded','pulled out'];
  const V={ox:0,oy:18,s:1};
  const invoke=(ctx,item,extra={})=>EX[item.name].draw(ctx,V,Object.assign({p:1,t:1.75,labels:true},extra));
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames:9}),
    draw(ctx,t,frame){
      const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,8)),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:43},pool:.25});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        const parts={};
        item.spread.forEach((id,i)=>{
          const record=all.find(p=>p.id===id);if(!record)throw Error('Missing workpsych part: '+id);
          // Small, explicit offsets keep the diagrams within the review frame.
          parts[id]={dx:i%2?14:-14,dy:(i-1.5)*17,scale:.91};
        });
        invoke(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick&&p.box.w>0&&p.box.h>0);
        if(!selected)throw Error('No workpsych pull-out: '+item.pick);
        const rest={};top.forEach(p=>{rest[p.id]={scale:.44,origin:[0,0],dx:18,dy:200,alpha:.4};});
        invoke(ctx,item,{except:[item.pick],parts:rest});
        const b=selected.box,scale=Math.min(1.35,590/b.w,380/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{scale,dx:940-(b.x+b.w/2),dy:350-(b.y+b.h/2)}}});
        F.text(ctx,item.pick,940,600,{size:36,align:'center',color:F.C.amberCore});
      }
      // The header stays above the piece's title; debug overlay may overlap by design.
      F.text(ctx,'Parts: '+item.name.replace('workpsych','')+' / '+modes[mode],20,32,{size:28,color:F.C.amberCore});
    }
  };
})();
