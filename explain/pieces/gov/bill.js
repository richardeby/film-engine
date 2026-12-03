/* EXPLAIN.govBill.draw(ctx,V,{p,t,labels,highlight,
   view:'passage'|'veto',outcome:'override'|'sustained'}).
   US federal ordinary bill. Highlights house|senate|reconcile|president|law.
   Passage shows signature; veto shows return and both-chamber override.
   Committees, procedural votes and presidential no-action paths are omitted
   from this diagram and explicitly documented in FACTS-GOV.md. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,C=window.FLAT.C;
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o),veto=o.view==='veto',failed=o.outcome==='sustained';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'How a US bill becomes law',veto?'Returned veto: Congress can reconsider the bill.':'Simplified: committees and no-action paths omitted.')));
    if(!veto) {
      window.EXPLAIN.parts.part(ctx, String('house'), 'card', () => (K.node(ctx,s,'house',228,225,'House','building',window.EXPLAIN.parts.progress(K.part(s,1)))));
      window.EXPLAIN.parts.part(ctx, String('senate'), 'card', () => (K.node(ctx,s,'senate',1052,225,'Senate','building',window.EXPLAIN.parts.progress(K.part(s,2)))));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,410,199,460,157,window.EXPLAIN.parts.progress(K.part(s,3)),C.teal,K.hot(s,'reconcile'))));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['Resolve differences','between versions'],640,251,window.EXPLAIN.parts.progress(K.part(s,3)),{align:'center',leading:44})));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[391,245],[403,245]],window.EXPLAIN.parts.progress(K.part(s,3)),s.t)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[889,245],[877,245]],window.EXPLAIN.parts.progress(K.part(s,3)),s.t)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[640,428],[640,442]],window.EXPLAIN.parts.progress(K.part(s,4)),s.t)));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-both-chambers-pass-identical-text", 'label', () => (K.text(ctx,'Both chambers pass identical text',640,414,window.EXPLAIN.parts.progress(K.part(s,4)),{align:'center'})));
      window.EXPLAIN.parts.part(ctx, String('president'), 'card', () => (K.node(ctx,s,'president',640,526,'President','leader',window.EXPLAIN.parts.progress(K.part(s,5)))));
      window.EXPLAIN.parts.part(ctx, String('law'), 'card', () => (K.node(ctx,s,'law',1060,526,'Law','charter',window.EXPLAIN.parts.progress(K.part(s,6)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[805,526],[895,526]],window.EXPLAIN.parts.progress(K.part(s,6)),s.t,false,0.5)));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-signs", 'label', () => (K.text(ctx,'signs',850,449,window.EXPLAIN.parts.progress(K.part(s,6)),{align:'center'})));
      window.EXPLAIN.parts.leaf(ctx, "label-becomes-law", 'label', () => (K.call(ctx,s,1060,487,860,668,'Becomes law',null,window.EXPLAIN.parts.progress(K.part(s,7)))));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['A bill can begin in either chamber.',
        'Revenue bills must start in the House.'],48,636,window.EXPLAIN.parts.progress(K.part(s,7)),{leading:43,color:C.textDim})));
    } else {
      window.EXPLAIN.parts.part(ctx, String('president'), 'card', () => (K.node(ctx,s,'president',210,240,'President','leader',window.EXPLAIN.parts.progress(K.part(s,1)))));
      window.EXPLAIN.parts.part(ctx, String('house'), 'card', () => (K.node(ctx,s,'house',640,240,'House','building',window.EXPLAIN.parts.progress(K.part(s,2)))));
      window.EXPLAIN.parts.part(ctx, String('senate'), 'card', () => (K.node(ctx,s,'senate',1070,240,'Senate','building',window.EXPLAIN.parts.progress(K.part(s,3)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[375,240],[475,240]],window.EXPLAIN.parts.progress(K.part(s,2)),s.t,true)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[805,240],[905,240]],window.EXPLAIN.parts.progress(K.part(s,3)),s.t,true,0.4)));
      if(s.labels) {window.EXPLAIN.parts.leaf(ctx, "label-veto", 'label', () => (K.text(ctx,'veto',425,165,window.EXPLAIN.parts.progress(K.part(s,2)),{align:'center'})));window.EXPLAIN.parts.leaf(ctx, "label-then", 'label', () => (K.text(ctx,'then',855,165,window.EXPLAIN.parts.progress(K.part(s,3)),{align:'center'})));}
      window.EXPLAIN.parts.leaf(ctx, "label-2-3-vote", 'label', () => (K.call(ctx,s,640,203,477,386,'2/3 vote',null,window.EXPLAIN.parts.progress(K.part(s,4)))));
      window.EXPLAIN.parts.leaf(ctx, "label-2-3-vote", 'label', () => (K.call(ctx,s,1070,203,918,386,'2/3 vote',null,window.EXPLAIN.parts.progress(K.part(s,5)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[640,415],[640,458],[850,458],[850,491]],window.EXPLAIN.parts.progress(K.part(s,6)),s.t)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[1070,415],[1070,458],[850,458],[850,491]],window.EXPLAIN.parts.progress(K.part(s,6)),s.t,false,0.5)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,444,509,788,89,window.EXPLAIN.parts.progress(K.part(s,6)),C.teal,K.hot(s,'law'))));
      {
        window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,failed?'Either chamber fails: no law':'Both reach 2/3: becomes law',838,565,window.EXPLAIN.parts.progress(K.part(s,6)),{align:'center'})));
        if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['2/3 of votes in EACH chamber, with a quorum present.',
          'The originating chamber reconsiders first (House shown).'],48,646,window.EXPLAIN.parts.progress(K.part(s,7)),{leading:43,color:C.textDim})));
      }
    }
    K.end(ctx);
  }
  K.register('govBill',{draw});
})();
