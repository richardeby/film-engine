/* EXPLAIN.govConstitution.draw(ctx,V,{p,t,labels,highlight,
   view:'framework'|'amendment',route:'congress'|'convention'}).
   Framework is generic; amendment routes are US Article V only.
   Highlight powers|rights|propose|ratify. Ratification glyphs: exactly 50
   states, 38 accented. No counting animation changes a legal threshold. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o),amend=o.view==='amendment',conv=o.route==='convention';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,amend?'Changing the US Constitution':'Constitutions: powers and rights',amend?'Article V: proposal and ratification are separate stages.':'Simplified: constitutional rules and actual practice can differ.')));
    if(!amend) {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,65,160,1150,433,window.EXPLAIN.parts.progress(K.part(s,1)),C.blue)));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,'charter',230,312,180,window.EXPLAIN.parts.progress(K.part(s,2)),s.t)));
      window.EXPLAIN.parts.leaf(ctx, "label-constitution", 'label', () => (K.nameCall(ctx,s,265,298,95,475,'Constitution',null,window.EXPLAIN.parts.progress(K.part(s,3)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[360,284],[495,284]],window.EXPLAIN.parts.progress(K.part(s,4)),s.t,false,0.2)));
      ['building','leader','scales'].forEach((icon,i)=>window.EXPLAIN.parts.part(ctx, String('powers'), 'group', () => (window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,icon,615+i*230,266,92,window.EXPLAIN.parts.progress(K.part(s,i+3)),s.t,K.hot(s,'powers')))))));
      window.EXPLAIN.parts.leaf(ctx, "label-assigns-and-limits-powers", 'label', () => (K.call(ctx,s,845,250,630,371,'Assigns and limits powers',null,window.EXPLAIN.parts.progress(K.part(s,5)))));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,'shield',654,488,93,window.EXPLAIN.parts.progress(K.part(s,5)),s.t,K.hot(s,'rights'))));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,'people',1045,493,93,window.EXPLAIN.parts.progress(K.part(s,6)),s.t)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[723,492],[960,492]],window.EXPLAIN.parts.progress(K.part(s,6)),s.t,K.hot(s,'rights'),0.6)));
      window.EXPLAIN.parts.leaf(ctx, "label-protects-rights", 'label', () => (K.call(ctx,s,650,503,738,559,'Protects rights',null,window.EXPLAIN.parts.progress(K.part(s,7)))));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['Institutions, procedures and rights form a governing framework.',
        'Constitutions can include written and unwritten rules.'],48,651,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim,leading:42})));
    } else {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,58,164,492,408,window.EXPLAIN.parts.progress(K.part(s,1)),C.teal,K.hot(s,'propose'))));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,730,164,492,408,window.EXPLAIN.parts.progress(K.part(s,2)),C.blue,K.hot(s,'ratify'))));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,conv?'people':'building',304,241,92,window.EXPLAIN.parts.progress(K.part(s,2)),s.t,K.hot(s,'propose'))));
      window.EXPLAIN.parts.leaf(ctx, "label-propose", 'label', () => (K.nameCall(ctx,s,335,242,92,333,'Propose',null,window.EXPLAIN.parts.progress(K.part(s,3)))));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,conv?['Convention called on','applications from','2/3 of state legislatures']:['2/3 in each house','of Congress'],92,410,window.EXPLAIN.parts.progress(K.part(s,4)),{leading:44})));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[570,363],[708,363]],window.EXPLAIN.parts.progress(K.part(s,5)),s.t,false,0.2)));
      // The 38/50 model is exact, though not a geographic map.
      for(let i=0;i<50;i++) { const _partToken19 = window.EXPLAIN.parts.begin(ctx, 'state-' + i, 'group'); try {
        const p=window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(K.part(s,4)),i,50,0.35));
        if(p>0) { ctx.save();ctx.globalAlpha*=F.ease.out(p);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (K.dot(ctx,782+(i%10)*42,200+Math.floor(i/10)*24,7*(0.9+0.1*F.ease.back(p)),i<38?C.amber:C.dusk)));ctx.restore(); }
      } finally { window.EXPLAIN.parts.end(_partToken19); } }
      window.EXPLAIN.parts.leaf(ctx, "label-ratify", 'label', () => (K.nameCall(ctx,s,1215,308,766,333,'Ratify',null,window.EXPLAIN.parts.progress(K.part(s,5)))));
      {
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['3/4 of the states','38 of 50 states'],766,410,window.EXPLAIN.parts.progress(K.part(s,6)),{leading:44})));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['State legislatures OR','state conventions'],766,505,window.EXPLAIN.parts.progress(K.part(s,6)),{leading:43,color:C.textDim})));
        if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,[conv?'Congress calls the convention; the convention proposes.':'Also possible: a convention called on applications from',
          conv?'Congress specifies the ratification method.':'2/3 of state legislatures; the convention then proposes.',
          'The president does not sign or veto amendments.'],48,609,window.EXPLAIN.parts.progress(K.part(s,7)),{leading:43,color:C.textDim})));
      }
    }
    K.end(ctx);
  }
  K.register('govConstitution',{draw});
})();
