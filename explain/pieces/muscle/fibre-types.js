/* EXPLAIN.fibreTypes.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'properties'|'metabolism',shorten:0..1,highlight:'I'|'IIa'|'IIx'})
   Relative adult human limb-fibre traits, not a diagnostic classification.
   Omit shorten for a small illustrative shortening cycle driven by t.
   Mitochondrial icon counts are symbolic, not measured densities. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const TYPES = [
    { id: 'I', title: 'Type I', speed: 'Slow shortening', fatigue: 'High resistance', fuel: 'More oxidative', mito: 7, col: C.teal },
    { id: 'IIa', title: 'Type IIa', speed: 'Fast shortening', fatigue: 'Intermediate', fuel: 'Mixed capacity', mito: 4, col: C.blue },
    { id: 'IIx', title: 'Type IIx', speed: 'Fastest shortening', fatigue: 'Low resistance', fuel: 'More glycolytic', mito: 2, col: C.tealDk }
  ];
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t, metabolism = o.view === 'metabolism';
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Muscle fibre types',p:P.progress(o.p)});
    if (metabolism ? 'Typical energy-making capacity; all types use several pathways' : 'Shortening speed and fatigue resistance: relative tendencies') K.text(ctx,{...H.subInk,
      text:metabolism ? 'Typical energy-making capacity; all types use several pathways' : 'Shortening speed and fatigue resistance: relative tendencies',p:K.progress(o.p,{i:1,n:3})});
})));
    TYPES.forEach((type, i) => { return P.part(ctx, type.id, 'group', () => {
      const x = 48 + i * 408, q = K.hot(o.highlight,{id:type.id,arrays:'map'});
      H.part(ctx, p, i, 3, x + 184, 360, () => {
        H.box(ctx, x, 144, 368, 445, C.ink, 26, 0.55);
        const shortening = K.number(o.shorten,{fallback:0.5 + 0.5 * Math.sin(t * (0.7 + i * 0.35)),min:0,max:1});
        const w = 298 - shortening * 25;
        H.fibre(ctx, x + (368 - w) / 2, 293, w, 77, { color: q ? C.coral : type.col });
        if (metabolism) {
          for (let k = 0; k < type.mito; k++) {
            const mx = x + 63 + (k % 4) * 78, my = 389 + Math.floor(k / 4) * 50;
            H.ellipse(ctx, mx, my, 27, 15, C.tealLt);
            H.line(ctx, [[mx - 16, my], [mx - 8, my - 6], [mx, my + 6], [mx + 8, my - 6], [mx + 16, my]], C.tealDk, 2);
          }
        }
        {
          if (metabolism) {
            [
      {id:"label-fuel",text:type.fuel,y:508},
      {id:"label-mitochondria",text:o.labels === false ? 'Mitochondria' : 'Mitochondria*',y:558,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:x + 184,p:P.progress(1),align:'center',...caption})));
          } else {
            [
      {id:"label-speed",text:type.speed,y:404},
      {id:"label-fatigue-resistance",text:'Fatigue resistance',y:468,color:C.textDim},
      {id:"label-fatigue",text:type.fatigue,y:520}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:x + 184,p:P.progress(1),align:'center',...caption})));
          }
        }
      });
      P.leaf(ctx, "label-title", 'label', () => (H.cardName(ctx, o, x + 155, 268, x + 32, 205, type.title, null, q ? C.coral : C.tealLt, i, 3)));
    }); });
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(metabolism ? ['*Icon counts are schematic; they are not density measurements.', 'Hybrid fibres exist; training can change metabolic properties.']
      : ['Simplified categories; hybrid fibres and individual variation exist.', 'Human limb fast fibres: IIa and IIx (not a Type IIb category).']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    });
  }
  K.register('fibreTypes',{draw,types: TYPES.map(a => Object.assign({}, a))});
})();
