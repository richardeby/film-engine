/* Group D review stills: browser/pixel/artistic review pending. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,P=E.parts;
 const cases=[{"name":"blockchain","method":"draw","args":[{"ox":0,"oy":0,"s":1,"cx":640,"cy":360},{"p":1,"labels":true,"t":2,"highlight":2}],"oi":1,"pick":"block-2"},{"name":"proofStake","method":"draw","args":[{"ox":0,"oy":0,"s":1,"cx":640,"cy":360},{"p":1,"labels":true,"t":2,"pick":0.24,"phase":"propose","highlight":1}],"oi":1,"pick":"validator-A"},{"name":"wallet","method":"draw","args":[{"ox":0,"oy":0,"s":1,"cx":640,"cy":360},{"p":1,"labels":true,"t":2,"mode":"derive","progress":1,"highlight":"private"}],"oi":1,"pick":"private"}],frames=[{"frame":0,"label":"blockchain — outlined"},{"frame":1,"label":"blockchain — exploded"},{"frame":2,"label":"blockchain — pulled-out"},{"frame":3,"label":"proofStake — outlined"},{"frame":4,"label":"proofStake — exploded"},{"frame":5,"label":"proofStake — pulled-out"},{"frame":6,"label":"wallet — outlined"},{"frame":7,"label":"wallet — exploded"},{"frame":8,"label":"wallet — pulled-out"}];
 const invoke=(ctx,item,extra)=>{const args=item.args.slice();args[1]=Object.assign({},args[1],extra);return E[item.name].draw(ctx,...args);};
 window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,info:()=>({frames,visualReview:'pending'}),draw(ctx,t,frame){
  const f=Math.max(0,Math.min(frames.length-1,Math.floor(frame))),item=cases[Math.floor(f/3)],mode=f%3;
  F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:31},pool:.25});
  const all=P.capture(c=>invoke(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
  if(mode===0){invoke(ctx,item,{});P.debug(ctx,all);}
  else if(mode===1){const parts={};for(const p of top){const x=p.box.x+p.box.w/2-640,y=p.box.y+p.box.h/2-360,l=Math.hypot(x,y)||1;parts[p.id]={dx:x/l*110,dy:y/l*72,scale:.86};}invoke(ctx,item,{parts});}
  else {const selected=all.find(p=>p.id===item.pick);if(!selected||!selected.box.w||!selected.box.h)throw Error('Missing pull-out geometry '+item.pick);
   const left={};for(const p of top)left[p.id]={scale:.48,origin:[0,0],dx:20,dy:175,alpha:.35};
   invoke(ctx,item,{except:[selected.id],parts:left});
   const b=selected.box,scale=Math.min(3.5,480/b.w,480/b.h),dx=980-(b.x+b.w/2),dy=350-(b.y+b.h/2);
   invoke(ctx,item,{only:[selected.id],parts:{[selected.id]:{dx,dy,scale}}});
   F.text(ctx,selected.id,980,670,{size:28,align:'center',color:F.C.amberCore});
  }
  ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.9);ctx.fillRect(0,0,1280,39);ctx.restore();F.text(ctx,frames[f].label,20,28,{size:22,color:F.C.amberCore});
 }};
})();
