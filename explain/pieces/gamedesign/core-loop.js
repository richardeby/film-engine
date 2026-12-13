/* EXPLAIN.gamedesignCoreLoop.draw(ctx,V,o={p:1,t:0,alpha:1,labels:true,
   highlight:'act'|'feedback'|'learn'|'retry'|edge IDs, examples:[4 short strings]}).
   Four-stage teaching example, clockwise; not a universal definition of a loop.
   t moves reading dots, never player simulation. V maps a 1280x720 artboard.
   Parts: act,feedback,learn,retry own name/detail; four named edges own signal. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    H.heading(ctx,s,'The core loop','Simplified example: repeat, observe and adapt.');
    H.subtitle(ctx,s,'One jump challenge, repeated with new information');
    const examples=['Jump a gap','Land or fall','Adjust timing','Try again'];
    if(Array.isArray(s.examples))s.examples.slice(0,4).forEach((v,i)=>{if(typeof v==='string')examples[i]=v;});
    H.edge(ctx,s,'act-to-feedback',[[420,265],[850,265]]);
    H.edge(ctx,s,'feedback-to-learn',[[1020,350],[1020,420]]);
    H.edge(ctx,s,'learn-to-retry',[[860,495],[430,495]]);
    H.edge(ctx,s,'retry-to-act',[[260,420],[260,350]]);
    H.card(ctx,s,'act',100,190,320,155,'Act',examples[0]);
    H.card(ctx,s,'feedback',860,190,320,155,'Feedback',examples[1]);
    H.card(ctx,s,'learn',860,425,320,155,'Learn',examples[2]);
    H.card(ctx,s,'retry',100,425,320,155,'Retry',examples[3]);
    (H.annotationEnabled(s, "repeat-caption") ? H.text(ctx,s,'repeat-label','Repeat',640,392,44,'center') : undefined);
  });}K.register('gamedesignCoreLoop',{draw},{prefix:'gamedesign'});
})();
