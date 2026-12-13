/* Occupational psychology pack helpers: EXPLAIN.workpsychKit.
   Requires FLAT, film.js and parts.js. No other pack dependency.
   All pieces: .draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight:null,...}).
   V={ox:0,oy:0,s:1}; design space 1280x720. Text is >=36 design px.
   highlight: local component/root-card ID, array, map -> amount, or amount for all.
   For exact nested IDs use parts[id].highlight (the shared parts contract).
   Each painted component resolves progress/highlight INSIDE its own scope.
   Groups do not fade/gate their descendants, allowing a child to build at p=0.
   t animates emphasis only; no outcomes, effect sizes or diagnoses are simulated.
   See docs/workpsych/ASSETS-WORKPSYCH.md and FACTS-WORKPSYCH.md. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.on=(s,id)=>typeof s.highlight==='string'?+(s.highlight===id):
    Array.isArray(s.highlight)?+s.highlight.includes(id):
    s.highlight&&typeof s.highlight==='object'?H.unit(s.highlight[id],0):H.unit(s.highlight,0);
  H.group=(ctx,id,kind,fn,label)=>P.part(ctx,id,kind,fn,label);
  // Resolve build before easing; never resolve it above a semantic group.
  H.paint=function(ctx,s,id,kind,fn,label){
    return P.part(ctx,id,kind,()=>{
      const q=H.unit(P.progress(s.p)),hot=H.unit(P.hot(id,H.on(s,id)),0);
      ctx.save();
      try {ctx.globalAlpha*=F.ease.out(q);fn(q,hot);}
      finally{ctx.restore();}
    },label);
  };
  H.text=function(ctx,s,id,words,x,y,o={}){
    
    H.paint(ctx,s,id,o.kind||'label',(q,hot)=>{
      F.text(ctx,words,x,y,{size:Math.max(36,H.num(o.size,36)),weight:o.weight||600,
        align:o.align||'left',color:hot?C.coral:o.color||C.text});
    },words);
  };
  H.lines=function(ctx,s,id,words,x,y,o={}){
    H.group(ctx,id,'label',()=>String(words).split('\n').forEach((line,i)=>
      H.text(ctx,s,'line-'+i,line,x,y+i*(o.leading||44),o)),String(words).replaceAll('\n',' / '));
  };
  H.heading=(ctx,s,title,sub)=>{ if (s.labels === false) return ; 
    H.group(ctx,'title','title',()=>{
      H.text(ctx,s,'name',title,48,65,{size:44});
      H.text(ctx,s,'basis',sub,48,113,{color:C.textDim,weight:400});
    });
  };
  H.footer=(ctx,s,line1,line2)=>{ if (s.labels === false) return ; return H.group(ctx,'evidence','legend',()=>{
    H.text(ctx,s,'scope',line1,48,646,{color:C.textDim,weight:400});
    H.text(ctx,s,'limit',line2,48,690,{color:C.textDim,weight:400});
  }); };
  H.box=function(ctx,x,y,w,h,color,stroke){
    ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fillStyle=color;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
  };
  H.line=function(ctx,pts,color=C.blueLt,width=3,dash=[]){
    ctx.save();try {ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
      ctx.beginPath();F.line(ctx,pts);ctx.stroke();}finally{ctx.restore();}
  };
  H.dot=function(ctx,x,y,r,color,outline=false){
    ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);
    if(outline){ctx.strokeStyle=color;ctx.lineWidth=3;ctx.stroke();}else{ctx.fillStyle=color;ctx.fill();}
  };
  H.panel=function(ctx,s,id,x,y,w,h,fn,color=C.tealDk){
    H.group(ctx,id,'card',()=>{
      H.paint(ctx,s,'surface','region',(q,hot)=>{
        const emph=Math.max(hot,H.on(s,id));
        H.box(ctx,x,y,w,h,F.mixHex(C.navy,color,.58+.2*q),emph?C.coral:undefined);
        // Narrow accent is categorical, not a quantity or severity gauge.
        ctx.fillStyle=emph?F.rgba(C.coral,.75+.25*Math.sin(s.t*2)**2):color;
        if(s.accentProgress!==undefined&&s.accentProgress<1){
          const ink=ctx.fillStyle;ctx.fillStyle=C.indigo;ctx.fillRect(x+22,y+18,w-44,5);
          ctx.fillStyle=ink;ctx.fillRect(x+22,y+18,(w-44)*s.accentProgress,5);
        }else ctx.fillRect(x+22,y+18,w-44,5);
      });
      fn();
    });
  };
  H.arrow=function(ctx,s,id,pts,color=C.blueLt,dash=[]){
    H.paint(ctx,s,id,'edge',(q,hot)=>F.arrow(ctx,pts,F.ease.out(q),
      {color:hot?C.coral:color,width:4,head:11,dash,smooth:false}));
  };
  H.icon=function(ctx,s,id,x,y,type,color=C.tealLt){
    H.paint(ctx,s,id,'mark',(q,hot)=>{
      const col=hot?C.coral:color;
      if(type==='choice'){
        H.line(ctx,[[x,y+24],[x,y],[x-40,y-30]],col,6);
        H.line(ctx,[[x,y],[x+40,y-30]],col,6);
        H.dot(ctx,x-40,y-30,10,col);H.dot(ctx,x+40,y-30,10,col);
      }else if(type==='skill'){
        H.line(ctx,[[x-52,y+28],[x-20,y+28],[x-20,y+2],[x+12,y+2],[x+12,y-26],[x+48,y-26]],col,7);
      }else if(type==='people'){
        [-36,0,36].forEach((dx,i)=>{H.dot(ctx,x+dx,y-18,12,col);H.box(ctx,x+dx-13,y,26,32,i===1?C.blue:col);});
      }else if(type==='energy'){
        H.box(ctx,x-56,y-30,108,60,C.indigo,col);ctx.fillStyle=col;ctx.fillRect(x+54,y-11,8,22);
        ctx.fillRect(x-44,y-18,18,36);
      }else if(type==='distance'){
        H.dot(ctx,x-35,y-10,15,col);H.line(ctx,[[x-54,y+30],[x-35,y+8],[x-16,y+30]],col,8);
        H.line(ctx,[[x+11,y-28],[x+11,y+34]],C.textDim,3,[5,6]);
        H.box(ctx,x+27,y-20,34,49,C.indigo,col);
      }else if(type==='efficacy'){
        [40,22,5].forEach(r=>H.dot(ctx,x,y,r,col,true));
        H.line(ctx,[[x+52,y-34],[x+24,y-15]],C.textDim,5);
      }
    });
  };
  H.register=function(name,body,extra={}){
    const api=Object.assign({},extra,{draw(ctx,V,o={}){
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const s=Object.assign({},o,{p:H.unit(o.p),t:H.num(o.t),labels:o.labels!==false});
      H.mechanismState(name,s);
      ctx.save();
      try{ctx.translate(H.num(V.ox),H.num(V.oy));const scale=H.num(V.s,1);
        ctx.scale(scale>0?scale:1,scale>0?scale:1);ctx.globalAlpha*=H.unit(o.alpha);
        ctx.lineJoin='round';ctx.lineCap='round';body(ctx,s);
      }finally{ctx.restore();}
    }});
    P.attach(api,name);EX[name]=api;EX.pieces[name]=api;return api;
  };
  // Opt-in approved playback. Existing build progress drives a 16-second
  // mechanism; all static artwork stays fully present from the first frame.
  H.mechanismPieces = new Set();
  H.enableMechanism = name => H.mechanismPieces.add(name);
  H.mechanismState = (name, S) => {
    if(H.mechanismPieces.has(name))Object.assign(S,{clock:S.p*16,p:1,t:0});
    return S;
  };
  EX.workpsychKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
  H.annotationLines=(...args)=>{if(args[1].labels!==false)return H.lines(...args);};
})();
