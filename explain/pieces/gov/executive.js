/* EXPLAIN.govExecutive.draw(ctx,V,{p,t,labels,highlight,
   system:'presidential'|'parliamentary'}). US / UK institutional examples,
   not claims about every presidential or parliamentary country.
   Highlight voters|legislature|electors|executive|removal. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P}=window.EXPLAIN,C=window.FLAT.C;
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),par=o.system==='parliamentary';
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      [par?'Parliamentary executive: UK example':'Presidential executive: US example',62,44,C.text],
      [par?'Government depends on confidence in the elected lower house.':'President and Congress have separate electoral mandates.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    if(par) {
      [
        ['voters',220,245,'Voters','people',1],
        ['legislature',640,245,'Commons','building',2],
        ['executive',1060,245,'Prime minister','leader',3]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      [
        [[[385,245],[475,245]],2,false,0.2],
        [[[805,245],[895,245]],3,false,0.5]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        H.edge(ctx,points,K.progress(s.p,{i,n:8}),s.t,hot,phase)));
      if(s.labels) {
        [
        ["label-elect",'elect',430,181,K.progress(s.p,{i:2,n:8}),{...H.center}],
        ["label-confidence",'confidence',850,181,K.progress(s.p,{i:3,n:8}),{...H.center}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));
      }
      P.leaf(ctx,"label-appointed-by-the-monarch",'label',() => K.callout(ctx,{x:1060,y:326,lx:760,ly:390,text:'Appointed by the monarch',p:K.progress(s.p,{i:4,n:8}),t:s.t,labels:s.labels}));
      if (s.labels) P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:5,n:8}),anchor:[640,527],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'removal'}))?1:0],x:-580,y:-85,w:1160,h:170})));
      if(s.labels) {
        P.leaf(ctx,"label",'label',() => (['Loss of Commons confidence can lead to resignation',
          'or an election; another government may be formed.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:90,y:493+i*48,p:K.progress(s.p,{i:5,n:8})}))));
        P.leaf(ctx,"label-no-separate-popular-vote-for-prime-minister",'label',() => { const text='No separate popular vote for prime minister.'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:90,y:579,p:K.progress(s.p,{i:6,n:8}),...H.dim})); });
        P.leaf(ctx,"label",'label',() => (['Simplified: parties, coalitions and appointment conventions matter.',
          'This is one parliamentary model; procedures differ elsewhere.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:655+i*42,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
      }
    } else {
      [
        ['voters',220,231,'Voters','people',1],
        ['legislature',1060,231,'Congress','building',2]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      P.leaf(ctx,"line",'edge',() => H.edge(ctx,[[390,231],[890,231]],K.progress(s.p,{i:2,n:8}),s.t,false,0.2));
      if(s.labels) P.leaf(ctx,"label-elect-representatives-and-senators",'label',() => { const text='elect representatives and senators'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:640,y:201,p:K.progress(s.p,{i:2,n:8}),...H.center})); });
      [
        ['voters',220,446,'Voters','ballot',3],
        ['electors',640,446,'Electors','people',4],
        ['executive',1060,446,'President','leader',5]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      [
        [[[385,446],[475,446]],4,false,0.3],
        [[[805,446],[895,446]],5,false,0.6]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        H.edge(ctx,points,K.progress(s.p,{i,n:8}),s.t,hot,phase)));
      if(s.labels) {
        [
        ["label-choose",'choose',430,354,K.progress(s.p,{i:4,n:8}),{...H.center}],
        ["label-elect",'elect',850,354,K.progress(s.p,{i:5,n:8}),{...H.center}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));
      }
      P.leaf(ctx,"label-fixed-four-year-term",'label',() => K.callout(ctx,{x:1060,y:527,lx:750,ly:568,text:'Fixed four-year term',p:K.progress(s.p,{i:6,n:8}),t:s.t,labels:s.labels}));
      if (s.labels) P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:7,n:8}),anchor:[640,651.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'removal'}))?1:0],x:-592,y:-50.5,w:1184,h:101})));
      if(s.labels) P.leaf(ctx,"label",'label',() => (['Removal: House impeaches; Senate tries the case.',
        'Conviction requires 2/3 of senators present.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:72,y:640+i*43,p:K.progress(s.p,{i:7,n:8})}))));
    }
    });
  }
  K.register('govExecutive',{draw,systems:['presidential','parliamentary']});
})();
