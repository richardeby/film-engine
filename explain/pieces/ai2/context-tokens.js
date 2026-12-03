/* EXPLAIN.contextTokens.draw(ctx,V,{p,t,alpha,labels,highlight,mode,tokens,
     capacity,inputCount,outputCount})
   mode: 'tokens' (default) | 'window'. tokens: 1..5 short strings; concatenation
   is shown as the source text. These are supplied splits, not a tokenizer.
   highlight: token index | 'input' | 'output'. Window: capacity 1..12 (toy
   slots), inputCount/outputCount nonnegative integers up to 1e6. Defaults
   8/6/2. Counts are NOT silently reduced to fit. budget(o) exposes overflow.
   t drives a scanning highlight and output signal, never changes counts. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  function budget(options) {
    const o=H.opts(options),capacity=H.int(o.capacity,8,1,12),input=H.int(o.inputCount,6,0,1000000),output=H.int(o.outputCount,2,0,1000000);
    return {capacity,input,output,total:input+output,overflow:Math.max(0,input+output-capacity)};
  }
  function tokens(ctx,o) {
    const list=Array.isArray(o.tokens)&&o.tokens.length?o.tokens.slice(0,5).map(s=>H.str(s)):['Rain','bows',' glow','.'];
    const n=list.length,w=Math.min(240,1100/n-24),step=1100/n;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Tokens: units of model input',o)));
    window.EXPLAIN.parts.fragment(ctx, "text", 'card', null, () => (H.box(ctx,160,170,960,115,window.EXPLAIN.parts.progress(o.p),{fill:C.indigo})));
    window.EXPLAIN.parts.fragment(ctx, "text", 'card', null, () => (H.text(ctx,list.join(''),640,243,window.EXPLAIN.parts.progress(o.p),{size:48,align:'center'})));
    window.EXPLAIN.parts.fragment(ctx, "text", 'card', null, () => (H.nameCall(ctx,o,310,173,80,131,'Text',undefined,window.EXPLAIN.parts.progress(o.p))));
    list.forEach((token,i)=>{ const _partC1421 = window.EXPLAIN.parts.begin(ctx, 'token'+i, 'card', undefined); try {
      const x=90+step*(i+.5),p=window.EXPLAIN.parts.progress(H.part(o,i,n)),hot=window.EXPLAIN.parts.hot('token'+i, H.hi(o,'token'+i,i));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[640,296],[640,330],[x,330],[x,383]],p,o.t,{active:Math.floor(F.mod(o.t*.6,n))===i})));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-w/2,395,w,100,p,{fill:C.tealDk,highlight:hot},()=>{
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,token,w/2,63,1,{align:'center'})));
      })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(i+1),x,558,p,{align:'center',color:C.textDim})));
    } finally { window.EXPLAIN.parts.end(_partC1421); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,90+step*.5-w/2+8,411,80,370,'Tokens',undefined,window.EXPLAIN.parts.progress(o.p))));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['Illustrative splits; real splits depend on the tokenizer.',
      'Numbers show positions, not vocabulary token IDs.'],o)));
  }
  function windowView(ctx,o) {
    const b=budget(o),s=1100/b.capacity,x0=90,y=379;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Context: a shared token budget',o)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "capacity") ? H.text(ctx,'Toy capacity: '+b.capacity+' tokens',640,151,window.EXPLAIN.parts.progress(o.p),{align:'center',color:C.textDim}) : undefined)));
    window.EXPLAIN.parts.fragment(ctx, "input", 'card', null, () => ((H.box(ctx,90,208,1100,103,window.EXPLAIN.parts.progress(H.part(o,0,3)),{fill:C.tealDk,highlight:window.EXPLAIN.parts.hot('input', H.hi(o,'input',0))}))));
    window.EXPLAIN.parts.fragment(ctx, "input", 'card', null, () => ((H.text(ctx,'Instructions + history + documents + prompt',640,271,window.EXPLAIN.parts.progress(H.part(o,0,3)),{align:'center'}))));
    window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => ((H.flow(ctx,[[270,322],[270,366]],window.EXPLAIN.parts.progress(o.p),o.t,{active:true}))));
    for(let i=0;i<b.capacity;i++) { const _partC2600 = window.EXPLAIN.parts.begin(ctx, 'slot-'+(i+1), 'cell', undefined); try {
      const p=window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(H.part(o,1,3)),i,b.capacity,.35)),input=i<b.input,output=!input&&i<b.total;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x0+i*s,y,s-7,88,p,{fill:input?C.tealDk:C.indigo,color:output?C.amber:C.blueLt,faint:!input&&!output,
        highlight:input?window.EXPLAIN.parts.hot('input', H.hi(o,'input',0)):output?window.EXPLAIN.parts.hot('output', H.hi(o,'output',1)):0},()=>{
        if(i<b.total) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(i+1),(s-7)/2,58,1,{align:'center',color:output?C.amberCore:C.text})));
      })));
    } finally { window.EXPLAIN.parts.end(_partC2600); } }
    const ix=x0+Math.max(.5,Math.min(b.input,b.capacity)-.5)*s;
    const ox=x0+Math.min(b.capacity-.5,Math.max(.5,b.input+.5))*s;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,ix,472,90,536,'Input: '+b.input,undefined,window.EXPLAIN.parts.progress(H.part(o,2,3)))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,ox,472,880,536,'Output: '+b.output,undefined,window.EXPLAIN.parts.progress(H.part(o,2,3)),C.coral)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "budget-status") ? H.text(ctx,b.overflow?'Over capacity by '+b.overflow:b.total===b.capacity?'At capacity':(b.capacity-b.total)+' slots available',640,599,window.EXPLAIN.parts.progress(o.p),{align:'center',color:b.overflow?C.coral:C.textDim}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['Toy budget; input and generated tokens share capacity.','Simplified; overflow handling depends on the system.'],o)));
  }
  function draw(ctx,V,options) { H.draw(ctx,V,options,o=>o.mode==='window'?windowView(ctx,o):tokens(ctx,o)); }
  H.register('contextTokens',{draw,budget});
})();
