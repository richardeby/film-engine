/* EXPLAIN.research2PrismaFlow.draw(ctx,V,{p,t,labels,highlight,alpha,counts,
   parts,only,except}). Simplified PRISMA 2020 database-only new-review flow.
   counts={identified:1000,duplicates:200,screenExcluded:700,notRetrieved:10,
   wrongDesign:40,wrongTopic:20,studies:25}; derives every downstream count.
   .flow(counts) returns {ok,...} or {ok:false,error}; invalid counts show a notice.
   Parts: identified, duplicates, screened, screen-excluded, sought, not-retrieved,
   assessed, report-excluded, included, link-*. Reports != studies; no live review. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,C=FLAT.C, K=EXPLAIN.kit;
  const example=()=>({identified:1000,duplicates:200,screenExcluded:700,notRetrieved:10,wrongDesign:40,wrongTopic:20,studies:25});
  function flow(input){
    const c=Object.assign(example(),input&&typeof input==='object'?input:{});
    for(const key of Object.keys(example()))if(!Number.isSafeInteger(c[key])||c[key]<0||c[key]>10000000)return {ok:false,error:'Counts must be nonnegative integers.'};
    const screened=c.identified-c.duplicates,sought=screened-c.screenExcluded,assessed=sought-c.notRetrieved,excluded=c.wrongDesign+c.wrongTopic,included=assessed-excluded;
    if(Math.min(screened,sought,assessed,included)<0||c.studies>included||(included===0)!==(c.studies===0))return {ok:false,error:'Counts do not reconcile along the flow.'};
    return {...c,screened,sought,assessed,excluded,included,ok:true};
  }
  K.register('research2PrismaFlow',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const c=flow(S.counts),fmt=v=>v.toLocaleString('en-US');
    H.title(ctx,S,'A systematic review: follow the counts','Simplified PRISMA 2020; database-search route only');
    if(!c.ok){(S.labels !== false && H.card(ctx,S,'invalid-counts',52,250,1176,160,'Check review counts\n'+c.error,{fill:C.indigo}));H.note(ctx,S,'No flow is drawn for inconsistent input.');return;}
    const main=[['identified','Records found: '+fmt(c.identified)],['screened','Records screened: '+fmt(c.screened)],['sought','Reports sought: '+fmt(c.sought)],['assessed','Reports assessed: '+fmt(c.assessed)],['included','Reports included: '+fmt(c.included)]];
    main.forEach(([id,label],i)=>{
      const y=164+i*96;
      if(i<4)H.edge(ctx,S,'link-'+id,[[352,y+67],[352,y+84]],{i,n:6});
      H.card(ctx,S,id,52,y,600,62,label,{i,n:6,fill:i===4?C.tealDk:C.indigo});
    });
    const branches=[['duplicates',150,'Removed: '+fmt(c.duplicates)+'\nDuplicates',90],['screen-excluded',246,'Excluded: '+fmt(c.screenExcluded)+'\nTitle / abstract',90],['not-retrieved',342,'Not retrieved\n'+fmt(c.notRetrieved)+' reports',90],['report-excluded',438,'Excluded: '+fmt(c.excluded)+'\nWrong design: '+fmt(c.wrongDesign)+'\nWrong topic: '+fmt(c.wrongTopic),172]];
    branches.forEach(([id,y,label,h],i)=>{
      H.edge(ctx,S,'link-'+id,[[665,195+i*96],[832,195+i*96]],{i,n:6});
      H.card(ctx,S,id,850,y,378,h,label,{i,n:6,fill:C.tealDk});
    });
    H.note(ctx,S,'Invented example: '+fmt(c.included)+' reports describe '+fmt(c.studies)+' studies.\nRecords, reports and studies are different counting units.');
  }),flow,example});
})();
