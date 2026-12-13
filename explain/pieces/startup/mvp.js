/* EXPLAIN.startupMVP.draw(ctx,V,{p,t,alpha,labels,highlight,
   state:'test'|'learn',parts,only,except}). A fictional concierge experiment:
   a booking request page, manually fulfilled, tests whether customers book.
   Parts: assumption, product (owns request/button), manual-service, evidence,
   request-service, service-evidence, title, note. No invented conversion rate. */
(function(){'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.startupKit, K=E.kit,M=E.motion;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const time=S.p*16;
    S={...S,p:1,t:16};
    H.heading(ctx,S,'Minimum viable product','Enough product to test one important assumption.');
    H.part(ctx,S,'assumption','card',(q,h)=>{
      H.panel(ctx,56,160,1168,76,C.amber,q,h,S.t);
      H.text(ctx,S,'text','Assumption: customers will request a booking online.',80,212,q);
    });
    H.part(ctx,S,'product','card',(q,h)=>{
      H.panel(ctx,56,278,360,312,C.teal,q,h,S.t);
      H.text(ctx,S,'heading','Request page',80,334,q,{size:40});
      H.part(ctx,S,'request','row',(r,k)=>{
        H.rect(ctx,80,362,312,64,H.ink(C.indigo,k),r);
        H.text(ctx,S,'text','Choose a time',104,406,r);
      });
      H.part(ctx,S,'button','region',(r,k)=>{
        H.rect(ctx,80,455,312,70,H.ink(C.tealDk,k),r);
        H.text(ctx,S,'text','Request booking',236,502,r,{align:'center'});
      });
      H.text(ctx,S,'scope','One core task',80,567,q,H.dim);
    });
    H.part(ctx,S,'manual-service','card',(q,h)=>{
      H.panel(ctx,458,278,364,312,C.blue,q,h,S.t);
      H.text(ctx,S,'heading','Concierge MVP',482,334,q,{size:38});
      H.lines(ctx,S,'detail',['A person handles','the booking','behind the page.'],482,405,q);
      H.text(ctx,S,'scope','Manual service',482,567,q,H.dim);
    });
    H.part(ctx,S,'evidence','card',(q,h)=>{
      H.panel(ctx,864,278,360,312,C.amber,q,h,S.t);
      H.text(ctx,S,'heading',o.state==='learn'?'Learn':'Observe',888,334,q,{size:42});
      H.lines(ctx,S,'detail',o.state==='learn'?['Use the evidence','to choose the','next experiment.']:['Do people book?','Do they attend?','Do they return?'],888,405,q);
      H.text(ctx,S,'scope','Observe behavior',888,567,q,H.dim);
    });
    H.arrow(ctx,S,'request-service',[[420,440],[450,440]]);
    H.arrow(ctx,S,'service-evidence',[[826,440],[856,440]]);
    H.note(ctx,S,['Fictional experiment; agree on a useful measure in advance.','Minimum scope does not excuse unsafe or unusable service.']);
    // The request passes through the two original arrows. Stage arrivals
    // show handling and observation; no fictional conversion tally is added.
    const legs=[{start:1.2,end:4,path:[[104,432],[236,432]]},
      {start:5,end:8.5,path:[[236,432],[405,432],[405,440],[450,440],[468,440],[468,520],[640,520]]},
      {start:9.5,end:13.5,path:[[640,520],[812,520],[812,440],[856,440],[874,440],[874,520],[1044,520]]}];
    legs.forEach((leg,i)=>{
      M.mover(ctx,time,leg);
      M.mover(ctx,time,{start:leg.end,end:leg.end+1,point:leg.path.at(-1),echoes:0});
      M.arrival(ctx,F.seg(time,leg.end,leg.end+.65),i===0?[80,455,312,70]:i===1?[458,278,364,312]:[864,278,360,312]);
    });
  });}K.register('startupMVP',{draw});
})();
