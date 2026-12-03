/* EXPLAIN.longevityCandidates.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'candidates'|'tame'}). DATED evidence examples, not live trial status.
   TAME status follows the supplied 2024 reports. No dosing, efficacy ranking,
   prescribing, supplement advice or implication of approval for aging.
   Parts: rapamycin, metformin, senolytics OR proposal, endpoint, status.
   Each owns heading, mechanism, human-evidence, limit (and surface).
   p builds; t only modulates selected emphasis. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C;
  H.register('longevityCandidates',(ctx,S)=>{
    const tame=S.mode==='tame';
    H.header(ctx,S,tame?'TAME: a planned test of metformin':'Drug candidates: what has been tested',tame?'Evidence: trial proposal (2016) | status as of 2024 reports':'Studies cited through 2023 | status as of 2024 reports');
    if(tame){
      H.panel(ctx,S,'proposal',48,153,566,217,'TAME proposal (2016)','Targeting Aging\nwith Metformin','Planned randomised trial',C.tealDk);
      H.panel(ctx,S,'endpoint',644,153,588,217,'Proposed endpoint','Age-related disease\nevents and death','Composite; not a clock score',C.indigo);
      (S.labels !== false && H.panel(ctx,S,'status',48,399,1184,204,'Latest confirmed reports (2024)','Designed; awaiting full funding.','Check AFAR or ClinicalTrials.gov for updates',C.navy));
      H.footer(ctx,S,'Diabetes treatment evidence does not prove an aging benefit.\nNo recommendation to take metformin or any other drug.');return;
    }
    const rows=[
      ['rapamycin','Rapamycin','mTOR inhibitor','Mouse lifespan\nexperiments.','Small human\npilot trial.','Human lifespan\nbenefit unproven.'],
      ['metformin','Metformin','Diabetes medicine','Human use in\ntype 2 diabetes.','TAME: planned\nin 2016 proposal.','Aging benefit\nremains unproven.'],
      ['senolytics','Senolytics','Senescent cells','Animal mechanism\nexperiments.','Open-label human\npilot studies in\npatient groups.','Healthy-aging\nbenefit unproven.']
    ];
    rows.forEach((r,i)=>{
      const x=48+i*402;
      H.group(ctx,r[0],'card',()=>{
        H.mark(ctx,S,'surface','region',(q,hot)=>H.box(ctx,x,154,380,451,i%2?C.indigo:C.tealDk,hot?C.coral:undefined),r[0]);
        H.text(ctx,S,'heading',r[1],x+20,199,{size:40,color:C.amberCore});
        H.text(ctx,S,'mechanism',r[2],x+20,245,{color:C.blueLt});
        H.text(ctx,S,'basis',r[3],x+20,301);
        H.text(ctx,S,'human-evidence',r[4],x+20,402,{leading:41,annotationLines:r[0]==='metformin'?[1]:[]});
        H.annotation(ctx,S,'limit',r[5],x+20,544,{color:C.amberCore,leading:41});
      });
    });
    H.footer(ctx,S,'Human endpoints differ from animal lifespan findings.\nNot medical advice; no drug or supplement is recommended.');
  });
})();
