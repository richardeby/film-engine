/* EXPLAIN.gamedesignKit: private helpers for the game-design pack.
   Requires FLAT, film.js and parts.js. Local artboard 1280x720; identity V by
   default. Every paint has a semantic owner; children resolve their own build
   and highlight. No frame history, DOM, network, random outcomes or clipping. */
(function () {
  'use strict';
  const {kit:K,parts:P}=EXPLAIN, F=FLAT,C=F.C,H={};
  H.V={invalidScale:'fallback',scaleMin:5e-324};
  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: ancestor label selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

  // not in EXPLAIN.kit: options/selected check; scope gets late progress/heat.
  // not in EXPLAIN.kit: text/annotation/heading/subtitle need that order; card/line/edge/marker/invalid are artwork.
  H.options=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};

  H.selected=(s,id)=>{const h=s.highlight;return h===id||Array.isArray(h)&&h.includes(id)?1:K.number(h?.[id],{min:0,max:1});};

  H.scope=(ctx,s,id,fn,kind='group')=>K.scope(ctx,{id,kind},()=>{const hot=P.hot(id,H.selected(s,id));return fn(P.progress(s.p),hot===true?1:K.number(hot,{min:0,max:1}));});

// labels:false hides annotation; values, axes and diagram names are content.

  H.annotation=(ctx,s,...args)=>s.labels===false?undefined:H.text(ctx,s,...args);

  H.text=(ctx,s,id,text,x,y,size=36,align='left',color=C.text)=>
    H.scope(ctx,s,id,(p,h)=>K.paint(ctx,{p},()=>
      K.text(ctx,{text:String(text),x,y,size,align,color:F.mixHex(color,C.coral,h),weight:500,enter:'none'})),'label');

  H.heading=(ctx,s,title,note)=>{
    H.annotation(ctx,s,'title',title,56,72,48);
    if(note)H.annotation(ctx,s,'note',note,56,676,36,'left',C.textDim);
  };

  H.subtitle=(ctx,s,text)=>H.annotation(ctx,s,'subtitle',text,56,126,36,'left',C.textDim);

  H.card=(ctx,s,id,x,y,w,h,title,body,color=C.teal)=>H.scope(ctx,s,id,(p,hot)=>{
    const ink=F.mixHex(color,C.coral,hot);
    K.paint(ctx,{p},()=>K.box(ctx,{x,y,w,h,fill:F.rgba(ink,.19),stroke:F.rgba(ink,.8),isolate:false}));
    H.text(ctx,s,'name',title,x+w/2,y+48,38,'center');
    if(body)H.text(ctx,s,'detail',body,x+w/2,y+103,36,'center',C.textDim);
  },'card');

  H.line=(ctx,s,id,pts,color=C.blueLt,width=4,dash=[])=>H.scope(ctx,s,id,(p,h)=>K.paint(ctx,{p},()=>K.path(ctx,{points:pts,p:F.ease.out(p),trim:true,stroke:F.mixHex(color,C.coral,h),width,dash,isolate:false})),'edge');

  H.edge=(ctx,s,id,pts,color=C.tealLt,signal=true)=>H.scope(ctx,s,id,(p,h)=>{
    K.paint(ctx,{p},()=>F.arrow(ctx,pts,F.ease.out(p),{color:F.mixHex(color,C.coral,h),width:4,head:10,smooth:false}));
    if(signal)H.scope(ctx,s,'signal',(q,k)=>K.paint(ctx,{p:q},()=>{
      const point=F.at(F.poly(pts),F.mod(s.t*.16,1)*F.ease.out(q));
      K.marker(ctx,{x:point[0],y:point[1],fill:F.mixHex(C.amber,C.coral,k),isolate:false});
    }),'mark');
  },'edge');

  H.marker=(ctx,s,id,x,y,color=C.amber)=>H.scope(ctx,s,id,(p,h)=>K.paint(ctx,{p},()=>{
    K.marker(ctx,{x,y,rx:9,fill:F.mixHex(color,C.coral,h),isolate:false});
    K.marker(ctx,{x,y,rx:16,fill:null,stroke:F.rgba(color,.35+.15*Math.sin(s.t*2)),isolate:false});
  }),'mark');

  H.invalid=(ctx,s,message)=>{H.annotation(ctx,s,'error',message,80,315,36,'left',C.coral);H.annotation(ctx,s,'error-note','No quantitative diagram drawn.',80,370);return {error:message};};
  
  EXPLAIN.gamedesignKit=H;
})();
