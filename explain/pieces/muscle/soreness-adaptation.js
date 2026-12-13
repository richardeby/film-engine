/* EXPLAIN.sorenessAdaptation.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     repeated:false|true,hours:0..168,highlight:'first'|'repeat',series})
   Qualitative soreness curves aligned to EACH bout's onset, not two bouts
   separated by 7 days. Repeated-bout delay is intentionally unspecified.
   series may replace [{id,color,dash,points:[[hours,soreness],...]}].
   DOMS onset often 12-24 h, peak often 24-72 h; neither curve diagnoses injury.
   No implication that soreness measures damage, training quality or growth. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  function series(repeated) {
    const a = [{ id: 'first', color: C.coral, points: [[0, 0], [6, 0.015], [12, 0.12], [24, 0.55], [48, 0.9], [72, 0.7], [96, 0.36], [120, 0.13], [144, 0.04], [168, 0]] }];
    if (repeated) a.push({ id: 'repeat', color: C.tealLt, dash: [12, 7], points: [[0, 0], [6, 0], [12, 0.03], [24, 0.17], [48, 0.3], [72, 0.21], [96, 0.09], [120, 0.025], [144, 0], [168, 0]] });
    return a;
  }
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, repeated = !!o.repeated;
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:repeated ? 'Soreness and the repeated-bout effect' : 'Delayed-onset muscle soreness (DOMS)',p:P.progress(o.p)});
    if (repeated ? 'Relative soreness: a later, similar bout often causes less' : 'Relative soreness after unfamiliar exercise; often eccentric') K.text(ctx,{...H.subInk,
      text:repeated ? 'Relative soreness: a later, similar bout often causes less' : 'Relative soreness after unfamiliar exercise; often eccentric',p:K.progress(o.p,{i:1,n:3})});
})));
    const b = { x: 100, y: 302, w: 1060, h: 195 };
    P.leaf(ctx, "peak-window", 'region', () => (H.part(ctx, p, 0, 2, 400, 400, () => {
      H.box(ctx, b.x + b.w * 24 / 168, b.y, b.w * 48 / 168, b.h, C.dusk, 10, 0.38);
    })));
    const plot = H.chart(ctx, b, Object.assign({}, o, {
      series: Array.isArray(o.series) ? o.series : series(repeated), xDomain: [0, 168], yDomain: [0, 1],
      xTicks: [0, 24, 48, 72, 120, 168].map(h => ({ value: h, label: h === 0 ? '0' : h + ' h' })),
      xLabel: repeated ? (o.labels === false ? "Hours after each bout" : 'Hours after each bout (onsets aligned)') : 'Hours after unfamiliar exercise',
      cursor: F.clamp(K.number(o.hours,{fallback:o.t * 24}), 0, 168)
    }));
    P.link(ctx, "label", 'label', "first", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:plot.X(12),y:plot.Y(0.12),lx:60,ly:165,text:repeated ? 'First unfamiliar bout' : 'Often starts',sub:repeated ? 'Larger response' : '~12–24 hours',color:C.coral,p:K.progress(o.p,{n:3}),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "first", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:plot.X(48),y:plot.Y(0.9),lx:495,ly:165,text:'Often peaks',sub:'~24–72 hours',color:C.coral,p:K.progress(o.p,{i:1,n:3}),t:o.t,labels:o.labels}))));
    K.scope(ctx,H.labelPart,()=> (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:plot.X(repeated ? 72 : 144),y:plot.Y(repeated ? 0.21 : 0.04),lx:918,ly:165,text:repeated ? 'Later similar bout' : 'Usually eases',sub:repeated ? 'Smaller response' : 'Over several days',color:repeated ? C.tealLt : C.coral,p:K.progress(o.p,{i:2,n:3}),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(repeated ? ['Simplified comparison, not a fixed reduction or recovery schedule.', 'Adaptation has several causes; soreness does not measure growth.']
      : ['Timing varies; DOMS is not caused by lingering lactate.', 'Simplified curve; soreness does not measure muscle growth.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    });
  }
  K.register('sorenessAdaptation',{draw,series});
})();
