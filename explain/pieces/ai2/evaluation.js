/* EXPLAIN.aiEvaluation.draw(ctx,V,{p,t,alpha,labels,highlight,mode,results,rubric})
   mode: 'clean' (default) | 'contaminated'. results: 1..5 booleans, default
   [true,true,false,true]; score is computed, never an actual model result.
   rubric: up to 3 short criteria, default Accuracy/Usefulness/Safety.
   highlight: benchmark/training/model/human. t animates prompt/response flows.
   Contaminated mode shows test leakage into training and suppresses the clean
   score; no fabricated contamination uplift. score(results) returns counts. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.ai2, C=F.C;
  function results(a) { return Array.isArray(a)&&a.length&&a.every(v=>typeof v==='boolean')?a.slice(0,5):[true,true,false,true]; }
  function score(a) { const r=results(a); return {correct:r.filter(Boolean).length,total:r.length}; }
  function draw(ctx,V,options) {
    const o=K.state(options?.mode==='contaminated'?options:H.calm(options));
    K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(R.progress(o.p))||!o.alpha},()=>{
      const leaked=o.mode==='contaminated',r=results(o.results),s=score(r),rubric=Array.isArray(o.rubric)&&o.rubric.length?o.rubric.slice(0,3).map(k=>H.str(k)):['Accuracy','Usefulness','Safety'];
      // Settle the rightmost card before back-ease overshoot can widen the fitted view.
      // Held-out material, separate training, model, measured outcomes, human evidence.
      const time=o.playTime,stage=(a,b)=>leaked?F.seg(o.p,a,b):1;
      const bp=leaked?K.progress(o.p,{i:1,n:4,spread:.48,resolve:'none'}):stage(.13,.24),trp=leaked?K.progress(o.p,{i:0,n:4,spread:.48,resolve:'none'}):stage(.28,.36);
      const mp=leaked?K.progress(o.p,{i:2,n:4,spread:.48,resolve:'none'}):stage(.44,.53),hp=leaked?K.progress(o.p,{i:3,n:4,spread:.48,resolve:'none'}):stage(.74,.83);
      const tests=leaked?bp:stage(.55,.65),scoreP=leaked?bp:stage(.66,.72);
      R.leaf(ctx, "title", 'title', () => (H.title(ctx,leaked?'Evaluation: when test data leaks':'Evaluation: tests and human judgment',leaked?o:{...o,p:stage(0,.10)>0?1:0})));
      R.fragment(ctx, "training", 'card', null, () => (H.box(ctx,470,150,340,90,R.progress(trp),{fill:C.indigo,highlight:R.hot('training', K.hot(o.highlight,{id:'training',index:1,arrays:'map'}))})));
      R.fragment(ctx, "training", 'card', null, () => (H.text(ctx,'Training data',640,207,R.progress(trp),{align:'center'})));
      R.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[640,252],[640,328]],R.progress(leaked?bp:mp),o.t,{active:true})));
      if(leaked) {
        R.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[225,297],[225,192],[454,192]],R.progress(o.p),o.t,{color:C.coral,energy:C.coral,dash:[9,7]})));
        R.fragment(ctx, "benchmark", 'card', null, () => (K.callout(ctx,{x:225,y:235,lx:60,ly:130,text:'Contamination',sub:undefined,p:R.progress(o.p),color:C.coral,t:o.t,labels:o.labels,part:{id:'caption',kind:'label',mode:'leaf'}})));
      } else {
        if(o.labels) R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[224,200],[224,246]],R.progress(stage(.36,.43)),C.blueLt,3,[6,6])));
        if(o.labels) R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[204,220],[244,220]],R.progress(stage(.36,.43)),C.coral,4)));
        if(o.labels) R.leaf(ctx, "keep-separate", 'label', () => (H.text(ctx,'Keep separate',60,176,R.progress(stage(.36,.43)),{color:C.textDim})));
      }
      R.fragment(ctx, "benchmark", 'card', null, () => (H.box(ctx,60,310,330,260,R.progress(bp),{fill:C.tealDk,highlight:R.hot('benchmark', K.hot(o.highlight,{id:'benchmark',index:0,arrays:'map'}))})));
      R.fragment(ctx, "model", 'card', null, () => (H.box(ctx,505,340,260,160,R.progress(mp),{fill:C.indigo,highlight:R.hot('model', K.hot(o.highlight,{id:'model',index:2,arrays:'map'}))})));
      R.fragment(ctx, "human", 'card', null, () => (H.box(ctx,890,310,320,260,R.progress(leaked?hp:(hp>=1/2.05?1:hp)),{fill:C.tealDk,highlight:R.hot('human', K.hot(o.highlight,{id:'human',index:3,arrays:'map'}))})));
      R.fragment(ctx, "benchmark", 'card', null, () => (K.callout(ctx,{x:225,y:315,lx:60,ly:280,text:'Benchmark',sub:undefined,p:R.progress(bp),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
      R.fragment(ctx, "human", 'card', null, () => (K.callout(ctx,{x:1050,y:315,lx:890,ly:280,text:'Human review',sub:undefined,p:R.progress(hp),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
      R.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[402,377],[490,377]],R.progress(mp),o.t,{phase:0})));
      R.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[490,466],[402,466]],R.progress(mp),o.t,{phase:.5})));
      R.leaf(ctx, "flow", 'edge', () => ((leaked?H.flow:H.rail)(ctx,[[779,420],[875,420]],R.progress(hp),o.t,{phase:.2})));
      R.fragment(ctx, "model", 'card', null, () => (H.model(ctx,635,399,R.progress(mp),o.t)));
      R.fragment(ctx, "human", 'card', null, () => (H.person(ctx,1050,357,R.progress(hp))));
      r.forEach((correct,i)=>{ const _partC2664 = R.begin(ctx, 'test-'+(i+1), 'mark', undefined, 'benchmark'); try {
        const x=95+(i+.5)*260/r.length,p=R.progress(F.stagger(R.progress(tests),i,r.length));
        const result=leaked?1:H.easeAt(time,3.4+i*2.8,4+i*2.8);
        R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,423,15,F.mixHex(C.blue,correct?C.tealLt:C.coral,result),p)));
        if(!correct) R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-6,417],[x-6+12*result,417+12*result]],p,C.ink,3)));
      } finally { R.end(_partC2664); } });
      {
        R.fragment(ctx, "benchmark", 'card', null, () => (H.text(ctx,leaked?'Leaked tests':'Held-out tests',225,368,R.progress(bp),{align:'center'})));
        R.fragment(ctx, "benchmark", 'card', null, () => ((!leaked || H.annotationEnabled(o, "score") ? H.text(ctx,leaked?'Score at risk':Math.round(r.reduce((sum,ok,i)=>sum+(ok?H.easeAt(time,3.4+i*2.8,4+i*2.8):0),0))+' / '+s.total+' correct',225,518,R.progress(scoreP),{align:'center',color:leaked?C.coral:C.amberCore}) : undefined)));
        R.fragment(ctx, "model", 'card', null, () => (H.text(ctx,'Model',635,474,R.progress(mp),{align:'center'})));
        rubric.forEach((label,i)=>R.link(ctx, 'criterion-'+(i+1), 'row', 'human', () => (R.leaf(ctx, "caption", 'label', () => (H.text(ctx,label,1050,441+i*46,R.progress(leaked?hp:F.stagger(stage(.82,.90),i,rubric.length,.35)),{align:'center'}))))));
      }
      if(!leaked){
        r.forEach((ok,i)=>R.fragment(ctx,'benchmark','card',null,()=>{
          const start=1.5+i*2.8,arrival=start+1.9,x=95+(i+.5)*260/r.length;
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:start+1.05,path:[[225,390],[430,390],[430,377],[560,377]]}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,start+1.05,(start+1.05)+.3),[505,340,260,160]));
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start+1.35,end:arrival,path:[[560,450],[430,450],[x,450],[x,423]],label:(ok?'1':'0')||undefined,minWidth:64,height:48}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrival,(arrival)+.3),[x-20,403,40,40]));
        }));
        R.fragment(ctx,'human','card',null,()=>{
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:12.8,end:14.5,path:[[720,420],[850,420],[850,357],[1050,357]]}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,14.5,(14.5)+.3),[890,310,320,260]));
        });
      }
      R.leaf(ctx, "note", 'label', () => (H.note(ctx,leaked?['Test data in training can inflate measured scores.','Simplified leakage; no score uplift is assumed.']
        :['Toy score; benchmarks measure specific tasks.','Human judgments add evidence and can carry bias.'],leaked?o:{...o,p:stage(.92,1)>0?1:0})));
    });
  }
  K.register('aiEvaluation',{draw,score});
})();
