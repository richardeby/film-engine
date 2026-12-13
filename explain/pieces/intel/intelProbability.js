/* EXPLAIN.intelProbability.draw(ctx,V,{p,t,labels,highlight,bands,title})
   Default ICD 203 terms/ranges as supplied in brief.md. highlight: band index 0..6.
   bands: up to 7 {label,min,max} rows, percentages 0..100; custom data is labelled custom.
   Horizontal position/length is proportional to percent; rows are NOT equal bins. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,K=EX.kit;
  const bands=[
    {label:'Almost no chance',min:1,max:5},{label:'Very unlikely',min:5,max:20},
    {label:'Unlikely',min:20,max:45},{label:'Roughly even chance',min:45,max:55},
    {label:'Likely',min:55,max:80},{label:'Very likely',min:80,max:95},
    {label:'Almost certain',min:95,max:99}
  ];
  H.register('intelProbability',(ctx,o)=>{
    const custom=Array.isArray(o.bands)&&o.bands.length>0,rows=custom?o.bands.slice(0,7):bands;
    H.heading(ctx,o,custom?'Probability language: custom scale':'US estimative-probability language',custom?'Custom ranges supplied by the scene':'ICD 203 • published ranges reproduced from the task brief');
    {H.text(ctx,'Term',64,177,o.p,{color:C.tealLt});H.text(ctx,'Range',506,177,o.p,{color:C.tealLt});
      H.text(ctx,'0%',756,177,o.p,{size:36});H.text(ctx,'50%',966,177,o.p,{align:'center'});H.text(ctx,'100%',1176,177,o.p,{align:'right'});}
    rows.forEach((b,i)=>{ return window.EXPLAIN.parts.part(ctx,String(b.label || 'range-'+(i+1)),'group',()=>{
      if(!b)return;
      const min=F.clamp(K.num(b.min),0,100),max=F.clamp(K.num(b.max,min),min,100);
      H.item(ctx,640,221+i*61,window.EXPLAIN.parts.progress(H.part(o,i,rows.length)),()=>{
        H.box(ctx,-592,-26,1184,55,C.ink,H.on(o,i)?C.coral:undefined);
        H.line(ctx,[[116,0],[536,0]],C.dusk,3);
        for(const pct of [0,25,50,75,100])H.line(ctx,[[116+pct*4.2,-10],[116+pct*4.2,10]],C.dusk,2);
        H.line(ctx,[[116+min*4.2,0],[116+max*4.2,0]],H.on(o,i)?C.coral:C.tealLt,13);
        {H.text(ctx,b.label,-576,12);H.text(ctx,min+'–'+max+'%',-134,12,{color:C.blueLt});}
      });
    }); });
    H.note(ctx,o,'Shared endpoints follow the source; likelihood is distinct from confidence.');
  },{bands});
})();
