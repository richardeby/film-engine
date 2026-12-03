/* EXPLAIN.rag.draw(ctx,V,{p,t,alpha,labels,highlight,stage,documents,retrieved,query,answer})
   stage: 0 retrieve, 1 generate (default). highlight: library/retrieve/query/
   context/generate/answer. documents: up to 3 {id,title,lines:[1..2 strings]};
   retrieved: array of document ids (shown up to 2). query/answer: 1..2 lines.
   Caller supplies the answer including its source ids; no retrieval or LLM
   runs here. Defaults are a plainly fictional opening-hours example.
   Arrows show document/query/context flow; the model is not retrained. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  const DEFAULTS=[
    {id:'A',title:'Hours',lines:['Opens at 9.']},
    {id:'B',title:'Garden',lines:['Roses grow.']},
    {id:'C',title:'Map',lines:['Gate is east.']},
  ];
  function data(o) {
    const custom=Array.isArray(o.documents)&&o.documents.length>0;
    const docs=(custom?o.documents:DEFAULTS).slice(0,3).map((d,i)=>{
      d=d&&typeof d==='object'?d:{};
      return {id:H.str(d.id,String(i+1)),title:H.str(d.title,'Document'),lines:H.lines(d.lines,['Passage'])};
    });
    const ids=Array.isArray(o.retrieved)?o.retrieved:[docs[0].id];
    return {custom,docs,picked:docs.filter(d=>ids.includes(d.id)).slice(0,2)};
  }
  function draw(ctx,V,options) {
    H.draw(ctx,V,options,o=>{
      const d=data(o), stage=H.int(o.stage,1,0,1), xs=[65,475,925];
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Retrieval-augmented generation (RAG)',o)));
      // Documents and the query both feed retrieval. Query also feeds generation.
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[345,281],[460,281]],window.EXPLAIN.parts.progress(H.part(o,1,6)),o.t,{active:stage===0})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[910,281],[780,281]],window.EXPLAIN.parts.progress(H.part(o,1,6)),o.t,{active:stage===0})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[625,361],[625,389],[200,389],[200,447]],window.EXPLAIN.parts.progress(H.part(o,3,6)),o.t,{active:stage===0})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[1065,349],[1065,405],[805,405],[765,469]],window.EXPLAIN.parts.progress(H.part(o,4,6)),o.t,{active:stage===1})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[345,522],[460,522]],window.EXPLAIN.parts.progress(H.part(o,4,6)),o.t,{active:stage===1})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[785,522],[910,522]],window.EXPLAIN.parts.progress(H.part(o,5,6)),o.t,{active:stage===1})));
      const upper=['Documents','Retrieve','Query'], upperKeys=['library','retrieve','query'];
      const lower=['Retrieved','Generate','Answer'], lowerKeys=['context','generate','answer'];
      for(let i=0;i<3;i++) {
        const x=xs[i],w=i===1?300:280,p=window.EXPLAIN.parts.progress(H.part(o,i,6));
        window.EXPLAIN.parts.fragment(ctx, upperKeys[i], 'card', null, () => (H.box(ctx,x,220,w,i===0?150:120,p,{fill:C.tealDk,highlight:window.EXPLAIN.parts.hot(upperKeys[i], H.hi(o,upperKeys[i],i))})));
        window.EXPLAIN.parts.fragment(ctx, upperKeys[i], 'card', null, () => (H.nameCall(ctx,o,x+w/2,224,x,166,upper[i],undefined,p)));
        const q=window.EXPLAIN.parts.progress(H.part(o,i+3,6));
        window.EXPLAIN.parts.fragment(ctx, lowerKeys[i], 'card', null, () => (H.box(ctx,x,455,w,145,q,{fill:C.indigo,highlight:window.EXPLAIN.parts.hot(lowerKeys[i], H.hi(o,lowerKeys[i],i+3)),faint:i===2&&stage===0})));
        window.EXPLAIN.parts.fragment(ctx, lowerKeys[i], 'card', null, () => (H.nameCall(ctx,o,x+18,475,x,431,lower[i],undefined,q)));
      }
      d.docs.forEach((doc,i)=>{ const _partC2731 = window.EXPLAIN.parts.begin(ctx, 'document-'+doc.id, 'row', undefined, 'library'); try {
        const p=window.EXPLAIN.parts.progress(H.part(o,0,6)),picked=d.picked.some(k=>k.id===doc.id);
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,85,248+i*45,5,picked?C.amber:C.blueLt,p)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,doc.id+': '+doc.title,100,260+i*45,p,{color:picked?C.amberCore:C.text})));
      } finally { window.EXPLAIN.parts.end(_partC2731); } });
      // A magnifying glass for retrieval (search/ranking internals deliberately omitted).
      window.EXPLAIN.parts.fragment(ctx,'retrieve','card',null,()=>{const rp=window.EXPLAIN.parts.progress(H.part(o,1,6));
      ctx.save(); ctx.globalAlpha*=F.ease.out(rp); ctx.strokeStyle=C.tealLt; ctx.lineWidth=6;
      ctx.beginPath(); ctx.arc(613,273,27,0,F.TAU); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[633,294],[656,317]],rp,C.tealLt,7))); ctx.restore();});
      window.EXPLAIN.parts.fragment(ctx, "generate", 'card', null, () => (H.model(ctx,625,527,window.EXPLAIN.parts.progress(H.part(o,4,6)),o.t,window.EXPLAIN.parts.hot('generate', H.hi(o,'generate',4)))));
      {
        window.EXPLAIN.parts.fragment(ctx, "query", 'card', null, () => (H.words(ctx,H.lines(o.query,d.custom?['Your query']:['Open','when?']),1065,270,window.EXPLAIN.parts.progress(H.part(o,2,6)),{align:'center'})));
        const lines=d.picked.length===1?[d.picked[0].id+':',d.picked[0].lines[0]]:d.picked.map(k=>k.id+': '+k.title);
        window.EXPLAIN.parts.fragment(ctx, "context", 'card', null, () => (H.words(ctx,lines.length?lines:['No matches'],85,510,window.EXPLAIN.parts.progress(H.part(o,3,6)))));
        const fallback=d.custom?['Your answer','[source id]']:d.picked.some(k=>k.id==='A')?['Opens at 9.','[A]']:['No source','shown'];
        window.EXPLAIN.parts.fragment(ctx, "answer", 'card', null, () => (H.words(ctx,stage?H.lines(o.answer,fallback):['Pending'],1065,510,window.EXPLAIN.parts.progress(H.part(o,5,6)),{align:'center'})));
      }
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,[d.custom?'Supplied example; retrieval does not update weights.':'Fictional example; retrieval does not update weights.',
        'Simplified; citations help checking, not proof of truth.'],o)));
    });
  }
  H.register('rag',{draw});
})();
