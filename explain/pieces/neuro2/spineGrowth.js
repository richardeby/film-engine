/* EXPLAIN.spineGrowth.draw(ctx,V,{p,t,labels,highlight,growth,alpha})
   growth:0..1 new candidate spine outgrowth + enlargement (default .7).
   highlight:'new'|'existing'. Schematic structural plasticity, not inevitable
   learning or guaranteed synapse stabilization. Explicit authored state. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const g=F.clamp(H.num(o.growth,0.7));
    const shaft=F.sample([[125,465],[400,480],[710,460],[1130,475]]);
const _scopeA568 = window.EXPLAIN.parts.begin(ctx, "dendritic-shaft", 'region', undefined); try {
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,shaft,C.teal,60,H.g(o))));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,shaft.map(pt=>[pt[0],pt[1]-14]),F.rgba(C.tealLt,0.4),8,H.g(o))));

} finally { window.EXPLAIN.parts.end(_scopeA568); }
    const spines=[{x:280,y:390,r:23,id:'existing'},{x:490,y:360,r:29,id:'existing'},
      {x:770,y:460-g*127,r:3+g*30,id:'new'},{x:1010,y:385,r:25,id:'existing'}];
    spines.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, d.id + '-' + (i + 1), 'region', () => {
      const q=H.g(o,i,4), col=H.hot(o,d.id)?C.coral:C.tealLt;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[d.x,466],[d.x+7,d.y+18],[d.x,d.y]],col,d.id==='new'?5+g*8:13,q)));
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,d.x,d.y,d.r,d.r*0.74,col,q,H.t(o))));
      if(d.id==='existing'||g>0.75) {
        window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,d.x,d.y-51,d.r+9,19,C.blue,q,H.t(o))));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[d.x-9,d.y-27],[d.x+9,d.y-27]],C.blueLt,3,q)));
      }
    }); });
    window.EXPLAIN.parts.link(ctx, "label", 'label', "existing-1", () => (H.call(ctx,[280,390],60,235,'Existing spine',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "new-3", () => (H.call(ctx,[770,460-g*127],1210,235,'Growing spine',o,{side:'left'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "existing-2", () => (H.call(ctx,[490,308],60,135,'Axon bouton',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "dendritic-shaft", () => (H.call(ctx,[625,473],60,593,'Dendritic shaft',o)));
    window.EXPLAIN.parts.leaf(ctx, "label-some-new-spines-stabilize", 'label', () => (H.txt(ctx,'Some new spines stabilize',715,588,o)));
    window.EXPLAIN.parts.leaf(ctx, "label-structural-plasticity-simplified-many-new-spines-also-retract", 'label', () => (H.note(ctx,'Structural plasticity, simplified; many new spines also retract.',o)));
    H.end(ctx);
  }
  H.register('spineGrowth',{draw});
})();
