/* Hiring pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.draw=(ctx,V,options,fn)=>{
    const o={...options,p:F.clamp(H.num(options?.p,1)),t:H.num(options?.t),alpha:F.clamp(H.num(options?.alpha,1)),labels:options?.labels!==false};
    // Playback never uses p as an opacity or assembly control. The entire plate
    // is present even at the site's build-slider zero; t drives the mechanism.
    o.p=1;o.time=16*F.clamp(Number.isFinite(o.phase)?o.phase:o.t/Math.max(16,H.num(o.duration,16)));
    if(!o.alpha)return;
    ctx.save();try{ctx.translate(H.num(V?.ox),H.num(V?.oy));const s=Math.max(.001,H.num(V?.s,1));ctx.scale(s,s);ctx.globalAlpha*=o.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(o);}finally{ctx.restore();}
  };
  // Each beat has a departure, arrival and settled effect, in a 16-second score.
  // Only one beat is active. All history samples are calculated, never cached.
  H.play=(o,beats)=>{o.u=1;o.beats=beats;};
  H.reveal=(ctx,o,start,fn)=>fn();
  H.effect=(o,key)=>{const b=o.beats.find(b=>b.key===key);return b?F.smooth(F.seg(o.time,b.arrive,b.end)):0;};
  // Pack choreography and ownership only; the engine owns all mover painting.
  H.motion=(ctx,o,id,hot)=>{
    for(const b of o.beats||[]){
      if(b.target===id&&b.box)EX.motion.arrival(ctx,F.seg(o.time,b.arrive,b.arrive+.3),b.box,{color:hot||C.amberCore});
      if(b.owner!==id||o.time<b.start||o.time>=b.end)continue;
      const scale=16/Math.max(16,H.num(o.duration,16));
      EX.motion.mover(ctx,o.time,{start:b.start,end:b.end,label:b.label||undefined,
        color:hot||C.amber,trail:.25*scale,
        sample:time=>({point:EX.motion.moverPoint(b.path,F.smooth(F.seg(time,b.start,b.arrive))),
          alpha:F.smooth(F.seg(time,b.start,b.start+.15))*(1-F.smooth(F.seg(o.time,b.end-.2,b.end)))})});
    }
  };
  // A quiet rail exists from frame one; only its filled extent changes.
  H.meter=(ctx,x,y,w,u,color=C.tealLt)=>{
    H.line(ctx,[[x,y],[x+w,y]],C.blue,3);
    if(u>0)H.line(ctx,[[x,y],[x+w*u,y]],color,5);
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>P.part(ctx,id,kind,()=>{
    const v=o.highlight,hot=P.hot(id,v===id||v===index?1:typeof v==='object'&&v?F.clamp(H.num(v[id])):0);
    ctx.save();try{fn(hot?C.coral:null);H.motion(ctx,o,id,hot?C.coral:null);}finally{ctx.restore();}
  });
  H.text=(ctx,s,x,y,color=C.text,size=36,align='left')=>{ctx.font=F.font(size,500);ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(String(s),x,y);};
  H.line=(ctx,points,color=C.blueLt,width=3)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const q of points.slice(1))ctx.lineTo(...q);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
  H.arrow=(ctx,points,color=C.amber,width=4)=>{H.line(ctx,points,color,width);const b=points.at(-1),a=points.at(-2),th=Math.atan2(b[1]-a[1],b[0]-a[0]);H.line(ctx,[[b[0]-12*Math.cos(th-.5),b[1]-12*Math.sin(th-.5)],b,[b[0]-12*Math.cos(th+.5),b[1]-12*Math.sin(th+.5)]],color,width);};
  H.dot=(ctx,x,y,r,color=C.tealLt)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
  H.box=(ctx,x,y,w,h,color=C.tealLt)=>{ctx.beginPath();F.rrect(ctx,x,y,w,h,14);ctx.fillStyle=C.navy;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();};
  H.title=(ctx,o,text)=>{if(o.labels)H.part(ctx,o,'title','title',hot=>H.text(ctx,text,64,72,hot||C.text,44));};
  H.note=(ctx,o,lines)=>{if(o.labels)H.part(ctx,o,'limits','label',hot=>lines.forEach((s,i)=>H.text(ctx,s,64,660+i*44,hot||C.textDim)));};
  H.register=(name,api)=>{P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  EX.hiring=H;
})();
