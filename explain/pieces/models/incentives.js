/* EXPLAIN.modelsIncentives.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'count'|'quality',parts,only,except}). Default count.
   Parts: reward/{surface,caption}, response, outcome, edge-response,
   edge-outcome, queue/{easy,hard,caption}, review.
   A hypothetical support team, not measured effects or universal behaviour.
   t moves attention markers, not tickets or measured production. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsIncentives',(ctx,s)=>{
    const mode=s.mode===undefined?'count':s.mode;
    if(!['count','quality'].includes(mode))return H.error(ctx,s,'mode: count or quality');
    const count=mode==='count';
    H.heading(ctx,s,'Incentives shape behaviour','A support-team example: what does the reward favour?');
    H.card(ctx,s,'reward',55,175,340,145,count?'Reward tickets\nclosed':'Reward lasting\nfixes');
    H.card(ctx,s,'response',465,175,340,145,count?'May prioritise\neasy tickets':'May spend time\nchecking fixes',{color:C.indigo,i:1,n:3});
    H.card(ctx,s,'outcome',875,175,340,145,count?'Hard cases\nmay wait':'Repeat problems\nmay fall',{color:C.dusk,i:2,n:3});
    H.arrow(ctx,s,'edge-response',[[395,248],[450,248]],{i:1,n:3});
    H.arrow(ctx,s,'edge-outcome',[[805,248],[860,248]],{i:2,n:3});
    H.group(ctx,'queue','group',()=>{
      H.annotation(ctx,s,'caption','Two example tasks',320,402,{align:'center'});
      H.card(ctx,s,'easy',65,440,250,120,'Quick\nreset',{color:count?C.tealDk:C.indigo});
      H.card(ctx,s,'hard',340,440,290,120,'Recurring\nfault',{color:count?C.indigo:C.tealDk});
    });
    (s.labels !== false && H.card(ctx,s,'review',745,420,470,160,count?'Check what the\nmetric leaves out':'Check that the\nfix really lasts',{color:C.indigo}));
    H.note(ctx,s,'Heuristic: rewards are one influence among many.\nEither metric can be gamed; check the actual outcome.');
    return {mode};
  });
})();
