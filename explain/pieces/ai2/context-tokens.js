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
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.ai2, C=F.C;
  function budget(options) {
    const o=K.state(options),capacity=Math.round(K.number(o.capacity,{fallback:8,min:1,max:12})),input=Math.round(K.number(o.inputCount,{fallback:6,min:0,max:1000000})),output=Math.round(K.number(o.outputCount,{fallback:2,min:0,max:1000000}));
    return {capacity,input,output,total:input+output,overflow:Math.max(0,input+output-capacity)};
  }
  function tokens(ctx,o) {
    const list=Array.isArray(o.tokens)&&o.tokens.length?o.tokens.slice(0,5).map(s=>H.str(s)):['Rain','bows',' glow','.'];
    const n=list.length,w=Math.min(240,1100/n-24),step=1100/n;
    R.leaf(ctx, "title", 'title', () => (H.title(ctx,'Tokens: units of model input',o)));
    R.fragment(ctx, "text", 'card', null, () => (H.box(ctx,160,170,960,115,R.progress(o.p),{fill:C.indigo})));
    R.fragment(ctx, "text", 'card', null, () => (H.text(ctx,list.join(''),640,243,R.progress(o.p),{size:48,align:'center'})));
    R.fragment(ctx, "text", 'card', null, () => (K.callout(ctx,{x:310,y:173,lx:80,ly:131,text:'Text',sub:undefined,p:R.progress(o.p),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
    list.forEach((token,i)=>{ const _partC1421 = R.begin(ctx, 'token'+i, 'card', undefined); try {
      const x=90+step*(i+.5),p=R.progress(K.progress(o.p,{i,n,spread:.48,resolve:'none'})),hot=R.hot('token'+i, K.hot(o.highlight,{id:'token'+i,index:i,arrays:'map'}));
      R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[640,296],[640,330],[x,330],[x,383]],p,o.t,{active:Math.floor(F.mod(o.t*.6,n))===i})));
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x-w/2,395,w,100,p,{fill:C.tealDk,highlight:hot},()=>{
        R.leaf(ctx, "caption", 'label', () => (H.text(ctx,token,w/2,63,1,{align:'center'})));
      })));
      R.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(i+1),x,558,p,{align:'center',color:C.textDim})));
    } finally { R.end(_partC1421); } });
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x:90+step*.5-w/2+8,y:411,lx:80,ly:370,text:'Tokens',sub:undefined,p:R.progress(o.p),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,['Illustrative splits; real splits depend on the tokenizer.',
      'Numbers show positions, not vocabulary token IDs.'],o)));
  }
  function windowView(ctx,o) {
    // Settle the wide input card at end size before its back-ease overshoots the frame.
    // Capacity first; input consumes six slots before output uses the remainder.
    const time=o.playTime,stage=()=>1;
    const b=budget(o),s=1100/b.capacity,x0=90,y=379;
    R.leaf(ctx, "title", 'title', () => (H.title(ctx,'Context: a shared token budget',{...o,p:stage(0,.10)>0?1:0})));
    R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "capacity") ? H.text(ctx,'Toy capacity: '+b.capacity+' tokens',640,151,R.progress(stage(.12,.23)),{align:'center',color:C.textDim}) : undefined)));
    R.fragment(ctx, "input", 'card', null, () => ((H.box(ctx,90,208,1100,103,R.progress(stage(.28,.39)>=1/2.05?1:stage(.28,.39)),{fill:C.tealDk,highlight:R.hot('input', K.hot(o.highlight,{id:'input',index:0,arrays:'map'}))}))));
    R.fragment(ctx, "input", 'card', null, () => ((H.text(ctx,'Instructions + history + documents + prompt',640,271,R.progress(stage(.28,.39)),{align:'center'}))));
    R.leaf(ctx, "flow", 'edge', () => ((H.rail(ctx,[[270,322],[270,366]],R.progress(stage(.40,.46)),o.t,{active:true}))));
    for(let i=0;i<b.capacity;i++) { const _partC2600 = R.begin(ctx, 'slot-'+(i+1), 'cell', undefined); try {
      const input=i<b.input,output=!input&&i<b.total;
      const outputIndex=i-b.input, arrival=5+outputIndex*5;
      const filled=output?H.easeAt(time,arrival,arrival+.8):1;
      const p=R.progress(input?F.stagger(stage(.44,.60),i,Math.min(b.input,b.capacity),.35)
        :F.stagger(stage(.64,.76),i-Math.min(b.input,b.capacity),Math.max(1,b.capacity-b.input),.35));
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x0+i*s,y,s-7,88,p,{fill:input?C.tealDk:C.indigo,color:output?C.amber:C.blueLt,faint:!input&&!output,
        highlight:input?R.hot('input', K.hot(o.highlight,{id:'input',index:0,arrays:'map'})):output?R.hot('output', K.hot(o.highlight,{id:'output',index:1,arrays:'map'})):0},()=>{
        if(output && filled>0)R.leaf(ctx,'used-capacity','mark',()=>{
          ctx.fillStyle=F.rgba(C.amber,.22);ctx.fillRect(5,83-78*filled,s-17,78*filled);
        });
        if(i<b.total) R.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(i+1),(s-7)/2,58,1,{align:'center',color:output?C.amberCore:C.text})));
      })));
    } finally { R.end(_partC2600); } }
    const used=Math.min(b.output,Math.floor(H.easeAt(time,5,5.8)+H.easeAt(time,10,10.8)));
    const ix=x0+Math.max(.5,Math.min(b.input,b.capacity)-.5)*s;
    const ox=x0+Math.min(b.capacity-.5,Math.max(.5,b.input+.5))*s;
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x:ix,y:472,lx:90,ly:536,text:'Input: '+b.input,sub:undefined,p:R.progress(stage(.53,.62)),color:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x:ox,y:472,lx:880,ly:536,text:'Output: '+(b.output===2?used:b.output),sub:undefined,p:R.progress(stage(.70,.79)),color:C.coral,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
    R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "budget-status") ? H.text(ctx,b.overflow?'Over capacity by '+b.overflow:b.output===2&&used<2?(b.capacity-b.input-used)+' slots available':b.total===b.capacity?'At capacity':(b.capacity-b.total)+' slots available',640,599,R.progress(stage(.80,.87)),{align:'center',color:b.overflow?C.coral:C.textDim}) : undefined)));
    for(let i=0;i<Math.min(2,b.output);i++)R.fragment(ctx,'slot-'+(Math.min(b.capacity,b.input+i+1)),'cell',null,()=>{
      const tx=x0+(Math.min(b.capacity-1,b.input+i)+.5)*s,arrival=5+i*5;
      R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:arrival-3,end:arrival,path:[[1120,553],[1170,553],[1170,482],[tx,482],[tx,423]]}));
      R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrival,(arrival)+.3),[tx-s/2,379,s-7,88]));
    });
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,['Toy budget; input and generated tokens share capacity.','Simplified; overflow handling depends on the system.'],{...o,p:stage(.90,.99)>0?1:0})));
  }
  function draw(ctx,V,options) { const o=K.state(options);
    K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(R.progress(o.p))||!o.alpha},()=>{o.mode==='window'?windowView(ctx,H.calm(o)):tokens(ctx,o);}); }
  K.register('contextTokens',{draw,budget});
})();
