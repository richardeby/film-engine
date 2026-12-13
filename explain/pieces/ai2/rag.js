/* EXPLAIN.rag.draw(ctx,V,{p,t,alpha,labels,highlight,stage,documents,retrieved,query,answer})
   stage: 0 retrieve, 1 generate (default). highlight: library/retrieve/query/
   context/generate/answer. documents: up to 3 {id,title,lines:[1..2 strings]};
   retrieved: array of document ids (shown up to 2). query/answer: 1..2 lines.
   Caller supplies the answer including its source ids; no retrieval or LLM
   runs here. Defaults are a plainly fictional opening-hours example.
   Arrows show document/query/context flow; the model is not retrained. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.ai2, C=F.C;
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
    // This page is build-controlled: p is the playback clock, not visibility.
    const source=K.state(options), time=16*source.p;
    const o=K.state({...source,p:1,t:0});
    K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(R.progress(o.p))||!o.alpha},()=>{
      const d=data(o), stage=Math.round(K.number(o.stage,{fallback:1,min:0,max:1})), xs=[65,475,925];
      R.leaf(ctx, "title", 'title', () => (H.title(ctx,'Retrieval-augmented generation (RAG)',o)));
      // Documents and the query both feed retrieval. Query also feeds generation.
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[345,281],[460,281]],R.progress(K.progress(o.p,{i:1,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===0})));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[910,281],[780,281]],R.progress(K.progress(o.p,{i:1,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===0})));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[625,361],[625,389],[200,389],[200,447]],R.progress(K.progress(o.p,{i:3,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===0})));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[1065,349],[1065,405],[805,405],[765,469]],R.progress(K.progress(o.p,{i:4,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===1})));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[345,522],[460,522]],R.progress(K.progress(o.p,{i:4,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===1})));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[785,522],[910,522]],R.progress(K.progress(o.p,{i:5,n:6,spread:.48,resolve:'none'})),o.t,{active:stage===1})));
      const upper=['Documents','Retrieve','Query'], upperKeys=['library','retrieve','query'];
      const lower=['Retrieved','Generate','Answer'], lowerKeys=['context','generate','answer'];
      for(let i=0;i<3;i++) {
        const x=xs[i],w=i===1?300:280,p=R.progress(K.progress(o.p,{i,n:6,spread:.48,resolve:'none'}));
        R.fragment(ctx, upperKeys[i], 'card', null, () => (H.box(ctx,x,220,w,i===0?150:120,p,{fill:C.tealDk,highlight:R.hot(upperKeys[i], K.hot(o.highlight,{id:upperKeys[i],index:i,arrays:'map'}))})));
        R.fragment(ctx, upperKeys[i], 'card', null, () => (K.callout(ctx,{x:x+w/2,y:224,lx:x,ly:166,text:upper[i],sub:undefined,p:R.progress(p),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
        const q=R.progress(K.progress(o.p,{i:i+3,n:6,spread:.48,resolve:'none'}));
        R.fragment(ctx, lowerKeys[i], 'card', null, () => (H.box(ctx,x,455,w,145,q,{fill:C.indigo,highlight:R.hot(lowerKeys[i], K.hot(o.highlight,{id:lowerKeys[i],index:i+3,arrays:'map'})),faint:i===2&&stage===0})));
        R.fragment(ctx, lowerKeys[i], 'card', null, () => (K.callout(ctx,{x:x+18,y:475,lx:x,ly:431,text:lower[i],sub:undefined,p:R.progress(q),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
      }
      d.docs.forEach((doc,i)=>{ const _partC2731 = R.begin(ctx, 'document-'+doc.id, 'row', undefined, 'library'); try {
        const p=R.progress(K.progress(o.p,{i:0,n:6,spread:.48,resolve:'none'})),picked=d.picked.some(k=>k.id===doc.id);
        const selection=H.easeAt(time,5,5.8);
        R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,85,248+i*45,5,picked?C.amber:C.blueLt,p)));
        R.leaf(ctx, "caption", 'label', () => (H.text(ctx,doc.id+': '+doc.title,100,260+i*45,p,{color:C.text})));
        if(picked)H.line(ctx,[[100,270+i*45],[100+180*selection,270+i*45]],1,C.amber,3);
      } finally { R.end(_partC2731); } });
      // A magnifying glass for retrieval (search/ranking internals deliberately omitted).
      R.fragment(ctx,'retrieve','card',null,()=>{const rp=R.progress(K.progress(o.p,{i:1,n:6,spread:.48,resolve:'none'}));
      ctx.save(); ctx.globalAlpha*=F.ease.out(rp); ctx.strokeStyle=C.tealLt; ctx.lineWidth=6;
      ctx.beginPath(); ctx.arc(613,273,27,0,F.TAU); R.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[633,294],[656,317]],rp,C.tealLt,7))); ctx.restore();});
      R.fragment(ctx, "generate", 'card', null, () => (H.model(ctx,625,527,R.progress(K.progress(o.p,{i:4,n:6,spread:.48,resolve:'none'})),o.t,R.hot('generate', K.hot(o.highlight,{id:'generate',index:4,arrays:'map'})))));
      {
        R.fragment(ctx, "query", 'card', null, () => (H.words(ctx,H.lines(o.query,d.custom?['Your query']:['Open','when?']),1065,270,R.progress(K.progress(o.p,{i:2,n:6,spread:.48,resolve:'none'})),{align:'center'})));
        const lines=d.picked.length===1?[d.picked[0].id+':',d.picked[0].lines[0]]:d.picked.map(k=>k.id+': '+k.title);
        R.fragment(ctx, "context", 'card', null, () => (H.words(ctx,lines.length?lines:['No matches'],85,510,R.progress(K.progress(o.p,{i:3,n:6,spread:.48,resolve:'none'})))));
        const fallback=d.custom?['Your answer','[source id]']:d.picked.some(k=>k.id==='A')?['Opens at 9.','[A]']:['No source','shown'];
        R.fragment(ctx, "answer", 'card', null, () => (H.words(ctx,stage?H.lines(o.answer,fallback):['Pending'],1065,510,R.progress(K.progress(o.p,{i:5,n:6,spread:.48,resolve:'none'})),{align:'center'})));
      }
      R.leaf(ctx, "note", 'label', () => (H.note(ctx,[d.custom?'Supplied example; retrieval does not update weights.':'Fictional example; retrieval does not update weights.',
        'Simplified; citations help checking, not proof of truth.'],o)));
      // One question visits retrieval and its source, then carries the selected
      // passage and question through context to the generator. All cards and words stay visible; only causal marks accumulate.
      const P=window.EXPLAIN.parts, id=d.picked[0]?.id;
      const row=Math.max(0,d.docs.findIndex(doc=>doc.id===id)), sy=248+row*45;
      P.fragment(ctx,'retrieve','card',null,()=>{
        R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:1.2,end:3,path:[[930,281],[780,281],[650,281]]}));
        R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,3,(3)+.3),[475,220,300,120]));
      });
      P.fragment(ctx,'library','card',null,()=>{
        R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:3.5,end:5,path:[[650,281],[370,281],[370,sy],[325,sy]]}));
        R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,5,(5)+.3),[65,sy-22,280,44]));
      });
      P.fragment(ctx,'context','card',null,()=>{
        R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:5.8,end:8,path:[[325,sy],[370,sy],[370,389],[200,389],[200,478]],label:(id)||undefined,minWidth:64,height:48}));
        R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,8,(8)+.3),[65,455,280,145]));
        H.line(ctx,[[85,573],[85+220*H.easeAt(time,8,8.6),573]],1,C.amber,3);
      });
      if(stage) {
        P.fragment(ctx,'generate','card',null,()=>{
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:8.6,end:11.3,path:[[200,478],[200,522],[460,522],[575,522]],label:(id)||undefined,minWidth:64,height:48}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,11.3,(11.3)+.3),[475,455,300,145]));
        });
        P.fragment(ctx,'answer','card',null,()=>{
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:12,end:14.6,path:[[575,522],[785,522],[910,522],[990,570]],label:(id?'['+id+']':undefined)||undefined,minWidth:64,height:48}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,14.6,(14.6)+.3),[925,455,280,145]));
          H.line(ctx,[[955,580],[955+220*H.easeAt(time,14.6,15.3),580]],1,C.amber,3);
        });
      }
    });
  }
  K.register('rag',{draw});
})();
