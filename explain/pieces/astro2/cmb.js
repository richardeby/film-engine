/* [astro2] EXPLAIN.cmb.draw(ctx,V,{p,t,alpha,labels,title,highlight,
     mode:'spectrum'|'sky', temperature:2.725, fluctuationMicroK:100}).
   highlight: spectrum | warm | cool. The sky is synthetic and time-independent;
   only its reveal and callout accents animate. No measured sky data implied.
   .planckNu(frequencyGHz,temperature) -> SI spectral radiance per Hz per sr;
   .peakGHz(T); .field(lon,lat) -> a bounded illustrative spherical field.
   Spectrum height normalized to its own peak; axes explicitly use B_nu. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  const peakGHz = (T = 2.725) => 58.7892576 * A.num(T, 2.725, 0.1, 20);
  function planckNu(frequencyGHz, temperature = 2.725) {
    const nu = A.num(frequencyGHz, 0, 0, 1e6) * 1e9, T = A.num(temperature, 2.725, 0.1, 20);
    if (nu === 0) return 0;
    const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, x = h * nu / (k * T);
    return x > 700 ? 0 : 2 * h * nu * nu * nu / (c * c * Math.expm1(x));
  }
  function field(lon, lat) {
    const x = Math.cos(lat) * Math.cos(lon), y = Math.cos(lat) * Math.sin(lon), z = Math.sin(lat);
    return (Math.sin(9 * x + 4 * z) * Math.cos(7 * y - 2 * z) + 0.5 * Math.sin(19 * z + 6 * y) * Math.cos(11 * x)) / 1.5;
  }
  function spectrum(ctx, s) {
    const T = A.num(s.temperature, 2.725, 0.1, 20), peak = peakGHz(T), max = Math.ceil(peak * 3.6 / 100) * 100;
    const norm = planckNu(peak, T), points = [];
    for (let i = 0; i <= 160; i++) { const nu = max * i / 160; points.push([nu, planckNu(nu, T) / norm]); }
    const cmbTemperature = Math.abs(T - 2.725) < 1e-9;
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, cmbTemperature ? 'Cosmic microwave background' : 'Thermal radiation: blackbody spectrum', cmbTemperature ? 'A nearly perfect thermal spectrum' : 'Planck spectrum at the selected temperature')));
    const xy = A.reference(ctx, "chart", 'region', () => (A.chart(ctx, s, {x: 120, y: 216, w: 630, h: 320, xmax: max, ymax: 1.15,
      xTicks: [0, max / 3, 2 * max / 3, max].map(v => Math.round(v)), yTicks: [0, 1],
      xLabel: 'Frequency (GHz)', yLabel: 'Relative intensity Bν',
      series: [{id:"spectrum",points, color: A.light(s, 'spectrum') ? C.coral : C.amber}]})));
    const q = xy(peak, 1);
    A.scope(ctx, "peak", 'region', () => (A.pop(ctx, q[0], q[1], window.EXPLAIN.parts.progress(A.build(s, 1, 2)), () => { A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, q[0], q[1], 28, C.amber, 0.35))); A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, q[0], q[1], 5, 5, C.amberCore))); })));
    A.reference(ctx, "callout", 'label', () => (A.callout(ctx, s, `≈${T.toFixed(1)} K`, 'Blackbody spectrum', q[0], q[1], 830, 267, {color: C.amber})));
    A.reference(ctx, "callout", 'label', () => (A.callout(ctx, s, `Peak ≈${Math.round(peak)} GHz`, 'For intensity per Hz', ...xy(peak * 1.9, planckNu(peak * 1.9, T) / norm), 830, 447, {color: C.coral, i: 1, n: 2})));
    A.leaf(ctx, "Planck-law curve; normalized height, not observed data.", 'label', () => (A.note(ctx, s, 'Planck-law curve; normalized height, not observed data.')));
  }
  function sky(ctx, s) {
    const amplitude = A.num(s.fluctuationMicroK, 100, 1, 1000), rx = 385, ry = 183, cx = 454, cy = 365;
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'CMB: tiny temperature fluctuations', 'Typical fractional variations: ΔT/T ~ 10⁻⁵')));
    A.scope(ctx, "sky", 'region', () => (A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 0, 3)), () => {
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, F.TAU); ctx.clip();
      for (let iy = 0; iy < 30; iy++) for (let ix = 0; ix < 62; ix++) { A.scope(ctx, "detail-" + ix, 'region', () => {
        const yy = -1 + (iy + 0.5) * 2 / 30, xx = -1 + (ix + 0.5) * 2 / 62;
        const lat = Math.asin(F.clamp(yy, -1, 1)), lon = F.clamp(xx / Math.max(0.05, Math.sqrt(1 - yy * yy)), -1, 1) * Math.PI;
        const v = field(lon, lat), color = v < 0 ? F.mixHex(C.navy, C.blueLt, -v) : F.mixHex(C.navy, C.coral, v);
        ctx.fillStyle = color; A.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(cx - rx + ix * rx * 2 / 62, cy - ry + iy * ry * 2 / 30, rx * 2 / 62 + 1, ry * 2 / 30 + 1)));
      }); }
      ctx.restore(); A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, cx, cy, rx, ry, null, C.blueLt, 2)));
      // Anchors selected from the SAME field, so warm/cool callouts match the cells.
      for (const sign of [-1, 1]) {
        let best = {v: 0, x: cx, y: cy};
        for (let iy = 4; iy < 26; iy++) for (let ix = 6; ix < 56; ix++) {
          const yy = -1 + (iy + 0.5) * 2 / 30, xx = -1 + (ix + 0.5) * 2 / 62;
          if (xx * xx + yy * yy > 0.8) continue;
          const v = field(Math.PI * xx / Math.sqrt(1 - yy * yy), Math.asin(yy));
          if (sign * v > sign * best.v) best = {v, x: cx + rx * xx, y: cy + ry * yy};
        }
        A.reference(ctx, "callout", 'label', () => (A.callout(ctx, s, sign > 0 ? 'Warmer' : 'Cooler', sign > 0 ? 'Above the mean' : 'Below the mean', best.x, best.y, 895, sign > 0 ? 255 : 430,
          {color: sign > 0 ? C.coral : C.blueLt, i: sign > 0 ? 1 : 2, n: 3})));
        if (A.light(s, sign > 0 ? 'warm' : 'cool')) A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, best.x, best.y, 18 + 2 * Math.sin(s.t * 2), 18 + 2 * Math.sin(s.t * 2), null, C.amber, 3)));
      }
    })));
    A.scope(ctx, "temperature-key", 'region', () => (A.pop(ctx, 454, 584, window.EXPLAIN.parts.progress(A.build(s, 2, 3)), () => {
      for (let i = 0; i < 80; i++) { A.scope(ctx, "detail-" + i, 'region', () => {
        const v = i / 79 * 2 - 1;
        ctx.fillStyle = v < 0 ? F.mixHex(C.navy, C.blueLt, -v) : F.mixHex(C.navy, C.coral, v);
        A.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(154 + i * 7.5, 574, 8, 20)));
      }); }
    })));
    A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, `−${amplitude} μK`, 154, 636, {align: 'center'})));
    A.leaf(ctx, "0", 'label', () => (A.content(ctx, s, '0', 454, 636, {align: 'center'})));
    A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, `+${amplitude} μK`, 754, 636, {align: 'center'})));
    A.leaf(ctx, "Synthetic sky pattern; contrast greatly exaggerated.", 'label', () => (A.note(ctx, s, 'Synthetic sky pattern; contrast greatly exaggerated.')));
  }
  function draw(ctx, V, o = {}) { A.stage(ctx, V, o, s => s.mode === 'sky' ? sky(ctx, s) : spectrum(ctx, s)); }
  EX.cmb = {draw, planckNu, peakGHz, field}; EX.parts.attach(EX.cmb, "cmb"); EX.pieces.cmb = EX.cmb;
})();
