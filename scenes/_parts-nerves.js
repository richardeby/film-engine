/* Nine independent parts-review stills: outlined, exploded, pulled out.
   These are editing demonstrations, not anatomical dissections or motion clips. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'nervesOverview',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:false}],oi:1,pick:'cns',explode:'cns'},
    {name:'nervesSpinalCord',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:false}],oi:1,pick:'cord/grey-matter',explode:'cord'},
    {name:'nervesEnteric',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:false}],oi:1,pick:'submucosa',explode:'submucosa'}
  ];
  const modes=['outlined','exploded','pulled-out'],frames=cases.flatMap((c,i)=>modes.map((m,j)=>({frame:i*3+j,label:c.name+' \u2014 '+m})));
  const invoke=(ctx,item,extra)=>EX[item.name].draw(ctx,item.args[0],Object.assign({},item.args[1],extra));
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,cues:()=>[],
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,frames.length-1),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:82},pool:.25});
      const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all.filter(p=>p.box.w>0&&p.box.h>0));}
      else if(mode===1){
        const selected=all.filter(p=>p.parent===item.explode&&p.box.w>0&&p.box.h>0),parts={};
        selected.forEach((p,i)=>{parts[p.id]={dx:(i-(selected.length-1)/2)*100,dy:i%2?-35:35,scale:.9};});
        invoke(ctx,item,{parts});
      }else{
        const pick=all.find(p=>p.id===item.pick&&p.box.w>0&&p.box.h>0);if(!pick)throw Error('nerves: absent review part '+item.pick);
        const rest={};for(const p of top)rest[p.id]={scale:.5,origin:[0,0],dx:10,dy:160,alpha:.35};
        invoke(ctx,item,{except:[item.pick],parts:rest});
        const b=pick.box,scale=Math.min(1.5,490/b.w,410/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx:960-b.x-b.w/2,dy:365-b.y-b.h/2,scale}}});
        F.text(ctx,item.pick,960,605,{size:36,align:'center',color:F.C.amberCore});
      }
      F.text(ctx,frames[f].label,48,60,{size:38});
      F.text(ctx,'Parts exercise; schematic positions are deliberately displaced.',640,680,{size:36,align:'center',color:F.C.textDim});
    }
  };
})();
