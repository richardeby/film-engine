/* EXPLAIN.intelDisciplines.draw(ctx,V,{p,t,labels,highlight,mode,id,data,title})
   mode: 'grid' (default) or 'focus'; id/highlight: HUMINT etc.
   data: up to five {id,icon,source,example,definition,scope} rows. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  const data=[
    {id:'HUMINT',icon:'people',source:'Human sources',example:'Interviews',definition:'Intelligence from human sources',scope:'Includes overt and clandestine sources'},
    {id:'SIGINT',icon:'signal',source:'Signals',example:'Communications',definition:'Intelligence from intercepted signals',scope:'Includes communications and other signals'},
    {id:'GEOINT/IMINT',icon:'image',source:'Imagery / geography',example:'Satellite images',definition:'Imagery and geospatial information',scope:'IMINT concerns imagery; GEOINT is broader'},
    {id:'OSINT',icon:'globe',source:'Public information',example:'Public reports',definition:'Intelligence from public information',scope:'Public availability does not ensure accuracy'},
    {id:'MASINT',icon:'sensor',source:'Physical signatures',example:'Radar / spectra',definition:'Intelligence from measured signatures',scope:'Technical measurements help identify sources'}
  ];
  H.register('intelDisciplines',(ctx,o)=>{
    const supplied=Array.isArray(o.data)?o.data.filter(d=>d&&typeof d==='object').slice(0,5):[];
    const rows=supplied.length?supplied:data;
    H.heading(ctx,o,'Collection disciplines','Different sources can inform the same intelligence question');
    if(o.mode==='focus') {
      const d=rows.find(r=>r.id===o.id)||rows[0];
      window.EXPLAIN.parts.part(ctx,String("discipline"),'region',()=> (H.item(ctx,250,355,o.p,()=>{H.circle(ctx,0,0,135,C.ink);H.icon(ctx,d.icon,0,0,180,C.tealLt,o.t);})));
      H.nameCall(ctx,o,d.id,350,340,490,270,o.p,'right',H.on(o,d.id)?C.coral:C.amber);
      if(o.labels) {H.text(ctx,d.definition,490,382,o.p);H.text(ctx,d.scope,490,447,o.p,{color:C.textDim});H.text(ctx,'Example: '+d.example,490,536,o.p,{color:C.blueLt});}
    } else {
       ['Discipline','Source basis','Example'].forEach((s,i)=>window.EXPLAIN.parts.part(ctx,String(s),'group',()=> (H.text(ctx,s,[145,465,890][i],185,o.p,{color:C.tealLt}))));
      rows.forEach((d,i)=>window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx,640,243+i*83,window.EXPLAIN.parts.progress(H.part(o,i,rows.length)),()=>{
        H.box(ctx,-592,-34,1184,76,i%2?C.navy:C.ink,H.on(o,d.id)?C.coral:undefined);
        H.icon(ctx,d.icon,-545,0,49,C.tealLt,o.t);
         {H.text(ctx,d.id,-495,13);H.text(ctx,d.source,-175,13);H.text(ctx,d.example,250,13,{color:C.textDim});}
      }))));
    }
    H.note(ctx,o,'Simplified categories: disciplines overlap; examples are not exhaustive.');
  },{data});
})();
