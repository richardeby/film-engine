/* EXPLAIN.ph.draw(ctx,V,{value:7,p:1,t:0,labels:true,highlight:'acid'|'base',
   examples:[{label,ph}], alpha}). Aqueous 0–14 teaching scale at ~25 °C.
   data(value) returns pH,pOH and relative activities, not ion concentrations.
   Ion glyph numbers are qualitative; neither species disappears. H+ shorthand
   for hydrated protons. Defaults are approximate everyday examples. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  const examples = [{ label: 'Lemon juice ≈ 2', ph: 2 }, { label: 'Coffee ≈ 5', ph: 5 },
    { label: 'Pure water ≈ 7', ph: 7 }, { label: 'Baking soda ≈ 8.3', ph: 8.3 }, { label: 'Soapy water ≈ 10', ph: 10 }];
  function data(value = 7) {
    const ph = F.clamp(K.finite(value, 7), 0, 14);
    return { ph, pOH: 14 - ph, hydrogenActivity: Math.pow(10, -ph), hydroxideActivity: Math.pow(10, ph - 14) };
  }
  function draw(ctx, V, o = {}) {
    const clock = K.progress(o) * 16, target = data(o.value).ph;
    // Two equal pH steps each deliver a tenfold change; p remains the clock.
    const origin = target <= 12 ? target + 2 : target - 2, direction = target <= 12 ? -1 : 1;
    o = Object.assign({}, o, { p: 1, t: 0 });
    if (!K.enter(ctx, V, o)) return;
    const d = data(target), p = K.progress(o), sx = v => 100 + v / 14 * 1080;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, 'pH · acidity and basicity', o)));
     {
      window.EXPLAIN.parts.leaf(ctx, "label-acidic", 'label', () => (K.label(ctx, 'Acidic', 100, 115, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.coral })));
      window.EXPLAIN.parts.leaf(ctx, "label-neutral", 'label', () => (K.label(ctx, 'Neutral', 640, 115, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.tealLt, align: 'center' })));
      window.EXPLAIN.parts.leaf(ctx, "label-basic", 'label', () => (K.label(ctx, 'Basic', 1180, 115, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.blueLt, align: 'right' })));
    }
    for (let i = 0; i < 14; i++) { const _partToken5 = window.EXPLAIN.parts.begin(ctx, 'ph-band-' + i, 'card'); try {
      const color = i < 7 ? F.mixHex(C.coral, C.teal, i / 7) : F.mixHex(C.teal, C.blue, (i - 7) / 7);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, sx(i), 185, 1080 / 14 - 2, 32, window.EXPLAIN.parts.progress(K.stage(o, i, 14)), color)));
    } finally { window.EXPLAIN.parts.end(_partToken5); } }
    for (let i = 0; i <= 14; i++)  window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, i, sx(i), 166, window.EXPLAIN.parts.progress(K.stage(o, i, 15)), { size: 36, align: 'center' })));
    ctx.strokeStyle = F.rgba(C.amber, p); ctx.lineWidth = 3;
    // The retained selection outline stays at the requested final sample.
    ctx.beginPath(); F.rrect(ctx, sx(target) - 10, 180, 20, 42, 7); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
    const requested = Array.isArray(o.examples) ? o.examples.slice(0, 5) : examples;
    // Numbers sit above the bar; example guides descend through clear corridors.
    const baselines = [310, 365, 420, 475, 310], shifts = [0, 0, -35, 0, 35];
    requested.forEach((ex, i) => { return window.EXPLAIN.parts.part(ctx, String(ex.id==null?'example-'+(i+1):ex.id), 'group', () => {
      if (o.labels === false || !ex || !Number.isFinite(ex.ph) || typeof ex.label !== 'string') return;
      const x = sx(F.clamp(ex.ph, 0, 14)), y = baselines[i];
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x, 228], [x, y - 40]], C.blueLt, 2, F.ease.out(window.EXPLAIN.parts.progress(K.stage(o, i, 5))))));
      window.EXPLAIN.parts.leaf(ctx, "label-ex-label", 'label', () => (K.label(ctx, ex.label, F.clamp(x + shifts[i], 225, 1055), y, window.EXPLAIN.parts.progress(K.stage(o, i, 5)), { size: 36, align: 'center' })));
    }); });
    // Small comparison inset below the example leaders. Equal charges at neutrality.
    const acidic = d.ph < 7, basic = d.ph > 7;
    const hp = target < 7 ? 7 : target > 7 ? 2 : 4, oh = target > 7 ? 7 : target < 7 ? 2 : 4;
    window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, 440, 515, 440, 100, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), C.navy)));
    for (let species = 0; species < 2; species++) { const _partToken14 = window.EXPLAIN.parts.begin(ctx, species?'hydroxide':'hydronium', 'group'); try {
      const count = species === 0 ? hp : oh;
      for (let j = 0; j < count; j++) { const _partToken16 = window.EXPLAIN.parts.begin(ctx, 'ion-' + j, 'group'); try {
        const x = 465 + j * 57, y = 540 + species * 48;
        const b = window.EXPLAIN.parts.progress(K.stage(o, j, count)), col = species === 0 ? C.coral : C.blueLt;
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x, y, 20 * F.ease.back(b), col, 0.22 * F.ease.out(b))));
         window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, species === 0 ? 'H⁺' : 'OH⁻', x, y + 8, b, { size: 36, align: 'center', color: col })));
      } finally { window.EXPLAIN.parts.end(_partToken16); } }
    } finally { window.EXPLAIN.parts.end(_partToken14); } }
    if (window.EXPLAIN.parts.hot(null, o.highlight === 'acid') || window.EXPLAIN.parts.hot(null, o.highlight === 'base')) { const y = window.EXPLAIN.parts.hot(null, o.highlight === 'acid') ? 540 : 588; window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[450, y + 23], [864, y + 23]], C.amber, 3, p))); }
    if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'pH ' + Math.round(d.ph * 100) / 100 + ' · ' + (acidic ? 'more H⁺' : basic ? 'more OH⁻' : 'equal H⁺ and OH⁻'), 640, 651, window.EXPLAIN.parts.progress(K.stage(o)), { align: 'center', color: C.amber })));
    if (o.labels !== false) {
      window.EXPLAIN.parts.leaf(ctx, "label-1-step-10", 'label', () => (K.label(ctx, '1 step = 10×', 930, 550, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 36 })));
      window.EXPLAIN.parts.leaf(ctx, "label-h-activity", 'label', () => {
        K.label(ctx, 'H⁺ activity', 930, 594, 1, { size: 36, color: C.textDim });
        // Each comparison starts from its own unit activity. The existing
        // tenfold fact stays readable while this numeric result counts up.
        const growth = clock < 8 ? F.smooth(F.seg(clock, 6.2, 7.2)) * (1 - F.smooth(F.seg(clock, 7.3, 8)))
          : F.smooth(F.seg(clock, 12.2, 13.2));
        EX.kit.text(ctx, { text: (direction < 0 ? Math.round(1 + 9 * growth) : EX.kit.format(1 - .9 * growth, { digits: 1 })) + '×',
          x: 1050, y: 638, size: 36, align: 'center', color: C.amber, enter: 'none' });
      });
    }
    if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-25-c-examples-vary-ion-counts-qualitative-h-is-hydrated", 'label', () => (K.label(ctx, '≈25 °C · examples vary · ion counts qualitative · H⁺ is hydrated.', 48, 692, window.EXPLAIN.parts.progress(K.stage(o, 2, 3)), { size: 36, color: C.textDim })));
    for (let i = 0; i < 2; i++) {
      const start = 2 + i * 6, from = origin + direction * i, to = from + direction;
      EX.motion.mover(ctx, clock, { start, end: start + 2.4, path: [[sx(from), 201], [sx(to), 201]] });
      EX.motion.arrival(ctx, F.seg(clock, start + 2.4, start + 2.7), [sx(to) - 16, 180, 32, 42]);
      EX.motion.mover(ctx, clock, { start: start + 2.7, end: start + 4.2,
        path: [[sx(to), 242], [1180, 242], [1180, 502], [1050, 502]], label: direction < 0 ? '10×' : '1/10' });
      EX.motion.arrival(ctx, F.seg(clock, start + 4.2, start + 4.5), [918, 515, 290, 92]);
    }
    ctx.restore(); return d;
  }
  K.publish('ph', { draw, data, examples });
})();
