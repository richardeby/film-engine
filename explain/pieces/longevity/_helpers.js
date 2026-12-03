/* Longevity pack helpers: EXPLAIN.longevityKit. Load after FLAT, film and parts.
   Local design space 1280x720. No drawing on load; no external resources.
   All piece calls draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight:null}).
   V={ox:0,oy:0,s:1}; highlight is an ID, array or {ID:amount}.
   Group containers never gate children: progress/highlight resolve at each
   paint scope, so even a label can build while its parent is at p=0.
   t animates emphasis only; never changes a measurement or evidence level. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.on=(S,id)=>typeof S.highlight==='string'?+(S.highlight===id):Array.isArray(S.highlight)?+S.highlight.includes(id):S.highlight&&typeof S.highlight==='object'?H.unit(S.highlight[id],0):0;
  H.group=(ctx,id,kind,fn,label)=>P.part(ctx,id,kind,fn,label||id);
  H.mark=function(ctx,S,id,kind,fn,accentId=id){
    P.part(ctx,id,kind,()=>{
      const q=H.unit(P.progress(S.p)),hot=H.unit(Number(P.hot(id,H.on(S,accentId))),0);
      ctx.save();try{ctx.globalAlpha*=F.ease.out(q)*(1-.08*hot+.08*hot*Math.cos(S.t*2));fn(q,hot);}finally{ctx.restore();}
    });
  };
  H.text=function(ctx,S,id,text,x,y,o={}){
    
    P.part(ctx,id,o.kind||'label',()=>{
      const q=H.unit(P.progress(S.p)),hot=H.unit(Number(P.hot(id,H.on(S,id))),0);
      const lines=String(text).split('\n'),size=Math.max(36,H.num(o.size,36));
      lines.forEach((line,i)=>{
        if(S.labels===false && o.annotationLines && o.annotationLines.includes(i))return;
        F.label(ctx,line,x,y+i*H.num(o.leading,43),q,
        {size,align:o.align||'left',weight:o.weight||600,color:hot?C.coral:o.color||C.text,shadow:false});});
    },String(text));
  };
  H.box=function(ctx,x,y,w,h,color,stroke){
    ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fillStyle=color;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  };
  H.line=function(ctx,points,color=C.blueLt,width=3,dash=[]){
    ctx.save();try{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,points);ctx.stroke();}finally{ctx.restore();}
  };
  H.dot=function(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,F.TAU);ctx.fillStyle=color;ctx.fill();};
  H.polygon=function(ctx,points,color){ctx.beginPath();F.line(ctx,points);ctx.closePath();ctx.fillStyle=color;ctx.fill();};
  H.header=function(ctx,S,title,evidence){ if (S.labels === false) return ; 
    H.group(ctx,'title','title',()=>{
      H.text(ctx,S,'heading',title,48,62,{size:44});
      H.text(ctx,S,'evidence',evidence,48,112,{color:C.textDim});
    });
  };
  H.footer=(ctx,S,text)=>{ if (S.labels === false) return ; return H.text(ctx,S,'limits',text,48,655,{color:C.textDim,leading:43}); };
  H.panel=function(ctx,S,id,x,y,w,h,title,lines,evidence,color=C.tealDk,o={}){
    H.group(ctx,id,'card',()=>{
      H.mark(ctx,S,'surface','region',(q,hot)=>{
        H.box(ctx,x,y,w,h,color,hot?C.coral:undefined);
        if(hot)H.line(ctx,[[x+20,y+8],[x+w-20,y+8]],F.rgba(C.coral,.65+.25*Math.sin(S.t*2)),4);
      },id);
      H.text(ctx,S,'heading',title,x+24,y+48,{color:C.amberCore});
      H.text(ctx,S,'body',lines,x+24,y+99,o);
      if(evidence && S.labels)H.text(ctx,S,'evidence',evidence,x+24,y+h-20,{color:C.blueLt});
    });
  };
  H.register=function(name,body,extra={}){
    if(!name.startsWith('longevity')||EX[name])throw Error('longevity: duplicate or invalid name '+name);
    const api={...extra,draw(ctx,V,o={}){
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const S={...o,p:H.unit(o.p),t:H.num(o.t,0),labels:o.labels!==false};
      ctx.save();try{
        ctx.translate(H.num(V.ox,0),H.num(V.oy,0));const s=Math.max(.001,H.num(V.s,1));ctx.scale(s,s);
        ctx.globalAlpha*=H.unit(o.alpha);ctx.lineCap='round';ctx.lineJoin='round';body(ctx,S);
      }finally{ctx.restore();}
    }};
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;return api;
  };
  EX.longevityKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
