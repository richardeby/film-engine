/* EXPLAIN.workpsychHerzberg.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Herzberg's historical two-factor proposal. Dated and debated, not current HR
   advice. Separate dissatisfaction/satisfaction continuums, not a single ladder.
   Parts: hygiene, motivators (surface/name/examples/axis/low/high), title, evidence.
   t animates emphasis only; no satisfaction or pay effect is computed. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  H.register('workpsychHerzberg',(ctx,s)=>{
    H.heading(ctx,s,'Herzberg’s two-factor theory','Historical proposal · dated and debated');
    const panel=(id,x,name,example,low,high,col)=>H.panel(ctx,s,id,x,175,574,410,()=>{
      H.text(ctx,s,'name',name,x+26,239,{size:40});
      H.lines(ctx,s,'examples',example,x+26,303,{color:C.textDim,leading:47});
      H.paint(ctx,s,'axis','axis',(q,hot)=>{
        const lineColor=hot?C.coral:col;
        H.line(ctx,[[x+35,444],[x+539,444]],lineColor,5);
        H.line(ctx,[[x+35,432],[x+35,456]],lineColor,4);
        H.line(ctx,[[x+539,432],[x+539,456]],lineColor,4);
      });
      H.lines(ctx,s,'low',low,x+26,500,{leading:44});
      H.lines(ctx,s,'high',high,x+548,500,{align:'right',leading:44});
    },col);
    panel('hygiene',48,'Hygiene factors','Pay · policy\nWorking conditions','Dissatisfaction','No\ndissatisfaction',C.blue);
    panel('motivators',658,'Motivators','Achievement · recognition\nResponsibility · the work','No\nsatisfaction','Satisfaction',C.teal);
    H.footer(ctx,s,'Proposed distinct dimensions; no numerical scale is implied.',
      'Method-dependent findings; strict separation is contested.');
  });
})();
