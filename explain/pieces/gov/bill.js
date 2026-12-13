/* EXPLAIN.govBill.draw(ctx,V,{p,t,labels,highlight,
   view:'passage'|'veto',outcome:'override'|'sustained'}).
   US federal ordinary bill. Highlights house|senate|reconcile|president|law.
   Passage shows signature; veto shows return and both-chamber override.
   Committees, procedural votes and presidential no-action paths are omitted
   from this diagram and explicitly documented in FACTS-GOV.md. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P,motion:M}=window.EXPLAIN,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),veto=o.view==='veto',failed=o.outcome==='sustained';
    // The site supplies build progress. Keep its clock, but draw the whole plate.
    const clock=s.p*16;
    s.p=1;s.t=0;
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
      P.fragment(ctx,'box','card',null,()=>{
        const matched=F.smooth(F.seg(clock,7.1,8.1));
        K.path(ctx,{points:[[520,319],[520+240,319]],stroke:C.tealLt,width:4});
        K.path(ctx,{points:[[520,337],[520+160+80*matched,337]],stroke:C.tealLt,width:4});
      });
      P.leaf(ctx,"label",'label',() => (['Resolve differences','between versions']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:640,y:251+i*44,p:K.progress(s.p,{i:3,n:8}),...H.center}))));
      [
        [[[391,245],[403,245]],3,false,0],
        [[[889,245],[877,245]],3,false,0],
        [[[640,428],[640,442]],4,false,0]
      ].forEach(([points,i,hot,phase])=>P.leaf(ctx,'line','edge',()=>
        K.path(ctx,{points,stroke:hot?C.coral:C.blueLt,width:2,alpha:.4})));
      if(s.labels) P.leaf(ctx,"label-both-chambers-pass-identical-text",'label',() => { const text='Both chambers pass identical text'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:640,y:414,p:K.progress(s.p,{i:4,n:8}),...H.center})); });
      [
        ['president',640,526,'President','leader',5],
        ['law',1060,526,'Law','charter',6]
      ].forEach(([id,x,y,title,icon,i])=>P.part(ctx,id,'card',()=>
        H.node(ctx,s,id,x,y,title,icon,K.progress(s.p,{i,n:8}))));
      P.leaf(ctx,"line",'edge',() => K.path(ctx,{points:[[805,526],[895,526]],stroke:C.blueLt,width:2,alpha:.4}));
      if(s.labels) P.leaf(ctx,"label-signs",'label',() => K.scope(ctx,{...H.row,label:'signs'},()=>
        K.text(ctx,{text:'signs',x:850,y:449,p:K.progress(s.p,{i:6,n:8}),...H.center})));
      P.leaf(ctx,"label-becomes-law",'label',() => {
        // not yet in EXPLAIN.kit: a fixed-size legal result is revealed only after the signed bill arrives.
        const q=F.smooth(F.seg(clock,13.7,14.7));
        ctx.save();if(q<1){ctx.beginPath();ctx.rect(800,480,430*q,215);ctx.clip();}
        K.callout(ctx,{x:1060,y:487,lx:860,ly:668,text:'Becomes law',p:1,t:0,labels:s.labels});ctx.restore();
      });
      // A single bill visits the two chambers, then the agreement slot.
      M.mover(ctx,clock,{start:1.4,end:3.6,path:[[228,225],[228,180],[1052,180],[1052,225]]});
      M.arrival(ctx,F.seg(clock,3.6,4),[897,150,310,156]);
      M.mover(ctx,clock,{start:4.4,end:7.1,path:[[1052,225],[889,245],[640,319]]});
      M.arrival(ctx,F.seg(clock,7.1,7.5),[410,199,460,157]);
      M.mover(ctx,clock,{start:8.6,end:10.6,path:[[640,337],[640,526]]});
      M.arrival(ctx,F.seg(clock,10.6,11),[485,451,310,156]);
      // The president's signature grows while the bill waits.
      P.fragment(ctx,'president','card',null,()=>K.path(ctx,{
        points:[[594,538],[618,530],[633,541],[650,524],[682,536]],
        stroke:C.amberCore,width:3,trim:true,p:F.smooth(F.seg(clock,10.6,11.5))}));
      M.mover(ctx,clock,{start:11.9,end:13.7,path:[[640,526],[1060,526]],label:'Law'});
      M.arrival(ctx,F.seg(clock,13.7,14.1),[905,451,310,156]);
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
        K.path(ctx,{points,stroke:hot?C.coral:C.blueLt,width:2,alpha:.4})));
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
        K.path(ctx,{points,stroke:hot?C.coral:C.blueLt,width:2,alpha:.4})));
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
