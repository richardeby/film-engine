/* EXPLAIN.startupMVP.draw(ctx,V,{p,t,alpha,labels,highlight,
   state:'test'|'learn',parts,only,except}). A fictional concierge experiment:
   a booking request page, manually fulfilled, tests whether customers book.
   Parts: assumption, product (owns request/button), manual-service, evidence,
   request-service, service-evidence, title, note. No invented conversion rate. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit;
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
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
      H.text(ctx,S,'scope','One core task',80,567,q,{color:C.textDim});
    });
    H.part(ctx,S,'manual-service','card',(q,h)=>{
      H.panel(ctx,458,278,364,312,C.blue,q,h,S.t);
      H.text(ctx,S,'heading','Concierge MVP',482,334,q,{size:38});
      H.lines(ctx,S,'detail',['A person handles','the booking','behind the page.'],482,405,q);
      H.text(ctx,S,'scope','Manual service',482,567,q,{color:C.textDim});
    });
    H.part(ctx,S,'evidence','card',(q,h)=>{
      H.panel(ctx,864,278,360,312,C.amber,q,h,S.t);
      H.text(ctx,S,'heading',o.state==='learn'?'Learn':'Observe',888,334,q,{size:42});
      H.lines(ctx,S,'detail',o.state==='learn'?['Use the evidence','to choose the','next experiment.']:['Do people book?','Do they attend?','Do they return?'],888,405,q);
      H.text(ctx,S,'scope','Observe behavior',888,567,q,{color:C.textDim});
    });
    H.arrow(ctx,S,'request-service',[[420,440],[450,440]]);
    H.arrow(ctx,S,'service-evidence',[[826,440],[856,440]]);
    H.note(ctx,S,['Fictional experiment; agree on a useful measure in advance.','Minimum scope does not excuse unsafe or unusable service.']);
  });}H.register('startupMVP',{draw});
})();
