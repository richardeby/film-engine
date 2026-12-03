/* EXPLAIN.memoryKinds.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:episodic|semantic|procedural. Three selected long-term memory
   categories with examples, not a complete taxonomy or exclusive brain map. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const kinds=[{id:'episodic',name:'Episodic',lines:['Events in context','Your last birthday']},
    {id:'semantic',name:'Semantic',lines:['Facts and meanings','What a bicycle is']},
    {id:'procedural',name:'Procedural',lines:['Learned skills','How to ride a bike']}];
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    kinds.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
      const x=65+i*397,g=H.g(o,i,3);
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x,175,355,405,F.rgba(C.ink,0.5),g)));
      window.EXPLAIN.parts.part(ctx, d.id, 'node', () => (H.node(ctx,x+178,265,60,d.id,o,i,3,i===1?C.blue:C.teal)));
      if(i===0) { window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x+145,238,66,55,C.blueLt,g))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+150,254],[x+205,254]],C.blue,5,g))); }
      if(i===1) { window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+145,245],[x+178,253],[x+211,245],[x+211,290],[x+178,298],[x+145,290],[x+145,245]],C.blueLt,4,g))); }
      if(i===2) { window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x+151,282,19,19,C.blueLt,g))); window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x+205,282,19,19,C.blueLt,g)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+151,282],[x+177,246],[x+205,282],[x+151,282]],C.ink,4,g))); }
      window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[x+178,318],x+24,378,d.name,o,{i,n:3})));
      d.lines.forEach((s,j)=>window.EXPLAIN.parts.part(ctx, 'row-' + "d-lines" + '-' + j, 'row', () => (H.content(ctx,s,x+24,452+j*63,o,{color:C.textDim,weight:400,i,n:3}))));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "label-episodic-and-semantic-declarative-procedural-nondeclarative", 'label', () => (H.note(ctx,'Episodic and semantic: declarative. Procedural: nondeclarative.',o)));
    H.end(ctx);
  }
  H.register('memoryKinds',{draw,kinds});
})();
