/* EXPLAIN.galvanicCell.draw(ctx,V,{p,t,labels,highlight:'anode'|'cathode'|
   'bridge'|'electrons',alpha}). Zn/Cu Daniell cell during discharge. Electron
   flow through the EXTERNAL wire only; KNO3 bridge sends NO3− left and K+ right.
   Fixed illustrative concentrations/volumes; no cell potential claim. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Galvanic cell · zinc / copper',o)));
    [80,800].forEach((x,i)=>{ return H.scope(ctx, i ? "cathode" : "anode", 'region', () => {
      const p=window.EXPLAIN.parts.progress(H.part(o,i,2));H.leaf(ctx, "box", 'region', () => (H.box(ctx,x,330,400,245,p,C.navy,C.blue)));
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,x+12,395,376,168,p,C.indigo,C.indigo)));
      const hot=H.hot(o,i?'cathode':'anode');
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,x+110,285,75,215,p,hot?C.coral:(i?C.blue:C.tealDk),hot?C.coral:(i?C.blueLt:C.tealLt))));
      {H.leaf(ctx, "text", 'label', () => (H.text(ctx,i?'Cu':'Zn',x+147,465,p,{align:'center',size:40})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,i?'Cu²⁺':'Zn²⁺',x+285,525,p,{align:'center'})));}
      for(let k=0;k<9;k++){ H.scope(ctx, "particle-" + k, 'region', () => {const xx=x+40+(k%4)*90,yy=420+Math.floor(k/4)*55+3*Math.sin(o.t+k);H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,xx,yy,5,p,i?C.blueLt:C.tealLt)));}); }
    }); });
    H.reference(ctx, 'electrons', 'edge', () => (H.flow(ctx,[[227,285],[227,162],[947,162],[947,285]],o,'electrons')));
    H.leaf(ctx, "box", 'region', () => (H.box(ctx,563,133,156,58,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.ink,C.amber)));
    H.leaf(ctx, "load", 'label', () => (H.text(ctx,'load',641,175,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));
    H.reference(ctx, 'electrons', 'label', () => (H.call(ctx,o,430,162,360,115,'e⁻ → external wire',undefined,'right','electrons')));
    // The salt bridge terminates in each liquid. It carries ions, never electrons.
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[425,448],[425,307],[845,307],[845,448]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.dusk,43)));
    H.reference(ctx, 'bridge', 'edge', () => (H.line(ctx,[[425,448],[425,307],[845,307],[845,448]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),H.hot(o,'bridge')?C.coral:C.blueLt,3)));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[615,307],[450,307],[450,423]],window.EXPLAIN.parts.progress(H.part(o,1,3)),C.tealLt,3)));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[670,307],[820,307],[820,423]],window.EXPLAIN.parts.progress(H.part(o,1,3)),C.blueLt,3)));
    {H.leaf(ctx, "NO₃⁻", 'label', () => (H.text(ctx,'NO₃⁻',535,368,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));H.leaf(ctx, "K⁺", 'label', () => (H.text(ctx,'K⁺',730,368,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));}
    H.reference(ctx, 'bridge', 'label', () => (H.call(ctx,o,640,307,550,242,'salt bridge',undefined,'right','bridge')));
    {H.leaf(ctx, "anode (−) · oxidation", 'label', () => ((o.labels && H.text(ctx,'anode (−) · oxidation',72,618,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))))));H.leaf(ctx, "cathode (+) · reduction", 'label', () => ((o.labels && H.text(ctx,'cathode (+) · reduction',777,618,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))))));H.leaf(ctx, "Zn → Zn²⁺ + 2e⁻", 'label', () => (H.text(ctx,'Zn → Zn²⁺ + 2e⁻',72,674,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.leaf(ctx, "Cu²⁺ + 2e⁻ → Cu", 'label', () => (H.text(ctx,'Cu²⁺ + 2e⁻ → Cu',777,674,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
  });}K.register('galvanicCell',{draw});
})();
