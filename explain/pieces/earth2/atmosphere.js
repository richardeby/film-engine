/* EXPLAIN.atmosphere.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'layers'|'temperature'}). Highlights: troposphere, stratosphere,
   mesosphere, thermosphere, exosphere, ozone, temperature.
   Compressed, NONLINEAR altitude bands; approximate variable boundaries.
   Temperature view is qualitative, not a sounding or a numeric temperature
   axis. anchor(name,V) returns a part in screen coordinates. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  const bands = [
    { id: 'exosphere', title: 'Exosphere', range: 'Above ~500–1,000 km', y: 136, h: 94, col: C.indigo },
    { id: 'thermosphere', title: 'Thermosphere', range: '~85 to ~500–1,000 km', y: 230, h: 94, col: C.dusk },
    { id: 'mesosphere', title: 'Mesosphere', range: '~50–85 km', y: 324, h: 94, col: C.blue },
    { id: 'stratosphere', title: 'Stratosphere', range: '~12–50 km', y: 418, h: 94, col: C.tealDk },
    { id: 'troposphere', title: 'Troposphere', range: 'Surface to ~12 km', y: 512, h: 94, col: C.teal },
  ];
  const anchors = { exosphere: [540, 180], thermosphere: [540, 275], mesosphere: [540, 370],
    stratosphere: [540, 460], troposphere: [540, 554], ozone: [325, 466], temperature: [898, 418] };
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const profile = o.mode === 'temperature', left = 80, width = profile ? 425 : 510;
    K.scope(ctx,O.heading,() => (H.heading(ctx, profile ? 'Atmosphere • temperature with height' : 'Atmosphere • five layers', q)));
    bands.forEach((b, i) => K.scope(ctx,{...O.region,id:b.id},() => (H.part(ctx, pr(q.p || bd(q.p)), 4 - i, 5, left + width / 2, b.y + b.h / 2, () => {
      K.box(ctx,{x:left,y:b.y,w:width,h:b.h - 3,fill:F.rgba(H.color(o,b.id,b.col),0.9),radius:14,isolate:false});
      // Symbolic particle density falls with height; positions are seeded.
      const R = F.rng(44 + i);
      for (let k = 0; k < 5 + i * 6; k++) { K.scope(ctx,{...O.region,id:"particle-" + k},() => {
        const x = left + 15 + R() * (width - 30), y = b.y + 12 + R() * 65;
        K.marker(ctx,{x:x + Math.sin(q.t * 0.4 + k) * 2,y,rx:1.8,fill:F.rgba(C.blueLt,0.34),isolate:false,part:O.dot});
      }); }
      if (profile && q.labels) K.scope(ctx,O.text,() => (H.text(ctx, b.title, left + 20, b.y + 55, pr(q.p || bd(q.p)))));
    }))));
    if (!profile) {
      K.scope(ctx,{...O.ref,id:"stratosphere/ozone"},() => (K.box(ctx,{x:110,y:451,w:450,h:30,fill:F.rgba(H.color(o,'ozone',C.blueLt),0.45),radius:15,isolate:false})));
      if (q.labels) K.scope(ctx,O.text,() => (H.text(ctx, 'ozone-rich band', 335, 478, pr(q.p || bd(q.p)), { align: 'center' })));
      K.scope(ctx,{...O.ref,id:"troposphere/cloud"},() => (H.cloud(ctx, 280, 566, 145, 36, pr(q.p || bd(q.p)), q.t, C.blueLt)));
      bands.forEach((b, i) => K.scope(ctx,{...O.region,id:b.id},() => (H.call(ctx, q, { x: 560, y: b.y + 44, lx: 725, ly: b.y + 25,
        text: b.title, sub: b.range, p: pr(F.stagger(pr(q.p || bd(q.p)), 4 - i, 5)), color: H.color(o,b.id,C.tealLt) }))));
    } else {
      // Same compressed altitude transform as the bands. X is qualitative.
      const pts = [[900, 604], [770, 512], [770, 491], [950, 418], [690, 324], [1110, 245]];
      const path = F.poly(pts), e = F.ease.out(pr(q.p || bd(q.p)));
      K.scope(ctx,{...O.route,id:'temperature'},() => (K.path(ctx,{points:F.sub(path, 0, e),stroke:F.rgba(H.color(o,'temperature',C.amber),1),width:7,dash:[]})));
      for (const a of pts) K.marker(ctx,{x:a[0],y:a[1],rx:6,fill:F.rgba(C.amberCore,e),isolate:false,part:O.dot});
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[1110, 245], [1160, 233]], e, { color: C.amber, width: 5 })));
      K.path(ctx,{points:[[625, 606], [1190, 606]],stroke:F.rgba(C.blueLt,0.6),width:2,dash:[],part:O.line});
      {
        K.scope(ctx,O.text,() => (H.text(ctx, 'cooler', 625, 124, pr(q.p || bd(q.p)), { color: C.textDim })));
        K.scope(ctx,O.text,() => (H.text(ctx, 'warmer →', 1010, 124, pr(q.p || bd(q.p)), { color: C.textDim })));
      }
      K.scope(ctx,{...O.ref,id:"Ozone absorbs"},() => (H.call(ctx, q, { x: 920, y: 434, lx: 920, ly: 508, text: 'Ozone absorbs', sub: 'solar UV', color: C.amber })));
    }
    K.scope(ctx,O.note,() => (H.note(ctx, profile ? ['Qualitative profile • height is compressed; x has no numeric scale.',
      'Upper air can be very hot but extremely thin.'] : ['Height compressed • boundaries vary with latitude and solar activity.',
      'Most ozone is in the stratosphere; its rich band is about 15–35 km.'], q)));
    });
  }
  K.register('atmosphere',{ draw, bands, anchor: (name, V = { ox: 0, oy: 0, s: 1 }) => F.pt(anchors[name] || anchors.ozone, V) });
})();
