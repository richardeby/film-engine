/* EXPLAIN.mresearchQualitative.draw(ctx,V,{p,t,alpha,labels,highlight,
   parts,only,except}). highlight: interview|focus-group|moderator.
   Symbolic people, not a recommended group size. Interviews and moderated
   group discussion explore experiences; icon counts never imply prevalence. */
(function(){'use strict';const H=EXPLAIN.mresearchKit,C=FLAT.C;
 H.register('mresearchQualitative',(ctx,S)=>{
  H.heading(ctx,S,'Interviews and focus groups','Explore experiences, language and reasons.');
  H.panel(ctx,S,'interview',52,169,562,414,'Interview',T=>{
   H.person(ctx,T,'interviewer',140,274,C.blueLt);H.person(ctx,T,'participant',480,274);
   H.arrow(ctx,T,'prompt',[[182,291],[430,291]]);H.arrow(ctx,T,'reply',[[430,333],[182,333]]);
   H.text(ctx,T,'format','One-to-one depth',76,409);
   H.text(ctx,T,'probe','“Tell me about the last\ntime you used it.”',76,462,{color:C.amberCore});
   H.annotation(ctx,T,'risk','Probe; avoid leading.',76,558,{color:C.textDim});
  });
  H.panel(ctx,S,'focus-group',666,169,562,414,'Focus group',T=>{
   H.person(ctx,T,'moderator',739,270,C.blueLt);
   [861,983,1105].forEach((x,i)=>H.person(ctx,T,'participant-'+(i+1),x,310));
   H.arrow(ctx,T,'discussion',[[850,278],[1104,278]]);
   H.text(ctx,T,'format','Moderated discussion',690,431);
   H.text(ctx,T,'value','Hear reactions to others.',690,479,{color:C.amberCore});
   H.annotation(ctx,T,'risk','Dominant voices and\nconformity shape replies.',690,527,{color:C.textDim});
  });
  H.note(ctx,S,'Seek varied views and consent. Keep counterexamples.\nThese methods alone do not give population percentages.');
 });
})();
