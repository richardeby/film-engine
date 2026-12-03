/* Nine parts review stills. Labels remain 36 px except native debug IDs.
   Exploded/pulled geometry is an editing demonstration, not a physical state. */
(function(){'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'blackholesSpin',pick:'kerr/ergosphere',options:{spin:.8}},
    {name:'blackholesAccretion',pick:'jets',options:{jets:true}},
    {name:'blackholesTime',pick:'near-clock',options:{radiusRs:4/3}}
  ];
  function invoke(ctx,item,extra){EX[item.name].draw(ctx,{ox:0,oy:30,s:.9},Object.assign({p:1,t:2,labels:true,title:false},item.options,extra));}
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,8),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2,{motes:{n:12,seed:49,alpha:.25}});
      const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){const parts={};for(const p of top){if(['label','title'].includes(p.kind))continue;const dx=p.anchor[0]-576,dy=p.anchor[1]-354,len=Math.hypot(dx,dy)||1;parts[p.id]={dx:dx/len*45,dy:dy/len*35,scale:.91};}invoke(ctx,item,{parts});}
      else{const selected=all.find(p=>p.id===item.pick);if(!selected||selected.box.w<=0)throw Error('Missing review part '+item.pick);
        const left={};for(const p of top)left[p.id]={scale:.48,origin:[0,0],dx:20,dy:165,alpha:.35};
        invoke(ctx,item,{except:[item.pick],parts:left});
        const b=selected.box,z=Math.min(1.2,570/b.w,430/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{scale:z,dx:950-(b.x+b.w/2),dy:350-(b.y+b.h/2),highlight:.6}}});
        F.text(ctx,item.pick,950,605,{size:36,align:'center',color:F.C.amberCore});
      }
      F.text(ctx,['Outlined parts','Exploded parts','Pulled-out part'][mode],56,61,{size:40});
      F.text(ctx,'Editing demonstration · altered geometry is not physical',56,699,{size:36,color:F.C.textDim});
    }
  };
})();
