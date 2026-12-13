/* EXPLAIN.bacterium.draw(ctx,V,{p,t,labels,highlight,plasmid:true}).
   Idealized 2 µm-long rod, body 480 design pixels = 240 px/µm at full build.
   Cutaway shows a wall, membrane, cytoplasm, nucleoid, ribosomes and optional
   plasmid. Not a species identification or universal bacterial envelope.
   highlight: wall|membrane|cytoplasm|dna|ribosomes|plasmid.
   scale = {bodyMicrometres,bodyPixels,barMicrometres,barPixels}. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const scale = Object.freeze({ bodyMicrometres: 2, bodyPixels: 480, barMicrometres: 1, barPixels: 240 });
  const P=window.EXPLAIN.parts;
  function shell(ctx,x,y,w,h,r,inner,fill,stroke){
    if(!P.enabled(ctx))return H.box(ctx,x,y,w,h,fill,stroke,r);
    P.leaf(ctx,'shell','region',()=>{
      ctx.beginPath();F.rrect(ctx,x,y,w,h,r);F.rrect(ctx,...inner);ctx.fillStyle=fill;ctx.fill('evenodd');
      ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();
    });
  }
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A bacterium: a prokaryotic cell', 'Illustrative rod, 2 µm long; a simplified cutaway')));
      window.EXPLAIN.parts.leaf(ctx, "cell", 'cell', () => (H.pop(ctx, 640, 395, H.build(o), () => {
        window.EXPLAIN.parts.part(ctx, "wall", 'region', () => (shell(ctx,-240,-106,480,212,106,[-227,-93,454,186,93],C.teal,C.tealLt)));
        window.EXPLAIN.parts.part(ctx, "membrane", 'region', () => (shell(ctx,-227,-93,454,186,93,[-215,-81,430,162,81],C.tealDk,C.blueLt)));
        window.EXPLAIN.parts.part(ctx, "cytoplasm", 'region', () => (H.box(ctx, -215, -81, 430, 162, C.navy, null, 81)));
const _scopeA1052 = window.EXPLAIN.parts.begin(ctx, "dna", 'region', undefined); try {
        const dna = [];
        for (let i = 0; i <= 64; i++) { const a = i / 64 * F.TAU; dna.push([Math.cos(a) * (92 + 22 * Math.sin(a * 7)), Math.sin(a) * 50]); }
        ctx.beginPath(); F.spline(ctx, dna, true); ctx.strokeStyle = C.blueLt; ctx.lineWidth = 5; window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));

} finally { window.EXPLAIN.parts.end(_scopeA1052); }
        // Fixed placement, tiny deterministic jitter. Dots are enlarged ribosomes.
const _scopeA1413 = window.EXPLAIN.parts.begin(ctx, "ribosomes", 'region', undefined); try {
        const rand = F.rng(240);
        for (let i = 0; i < 36; i++) {
          const x = (rand() - 0.5) * 350, y = (rand() - 0.5) * 122;
          if (Math.abs(x) < 115 && Math.abs(y) < 50) continue;
          window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, x + Math.sin(o.t + i) * 1.5, y, 4, 3, C.tealLt)));
        }
        window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 151, -42, 5, 4, C.tealLt))); // exact callout target

} finally { window.EXPLAIN.parts.end(_scopeA1413); }
        if (o.plasmid !== false) {const _scopeA1802 = window.EXPLAIN.parts.begin(ctx, "plasmid", 'region', undefined); try {

          ctx.beginPath(); ctx.ellipse(143, 38, 25, 15, 0, 0, F.TAU);
          ctx.strokeStyle = C.blueLt; ctx.lineWidth = 4; window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
        
} finally { window.EXPLAIN.parts.end(_scopeA1802); }
}
        window.EXPLAIN.parts.leaf(ctx, "scale-bar", 'axis', () => (H.scaleBar(ctx, Object.assign({}, o, { p: 1 }), -120, 165, 240, '1 µm')));
      })));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'wall', () => (H.call(ctx, o, 'wall', 401, 395, 48, 223, 'Cell wall')));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'membrane', () => (H.call(ctx, o, 'membrane', 418, 421, 48, 435, 'Membrane')));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'cytoplasm', () => (H.call(ctx, o, 'cytoplasm', 465, 439, 48, 588, 'Cytoplasm')));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'dna', () => (H.call(ctx, o, 'dna', 660, 351, 929, 223, 'Nucleoid', { sub: 'DNA; no nucleus' })));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'ribosomes', () => (H.call(ctx, o, 'ribosomes', 791, 353, 929, 408, 'Ribosomes')));
      if (o.plasmid !== false) window.EXPLAIN.parts.link(ctx, "label", 'label', 'cell/' + 'plasmid', () => (H.call(ctx, o, 'plasmid', 783, 448, 929, 565, 'Plasmid', { sub: 'optional DNA ring' })));
      window.EXPLAIN.parts.leaf(ctx, "label-parts-enlarged-envelope-types-vary-colours-are-symbolic", 'label', () => (H.note(ctx, o, 'Parts enlarged; envelope types vary. Colours are symbolic.')));
    });
  }
  K.register('bacterium', { draw, scale });
})();
