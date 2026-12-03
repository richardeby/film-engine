/* [markets] Three representative pieces, outlined / exploded / pulled out.
   Diagnostic stills, not quantitative remapped charts or a teaching film.
   Pull-out uses native only/except transforms; no DOM/offscreen canvas needed. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,P=E.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'marketsShare',method:'draw',args:[V,{p:1,t:2.4,labels:true}],oi:1,pick:'holding'},
    {name:'marketsOrderBook',method:'draw',args:[V,{p:1,t:2.4,labels:true}],oi:1,pick:'bids/level-49.9'},
    {name:'marketsCoveredCall',method:'draw',args:[V,{p:1,t:2.4,labels:true,spot:20}],oi:1,pick:'worked/row-4'}
  ];
  const modes=['outlined','exploded','pulled out'],frames=cases.flatMap((c,i)=>modes.map((mode,j)=>({frame:i*3+j,label:c.name+' - '+mode})));
  const invoke=(ctx,item,o={})=>E[item.name].draw(ctx,V,{...item.args[1],...o});
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,info:()=>({frames,visualReview:'pending'}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:12,seed:73,alpha:.3},pool:.25});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        const parts={};for(const p of top){const x=p.anchor[0]-640,y=p.anchor[1]-360,l=Math.hypot(x,y)||1;
          parts[p.id]={scale:.82,origin:[640,360],dx:x/l*42,dy:y/l*27};}
        invoke(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('markets: missing pull-out '+item.pick);
        const rest={};for(const p of top)rest[p.id]={scale:.45,origin:[0,0],dx:20,dy:180,alpha:.36};
        invoke(ctx,item,{except:[item.pick],parts:rest});
        const b=selected.box,scale=Math.min(1.55,560/b.w,330/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{origin:selected.anchor,dx:925-selected.anchor[0],dy:350-selected.anchor[1],scale,highlight:1}}});
        F.text(ctx,item.pick,925,600,{size:36,align:'center',color:F.C.amberCore});
      }
      // Diagnostics deliberately use small IDs in P.debug; the review caption is 36 px.
      ctx.save();ctx.fillStyle=F.C.ink;ctx.fillRect(0,0,1280,47);ctx.restore();
      F.text(ctx,frames[f].label,24,36,{size:36,color:F.C.amberCore});
    }
  };
})();
