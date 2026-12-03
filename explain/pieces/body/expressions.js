/* EXPLAIN.bodyExpressions.draw(ctx,V,{p,t,labels,highlight,alpha,
   mode:'prototypes'|'debate',parts,only,except}). Six conventional posed emotion
   prototypes, not exhaustive categories or an emotion-recognition algorithm.
   Parts: happiness,sadness,anger,fear,disgust,surprise (each owns face features
   and caption); debate mode: basic-emotions,constructionist. t: emphasis only.
   Universality and context are explicitly contested/qualified in both modes. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,C=window.FLAT.C;
  const names=['happiness','sadness','anger','fear','disgust','surprise'];
  H.register('bodyExpressions',(ctx,S)=>{
    H.header(ctx,S,'Facial expressions of emotion','Ekman (1992); Barrett et al. (2019): universality debated');
    if(S.mode==='debate') {
      [['basic-emotions',65,'Basic-emotion views\nSome shared patterns\nacross cultures','happiness'],
        ['constructionist',675,'Constructionist views\nContext and concepts\nshape emotion','surprise']].forEach(([id,x,lines,expr])=>{
        H.group(ctx,S,id,'group',T=>{
          H.face(ctx,T,'example',x+270,226,66,expr);
          H.card(ctx,T,'account',x,332,540,208,(lines),id==='basic-emotions'?C.tealDk:C.indigo);
        });
      });
      H.footer(ctx,S,'The extent and meaning of universality are debated.');
    } else {
      names.forEach((name,i)=>H.group(ctx,S,name,'group',T=>{
        const x=240+(i%3)*400,y=i<3?222:440;
        H.face(ctx,T,'face',x,y,66,name);
        H.text(ctx,T,'caption',name[0].toUpperCase()+name.slice(1),x,y+99,{align:'center'});
      }));
      H.footer(ctx,S,'Posed prototypes; expressions vary with person and context.');
    }
  },{names:Object.freeze(names)});
})();
