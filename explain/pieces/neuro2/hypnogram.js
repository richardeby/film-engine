/* EXPLAIN.hypnogram.draw(ctx,V,{p,t,labels,highlight,data,minutes,alpha})
   data:[{minute,stage:'W'|'REM'|'N1'|'N2'|'N3'},...] is a step function;
   final entry marks its end. Example: 450 min, five idealized 90-min cycles.
   Supply real data to signalChart for different schedules; invalid rows ignored.
   highlight:'sleep'; minutes optionally positions the reading cursor.
   No percentages or exact 90-min regularity are claimed for actual sleepers. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const levels={N3:0,N2:1,N1:2,REM:3,W:4};
  const example=[[0,'N1'],[5,'N2'],[20,'N3'],[55,'N2'],[80,'REM'],[90,'N2'],
    [108,'N3'],[137,'N2'],[165,'REM'],[180,'N2'],[200,'N3'],[215,'N2'],[250,'REM'],
    [270,'W'],[274,'N2'],[335,'REM'],[360,'N2'],[420,'REM'],[450,'W']].map(([minute,stage])=>({minute,stage}));
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const data=(Array.isArray(o.data)?o.data:example).filter(d=>d&&Number.isFinite(d.minute)&&d.minute>=0&&Object.prototype.hasOwnProperty.call(levels,d.stage))
      .slice().sort((a,b)=>a.minute-b.minute);
    const end=Math.max(1,data.length?data[data.length-1].minute:450);
    const ticks=Array.from({length:6},(_,i)=>({value:end*i/5,label:String(Math.round(end*i/5))}));
    EX.signalChart.draw(ctx,null,Object.assign({},o,{rect:[205,205,980,320],xDomain:[0,end],yDomain:[0,4],
      series:[{id:'sleep',points:data.map(d=>[d.minute,levels[d.stage]]),step:true,color:C.tealLt}],
      xTicks:ticks,yTicks:['N3','N2','N1','REM','W'].map(s=>({value:levels[s],label:s})),xLabel:'Minutes since sleep onset',
      cursor:Number.isFinite(o.minutes)?o.minutes:null}));
    if(!Array.isArray(o.data)) {
      window.EXPLAIN.parts.leaf(ctx, "label-more-deep-sleep-early", 'label', () => (H.call(ctx,[285,525],225,148,'More deep sleep early',o)));
      window.EXPLAIN.parts.leaf(ctx, "label-more-rem-late", 'label', () => (H.call(ctx,[1100,285],1210,148,'More REM late',o,{side:'left'})));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,Array.isArray(o.data)?'Supplied stage sequence; vertical levels are categories, not depth units.'
      :'Five idealized ~90-min cycles; real cycles vary (~70-120 min).',o)));
    H.end(ctx);
  }
  H.register('hypnogram',{draw,example,levels});
})();
