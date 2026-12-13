/* Market-research kit. EXPLAIN.mresearchKit only; FLAT/film/parts must load first.
   All pieces: draw(ctx,V={ox:0,oy:0,s:1},o={p:1,t:0,alpha:1,labels:true,
   highlight:null,parts,only,except}). Local design space: 1280x720.
   highlight is a relative part ID, array of IDs, or {id:amount}. All teaching
   text is >=36 design px. t animates emphasis only, never the data. No ground.
   Each scope resolves p/highlight locally; parent paint never gates children.
   Semantic data is validated by each model, not silently clamped. */
(function () {
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,P=E.parts,C=F.C,H={};
  H.num=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.valid=(v,lo,hi)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo&&v<=hi;
  H.integer=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
  H.bad=error=>({ok:false,error});
  H.fmt=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d});
  H.pct=(v,d=1)=>H.fmt(100*v,d)+'%';
  H.on=(S,id)=>typeof S.highlight==='string'?+(S.highlight===id):Array.isArray(S.highlight)?+S.highlight.includes(id):S.highlight&&typeof S.highlight==='object'?H.unit(S.highlight[id],0):0;
  H.scope=function(ctx,S,id,kind,fn,i=0,n=1){
    return P.part(ctx,id,kind,()=>{
      const p=H.unit(P.progress(F.stagger(S.p,i,n,.45))),hot=H.unit(P.hot(id,H.on(S,id)),0);
      return fn({...S,p,q:F.ease.out(p),hot,accent:hot?C.coral:C.tealLt});
    });
  };
  H.paint=function(ctx,q,fn){if(q<=0)return;ctx.save();try{ctx.globalAlpha*=q;fn();}finally{ctx.restore();}};
  H.rect=function(ctx,x,y,w,h,color,q=1){H.paint(ctx,q,()=>{ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fill();});};
  H.dot=function(ctx,x,y,r,color,q=1,hollow=false){H.paint(ctx,q,()=>{ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=3;hollow?ctx.stroke():ctx.fill();});};
  H.line=function(ctx,points,color=C.blueLt,width=3,q=1){H.paint(ctx,q,()=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();F.line(ctx,points);ctx.stroke();});};
  H.text=function(ctx,S,id,text,x,y,o={}){
    H.scope(ctx,S,id,o.kind||'label',T=>{const size=Math.max(36,H.num(o.size,36));
      H.paint(ctx,T.q,()=>String(text).split('\n').forEach((s,i)=>F.text(ctx,s,x,y+i*(o.leading||44),{size,weight:o.weight||600,align:o.align||'left',color:T.hot?F.mixHex(o.color||C.text,C.coral,T.hot*(.8+.2*Math.sin(S.t*2))):o.color||C.text})));});
  };
  H.heading=function(ctx,S,title,sub){ if (S.labels === false) return ; H.scope(ctx,S,'title','title',T=>{H.text(ctx,T,'heading',title,52,64,{size:46});if(sub)H.text(ctx,T,'subtitle',sub,52,116,{color:C.textDim});});};
  H.note=(ctx,S,text)=>{ if (S.labels === false) return ; return H.text(ctx,S,'note',text,52,644,{color:C.textDim,weight:400}); };
  H.panel=function(ctx,S,id,x,y,w,h,title,body,i=0,n=1,color=C.tealDk){
    H.scope(ctx,S,id,'card',T=>{
      H.rect(ctx,x,y,w,h,color,T.q);
      if(T.hot)H.paint(ctx,T.q,()=>{ctx.strokeStyle=F.rgba(C.coral,T.hot*(.8+.2*Math.sin(S.t*2)));ctx.lineWidth=3;ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.stroke();});
      if(title)H.text(ctx,T,'heading',title,x+24,y+49,{size:40});
      if(body)body(T,x,y);
    },i,n);
  };
  H.arrow=function(ctx,S,id,points,i=0,n=1){H.scope(ctx,S,id,'edge',T=>{
    F.arrow(ctx,points,T.q,{color:T.hot?C.coral:C.blueLt,width:3,head:9,smooth:false});
    if(T.hot&&T.q===1){const v=F.at(F.poly(points),F.mod(S.t*.24,1));H.dot(ctx,v[0],v[1],5,C.amber);}
  },i,n);};
  H.person=function(ctx,S,id,x,y,color=C.tealLt){H.scope(ctx,S,id,'mark',T=>{
    H.dot(ctx,x,y,13,T.hot?C.coral:color,T.q);H.rect(ctx,x-19,y+19,38,47,T.hot?C.coral:color,T.q);
  });};
  H.problem=function(ctx,S,error){ if (S.labels === false) return H.bad(error); H.heading(ctx,S,'Example data needs correction','No values have been substituted.');H.text(ctx,S,'error',error,52,264,{color:C.coral});return H.bad(error);};
  H.register=function(name,body,extra={}){
    const api={...extra,draw(ctx,V,o={}){
      o=o&&typeof o==='object'?o:{};V=V&&typeof V==='object'?V:{};
      const S={...o,p:H.unit(o.p),t:H.num(o.t,0),labels:o.labels!==false};
      H.mechanismState(name,S);
      ctx.save();try{ctx.translate(H.num(V.ox,0),H.num(V.oy,0));const s=H.valid(V.s,.001,100)?V.s:1;ctx.scale(s,s);ctx.globalAlpha*=H.unit(o.alpha);ctx.lineCap='round';ctx.lineJoin='round';return body(ctx,S);}finally{ctx.restore();}
    }};
    P.attach(api,name);E[name]=api;E.pieces[name]=api;return api;
  };
  // Opt-in approved playback. Existing build progress drives a 16-second
  // mechanism; all static artwork stays fully present from the first frame.
  H.mechanismPieces = new Set();
  H.enableMechanism = name => H.mechanismPieces.add(name);
  H.mechanismState = (name, S) => {
    if(H.mechanismPieces.has(name))Object.assign(S,{clock:S.p*16,p:1,t:0});
    return S;
  };
  E.mresearchKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
