/* Parts review: one still per frame. CPU renderer; no fetch or frame history. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[{"name":"flow","method":"draw","args":[{"ox":0,"oy":0,"s":1},{"nodes":[{"id":"in","label":"Observe","sub":"collect facts","icon":"document","x":190,"y":370,"w":260,"h":112},{"id":"a","label":"Read","sub":"check sources","shape":"pill","x":640,"y":295,"w":260,"h":112},{"id":"b","label":"Test","sub":"check ideas","shape":"pill","x":640,"y":445,"w":260,"h":112},{"id":"out","label":"Explain","sub":"share findings","x":1090,"y":370,"w":260,"h":112}],"edges":[{"from":"in","to":"a"},{"from":"in","to":"b"},{"from":"a","to":"out"},{"from":"b","to":"out"}]},{"p":1,"t":2.1,"labels":true,"highlight":["a"],"signal":true}],"oi":2,"pick":null},{"name":"graph","method":"draw","args":[{"ox":0,"oy":0,"s":1},{"clusters":[{"x":110,"y":190,"w":450,"h":390,"label":"Resources"},{"x":720,"y":190,"w":450,"h":390,"label":"Activities"}],"nodes":[{"id":"a","label":"Food","x":220,"y":340,"labelAt":[220,292]},{"id":"b","label":"Water","x":450,"y":340,"labelAt":[450,292]},{"id":"c","label":"Energy","x":335,"y":470},{"id":"d","label":"Homes","x":830,"y":340,"labelAt":[830,292]},{"id":"e","label":"Travel","x":1060,"y":340,"labelAt":[1060,292]},{"id":"f","label":"Work","x":945,"y":470}],"edges":[{"from":"a","to":"b","weight":1},{"from":"a","to":"c","weight":3},{"from":"b","to":"c","weight":1},{"from":"b","to":"d","weight":2},{"from":"d","to":"e","weight":3},{"from":"d","to":"f","weight":1},{"from":"e","to":"f","weight":2}]},{"p":1,"t":2.1,"labels":true,"path":["a","b","d","f"],"weightUnit":5}],"oi":2,"pick":"cluster-1"},{"name":"charts","method":"draw","args":[{"ox":0,"oy":0,"s":1},{"type":"bars","unit":"items","values":[{"label":"Notes","value":12},{"label":"Sketches","value":24},{"label":"Models","value":18}]},{"p":1,"t":2.1,"labels":true,"yDomain":[0,30],"highlight":1,"callout":{"index":1,"x":825,"y":230}}],"oi":2,"pick":"bar-1"}];
  const frames=[{"frame":0,"label":"flow — outlined"},{"frame":1,"label":"flow — exploded"},{"frame":2,"label":"flow — pulled-out"},{"frame":3,"label":"graph — outlined"},{"frame":4,"label":"graph — exploded"},{"frame":5,"label":"graph — pulled-out"},{"frame":6,"label":"charts — outlined"},{"frame":7,"label":"charts — exploded"},{"frame":8,"label":"charts — pulled-out"}];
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
