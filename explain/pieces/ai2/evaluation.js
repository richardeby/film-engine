/* EXPLAIN.aiEvaluation.draw(ctx,V,{p,t,alpha,labels,highlight,mode,results,rubric})
   mode: 'clean' (default) | 'contaminated'. results: 1..5 booleans, default
   [true,true,false,true]; score is computed, never an actual model result.
   rubric: up to 3 short criteria, default Accuracy/Usefulness/Safety.
   highlight: benchmark/training/model/human. t animates prompt/response flows.
   Contaminated mode shows test leakage into training and suppresses the clean
   score; no fabricated contamination uplift. score(results) returns counts. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  function results(a) { return Array.isArray(a)&&a.length&&a.every(v=>typeof v==='boolean')?a.slice(0,5):[true,true,false,true]; }
  function score(a) { const r=results(a); return {correct:r.filter(Boolean).length,total:r.length}; }
  function draw(ctx,V,options) {
    H.draw(ctx,V,options?.mode==='contaminated'?options:H.calm(options),o=>{
      const leaked=o.mode==='contaminated',r=results(o.results),s=score(r),rubric=Array.isArray(o.rubric)&&o.rubric.length?o.rubric.slice(0,3).map(k=>H.str(k)):['Accuracy','Usefulness','Safety'];
      // Settle the rightmost card before back-ease overshoot can widen the fitted view.
      // Held-out material, separate training, model, measured outcomes, human evidence.
      const time=o.playTime,stage=(a,b)=>leaked?F.seg(o.p,a,b):1;
      const bp=leaked?H.part(o,1,4):stage(.13,.24),trp=leaked?H.part(o,0,4):stage(.28,.36);
      const mp=leaked?H.part(o,2,4):stage(.44,.53),hp=leaked?H.part(o,3,4):stage(.74,.83);
      const tests=leaked?bp:stage(.55,.65),scoreP=leaked?bp:stage(.66,.72);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,leaked?'Evaluation: when test data leaks':'Evaluation: tests and human judgment',leaked?o:{...o,p:stage(0,.10)>0?1:0})));
      window.EXPLAIN.parts.fragment(ctx, "training", 'card', null, () => (H.box(ctx,470,150,340,90,window.EXPLAIN.parts.progress(trp),{fill:C.indigo,highlight:window.EXPLAIN.parts.hot('training', H.hi(o,'training',1))})));
      window.EXPLAIN.parts.fragment(ctx, "training", 'card', null, () => (H.text(ctx,'Training data',640,207,window.EXPLAIN.parts.progress(trp),{align:'center'})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[640,252],[640,328]],window.EXPLAIN.parts.progress(leaked?bp:mp),o.t,{active:true})));
      if(leaked) {
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[225,297],[225,192],[454,192]],window.EXPLAIN.parts.progress(o.p),o.t,{color:C.coral,energy:C.coral,dash:[9,7]})));
        window.EXPLAIN.parts.fragment(ctx, "benchmark", 'card', null, () => (H.call(ctx,o,225,235,60,130,'Contamination',undefined,window.EXPLAIN.parts.progress(o.p),C.coral)));
      } else {
        if(o.labels) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[224,200],[224,246]],window.EXPLAIN.parts.progress(stage(.36,.43)),C.blueLt,3,[6,6])));
        if(o.labels) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[204,220],[244,220]],window.EXPLAIN.parts.progress(stage(.36,.43)),C.coral,4)));
        if(o.labels) window.EXPLAIN.parts.leaf(ctx, "keep-separate", 'label', () => (H.text(ctx,'Keep separate',60,176,window.EXPLAIN.parts.progress(stage(.36,.43)),{color:C.textDim})));
      }
      window.EXPLAIN.parts.fragment(ctx, "benchmark", 'card', null, () => (H.box(ctx,60,310,330,260,window.EXPLAIN.parts.progress(bp),{fill:C.tealDk,highlight:window.EXPLAIN.parts.hot('benchmark', H.hi(o,'benchmark',0))})));
      window.EXPLAIN.parts.fragment(ctx, "model", 'card', null, () => (H.box(ctx,505,340,260,160,window.EXPLAIN.parts.progress(mp),{fill:C.indigo,highlight:window.EXPLAIN.parts.hot('model', H.hi(o,'model',2))})));
      window.EXPLAIN.parts.fragment(ctx, "human", 'card', null, () => (H.box(ctx,890,310,320,260,window.EXPLAIN.parts.progress(leaked?hp:(hp>=1/2.05?1:hp)),{fill:C.tealDk,highlight:window.EXPLAIN.parts.hot('human', H.hi(o,'human',3))})));
      window.EXPLAIN.parts.fragment(ctx, "benchmark", 'card', null, () => (H.nameCall(ctx,o,225,315,60,280,'Benchmark',undefined,window.EXPLAIN.parts.progress(bp))));
      window.EXPLAIN.parts.fragment(ctx, "human", 'card', null, () => (H.nameCall(ctx,o,1050,315,890,280,'Human review',undefined,window.EXPLAIN.parts.progress(hp))));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[402,377],[490,377]],window.EXPLAIN.parts.progress(mp),o.t,{phase:0})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[490,466],[402,466]],window.EXPLAIN.parts.progress(mp),o.t,{phase:.5})));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[779,420],[875,420]],window.EXPLAIN.parts.progress(hp),o.t,{phase:.2})));
      window.EXPLAIN.parts.fragment(ctx, "model", 'card', null, () => (H.model(ctx,635,399,window.EXPLAIN.parts.progress(mp),o.t)));
      window.EXPLAIN.parts.fragment(ctx, "human", 'card', null, () => (H.person(ctx,1050,357,window.EXPLAIN.parts.progress(hp))));
      r.forEach((correct,i)=>{ const _partC2664 = window.EXPLAIN.parts.begin(ctx, 'test-'+(i+1), 'mark', undefined, 'benchmark'); try {
        const x=95+(i+.5)*260/r.length,p=window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(tests),i,r.length));
        const result=leaked?1:H.easeAt(time,3.4+i*2.8,4+i*2.8);
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,423,15,F.mixHex(C.blue,correct?C.tealLt:C.coral,result),p)));
        if(!correct) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-6,417],[x-6+12*result,417+12*result]],p,C.ink,3)));
      } finally { window.EXPLAIN.parts.end(_partC2664); } });
      {
        window.EXPLAIN.parts.fragment(ctx, "benchmark", 'card', null, () => (H.text(ctx,leaked?'Leaked tests':'Held-out tests',225,368,window.EXPLAIN.parts.progress(bp),{align:'center'})));
        window.EXPLAIN.parts.fragment(ctx, "benchmark", 'card', null, () => ((!leaked || H.annotationEnabled(o, "score") ? H.text(ctx,leaked?'Score at risk':Math.round(r.reduce((sum,ok,i)=>sum+(ok?H.easeAt(time,3.4+i*2.8,4+i*2.8):0),0))+' / '+s.total+' correct',225,518,window.EXPLAIN.parts.progress(scoreP),{align:'center',color:leaked?C.coral:C.amberCore}) : undefined)));
        window.EXPLAIN.parts.fragment(ctx, "model", 'card', null, () => (H.text(ctx,'Model',635,474,window.EXPLAIN.parts.progress(mp),{align:'center'})));
        rubric.forEach((label,i)=>window.EXPLAIN.parts.link(ctx, 'criterion-'+(i+1), 'row', 'human', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,label,1050,441+i*46,window.EXPLAIN.parts.progress(leaked?hp:F.stagger(stage(.82,.90),i,rubric.length,.35)),{align:'center'}))))));
      }
      if(!leaked){
        r.forEach((ok,i)=>window.EXPLAIN.parts.fragment(ctx,'benchmark','card',null,()=>{
          const start=1.5+i*2.8,arrival=start+1.9,x=95+(i+.5)*260/r.length;
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:start+1.05,path:[[225,390],[430,390],[430,377],[560,377]]}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,start+1.05,(start+1.05)+.3),[505,340,260,160]));
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start+1.35,end:arrival,path:[[560,450],[430,450],[x,450],[x,423]],label:(ok?'1':'0')||undefined,minWidth:64,height:48}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrival,(arrival)+.3),[x-20,403,40,40]));
        }));
        window.EXPLAIN.parts.fragment(ctx,'human','card',null,()=>{
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:12.8,end:14.5,path:[[720,420],[850,420],[850,357],[1050,357]]}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,14.5,(14.5)+.3),[890,310,320,260]));
        });
      }
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,leaked?['Test data in training can inflate measured scores.','Simplified leakage; no score uplift is assumed.']
        :['Toy score; benchmarks measure specific tasks.','Human judgments add evidence and can carry bias.'],leaked?o:{...o,p:stage(.92,1)>0?1:0})));
    });
  }
  H.register('aiEvaluation',{draw,score});
})();
