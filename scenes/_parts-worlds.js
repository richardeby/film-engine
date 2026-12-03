/* Nine independent review stills: outlined, exploded, pulled out for each
   representative. Debug IDs are kit diagnostics; explanatory labels are 36px.
   Native parts only; no bitmap clips or browser-required motion surfaces. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,P=E.parts,V={ox:38.4,oy:40,s:.94};
  const cases=[
    {name:'worldsContinent',pick:'land/mountains',explode:['land/coast','land/mountains','land/rivers'],options:{seed:731}},
    {name:'worldsCultures',pick:'wellkeepers/ritual',explode:['wellkeepers/value','wellkeepers/ritual','wellkeepers/taboo','pass-guild/value','pass-guild/ritual','pass-guild/taboo'],options:{}},
    {name:'worldsConsistency',pick:'check',explode:['geography','climate','culture','economy','politics','history','system','language','check'],options:{focus:'trade'}}
  ];
  const frames=cases.flatMap(c=>['outlined','exploded','pulled out'].map(mode=>({label:c.name+' — '+mode}))).map((r,frame)=>Object.assign({frame},r));
  const invoke=(ctx,item,extra)=>E[item.name].draw(ctx,V,Object.assign({p:1,t:2.4,labels:true},item.options,extra));
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,reviewFrames:frames,
    info:()=>({frames,visualReview:'pending'}),
    draw(ctx,t,frame){const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:16,seed:731,alpha:.25}});
      const all=P.capture(c=>invoke(c,item,{}));
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){const parts={};item.explode.forEach((id,i)=>{const p=all.find(a=>a.id===id);if(!p)throw Error('worlds review: missing '+id);parts[id]={dx:(i%3-1)*42,dy:(i%2?1:-1)*27,scale:.86};});invoke(ctx,item,{parts});}
      else {const selected=all.find(a=>a.id===item.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('worlds review: empty '+item.pick);
        const left={};all.filter(a=>a.parent===null).forEach(a=>{left[a.id]={scale:.47,origin:[0,0],dx:18,dy:195,alpha:.38};});
        invoke(ctx,item,{except:[item.pick],parts:left});
        const b=selected.box;invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx:962-b.x-b.w/2,dy:360-b.y-b.h/2,scale:Math.min(2.2,490/b.w,420/b.h),highlight:1}}});
        F.text(ctx,item.pick,960,622,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,51);ctx.restore();
      F.text(ctx,frames[f].label,24,38,{size:36,color:F.C.amberCore});
    }
  };
})();
