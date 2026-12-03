/* EXPLAIN.brainstem.draw(ctx,V,{p,t,labels,highlight,alpha})
   highlight:midbrain|pons|medulla. Side schematic: anterior at left.
   anchor(name,V) exposes the three division centres. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const A={midbrain:[610,245],pons:[590,368],medulla:[645,485]};
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[630,185],[630,300],[645,440],[650,590]],C.tealDk,78,H.g(o))));
    window.EXPLAIN.parts.leaf(ctx, 'midbrain', 'mark', () => (H.oval(ctx,610,245,66,66,H.hot(o,'midbrain')?C.coral:C.teal,H.g(o,0,3),H.t(o))));
    window.EXPLAIN.parts.leaf(ctx, 'pons', 'mark', () => (H.oval(ctx,590,368,98,72,H.hot(o,'pons')?C.coral:C.blue,H.g(o,1,3),H.t(o))));
    window.EXPLAIN.parts.leaf(ctx, 'medulla', 'mark', () => (H.oval(ctx,645,485,47,78,H.hot(o,'medulla')?C.coral:C.teal,H.g(o,2,3),H.t(o))));
    for(let i=0;i<7;i++) {const _scopeA761 = window.EXPLAIN.parts.begin(ctx, "fold", 'region', undefined); try {
window.EXPLAIN.parts.link(ctx, "fold", 'edge', "pons", () => (H.line(ctx,[[515,337+i*11],[578,328+i*12],[652,345+i*9]],F.rgba(C.blueLt,0.3),2,H.g(o,i,7))));
} finally { window.EXPLAIN.parts.end(_scopeA761); }
}
    window.EXPLAIN.parts.link(ctx, "label", 'label', "midbrain", () => (H.call(ctx,A.midbrain,80,210,'Midbrain',o,{sub:'Eye and motor control'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "pons", () => (H.call(ctx,A.pons,1190,350,'Pons',o,{side:'left',sub:'Relay; arousal'})));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "medulla", () => (H.call(ctx,A.medulla,80,530,'Medulla',o,{sub:'Breathing; circulation'})));
    window.EXPLAIN.parts.leaf(ctx, "label-spinal-cord", 'label', () => (H.call(ctx,[650,588],1190,575,'Spinal cord',o,{side:'left'})));
    window.EXPLAIN.parts.leaf(ctx, "label-enlarged-side-schematic-selected-roles-overlap-across-regions", 'label', () => (H.note(ctx,'Enlarged side schematic; selected roles overlap across regions.',o)));
    H.end(ctx);
  }
  H.register('brainstem',{draw,anchor:(name,V)=>H.anchor(A[name]||A.pons,V)});
})();
