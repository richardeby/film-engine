/* EXPLAIN.survivalOverview.draw(ctx,V,o={p:1,t:0,alpha:1,labels:true,
   highlight:'air'|'shelter'|'water'|'food'|'priorities',parts,only,except}).
   Rule of threes is a rough mnemonic, NOT survival deadlines or a work order.
   Four independently movable cards; t pulses the priority marker only. */
(function(){
  'use strict'; const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  const cards=[['air','~3 minutes','Without breathable air',64,174,C.coral],
    ['shelter','~3 hours','Without shelter in extremes',664,174,C.blue],
    ['water','~3 days','Without water',64,370,C.teal],
    ['food','~3 weeks','Without food',664,370,C.amber]];
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    H.header(ctx,q,'Survival priorities • the rule of threes','Rough heuristic only • danger can arrive much sooner');
    cards.forEach(([id,n,caption,x,y,col])=>H.group(ctx,id,()=>{
      H.paint(ctx,q,'panel',()=>{H.box(ctx,x,y,552,164,H.color(q,id,C.ink));H.box(ctx,x,y,10,164,col,5);});
      H.content(ctx,q,'time',n,x+28,y+58,{size:44,color:col});
      H.content(ctx,q,'meaning',caption,x+28,y+115);
    },'card'));
    H.group(ctx,'priorities',()=>{
      if (!q.labels) return;
      H.paint(ctx,q,'marker',()=>H.dot(ctx,67,587,8+2*Math.sin(q.t*2),C.coral),'mark');
      H.text(ctx,q,'action','Immediate threats first • call or signal for rescue',88,600);
    });
    H.footer(ctx,q,['Conditions, injury and health change these times greatly.',
      'Awareness only • practical training is essential.']);
  });}
  H.register('survivalOverview',{draw});
})();
