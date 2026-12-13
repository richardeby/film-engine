/* EXPLAIN.dreamsTechniques.draw(ctx,V,{p,t,alpha,labels,highlight,animate})
   Reality testing / MILD / wake back to bed, with qualitative evidence status.
   These are descriptions, not practice schedules or medical advice.
   highlight:'reality-testing'|'mild'|'wake-back-to-bed'. t animates icon accents
   only; no success probability or recommended sleep interruption is encoded.
   Parts: those three cards/{title,icon,description,evidence}, guarantee-note,
   acronym-note. Evidence is conservative and requires source review; see ledger. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  const data=[
    {id:'reality-testing',title:['Reality testing'],description:['Check whether','you are dreaming'],evidence:['Mixed / limited','when used alone']},
    {id:'mild',title:['MILD'],description:['Rehearse noticing','a future dream'],evidence:['Promising in','studied protocols']},
    {id:'wake-back-to-bed',title:['Wake back to bed'],description:['Wake, then','return to sleep'],evidence:['Limited alone;','studied with MILD']}
  ];
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    data.forEach((d,i)=>H.part(ctx,d.id,'card',o,q=>{
      const xx=45+i*410,cx=xx+185;
      H.box(ctx,xx,155,370,444,H.color(o,d.id,C.indigo),q,26);
      H.lines(ctx,'title',d.title,cx,209,o,{align:'center',size:36});
      H.part(ctx,'icon','mark',o,z=>{
        const col=H.color(o,d.id,C.tealLt);
        if(i===0){H.oval(ctx,cx,283,43,43,C.tealDk,z);H.text(ctx,'question','?',cx,299,o,{align:'center',size:52,color:col});}
        if(i===1){H.oval(ctx,cx-39,285,25,25,col,z);H.star(ctx,cx+43,285,29,C.amber,z);
          H.arrow(ctx,[[cx-8,285],[cx+7,285]],C.amber,z);}
        if(i===2){H.line(ctx,[[cx-68,294],[cx-68,265],[cx+68,265],[cx+68,294]],col,5,z);
          H.arrow(ctx,[[cx+68,294],[cx-35,294]],C.amber,z);}
        H.oval(ctx,cx+68,250+Math.sin(H.time(o))*4,4,4,C.amber,z);
      });
      H.lines(ctx,'description',d.description,cx,371,o,{align:'center'});
      (o.labels !== false && H.part(ctx,'evidence','group',o,z=>{
        H.line(ctx,[[xx+28,449],[xx+342,449]],C.blueLt,2,z);
        H.text(ctx,'heading','Evidence:',cx,490,o,{align:'center',color:C.amberCore});
        H.lines(ctx,'status',d.evidence,cx,536,o,{align:'center'});
      }));
    },i,3));
    H.annotation(ctx,'guarantee-note','No method guarantees lucidity; protect sleep.',640,647,o,{align:'center'});
    H.annotation(ctx,'acronym-note','MILD: mnemonic induction of lucid dreams',640,693,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsTechniques',{draw});
})();
