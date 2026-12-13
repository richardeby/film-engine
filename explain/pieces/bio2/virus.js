/* EXPLAIN.virus.draw(ctx,V,{p,t,labels,highlight,envelope:true,genome:'RNA'|'DNA'}).
   Generic enveloped or non-enveloped virion; conceptual 100 nm body diameter
   (320 px), excluding spikes. A lipid envelope is optional, never universal.
   highlight: envelope|capsid|genome|spikes. scale is a calibrated body/bar pair.
   Capsid is a polygonal section symbol, not an exact icosahedral projection. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const scale = Object.freeze({ bodyNanometres: 100, bodyPixels: 320, barNanometres: 50, barPixels: 160 });
  const P = window.EXPLAIN.parts;
  function envelopeRing(ctx,r,inner,fill,stroke,polygon=false) {
    if(!P.enabled(ctx))return H.oval(ctx,0,0,r,r,fill,stroke);
    P.leaf(ctx,'shell','region',()=>{
      ctx.beginPath();ctx.ellipse(0,0,r,r,0,0,F.TAU);
      if(polygon){ctx.moveTo(inner,0);for(let i=1;i<6;i++)ctx.lineTo(Math.cos(i*F.TAU/6)*inner,Math.sin(i*F.TAU/6)*inner);ctx.closePath();}
      else{ctx.moveTo(inner,0);ctx.ellipse(0,0,inner,inner,0,0,F.TAU);ctx.closePath();}
      ctx.fillStyle=fill;ctx.fill('evenodd');
      ctx.beginPath();ctx.ellipse(0,0,r,r,0,0,F.TAU);ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();
    });
  }
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const envelope = o.envelope !== false, genome = o.genome === 'DNA' ? 'DNA' : 'RNA';
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A virus particle', 'Conceptual cutaway; 100 nm body diameter (excluding spikes)')));
      window.EXPLAIN.parts.leaf(ctx, "virus", 'cell', () => (H.pop(ctx, 615, 377, H.build(o), () => {
        if (envelope) {
          window.EXPLAIN.parts.part(ctx, "envelope", 'region', () => (envelopeRing(ctx,160,149,C.tealDk,C.tealLt)));
          window.EXPLAIN.parts.part(ctx, "membrane", 'region', () => (envelopeRing(ctx,149,114,C.navy,C.teal,true)));
const _scopeA1061 = window.EXPLAIN.parts.begin(ctx, "spikes", 'region', undefined); try {
          for (let i = 0; i < 18; i++) {
            const a = i * F.TAU / 18, ca = Math.cos(a), sa = Math.sin(a);
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[ca * 160, sa * 160], [ca * 186, sa * 186]], C.tealLt, 5)));
            window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, ca * 191, sa * 191, 8, 8, C.tealLt)));
          }

} finally { window.EXPLAIN.parts.end(_scopeA1061); }
        }
const _scopeA1343 = window.EXPLAIN.parts.begin(ctx, "capsid", 'region', undefined); try {
        const radius = envelope ? 114 : 160, pts = [];
        for (let i = 0; i < 6; i++) { const a = i * F.TAU / 6; pts.push([Math.cos(a) * radius, Math.sin(a) * radius]); }
        ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fillStyle = C.blue; window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => {
          if(P.enabled(ctx)){ctx.moveTo(pts[0][0]*.76,pts[0][1]*.76);F.line(ctx,pts.map(([x,y])=>[x*.76,y*.76]));ctx.closePath();ctx.fill('evenodd');ctx.beginPath();F.line(ctx,pts);ctx.closePath();}
          else ctx.fill();
        }); ctx.strokeStyle = C.blueLt; ctx.lineWidth = 7; window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
        for (let i = 0; i < 6; i++) {
          const a = pts[i], b = pts[(i + 1) % 6];
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [a, [a[0] * 0.76, a[1] * 0.76], [b[0] * 0.76, b[1] * 0.76], b], C.blueLt, 2)));
        }

} finally { window.EXPLAIN.parts.end(_scopeA1343); }
const _scopeA1874 = window.EXPLAIN.parts.begin(ctx, "genome", 'region', undefined); try {
        const strand = [];
        for (let i = 0; i <= 45; i++) { const x = -65 + i * 130 / 45; strand.push([x, 27 * Math.sin(i * 0.43) + 7 * Math.sin(o.t * 0.5)]); }
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, strand, C.text, 5)));
        if (genome === 'DNA') {
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, strand.map(([x, y]) => [x, y + 15]), C.tealLt, 4)));
          strand.filter((_, i) => i % 4 === 0).forEach(([x, y], i) => window.EXPLAIN.parts.part(ctx, "base-pair-" + (i + 1), 'group', () => (H.line(ctx, [[x, y], [x, y + 15]], C.tealLt, 2))));
        }

} finally { window.EXPLAIN.parts.end(_scopeA1874); }
        window.EXPLAIN.parts.leaf(ctx, "scale-bar", 'axis', () => (H.scaleBar(ctx, Object.assign({}, o, { p: 1 }), -80, 211, 160, '50 nm')));
      })));
      if (envelope) {
        window.EXPLAIN.parts.link(ctx, "label", 'label', 'virus/' + 'envelope', () => (H.call(ctx, o, 'envelope', 455, 377, 48, 233, 'Lipid envelope', { sub: 'only some viruses' })));
        window.EXPLAIN.parts.link(ctx, "label", 'label', 'virus/' + 'spikes', () => (H.call(ctx, o, 'spikes', 806, 377, 902, 221, 'Surface proteins')));
      } else window.EXPLAIN.parts.link(ctx, "label", 'label', 'virus/' + 'capsid', () => (H.call(ctx, o, 'capsid', 455, 377, 48, 233, 'No envelope')));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'virus/' + 'capsid', () => (H.call(ctx, o, 'capsid', envelope ? 729 : 775, 377, 923, 403, 'Capsid', { sub: 'protein shell' })));
      window.EXPLAIN.parts.link(ctx, "label", 'label', 'virus/' + 'genome', () => (H.call(ctx, o, 'genome', 605, 377, 48, 526, genome + ' genome')));
      window.EXPLAIN.parts.leaf(ctx, "label-viruses-need-host-cells-to-reproduce-sizes-and-structures-vary", 'label', () => (H.note(ctx, o, 'Viruses need host cells to reproduce; sizes and structures vary.')));
    });
  }
  K.register('virus', { draw, scale });
})();
