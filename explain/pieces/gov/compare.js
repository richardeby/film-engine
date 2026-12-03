/* EXPLAIN.govCompare.draw(ctx,V,{p,t,labels,highlight,page=0,examples}).
   Up to two IDs from .catalog. page 0: US/UK; page 1: Germany/France.
   Institutional reference snapshot: 2024, not a live 2026 country report.
   Highlight a country ID or voters|state|government|limits. Terms here mean
   executive term LIMITS, not parliamentary election intervals. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,C=window.FLAT.C;
  const catalog=[
    {id:'us',name:'United States',system:'Presidential',voters:['18+ eligible citizens','Federal elections'],state:['President'],government:['President'],limits:['President: elected','at most twice']},
    {id:'uk',name:'United Kingdom',system:'Parliamentary',voters:['18+ British, Irish,','qualifying Commonwealth','citizens: Commons'],state:['Monarch'],government:['Prime minister'],limits:['PM: no numeric cap','Monarch: no term limit']},
    {id:'de',name:'Germany',system:'Parliamentary',voters:['18+ eligible citizens','Bundestag elections'],state:['Federal president'],government:['Chancellor'],limits:['Chancellor: no cap','President: 2 in a row']},
    {id:'fr',name:'France',system:'Semi-presidential',voters:['18+ eligible citizens','National elections'],state:['President'],government:['Prime minister'],limits:['PM: no numeric cap','President: 2 in a row']},
  ];
  const rows=[['voters','Who votes?*',242],['state','Head of state',385],['government','Head of government',473],['limits','Executive limits',564]];
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o),ids=Array.isArray(o.examples)?o.examples.slice(0,2):(o.page===1?['de','fr']:['us','uk']);
    const data=ids.map(id=>catalog.find(d=>d.id===id)).filter(Boolean);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'Comparing political systems','Institutional examples · reference snapshot: 2024')));
    data.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, String(d.id), 'card', () => {
      const x=371+i*442,p=window.EXPLAIN.parts.progress(K.part(s,i+1));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,x-16,135,433,509,p,i?C.blue:C.teal,K.hot(s,d.id))));
      {window.EXPLAIN.parts.leaf(ctx, "label-d-name", 'label', () => (K.text(ctx,d.name,x,175,p,{size:38})));window.EXPLAIN.parts.leaf(ctx, "label-d-system", 'label', () => (K.text(ctx,d.system,x,215,p,{size:36,color:C.textDim})));}
      rows.forEach(([key,,y],j)=>{ return window.EXPLAIN.parts.part(ctx, String(key), 'card', () => {
        const q=window.EXPLAIN.parts.progress(K.part(s,j+3));if(K.hot(s,key))window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,x-8,y+4,417,key==='voters'?116:76,q,C.coral,true)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,d[key],x,y+40,q,{leading:39})));
      }); });
    }); });
    rows.forEach(([key,name,y],i)=>{ return window.EXPLAIN.parts.part(ctx, 'criterion-'+key, 'card', () => {window.EXPLAIN.parts.leaf(ctx, "label-callout", 'label', () => (K.cellCall(ctx,s,338,y+24,48,y+(key==='government'?22:40),key==='government'?'Head of':s.labels?name:name.replace(/\*$/,''),key==='government'?'government':null,window.EXPLAIN.parts.progress(K.part(s,i+3)))));}); });
    if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-eligibility-includes-registration-and-other-legal-rules", 'label', () => (K.text(ctx,'*Eligibility includes registration and other legal rules.',48,690,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim})));
    K.end(ctx);
  }
  K.register('govCompare',{draw,catalog});
})();
