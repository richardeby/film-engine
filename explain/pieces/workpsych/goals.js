/* EXPLAIN.workpsychGoals.draw(ctx,V,o).
   o={p,t,alpha,labels,highlight,mode:'theory'|'smart'}; other modes use theory.
   theory: Locke & Latham, mechanisms and boundary conditions.
   smart: Doran's ORIGINAL 1981 wording, not a validated causal model.
   Parts theory: goal, mechanisms, performance, goal-path, performance-path,
   conditions; smart: specific, measurable, assignable, realistic, time-related.
   Rows, acronym letters and explanations are independently movable children.
   t only pulses highlighted panel accents. No simulated productivity. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  const smart=Object.freeze([
    ['specific','S','Specific','Name the area for improvement'],
    ['measurable','M','Measurable','Use an indicator of progress'],
    ['assignable','A','Assignable','State who will do it'],
    ['realistic','R','Realistic','Consider available resources'],
    ['time-related','T','Time-related','State when results are expected']
  ].map(Object.freeze));
  H.register('workpsychGoals',(ctx,s)=>{
    if(s.mode==='smart'){
      H.heading(ctx,s,'SMART goals','Doran, 1981 · original mnemonic');
      smart.forEach((r,i)=>{const y=151+i*87;
        H.panel(ctx,s,r[0],48,y,1184,77,()=>{
          H.text(ctx,s,'letter',r[1],80,y+53,{size:44,color:C.tealLt});
          H.text(ctx,s,'name',r[2],165,y+51,{size:38});
          H.text(ctx,s,'meaning',r[3],490,y+51,{color:C.textDim});
        },i%2?C.blue:C.teal);
      });
      H.footer(ctx,s,'Later versions use different words for A, R and T.',
        'A writing aid; not Locke & Latham’s research theory.');
    }else{
      H.heading(ctx,s,'Goal-setting theory','Locke & Latham · effects depend on conditions');
      H.panel(ctx,s,'goal',48,178,340,265,()=>{
        H.lines(ctx,s,'name','Specific and\nchallenging',72,252,{size:38});
        H.lines(ctx,s,'detail','Compared with\n“do your best”',72,360,{color:C.textDim});
      },C.teal);
      H.panel(ctx,s,'mechanisms',466,178,350,265,()=>{
        H.text(ctx,s,'name','Mechanisms',490,236,{size:40});
        ['Attention','Effort','Persistence','Task strategies'].forEach((v,i)=>H.text(ctx,s,'mechanism-'+i,v,490,285+i*44,{color:C.textDim}));
      },C.blue);
      H.panel(ctx,s,'performance',894,178,338,265,()=>{
        H.lines(ctx,s,'name','Task\nperformance',918,252,{size:40});
        H.lines(ctx,s,'detail','Conditional\nimprovement',918,360,{color:C.textDim});
      },C.teal);
      H.arrow(ctx,s,'goal-path',[[400,310],[448,310]]);
      H.arrow(ctx,s,'performance-path',[[830,310],[876,310]]);
      H.panel(ctx,s,'conditions',48,483,1184,112,()=>{
        H.text(ctx,s,'name','Conditions',72,529,{color:C.amber});
        H.text(ctx,s,'detail','Commitment · feedback · ability · task complexity',72,574);
      },C.indigo);
      H.footer(ctx,s,'Research summary; arrows omit feedback and other influences.',
        'Complex or unfamiliar tasks may need learning goals.');
    }
  },{smart});
})();
