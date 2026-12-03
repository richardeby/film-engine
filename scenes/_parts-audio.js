/* Audio parts review: three pieces, each outlined, exploded, pulled out.
   Integer stills only. Selected subtrees retain their real captions and curves. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts;
  const cases=[
    {name:'audioADSR',pick:'sustain',options:{cursor:1.8}},
    {name:'audioSynthesis',pick:'filter',options:{t:.6}},
    {name:'audioMix',pick:'channel-voice',options:{t:.6}}
  ];
  const frames=cases.flatMap((c,i)=>['outlined','exploded','pulled-out'].map((label,j)=>({frame:i*3+j,label:c.name+' — '+label})));
  function invoke(ctx,item,extra={},V={ox:0,oy:0,s:1}){EX[item.name].draw(ctx,V,{p:1,labels:true,...item.options,...extra});}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,8),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:31},pool:.25});
      if(mode===0){invoke(ctx,item);const all=P.capture(c=>invoke(c,item));P.debug(ctx,all);}
      else if(mode===1){const V={ox:128,oy:72,s:.8},all=P.capture(c=>invoke(c,item,{},V)),parts={};
        for(const part of all.filter(p=>p.parent===null&&p.box.w>0)){
          const dx=part.anchor[0]-640,dy=part.anchor[1]-360,l=Math.hypot(dx,dy)||1;
          parts[part.id]={dx:dx/l*50,dy:dy/l*35,scale:.94};
        }invoke(ctx,item,{parts},V);
      }else{
        invoke(ctx,item,{except:[item.pick],alpha:.35},{ox:20,oy:170,s:.45});
        const selected=P.capture(c=>invoke(c,item)).find(p=>p.id===item.pick);
        if(!selected||!selected.box.w||!selected.box.h)throw Error('Missing audio review part '+item.pick);
        const b=selected.box,scale=Math.min(1.3,560/b.w,470/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{scale,dx:930-(b.x+b.w/2),dy:365-(b.y+b.h/2)}}});
        F.text(ctx,item.pick,930,661,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,42);ctx.restore();
      F.text(ctx,frames[f].label,20,31,{size:26,color:F.C.amberCore});
    }
  };
})();
