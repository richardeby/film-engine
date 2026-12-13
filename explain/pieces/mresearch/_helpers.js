/* Market-research kit. EXPLAIN.mresearchKit only; FLAT/film/parts must load first.
   All pieces: draw(ctx,V={ox:0,oy:0,s:1},o={p:1,t:0,alpha:1,labels:true,
   highlight:null,parts,only,except}). Local design space: 1280x720.
   highlight is a relative part ID, array of IDs, or {id:amount}. All teaching
   text is >=36 design px. t animates emphasis only, never the data. No ground.
   Each scope resolves p/highlight locally; parent paint never gates children.
   Semantic data is validated by each model, not silently clamped. */
(function () {
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,P=E.parts,C=F.C,H={}, K=E.kit;
  H.dim={color:C.textDim};
  H.amber={color:C.amberCore};
  H.muted={color:C.textDim,weight:400};
  // Shared formatting data; all callers use EXPLAIN.kit directly.
  H.fmt={style:'locale',digits:0};
  H.fmt1={...H.fmt,digits:1};
  H.fmt2={...H.fmt,digits:2};
  H.pct={style:'locale',digits:1,scale:100,suffix:'%'};
  // not in EXPLAIN.kit: model/safe-integer validation.
  H.valid=(v,lo,hi)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo&&v<=hi;
  H.integer=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
  H.bad=error=>({ok:false,error});
  // not in EXPLAIN.kit: child progress/hot/accent state.
  H.scope=function(ctx,S,id,kind,fn,i=0,n=1){
    return K.scope(ctx,{id,kind},()=>{
      const p=K.progress(S.p,{i,n,spread:.45}),hot=K.number(K.hot(S.highlight,{id}),{min:0,max:1});
      return fn({...S,p,q:F.ease.out(p),hot,accent:hot?C.coral:C.tealLt});
    });
  };
  // not in EXPLAIN.kit: raw primitive style/postconditions.
  H.rect=function(ctx,x,y,w,h,color,q=1){K.paint(ctx,{p:q,ease:'linear'},()=>{ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.fill();});};
  H.dot=function(ctx,x,y,r,color,q=1,hollow=false){K.paint(ctx,{p:q,ease:'linear'},()=>{ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=3;hollow?ctx.stroke():ctx.fill();});};
  H.line=function(ctx,points,color=C.blueLt,width=3,q=1){K.paint(ctx,{p:q,ease:'linear'},()=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();F.line(ctx,points);ctx.stroke();});};
  // not in EXPLAIN.kit: scoped, timed highlight tint.
  H.text=(ctx,S,id,text,x,y,o={})=>H.scope(ctx,S,id,o.kind||'label',T=>{
    K.paint(ctx,{p:T.q,ease:'linear'},()=>K.text(ctx,{text:String(text),x,y,enter:'none',
      size:Math.max(36,K.number(o.size,{fallback:36})),leading:o.leading||44,
      weight:o.weight||600,align:o.align||'left',
      color:T.hot?F.mixHex(o.color||C.text,C.coral,T.hot*(.8+.2*Math.sin(S.t*2))):o.color||C.text}));
  });
  // not in EXPLAIN.kit: scoped heading/note/panel layouts.
  H.heading=function(ctx,S,title,sub){ if (S.labels === false) return ; H.scope(ctx,S,'title','title',T=>{H.text(ctx,T,'heading',title,52,64,{size:46});if(sub)H.text(ctx,T,'subtitle',sub,52,116,H.dim);});};
  H.note=(ctx,S,text)=>{ if (S.labels === false) return ; return H.text(ctx,S,'note',text,52,644,H.muted); };
  H.panel=function(ctx,S,id,x,y,w,h,title,body,i=0,n=1,color=C.tealDk){
    H.scope(ctx,S,id,'card',T=>{
      H.rect(ctx,x,y,w,h,color,T.q);
      if(T.hot)K.paint(ctx,{p:T.q,ease:'linear'},()=>{ctx.strokeStyle=F.rgba(C.coral,T.hot*(.8+.2*Math.sin(S.t*2)));ctx.lineWidth=3;ctx.beginPath();F.rrect(ctx,x,y,w,h,18);ctx.stroke();});
      if(title)H.text(ctx,T,'heading',title,x+24,y+49,{size:40});
      if(body)body(T,x,y);
    },i,n);
  };
  // not in EXPLAIN.kit: travellers, person glyphs, errors.
  H.arrow=function(ctx,S,id,points,i=0,n=1){H.scope(ctx,S,id,'edge',T=>{
    F.arrow(ctx,points,T.q,{color:T.hot?C.coral:C.blueLt,width:3,head:9,smooth:false});
    if(T.hot&&T.q===1){const v=F.at(F.poly(points),F.mod(S.t*.24,1));H.dot(ctx,v[0],v[1],5,C.amber);}
  },i,n);};
  H.person=function(ctx,S,id,x,y,color=C.tealLt){H.scope(ctx,S,id,'mark',T=>{
    H.dot(ctx,x,y,13,T.hot?C.coral:color,T.q);H.rect(ctx,x-19,y+19,38,47,T.hot?C.coral:color,T.q);
  });};
  H.problem=function(ctx,S,error){ if (S.labels === false) return H.bad(error); H.heading(ctx,S,'Example data needs correction','No values have been substituted.');H.text(ctx,S,'error',error,52,264,{color:C.coral});return H.bad(error);};
  // not in EXPLAIN.kit: opt-in clock.
  H.draw=(ctx,V,o,body,name)=>{
    const S=K.state(o,{labels:'boolean'});if(name)Object.assign(S,{clock:S.p*16,p:1,t:0});
    return K.view(ctx,{view:V,scaleMax:100,invalidScale:'fallback',alpha:S.alpha},()=>body(S));
  };
  // Opt-in approved playback. Existing build progress drives a 16-second
  // mechanism; all static artwork stays fully present from the first frame.
  E.mresearchKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[1].labels!==false)return H.text(...args);};
})();
