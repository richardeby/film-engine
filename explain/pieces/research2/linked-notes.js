/* EXPLAIN.research2LinkedNotes.draw(ctx,V,{p,t,labels,highlight,alpha,
   focus:'question',parts,only,except}). focus: question|source|claim|limit.
   Fixed four-note teaching graph, links mean references/questions, not causation.
   Parts: note-question/source/claim/limit with owned captions; link-* edges.
   Content is an invented research example, not a sleep/memory finding. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,C=FLAT.C, K=EXPLAIN.kit;
  K.register('research2LinkedNotes',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    H.title(ctx,S,'Notes that link','Keep the source, interpretation and open question distinct');
    H.edge(ctx,S,'link-question-source',[[560,240],[720,240]],{i:1,n:6});
    H.edge(ctx,S,'link-source-claim',[[975,305],[975,405]],{i:3,n:6});
    H.edge(ctx,S,'link-claim-limit',[[720,470],[560,470]],{i:4,n:6});
    H.edge(ctx,S,'link-limit-question',[[305,405],[305,305]],{i:5,n:6,dash:[7,7]});
    const cards=[['question',52,175,'Question\nSleep and recall?'],['source',720,175,'Source A\nCitation + location'],['claim',720,405,'My interpretation\nWhat did A find?'],['limit',52,405,'Open issue\nWhat else explains it?']];
    cards.forEach(([id,x,y,label],i)=>H.card(ctx,S,'note-'+id,x,y,508,130,label,{i,n:6,fill:i%2?C.indigo:C.tealDk,stroke:S.focus===id?C.amber:undefined}));
    H.annotation(ctx,S,'link-key','Arrows: links to related notes',52,599,{color:C.tealLt});
    H.note(ctx,S,'Invented example; links do not establish a causal effect.\nKeep quotations separate from your own interpretation.');
  })});
})();
