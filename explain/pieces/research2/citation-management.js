/* EXPLAIN.research2CitationManagement.draw(ctx,V,{p,t,labels,highlight,alpha,
   format:'author-date'|'numeric',parts,only,except}). Two simplified style families;
   fictional metadata, no DOI invented. Not a complete APA/Vancouver formatter.
   Parts: record/{author,year,title,journal}, check, citation, reference, link-*.
   .example() returns a new metadata object; .formatRecord(format) returns display. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,C=FLAT.C, K=EXPLAIN.kit;
  const example=()=>({author:'Lee, A.',year:2024,title:'A worked example',journal:'Example Journal',volume:2,pages:'10-15'});
  function formatRecord(format){return format==='numeric'?{citation:'[1]',lines:['1. Lee A. A worked example.','Example Journal. 2024;2:10-15.']}:{citation:'(Lee, 2024)',lines:['Lee, A. (2024). A worked example.','Example Journal, 2, 10-15.']};}
  K.register('research2CitationManagement',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const numeric=S.format==='numeric',r=example(),f=formatRecord(S.format);
    H.title(ctx,S,'One source record, different formats','Import metadata, check it, then cite from the record');
    K.scope(ctx,{id:'record',kind:'card'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>K.box(ctx,{x:52,y:163,w:520,h:285,fill:C.tealDk,stroke:hot?H.accent(S,hot):undefined,radius:18,width:3,isolate:false}),0,5,'record');
      [['author',r.author],['year',String(r.year)],['title',r.title],['journal',r.journal]].forEach(([id,v],i)=>H.text(ctx,S,id,v,80,218+i*64,{i:1,n:5,key:id}));
    });
    H.edge(ctx,S,'link-record-check',[[590,296],[670,296]],{i:1,n:5});
    H.card(ctx,S,'check',690,163,538,104,'Check authors, year, title\nand source identifier',{i:2,n:5,fill:C.indigo});
    H.edge(ctx,S,'link-check-citation',[[959,281],[959,320]],{i:3,n:5});
    H.card(ctx,S,'citation',690,341,538,107,f.citation,{i:3,n:5});
    K.scope(ctx,{id:'reference',kind:'card'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>K.box(ctx,{x:52,y:478,w:1176,h:133,fill:C.ink,stroke:hot?H.accent(S,hot):undefined,radius:18,width:3,isolate:false}),4,5,'reference');
      H.text(ctx,S,'entry',f.lines.join('\n'),80,525,{i:4,n:5});
    });
    H.note(ctx,S,(numeric?'Numeric':'Author-date')+' family; simplified, fictional reference.\nExact punctuation and typography depend on the chosen style.');
  }),example,formatRecord});
})();
