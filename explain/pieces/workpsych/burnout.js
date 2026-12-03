/* EXPLAIN.workpsychBurnout.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Three parallel Maslach/MBI-General Survey dimensions, not stages or a test.
   Parts: exhaustion, cynicism, efficacy; each owns surface, symbol, name,
   definition. labels:false keeps dimension names and definitions; titles, evidence qualifications and notes hide. t only animates highlighted accents. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  const dimensions=Object.freeze([
    Object.freeze({id:'exhaustion',name:'Exhaustion',definition:'Feeling depleted\nand overextended',symbol:'energy'}),
    Object.freeze({id:'cynicism',name:'Cynicism',definition:'Mental distance\nfrom the work',symbol:'distance'}),
    Object.freeze({id:'efficacy',name:'Reduced efficacy',definition:'Lower sense of\nwork effectiveness',symbol:'efficacy'})
  ]);
  H.register('workpsychBurnout',(ctx,s)=>{
    H.heading(ctx,s,'Burnout: three dimensions','Maslach framework · general occupational wording');
    dimensions.forEach((d,i)=>{const x=48+i*400;
      H.panel(ctx,s,d.id,x,182,384,370,()=>{
        H.icon(ctx,s,'symbol',x+192,275,d.symbol,i===1?C.blueLt:C.tealLt);
        H.text(ctx,s,'name',d.name,x+192,387,{align:'center',size:38});
        H.lines(ctx,s,'definition',d.definition,x+192,451,{align:'center',color:C.textDim});
      },i===1?C.blue:C.teal);
    });
    H.footer(ctx,s,'Related dimensions, not a sequence or diagnosis.',
      'Symbols illustrate concepts; no severity is measured.');
  },{dimensions});
})();
