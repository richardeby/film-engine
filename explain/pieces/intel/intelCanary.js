/* EXPLAIN.intelCanary.draw(ctx,V,{p,t,labels,highlight,variants,match,title})
   variants: three short arbitrary strings; match: index 0..2 (default 1).
   highlight: copy index; t moves a symbolic comparison pulse. Hypothetical museum concept.
   Matching a copy narrows its circulation history; it does not prove who leaked it. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,K=EX.kit;
  H.register('intelCanary',(ctx,o)=>{
    const variants=Array.isArray(o.variants)&&o.variants.length===3?o.variants:['Version A','Version B','Version C'];
    const match=F.clamp(Math.round(K.num(o.match,1)),0,2);
    H.heading(ctx,o,'Canary trap: compare document variants','Hypothetical copies carry small differences');
    variants.forEach((s,i)=>window.EXPLAIN.parts.part(ctx,String('copy-'+(i+1)),'group',()=> (H.item(ctx,225+i*415,305,window.EXPLAIN.parts.progress(H.part(o,i,3)),()=>{
      H.box(ctx,-145,-122,290,244,C.ink,H.on(o,i)||i===match?C.coral:C.tealDk);
      H.icon(ctx,'document',0,-43,100,C.tealLt);
      H.text(ctx,String(s),0,65,1,{align:'center'});
      H.line(ctx,[[-72,88],[72,88]],i===match?C.coral:C.blueLt,5);
    }))));
    H.flow(ctx,[[225+match*415,443],[640,506]],o.p,o.t,true);
    window.EXPLAIN.parts.part(ctx,String("found-copy"),'region',()=> (H.item(ctx,640,565,window.EXPLAIN.parts.progress(H.part(o,2,3)),()=>{
      H.box(ctx,-310,-45,620,90,C.navy,C.amber);
      H.text(ctx,'Found copy: '+String(variants[match]),0,13,1,{align:'center'});
    })));
    H.note(ctx,o,'A match is a lead about a copy’s path, not proof against a person.');
  });
})();
