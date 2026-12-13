/* EXPLAIN.transit.draw(ctx,V,{p,t,labels,alpha,highlight,phase,radiusRatio})
   phase: 0..1 across ONE central transit window; default mod(t/8,1).
   radiusRatio: Rp/Rstar, clamped .02..0.3, default .15. Highlights star,
   planet, dip. Uniform disc, opaque planet, exact circle-overlap flux.
   sample(phase,radiusRatio) returns {separation,flux,depth}; no limb darkening. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const ratio = r => F.clamp(K.number(r,{fallback:0.15}), 0.02, 0.3);
  function sample(phase, radiusRatio) {
    const r = ratio(radiusRatio), separation = (K.number(phase,O.n2) - 0.5) * 3.2, d = Math.abs(separation);
    let area = 0;
    if (d <= 1 - r) area = Math.PI * r * r;
    else if (d < 1 + r) {
      const a = Math.acos(F.clamp((d * d + 1 - r * r) / (2 * d), -1, 1));
      const b = Math.acos(F.clamp((d * d + r * r - 1) / (2 * d * r), -1, 1));
      area = a + r * r * b - 0.5 * Math.sqrt(Math.max(0, (-d + 1 + r) * (d + 1 - r) * (d - 1 + r) * (d + 1 + r)));
    }
    return { separation, flux: 1 - area / Math.PI, depth: r * r };
  }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:1},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const phase = K.number(o.phase,{fallback:F.seg(o.t,1.5,14),min:0,max:1}), r = ratio(o.radiusRatio), s = sample(phase, r);
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Finding planets: transit', 'A planet blocks part of the star’s light')));
    H.item(ctx, o, 0, 3, 360, 310, () => {
      K.scope(ctx,{...O.mark,id:"glow"},() => (F.glow(ctx, 0, 0, 175, C.amber, 0.2)));
      K.marker(ctx,{x:0,y:0,rx:105,fill:F.rgba(C.amberCore,1),isolate:false,part:{...O.ref,id:"star"}}); // uniform surface brightness, as in sample()
      K.path(ctx,{points:[[-185, 0], [185, 0]],stroke:F.rgba(C.blueLt,0.35),width:2,part:{...O.route,id:"track"}});
      // The dark occulting disc keeps its scientific meaning. The shared
      // token rides just below it; its trail is the single input's motion.
      EX.motion.mover(ctx,o.t,{start:1.5,end:14,position:sampleTime=>
        [105*sample(F.seg(sampleTime,1.5,14),r).separation,105*r+18]});
      K.marker(ctx,{x:105 * s.separation,y:0,rx:105 * r,fill:F.rgba(C.ink,1),isolate:false,part:{...O.ref,id:"planet"}});
      if (H.hot(o,'planet')) K.marker(ctx,{x:105 * s.separation,y:0,rx:105 * r + 6,fill:null,isolate:false,stroke:F.rgba(C.coral,1),part:O.ring});
    });
    K.scope(ctx,{...O.ref,id:'star'},() => (H.callout(ctx, o, 'star', 322, 237, 70, 180, 'Star')));
    K.scope(ctx,{...O.ref,id:'planet'},() => (H.callout(ctx, o, 'planet', 360 + 105 * s.separation, 310, 620, 230, 'Planet', 'View toward the star')));
    const depthPercent = (100 * r * r).toFixed(2);
    K.scope(ctx,{...O.ref,id:"Depth ≈ (Rp / Rstar)²"},() => (H.label(ctx, o, 'Depth ≈ (Rp / Rstar)²', 620, 364)));
    K.scope(ctx,O.partlabel5,() => (H.label(ctx, o, 'Central dip: ' + depthPercent + '%', 620, 420, { color: C.amber })));
    const data = Array.from({ length: 241 }, (_, i) => [i / 240, sample(i / 240, r).flux]);
    const q = K.progress(o.p || bd(o.p),{...O.progress,i:2,n:3}), ymin = 1 - r * r * 1.45;
    const map = K.scope(ctx,{...O.ref,id:"chart"},() => (H.chart(ctx, data, [195, 480, 920, 125], [0, 1, ymin, 1.002], H.hot(o,'dip') ? C.coral : C.amber, q)));
    const xy = map(phase, s.flux);
    if (q > 0) { K.path(ctx,{...O.path56,points:[[xy[0], 474], [xy[0], 612]],stroke:F.rgba(C.tealLt,F.ease.out(q))}); K.marker(ctx,{x:xy[0],y:xy[1],rx:7,fill:F.rgba(C.tealLt,1),isolate:false,part:O.circle}); }
    K.scope(ctx,{...O.label,id:"1.00"},() => (H.content(ctx, o, '1.00', 175, map(0, 1)[1] + 12, { align: 'right' })));
    K.scope(ctx,{...O.label,id:"Relative light"},() => (H.content(ctx, o, 'Relative light', 195, 655))); K.scope(ctx,{...O.label,id:"Time →"},() => (H.content(ctx, o, 'Time →', 1115, 655, { align: 'right' })));
    K.scope(ctx,{...O.label,id:"Simplified: central crossing, uniform star; vertical dip scale enlarged."},() => (H.note(ctx, o, 'Simplified: central crossing, uniform star; vertical dip scale enlarged.')));
    });
  }
  K.register('transit',{ draw, sample });
})();
