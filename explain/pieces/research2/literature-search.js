/* EXPLAIN.research2LiteratureSearch.draw(ctx,V,{p,t,labels,highlight,alpha,
   step:3,parts,only,except}). step integer 0..3: first term, synonyms (OR),
   second concept (AND), search log. p independently builds the selected state.
   Generic Boolean example, no live search/counts or vendor-specific syntax.
   Parts: database-*, query/{concept-sleep,operator-and,concept-memory}, log. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C;
  H.register('research2LiteratureSearch',(ctx,S)=>{
    const step=H.int(S.step,3,0,3);
    H.title(ctx,S,'Build a literature search','Choose databases for the question; keep a search log');
    ['PubMed','PsycINFO','Crossref'].forEach((v,i)=>H.card(ctx,S,'database-'+v.toLowerCase(),52+i*402,155,372,78,v,{i,n:7,fill:C.indigo}));
    H.group(ctx,'query','group',()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>H.box(ctx,52,277,1176,234,C.ink,hot?H.accent(S,hot):undefined),2,7,'query');
      H.text(ctx,S,'concept-sleep',step<1?'sleep':'(sleep OR insomnia)',90,345,{i:3,n:7,key:'concept-sleep'});
      H.text(ctx,S,'operator-and',step>=2?'AND':'',590,345,{i:4,n:7,color:C.amber,key:'operator-and'});
      H.text(ctx,S,'concept-memory',step>=2?'(memory OR recall)':'',720,345,{i:4,n:7,key:'concept-memory'});
      H.annotation(ctx,S,'meaning',step<1?'Start with a concept':step<2?'OR includes either term':'OR includes either; AND requires both groups',90,444,{color:C.tealLt,i:4,n:7});
    });
    (S.labels !== false && H.card(ctx,S,'log',52,541,1176,68,step>=3?'Log: database + date + exact query + filters':'Next: record the query and filters',{i:6,n:7,fill:C.indigo}));
    H.note(ctx,S,'Illustrative query; each database has its own syntax.\nDatabase coverage differs; no single source is complete.');
  });
})();
