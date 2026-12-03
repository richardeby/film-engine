/* EXPLAIN.restPeriods.draw(ctx,V,{seconds:180,elapsed,p,t,labels,highlight,alpha}).
   Generic countdown plus broad between-set guidance; elapsed defaults to t.
   seconds: 1..3600. highlight: heavy, growth, endurance. No readiness inference. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers;
  const clock=(n)=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  function draw(ctx,V,o={}){
    const s=H.state(o),seconds=F.clamp(H.num(o.seconds,180),1,3600),elapsed=F.clamp(H.num(o.elapsed,s.t),0,seconds);
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Rest between sets','Allow enough recovery to sustain the intended work.',s)));
    window.EXPLAIN.parts.leaf(ctx, "timer", 'region', () => (H.item(ctx,s.p,0,4,300,380,()=>{
      ctx.strokeStyle=C.blue;ctx.lineWidth=20;ctx.beginPath();ctx.arc(300,370,135,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
      ctx.strokeStyle=C.amber;ctx.beginPath();ctx.arc(300,370,135,-Math.PI/2,-Math.PI/2+F.TAU*(elapsed/seconds));window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
      const a=-Math.PI/2+F.TAU*elapsed/seconds;window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,300+135*Math.cos(a),370+135*Math.sin(a),s.t)));
      {window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,clock(Math.ceil(seconds-elapsed)),300,389,s.p,{size:64,align:'center'})));window.EXPLAIN.parts.leaf(ctx, "label-remaining", 'label', () => (H.label(ctx,'remaining',300,550,s.p,{align:'center',color:C.textDim})));}
    })));
    const rows=[['heavy','Heavy strength','Often 2-5 min'],['growth','Muscle growth','Often 2+ min'],['endurance','Local endurance','Often 30-90 s']];
    rows.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, r[0], 'row', () => (H.item(ctx,s.p,i+1,4,895,245+i*130,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,600,190+i*130,600,110,C.indigo,24)));
      {window.EXPLAIN.parts.leaf(ctx, "label-r-1", 'label', () => (H.label(ctx,r[1],630,232+i*130,s.p,{color:H.accent(o.highlight,r[0],C.tealLt)})));window.EXPLAIN.parts.leaf(ctx, "label-r-2", 'label', () => (H.label(ctx,r[2],630,277+i*130,s.p)));}
    }))));
    window.EXPLAIN.parts.leaf(ctx, "label-broad-examples-rest-needs-vary-by-exercise-and-effort", 'label', () => (H.note(ctx,'Broad examples; rest needs vary by exercise and effort.',s)));ctx.restore();
  }
  H.register('restPeriods',{draw});
})();
