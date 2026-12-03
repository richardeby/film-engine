/* Nine parts review stills, no audio or playback claim. Debug IDs are diagnostic.
   Three pieces, each outlined / exploded / pulled-out. No cached geometry. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'modelsFirstPrinciples',pick:'components/light',options:{split:1},explode:['components/light','components/power','components/support']},
    {name:'modelsBayes',pick:'faulty/flagged',options:{population:'rare'},explode:['faulty/flagged','faulty/clear','sound/flagged','sound/clear']},
    {name:'modelsMapTerritory',pick:'territory',options:{mode:'outdated'},explode:['map','territory']}
  ];
  const frames=cases.flatMap((c,i)=>['outlined','exploded','pulled-out'].map((mode,j)=>({frame:i*3+j,label:c.name+' - '+mode})));
  const invoke=(ctx,c,extra={})=>EX[c.name].draw(ctx,V,Object.assign({p:1,t:2.25,labels:true},c.options,extra));
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),c=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.25,{motes:{n:16,seed:53}});
      const all=P.capture(scratch=>invoke(scratch,c)),top=all.filter(p=>p.parent===null);
      if(mode===0){invoke(ctx,c);P.debug(ctx,all);}
      else if(mode===1){
        const parts={};for(const id of c.explode){const b=all.find(p=>p.id===id).box;
          parts[id]={scale:.8,dx:(b.x+b.w/2-640)*.08,dy:((b.y+b.h/2)<360?-1:1)*35};}
        invoke(ctx,c,{parts});
      }else{
        const selected=all.find(p=>p.id===c.pick);if(!selected)throw Error('Missing requested part: '+c.pick);
        const left={};for(const p of top)left[p.id]={scale:.46,origin:[0,0],dx:35,dy:170,alpha:.4};
        invoke(ctx,c,{except:[c.pick],parts:left});
        const b=selected.box,scale=Math.min(1.45,520/b.w,440/b.h);
        invoke(ctx,c,{only:[c.pick],parts:{[c.pick]:{scale,dx:960-(b.x+b.w/2),dy:350-(b.y+b.h/2)}}});
        F.text(ctx,c.pick,960,620,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,38);ctx.restore();
      F.text(ctx,frames[f].label,20,27,{size:22,color:F.C.amberCore});
    }
  };
})();
