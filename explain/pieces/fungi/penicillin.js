/* EXPLAIN.fungiPenicillin.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight}).
   Fleming's 1928 observation, conceptual Petri dish with Penicillium and a
   zone lacking susceptible bacterial growth. Fixed teaching state, not culture
   instructions. t pulses the halo outline, never grows or kills cells.
   Parts: dish/{agar,inhibition-zone,mould,bacteria/colony-0..17}, history,
   title, qualification. Does not imply all moulds produce penicillin. */
(function(){
  'use strict';const F=window.FLAT,C=F.C,H=window.EXPLAIN.fungiKit,K=window.EXPLAIN.kit;
  function draw(ctx,V,o={}){H.draw(ctx,V,o,a=>{
    H.title(ctx,a,'Moulds and penicillin','Fleming observed antibacterial activity in 1928');
    H.part(ctx,a,'dish','group',b=>{
      H.part(ctx,b,'agar','region',d=>H.oval(ctx,d,345,376,204,204,C.indigo,C.blueLt));
      H.part(ctx,b,'inhibition-zone','region',d=>{
        H.oval(ctx,d,320,374,102,102,C.navy,H.color(d,'dish/inhibition-zone',C.blueLt));
        H.oval(ctx,d,320,374,106+Math.sin(d.t*2)*2,106+Math.sin(d.t*2)*2,null,F.rgba(C.blueLt,.25));
      });
      H.part(ctx,b,'mould','region',d=>{
        H.oval(ctx,d,320,374,47,43,H.color(d,'dish/mould',C.teal),C.tealLt);
        for(let i=0;i<10;i++){const angle=i*F.TAU/10;H.line(ctx,d,[[320,374],[320+Math.cos(angle)*59,374+Math.sin(angle)*57]],C.tealLt,5);}
        H.call(ctx,d,'label','Penicillium',320,363,77,178);
      });
      H.part(ctx,b,'bacteria','group',d=>{
        for(let i=0;i<18;i++)H.part(ctx,d,'colony-'+i,'mark',e=>{const angle=i*F.TAU/18;
          H.oval(ctx,e,345+Math.cos(angle)*163,376+Math.sin(angle)*163,10,7,H.color(e,'dish/bacteria',C.amber));
        });
        H.call(ctx,d,'label','Bacterial growth',453,497,516,576);
      });
    });
    H.linkCall(ctx,a,'dish/inhibition-zone','Inhibition zone',250,449,70,600);
    H.part(ctx,a,'history','card',b=>{
      H.box(ctx,b,645,213,558,339,C.navy,H.color(b,'history',C.dusk));
      H.content(ctx,b,'year','1928',680,273,{size:46,color:C.amber});
      H.content(ctx,b,'name','Alexander Fleming',680,328,{size:40});
      H.content(ctx,b,'effect-1','Nearby susceptible',680,390);
      H.content(ctx,b,'effect-2','bacteria did not grow.',680,438);
      H.content(ctx,b,'development','Medicine came later.',680,514,{color:C.textDim});
    });
    H.note(ctx,a,'Conceptual inhibition zone; sizes and colours are symbolic.','Not all moulds make penicillin. This is not a culture guide.');
  });}K.register('fungiPenicillin',{draw});
})();
