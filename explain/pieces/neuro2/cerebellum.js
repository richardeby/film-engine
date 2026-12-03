/* EXPLAIN.cerebellum.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:'cerebellum'. Lateral position plus enlarged folia detail.
   Roles are selected contributions, not functions exclusive to this region. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    H.brain(ctx,o,{ox:90,oy:210,s:440});
    window.EXPLAIN.parts.leaf(ctx, 'cerebellum', 'mark', () => (H.oval(ctx,446,500,73,49,H.hot(o,'cerebellum')?C.coral:C.blue,H.g(o),H.t(o))));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[492,473],[665,325]],C.blueLt,2,H.p(o),[7,7])));
const _scopeA558 = window.EXPLAIN.parts.begin(ctx, "detail", 'region', undefined); try {
    window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,865,350,205,133,C.blue,H.g(o,1,3),H.t(o))));
    ctx.save(); ctx.beginPath(); ctx.ellipse(865,350,203,131,0,0,F.TAU); ctx.clip();
    for(let i=0;i<11;i++) {const _scopeA728 = window.EXPLAIN.parts.begin(ctx, 'folium-' + (i + 1), 'region', undefined); try {

      const y=235+i*23;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,F.sample([[655,y+24],[850,y],[1074,y+23]]),C.tealDk,5,H.g(o,i,11))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,F.sample([[655,y+19],[850,y-5],[1074,y+18]]),F.rgba(C.blueLt,0.3),2,H.g(o,i,11))));
    
} finally { window.EXPLAIN.parts.end(_scopeA728); }
}
    ctx.restore();

} finally { window.EXPLAIN.parts.end(_scopeA558); }
    window.EXPLAIN.parts.link(ctx, "label", 'label', "cerebellum", () => (H.call(ctx,[446,500],70,595,'Cerebellum',o)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "detail", () => (H.call(ctx,[960,326],1200,180,'Folia: fine folds',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-coordination-and-balance", 'label', () => (H.txt(ctx,'Coordination and balance',665,555,o)));
    window.EXPLAIN.parts.leaf(ctx, "label-error-based-motor-learning", 'label', () => (H.txt(ctx,'Error-based motor learning',665,602,o)));
    window.EXPLAIN.parts.leaf(ctx, "label-selected-roles-lateral-view-and-enlarged-detail-not-to-scale", 'label', () => (H.note(ctx,'Selected roles; lateral view and enlarged detail, not to scale.',o)));
    H.end(ctx);
  }
  H.register('cerebellum',{draw});
})();
