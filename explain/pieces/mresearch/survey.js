/* EXPLAIN.mresearchSurvey.draw(ctx,V,{p,t,alpha,labels,highlight,
   example:'leading'|'double',parts,only,except}). highlight: biased|better.
   Fixed illustrative questionnaire edits. Better wording still needs piloting.
   'double' splits a double-barrelled question; 'leading' removes praise. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 const examples={leading:{bad:'How much do you love\nour excellent app?',why:'Praise pushes toward\na positive answer.',good:'Overall, how satisfied\nare you with this app?',fix:'Very dissatisfied\nto very satisfied;\nwith a neutral midpoint.'},double:{bad:'Is our app fast\nand easy to use?',why:'Two attributes:\none answer is ambiguous.',good:'How fast is the app?\nHow easy is it to use?',fix:'Ask separately; use a\nbalanced response scale\nfor each attribute.'}};
 K.register('mresearchSurvey',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  if(S.example!==undefined&&!examples[S.example])return H.problem(ctx,S,'Use example: leading or double.');
  const D=examples[S.example||'leading'];
  H.heading(ctx,S,'Survey design: ask without steering','Illustrative questions; pilot with intended respondents.');
  [['biased','Biased / ambiguous',D.bad,D.why,52,C.indigo],['better','Better wording',D.good,D.fix,666,C.tealDk]].forEach((d,i)=>H.panel(ctx,S,d[0],d[4],169,562,393,d[1],T=>{
    H.text(ctx,T,'question',d[2],d[4]+24,292,{size:36});
    H.text(ctx,T,'reason',d[3],d[4]+24,437,H.dim);
  },i,2,d[5]));
  H.note(ctx,S,'Ask one thing at a time. Offer balanced choices.\nAllow “not applicable” where needed. Bias can remain.');
 })});
})();
