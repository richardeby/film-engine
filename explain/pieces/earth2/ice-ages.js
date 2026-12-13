/* EXPLAIN.iceAges.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'record'|'orbits'}). Highlights: ice, cycles, eccentricity, obliquity,
   precession. Record is a qualitative schematic, NOT digitized ice-core data.
   It pairs ancient air bubbles (CO2) with ice isotopes (local temperature
   proxy). Orbits are independent exaggerated mechanisms, not an ephemeris. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  function orbit(ctx, cx, p, t, kind, o) { return K.scope(ctx,{...O.region,id:kind},() => {
    const cy = 338, color = H.color(o,kind,C.tealLt);
    K.scope(ctx,{...O.region,id:"orbit"},() => (H.part(ctx, p, ['eccentricity', 'obliquity', 'precession'].indexOf(kind), 3, cx, cy, () => {
      if (kind === 'eccentricity') {
        const e = 0.25 + 0.18 * Math.sin(t * 0.4), a = 138, b = a * Math.sqrt(1 - e * e), f = a * e;
        ctx.strokeStyle = F.rgba(color, 0.9); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx, cy, a, b * 0.55, 0, 0, F.TAU); ctx.stroke();
        F.glow(ctx, cx - f, cy, 50, C.amber, 0.45); K.marker(ctx,{x:cx - f,y:cy,rx:16,fill:F.rgba(C.amber,1),isolate:false,part:O.dot});
        // Static orbital position; t varies eccentricity only, not an orbital speed model.
        K.marker(ctx,{x:cx + a,y:cy,rx:20,fill:F.rgba(C.blue,1),isolate:false,part:O.dot}); K.marker(ctx,{x:cx + a - 5,y:cy - 5,rx:6,fill:F.rgba(C.tealLt,1),isolate:false,part:O.dot});
      } else {
        K.marker(ctx,{x:cx,y:cy,rx:67,fill:F.rgba(C.blue,1),isolate:false,part:O.dot}); K.marker(ctx,{x:cx - 18,y:cy,rx:24,ry:48,fill:F.rgba(C.teal,0.8),isolate:false,rotation:-0.3,part:{...O.shape,id:"ellipse"}});
        K.path(ctx,{points:[[cx, cy - 114], [cx, cy + 114]],stroke:F.rgba(C.blueLt,0.4),width:2,dash:[7, 8],part:O.line});
        const angle = kind === 'obliquity' ? (23.3 + 1.2 * Math.sin(t * 0.5)) * Math.PI / 180 : 23.4 * Math.PI / 180;
        const ph = kind === 'precession' ? t * 0.55 : 0;
        const dx = Math.sin(angle) * 104 * (kind === 'precession' ? Math.cos(ph) : 1), dy = Math.cos(angle) * 104;
        K.path(ctx,{points:[[cx - dx, cy + dy], [cx + dx, cy - dy]],stroke:F.rgba(color,1),width:6,dash:[],part:O.line});
        if (kind === 'precession') {
          ctx.strokeStyle = F.rgba(C.blueLt, 0.7); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(cx, cy - dy, 42, 15, 0, 0, F.TAU); ctx.stroke();
          K.marker(ctx,{x:cx + 42 * Math.cos(ph),y:cy - dy + 15 * Math.sin(ph),rx:6,fill:F.rgba(C.coral,1),isolate:false,part:O.dot});
        }
      }
    })));
  }); }
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    if (o.mode === 'orbits') {
      K.scope(ctx,O.heading,() => (H.heading(ctx, 'Milankovitch cycles • changing sunlight patterns', q)));
      const names = ['eccentricity', 'obliquity', 'precession'], centers = [240, 640, 1040];
      names.forEach((id, i) => K.scope(ctx,{...O.region,id:["eccentricity","obliquity","precession"][i]},() => (orbit(ctx, centers[i], pr(q.p || bd(q.p)), q.t, id, o))));
      ['Orbit shape', 'Axis tilt', 'Axis wobble'].forEach((s, i) => K.scope(ctx,{...O.region,id:["eccentricity","obliquity","precession"][i]},() => (H.cardName(ctx, q, { x: centers[i] + 32, y: 260,
        lx: centers[i] - 140, ly: 160, text: s, color: H.color(o,names[i],C.tealLt) }))));
      if (q.labels) {
        ['Eccentricity', 'Obliquity', 'Climatic precession'].forEach((s, i) => K.scope(ctx,{...O.region,id:["eccentricity","obliquity","precession"][i]},() => (H.text(ctx, s, centers[i], 495, pr(q.p || bd(q.p)), { align: 'center' }))));
        ['~100,000 years', '~41,000 years', '~19,000–23,000 yr'].forEach((s, i) => K.scope(ctx,{...O.region,id:["eccentricity","obliquity","precession"][i]},() => (H.text(ctx, s, centers[i], 545, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim }))));
        K.scope(ctx,O.text,() => (H.text(ctx, 'Axis wobble: ~26,000 yr', 1040, 593, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
      }
      K.scope(ctx,O.note,() => (H.note(ctx, ['Exaggerated geometry • precession combines axis and orbit changes.',
        'Season / latitude matter; ice and greenhouse gases amplify change.'], q)));
    } else {
      K.scope(ctx,O.heading,() => (H.heading(ctx, 'Ice ages • an 800,000-year perspective', q)));
      K.scope(ctx,{...O.region,id:"ice"},() => (H.part(ctx, pr(q.p || bd(q.p)), 0, 3, 171, 347, () => {
        K.scope(ctx,{...O.ref,id:'ice'},() => (K.box(ctx,{x:102,y:208,w:138,h:355,fill:F.rgba(H.color(o,'ice',C.blue),0.8),radius:45,isolate:false})));
        for (let i = 0; i < 16; i++) K.path(ctx,{points:[[110, 228 + i * 20], [232, 235 + i * 20]],stroke:F.rgba(C.blueLt,0.35),width:2,dash:[],part:{...O.region,id:"detail-" + i}});
        const R = F.rng(882);
        for (let i = 0; i < 23; i++) { K.scope(ctx,{...O.region,id:"particle-" + i},() => {
          const x = 122 + R() * 95, y = 245 + R() * 290;
          K.marker(ctx,{x,y,rx:4 + R() * 4,fill:F.rgba(C.blueLt,0.8),isolate:false,part:O.dot}); K.marker(ctx,{x,y,rx:2,fill:F.rgba(C.ink,0.9),isolate:false,part:O.dot});
        }); }
      })));
      K.scope(ctx,{...O.ref,id:"Ancient air"},() => (H.call(ctx, q, { x: 180, y: 315, lx: 60, ly: 139, text: 'Ancient air', sub: 'Bubbles hold CO₂' })));
      // Irregular illustrative cycles. No ages of individual peaks are claimed.
      const points = [[0, 0.5]];
      const bounds = [0, 95, 190, 305, 405, 500, 610, 705, 800];
      for (let i = 1; i < bounds.length; i++) {
        const a = bounds[i - 1], b = bounds[i]; points.push([a + (b - a) * 0.78, 0.1 + (i % 3) * 0.04], [b, 0.82 + (i % 2) * 0.13]);
      }
      EXPLAIN.earthChart.draw(ctx, null, { p: pr(q.p || bd(q.p)), labels: q.labels, highlight: o.highlight,
        box: [470, 265, 690, 245], xDomain: [0, 800], yDomain: [0, 1],
        xTicks: [[0, '800'], [400, '400'], [800, '0']], yTicks: [[0.1, 'Colder'], [0.9, 'Warmer']],
        series: [{ id: 'cycles', points, color: C.tealLt }] });
      {
        K.scope(ctx,O.text,() => ((q.labels && H.text(ctx, 'Qualitative glacial cycles • schematic', 470, 219, pr(q.p || bd(q.p)), { color: C.textDim }))));
        K.scope(ctx,O.text,() => (H.text(ctx, 'Thousands of years before 1950', 815, 601, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
      }
      K.scope(ctx,O.note,() => (H.note(ctx, ['Ice isotopes infer Antarctic temperature; bubbles preserve past air.',
        'Typical glacial/interglacial CO₂: ~180–280 ppm • not a data trace.'], q)));
    }
    });
  }
  K.register('iceAges',{ draw });
})();
