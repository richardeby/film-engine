/* Lost writing pack helpers. Design frame 1280 x 720; V maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; FLAT Night lab palette; minimum text 36px.
   Parts own all painted commands. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.draw=(ctx,V,options,fn)=>{
    const o={...options,p:F.clamp(H.num(options?.p,1)),t:H.num(options?.t),alpha:F.clamp(H.num(options?.alpha,1)),labels:options?.labels!==false};
    // p is the site's build-clock, never a visibility envelope. Direct callers
    // can use t/duration or phase. Every seek starts from the complete diagram.
    const duration=Math.max(1,H.num(options?.duration,16));
    o.clock=16*F.clamp(Number.isFinite(options?.phase)?options.phase:
      Number.isFinite(options?.p)?options.p:o.t/duration);
    o.clockScale=16/duration;
    o.overlays=[];
    if(!o.alpha)return;
    ctx.save();try{ctx.translate(H.num(V?.ox),H.num(V?.oy));const s=Math.max(.001,H.num(V?.s,1));ctx.scale(s,s);ctx.globalAlpha*=o.alpha;ctx.lineCap='round';ctx.lineJoin='round';fn(o);o.overlays.forEach(paint=>paint());}finally{ctx.restore();}
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>P.part(ctx,id,kind,()=>{
    const v=o.highlight,hot=P.hot(id,v===id||v===index?1:typeof v==='object'&&v?F.clamp(H.num(v[id])):0);
    const previous=o.owner;o.owner={id,kind};
    ctx.save();try{fn(hot?C.coral:null);}finally{o.owner=previous;ctx.restore();}
  });
  // Transport is painted above cards but still belongs to its original named
  // part. Reuse prevents duplicate IDs and keeps selection/hide semantics.
  H.overlay=(ctx,o,paint)=>{
    const {id,kind}=o.owner;
    o.overlays.push(()=>P.fragment(ctx,id,kind,null,paint));
  };
  // Legacy detail wrappers retain the original final painter order, fully lit.
  H.reveal=(ctx,o,start,end,fn)=>fn();
  H.progress=(o,start,end)=>F.smooth(F.seg(o.clock,start,end));
  // A result has a quiet, readable placeholder from frame zero. Its ink grows
  // across the fixed-size result on arrival; neither text nor cards pop/scale.
  // The exact original paint is used at completion (no extra final commands).
  H.resolve=(ctx,p,[x,y,w,h],paint)=>{
    if(p>=1){paint();return;}
    ctx.save();ctx.globalAlpha*=.45;paint();ctx.restore();
    if(p<=0)return;
    ctx.save();ctx.beginPath();ctx.rect(x,y,w*p,h);ctx.clip();paint();ctx.restore();
  };
  H.text=(ctx,s,x,y,color=C.text,size=36,align='left')=>{ctx.font=F.font(size,500);ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(String(s),x,y);};
  H.lines=(ctx,lines,x,y,color=C.text,step=42)=>lines.forEach((s,i)=>H.text(ctx,s,x,y+i*step,color));
  H.line=(ctx,points,color=C.blueLt,width=3)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const q of points.slice(1))ctx.lineTo(...q);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
  H.arrow=(ctx,points,color=C.amber,width=4)=>{H.line(ctx,points,color,width);const b=points.at(-1),a=points.at(-2),th=Math.atan2(b[1]-a[1],b[0]-a[0]);H.line(ctx,[[b[0]-12*Math.cos(th-.5),b[1]-12*Math.sin(th-.5)],b,[b[0]-12*Math.cos(th+.5),b[1]-12*Math.sin(th+.5)]],color,width);};
  H.dot=(ctx,x,y,r,color=C.tealLt)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
  H.box=(ctx,x,y,w,h,color=C.tealLt,radius=14)=>{ctx.beginPath();F.rrect(ctx,x,y,w,h,radius);ctx.fillStyle=C.navy;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();};
  H.title=(ctx,o,text)=>{if(o.labels)H.part(ctx,o,'title','title',hot=>H.text(ctx,text,48,62,hot||C.text,44),6);};
  H.note=(ctx,o,lines)=>{if(o.labels)H.part(ctx,o,'limits','label',hot=>H.lines(ctx,lines,48,686,hot||C.textDim),7);};
  H.sign=(ctx,x,y,i,color=C.tealLt)=>{
    const shapes=[[[0,28],[14,0],[28,28],[14,17],[0,28]],[[0,0],[28,0],[14,14],[14,28]],[[0,0],[0,28],[28,14],[0,0]]];
    H.line(ctx,shapes[i%3].map(([a,b])=>[x+a,y+b]),color,4);
  };
  H.register=(name,api)=>{P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  EX.decipher=H;
})();
