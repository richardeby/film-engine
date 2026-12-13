/* EXPLAIN.govCompare.draw(ctx,V,{p,t,labels,highlight,page=0,examples}).
   Up to two IDs from .catalog. page 0: US/UK; page 1: Germany/France.
   Institutional reference snapshot: 2024, not a live 2026 country report.
   Highlight a country ID or voters|state|government|limits. Terms here mean
   executive term LIMITS, not parliamentary election intervals. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P}=window.EXPLAIN,C=window.FLAT.C;
  const catalog=[
    {id:'us',name:'United States',system:'Presidential',voters:['18+ eligible citizens','Federal elections'],state:['President'],government:['President'],limits:['President: elected','at most twice']},
    {id:'uk',name:'United Kingdom',system:'Parliamentary',voters:['18+ British, Irish,','qualifying Commonwealth','citizens: Commons'],state:['Monarch'],government:['Prime minister'],limits:['PM: no numeric cap','Monarch: no term limit']},
    {id:'de',name:'Germany',system:'Parliamentary',voters:['18+ eligible citizens','Bundestag elections'],state:['Federal president'],government:['Chancellor'],limits:['Chancellor: no cap','President: 2 in a row']},
    {id:'fr',name:'France',system:'Semi-presidential',voters:['18+ eligible citizens','National elections'],state:['President'],government:['Prime minister'],limits:['PM: no numeric cap','President: 2 in a row']},
  ];
  const rows=[['voters','Who votes?*',242],['state','Head of state',385],['government','Head of government',473],['limits','Executive limits',564]];
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),ids=Array.isArray(o.examples)?o.examples.slice(0,2):(o.page===1?['de','fr']:['us','uk']);
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    const data=ids.map(id=>catalog.find(d=>d.id===id)).filter(Boolean);
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['Comparing political systems',62,44,C.text],
      ['Institutional examples · reference snapshot: 2024',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    data.forEach((d,i)=>{ return P.part(ctx,d.id,'card',() => {
      const x=371+i*442,p=K.progress(s.p,{i:i+1,n:8});
      K.paint(ctx,{p,anchor:[x-16+216.5,389.5],...H.pop},()=>
        K.box(ctx,{...H.cards[i?C.blue:C.teal][(K.hot(s.highlight,{id:d.id}))?1:0],x:-216.5,y:-254.5,w:433,h:509}));
      {[
        ["label-d-name",d.name,x,175,p,{size:38}],
        ["label-d-system",d.system,x,215,p,{size:36,...H.dim}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
      rows.forEach(([key,,y],j)=>{ return P.part(ctx,key,'card',() => {
        const q=K.progress(s.p,{i:j+3,n:8});if(K.hot(s.highlight,{id:key}))K.paint(ctx,{p:q,anchor:[x-8+208.5,y+4+(key==='voters'?116:76)/2],...H.pop},()=>
        K.box(ctx,{...H.cards[C.coral][1],x:-208.5,y:-(key==='voters'?116:76)/2,w:417,h:key==='voters'?116:76}));
        P.leaf(ctx,"label",'label',() => (d[key]).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x,y:y+40+i*39,p:P.progress(q)}))));
      }); });
    }); });
    rows.forEach(([key,name,y],i)=>{ return P.part(ctx,'criterion-'+key,'card',() => {P.leaf(ctx,"label-callout",'label',() => H.cellCall(ctx,s,338,y+24,48,y+(key==='government'?22:40),key==='government'?'Head of':s.labels?name:name.replace(/\*$/,''),key==='government'?'government':null,K.progress(s.p,{i:i+3,n:8})));}); });
    if(s.labels) P.leaf(ctx,"label-eligibility-includes-registration-and-other-legal-rules",'label',() => { const text='*Eligibility includes registration and other legal rules.'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:690,p:K.progress(s.p,{i:7,n:8}),...H.dim})); });
    });
  }
  K.register('govCompare',{draw,catalog});
})();
