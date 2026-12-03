/* Algorithms parts review: outlined, exploded, pulled out for three pieces.
   Nine independently seekable stills, no narration or retained state.
   Parts use native only/except and transforms; no clipping fallback. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,H=EX.algoKit;
  const heapStep=EX.algoHeap.make().trace.findIndex(s=>s.action==='Insertion complete');
  const cases=[
    {name:'algoDijkstra',pick:'graph/node-C',options:{step:999},explode:'graph'},
    {name:'algoKnapsack',pick:'table/row-2',options:{step:999},explode:'table'},
    {name:'algoHeap',pick:'heap/item-5',options:{step:heapStep},explode:'heap'}
  ];
  const modes=['outlined','exploded','pulled out'];
  const frames=cases.flatMap((c,i)=>modes.map((mode,j)=>({frame:i*3+j,label:c.name+' — '+mode})));
  function invoke(ctx,item,extra={}){EX[item.name].draw(ctx,{ox:0,oy:40,s:.92},Object.assign({p:1,t:2,labels:true},item.options,extra));}
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(8,Math.floor(H.num(frame)))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2,{motes:{n:16,seed:61},pool:.25});
      const all=P.capture(c=>invoke(c,item)),selected=all.find(p=>p.id===item.pick);
      if(!selected||selected.box.w<=0)throw Error('Missing algorithm review part: '+item.pick);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){
        const children=all.filter(p=>p.parent===item.explode),parts={};
        children.forEach((p,i)=>parts[p.id]={dx:(i%2?1:-1)*24,dy:(i%3-1)*25,scale:.92});
        invoke(ctx,item,{parts});
      }else{
        const rest={};all.filter(p=>p.parent===null).forEach(p=>rest[p.id]={scale:.52,origin:[0,0],dx:12,dy:165,alpha:.35});
        invoke(ctx,item,{except:[item.pick],parts:rest});
        const b=selected.box,scale=Math.min(1.7,560/b.w,380/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx:950-(b.x+b.w/2),dy:355-(b.y+b.h/2),scale,highlight:1}}});
        F.text(ctx,item.pick,950,630,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.C.ink;ctx.fillRect(0,0,1280,46);ctx.restore();
      F.text(ctx,frames[f].label,20,35,{size:36,color:F.C.amberCore});
    }
  };
})();
