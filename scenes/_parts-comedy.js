/* Comedy parts review: three examples x outlined/exploded/pulled-out stills.
   Only debug IDs use the kit's smaller diagnostic font. Source/extracted pieces
   are intentionally scaled here to inspect composition, not teaching type size. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'comedyTheories',pick:'benign-violation',options:{}},
    {name:'comedySetupPunchline',pick:'punchline',options:{reveal:1}},
    {name:'comedyBrainHumour',pick:'appreciation/ventral-striatum',options:{}}
  ];
  const frames=cases.flatMap(c=>['outlined','exploded','pulled-out'].map(mode=>({label:c.name+' — '+mode}))).map((f,frame)=>({...f,frame}));
  function invoke(ctx,item,extra={}){EX[item.name].draw(ctx,V,Object.assign({p:1,t:2.7,labels:true},item.options,extra));}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,frames.length-1),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.7,{motes:{n:16,seed:87},pool:.25});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        const parts={};
        for(const p of top){
          if(['title','note','evidence'].includes(p.id))continue;
          const dx=p.box.x+p.box.w/2-640,dy=p.box.y+p.box.h/2-360,l=Math.hypot(dx,dy)||1;
          parts[p.id]={scale:.8,dx:dx/l*35,dy:dy/l*25};
        }
        invoke(ctx,item,{parts});
      }else{
        const pick=all.find(p=>p.id===item.pick&&p.box.w>0&&p.box.h>0);
        if(!pick)throw Error('comedy parts: missing '+item.pick);
        const left={};for(const p of top)left[p.id]={scale:.48,origin:[0,0],dx:20,dy:175,alpha:.35};
        invoke(ctx,item,{except:[pick.id],parts:left});
        const b=pick.box,scale=Math.min(1.2,510/b.w,430/b.h);
        invoke(ctx,item,{only:[pick.id],parts:{[pick.id]:{scale,dx:955-b.x-b.w/2,dy:360-b.y-b.h/2}}});
        F.text(ctx,'Selected part + its children',955,618,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,52);ctx.restore();
      F.text(ctx,frames[f].label,20,39,{size:36,color:F.C.amberCore});
    }
  };
})();
