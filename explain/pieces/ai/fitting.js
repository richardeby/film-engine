/* EXPLAIN.aiFitting.draw(ctx,V,{mode:'fits'|'loss',p,t,labels,highlight,
     dataset,series,epoch})
   fits: dataset={train:[[x,y],...],validation:[[x,y],...]}, x in [0,1],
     2..12 training samples at distinct x. fit(data) returns mean, sine-basis
     least-squares, and polynomial interpolation predictors plus MSE scores.
     highlight=0|1|2 emphasizes one fit. Vertical plot range is [-.1,1.1].
   loss: series={training:[...],validation:[...]}, same sample/epoch spacing;
     epoch controls revealed data (default t*8). highlight='training'|'validation'.
   Default loss curves are a separate illustrative example, not fit results. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, H = EX.aiHelpers, C = F.C;
  const truth = x => 0.5 + 0.27 * Math.sin(2 * Math.PI * x);
  const noise = [0.02,-0.06,0.07,-0.04,0.04,-0.07,0.055,-0.03,0.035];
  const DEFAULT = { train: noise.map((e,i) => [i/8, truth(i/8)+e]), validation: Array.from({length:16},(_,i) => { const x=(i+0.4)/16; return [x, truth(x)+0.018*Math.cos(i*2.3)]; }) };
  const DEFAULT_SERIES = { training: [], validation: [] };
  for (let e=0;e<=40;e++) { DEFAULT_SERIES.training.push(0.8*Math.exp(-e/8)+0.035); DEFAULT_SERIES.validation.push(0.6*Math.exp(-e/8)+0.13+0.00055*Math.max(0,e-12)**2); }
  function samples(a, fallback) {
    if (!Array.isArray(a)) return fallback.map(q=>q.slice());
    return a.filter(q=>Array.isArray(q)&&Number.isFinite(q[0])&&Number.isFinite(q[1])).slice(0,40).map(q=>[F.clamp(q[0]),q[1]]);
  }
  function fit(data = DEFAULT) {
    let train = samples(data.train, DEFAULT.train).slice(0,12);
    train = train.filter((q,i)=>train.findIndex(v=>Math.abs(v[0]-q[0])<1e-6)===i).sort((a,b)=>a[0]-b[0]);
    if (train.length < 2) train = DEFAULT.train.map(q=>q.slice());
    const validation = samples(data.validation, DEFAULT.validation);
    const n=train.length, mean=train.reduce((s,q)=>s+q[1],0)/n;
    const ss=train.map(q=>Math.sin(2*Math.PI*q[0])), ms=ss.reduce((a,b)=>a+b,0)/n;
    const den=ss.reduce((s,v)=>s+(v-ms)**2,0), slope=den>1e-9?train.reduce((s,q,i)=>s+(ss[i]-ms)*(q[1]-mean),0)/den:0;
    const predictors=[()=>mean, x=>mean+slope*(Math.sin(2*Math.PI*x)-ms), x=>train.reduce((sum,q,i)=>sum+q[1]*train.reduce((v,r,j)=>j===i?v:v*(x-r[0])/(q[0]-r[0]),1),0)];
    const mse=(fn,pts)=>pts.length?pts.reduce((sum,q)=>sum+(fn(q[0])-q[1])**2,0)/pts.length:null;
    return {train,validation,predictors,scores:predictors.map(fn=>({training:mse(fn,train),validation:mse(fn,validation)}))};
  }
  function fits(ctx,o,S) {
    const data=fit(o.dataset), names=['Too simple','About right','Too wiggly'];
    // Build progress is this page's clock. All three completed fits and both
    // sample sets stay visible while one held-out sweep scores each model.
    const clock=K.number(o.p,{fallback:1,min:0,max:1})*16;
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Underfitting and overfitting','Synthetic samples • three model families',S)));
    const map=(q,x)=>[x+q[0]*320,550-(q[1]+0.1)/1.2*300];
    data.predictors.forEach((fn,i)=>{ const _partC2826 = R.begin(ctx, ['constant-fit','sine-fit','polynomial-fit'][i], 'card', undefined); try {
      const x=80+i*400,p=R.progress(K.progress(R.progress(S.p),{i,n:3,spread:.48,resolve:'none'})), color=R.hot(null, o.highlight===i)?C.coral:C.amber;
      const start=1+i*4.4, sweepEnd=start+3, arrival=start+4;
      const progress=F.smooth(F.seg(clock,start,sweepEnd));
      const validation=data.validation.slice().sort((a,b)=>a[0]-b[0]);
      // A fixed denominator accumulates every held-out squared error into
      // the original full-set MSE; no score is inferred from a single point.
      const tested=progress*validation.length;
      const score=validation.length?validation.reduce((sum,q,j)=>
        sum+(fn(q[0])-q[1])**2*F.smooth(F.clamp(tested-j)),0)/validation.length:null;
      const probe=time=>{
        if(!validation.length)return [x+160,400];
        const cursor=F.smooth(F.seg(time,start,sweepEnd))*(validation.length-1);
        const j=Math.floor(cursor),a=validation[j],b=validation[Math.min(j+1,validation.length-1)];
        return map([F.lerp(a[0],b[0],cursor-j),F.lerp(a[1],b[1],cursor-j)],x);
      };
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x-18,205,356,370,p,C.ink,0.48)));
      R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:names[i],x:x+160,y:189,p:R.progress(p),shadow:true,size:38,align:'center'})));
      for(const y of [0,0.5,1]) { const _partC3042=R.begin(ctx,'grid-line','axis',undefined); try {R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[map([0,y],x),map([1,y],x)],p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(C.blueLt,0.16),width:1,dash:[]})));} finally {R.end(_partC3042);}}
      R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[x,235],[x,550],[x+320,550]],p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(C.blueLt,0.5),width:2,dash:[]})));
      const drawClipped=(draw)=>{ctx.save();ctx.beginPath();ctx.rect(x,232,320,319);ctx.clip();try{return draw();}finally{ctx.restore();}};ctx.save();if(!R.enabled(ctx)){ctx.beginPath();ctx.rect(x,232,320,319);ctx.clip();}
      const curve=Array.from({length:201},(_,k)=>map([k/200,F.clamp(fn(k/200),-100,100)],x));
      R.part(ctx, 'curve', 'region', () => {
        if(R.enabled(ctx))drawClipped(()=>K.path(ctx,{points:curve,p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(color,1),width:4,dash:[]}));
        else K.path(ctx,{points:curve,p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(color,1),width:4,dash:[]});
        drawClipped(()=>{
          if(clock>=start&&clock<sweepEnd&&validation.length){
            const a=probe(clock),u=(a[0]-x)/320;
            const b=map([u,F.clamp(fn(u),-.1,1.1)],x);
            // The moving sample exposes its prediction error as a tether.
            K.path(ctx,{points:[a,b],p:F.ease.out(R.progress(1)),trim:true,stroke:F.rgba(C.amberCore,.65),width:2,dash:[]});
          }
        });
      });
      data.train.forEach((q,j)=>{ const _partC3602 = R.begin(ctx, 'training-sample-'+q[0], 'mark', undefined); try {const a=map(q,x);R.leaf(ctx, "dot", 'mark', () => (R.enabled(ctx)?drawClipped(()=>(H.dot(ctx,a[0],a[1],7,R.progress(K.progress(p,{i:j,n:data.train.length,spread:.48,resolve:'none'})),C.tealLt))):(H.dot(ctx,a[0],a[1],7,K.progress(p,{i:j,n:data.train.length,spread:.48,resolve:'none'}),C.tealLt))));} finally { R.end(_partC3602); } });
      data.validation.forEach((q,j)=>{ const _partC3723 = R.begin(ctx, 'validation-sample-'+q[0], 'mark', undefined); try {const a=map(q,x);R.leaf(ctx, "dot", 'mark', () => (R.enabled(ctx)?drawClipped(()=>(H.dot(ctx,a[0],a[1],5,R.progress(K.progress(p,{i:j,n:data.validation.length,spread:.48,resolve:'none'})),C.blueLt,true))):(H.dot(ctx,a[0],a[1],5,K.progress(p,{i:j,n:data.validation.length,spread:.48,resolve:'none'}),C.blueLt,true))));} finally { R.end(_partC3723); } });
      ctx.restore();
      R.leaf(ctx, "caption", 'label', () => {
        K.text(ctx,{text:'Val MSE '+(score===null?'n/a':score.toFixed(4)),x:x+160,y:615,p:R.progress(p),shadow:true,align:'center',color:C.textDim});
        if(validation.length){
          EX.motion.mover(ctx,clock,{start:start,end:sweepEnd,position:probe});
          EX.motion.mover(ctx,clock,{start:sweepEnd,end:arrival,path:[probe(sweepEnd),[x+328,probe(sweepEnd)[1]],[x+328,583],[x+160,583]]});
          EX.motion.arrival(ctx,F.seg(clock,arrival,(arrival)+.3),[x-16,580,352,52]);
        }
      });
    } finally { R.end(_partC2826); } });
    R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,90,668,8,R.progress(S.p),C.tealLt))); R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,670,668,8,R.progress(S.p),C.blueLt,true)));
    {R.leaf(ctx, "training-samples", 'label', () => (K.text(ctx,{text:'Training samples',x:114,y:680,p:R.progress(S.p),shadow:true})));R.leaf(ctx, "validation-samples", 'label', () => (K.text(ctx,{text:'Validation samples',x:694,y:680,p:R.progress(S.p),shadow:true})));}
    return data;
  }
  function curves(ctx,o,S) {
    const raw=o.series||DEFAULT_SERIES;
    const clean=a=>Array.isArray(a)?a.slice(0,1000).map(v=>Math.max(0,K.number(v))):[];
    let tr=clean(raw.training),va=clean(raw.validation);
    if(tr.length<2||va.length<2){tr=DEFAULT_SERIES.training.slice();va=DEFAULT_SERIES.validation.slice();}
    const n=Math.min(tr.length,va.length);tr=tr.slice(0,n);va=va.slice(0,n);
    const max=Math.max(0.001,...tr,...va)*1.08, epoch=F.clamp(K.number(o.epoch,{fallback:S.t*8}),0,n-1);
    const xy=(i,v)=>[160+790*i/(n-1),565-345*v/max];
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Watch the held-out loss','Illustrative curves • lower loss is better',S)));
    R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[160,208],[160,565],[960,565]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.blueLt,1),dash:[]})));
    for(let i=1;i<=3;i++){ const _partC4921=R.begin(ctx,'grid-line','axis',undefined); try {R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[160,565-i*86],[950,565-i*86]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.blueLt,0.16),width:1,dash:[]})));} finally {R.end(_partC4921);}}
    const upto=(a)=>{const k=Math.floor(epoch),pts=a.slice(0,k+1).map((v,i)=>xy(i,v));if(k<n-1)pts.push(xy(epoch,F.lerp(a[k],a[k+1],epoch-k)));return pts;};
    R.fragment(ctx, "training", 'region', null, () => (K.path(ctx,{points:upto(tr),p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.tealLt,1),width:R.hot(null, o.highlight==='training')?7:4,dash:[]})));
    R.fragment(ctx, "validation", 'region', null, () => (K.path(ctx,{points:upto(va),p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.coral,1),width:R.hot(null, o.highlight==='validation')?7:4,dash:[]})));
    const best=va.indexOf(Math.min(...va));
    if(epoch>=best){const b=xy(best,va[best]);R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[b[0],b[1]],[b[0],565]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.amber,1),width:2,dash:[6,8]})));R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,b[0],b[1],8,R.progress(S.p),C.amber)));}
    {R.leaf(ctx, "loss", 'label', () => (K.text(ctx,{text:'Loss',x:80,y:195,p:R.progress(S.p),shadow:true})));R.leaf(ctx, "training-epochs", 'label', () => (K.text(ctx,{text:'Training epochs',x:550,y:623,p:R.progress(S.p),shadow:true,align:'center'})));R.leaf(ctx, "0", 'label', () => (K.text(ctx,{text:'0',x:160,y:608,p:R.progress(S.p),shadow:true,align:'center'})));R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:String(n-1),x:950,y:608,p:R.progress(S.p),shadow:true,align:'center'})));}
    const last=Math.floor(epoch);
    R.fragment(ctx, "validation", 'region', null, () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,role:'name',x:xy(last,va[last])[0],y:xy(last,va[last])[1],lx:1000,ly:292,text:'Validation',color:C.coral})));
    R.fragment(ctx, "training", 'region', null, () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels,role:'name',x:xy(last,tr[last])[0],y:xy(last,tr[last])[1],lx:1000,ly:485,text:'Training',color:C.tealLt})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,'Rising validation loss can signal overfitting',S)));
    return {training:tr,validation:va,best,epoch};
  }
  function draw(ctx,V,o={}){const S=K.state({p:o.p,t:o.t,labels:o.labels});if(o.mode!=='loss')S.p=1;if (R.build(R.progress(S.p)) <= 0)return;return K.view(ctx,{view:V},()=>{const result=o.mode==='loss'?curves(ctx,o,S):fits(ctx,o,S);return result;});}
  K.register('aiFitting',{draw,fit,defaultData:DEFAULT,defaultSeries:DEFAULT_SERIES});
})();
