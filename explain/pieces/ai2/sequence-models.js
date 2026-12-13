/* EXPLAIN.sequenceModels.draw(ctx,V,{p,t,alpha,labels,highlight,mode,tokens,step})
   mode: 'training' (default) | 'generation'. tokens: 1..4 short token labels.
   step: 0..tokens.length-1 pins the recurrent/generation position; otherwise
   t advances it every 1.6 seconds. highlight: 'rnn' | 'transformer'.
   Causal decoder attention only (source j <= destination i). Parallel means
   positions within one training layer, not layers or autoregressive outputs.
   No timings, hidden-state dimensions or attention weights are to scale. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  function draw(ctx,V,options) {
    H.draw(ctx,V,options?.mode==='generation'?options:H.calm(options),o=>{
      const tokens=Array.isArray(o.tokens)&&o.tokens.length?o.tokens.slice(0,4).map(s=>H.str(s,'?')):['The','cat','sat','.'];
      const n=tokens.length, gen=o.mode==='generation', step=H.int(o.step,gen?Math.floor(F.mod(o.t/1.6,n)):n-1,0,n-1);
      // Outer cards settle at end size before back-ease overshoot can widen the fitted view.
      // One recurrent dependency at a time, then parallel positions and causal links.
      const build=gen?o.p:1,time=o.playTime;
      const stage=(a,b)=>F.seg(build,a,b);
      const x=i=>n===1?820:420+i*690/(n-1);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,gen?'RNNs and transformers: generating tokens':'RNNs and transformers: training positions',gen?o:{...o,p:stage(0,.10)>0?1:0})));
      const rp=window.EXPLAIN.parts.progress(gen?H.part(o,0,2):stage(.12,.50)),tp=window.EXPLAIN.parts.progress(gen?H.part(o,1,2):stage(.55,.65)); window.EXPLAIN.parts.fragment(ctx,'rnn','group',null,()=>{}); window.EXPLAIN.parts.fragment(ctx,'transformer','group',null,()=>{});
      window.EXPLAIN.parts.fragment(ctx, "rnn", 'group', null, () => (H.nameCall(ctx,o,343,240,60,173,'RNN','Sequential',rp,window.EXPLAIN.parts.hot('rnn', H.hi(o,'rnn',0))?C.coral:C.amber)));
      window.EXPLAIN.parts.fragment(ctx, "transformer", 'group', null, () => (H.nameCall(ctx,o,343,464,60,414,'Transformer',gen?'Sequential':'Parallel in layer',tp,window.EXPLAIN.parts.hot('transformer', H.hi(o,'transformer',1))?C.coral:C.amber)));
      // Recurrent states depend on the previous state; all inputs are known in training.
      for(let i=0;i<n;i++) { const _partC1606 = window.EXPLAIN.parts.begin(ctx, 'token-'+(i+1), 'node', undefined, 'rnn'); try {
        const p=window.EXPLAIN.parts.progress(gen?F.stagger(rp,i,n,.35):stage(.14+i*.09,.22+i*.09)),seen=i<=step;
        if(i>0) window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((gen?H.flow:H.rail)(ctx,[[x(i-1)+55,236],[x(i)-64,236]],p,o.t,{active:i===step,phase:i*.13})));
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((gen?H.flow:H.rail)(ctx,[[x(i),303],[x(i),275]],p,o.t,{active:i===step})));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x(i)-53,202,106,68,p,{fill:C.tealDk,faint:!seen,highlight:gen&&seen&&i===step},()=>{
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,53,34,gen?11:6+5*H.easeAt(time,2.8+i*2.1,3.5+i*2.1),seen?C.tealLt:C.blue,1)));
        })));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x(i)-75,310,150,61,gen?p:(p>=1/2.05?1:p),{fill:C.indigo,faint:gen&&!seen},()=>{
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,gen&&!seen?'?':tokens[i],75,43,1,{align:'center'})));
        })));
      } finally { window.EXPLAIN.parts.end(_partC1606); } }
      // Input-to-output dependencies for ONE causal attention layer.
      // Every permitted edge is drawn; the animation does not invent attention weights.
      for(let i=0;i<n;i++) for(let j=0;j<=i;j++) {
        if(gen&&i>step) continue;
        const active=!gen||i===step;
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((gen?H.flow:H.rail)(ctx,[[x(j),548],[x(i),478]],gen?tp:stage(.69,.83),o.t,{color:C.blue,active,phase:gen?0:.1,width:2})));
      }
      for(let i=0;i<n;i++) { const _partC2587 = window.EXPLAIN.parts.begin(ctx, 'token-'+(i+1), 'node', undefined, 'transformer'); try {
        const p=window.EXPLAIN.parts.progress(gen?F.stagger(tp,i,n,.35):tp),seen=!gen||i<=step;
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x(i)-53,404,106,68,p,{fill:C.tealDk,faint:!seen,highlight:seen&&window.EXPLAIN.parts.hot('transformer', H.hi(o,'transformer',1))>0},()=>{
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,53,34,11,gen?(seen?C.tealLt:C.blue):F.mixHex(C.blue,C.tealLt,H.easeAt(time,13,14)),1)));
          if(seen) window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,53,34,15,29,gen?F.mod(o.t*.6,1):.5,C.amber,2,gen?.6:.15)));
        })));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x(i)-75,550,150,61,gen?p:(p>=1/2.05?1:p),{fill:C.indigo,faint:!seen},()=>{
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,seen?tokens[i]:'?',75,43,1,{align:'center'})));
        })));
      } finally { window.EXPLAIN.parts.end(_partC2587); } }
      if(!gen){
        for(let i=0;i<n;i++)window.EXPLAIN.parts.fragment(ctx,'token-'+(i+1),'node','rnn',()=>{
          const arrival=2.8+i*2.1;
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:arrival-1.4,end:arrival,path:i?[[x(i-1),236],[x(i),236]]:[[x(0),342],[x(0),236]]}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrival,(arrival)+.3),[x(i)-53,202,106,68]));
        });
        window.EXPLAIN.parts.fragment(ctx,'transformer','group',null,()=>{
          window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:11,end:13,path:[[x(0),568],[x(0),530],[x(n-1),478],[x(n-1),438]]}));
          window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,13,(13)+.3),[x(0)-53,404,x(n-1)-x(0)+106,68]));
        });
      }
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,gen?['Each new token depends on the available prefix.','Simplified dependencies; animation is not a speed test.']
        :['Causal attention: each position sees only its prefix.','Simplified layer; generation remains token by token.'],gen?o:{...o,p:stage(.88,.98)>0?1:0})));
    });
  }
  H.register('sequenceModels',{draw});
})();
