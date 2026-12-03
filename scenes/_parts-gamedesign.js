/* Three representative pieces, outlined / exploded / pulled out. Diagnostic
   overview thumbnails and debug IDs are smaller than production text. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,P=E.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'gamedesignCoreLoop',pick:'feedback'},
    {name:'gamedesignBalanceMatrix',pick:'heavy/cost'},
    {name:'gamedesignEconomy',pick:'pool'}
  ];
  const modes=['outlined','exploded','pulled out'];
  const invoke=(ctx,item,extra)=>E[item.name].draw(ctx,V,Object.assign({p:1,t:2.4,labels:true},extra));
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const f=Math.max(0,Math.min(8,Number.isFinite(frame)?Math.floor(frame):0)),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:16,seed:31},pool:.25});
      const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w&&p.box.h);
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){const parts={};for(const p of top){if(['title','note','subtitle'].includes(p.id))continue;const dx=p.anchor[0]-640,dy=p.anchor[1]-360,l=Math.hypot(dx,dy)||1;parts[p.id]={dx:dx/l*26,dy:dy/l*24,scale:.9};}invoke(ctx,item,{parts});}
      else{const selected=all.find(p=>p.id===item.pick);if(!selected||!selected.box.w)throw Error('Missing game-design pull-out '+item.pick);
        const left={};for(const p of top)left[p.id]={scale:.44,origin:[0,0],dx:24,dy:200,alpha:.35};
        invoke(ctx,item,{except:[item.pick],parts:left});
        const b=selected.box,scale=Math.min(1.6,470/b.w,380/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx:970-(b.x+b.w/2),dy:350-(b.y+b.h/2),scale,highlight:.6}}});
        F.text(ctx,item.pick,970,620,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,42);ctx.restore();
      F.text(ctx,item.name+' — '+modes[mode],20,30,{size:24,color:F.C.amberCore});
    }};
})();
