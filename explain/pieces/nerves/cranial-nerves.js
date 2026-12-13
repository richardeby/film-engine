/* EXPLAIN.nervesCranial.draw(ctx,V,o={page:0|1,p,t,alpha,labels,highlight}).
   All 12 canonical names in two readable pages, I-VI and VII-XII.
   Simple function cues, not complete modalities, courses, foramina or nuclei.
   Each nerve is its own row, with children number/name/function. Bilateral pairs
   are represented by one named row each, not drawn as single unpaired nerves. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  const nerves=[
    ['I','Olfactory','Smell'],['II','Optic','Vision'],['III','Oculomotor','Eye movement; pupil'],
    ['IV','Trochlear','Superior oblique muscle'],['V','Trigeminal','Face sensation; chewing'],['VI','Abducens','Lateral rectus muscle'],
    ['VII','Facial','Facial expression; taste'],['VIII','Vestibulocochlear','Hearing and balance'],['IX','Glossopharyngeal','Throat sensation; taste'],
    ['X','Vagus','Viscera; voice; swallowing'],['XI','Accessory','Head turn; shoulder shrug'],['XII','Hypoglossal','Tongue movement']
  ];
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    const page=K.num(o.page)===1?1:0;
    H.text(ctx,'scope','12 pairs \u00b7 selected function cues',65,139,o,{color:C.textDim});
    nerves.slice(page*6,page*6+6).forEach((n,i)=>H.group(ctx,'nerve-'+n[0],'row',()=>{
      const y=168+i*75;
      H.box(ctx,55,y,1170,66,H.col(o,'nerve-'+n[0],C.navy),o,13);
      H.content(ctx,'number',n[0],85,y+46,o,{color:C.tealLt,size:40});
      H.content(ctx,'name',n[1],195,y+46,o,{size:38});
      H.content(ctx,'function',n[2],670,y+46,o,{color:C.textDim});
      H.group(ctx,'emphasis','mark',()=>{if(H.hot(o,'nerve-'+n[0]))H.stroke(ctx,[[65,y+61],[1215,y+61]],F.rgba(C.coral,.65+.2*Math.sin(H.time(o)*2)),3,o);});
    }));
    H.note(ctx,['Names and selected functions; not an intracranial route map.'],o);
  }finally{ctx.restore();}}
  K.register('nervesCranial',{draw,nerves});
})();
