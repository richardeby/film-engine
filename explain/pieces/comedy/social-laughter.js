/* EXPLAIN.comedySocialLaughter.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   highlight,parts,only,except}). highlight: alone|company|finding or child IDs.
   Qualitative comparison based on Provine & Fischer (1989); intentionally no
   numerical multiplier. Figures represent settings, not counts or sample sizes.
   Laughter is possible in both panels. t animates symbolic mouths/laugh marks,
   not measured frequency or synchrony. It does not equate laughter with humour. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    H.heading(ctx,s,'Laughter is social','Qualitative comparison; figures are not counts or rates.');
    H.part(ctx,s,'alone','card',a=>{
      H.box(ctx,a,56,155,488,350,C.blue);
      H.text(ctx,a,'name','Alone',300,217,{size:42,align:'center',weight:600});
      H.person(ctx,a,'person',300,350,C.blue,true);
      H.annotation(ctx,a,'caption','Laughter is possible',300,464,{size:36,align:'center'});
    });
    H.part(ctx,s,'company','card',a=>{
      H.box(ctx,a,736,155,488,350);
      H.text(ctx,a,'name','With others',980,217,{size:42,align:'center',weight:600});
      [850,980,1110].forEach((x,i)=>H.person(ctx,{...a,t:a.t+i*.27},'person-'+(i+1),x,350,C.teal,true));
      H.annotation(ctx,a,'caption','A social setting',980,464,{size:36,align:'center'});
    });
    H.text(ctx,s,'comparison','vs',640,340,{size:40,align:'center',color:C.textDim});
    if(s.labels) H.part(ctx,s,'finding','group',a=>{
      H.text(ctx,a,'claim','Reported far more often in company',640,569,{size:42,align:'center',weight:600});
      H.annotation(ctx,a,'source','Provine & Fischer (1989)',640,622,{size:36,align:'center',color:C.textDim});
    });
  });}
  H.register('comedySocialLaughter',draw);
})();
