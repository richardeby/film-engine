/* EXPLAIN.aiPrediction.draw(ctx,V,{p,t,labels,highlight,tokens,logits,context,
     temperature=1,sample,seed=19})
   Toy categorical next-token distribution, 2..6 supplied candidates.
   probabilities(logits,T) uses stable softmax(z/T), T clamped [.05,5].
   sample is a uniform quantile in [0,1), default seeded per floor(t/2).
   choose(probabilities,u) exposes categorical sampling. highlight is an optional
   candidate index; the sampled bar has a separate amber marker.
   Default toy vocabulary is complete for this example; it is NOT top-k output
   from a real language model. Percentages are rounded only for display. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.aiHelpers,C=F.C;
  const TOKENS=['cat','dog','bird','child','robot'],LOGITS=[2,1.2,.4,-.2,-.8];
  function probabilities(logits,temperature=1){
    if(!Array.isArray(logits)||!logits.length)return [];
    const T=F.clamp(H.num(temperature,1),.05,5),z=logits.map(v=>F.clamp(H.num(v),-1000,1000)),max=Math.max(...z);
    const a=z.map(v=>Math.exp((v-max)/T)),sum=a.reduce((s,v)=>s+v,0);return a.map(v=>v/sum);
  }
  function choose(probs,u){let sum=0;u=F.clamp(H.num(u),0,1-Number.EPSILON);for(let i=0;i<probs.length;i++){sum+=probs[i];if(u<sum)return i;}return Math.max(0,probs.length-1);}
  function draw(ctx,V,o={}){
    const S=H.state(o);if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0)return;
    const tokens=Array.isArray(o.tokens)&&o.tokens.length>=2?o.tokens.slice(0,6).map(String):TOKENS;
    const logits=tokens.map((_,i)=>H.num((o.logits||LOGITS)[i])),T=F.clamp(H.num(o.temperature,1),.05,5),probs=probabilities(logits,T);
    const R=F.rng(H.num(o.seed,19)+Math.floor(Math.max(0,S.t)/2)*7919),u=H.unit(o.sample,R()),selected=choose(probs,u);
    H.begin(ctx,V);window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Which token comes next?','Context: “'+String(o.context||'The quiet')+'”',S)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,'Temperature '+T.toFixed(2),1216,184,window.EXPLAIN.parts.progress(S.p),{align:'right',color:C.amber})));
    const top=242,gap=tokens.length>5?57:69;
    window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[340,214],[340,top+(tokens.length-1)*gap+35]],window.EXPLAIN.parts.progress(S.p),C.blueLt,2,[],.6)));
    tokens.forEach((token,i)=>{ const _partC2126 = window.EXPLAIN.parts.begin(ctx, 'token-' + token, 'bar', undefined); try {
      const y=top+i*gap,p=window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,tokens.length)),w=650*probs[i]*F.ease.out(p);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,340,y-30,650,48,p,C.ink,.5)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,340,y-30,w,48,p,window.EXPLAIN.parts.hot(null, o.highlight===i)?C.coral:C.teal)));
      if(i===selected){window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,306,y-6,8,p,C.amber)));window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,340+w,y-6,30,C.amber,p*(.3+.04*Math.sin(S.t*4)))));}
      {window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,token,270,y+8,p,{align:'right',size:38})));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,(100*probs[i]).toFixed(1)+'%',1100,y+8,p,{align:'right'})));}
    } finally { window.EXPLAIN.parts.end(_partC2126); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx,S,{x:306,y:top+selected*gap-6,lx:64,ly:619,text:'Sampled: '+tokens[selected]})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'Toy vocabulary • higher temperature flattens probabilities',S)));
    H.end(ctx);return {tokens,logits,temperature:T,probabilities:probs,selected,quantile:u};
  }
  H.register('aiPrediction',{draw,probabilities,choose});
})();
