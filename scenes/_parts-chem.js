/* Parts review: one still per frame. CPU renderer; no fetch or frame history. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[{"name":"periodicTable","method":"draw","args":[{"ox":0,"oy":0,"s":1},{"p":1,"t":2,"group":17,"selected":17}],"oi":1,"pick":"cell-8"},{"name":"chemMolecule","method":"draw","args":[{"ox":325,"oy":320,"s":1.45},{"id":"H2O","p":1,"t":2,"labels":false}],"oi":1,"pick":"atom-0"},{"name":"reaction","method":"draw","args":[{"ox":0,"oy":0,"s":1},{"id":"methane","p":1,"u":0.2,"t":2,"highlight":"a:0"}],"oi":1,"pick":"step-2"}];
  const frames=[{"frame":0,"label":"periodicTable — outlined"},{"frame":1,"label":"periodicTable — exploded"},{"frame":2,"label":"periodicTable — pulled-out"},{"frame":3,"label":"chemMolecule — outlined"},{"frame":4,"label":"chemMolecule — exploded"},{"frame":5,"label":"chemMolecule — pulled-out"},{"frame":6,"label":"reaction — outlined"},{"frame":7,"label":"reaction — exploded"},{"frame":8,"label":"reaction — pulled-out"}];
  function invoke(ctx,item,extra){const args=item.args.slice();args[item.oi]=Object.assign({},args[item.oi],extra);return EX[item.name][item.method](ctx,...args);}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(frames.length-1,Math.floor(frame))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:31},pool:.25});
      const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){const parts={};for(const p of top){const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2,dx=cx-640,dy=cy-360,l=Math.hypot(dx,dy)||1;parts[p.id]={dx:dx/l*110,dy:dy/l*72,scale:.86};}invoke(ctx,item,{parts});}
      else{
        const selected=all.find(p=>p.id===item.pick&&p.box.w>0&&p.box.h>0)||top.find(p=>!['title','label','axis','legend'].includes(p.kind))||top[0];
        if(!selected)throw Error('No pull-out part: '+item.name);
        const base=Math.min(.55,480/(selected.box.w*1.6),500/(selected.box.h*1.6));
        const left={};for(const p of top)left[p.id]={scale:base,origin:[0,0],dx:35,dy:150,alpha:.35};
        invoke(ctx,item,{except:[selected.id],parts:left});
        const b=selected.box,scale=base*1.6,dx=1000-(b.x+b.w/2),dy=360-(b.y+b.h/2);
        invoke(ctx,item,{only:[selected.id],parts:{[selected.id]:{dx,dy,scale}}});
        F.text(ctx,selected.id,1000,670,{size:28,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.9);ctx.fillRect(0,0,1280,39);ctx.restore();
      F.text(ctx,frames[f].label,20,28,{size:22,color:F.C.amberCore});
    }
  };
})();
