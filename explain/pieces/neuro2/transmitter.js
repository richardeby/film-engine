/* EXPLAIN.transmitter.draw(ctx,V,{p,t,labels,highlight,key,mode,page,alpha})
   key: dopamine|serotonin|norepinephrine|acetylcholine|gaba|glutamate.
   mode:'single' default; 'library' shows three entries, page:0 or 1.
   Symbolic messenger badges, NOT molecular structures or chemical formulae.
   library is reusable data. drawToken(ctx,x,y,r,key,o) draws an unlabelled
   token independently, with p,t,highlight,alpha; unknown keys use dopamine. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const library={
    dopamine:{name:'Dopamine',short:'DA',roles:['Reward learning','Motivation','Movement'],detail:['Effects depend on receptors','and the circuit involved.']},
    serotonin:{name:'Serotonin',short:'5-HT',roles:['Mood regulation','Sleep and wake','Appetite'],detail:['Broad modulation, not a','single happiness signal.']},
    norepinephrine:{name:'Norepinephrine',short:'NE',roles:['Arousal','Attention','Stress responses'],detail:['Also called noradrenaline.','Effects vary by receptor.']},
    acetylcholine:{name:'Acetylcholine',short:'ACh',roles:['Attention','Learning and memory','Muscle activation'],detail:['Muscle role is at skeletal','neuromuscular junctions.']},
    gaba:{name:'GABA',short:'GABA',roles:['Main inhibitory','transmitter in the','mature brain'],detail:['Inhibition depends on','receptors and ion gradients.']},
    glutamate:{name:'Glutamate',short:'Glu',roles:['Main excitatory','transmitter in brain','Learning; plasticity'],detail:['Effects depend on receptors;','excess activity can be harmful.']}
  };
  const keys=Object.keys(library);
  function drawToken(ctx,x,y,r,key,o={}) { return window.EXPLAIN.parts.part(ctx, key, 'cell', () => {
    key=library[key]?key:'dopamine';
    if(!H.begin(ctx,null,o)) return;
    window.EXPLAIN.parts.leaf(ctx, key, 'mark', () => (H.oval(ctx,x,y,r,r*0.84,H.hot(o,key)?C.coral:C.teal,H.p(o),H.t(o))));
    for(let j=0;j<6;j++) {
      const a=j*F.TAU/6, q=H.g(o,j,6);
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,x+Math.cos(a)*r*0.73,y+Math.sin(a)*r*0.59,5,5,C.amber,q,H.t(o))));
    }
    H.end(ctx);
  }); }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    if(o.mode==='library') {
      keys.slice(o.page===1?3:0,o.page===1?6:3).forEach((key,i)=>{ return window.EXPLAIN.parts.part(ctx, key, 'group', () => {
        const d=library[key],x=62+i*398, q=Object.assign({},o,{p:H.g(o,i,3)});
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x,155,360,455,F.rgba(C.ink,0.5),H.p(q))));
        drawToken(ctx,x+180,260,72,key,q);
        window.EXPLAIN.parts.leaf(ctx, "label-short", 'label', () => (H.content(ctx,d.short,x+180,272,q,{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[x+180,330],x+22,379,d.name,q)));
        d.roles.forEach((line,j)=>window.EXPLAIN.parts.part(ctx, 'row-' + "d-roles" + '-' + j, 'edge', () => (H.content(ctx,line,x+22,450+j*49,q,{color:C.textDim,weight:400}))));
      }); });
    } else {
      const key=library[o.key]?o.key:'dopamine',d=library[key];
      drawToken(ctx,300,345,150,key,o);
      window.EXPLAIN.parts.leaf(ctx, "label-short", 'label', () => (H.content(ctx,d.short,300,359,o,{align:'center',size:48})));
      window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.cardName(ctx,[300,470],80,560,d.name,o)));
      d.roles.forEach((s,i)=>window.EXPLAIN.parts.part(ctx, 'row-' + "d-roles" + '-' + i, 'edge', () => (H.txt(ctx,s,590,245+i*55,o,{i,n:3}))));
      d.detail.forEach((s,i)=>window.EXPLAIN.parts.part(ctx, 'row-' + "d-detail" + '-' + i, 'group', () => (H.txt(ctx,s,590,485+i*47,o,{color:C.textDim,weight:400}))));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-selected-roles-simplified-badges-are-symbols-not-chemical-struct", 'label', () => (H.note(ctx,'Selected roles, simplified. Badges are symbols, not chemical structures.',o)));
    H.end(ctx);
  }
  H.register('transmitter',{draw,drawToken,library,keys});
window.EXPLAIN.parts.attach(window.EXPLAIN.transmitter, 'transmitter', 5, ['drawToken']);
})();
