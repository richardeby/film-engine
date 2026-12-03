/* EXPLAIN.longevityRestriction.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'comparison'|'calerie'}). Fixed dated study facts, not diet advice.
   CALERIE: two years, 25% prescribed, about 12% achieved restriction;
   bars share a 0..25% linear scale and never count up false intermediate data.
   Parts: animals, humans OR target, achieved, outcomes; all have child labels. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C;
  H.register('longevityRestriction',(ctx,S)=>{
    const trial=S.mode==='calerie';
    H.header(ctx,S,trial?'CALERIE: what the human trial measured':'Caloric restriction: animals and humans',trial?'Evidence: randomised human trial | 2 years':'Evidence: animal experiments + human trials');
    if(!trial){
      H.panel(ctx,S,'animals',48,159,566,422,'Animal studies','Lifespan extension in\nmany laboratory models.\n\nResults depend on species,\nstrain, diet and timing.','Experimental; variable',C.tealDk,{annotationLines:[2,3,4]});
      H.panel(ctx,S,'humans',644,159,588,422,'Human studies','CALERIE improved some\ncardiometabolic markers.\nBone density declined.\nLonger human lifespan\nwas not demonstrated.','Trial; surrogate outcomes',C.indigo,{annotationLines:[3,4]});
    }else{
      [['target','Prescribed restriction',25,195,C.blue],['achieved','Achieved average',12,335,C.teal]].forEach(d=>{
        H.group(ctx,d[0],'bar',()=>{
          H.text(ctx,S,'label',d[1],70,d[3]);
          H.mark(ctx,S,'bar','bar',(q,hot)=>H.box(ctx,70,d[3]+24,950*d[2]/25,46,hot?C.coral:d[4]),d[0]);
          H.text(ctx,S,'value',(d[0]==='achieved'?'~':'')+d[2]+'%',1050,d[3]+62);
        });
      });
      if(S.labels) H.panel(ctx,S,'outcomes',48,459,1184,134,'Risk markers improved; effects differ by measure','A two-year biomarker result is not a lifespan trial.',null,C.navy);
    }
    H.footer(ctx,S,'Restriction means less energy without malnutrition.\nStudy description, not a recommendation to restrict calories.');
  });
})();
