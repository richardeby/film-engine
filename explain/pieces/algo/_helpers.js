/* Algorithms pack helpers: EXPLAIN.algoKit. Requires FLAT, film and parts.
   Local design: 1280x720; V={ox:0,oy:0,s:1}. Common options are p=1,
   t=0 seconds, step (overrides t; one event/second), labels=true, alpha=1,
   highlight (local semantic ID), and the standard parts/only/except controls.
   Pure synchronous drawing. No other pack dependencies or shared mutations. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: ancestor label selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

  // not in EXPLAIN.kit: hot/paint/text and annotation/title/note require late scoped heat/progress and gating.
  // not in EXPLAIN.kit: card/node/edge/error are artwork; sample/copy/ints implement algorithm models.
  H.hot = (o,id,active=false) => K.number(P.hot(null,o.highlight === id ? 1 : active ? 1 : 0),{min:0,max:1});

  H.paint = (ctx,o,id,fn,i=0,n=1) => {
    const q=K.progress(o.p,{i,n,spread:.45}), hot=H.hot(o,id);
    return K.paint(ctx,{p:q,skipZero:false},()=>fn(q,hot));
  };
  // labels:false hides annotation; values, axes and diagram names are content.

  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };

  H.text = (ctx,o,id,text,x,y,extra={}) => {
    P.part(ctx,id,extra.kind || 'label',()=>H.paint(ctx,o,id,(_q,hot)=>
      K.text(ctx,{text:String(text),x,y,enter:'none',...extra,color:hot?C.coral:(extra.color||C.text)})));
  };

  H.title = (ctx,o,title,sub) => {
    H.annotation(ctx,o,'title',title,48,64,{size:44,kind:'title'});
    if(sub) H.annotation(ctx,o,'subtitle',sub,48,112,{color:C.textDim});
  };

  H.note = (ctx,o,text) => H.annotation(ctx,o,'note',text,48,686,{color:C.textDim});

  H.card = (ctx,o,id,x,y,w,h,lines,color=C.tealDk,active=false) => {
    P.part(ctx,id,'card',()=>{
      H.paint(ctx,o,id,()=>K.box(ctx,{x:x-w/2,y:y-h/2,w,h,fill:color,stroke:H.hot(o,id,active)?C.coral:null,radius:14,width:3,isolate:false}));
      lines.forEach((line,i)=>H.text(ctx,o,'line-'+i,line,x,y+12+(i-(lines.length-1)/2)*42,{align:'center'}));
    });
  };

  H.node = (ctx,o,id,x,y,label,color=C.tealDk,active=false,r=34) => {
    P.part(ctx,id,'node',()=>{
      H.paint(ctx,o,id,()=>K.marker(ctx,{x,y,rx:r,fill:color,
        stroke:H.hot(o,id,active)?C.coral:null,width:4,isolate:false}));
      H.text(ctx,o,'label',label,x,y+12,{align:'center'});
    });
  };

  H.edge = (ctx,o,id,a,b,options={}) => {
    P.part(ctx,id,'edge',()=>{
      const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,pad=options.pad===undefined?36:options.pad;
      const pts=[[a[0]+dx/d*pad,a[1]+dy/d*pad],[b[0]-dx/d*pad,b[1]-dy/d*pad]];
      H.paint(ctx,o,id,q=>{
        const color=H.hot(o,id,options.active)?C.coral:options.color||C.blueLt;
        if(options.arrow) F.arrow(ctx,pts,F.ease.out(q),{color,width:4,head:10,smooth:false});
        else {ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(q)));ctx.stroke();}
      });
      if(options.label!==undefined) {
        const x=(a[0]+b[0])/2+(options.lx||0),y=(a[1]+b[1])/2+(options.ly||0);
        P.part(ctx,'weight','label',()=>{
          H.paint(ctx,o,'weight',()=>{K.box(ctx,{x:x-26,y:y-26,w:52,h:52,fill:C.navy,radius:14,width:3,isolate:false});K.text(ctx,{text:String(options.label),x,y:y+12,enter:'none',size:36,align:'center',color:C.amberCore});});
        });
      }
    });
  };

  H.sample = (trace,o) => {
    const c=F.clamp(K.number(o.step,{fallback:Math.max(0,o.t)}),0,trace.length-1),i=Math.floor(c);
    return {state:trace[i],next:trace[Math.min(i+1,trace.length-1)],index:i,u:F.ease.inOut(c-i)};
  };

  H.copy = x => JSON.parse(JSON.stringify(x));

  H.error = (ctx,o,error) => {H.title(ctx,o,'Check algorithm input','No example result is substituted.');H.annotation(ctx,o,'error',error,60,330,{color:C.coral});};

  H.ints = (a,min,max,nlo,nhi) => Array.isArray(a)&&a.length>=nlo&&a.length<=nhi&&a.every(v=>Number.isInteger(v)&&v>=min&&v<=max);
  // not in EXPLAIN.kit: kept exactly as before because the pack's showcase and review scenes call it.
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  EXPLAIN.algoKit=H;
})();
