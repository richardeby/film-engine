/* EXPLAIN.govBill.draw(ctx,V,{p,t,labels,highlight,
   view:'passage'|'veto',outcome:'override'|'sustained'}).
   US federal ordinary bill. Highlights house|senate|reconcile|president|law.
   Passage shows signature; veto shows return and both-chamber override.
   Committees, procedural votes and presidential no-action paths are omitted
   from this diagram and explicitly documented in FACTS-GOV.md. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P}=window.EXPLAIN,C=window.FLAT.C;
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),veto=o.view==='veto',failed=o.outcome==='sustained';
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['How a US bill becomes law',62,44,C.text],
      [veto?'Returned veto: Congress can reconsider the bill.':'Simplified: committees and no-action paths omitted.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    if(!veto) {
      [
        ['house',228,225,'House','building',1],
        ['senate',1052,225,'Senate','building',2]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:3,n:8}),anchor:[640,277.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'reconcile'}))?1:0],x:-230,y:-78.5,w:460,h:157})));
      P.leaf(ctx,"label",'label',() => (['Resolve differences','between versions']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:640,y:251+i*44,p:K.progress(s.p,{i:3,n:8}),...H.center}))));
      [
        [[[391,245],[403,245]],3,false,0],
        [[[889,245],[877,245]],3,false,0],
        [[[640,428],[640,442]],4,false,0]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        H.edge(ctx,points,K.progress(s.p,{i,n:8}),s.t,hot,phase)));
      if(s.labels) P.leaf(ctx,"label-both-chambers-pass-identical-text",'label',() => { const text='Both chambers pass identical text'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:640,y:414,p:K.progress(s.p,{i:4,n:8}),...H.center})); });
      [
        ['president',640,526,'President','leader',5],
        ['law',1060,526,'Law','charter',6]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      P.leaf(ctx,"line",'edge',() => H.edge(ctx,[[805,526],[895,526]],K.progress(s.p,{i:6,n:8}),s.t,false,0.5));
      if(s.labels) P.leaf(ctx,"label-signs",'label',() => K.scope(ctx,{...H.row,label:'signs'},()=>
        K.text(ctx,{text:'signs',x:850,y:449,p:K.progress(s.p,{i:6,n:8}),...H.center})));
      P.leaf(ctx,"label-becomes-law",'label',() => K.callout(ctx,{x:1060,y:487,lx:860,ly:668,text:'Becomes law',p:K.progress(s.p,{i:7,n:8}),t:s.t,labels:s.labels}));
      if(s.labels) P.leaf(ctx,"label",'label',() => (['A bill can begin in either chamber.',
        'Revenue bills must start in the House.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:636+i*43,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
    } else {
      [
        ['president',210,240,'President','leader',1],
        ['house',640,240,'House','building',2],
        ['senate',1070,240,'Senate','building',3]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      [
        [[[375,240],[475,240]],2,true,0],
        [[[805,240],[905,240]],3,true,0.4]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        H.edge(ctx,points,K.progress(s.p,{i,n:8}),s.t,hot,phase)));
      if(s.labels) {[
        ["label-veto",'veto',425,165,K.progress(s.p,{i:2,n:8}),{...H.center}],
        ["label-then",'then',855,165,K.progress(s.p,{i:3,n:8}),{...H.center}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));}
      P.leaf(ctx,"label-2-3-vote",'label',() => K.callout(ctx,{x:640,y:203,lx:477,ly:386,text:'2/3 vote',p:K.progress(s.p,{i:4,n:8}),t:s.t,labels:s.labels}));
      P.leaf(ctx,"label-2-3-vote",'label',() => K.callout(ctx,{x:1070,y:203,lx:918,ly:386,text:'2/3 vote',p:K.progress(s.p,{i:5,n:8}),t:s.t,labels:s.labels}));
      [
        [[[640,415],[640,458],[850,458],[850,491]],6,false,0],
        [[[1070,415],[1070,458],[850,458],[850,491]],6,false,0.5]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        H.edge(ctx,points,K.progress(s.p,{i,n:8}),s.t,hot,phase)));
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:6,n:8}),anchor:[838,553.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'law'}))?1:0],x:-394,y:-44.5,w:788,h:89})));
      {
        P.leaf(ctx,"label-text",'label',() => { const text=failed?'Either chamber fails: no law':'Both reach 2/3: becomes law'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:838,y:565,p:K.progress(s.p,{i:6,n:8}),...H.center})); });
        if(s.labels) P.leaf(ctx,"label",'label',() => (['2/3 of votes in EACH chamber, with a quorum present.',
          'The originating chamber reconsiders first (House shown).']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:646+i*43,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
      }
    }
    });
  }
  K.register('govBill',{draw});
})();
