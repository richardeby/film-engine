/* AI3 pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.draw=(ctx,V,options,fn)=>{
    const o={...options,p:F.clamp(H.num(options?.p,1)),t:H.num(options?.t),alpha:F.clamp(H.num(options?.alpha,1)),labels:options?.labels!==false};
    if(!P.build(P.progress(o.p))||!o.alpha)return;
    ctx.save();try{ctx.translate(H.num(V?.ox),H.num(V?.oy));const s=Math.max(.001,H.num(V?.s,1));ctx.scale(s,s);ctx.globalAlpha*=o.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(o);}finally{ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>P.part(ctx,id,kind,()=>{
    const p=P.progress(o.p);if(p<=0)return;
    const v=o.highlight,hot=P.hot(id,v===id||v===index?1:typeof v==='object'&&v?F.clamp(H.num(v[id])):0);
    ctx.save();try{ctx.globalAlpha*=F.ease.out(p);fn(hot?C.coral:null);}finally{ctx.restore();}
  });
  // Opt-in time staging for the five narrated pages; other ai3 pieces keep their playback.
  // Each part still uses H.part's easing, ownership and highlight handling.
  H.stage=(o,duration,start,end=start+.06)=>{
    const u=F.clamp(o.t/duration);
    return {...o,p:o.p*(end===start?+(u>=start):F.clamp((u-start)/(end-start)))};
  };
  // One seekable clock and one traveller. All diagram ink is present at t=0.
  H.clock=(o,duration=16)=>Number.isFinite(o.phase)?F.clamp(o.phase)*duration:
    F.clamp(o.t/Math.max(duration,H.num(o.duration,duration)))*duration;
  H.ease=(t,a,b)=>F.smooth(F.seg(t,a,b));
  H.leg=(time,legs)=>legs.find((leg,i)=>time>=leg.start&&time<(legs[i+1]?.start??leg.end+.55));
  // Pack choreography only: choose the leg and interpolate its label transition.
  // EXPLAIN.motion owns route sampling, all painting and echo history.
  H.itinerarySample=(ctx,at,time,legs)=>{
    const past=H.leg(at,legs);if(!past)return null;
    const last=legs.at(-1),label=past.label,previous=legs[legs.indexOf(past)-1]?.label;
    const morph=H.ease(at,past.start,past.start+.18);
    const sample={point:EX.motion.moverPoint(past.points,H.ease(at,past.start,past.end)),
      label:label||null,alpha:H.ease(at,legs[0].start,legs[0].start+.18)*(1-H.ease(time,last.end+.3,last.end+.55)),
      textAlpha:previous===label?1:morph};
    if(label||previous){
      ctx.save();ctx.font=F.font(36);
      const width=s=>s?Math.max(64,ctx.measureText(String(s)).width+24):28;
      sample.width=F.lerp(width(previous),width(label),morph);
      sample.height=F.lerp(previous?46:28,label?46:28,morph);
      ctx.restore();
    }
    return sample;
  };
  H.mix=(a,b,u)=>{
    const rgb=c=>c.replace('#','').match(/../g).map(v=>parseInt(v,16));
    const aa=rgb(a),bb=rgb(b);return '#'+aa.map((v,i)=>Math.round(v+(bb[i]-v)*u).toString(16).padStart(2,'0')).join('');
  };
  H.text=(ctx,s,x,y,color=C.text,size=36,align='left')=>{ctx.font=F.font(size,500);ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(String(s),x,y);};
  H.line=(ctx,points,color=C.blueLt,width=3)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const q of points.slice(1))ctx.lineTo(...q);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
  H.arrow=(ctx,points,color=C.amber,width=4)=>{H.line(ctx,points,color,width);const b=points.at(-1),a=points.at(-2),th=Math.atan2(b[1]-a[1],b[0]-a[0]);H.line(ctx,[[b[0]-12*Math.cos(th-.5),b[1]-12*Math.sin(th-.5)],b,[b[0]-12*Math.cos(th+.5),b[1]-12*Math.sin(th+.5)]],color,width);};
  H.dot=(ctx,x,y,r,color=C.tealLt)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
  H.box=(ctx,x,y,w,h,color=C.tealLt)=>{ctx.beginPath();F.rrect(ctx,x,y,w,h,14);ctx.fillStyle=C.navy;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();};
  H.title=(ctx,o,text)=>{if(o.labels)H.part(ctx,o,'title','title',hot=>H.text(ctx,text,64,72,hot||C.text,44));};
  H.note=(ctx,o,lines)=>{if(o.labels)H.part(ctx,o,'limits','label',hot=>lines.forEach((s,i)=>H.text(ctx,s,64,620+i*44,hot||C.textDim)));};
  H.register=(name,api)=>{P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  EX.ai3=H;
})();
