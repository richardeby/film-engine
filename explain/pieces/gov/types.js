/* EXPLAIN.govTypes.draw(ctx, V, {p=1,t=0,labels=true,highlight,
   page=0, types: [id,...]}) -- up to four type rows; types overrides page.
   IDs in .catalog; highlights accept an id or array of ids. Pages 0 and 1
   cover all eight types. Symbolic classifications overlap, not a ranking. */
(function () {
  'use strict';
  const EX=window.EXPLAIN, K=EX.govKit, C=window.FLAT.C;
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
    const s=K.begin(ctx,V,o), selected=Array.isArray(o.types)?o.types.slice(0,4):catalog.slice(o.page===1?4:0,o.page===1?8:4).map(d=>d.id);
    const rows=selected.map(id=>catalog.find(d=>d.id===id)).filter(Boolean);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'Types of government','Simplified categories can overlap.')));
     { window.EXPLAIN.parts.leaf(ctx, "label-type", 'label', () => (K.text(ctx,'Type',155,164,s.p,{color:C.textDim}))); window.EXPLAIN.parts.leaf(ctx, "label-who-holds-power", 'label', () => (K.text(ctx,'Who holds power',510,164,s.p,{color:C.textDim}))); window.EXPLAIN.parts.leaf(ctx, "label-leader-selection", 'label', () => (K.text(ctx,'Leader selection',884,164,s.p,{color:C.textDim}))); }
    rows.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, String(d.id), 'card', () => {
      const y=183+i*112,p=window.EXPLAIN.parts.progress(K.part(s,i+2));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,40,y,1200,103,p,i%2?C.blue:C.teal,K.hot(s,d.id))));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,d.icon,94,y+51,65,p,s.t,K.hot(s,d.id))));
      window.EXPLAIN.parts.leaf(ctx, "label-right", 'label', () => (K.cellCall(ctx,s,122,y+49,155,y+35,d.name[0],d.name[1],p,'right',K.hot(s,d.id)?C.coral:C.amber)));
       { window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,d.power,510,y+37,p,{leading:43}))); window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,d.choose,884,y+37,p,{leading:43}))); }
    }); });
    if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-symbols-describe-institutions-not-particular-peoples-or-coun", 'label', () => (K.text(ctx,'Symbols describe institutions, not particular peoples or countries.',48,684,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim})));
    K.end(ctx);
  }
  K.register('govTypes',{draw,catalog});
})();
