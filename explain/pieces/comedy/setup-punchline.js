/* EXPLAIN.comedySetupPunchline.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   reveal:0..1,highlight,parts,only,except}). reveal defaults to seg(t,1,2).
   highlight: setup|expectation|punchline|reinterpretation or any child ID.
   Invented verbal example: 'coach' shifts from trainer to vehicle; run changes
   sense too. reveal controls the punchline, not global build. The expected
   continuation is an illustration, not a measured audience prediction. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    const r=H.unit(s.reveal,F.seg(s.t,1,2));
    H.heading(ctx,s,'Setup → expectation → surprise','Invented example; surprise alone does not guarantee humour.');
    H.part(ctx,s,'setup','card',a=>{
      H.box(ctx,a,56,245,426,252);H.text(ctx,a,'name','Setup',84,292,{size:40,weight:600});
      H.text(ctx,a,'line','I hired a coach\nto help me run.',84,359,{size:38});
    });
    H.part(ctx,s,'expectation','card',a=>{
      H.box(ctx,a,778,132,446,189,C.blue);
      H.text(ctx,a,'name','Expected meaning',804,181,{size:36,weight:600});
      H.person(ctx,a,'trainer',840,250,C.blue,false);
      H.text(ctx,a,'meaning','A trainer',906,255,{size:38});
    });
    H.arrow(ctx,s,'expected-route',[[492,300],[637,225],[757,225]],C.blueLt,[10,10]);
    H.part(ctx,{...s,p:s.p*r},'punchline','card',a=>{
      H.box(ctx,a,778,390,446,227);
      H.text(ctx,a,'name','Punchline',804,436,{size:40,weight:600});
      H.text(ctx,a,'line','It only runs\non diesel.',804,493,{size:38});
      H.bus(ctx,a,'coach',1133,537);
    });
    H.part(ctx,{...s,p:s.p*r},'reinterpretation','group',a=>{
      H.arrow(ctx,a,'route',[[492,414],[637,490],[757,490]],C.amber);
      H.text(ctx,a,'label','New\nmeaning',540,556,{size:36,color:C.amber});
    });
  });}
  H.register('comedySetupPunchline',draw);
})();
