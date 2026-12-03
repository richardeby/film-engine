/* Native movable parts: outlined, exploded and pulled-out; nine stills.
   Paired JSON: assets/mresearch/parts.json. Exact IDs, no fallback selection. */
(function(){'use strict';const E=EXPLAIN,F=FLAT,P=E.parts;
 const cases=[{name:'mresearchProcess',pick:'decide'},{name:'mresearchSizing',pick:'tam/sam'},{name:'mresearchCompetitors',pick:'offline'}];
 const modes=['outlined','exploded','pulled-out'];
 const frames=cases.flatMap((c,i)=>modes.map((m,j)=>({frame:i*3+j,label:c.name+' — '+m})));
 function invoke(ctx,item,extra){return E[item.name].draw(ctx,{ox:0,oy:20,s:.94},{p:1,t:2.4,labels:true,...extra});}
 window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
  info:()=>({frames,visualReview:'pending'}),
  draw(ctx,t,frame){const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
   F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:31},pool:.25});
   const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
   if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
   else if(mode===1){
    const parts={};for(const p of top){const x=p.box.x+p.box.w/2-640,y=p.box.y+p.box.h/2-360,l=Math.hypot(x,y)||1;parts[p.id]={dx:x/l*32+30,dy:y/l*24,scale:.88};}
    if(item.name==='mresearchSizing'){parts['tam/sam']={dx:45,dy:10,scale:.92};parts['tam/sam/som']={dx:45,dy:12,scale:.9};}
    if(item.name==='mresearchCompetitors')parts['offline/b']={dy:-19,highlight:1};
    invoke(ctx,item,{parts});
   }else{
    const selected=all.find(p=>p.id===item.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('Missing mresearch pull-out geometry: '+item.pick);
    const rest={};for(const p of top)rest[p.id]={scale:.46,origin:[0,0],dx:20,dy:175,alpha:.4};
    invoke(ctx,item,{except:[selected.id],parts:rest});
    const b=selected.box,scale=Math.min(1.4,530/b.w,420/b.h);
    invoke(ctx,item,{only:[selected.id],parts:{[selected.id]:{dx:970-b.x-b.w/2,dy:350-b.y-b.h/2,scale,highlight:1}}});
    F.text(ctx,selected.id,970,635,{size:36,align:'center',color:F.C.amberCore});
   }
   ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,51);ctx.restore();
   F.text(ctx,frames[f].label,20,38,{size:36,color:F.C.amberCore});
  }
 };
})();
