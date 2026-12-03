/* Nine independent native-parts review stills: outlined, exploded, pulled out.
   Continuity is deliberately included here to review the third meter mode.
   No rendering, narration or file access. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts;
  const cases=[
    {name:'electronicsLED',options:{},pick:'circuit/led'},
    {name:'electronicsBreadboard',options:{selected:'a3'},pick:'board/left-row-3'},
    {name:'electronicsMultimeter',options:{mode:'continuity'},pick:'meter'}
  ];
  function invoke(ctx,item,extra={}){return EX[item.name].draw(ctx,{ox:0,oy:0,s:1},{p:1,t:1.25,labels:true,...item.options,...extra});}
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending'}),
    draw(ctx,t,frame){
      const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,8),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.25,{motes:{n:18,seed:53}});
      const all=P.capture(c=>invoke(c,item)),pick=all.find(p=>p.id===item.pick);
      if(!pick||!pick.box.w)throw Error('Missing electronics review part '+item.pick);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        // Board/circuit contents explode within their real containment hierarchy.
        const parts={},root=all.find(p=>['board','circuit','meter'].includes(p.id));
        for(const p of all.filter(p=>p.parent===root.id&&p.box.w&&p.box.h)){
          const x=p.anchor[0]-root.anchor[0],y=p.anchor[1]-root.anchor[1],l=Math.hypot(x,y)||1;
          parts[p.id]={dx:35*x/l,dy:28*y/l,scale:.94};
        }
        invoke(ctx,item,{parts});
      }else{
        const left={};for(const p of all.filter(p=>p.parent===null))left[p.id]={scale:.52,origin:[0,0],dx:20,dy:155,alpha:.35};
        invoke(ctx,item,{except:[pick.id],parts:left});
        const scale=Math.min(1.7,520/pick.box.w,470/pick.box.h);
        invoke(ctx,item,{only:[pick.id],parts:{[pick.id]:{scale,dx:970-pick.anchor[0],dy:345-pick.anchor[1]}}});
        F.text(ctx,pick.id,970,640,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.96);ctx.fillRect(0,0,1280,43);ctx.restore();
      F.text(ctx,item.name+' • '+['outlined','exploded','pulled out'][mode],28,34,{size:36,color:F.C.amberCore});
    }
  };
})();
