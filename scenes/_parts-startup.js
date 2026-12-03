/* Startup movable-parts review: 3 pieces x outlined/exploded/pulled-out.
   Full-scale outline uses parts.debug; transformed views are layout tests,
   not real-world size/ownership changes. No browser, images, or narration. */
(function(){'use strict';
  const F=window.FLAT,E=window.EXPLAIN,P=E.parts;
  const cases=[{name:'startupMVP',pick:'product'},{name:'startupCanvas',pick:'value'},{name:'startupFunding',pick:'table/founder'}];
  const frames=cases.flatMap((item,i)=>['outlined','exploded','pulled-out'].map((mode,j)=>({frame:i*3+j,label:item.name+' — '+mode})));
  const invoke=(ctx,item,extra={})=>E[item.name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.4,labels:true},extra));
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,info:()=>({frames,visualReview:'pending'}),
    draw(ctx,t,frame){const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:31},pool:.25});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        // Shrink around the frame centre first, leaving room for separation.
        const parts={};top.forEach(p=>{const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2,dx=cx-640,dy=cy-360,l=Math.hypot(dx,dy)||1;
          parts[p.id]={scale:.7,origin:[640,360],dx:dx/l*40,dy:dy/l*24};});
        invoke(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('Startup pull-out missing: '+item.pick);
        const left={};top.forEach(p=>left[p.id]={scale:.44,origin:[0,0],dx:20,dy:188,alpha:.38});
        invoke(ctx,item,{except:[selected.id],parts:left});
        const b=selected.box,scale=Math.min(2,570/b.w,465/b.h);
        invoke(ctx,item,{only:[selected.id],parts:{[selected.id]:{dx:940-(b.x+b.w/2),dy:365-(b.y+b.h/2),scale}}});
        F.text(ctx,selected.id,940,670,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,46);ctx.restore();
      F.text(ctx,frames[f].label,20,34,{size:28,color:F.C.amberCore});
    }
  };
})();
