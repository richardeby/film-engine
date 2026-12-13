/* EXPLAIN.govConstitution.draw(ctx,V,{p,t,labels,highlight,
   view:'framework'|'amendment',route:'congress'|'convention'}).
   Framework is generic; amendment routes are US Article V only.
   Highlight powers|rights|propose|ratify. Ratification glyphs: exactly 50
   states, 38 accented. No counting animation changes a legal threshold. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P,motion:M}=window.EXPLAIN,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}),amend=o.view==='amendment',conv=o.route==='convention';
    // The site supplies build progress. Keep its clock, but draw the whole plate.
    const clock=s.p*16;
    s.p=1;s.t=16;
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      [amend?'Changing the US Constitution':'Constitutions: powers and rights',62,44,C.text],
      [amend?'Article V: proposal and ratification are separate stages.':'Simplified: constitutional rules and actual practice can differ.',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    if(!amend) {
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:1,n:8}),anchor:[640,376.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][0],x:-575,y:-216.5,w:1150,h:433})));
      P.leaf(ctx,"detail",'mark',() => H.icon(ctx,'charter',230,312,180,K.progress(s.p,{i:2,n:8}),s.t));
      P.leaf(ctx,"label-constitution",'label',() => H.nameCall(ctx,s,265,298,95,475,'Constitution',K.progress(s.p,{i:3,n:8})));
      // Freeze the complete original connectors at their 16 s appearance.
      P.leaf(ctx,"line",'edge',() => H.edge(ctx,[[360,284],[495,284]],1,16,false,.2));
      ['building','leader','scales'].forEach((icon,i)=>P.part(ctx,'powers','group',() => {
        H.icon(ctx,icon,615+i*230,266,92,1,0,K.hot(s.highlight,{id:'powers'}));
      }));
      P.leaf(ctx,"label-assigns-and-limits-powers",'label',() => K.callout(ctx,{x:845,y:250,lx:630,ly:371,text:'Assigns and limits powers',p:K.progress(s.p,{i:5,n:8}),t:s.t,labels:s.labels}));
      P.leaf(ctx,"detail",'mark',() => {
        H.icon(ctx,'shield',654,488,93,1,0,K.hot(s.highlight,{id:'rights'}));
      });
      P.leaf(ctx,"detail",'mark',() => {
        H.icon(ctx,'people',1045,493,93,1,0);
      });
      P.leaf(ctx,"line",'edge',() => H.edge(ctx,[[723,492],[960,492]],1,16,K.hot(s.highlight,{id:'rights'}),.6));
      P.leaf(ctx,"label-protects-rights",'label',() => K.callout(ctx,{x:650,y:503,lx:738,ly:559,text:'Protects rights',p:K.progress(s.p,{i:7,n:8}),t:s.t,labels:s.labels}));
      M.mover(ctx,clock,{start:1.5,end:3.4,path:[[300,284],[495,284],[561,266]]});
      M.arrival(ctx,F.seg(clock,3.4,3.7),[561,208,108,110]);
      M.mover(ctx,clock,{start:4.3,end:5.4,path:[[561,266],[561,326],[791,326],[791,266]]});
      M.arrival(ctx,F.seg(clock,5.4,5.7),[791,208,108,110]);
      M.mover(ctx,clock,{start:6.3,end:7.4,path:[[791,266],[791,326],[1021,326],[1021,266]]});
      M.arrival(ctx,F.seg(clock,7.4,7.7),[1021,208,108,110]);
      M.mover(ctx,clock,{start:8.3,end:10.2,path:[[1021,266],[1242,266],[1242,420],[654,420],[654,488]]});
      M.arrival(ctx,F.seg(clock,10.2,10.5),{x:654,y:488,r:51});
      M.mover(ctx,clock,{start:11.4,end:13.6,path:[[706,492],[1045,492]],label:'rights'});
      M.arrival(ctx,F.seg(clock,13.6,14),{x:1045,y:493,r:60});
      if(s.labels) P.leaf(ctx,"label",'label',() => (['Institutions, procedures and rights form a governing framework.',
        'Constitutions can include written and unwritten rules.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:651+i*42,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
    } else {
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:1,n:8}),anchor:[304,368],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(K.hot(s.highlight,{id:'propose'}))?1:0],x:-246,y:-204,w:492,h:408})));
      P.leaf(ctx,"box",'card',() => K.paint(ctx,{p:K.progress(s.p,{i:2,n:8}),anchor:[976,368],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][(K.hot(s.highlight,{id:'ratify'}))?1:0],x:-246,y:-204,w:492,h:408})));
      P.leaf(ctx,"detail",'mark',() => H.icon(ctx,conv?'people':'building',304,241,92,K.progress(s.p,{i:2,n:8}),s.t,K.hot(s.highlight,{id:'propose'})));
      P.leaf(ctx,"label-propose",'label',() => H.nameCall(ctx,s,335,242,92,333,'Propose',K.progress(s.p,{i:3,n:8})));
      P.leaf(ctx,"label",'label',() => (conv?['Convention called on','applications from','2/3 of state legislatures']:['2/3 in each house','of Congress']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:92,y:410+i*44,p:K.progress(s.p,{i:4,n:8})}))));
      P.leaf(ctx,"line",'edge',() => H.edge(ctx,[[570,363],[708,363]],K.progress(s.p,{i:5,n:8}),s.t,false,0.2));
      // The 38/50 model is exact, though not a geographic map.
      for(let i=0;i<50;i++) { K.scope(ctx,{id:'state-' + i},()=>{
        const p=P.progress(F.stagger(K.progress(s.p,{i:4,n:8}),i,50,0.35));
        if(p>0) { ctx.save();ctx.globalAlpha*=F.ease.out(p);P.leaf(ctx,"dot",'mark',() => K.marker(ctx,{x:782+(i%10)*42,y:200+Math.floor(i/10)*24,rx:7*(0.9+0.1*F.ease.back(p)),fill:i<38?C.amber:C.dusk,isolate:false}));ctx.restore(); }
      }); }
      P.leaf(ctx,"label-ratify",'label',() => H.nameCall(ctx,s,1215,308,766,333,'Ratify',K.progress(s.p,{i:5,n:8})));
      {
        P.leaf(ctx,"label",'label',() => (['3/4 of the states','38 of 50 states']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:766,y:410+i*44,p:K.progress(s.p,{i:6,n:8})}))));
        P.leaf(ctx,"label",'label',() => (['State legislatures OR','state conventions']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:766,y:505+i*43,p:K.progress(s.p,{i:6,n:8}),...H.dim}))));
        if(s.labels) P.leaf(ctx,"label",'label',() => ([conv?'Congress calls the convention; the convention proposes.':'Also possible: a convention called on applications from',
          conv?'Congress specifies the ratification method.':'2/3 of state legislatures; the convention then proposes.',
          'The president does not sign or veto amendments.']).forEach((text,i)=>K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:609+i*43,p:K.progress(s.p,{i:7,n:8}),...H.dim}))));
      }
    }
    });
  }
  K.register('govConstitution',{draw});
})();
