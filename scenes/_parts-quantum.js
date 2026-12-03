/* Nine parts review stills: outlined, exploded, pulled out for three pieces.
   Native only/except moves actual part drawing and its children. No raster crop. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'quantumWavefunction',options:{mode:'box',n:2,t:.16},pick:'probability'},
    {name:'quantumSternGerlach',options:{input:'unpolarized',axis:'z',t:1.8},pick:'analyzer'},
    {name:'quantumInterpretations',options:{stage:'after',outcome:0,t:1},pick:'pilot-wave'}
  ];
  const modes=['outlined','exploded','pulled out'];
  const frames=cases.flatMap((item,i)=>modes.map((mode,j)=>({frame:i*3+j,label:item.name+' — '+mode})));
  const V={ox:0,oy:0,s:1};
  function invoke(ctx,item,extra={}){return EX[item.name].draw(ctx,V,{p:1,labels:true,...item.options,...extra});}
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,8),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,0,{motes:{n:12,seed:31,alpha:.25}});
      const all=P.capture(c=>invoke(c,item)),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item);P.debug(ctx,all);}
      else if(mode===1){const parts={};for(const p of top){const dx=p.anchor[0]-640,dy=p.anchor[1]-360,l=Math.hypot(dx,dy)||1;
        parts[p.id]={dx:dx/l*48,dy:dy/l*32,scale:.85};}invoke(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick);if(!selected||selected.box.w<=0||selected.box.h<=0)throw Error('Missing quantum pull-out: '+item.pick);
        const rest={};for(const p of top)rest[p.id]={scale:.44,origin:[0,0],dx:25,dy:200,alpha:.38};
        invoke(ctx,item,{except:[item.pick],parts:rest});
        const b=selected.box,scale=Math.min(1.2,580/b.w,460/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{scale,dx:935-(b.x+b.w/2),dy:375-(b.y+b.h/2)}}});
        F.text(ctx,item.pick,935,655,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,48);ctx.restore();
      F.text(ctx,frames[f].label,20,36,{size:36,color:F.C.amberCore});
    }
  };
})();
