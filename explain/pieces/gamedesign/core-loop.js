/* EXPLAIN.gamedesignCoreLoop.draw(ctx,V,o={p:1,t:0,alpha:1,labels:true,
   highlight:'act'|'feedback'|'learn'|'retry'|edge IDs, examples:[4 short strings]}).
   Four-stage teaching example, clockwise; not a universal definition of a loop.
   t moves reading dots, never player simulation. V maps a 1280x720 artboard.
   Parts: act,feedback,learn,retry own name/detail; four named edges own signal. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H,motion:M,parts:P}=EXPLAIN,F=FLAT,C=F.C;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const time=s.t;
    s={...s,p:1,t:16};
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
    // Three attempts. One token follows the original clockwise arrows; the
    // short card-edge detours keep it clear of every name and example.
    const paths=[[[420,265],[850,265]],
      [[850,265],[840,265],[840,365],[1020,365],[1020,350],[1020,420]],
      [[1020,420],[840,420],[840,495],[860,495],[430,495]],
      [[430,495],[440,495],[440,400],[260,400],[260,420],[260,350],[440,350],[440,265],[420,265]]];
    const boxes=[[860,190,320,155],[860,425,320,155],[100,425,320,155],[100,190,320,155]];
    for(let round=0;round<3;round++)for(let step=0;step<4;step++){
      const start=1+round*4.6+step*1.15,end=start+.8;
      M.mover(ctx,time,{start,end,path:paths[step]});
      M.mover(ctx,time,{start:end,end:start+1.15,point:paths[step].at(-1),echoes:0});
      M.arrival(ctx,F.seg(time,end,end+.35),boxes[step]);
      // A result selection, not a success rate: two falls and then a landing.
      // The full fixed list of possible outcomes remains readable throughout.
      if(step===0&&time>=end&&time<start+4.6)P.unowned(ctx,()=>{
        const grow=F.smooth(F.seg(time,end,end+.3));
        K.path(ctx,{points:round<2?[[1081,307],[1110,307]]:[[930,307],[997,307]],
          p:grow,trim:true,stroke:C.amber,width:3,alpha:1-F.smooth(F.seg(time,start+4.2,start+4.6))});
      });
    }
  });}K.register('gamedesignCoreLoop',{draw},{prefix:'gamedesign'});
})();
