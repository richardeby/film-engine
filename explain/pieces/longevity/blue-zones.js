/* EXPLAIN.longevityBlueZones.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Popular five-region list, NOT a ranked/validated geographic dataset.
   Contested is visible. No claim that all age records are wrong, that all five
   regions share equivalent validation, or that a branded lifestyle is causal.
   Parts: reported (region-* children), validation, confounding, causality.
   t pulses emphasis only. Counts and positions carry no demographic meaning. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C;
  H.register('longevityBlueZones',(ctx,S)=>{
    H.header(ctx,S,'“Blue zones”: longevity claims are contested','Evidence: observational demography | causality uncertain');
    H.group(ctx,'reported','group',()=>{
      H.text(ctx,S,'heading','Popularly cited places',66,186,{color:C.amberCore});
      const places=[['sardinia','Sardinia, Italy'],['okinawa','Okinawa, Japan'],['nicoya','Nicoya, Costa Rica'],['ikaria','Ikaria, Greece'],['loma-linda','Loma Linda, California']];
      places.forEach((d,i)=>{
        H.group(ctx,'region-'+d[0],'row',()=>{
          H.mark(ctx,S,'marker','mark',(q,hot)=>H.dot(ctx,80,242+i*74,7,hot?C.coral:C.tealLt),'region-'+d[0]);
          H.text(ctx,S,'label',d[1],104,254+i*74);
        });
      });
    });
    if(S.labels) H.panel(ctx,S,'validation',644,152,588,133,'Age validation','Birth and death records.',null,C.tealDk);
    if(S.labels) H.panel(ctx,S,'confounding',644,309,588,133,'Selection and confounding','Migration, cohort, wealth.',null,C.indigo);
    if(S.labels) H.panel(ctx,S,'causality',644,466,588,133,'Lifestyle is not isolated','Links do not prove cause.',null,C.tealDk);
    H.footer(ctx,S,'Evidence and validation differ by place, cohort and claim.\nContested does not mean every longevity record is false.');
  });
})();
