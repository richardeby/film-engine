/* EXPLAIN.effortScale.draw(ctx,V,{rpe:8,p,t,labels,highlight,alpha}).
   Resistance-training RIR-based RPE, not Borg's 6-20 scale. Integer anchors
   6..10 only: ~4+,3,2,1,0 repetitions in reserve. Not an exact conversion.
   highlight can select a row ('6'..'10'); rpe selects the main highlighted row. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers;
  function draw(ctx,V,o={}){
    const s=H.state(o),rpe=F.clamp(Math.round(H.num(o.rpe,8)),6,10);
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Effort: RPE and RIR','RIR = estimated reps left with the same technique.',s)));
    {window.EXPLAIN.parts.leaf(ctx, "label-rpe", 'label', () => (H.label(ctx,'RPE',120,190,s.p)));window.EXPLAIN.parts.leaf(ctx, "label-rir", 'label', () => (H.label(ctx,'RIR',370,190,s.p)));window.EXPLAIN.parts.leaf(ctx, "label-repetitions-left", 'label', () => (H.label(ctx,'Repetitions left',650,190,s.p)));}
    [6,7,8,9,10].forEach((r,i)=>{ return window.EXPLAIN.parts.part(ctx, 'rpe-' + r, 'row', () => {
      const y=242+i*75,chosen=r===rpe||H.hot(o.highlight,String(r));
      window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.item(ctx,s.p,i,5,640,y,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,85,y-29,1090,60,chosen?C.dusk:C.indigo,20)));
        {window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,r,120,y+13,s.p,{color:chosen?C.coral:C.text})));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,r===6?'~4+':'~'+(10-r),370,y+13,s.p)));}
        for(let k=0;k<10-r;k++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,675+k*84,y,17,chosen?C.amber:C.teal)));
        if(r===10)window.EXPLAIN.parts.leaf(ctx, "label-no-extra-rep", 'label', () => (H.label(ctx,'No extra rep',650,y+13,s.p,{color:C.textDim})));
        if(r===6)window.EXPLAIN.parts.leaf(ctx, "label-caption", 'label', () => (H.label(ctx,'+',1020,y+13,s.p)));
        if(chosen)window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,1105,y,s.t)));
      })));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "label-approximate-self-ratings-estimates-improve-with-practice", 'label', () => (H.note(ctx,'Approximate self-ratings; estimates improve with practice.',s)));ctx.restore();
  }
  H.register('effortScale',{draw});
})();
