/* EXPLAIN.govTypes.draw(ctx, V, {p=1,t=0,labels=true,highlight,
   page=0, types: [id,...]}) -- up to four type rows; types overrides page.
   IDs in .catalog; highlights accept an id or array of ids. Pages 0 and 1
   cover all eight types. Symbolic classifications overlap, not a ranking. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P}=window.EXPLAIN,C=window.FLAT.C;
  const catalog = [
    {id:'direct',name:['Direct','democracy'],icon:'ballot',power:['Citizens decide','public questions'],choose:['Officers, if any:','rules vary']},
    {id:'representative',name:['Representative','democracy'],icon:'building',power:['Elected','representatives'],choose:['Citizens elect','representatives']},
    {id:'constitutional',name:['Constitutional','monarchy'],icon:'boundedCrown',power:['Monarch limited','by constitution'],choose:['Monarch: usually','hereditary']},
    {id:'absolute',name:['Absolute','monarchy'],icon:'crown',power:['Monarch: supreme','political authority'],choose:['Monarch: usually','hereditary']},
    {id:'theocracy',name:['Theocracy'],icon:'book',power:['Religious','authority rules'],choose:['Religious rules;','methods vary']},
    {id:'oligarchy',name:['Oligarchy'],icon:'elite',power:['A small','ruling group'],choose:['Elite recruitment;','methods vary']},
    {id:'authoritarian',name:['Authoritarian','rule'],icon:'leader',power:['Leader or','ruling group'],choose:['Restricted contest;','methods vary']},
    {id:'totalitarian',name:['Totalitarian','rule'],icon:'total',power:['Party seeks control','of state + society'],choose:['Party control;','methods vary']},
  ];
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}), selected=Array.isArray(o.types)?o.types.slice(0,4):catalog.slice(o.page===1?4:0,o.page===1?8:4).map(d=>d.id);
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    const rows=selected.map(id=>catalog.find(d=>d.id===id)).filter(Boolean);
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['Types of government',62,44,C.text],
      ['Simplified categories can overlap.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
     { [
        ["label-type",'Type',155,164,s.p,{...H.dim}],
        ["label-who-holds-power",'Who holds power',510,164,s.p,{...H.dim}],
        ["label-leader-selection",'Leader selection',884,164,s.p,{...H.dim}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style})))); }
    rows.forEach((d,i)=>{ return P.part(ctx,d.id,'card',() => {
      const y=183+i*112,p=K.progress(s.p,{i:i+2,n:8});
      K.paint(ctx,{p,anchor:[640,y+51.5],...H.pop},()=>
        K.box(ctx,{...H.cards[i%2?C.blue:C.teal][(K.hot(s.highlight,{id:d.id}))?1:0],x:-600,y:-51.5,w:1200,h:103}));
      H.icon(ctx,d.icon,94,y+51,65,p,s.t,K.hot(s.highlight,{id:d.id}));
      P.leaf(ctx,"label-right",'label',() => H.cellCall(ctx,s,122,y+49,155,y+35,d.name[0],d.name[1],p,K.hot(s.highlight,{id:d.id})?C.coral:C.amber));
       { P.leaf(ctx,"label",'label',() => (d.power).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:510,y:y+37+i*43,p:P.progress(p)})))); P.leaf(ctx,"label",'label',() => (d.choose).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:884,y:y+37+i*43,p:P.progress(p)})))); }
    }); });
    if(s.labels) P.leaf(ctx,"label-symbols-describe-institutions-not-particular-peoples-or-coun",'label',() => { const text='Symbols describe institutions, not particular peoples or countries.'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:684,p:K.progress(s.p,{i:7,n:8}),...H.dim})); });
    });
  }
  K.register('govTypes',{draw,catalog});
})();
