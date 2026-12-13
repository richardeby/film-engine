/* [astro2] EXPLAIN.cmb.draw(ctx,V,{p,t,alpha,labels,title,highlight,
     mode:'spectrum'|'sky', temperature:2.725, fluctuationMicroK:100}).
   highlight: spectrum | warm | cool. The sky is synthetic and time-independent;
   only its reveal and callout accents animate. No measured sky data implied.
   .planckNu(frequencyGHz,temperature) -> SI spectral radiance per Hz per sr;
   .peakGHz(T); .field(lon,lat) -> a bounded illustrative spherical field.
   Spectrum height normalized to its own peak; axes explicitly use B_nu. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  const peakGHz = (T = 2.725) => 58.7892576 * K.number(T,O.n3);
  function planckNu(frequencyGHz, temperature = 2.725) {
    const nu = K.number(frequencyGHz,O.n4) * 1e9, T = K.number(temperature,O.n3);
    if (nu === 0) return 0;
    const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, x = h * nu / (k * T);
    return x > 700 ? 0 : 2 * h * nu * nu * nu / (c * c * Math.expm1(x));
  }
  function field(lon, lat) {
    const x = Math.cos(lat) * Math.cos(lon), y = Math.cos(lat) * Math.sin(lon), z = Math.sin(lat);
    return (Math.sin(9 * x + 4 * z) * Math.cos(7 * y - 2 * z) + 0.5 * Math.sin(19 * z + 6 * y) * Math.cos(11 * x)) / 1.5;
  }
  function spectrum(ctx, s) {
    const T = K.number(s.temperature,O.n3), peak = peakGHz(T), max = Math.ceil(peak * 3.6 / 100) * 100;
    const norm = planckNu(peak, T), points = [];
    for (let i = 0; i <= 160; i++) { const nu = max * i / 160; points.push([nu, planckNu(nu, T) / norm]); }
    const cmbTemperature = Math.abs(T - 2.725) < 1e-9;
    K.scope(ctx,O.heading,() => (A.title(ctx, s, cmbTemperature ? 'Cosmic microwave background' : 'Thermal radiation: blackbody spectrum', cmbTemperature ? 'A nearly perfect thermal spectrum' : 'Planck spectrum at the selected temperature')));
    const xy = K.scope(ctx,{...O.ref,id:"chart"},() => (A.chart(ctx, s, {x: 120, y: 216, w: 630, h: 320, xmax: max, ymax: 1.15,
      xTicks: [0, max / 3, 2 * max / 3, max].map(v => Math.round(v)), yTicks: [0, 1],
      xLabel: 'Frequency (GHz)', yLabel: 'Relative intensity Bν',
      series: [{id:"spectrum",points, color: K.hot(s.highlight,{id:'spectrum',arrays:'map'}) ? C.coral : C.amber}]})));
    const q = xy(peak, 1);
    // One frequency sample climbs the existing spectrum, then returns its peak
    // frequency to the readout. The curve and fixed peak value stay visible.
    // not yet in EXPLAIN.motion: Planck-curve sampling and peak itinerary.
    const approach=points.filter(p=>p[0]<peak).map(p=>xy(...p));approach.push(q);
    EX.motion.mover(ctx,s.clock,{start:1.3,end:8.8,path:approach});
    EX.motion.arrival(ctx,F.seg(s.clock,8.8,9.5),{x:q[0],y:q[1],r:28});
    EX.motion.mover(ctx,s.clock,{start:8.8,end:9.5,point:q,echoes:0});
    EX.motion.mover(ctx,s.clock,{start:9.5,end:14,path:[q,[q[0],365],[990,365]],
      label:s.labels?`${Math.round(peak)} GHz`:undefined,size:36});
    EX.motion.arrival(ctx,F.seg(s.clock,14,14.5),{x:990,y:365,r:28});
    K.scope(ctx,{...O.region,id:"peak"},() => (A.pop(ctx, q[0], q[1], K.progress(s.p || bd(s.p),{...O.progress,i:1,n:2}), () => { F.glow(ctx, q[0], q[1], 28, C.amber, 0.35); K.marker(ctx,{...O.disk,x:q[0],y:q[1],rx:5,ry:5,fill:C.amberCore,part:O.ellipse}); })));
    K.scope(ctx,O.callout,() => (A.callout(ctx, s, `≈${T.toFixed(1)} K`, 'Blackbody spectrum', q[0], q[1], 830, 267, {color: C.amber})));
    K.scope(ctx,O.callout,() => (A.callout(ctx, s, `Peak ≈${Math.round(peak)} GHz`, 'For intensity per Hz', ...xy(peak * 1.9, planckNu(peak * 1.9, T) / norm), 830, 447, {color: C.coral, i: 1, n: 2})));
    K.scope(ctx,{...O.label,id:"Planck-law curve; normalized height, not observed data."},() => (A.note(ctx, s, 'Planck-law curve; normalized height, not observed data.')));
  }
  function sky(ctx, s) {
    const amplitude = K.number(s.fluctuationMicroK,O.n5), rx = 385, ry = 183, cx = 454, cy = 365;
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'CMB: tiny temperature fluctuations', 'Typical fractional variations: ΔT/T ~ 10⁻⁵')));
    K.scope(ctx,{...O.region,id:"sky"},() => (A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,n:3}), () => {
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, F.TAU); ctx.clip();
      for (let iy = 0; iy < 30; iy++) for (let ix = 0; ix < 62; ix++) { K.scope(ctx,{...O.region,id:"detail-" + ix},() => {
        const yy = -1 + (iy + 0.5) * 2 / 30, xx = -1 + (ix + 0.5) * 2 / 62;
        const lat = Math.asin(F.clamp(yy, -1, 1)), lon = F.clamp(xx / Math.max(0.05, Math.sqrt(1 - yy * yy)), -1, 1) * Math.PI;
        const v = field(lon, lat), color = v < 0 ? F.mixHex(C.navy, C.blueLt, -v) : F.mixHex(C.navy, C.coral, v);
        ctx.fillStyle = color; ctx.fillRect(cx - rx + ix * rx * 2 / 62, cy - ry + iy * ry * 2 / 30, rx * 2 / 62 + 1, ry * 2 / 30 + 1);
      }); }
      ctx.restore(); K.marker(ctx,{...O.disk,x:cx,y:cy,rx,ry,fill:null,stroke:C.blueLt,width:2,part:O.ellipse});
      // Anchors selected from the SAME field, so warm/cool callouts match the cells.
      for (const sign of [-1, 1]) {
        let best = {v: 0, x: cx, y: cy};
        for (let iy = 4; iy < 26; iy++) for (let ix = 6; ix < 56; ix++) {
          const yy = -1 + (iy + 0.5) * 2 / 30, xx = -1 + (ix + 0.5) * 2 / 62;
          if (xx * xx + yy * yy > 0.8) continue;
          const v = field(Math.PI * xx / Math.sqrt(1 - yy * yy), Math.asin(yy));
          if (sign * v > sign * best.v) best = {v, x: cx + rx * xx, y: cy + ry * yy};
        }
        K.scope(ctx,O.callout,() => (A.callout(ctx, s, sign > 0 ? 'Warmer' : 'Cooler', sign > 0 ? 'Above the mean' : 'Below the mean', best.x, best.y, 895, sign > 0 ? 255 : 430,
          {color: sign > 0 ? C.coral : C.blueLt, i: sign > 0 ? 1 : 2, n: 3})));
        if (K.hot(s.highlight,{id:sign > 0 ? 'warm' : 'cool',arrays:'map'})) K.marker(ctx,{...O.disk,x:best.x,y:best.y,rx:18 + 2 * Math.sin(s.t * 2),ry:18 + 2 * Math.sin(s.t * 2),fill:null,stroke:C.amber,part:O.ellipse});
      }
    })));
    K.scope(ctx,{...O.region,id:"temperature-key"},() => (A.pop(ctx, 454, 584, K.progress(s.p || bd(s.p),{...O.progress,i:2,n:3}), () => {
      for (let i = 0; i < 80; i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const v = i / 79 * 2 - 1;
        ctx.fillStyle = v < 0 ? F.mixHex(C.navy, C.blueLt, -v) : F.mixHex(C.navy, C.coral, v);
        ctx.fillRect(154 + i * 7.5, 574, 8, 20);
      }); }
    })));
    K.scope(ctx,O.text,() => (A.content(ctx, s, `−${amplitude} μK`, 154, 636, {align: 'center'})));
    K.scope(ctx,{...O.label,id:"0"},() => (A.content(ctx, s, '0', 454, 636, {align: 'center'})));
    K.scope(ctx,O.text,() => (A.content(ctx, s, `+${amplitude} μK`, 754, 636, {align: 'center'})));
    K.scope(ctx,{...O.label,id:"Synthetic sky pattern; contrast greatly exaggerated."},() => (A.note(ctx, s, 'Synthetic sky pattern; contrast greatly exaggerated.')));
  }
  function draw(ctx, V, o = {}) { const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    // This page supplies build progress, not elapsed time, as its mechanism clock.
    if(s.mode !== 'sky'){s.clock=16*K.number(o.p,{fallback:1,min:0,max:1});s.p=1;s.t=16;}
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{s.mode === 'sky' ? sky(ctx, s) : spectrum(ctx, s);}); }
  K.register('cmb',{draw, planckNu, peakGHz, field});
})();
