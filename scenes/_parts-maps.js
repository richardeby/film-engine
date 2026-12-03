/* Group D review stills: browser/pixel/artistic review pending. */
(function(){'use strict';const F=window.FLAT,E=window.EXPLAIN,P=E.parts;
 const cases=[{"name":"mapWorld","method":"draw","args":[null,{"p":1,"t":2.4,"labels":["CAN","BRA","CHN"],"notice":true,"projection":"equirectangular","highlight":"BRA"}],"oi":1,"pick":"BRA"},{"name":"mapRoutes","method":"draw","args":[{"ox":640,"oy":660.8477133327813,"s":407.7909994821503,"cx":0,"cy":-0.7377497632729138},{"p":1,"t":2.2,"labels":false,"notice":true,"bounds":[-100,5,30,72],"rect":[70,160,1140,465],"projection":"naturalEarth","centralMeridian":-35,"routes":[{"id":"atlantic","from":[-74.01,40.71],"to":[-0.13,51.51]}]}],"oi":1,"pick":"atlantic"},{"name":"mapPlaces","method":"draw","args":[{"ox":640,"oy":660.8477133327813,"s":407.7909994821503,"cx":0,"cy":-0.7377497632729138},{"p":1,"t":2.4,"labels":true,"notice":true,"bounds":[-100,5,30,72],"rect":[70,160,1140,465],"projection":"naturalEarth","centralMeridian":-35,"kind":"dot","places":[{"id":"new-york","name":"New York","point":[-74.01,40.71],"country":"USA","reference":"https://en.wikipedia.org/wiki/New_York_City","approximate":true,"externalVerification":"pending","labelOffset":[-55,55]},{"id":"london","name":"London","point":[-0.13,51.51],"country":"GBR","reference":"https://en.wikipedia.org/wiki/London","approximate":true,"externalVerification":"pending","labelOffset":[18,-18]}]}],"oi":1,"pick":"london"}],frames=[{"frame":0,"label":"mapWorld — outlined"},{"frame":1,"label":"mapWorld — exploded"},{"frame":2,"label":"mapWorld — pulled-out"},{"frame":3,"label":"mapRoutes — outlined"},{"frame":4,"label":"mapRoutes — exploded"},{"frame":5,"label":"mapRoutes — pulled-out"},{"frame":6,"label":"mapPlaces — outlined"},{"frame":7,"label":"mapPlaces — exploded"},{"frame":8,"label":"mapPlaces — pulled-out"}];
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
