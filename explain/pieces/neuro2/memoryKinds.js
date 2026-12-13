/* EXPLAIN.memoryKinds.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:episodic|semantic|procedural. Three selected long-term memory
   categories with examples, not a complete taxonomy or exclusive brain map. */
(function () {
  'use strict';
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const kinds=[{id:'episodic',name:'Episodic',lines:['Events in context','Your last birthday']},
    {id:'semantic',name:'Semantic',lines:['Facts and meanings','What a bicycle is']},
    {id:'procedural',name:'Procedural',lines:['Learned skills','How to ride a bike']}];
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    kinds.forEach((d,i)=>{ return P.part(ctx, d.id, 'group', () => {
      const x=65+i*397,g=H.g(o,i,3);
      H.box(ctx,x,175,355,405,F.rgba(C.ink,0.5),g);
      P.part(ctx, d.id, 'node', () => (H.node(ctx,x+178,265,60,d.id,o,i,3,i===1?C.blue:C.teal)));
      if(i===0) { H.box(ctx,x+145,238,66,55,C.blueLt,g); H.line(ctx,[[x+150,254],[x+205,254]],C.blue,5,g); }
      if(i===1) { H.line(ctx,[[x+145,245],[x+178,253],[x+211,245],[x+211,290],[x+178,298],[x+145,290],[x+145,245]],C.blueLt,4,g); }
      if(i===2) { H.oval(ctx,x+151,282,19,19,C.blueLt,g); H.oval(ctx,x+205,282,19,19,C.blueLt,g);
        H.line(ctx,[[x+151,282],[x+177,246],[x+205,282],[x+151,282]],C.ink,4,g); }
      P.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[x+178,318],x+24,378,d.name,o,{i,n:3})));
      d.lines.forEach((s,j)=>P.part(ctx, 'row-d-lines-' + j, 'row', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:s,x:x+24,y:452+j*63,p:H.g(o,i,3),color:C.textDim,weight:400,i,n:3})))));
    }); });
    P.leaf(ctx, "label-episodic-and-semantic-declarative-procedural-nondeclarative", 'label', () => (H.note(ctx,'Episodic and semantic: declarative. Procedural: nondeclarative.',o)));
    });
  }
  K.register('memoryKinds',{draw,kinds});
})();
