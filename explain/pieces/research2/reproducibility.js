/* EXPLAIN.research2Reproducibility.draw(ctx,V,{p,t,labels,highlight,alpha,
   stage:'package'|'rerun',parts,only,except}). Illustrative reproducibility bundle:
   same data + code + environment; version IDs are illustrative labels, not hashes.
   Parts: data, code, environment, snapshot/{data-version,code-version,env-version},
   rerun, result, link-*. Openness is not a guarantee; restricted data acknowledged. */
(function(){
  'use strict';
const H=EXPLAIN.research2Kit,C=FLAT.C, K=EXPLAIN.kit;
  K.register('research2Reproducibility',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    S=H.mechanism(S);
    S.ink={'data-version':3,'code-version':5.8,'env-version':8.6};
    S.arrivals={rerun:11.5,result:14.2};
    const rerun=S.stage!=='package';
    H.title(ctx,S,'Make a result reproducible','Same data and analysis; preserve the versions used');
    [['data','Open data\n+ data dictionary'],['code','Open code\n+ instructions'],['environment','Environment\n+ dependencies']].forEach(([id,text],i)=>{
      H.card(ctx,S,id,52+i*402,161,372,120,text,{i,n:6,fill:i===1?C.indigo:C.tealDk});
      H.edge(ctx,S,'link-'+id,[[238+i*402,295],[238+i*402,325],[341,325],[341,369]],{i:3,n:6,flow:false});
    });
    K.scope(ctx,{id:'snapshot',kind:'card'},()=>{
      H.paint(ctx,S,'surface','region',(q,hot)=>K.box(ctx,{x:52,y:382,w:578,h:218,fill:C.ink,stroke:hot?H.accent(S,hot):undefined,radius:18,width:3,isolate:false}),3,6,'snapshot');
      H.text(ctx,S,'label','Versioned snapshot',80,433,{color:C.tealLt,i:3,n:6});
      [['data-version','data v1'],['code-version','code c2'],['env-version','env e1']].forEach(([id,label],i)=>H.text(ctx,S,id,label,80,481+i*45,{i:3,n:6,key:id}));
    });
    H.edge(ctx,S,'link-rerun',[[645,489],[697,489]],{i:4,n:6});
    H.card(ctx,S,'rerun',716,382,242,218,'Rerun\nanalysis',{i:4,n:6,fill:C.indigo});
    H.edge(ctx,S,'link-result',[[972,489],[1005,489]],{i:5,n:6});
    H.card(ctx,S,'result',1025,382,203,218,rerun?'Compare\nresults':'Ready\nto run',{i:5,n:6});
    H.note(ctx,S,'Sharing alone does not guarantee reproducibility.\nProtect sensitive data; document access conditions.');
    ['data v1','code c2','env e1'].forEach((label,i)=>{
      const start=1.2+i*2.8,end=3+i*2.8,y=469+i*45,x=238+i*402;
      H.carrier(ctx,S,'version-carrier-'+i,{start:start,end:end,path:[[x,295],[x,325],[341,325],[341,y],[235,y]],label:label});
      H.paint(ctx,S,'version-arrival-'+i,'mark',()=>EXPLAIN.motion.arrival(ctx,FLAT.seg(S.clock,end,(end)+.3),[68,y-29,530,45]));
    });
    H.carrier(ctx,S,'rerun-carrier',{start:9.8,end:11.5,path:[[630,489],[716,489]]});
    H.carrier(ctx,S,'result-carrier',{start:12.5,end:14.2,path:[[958,489],[1025,489]]});
  })});
})();
