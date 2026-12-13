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
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.aiHelpers,C=F.C;
  const WORDS=['The','animal','slept','because','it','was','very','tired'];
  function normalize(weights,query,causal=true){
    const a=weights.map((v,i)=>causal&&i>query?0:Math.max(0,H.num(v))),sum=a.reduce((s,v)=>s+v,0);
    if(sum>0)return a.map(v=>v/sum);
    const n=causal?Math.min(a.length,Math.max(1,query+1)):a.length;return a.map((_,i)=>i<n?1/n:0);
  }
  function links(ctx,o,S){
    const words=Array.isArray(o.words)&&o.words.length?o.words.slice(0,8).map(String):WORDS;
    const query=H.int(o.query,Math.min(4,words.length-1),0,words.length-1),causal=o.causal!==false;
    const base=o.weights||[.1,.5,.1,.1,.2,0,0,0],weights=normalize(words.map((_,i)=>H.num(base[i],0)),query,causal);
    // The static network is complete from frame zero. Only one lookup runs;
    // the same carrier returns with that key's weight before the next starts.
    const clock=F.clamp(H.num(o.t),0,16);
    const keys=weights.map((w,i)=>w>0&&i!==query?i:-1).filter(i=>i>=0);
    const span=12.8/Math.max(1,keys.length);
    const beat=i=>{
      const index=keys.indexOf(i),start=1.2+index*span;
      return {start,hit:start+span*.34,back:start+span*.5,end:start+span*.88,
        amount:index<0?1:F.smooth(F.seg(clock,start+span*.34,start+span*.5))};
    };
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Attention: which tokens contribute?',(causal?'Causal':'Unmasked')+' • query → key • illustrative weights',S)));
    const xs=words.map((_,i)=>words.length===1?640:110+i*1060/(words.length-1));
    weights.forEach((w,i)=>{ const _partC1755 = window.EXPLAIN.parts.begin(ctx, 'attention-to-' + words[i], 'edge', undefined); try {
      if(w<=0||i===query)return;
      const b=beat(i);
      const pts=F.sample([[xs[query],355],[xs[query],220+Math.abs(i-query)*7],[(xs[query]+xs[i])/2,205],[xs[i],270],[xs[i],350]],false,8);
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,pts,1,{color:window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.tealLt,width:2+10*w*b.amount,alpha:.4+.6*w,head:10,smooth:false})));
      window.EXPLAIN.parts.leaf(ctx, "pulse", 'edge', () => {
        EX.motion.mover(ctx,clock,{start:b.start,end:b.hit,path:pts});
        EX.motion.mover(ctx,clock,{start:b.back,end:b.end,position:time=>{
          const q=EX.motion.moverPoint(pts.slice().reverse(),F.smooth(F.seg(time,b.back,b.end)));
          // Keep the wider result pill inside the original plate envelope.
          return [Math.max(110,q[0]),q[1]];
        },label:(100*w).toFixed(0)+'%'});
        EX.motion.arrival(ctx,F.seg(clock,b.end,(b.end)+.3),[xs[query]-30,358,60,72]);
      });
    } finally { window.EXPLAIN.parts.end(_partC1755); } });
    words.forEach((word,i)=>{ const _partC2143 = window.EXPLAIN.parts.begin(ctx, 'token-' + word, 'node', undefined); try {
      const p=window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,words.length)),x=xs[i];ctx.font=F.font(36);const width=Math.max(58,ctx.measureText(word).width+18);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => {
        H.box(ctx,x-width/2,360,width,68,p,i===query?C.teal:C.tealDk,causal&&i>query?.5:1);
        if(keys.includes(i))EX.motion.arrival(ctx,F.seg(clock,beat(i).hit,(beat(i).hit)+.3),[x-width/2,360,width,68]);
      });
      {window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,word,x,406,p,{align:'center'})));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,(100*weights[i]*beat(i).amount).toFixed(0)+'%',x,480,p,{align:'center',color:weights[i]>0?C.text:C.textDim})));}
    } finally { window.EXPLAIN.parts.end(_partC2143); } });
    const best=weights.indexOf(Math.max(...weights));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:xs[best],y:430,lx:64,ly:574,text:'Strongest: '+words[best],color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:xs[query],y:428,lx:1216,ly:574,side:'left',text:'Query: '+words[query],color:C.coral})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'Attention weights are not a causal explanation',S)));
    return {words,query,weights,causal};
  }
  function block(ctx,o,S){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'A transformer block','One decoder block • causal self-attention',S)));
    const main=[[[90,390],[250,390]],[[530,390],[580,390]],[[640,390],[750,390]],[[1030,390],[1080,390]],[[1140,390],[1200,390]]];
    main.forEach((a,i)=>{ const _partC3186 = window.EXPLAIN.parts.begin(ctx, ['input-flow','attention-output','feed-forward-input','feed-forward-output','output-flow'][i], 'edge', undefined); try {window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a,window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,5))),{color:C.tealLt,width:4,head:10})));window.EXPLAIN.parts.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx,a,S.t*.5-i*.17,window.EXPLAIN.parts.progress(S.p))));} finally { window.EXPLAIN.parts.end(_partC3186); } });
    const bypass=[[[190,390],[190,235],[610,235],[610,359]],[[690,390],[690,235],[1110,235],[1110,359]]];
    bypass.forEach(a=>window.EXPLAIN.parts.part(ctx, 'residual-' + (a[0][0]===190?'attention':'feed-forward'), 'edge', () => (window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,a,window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(S.p)),{color:window.EXPLAIN.parts.hot(null, o.highlight==='residual')?C.coral:C.blueLt,width:4,smooth:false,head:10}))))));
    window.EXPLAIN.parts.fragment(ctx, "attention", 'card', null, () => (H.box(ctx,260,330,270,120,window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),1,4)),window.EXPLAIN.parts.hot(null, o.highlight==='attention')?C.teal:C.tealDk)));
    window.EXPLAIN.parts.fragment(ctx, "feedForward", 'card', null, () => (H.box(ctx,760,330,270,120,window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),2,4)),window.EXPLAIN.parts.hot(null, o.highlight==='feedForward')?C.teal:C.tealDk)));
    [610,1110].forEach(x=>{ const _partC3723 = window.EXPLAIN.parts.begin(ctx, x===610?'attention-add':'feed-forward-add', 'node', undefined); try {window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,390,30,window.EXPLAIN.parts.progress(S.p),C.blue)));window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[x-12,390],[x+12,390]],window.EXPLAIN.parts.progress(S.p),C.text,4)));window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[x,378],[x,402]],window.EXPLAIN.parts.progress(S.p),C.text,4)));} finally { window.EXPLAIN.parts.end(_partC3723); } });
    {window.EXPLAIN.parts.fragment(ctx, "attention", 'card', null, () => (H.label(ctx,'Attention',395,400,window.EXPLAIN.parts.progress(S.p),{size:38,align:'center'})));window.EXPLAIN.parts.fragment(ctx, "feedForward", 'card', null, () => (H.label(ctx,'Feed-forward',895,400,window.EXPLAIN.parts.progress(S.p),{align:'center'})));window.EXPLAIN.parts.leaf(ctx, "token-vectors", 'label', () => (H.label(ctx,'Token vectors',90,518,window.EXPLAIN.parts.progress(S.p))));window.EXPLAIN.parts.leaf(ctx, "updated-vectors", 'label', () => (H.label(ctx,'Updated vectors',1200,518,window.EXPLAIN.parts.progress(S.p),{align:'right'})));}
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:420,y:235,lx:64,ly:185,text:'Residual paths',color:C.blueLt})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:1110,y:420,lx:1216,ly:600,side:'left',text:'Add vectors',color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'Simplified • normalization and positional information omitted',S)));
  }
  function draw(ctx,V,o={}){const S=H.state(o);if(o.mode!=='block'){S.p=1;S.t=16;}if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0)return;H.begin(ctx,V);const result=o.mode==='block'?block(ctx,o,S):links(ctx,o,S);H.end(ctx);return result;}
  H.register('aiAttention',{draw,normalize});
})();
