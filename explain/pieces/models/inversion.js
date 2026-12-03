/* EXPLAIN.modelsInversion.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'causes'|'safeguards',parts,only,except}). Default causes.
   Parts: failure, causes/{scope,loss}, safeguards/{scope,loss}, edge-*, question.
   Backwards reasoning about a hypothetical deadline, not reversed causation. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsInversion',(ctx,s)=>{
    const mode=s.mode===undefined?'causes':s.mode;
    if(!['causes','safeguards'].includes(mode))return H.error(ctx,s,'mode: causes or safeguards');
    H.heading(ctx,s,'Inversion','Start with failure; ask what could lead there.');
    H.card(ctx,s,'failure',835,265,370,125,'Deadline missed',{color:C.indigo});
    H.group(ctx,'causes','group',()=>{
      H.card(ctx,s,'scope',405,180,330,110,'Scope keeps\ngrowing',{i:1,n:3});
      H.card(ctx,s,'loss',405,425,330,110,'Work is lost',{i:1,n:3});
    });
    H.arrow(ctx,s,'edge-scope',[[835,300],[750,238]],{i:1,n:3});
    H.arrow(ctx,s,'edge-loss',[[835,350],[750,480]],{i:1,n:3});
    H.annotation(ctx,s,'question','What could cause it?',805,580,{align:'center'});
    if(mode==='safeguards'){
      H.group(ctx,'safeguards','group',()=>{
        H.card(ctx,s,'scope',55,180,290,110,'Limit the\nfirst version',{i:2,n:3});
        H.card(ctx,s,'loss',55,425,290,110,'Keep a\nbackup',{i:2,n:3});
      });
      H.arrow(ctx,s,'edge-limit',[[405,235],[358,235]],{i:2,n:3});
      H.arrow(ctx,s,'edge-backup',[[405,480],[358,480]],{i:2,n:3});
    }else H.annotation(ctx,s,'action-prompt','Then plan\nsafeguards',195,310,{align:'center'});
    H.note(ctx,s,'Heuristic: arrows trace reasoning backwards, not time.\nAvoiding these failures does not guarantee success.');
    return {mode};
  });
})();
