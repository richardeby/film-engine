/* EXPLAIN.workpsychJobDemands.draw(ctx,V,o).
   o={p:1,t:0,alpha:1,labels:true,highlight:null,buffer:true}.
   Parts: demands, strain, resources, engagement (each owns surface/name/examples),
   strain-path, motivation-path, buffer-link, buffer-label, title, evidence.
   Simplified JD-R model, not an equation or individual prediction. buffer:false
   omits the proposed moderation link. t pulses only highlighted card accents. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  H.register('workpsychJobDemands',(ctx,s)=>{
    H.heading(ctx,s,'Job demands–resources','JD-R model · two broad processes');
    const card=(id,x,y,w,title,examples,col)=>H.panel(ctx,s,id,x,y,w,150,()=>{
      H.text(ctx,s,'name',title,x+24,y+62,{size:40});
      H.lines(ctx,s,'examples',examples,x+24,y+106,{color:C.textDim});
    },col);
    card('demands',48,168,410,'Job demands','Workload · pace',C.blue);
    card('strain',837,168,395,'Exhaustion','Effort costs',C.blue);
    card('resources',48,439,410,'Job resources','Support · autonomy',C.teal);
    card('engagement',837,439,395,'Work engagement','Energy · focus',C.teal);
    H.arrow(ctx,s,'strain-path',[[477,242],[812,242]],C.blueLt);
    H.arrow(ctx,s,'motivation-path',[[477,516],[812,516]],C.tealLt);
    if(s.buffer!==false){
      H.paint(ctx,s,'buffer-link','edge',(q,hot)=>{
        const col=hot?C.coral:C.amber;
        H.line(ctx,[[460,458],[594,372],[645,268]],col,4,[9,7]);
        H.line(ctx,[[625,266],[665,266]],col,4);
      });
      H.annotationLines(ctx,s,'buffer-label','Resources may\nbuffer strain',675,350,{color:C.amber});
    }
    H.footer(ctx,s,'Simplified model; arrows show proposed processes.',
      'Evidence varies by context; no fixed effects or scores.');
  });
})();
