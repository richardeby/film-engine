/* EXPLAIN.mresearchSizing.draw(ctx,V,{p,t,alpha,labels,highlight,
   tam:100000,sam:40000,som:2000,annualPrice:120,parts,only,except}).
   model(o) validates 0<=som<=sam<=tam<=1e7 integer annual customer counts;
   annualPrice is USD/customer/year, 0<price<=10000. Returns annual revenues.
   highlight: tam|sam|som|tam-value|sam-value|som-value. The nested scope boxes
   are NOT area proportional; each child belongs to its containing market.
   All inputs illustrative; SOM is a one-year attainable-sales assumption. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 function model(o={}){
  const tam=o.tam===undefined?100000:o.tam,sam=o.sam===undefined?40000:o.sam,som=o.som===undefined?2000:o.som,annualPrice=o.annualPrice===undefined?120:o.annualPrice;
  if(!H.integer(tam,1,1e7)||!H.integer(sam,0,tam)||!H.integer(som,0,sam)||!H.valid(annualPrice,.01,10000))return H.bad('Require 0 <= SOM <= SAM <= TAM and a positive price.');
  return {ok:true,tam,sam,som,annualPrice,revenues:{tam:tam*annualPrice,sam:sam*annualPrice,som:som*annualPrice}};
 }
 K.register('mresearchSizing',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  H.heading(ctx,S,'Market sizing: TAM, SAM and SOM','Illustrative: $'+K.format(M.annualPrice,H.fmt2)+' per customer / year; same product.');
  H.panel(ctx,S,'tam',52,174,526,408,'TAM',T=>{
   H.text(ctx,T,'scope','All in defined market',76,273);
   H.panel(ctx,T,'sam',84,303,462,251,'SAM',U=>{
    H.text(ctx,U,'scope','Buyers we can serve',108,400);
    H.panel(ctx,U,'som',116,428,398,100,'SOM',W=>H.text(ctx,W,'scope','Year 1 potential',140,514),0,1,C.blue);
   },0,1,C.indigo);
  });
  const rows=[['tam','Total addressable',M.tam,196],['sam','Serviceable available',M.sam,334],['som','Serviceable obtainable',M.som,472]];
  rows.forEach(d=>H.scope(ctx,S,d[0]+'-value','group',T=>{
   H.annotation(ctx,T,'definition',d[0].toUpperCase()+': '+d[1],632,d[3]);
   H.annotation(ctx,T,'calculation',K.format(d[2],H.fmt)+' × $'+K.format(M.annualPrice,H.fmt2),632,d[3]+44,H.dim);
   H.annotation(ctx,T,'revenue','= $'+K.format(M.revenues[d[0]],H.fmt2)+' / year',632,d[3]+88,H.amber);
  }));
  H.note(ctx,S,'Nested scope; areas not to scale. SOM: year 1 assumption.\nCheck demand, capacity and competition. No forecast.');
 }),model});
})();
