/* AI in hiring pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.draw=(ctx,V,options,fn)=>{
    const o={...options,p:F.clamp(H.num(options?.p,1)),t:H.num(options?.t),alpha:F.clamp(H.num(options?.alpha,1)),labels:options?.labels!==false};
    // Build-controlled pages supply p, including both endpoints. Time-only
    // callers omit p; phase explicitly seeks either mode. No reveal clock.
    o.duration=Math.max(1,H.num(options.duration,16));
    o.clock=16*F.clamp(H.num(options.phase,H.num(options.p,o.t/o.duration)));
    if(!o.alpha)return;
    ctx.save();try{ctx.translate(H.num(V?.ox),H.num(V?.oy));const s=Math.max(.001,H.num(V?.s,1));ctx.scale(s,s);ctx.globalAlpha*=o.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(o);H.mechanism(ctx,o);}finally{ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>P.part(ctx,id,kind,()=>{
    const v=o.highlight,hot=P.hot(id,v===id||v===index?1:typeof v==='object'&&v?F.clamp(H.num(v[id])):0);
    ctx.save();try{fn(hot?C.coral:null);
      for(const b of o.beats||[])if(b.owner===id&&b.target)EX.motion.arrival(ctx,F.seg(o.clock,b.end+.2,b.end+.5),b.target,{color:hot?C.coral:C.amberCore});
    }finally{ctx.restore();}
  });
  // Substeps retain their parent part ID and the original painter order.
  H.reveal=(ctx,o,start,fn,duration=.04)=>{
    return fn();
  };
  H.text=(ctx,s,x,y,color=C.text,size=36,align='left')=>{ctx.font=F.font(size,500);ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(String(s),x,y);};
  H.line=(ctx,points,color=C.blueLt,width=3)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const q of points.slice(1))ctx.lineTo(...q);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
  // Retain the authored routes as quiet rails, without arrowheads.
  H.arrow=(ctx,points,color=C.amber)=>{ctx.save();ctx.globalAlpha*=.28;H.line(ctx,points,color,2);ctx.restore();};
  H.dot=(ctx,x,y,r,color=C.tealLt)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
  H.box=(ctx,x,y,w,h,color=C.tealLt)=>{ctx.beginPath();F.rrect(ctx,x,y,w,h,14);ctx.fillStyle=C.navy;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();};
  H.title=(ctx,o,text)=>{if(o.labels)H.part(ctx,o,'title','title',hot=>H.text(ctx,text,64,72,hot||C.text,44));};
  H.note=(ctx,o,lines)=>{if(o.labels)H.part(ctx,o,'limits','label',hot=>lines.forEach((s,i)=>H.text(ctx,s,64,660+i*44,hot||C.textDim)));};
  H.effect=(o,key)=>{const b=o.beats.find(b=>b.key===key);return F.smooth(F.seg(o.clock,b.end+.2,b.end+.2+(b.grow||.7)));};
  H.growLine=(ctx,points,p,color=C.amber,width=3)=>{if(p<=0)return;H.line(ctx,F.sub(F.poly(points),0,p).map(q=>q.slice(0,2)),color,width);};
  // Pack choreography owns beat selection and the existing mechanism part.
  // Route sampling, history and painting belong to the shared motion kit.
  H.mechanism=(ctx,o)=>{
    const b=(o.beats||[]).find(b=>o.clock>=b.start&&o.clock<b.end+.2);if(!b)return;
    H.part(ctx,o,'mechanism','mark',hot=>{
      const label=typeof b.label==='function'?b.label(F.smooth(F.seg(o.clock,b.start,b.end))):b.label;
      EX.motion.mover(ctx,o.clock,{
        start:b.start,end:b.end+.2,trail:.25*16/o.duration,
        label:label||undefined,color:hot||C.amber,minWidth:b.labelWidth?b.labelWidth+24:0,
        sample:time=>({
          point:EX.motion.moverPoint(b.route,F.smooth(F.seg(time,b.start,b.end))),
          alpha:F.smooth(F.seg(time,b.start,b.start+.18))*(1-F.smooth(F.seg(o.clock,b.end,b.end+.2)))
        })
      });
    });
  };
  H.register=(name,api)=>{P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  EX.aihiring=H;
})();

