/* EXPLAIN.govExecutive.draw(ctx,V,{p,t,labels,highlight,
   system:'presidential'|'parliamentary'}). US / UK institutional examples,
   not claims about every presidential or parliamentary country.
   Highlight voters|legislature|electors|executive|removal. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,C=window.FLAT.C;
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o),par=o.system==='parliamentary';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,par?'Parliamentary executive: UK example':'Presidential executive: US example',par?'Government depends on confidence in the elected lower house.':'President and Congress have separate electoral mandates.')));
    if(par) {
      window.EXPLAIN.parts.part(ctx, String('voters'), 'card', () => (K.node(ctx,s,'voters',220,245,'Voters','people',window.EXPLAIN.parts.progress(K.part(s,1)))));
      window.EXPLAIN.parts.part(ctx, String('legislature'), 'card', () => (K.node(ctx,s,'legislature',640,245,'Commons','building',window.EXPLAIN.parts.progress(K.part(s,2)))));
      window.EXPLAIN.parts.part(ctx, String('executive'), 'card', () => (K.node(ctx,s,'executive',1060,245,'Prime minister','leader',window.EXPLAIN.parts.progress(K.part(s,3)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[385,245],[475,245]],window.EXPLAIN.parts.progress(K.part(s,2)),s.t,false,0.2)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[805,245],[895,245]],window.EXPLAIN.parts.progress(K.part(s,3)),s.t,false,0.5)));
      if(s.labels) {
        window.EXPLAIN.parts.leaf(ctx, "label-elect", 'label', () => (K.text(ctx,'elect',430,181,window.EXPLAIN.parts.progress(K.part(s,2)),{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label-confidence", 'label', () => (K.text(ctx,'confidence',850,181,window.EXPLAIN.parts.progress(K.part(s,3)),{align:'center'})));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-appointed-by-the-monarch", 'label', () => (K.call(ctx,s,1060,326,760,390,'Appointed by the monarch',null,window.EXPLAIN.parts.progress(K.part(s,4)))));
      if (s.labels) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,60,442,1160,170,window.EXPLAIN.parts.progress(K.part(s,5)),C.teal,K.hot(s,'removal'))));
      if(s.labels) {
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['Loss of Commons confidence can lead to resignation',
          'or an election; another government may be formed.'],90,493,window.EXPLAIN.parts.progress(K.part(s,5)),{leading:48})));
        window.EXPLAIN.parts.leaf(ctx, "label-no-separate-popular-vote-for-prime-minister", 'label', () => (K.text(ctx,'No separate popular vote for prime minister.',90,579,window.EXPLAIN.parts.progress(K.part(s,6)),{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['Simplified: parties, coalitions and appointment conventions matter.',
          'This is one parliamentary model; procedures differ elsewhere.'],48,655,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim,leading:42})));
      }
    } else {
      window.EXPLAIN.parts.part(ctx, String('voters'), 'card', () => (K.node(ctx,s,'voters',220,231,'Voters','people',window.EXPLAIN.parts.progress(K.part(s,1)))));
      window.EXPLAIN.parts.part(ctx, String('legislature'), 'card', () => (K.node(ctx,s,'legislature',1060,231,'Congress','building',window.EXPLAIN.parts.progress(K.part(s,2)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[390,231],[890,231]],window.EXPLAIN.parts.progress(K.part(s,2)),s.t,false,0.2)));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-elect-representatives-and-senators", 'label', () => (K.text(ctx,'elect representatives and senators',640,201,window.EXPLAIN.parts.progress(K.part(s,2)),{align:'center'})));
      window.EXPLAIN.parts.part(ctx, String('voters'), 'card', () => (K.node(ctx,s,'voters',220,446,'Voters','ballot',window.EXPLAIN.parts.progress(K.part(s,3)))));
      window.EXPLAIN.parts.part(ctx, String('electors'), 'card', () => (K.node(ctx,s,'electors',640,446,'Electors','people',window.EXPLAIN.parts.progress(K.part(s,4)))));
      window.EXPLAIN.parts.part(ctx, String('executive'), 'card', () => (K.node(ctx,s,'executive',1060,446,'President','leader',window.EXPLAIN.parts.progress(K.part(s,5)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[385,446],[475,446]],window.EXPLAIN.parts.progress(K.part(s,4)),s.t,false,0.3)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[805,446],[895,446]],window.EXPLAIN.parts.progress(K.part(s,5)),s.t,false,0.6)));
      if(s.labels) {
        window.EXPLAIN.parts.leaf(ctx, "label-choose", 'label', () => (K.text(ctx,'choose',430,354,window.EXPLAIN.parts.progress(K.part(s,4)),{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label-elect", 'label', () => (K.text(ctx,'elect',850,354,window.EXPLAIN.parts.progress(K.part(s,5)),{align:'center'})));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-fixed-four-year-term", 'label', () => (K.call(ctx,s,1060,527,750,568,'Fixed four-year term',null,window.EXPLAIN.parts.progress(K.part(s,6)))));
      if (s.labels) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,48,601,1184,101,window.EXPLAIN.parts.progress(K.part(s,7)),C.teal,K.hot(s,'removal'))));
      if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,['Removal: House impeaches; Senate tries the case.',
        'Conviction requires 2/3 of senators present.'],72,640,window.EXPLAIN.parts.progress(K.part(s,7)),{leading:43})));
    }
    K.end(ctx);
  }
  K.register('govExecutive',{draw,systems:['presidential','parliamentary']});
})();
