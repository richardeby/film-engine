/* EXPLAIN.research2Reproducibility.draw(ctx,V,{p,t,labels,highlight,alpha,
   stage:'package'|'rerun',parts,only,except}). Illustrative reproducibility bundle:
   same data + code + environment; version IDs are illustrative labels, not hashes.
   Parts: data, code, environment, snapshot/{data-version,code-version,env-version},
   rerun, result, link-*. Openness is not a guarantee; restricted data acknowledged. */
(function(){
  'use strict';const H=EXPLAIN.research2Kit,C=FLAT.C;
  H.register('research2Reproducibility',(ctx,S)=>{
    const rerun=S.stage!=='package';
    H.title(ctx,S,'Make a result reproducible','Same data and analysis; preserve the versions used');
    [['data','Open data\n+ data dictionary'],['code','Open code\n+ instructions'],['environment','Environment\n+ dependencies']].forEach(([id,text],i)=>{
      H.card(ctx,S,id,52+i*402,161,372,120,text,{i,n:6,fill:i===1?C.indigo:C.tealDk});
      H.edge(ctx,S,'link-'+id,[[238+i*402,295],[238+i*402,325],[341,325],[341,369]],{i:3,n:6,flow:false});
    });
    H.group(ctx,'snapshot','card',()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>H.box(ctx,52,382,578,218,C.ink,hot?H.accent(S,hot):undefined),3,6,'snapshot');
      H.text(ctx,S,'label','Versioned snapshot',80,433,{color:C.tealLt,i:3,n:6});
      [['data-version','data v1'],['code-version','code c2'],['env-version','env e1']].forEach(([id,label],i)=>H.text(ctx,S,id,label,80,481+i*45,{i:3,n:6,key:id}));
    });
    H.edge(ctx,S,'link-rerun',[[645,489],[697,489]],{i:4,n:6});
    H.card(ctx,S,'rerun',716,382,242,218,'Rerun\nanalysis',{i:4,n:6,fill:C.indigo});
    H.edge(ctx,S,'link-result',[[972,489],[1005,489]],{i:5,n:6});
    H.card(ctx,S,'result',1025,382,203,218,rerun?'Compare\nresults':'Ready\nto run',{i:5,n:6});
    H.note(ctx,S,'Sharing alone does not guarantee reproducibility.\nProtect sensitive data; document access conditions.');
  });
})();
