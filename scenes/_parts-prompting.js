/* Three representative pieces, three stills each: outline/explode/pull-out.
   IDs come from same-state capture. Native parts only; no bitmap layers.
   Debug ID overlay uses the shared kit's small diagnostic font. All authored
   review captions remain >=36 px. Not a playback or artistic acceptance. */
(function(){'use strict';
  const F=window.FLAT,E=window.EXPLAIN,P=E.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'promptingAnatomy',options:{},pick:'subject'},
    {name:'promptingConsistency',options:{pose:1},pick:'reference/courier'},
    {name:'promptingCamera',options:{mode:'travel',phase:.7},pick:'dolly/camera'}
  ];
  const modes=['outlined','exploded','pulled-out'];
  const frames=cases.flatMap((a,i)=>modes.map((mode,j)=>({frame:i*3+j,label:a.name+' - '+mode})));
  function invoke(ctx,a,extra){E[a.name].draw(ctx,V,Object.assign({p:1,t:2.25,labels:true},a.options,extra));}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),a=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.25,{motes:{n:16,seed:173}});
      const all=P.capture(c=>invoke(c,a,{})),top=all.filter(r=>r.parent===null&&r.box.w>0&&r.box.h>0);
      if(mode===0){invoke(ctx,a,{});P.debug(ctx,all);}
      else if(mode===1){const parts={};
        for(const r of top){if(['title','subtitle','note','qualification'].includes(r.id))continue;
          const x=r.box.x+r.box.w/2-640,y=r.box.y+r.box.h/2-360,n=Math.hypot(x,y)||1;
          parts[r.id]={dx:x/n*38,dy:y/n*30,scale:.86};
        }invoke(ctx,a,{parts});
      }else{
        const selected=all.find(r=>r.id===a.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('prompting review: missing part '+a.pick);
        const rest={};for(const r of top)rest[r.id]={scale:.46,origin:[0,0],dx:25,dy:175,alpha:.4};
        invoke(ctx,a,{except:[a.pick],parts:rest});
        const b=selected.box,s=Math.min(3.5,500/b.w,430/b.h);
        invoke(ctx,a,{only:[a.pick],parts:{[a.pick]:{dx:935-b.x-b.w/2,dy:360-b.y-b.h/2,scale:s}}});
        F.text(ctx,a.pick,935,625,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,52);ctx.restore();
      F.text(ctx,frames[f].label,24,40,{size:36,color:F.C.amberCore});
    }
  };
})();
