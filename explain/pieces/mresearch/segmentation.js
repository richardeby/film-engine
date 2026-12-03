/* EXPLAIN.mresearchSegmentation.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'segments'|'persona',parts,only,except}).
   highlight: speed|control|evidence|persona. Fictional needs-based example.
   Segments are not exhaustive or quantified; persona is a hypothesis/composite,
   not a real respondent, demographic stereotype, or established market share. */
(function(){'use strict';const H=EXPLAIN.mresearchKit,C=FLAT.C;
 H.register('mresearchSegmentation',(ctx,S)=>{
  if(S.mode!==undefined&&!['segments','persona'].includes(S.mode))return H.problem(ctx,S,'Use mode: segments or persona.');
  const persona=S.mode==='persona';
  H.heading(ctx,S,persona?'Personas summarize patterns to test':'Segmentation: group meaningful differences','Fictional example: needs when using a planning app.');
  if(!persona){
   [['speed','Speed-first','Need: finish quickly','Prefers a guided setup\nand ready-made defaults.',52],['control','Control-first','Need: adjust details','Prefers custom settings\nand visible controls.',666]].forEach((d,i)=>H.panel(ctx,S,d[0],d[4],177,562,349,d[1],T=>{
    for(let k=0;k<4;k++)H.person(ctx,T,'member-'+(k+1),d[4]+83+k*126,272,i?C.blueLt:C.tealLt);
    H.text(ctx,T,'need',d[2],d[4]+24,405,{color:C.amberCore});
    H.text(ctx,T,'preference',d[3],d[4]+24,459);
   }));
   H.annotation(ctx,S,'basis','Group by relevant needs, behavior or context.',52,585);
   H.note(ctx,S,'Illustrative groups; icons do not show market shares.\nValidate differences. Needs can overlap or change.');
  }else{
   H.panel(ctx,S,'evidence',52,184,440,355,'Research evidence',T=>{
    H.text(ctx,T,'sources','Interview themes\nObserved behavior\nSurvey patterns',76,292);
    H.annotation(ctx,T,'status','Example inputs,\nnot actual study data.',76,460,{color:C.textDim});
   });
   H.arrow(ctx,S,'synthesis',[[516,355],[640,355]]);
   H.panel(ctx,S,'persona',666,173,562,419,(S.labels === false ? 'Alex' : 'Alex — composite'),T=>{
    H.text(ctx,T,'goal','Goal: plan in minutes',690,283,{color:C.amberCore});
    H.text(ctx,T,'context','Context: work breaks',690,351);
    H.text(ctx,T,'friction','Friction: many choices',690,419);
    H.text(ctx,T,'hypothesis','Test: does a guided setup\nhelp this need group?',690,497,{color:C.textDim});
   });
   H.note(ctx,S,'A persona needs evidence, testing and updates.\nAvoid stereotypes and unsupported biographies.');
  }
 });
})();
