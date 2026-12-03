/* Native parts review: outlined, exploded, pulled-out for three pieces.
   Not a biological transformation: disassembly is a teaching/editing view.
   No browser resources required; no narration. assets/fungi/parts.json. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'fungiAnatomy',pick:'mushroom/gills',explode:'mushroom',label:'Gills'},
    {name:'fungiLichen',pick:'thallus/photobionts',explode:'thallus',label:'Algal cells'},
    {name:'fungiYeast',pick:'yeast/bud',explode:'yeast',label:'Bud',options:{bud:.85}},
  ];
  const modes=['outlined','exploded','pulled-out'];
  const frames=cases.flatMap((c,i)=>modes.map((m,j)=>({frame:i*3+j,label:c.name+' / '+m})));
  function invoke(ctx,item,extra){EX[item.name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.25,labels:true},item.options,extra));}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.25,{motes:{n:16,seed:74},pool:.25});
      if(mode===0){const all=P.capture(c=>invoke(c,item,{}));invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){
        const all=P.capture(c=>invoke(c,item,{labels:false})),children=all.filter(p=>p.parent===item.explode);
        const parts={};
        for(let i=0;i<children.length;i++){
          const part=children[i],angle=-Math.PI/2+i*Math.PI*2/children.length;
          parts[part.id]={dx:Math.cos(angle)*85,dy:Math.sin(angle)*55,scale:.86};
        }
        invoke(ctx,item,{labels:false,only:[item.explode],parts});
        F.text(ctx,'Separated for parts review; not a real state',640,663,{size:36,align:'center',color:F.C.textDim});
      }else{
        const all=P.capture(c=>invoke(c,item,{labels:false})),selected=all.find(p=>p.id===item.pick);
        if(!selected||!selected.box.w||!selected.box.h)throw Error('Missing fungi pull-out: '+item.pick);
        const parts={};
        for(const root of all.filter(p=>p.parent===null))parts[root.id]={scale:.52,origin:[0,0],dx:20,dy:145,alpha:.45};
        invoke(ctx,item,{labels:false,only:[item.explode],except:[item.pick],parts});
        const b=selected.box,scale=Math.min(2.2,490/b.w,390/b.h);
        invoke(ctx,item,{labels:false,only:[item.pick],parts:{[item.pick]:{scale,dx:955-b.x-b.w/2,dy:365-b.y-b.h/2}}});
        F.text(ctx,item.label,955,625,{size:40,align:'center',color:F.C.amberCore});
        F.text(ctx,'Original with part removed',338,625,{size:36,align:'center',color:F.C.textDim});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.94);ctx.fillRect(0,0,1280,48);ctx.restore();
      F.text(ctx,frames[f].label,24,36,{size:36,color:F.C.amberCore});
    }
  };
})();
