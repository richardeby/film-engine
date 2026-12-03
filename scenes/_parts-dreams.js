/* Nine independent stills: outlined, exploded, pulled out, for three pieces.
   Debug IDs use the shared debug overlay. Reduced context in pull-outs is a
   thumbnail; normal teaching labels in the asset scene remain >=36 px.
   Uses native parts directly; no raster crops, masks, new layers or fetch. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,H=EX.dreamsKit;
  const cases=[
    {name:'dreamsHypnogram',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:true,minutes:120}],oi:1,pick:'cycle-2',explode:'cycle-2'},
    {name:'dreamsLucidity',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:true,awareness:1}],oi:1,pick:'dream/awareness',explode:'dream'},
    {name:'dreamsLabEvidence',method:'draw',args:[{ox:0,oy:0,s:1},{p:1,t:1.75,labels:true,mode:'signals'}],oi:1,pick:'eog',explode:'eye-code'}
  ];
  const frames=cases.flatMap((item,k)=>['outlined','exploded','pulled-out'].map((mode,i)=>({frame:k*3+i,label:item.name+' / '+mode})));
  function invoke(ctx,item,extra){const args=item.args.slice();args[item.oi]=Object.assign({},args[item.oi],extra);return EX[item.name][item.method](ctx,...args);}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.floor(F.clamp(H.num(frame),0,frames.length-1)),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:12,seed:49},pool:.24});
      const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){
        const children=all.filter(p=>p.parent===item.explode&&p.box.w>0&&p.box.h>0),parts={};
        children.forEach((p,i)=>{parts[p.id]={dx:(i-(children.length-1)/2)*22,dy:i%2?40:-28,scale:.92};});
        invoke(ctx,item,{parts});
      } else {
        const selected=all.find(p=>p.id===item.pick&&p.box.w>0&&p.box.h>0);
        if(!selected)throw Error('Dreams pull-out is missing: '+item.name+'/'+item.pick);
        const rest={};for(const p of top)rest[p.id]={scale:.45,origin:[0,0],dx:20,dy:210,alpha:.32};
        invoke(ctx,item,{except:[selected.id],parts:rest});
        const b=selected.box,scale=Math.min(1.45,560/b.w,435/b.h);
        invoke(ctx,item,{only:[selected.id],parts:{[selected.id]:{scale,dx:950-(b.x+b.w/2),dy:365-(b.y+b.h/2),highlight:.25}}});
        F.text(ctx,'Context',260,620,{size:36,align:'center',color:F.C.textDim});
        F.text(ctx,selected.id,950,640,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.96);ctx.fillRect(0,0,1280,92);ctx.restore();
      F.text(ctx,frames[f].label,45,59,{size:40,color:F.C.amberCore});
    }
  };
})();
