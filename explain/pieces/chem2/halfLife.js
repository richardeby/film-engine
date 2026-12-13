/* EXPLAIN.halfLife.draw(ctx,V,{halfLife:1,n0:100,unit:'time units',
   elapsed:optional time,p,t,labels,highlight:'curve',alpha}). Any positive
   halfLife and n0; x axis is 0..4 half-lives. Expected remaining population,
   not a deterministic countdown for one nucleus. elapsed defaults to t.
   EXPLAIN.halfLife.remaining(n0,elapsed,halfLife) returns the exponential. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const positive=(x,d)=>Number.isFinite(x)&&x>0?x:d;
  const remaining=(n0,t,hl)=>positive(n0,100)*Math.pow(0.5,Math.max(0,K.num(t,0))/positive(hl,1));
  function draw(ctx,V,raw={}){H.panel(ctx,V,{...raw,p:1,t:16},o=>{
    const clock=K.number(raw.t,{min:0,max:16});
    const hl=positive(o.halfLife,1),n=positive(o.n0,100),interval=F.clamp(Math.floor((clock-1)/3.4),0,3),
      elapsed=hl*(interval+F.smooth(F.seg(clock,1+interval*3.4,3.7+interval*3.4))),
      time=F.clamp(K.num(o.elapsed,elapsed),0,4*hl);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Half-life · exponential decay',o)));
    const cfg={box:[170,190,960,340],domain:[0,4*hl],range:[0,n],p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:o.labels,
      xTicks:[0,1,2,3,4].map(i=>[i*hl,String(i)]),yTicks:[[0,'0'],[n/4,'25%'],[n/2,'50%'],[n,'100%']],
      xLabel:'elapsed time / half-life',yLabel:'parent nuclei remaining',cursor:time,
      series:[{id:"decay",points:Array.from({length:129},(_,i)=>{const x=i/128*4*hl;return[x,remaining(n,x,hl)];}),color:H.hot(o,'curve')?C.coral:C.tealLt}]};
    H.scope(ctx, "chemChart", 'group', () => (EX.chemChart.draw(ctx,null,cfg)));
    [1,2,3,4].forEach(i=>{ return H.scope(ctx, "half-life-" + i, 'region', () => {const q=EX.chemChart.point(i*hl,remaining(n,i*hl,hl),cfg);H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,q[0],q[1],6,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt)));}); });
    const selected=Number.isFinite(o.elapsed)?time:4*hl;
    const q=EX.chemChart.point(selected,remaining(n,selected,hl),cfg);H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,q[0],q[1],9,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.amber)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,q[0],q[1],25,C.amber,0.5*window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    if(!Number.isFinite(o.elapsed))EX.motion.mover(ctx,clock,{start:1,end:14.6,position:sample=>{
      const i=F.clamp(Math.floor((sample-1)/3.4),0,3),x=hl*(i+F.smooth(F.seg(sample,1+i*3.4,3.7+i*3.4)));
      return EX.chemChart.point(x,remaining(n,x,hl),cfg);
    }});
    for(let i=1;!Number.isFinite(o.elapsed)&&i<=4;i++){
      const at=3.7+(i-1)*3.4,q=EX.chemChart.point(i*hl,remaining(n,i*hl,hl),cfg);
      EX.motion.arrival(ctx,F.seg(clock,at,at+.65),{x:q[0],y:q[1],r:23});
    }
    {H.reference(ctx, "N = N₀ × 2^(−t / t½)", 'label', () => ((o.labels && H.text(ctx,'N = N₀ × 2^(−t / t½)',1115,142,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'right'}))));H.leaf(ctx, "text", 'label', () => ((o.labels && H.text(ctx,'t½ = '+hl+' '+(o.unit||'time units'),54,640,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))))));}
    H.leaf(ctx, "Expected population; each individual decay is random.", 'label', () => (H.note(ctx,'Expected population; each individual decay is random.',o)));
  });}K.register('halfLife',{draw,remaining});
})();
