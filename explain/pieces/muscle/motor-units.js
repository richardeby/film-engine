/* EXPLAIN.motorUnits.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     drive:0..1,highlight:'small'|'medium'|'large'})
   Schematic common excitatory drive; thresholds .12/.46/.78 are arbitrary
   animation controls, NOT measured percentages of effort or force.
   One neuron and all its connected fibres form a unit. Units remain active
   as more are added; example fibre counts 3/5/7 are NOT anatomical counts.
   state(drive) -> three booleans; rate coding and task exceptions not modelled. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const thresholds = [0.12, 0.46, 0.78], ids = ['small', 'medium', 'large'];
  const state = drive => thresholds.map(v => K.number(drive,{min:0,max:1}) >= v);
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t, active = state(o.drive);
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Motor units and recruitment',p:P.progress(o.p)});
    K.text(ctx,{...H.subInk,text:'Rising drive usually recruits smaller motor neurons first',p:K.progress(o.p,{i:1,n:3})});
})));
    P.leaf(ctx, "drive", 'card', () => (H.part(ctx, p, 0, 4, 150, 168, () => {
      H.box(ctx, 48, 146, 400, 22, C.indigo, 11);
      H.box(ctx, 48, 146, Math.max(1, 400 * K.number(o.drive,{min:0,max:1})), 22, C.amber, 11);
      P.leaf(ctx, "label-increasing-neural-drive", 'label', () => (K.text(ctx,{...H.ink,text:'Increasing neural drive',x:495,y:173,p:P.progress(1)})));
    })));
    const rows = [260, 390, 520];
    rows.forEach((y, i) => P.part(ctx, ids[i], 'row', () => (H.part(ctx, p, i + 1, 4, 630, y, () => {
      const on = active[i], hi = K.hot(o.highlight,{id:ids[i],arrays:'map'}), r = 20 + i * 9, col = on ? C.teal : C.tealDk;
      // Axon branches reach every fibre in this illustrative motor unit.
      const n = 3 + i * 2, ax = [[247 + r, y], [510, y], [665, y]];
      H.line(ctx, ax, col, 7);
      for (let k = 0; k < n; k++) {
        const fy = y + (k - (n - 1) / 2) * 13;
        H.line(ctx, [[530, y], [670, fy], [760, fy]], col, 3);
        H.fibre(ctx, 760, fy, 220, 10, { color: hi ? C.coral : col, nuclei: false });
        if (on) {
          const path = F.poly([[530, y], [670, fy], [780, fy]]);
          F.spark(ctx, path, F.mod(t * 0.65 + 0.21, 1.3), 0.2, C.amber, 2, 0.8);
        }
      }
      H.ellipse(ctx, 247, y, r, r, hi ? C.coral : col);
      H.ellipse(ctx, 242, y - 3, r * 0.35, r * 0.35, C.blueLt, 0.8);
      for (let k = 0; k < 5; k++) {
        const a = Math.PI * (0.6 + k * 0.2);
        H.line(ctx, [[247 + Math.cos(a) * r, y + Math.sin(a) * r], [247 + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20)]], col, 4);
      }
      if (on) F.glow(ctx, 247, y, r * 2.2, C.amber, 0.16 + 0.04 * Math.sin(t * 3));
      {
        [
      {id:"label-small-medium-large-i",text:['Small', 'Medium', 'Large'][i],x:48},
      {id:"label",text:on ? 'Active' : 'Waiting',x:1040,color:on ? C.amber : C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,y:y + 12,p:P.progress(1),...caption})));
      }
    }))));
    P.leaf(ctx, "label-motor-neuron", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:247,y:235,lx:320,ly:220,text:'Motor neuron',sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "label-its-muscle-fibres", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:902,y:237,lx:865,ly:220,text:'Its muscle fibres',sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['One motor unit = one motor neuron + all the fibres it supplies.', 'Simplified size principle; counts, spacing and drive are schematic.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    });
  }
  K.register('motorUnits',{draw,state});
})();
