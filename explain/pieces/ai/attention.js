/* EXPLAIN.aiAttention.draw(ctx,V,{mode:'links'|'block',p,t,labels,highlight,
     words,query=4,weights,causal=true})
   links: up to 8 short supplied token labels (defaults are word-sized tokens).
     weights are nonnegative scores, masked then normalized across allowed keys;
     normalize(weights,query,causal) exposes that exact operation.
     These are illustrative weights, not model output or a causal explanation.
   block: one simplified decoder block, attention -> add -> FFN -> add.
     Residual paths ADD vectors, not concatenate. Norms/positions omitted.
   highlight: key index for links; 'attention'|'feedForward'|'residual' for block.
   t advances teaching pulses, not an estimate of compute latency. */
(function(){
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,H=EX.aiHelpers,C=F.C;
  const WORDS=['The','animal','slept','because','it','was','very','tired'];
  function normalize(weights,query,causal=true){
    const a=weights.map((v,i)=>causal&&i>query?0:Math.max(0,K.number(v))),sum=a.reduce((s,v)=>s+v,0);
    if(sum>0)return a.map(v=>v/sum);
    const n=causal?Math.min(a.length,Math.max(1,query+1)):a.length;return a.map((_,i)=>i<n?1/n:0);
  }
  function links(ctx,o,S){
    const words=Array.isArray(o.words)&&o.words.length?o.words.slice(0,8).map(String):WORDS;
    const query=Math.round(K.number(o.query,{fallback:Math.min(4,words.length-1),min:0,max:words.length-1})),causal=o.causal!==false;
    const base=o.weights||[.1,.5,.1,.1,.2,0,0,0],weights=normalize(words.map((_,i)=>K.number(base[i])),query,causal);
    // The static network is complete from frame zero. Only one lookup runs;
    // the same carrier returns with that key's weight before the next starts.
    const clock=F.clamp(K.number(o.t),0,16);
    const keys=weights.map((w,i)=>w>0&&i!==query?i:-1).filter(i=>i>=0);
    const span=12.8/Math.max(1,keys.length);
    const beat=i=>{
      const index=keys.indexOf(i),start=1.2+index*span;
      return {start,hit:start+span*.34,back:start+span*.5,end:start+span*.88,
        amount:index<0?1:F.smooth(F.seg(clock,start+span*.34,start+span*.5))};
    };
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Attention: which tokens contribute?',(causal?'Causal':'Unmasked')+' • query → key • illustrative weights',S)));
    const xs=words.map((_,i)=>words.length===1?640:110+i*1060/(words.length-1));
    weights.forEach((w,i)=>{ const _partC1755 = R.begin(ctx, 'attention-to-' + words[i], 'edge', undefined); try {
      if(w<=0||i===query)return;
      const b=beat(i);
      const pts=F.sample([[xs[query],355],[xs[query],220+Math.abs(i-query)*7],[(xs[query]+xs[i])/2,205],[xs[i],270],[xs[i],350]],false,8);
      R.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,1,{color:R.hot(null, o.highlight===i)?C.coral:C.tealLt,width:2+10*w*b.amount,alpha:.4+.6*w,head:10,smooth:false})));
      R.leaf(ctx, "pulse", 'edge', () => {
        EX.motion.mover(ctx,clock,{start:b.start,end:b.hit,path:pts});
        EX.motion.mover(ctx,clock,{start:b.back,end:b.end,position:time=>{
          const q=EX.motion.moverPoint(pts.slice().reverse(),F.smooth(F.seg(time,b.back,b.end)));
          // Keep the wider result pill inside the original plate envelope.
          return [Math.max(110,q[0]),q[1]];
        },label:(100*w).toFixed(0)+'%'});
        EX.motion.arrival(ctx,F.seg(clock,b.end,(b.end)+.3),[xs[query]-30,358,60,72]);
      });
    } finally { R.end(_partC1755); } });
    words.forEach((word,i)=>{ const _partC2143 = R.begin(ctx, 'token-' + word, 'node', undefined); try {
      const p=R.progress(K.progress(R.progress(S.p),{i,n:words.length,spread:.48,resolve:'none'})),x=xs[i];ctx.font=F.font(36);const width=Math.max(58,ctx.measureText(word).width+18);
      R.leaf(ctx, "box", 'card', () => {
        H.box(ctx,x-width/2,360,width,68,p,i===query?C.teal:C.tealDk,causal&&i>query?.5:1);
        if(keys.includes(i))EX.motion.arrival(ctx,F.seg(clock,beat(i).hit,(beat(i).hit)+.3),[x-width/2,360,width,68]);
      });
      {R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:word,x,y:406,p:R.progress(p),shadow:true,align:'center'})));R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:(100*weights[i]*beat(i).amount).toFixed(0)+'%',x,y:480,p:R.progress(p),shadow:true,align:'center',color:weights[i]>0?C.text:C.textDim})));}
    } finally { R.end(_partC2143); } });
    const best=weights.indexOf(Math.max(...weights));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,x:xs[best],y:430,lx:64,ly:574,text:'Strongest: '+words[best],color:C.amber})));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,x:xs[query],y:428,lx:1216,ly:574,side:'left',text:'Query: '+words[query],color:C.coral})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,'Attention weights are not a causal explanation',S)));
    return {words,query,weights,causal};
  }
  function block(ctx,o,S){
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'A transformer block','One decoder block • causal self-attention',S)));
    const main=[[[90,390],[250,390]],[[530,390],[580,390]],[[640,390],[750,390]],[[1030,390],[1080,390]],[[1140,390],[1200,390]]];
    main.forEach((a,i)=>{ const _partC3186 = R.begin(ctx, ['input-flow','attention-output','feed-forward-input','feed-forward-output','output-flow'][i], 'edge', undefined); try {R.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a,R.progress(K.progress(R.progress(S.p),{i,n:5,spread:.48,resolve:'none'})),{color:C.tealLt,width:4,head:10})));R.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx,a,S.t*.5-i*.17,R.progress(S.p))));} finally { R.end(_partC3186); } });
    const bypass=[[[190,390],[190,235],[610,235],[610,359]],[[690,390],[690,235],[1110,235],[1110,359]]];
    bypass.forEach(a=>R.part(ctx, 'residual-' + (a[0][0]===190?'attention':'feed-forward'), 'edge', () => (R.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a,R.progress(S.p),{color:R.hot(null, o.highlight==='residual')?C.coral:C.blueLt,width:4,smooth:false,head:10}))))));
    R.fragment(ctx, "attention", 'card', null, () => (H.box(ctx,260,330,270,120,R.progress(K.progress(R.progress(S.p),{i:1,n:4,spread:.48,resolve:'none'})),R.hot(null, o.highlight==='attention')?C.teal:C.tealDk)));
    R.fragment(ctx, "feedForward", 'card', null, () => (H.box(ctx,760,330,270,120,R.progress(K.progress(R.progress(S.p),{i:2,n:4,spread:.48,resolve:'none'})),R.hot(null, o.highlight==='feedForward')?C.teal:C.tealDk)));
    [610,1110].forEach(x=>{ const _partC3723 = R.begin(ctx, x===610?'attention-add':'feed-forward-add', 'node', undefined); try {R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,390,30,R.progress(S.p),C.blue)));R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[x-12,390],[x+12,390]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.text,1),width:4,dash:[]})));R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[x,378],[x,402]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.text,1),width:4,dash:[]})));} finally { R.end(_partC3723); } });
    {R.fragment(ctx, "attention", 'card', null, () => (K.text(ctx,{text:'Attention',x:395,y:400,p:R.progress(S.p),shadow:true,size:38,align:'center'})));R.fragment(ctx, "feedForward", 'card', null, () => (K.text(ctx,{text:'Feed-forward',x:895,y:400,p:R.progress(S.p),shadow:true,align:'center'})));R.leaf(ctx, "token-vectors", 'label', () => (K.text(ctx,{text:'Token vectors',x:90,y:518,p:R.progress(S.p),shadow:true})));R.leaf(ctx, "updated-vectors", 'label', () => (K.text(ctx,{text:'Updated vectors',x:1200,y:518,p:R.progress(S.p),shadow:true,align:'right'})));}
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,x:420,y:235,lx:64,ly:185,text:'Residual paths',color:C.blueLt})));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,x:1110,y:420,lx:1216,ly:600,side:'left',text:'Add vectors',color:C.amber})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,'Simplified • normalization and positional information omitted',S)));
  }
  function draw(ctx,V,o={}){const S=K.state({p:o.p,t:o.t,labels:o.labels});if(o.mode!=='block'){S.p=1;S.t=16;}if (R.build(R.progress(S.p)) <= 0)return;return K.view(ctx,{view:V},()=>{const result=o.mode==='block'?block(ctx,o,S):links(ctx,o,S);return result;});}
  K.register('aiAttention',{draw,normalize});
})();
