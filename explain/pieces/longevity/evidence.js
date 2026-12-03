/* EXPLAIN.longevityEvidence.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'translation'|'pyramid'}).
   pyramid reuses EXPLAIN.evidencePyramid from the research pack at call time;
   its parts are contained by research-pyramid. Default translation view has
   preclinical, observation, trial, synthesis cards and no automatic promotion.
   .researchPiece and .researchLevels link to the original research pyramid.
   p builds; t animates emphasis only. No evidence score is calculated. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.longevityKit,C=FLAT.C;
  H.register('longevityEvidence',(ctx,S)=>{
    if(S.mode==='pyramid'){
      H.group(ctx,'research-pyramid','group',()=>{
        if(!EX.evidencePyramid)throw Error('longevityEvidence requires research/evidence-pyramid.js in pyramid mode');
        EX.evidencePyramid.draw(ctx,{ox:0,oy:0,s:1},{...S,title:'Human evidence: the research pyramid'});
      });return;
    }
    H.header(ctx,S,'From promising mechanism to human evidence','Evidence types | simplified guide for intervention questions');
    H.panel(ctx,S,'preclinical',48,153,566,206,'Cells and animals','Mechanisms and lifespan\nin a model organism','Preclinical',C.tealDk);
    H.panel(ctx,S,'observation',644,153,588,206,'Human cohorts','Association with health\nor mortality','Observational',C.indigo);
    H.panel(ctx,S,'trial',48,385,566,206,'Randomised human trials','Test an intervention;\ncheck the actual endpoint','Experimental',C.indigo);
    H.panel(ctx,S,'synthesis',644,385,588,206,'Systematic reviews',(S.labels === false ? 'Combine relevant studies' : 'Combine relevant studies;\ninherit their limitations'),'Synthesis',C.tealDk,{annotationLines:[1]});
    H.footer(ctx,S,'Animal lifespan is not proof of longer human life.\nSee research.evidencePyramid: quality and relevance matter.');
  },{researchPiece:'evidencePyramid',researchLevels:['synthesis','trial','cohort','caseControl','descriptive']});
})();
