/* EXPLAIN.longevityClocks.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Methylation marks -> statistical model -> biomarker estimate. Dot positions
   and counts are schematic, not genomic sequence, CpG coordinates or assay data.
   Parts: methylation (site-0..7), model, estimate, fit-arrow, output-arrow,
   validation. t changes selection emphasis only; never winds biological age back. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C;
  H.register('longevityClocks',(ctx,S)=>{
    H.header(ctx,S,'Epigenetic clocks are biomarkers','Evidence: statistical validation + intervention studies');
    H.group(ctx,'methylation','group',()=>{
      H.text(ctx,S,'heading','DNA methylation',65,193);
      H.mark(ctx,S,'strand','edge',()=>H.line(ctx,[[74,276],[385,276]],C.blueLt,5));
      for(let i=0;i<8;i++)H.mark(ctx,S,'site-'+i,'mark',(q,hot)=>{
        H.line(ctx,[[92+i*39,276],[92+i*39,243]],C.blueLt,3);
        H.dot(ctx,92+i*39,237,10,hot?C.coral:(i%3===0?C.amber:C.teal));
      },'methylation');
      H.annotation(ctx,S,'label','Schematic sites',65,345,{color:C.textDim});
    });
    H.panel(ctx,S,'model',465,153,326,227,'Trained model','Patterns in\nstudy samples',null,C.indigo);
    H.panel(ctx,S,'estimate',871,153,361,227,'Clock estimate','Age, risk or\npace of aging',null,C.tealDk);
    H.mark(ctx,S,'fit-arrow','edge',(q,hot)=>FLAT.arrow(ctx,[[402,270],[447,270]],q,{color:hot?C.coral:C.blueLt,width:3,head:9,smooth:false}));
    H.mark(ctx,S,'output-arrow','edge',(q,hot)=>FLAT.arrow(ctx,[[810,270],[853,270]],q,{color:hot?C.coral:C.blueLt,width:3,head:9,smooth:false}));
    H.group(ctx,'validation','group',()=>{
      (S.labels !== false && H.panel(ctx,S,'population',48,426,566,178,'Validation matters','Tissue, population and\nclock choice matter.',null,C.navy));
      (S.labels !== false && H.panel(ctx,S,'surrogate',644,426,588,178,'A change is not proof','A lower score does not\nprove a longer life.',null,C.navy));
    });
    H.footer(ctx,S,'Different clocks are trained on different targets.\nClock changes cannot be read directly as years gained.');
  });
})();
