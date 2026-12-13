/* EXPLAIN.waterHole.draw(ctx,V,{p,t,alpha,labels,highlight,frequency})
   frequency optional GHz cursor clamped 1.30..1.85. Highlight H,OH,band.
   Reusable radio-band diagram; x(ghz) maps physical frequency to local px.
   OH marks ~1.612,1.665,1.667,1.720 GHz; close pair deliberately merged by
   normal pixel scale, not spread apart. No invented noise/power curve. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const LINES = [{ id: 'H', f: 1.4204 }, { id: 'OH', f: 1.6122 }, { id: 'OH', f: 1.6654 }, { id: 'OH', f: 1.6674 }, { id: 'OH', f: 1.7205 }];
  const x = ghz => 170 + (ghz - 1.30) / 0.55 * 940;
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'The radio “water hole”', 'A historically proposed SETI search band')));
    H.item(ctx, o, 0, 2, 0, 0, () => {
      K.scope(ctx,{...O.ref,id:'band'},() => (K.box(ctx,{x:x(1.4204),y:290,w:x(1.7205) - x(1.4204),h:205,fill:F.rgba(H.hot(o,'band') ? C.coral : C.teal,0.28),radius:22,isolate:false})));
      K.path(ctx,{points:[[170, 495], [1110, 495]],stroke:F.rgba(C.blueLt,1),part:O.line});
      LINES.forEach(d => K.scope(ctx,{...O.region,id:d.id},() => (K.path(ctx,{points:[[x(d.f), 310], [x(d.f), 495]],stroke:F.rgba(H.hot(o,d.id) ? C.coral : C.amber,1),width:4}))));
      if (Number.isFinite(o.frequency)) {
        const xx = x(F.clamp(o.frequency, 1.3, 1.85)); K.path(ctx,{points:[[xx, 285], [xx, 502]],stroke:F.rgba(C.coral,1),part:O.line});
        K.marker(ctx,{x:xx,y:285,rx:6,fill:F.rgba(C.coral,1),isolate:false,part:O.circle});
      }
    });
    K.scope(ctx,{...O.ref,id:'H'},() => (H.callout(ctx, o, 'H', x(1.4204), 317, 120, 200, 'Hydrogen (H)', 'About 1.42 GHz')));
    K.scope(ctx,{...O.ref,id:'OH'},() => (H.callout(ctx, o, 'OH', x(1.6674), 317, 790, 200, 'Hydroxyl (OH)', 'Lines to ~1.72 GHz')));
    K.scope(ctx,{...O.label,id:"~1.42–1.72 GHz"},() => (H.content(ctx, o, '~1.42–1.72 GHz', 670, 406, { size: 44, align: 'center', color: C.tealLt })));
    [1.3, 1.4, 1.5, 1.6, 1.7, 1.8].forEach(v => { return K.scope(ctx,{...O.region,id:"frequency-" + v},() => {
      K.path(ctx,{points:[[x(v), 495], [x(v), 505]],stroke:F.rgba(C.blueLt,pr(o.p || bd(o.p))),width:2});
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, v.toFixed(1), x(v), 550, { align: 'center' })));
    }); });
    K.scope(ctx,{...O.label,id:"Frequency (GHz) →"},() => (H.content(ctx, o, 'Frequency (GHz) →', 640, 615, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"H + OH suggests “water”; no water or life detection implied."},() => (H.note(ctx, o, 'H + OH suggests “water”; no water or life detection implied.')));
    });
  }
  K.register('waterHole',{ draw, x, LINES });
})();
