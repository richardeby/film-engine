/* EXPLAIN.activationEnergy.draw(ctx,V,{p,t,labels,highlight:'catalyzed'|
   'uncatalyzed',cursor:0..1,alpha}). Qualitative free-energy profiles with
   identical endpoints and a lower catalyzed barrier. No measured values. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const energy=(x,barrier)=>0.29-0.12*x+barrier*Math.pow(Math.sin(Math.PI*x),2);
  const profile=b=>Array.from({length:81},(_,i)=>[i/80,energy(i/80,b)]);
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Enzymes lower the activation barrier',o)));
    const cfg={box:[165,215,960,330],domain:[0,1],range:[0,1],xLabel:'reaction progress',yLabel:'free energy (schematic)',p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:o.labels,
      series:[{id:"uncatalyzed",points:profile(0.67),color:C.coral},{id:"catalyzed",points:profile(0.32),color:C.tealLt}],highlight:H.hot(o,'uncatalyzed')?'0':H.hot(o,'catalyzed')?'1':undefined};
    H.scope(ctx, "chemChart", 'group', () => (EX.chemChart.draw(ctx,null,cfg)));
    const peak=EX.chemChart.point(0.5,energy(0.5,0.67),cfg),low=EX.chemChart.point(0.5,energy(0.5,0.32),cfg);
    H.reference(ctx, "chemChart/uncatalyzed", 'label', () => (H.call(ctx,o,peak[0],peak[1],760,160,'uncatalyzed')));
    H.reference(ctx, "chemChart/catalyzed", 'label', () => (H.call(ctx,o,low[0],low[1],835,362,'catalyzed')));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[610,449],[610,low[1]+8]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.tealLt,3)));
    {H.leaf(ctx, "reactants", 'label', () => (H.text(ctx,'reactants',175,495,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.leaf(ctx, "products", 'label', () => (H.text(ctx,'products',960,520,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
    if(Number.isFinite(o.cursor)){const x=K.unit(o.cursor,0),q=EX.chemChart.point(x,energy(x,0.32),cfg);H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,q[0],q[1],7,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.amber)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,q[0],q[1],24,C.amber,0.5)));}
    H.leaf(ctx, "Same overall ΔG and equilibrium; a faster reaction pathway.", 'label', () => (H.note(ctx,'Same overall ΔG and equilibrium; a faster reaction pathway.',o)));
  });}K.register('activationEnergy',{draw,energy});
})();
