/* EXPLAIN.periodicTable.draw(ctx, V, {elements, selected:8, group, period,
   p:1, t:0, labels:true, highlight: atomicNumber, focus:false, zoom:0..1, alpha})
   Defaults to EXPLAIN.chemElements, loaded from elements.js by the manifest.
   An explicit elements array replaces that default, including an empty array.
   Each supplied element: {z, symbol, name, category}. Positions are computed.
   position(z), validate(elements), categories. Empty cells visibly stay blank.
   The main table uses group-3 placeholders and detached 57–71 / 89–103 rows.
   Only overview cell numbers use microtype. zoom enlarges a three-group,
   three-period region around selected; names appear at >=28 px in that region.
   region:{groupStart:1..16,periodStart:1..5} overrides the region origin. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  const categories = {
    alkali: { label: 'Alkali metal', color: C.tealDk },
    alkaline: { label: 'Alkaline earth', color: C.teal },
    transition: { label: 'Transition metal', color: C.blue },
    postTransition: { label: 'Post-transition', color: C.dusk },
    metalloid: { label: 'Metalloid', color: F.mixHex(C.teal, C.blue, 0.5) },
    nonmetal: { label: 'Other nonmetal', color: C.tealLt },
    halogen: { label: 'Halogen', color: C.amber },
    noble: { label: 'Noble gas', color: C.blueLt },
    lanthanide: { label: 'Lanthanide', color: F.mixHex(C.teal, C.indigo, 0.3) },
    actinide: { label: 'Actinide', color: F.mixHex(C.blue, C.indigo, 0.3) },
    unknown: { label: 'Unspecified', color: C.indigo },
  };
  function position(z) {
    if (!Number.isInteger(z) || z < 1 || z > 118) return null;
    if (z <= 2) return { period: 1, group: z === 1 ? 1 : 18, row: 1, col: z === 1 ? 1 : 18 };
    if (z <= 10) { const k = z - 2, g = k <= 2 ? k : k + 10; return { period: 2, group: g, row: 2, col: g }; }
    if (z <= 18) { const k = z - 10, g = k <= 2 ? k : k + 10; return { period: 3, group: g, row: 3, col: g }; }
    if (z <= 36) return { period: 4, group: z - 18, row: 4, col: z - 18 };
    if (z <= 54) return { period: 5, group: z - 36, row: 5, col: z - 36 };
    const period = z <= 86 ? 6 : 7, k = z - (period === 6 ? 54 : 86);
    if (k <= 2) return { period, group: k, row: period, col: k };
    if (k <= 17) return { period, group: null, row: period + 2, col: k + 1 };
    return { period, group: k - 14, row: period, col: k - 14 };
  }
  function validate(elements) {
    if (!Array.isArray(elements)) return { valid: false, complete: false, errors: ['elements must be an array'] };
    const errors = [], seen = new Set();
    for (const e of elements) {
      if (!e || !position(e.z) || typeof e.symbol !== 'string' || typeof e.name !== 'string') { errors.push('Invalid element record'); continue; }
      if (seen.has(e.z)) errors.push('Duplicate atomic number ' + e.z); seen.add(e.z);
      if (!K.has(categories, e.category)) errors.push('Unknown category for Z=' + e.z);
    }
    return { valid: errors.length === 0, complete: errors.length === 0 && seen.size === 118, count: seen.size, errors };
  }
  const cellAt = z => { const q = position(z); return { x: 67 + (q.col - 1) * 64, y: q.row <= 7 ? 165 + (q.row - 1) * 50 : 541 + (q.row - 8) * 54, q }; };
  function regionFor(o = {}) {
    const selected = position(o.selected || o.highlight || 20), region = o.region || {};
    const g = Number.isInteger(o.group) ? o.group : selected && selected.group || 2;
    return { groupStart: Math.round(F.clamp(K.finite(region.groupStart, g - 1), 1, 16)),
      periodStart: Math.round(F.clamp(K.finite(region.periodStart, (selected ? selected.period : 4) - 1), 1, 5)) };
  }
  function zoomRegion(ctx, o, byZ, zoom) {
    const region = regionFor(o), selected = o.selected || o.highlight || 20, chosen = byZ[selected], phase = F.ease.inOut(zoom);
    ctx.save(); ctx.beginPath(); ctx.rect(70, 185, 755, 422); if(!EX.parts.enabled(ctx)) ctx.clip();
    for (let z = 1; z <= 118; z++) { const _partToken1 = window.EXPLAIN.parts.begin(ctx, 'cell-' + z, 'cell'); try {
      const a = cellAt(z), q = a.q;
      if (q.group === null || q.group < region.groupStart || q.group > region.groupStart + 2 || q.period < region.periodStart || q.period > region.periodStart + 2) continue;
      const targetX = 90 + (q.group - region.groupStart) * 236, targetY = 205 + (q.period - region.periodStart) * 130;
      const x = F.lerp(a.x, targetX, phase), y = F.lerp(a.y, targetY, phase), w = F.lerp(60, 216, phase), h = F.lerp(48, 112, phase);
      const e = byZ[z], cat = e && categories[e.category], p = window.EXPLAIN.parts.progress(K.stage(o, q.period - region.periodStart, 3));
      const textColor = e && ['nonmetal', 'halogen', 'noble'].includes(e.category) ? C.ink : C.text;
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, x, y, w, h, p, cat ? cat.color : C.indigo)));
      if (z === selected || q.group === o.group) { ctx.strokeStyle = F.rgba(C.coral, F.ease.out(p)); ctx.lineWidth = z === selected ? 5 : 2.5; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 14); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
      if (phase > 0.8) {
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, z, x + 12, y + 32, p, { size: 28, color: textColor, shadow: false })));
        if (e) {
          window.EXPLAIN.parts.leaf(ctx, "label-e-symbol", 'label', () => (K.label(ctx, e.symbol, x + w / 2, y + 58, p, { size: 48, color: textColor, align: 'center', shadow: false })));
          window.EXPLAIN.parts.leaf(ctx, "label-e-name", 'label', () => (K.label(ctx, e.name, x + w / 2, y + 100, p, { size: 28, color: textColor, align: 'center', shadow: false })));
        } else if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-no-record", 'label', () => (K.label(ctx, 'No record', x + w / 2, y + 78, p, { size: 28, align: 'center', color: C.textDim })));
      }
    } finally { window.EXPLAIN.parts.end(_partToken1); } }
    ctx.restore();
    {
      for (let g = 0; g < 3; g++) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Group ' + (region.groupStart + g), 198 + g * 236, 165, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28, align: 'center', color: C.textDim })));
      window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Periods ' + region.periodStart + '–' + (region.periodStart + 2), 90, 641, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28 })));
      if (o.labels !== false || chosen) window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, 865, 205, 355, 372, window.EXPLAIN.parts.progress(K.stage(o)), C.navy)));
      if (o.labels !== false || chosen) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Selected · Z = ' + selected, 890, 252, window.EXPLAIN.parts.progress(K.stage(o)), { size: 32, color: C.coral })));
      if (chosen) {
        window.EXPLAIN.parts.leaf(ctx, "label-chosen-symbol", 'label', () => (K.label(ctx, chosen.symbol, 1042, 352, window.EXPLAIN.parts.progress(K.stage(o)), { size: 72, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-chosen-name", 'label', () => (K.label(ctx, chosen.name, 1042, 410, window.EXPLAIN.parts.progress(K.stage(o)), { size: 32, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-categories-chosen-category-label", 'label', () => (K.label(ctx, categories[chosen.category].label, 1042, 461, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28, align: 'center', color: C.textDim })));
      } else if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-no-selected-record", 'label', () => (K.label(ctx, 'No selected record', 890, 345, window.EXPLAIN.parts.progress(K.stage(o)), { size: 32 })));
      const q = position(selected);
      if (q && (o.labels !== false || chosen)) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Period ' + q.period + (q.group ? ' · group ' + q.group : ''), 890, 528, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28 })));
    }
  }
  function draw(ctx, V, o = {}) {
    if (!K.enter(ctx, V, o)) return;
    const elements = o.elements === undefined ? EX.chemElements : o.elements, result = validate(elements), byZ = {};
    if (!result.valid) { window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, 'Invalid element records', o))); window.EXPLAIN.parts.leaf(ctx, "label-each-record-needs-z-symbol-name-and-a-supported-category", 'label', () => (K.note(ctx, 'Each record needs Z, symbol, name and a supported category.', o))); ctx.restore(); return result; }
    elements.forEach(e => { byZ[e.z] = e; });
    const chosen = byZ[o.selected || o.highlight || 8];
    const zoom = F.clamp(K.finite(o.zoom));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, zoom > 0 ? 'Periodic table · highlighted group region' : o.focus ? 'Periodic table · element detail' : result.complete ? 'Periodic table · all 118 elements' : 'Periodic table · selected records', o)));
    if (zoom > 0) zoomRegion(ctx, o, byZ, zoom);
    else if (o.focus && chosen) {
      const category = categories[chosen.category] || categories.unknown, pos = position(chosen.z);
      const textColor = ['nonmetal', 'halogen', 'noble'].includes(chosen.category) ? C.ink : C.text;
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, 80, 170, 340, 370, window.EXPLAIN.parts.progress(K.stage(o)), category.color)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-chosen-z", 'label', () => (K.label(ctx, chosen.z, 112, 230, window.EXPLAIN.parts.progress(K.stage(o)), { size: 48, color: textColor })));
        window.EXPLAIN.parts.leaf(ctx, "label-chosen-symbol", 'label', () => (K.label(ctx, chosen.symbol, 250, 380, window.EXPLAIN.parts.progress(K.stage(o)), { size: 112, color: textColor, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-chosen-name", 'label', () => (K.label(ctx, chosen.name, 250, 465, window.EXPLAIN.parts.progress(K.stage(o)), { align: 'center', color: textColor })));
      }
      if (o.labels !== false) {
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Atomic number · ' + chosen.z, 620, 225, window.EXPLAIN.parts.progress(K.stage(o)))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, chosen.z + ' protons', 620, 280, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.textDim })));
        window.EXPLAIN.parts.leaf(ctx, "label-category-label", 'label', () => (K.label(ctx, category.label, 620, 400, window.EXPLAIN.parts.progress(K.stage(o)))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Period ' + pos.period + (pos.group ? ' · group ' + pos.group : ' · detached row'), 620, 455, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.textDim })));
      }
    } else {
      for (let z = 1; z <= 118; z++) { const _partToken29 = window.EXPLAIN.parts.begin(ctx, 'cell-' + z, 'cell'); try {
        const { x, y, q } = cellAt(z), e = byZ[z], cat = e && categories[e.category], p = window.EXPLAIN.parts.progress(K.stage(o, z - 1, 118));
        const textColor = e && ['nonmetal', 'halogen', 'noble'].includes(e.category) ? C.ink : C.text;
        const hit = window.EXPLAIN.parts.hot(null, o.highlight === z) || o.selected === z || (o.group !== undefined && q.group === o.group) || (o.period !== undefined && q.period === o.period);
        window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, x, y, 60, 48, p, cat ? cat.color : C.indigo)));
        if (hit) { ctx.strokeStyle = F.rgba(C.coral, (0.75 + 0.15 * Math.sin(K.time(o) * 2)) * F.ease.out(p)); ctx.lineWidth = 3; ctx.beginPath(); F.rrect(ctx, x, y, 60, 48, 8); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
         {
          window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, z, x + 4, y + 11, p, { size: 10, micro: true, color: cat ? textColor : C.textDim, shadow: false })));
          if (e) {
            window.EXPLAIN.parts.leaf(ctx, "label-e-symbol", 'label', () => (K.label(ctx, e.symbol, x + 30, y + 39, p, { size: 28, align: 'center', color: textColor, shadow: false })));
          }
        }
      } finally { window.EXPLAIN.parts.end(_partToken29); } }
       {
        for (let g = 1; g <= 18; g++) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, g, 97 + (g - 1) * 64, 153, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28, align: 'center', color: C.textDim })));
        for (let r = 1; r <= 7; r++) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, r, 37, 199 + (r - 1) * 50, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, '57–71', 197, 442, window.EXPLAIN.parts.progress(K.stage(o)), { size: 10, micro: true })));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, '89–103', 194, 492, window.EXPLAIN.parts.progress(K.stage(o)), { size: 10, micro: true })));
        window.EXPLAIN.parts.leaf(ctx, "label-lanthanides", 'label', () => (K.label(ctx, 'Lanthanides', 65, 573, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28 })));
        window.EXPLAIN.parts.leaf(ctx, "label-actinides", 'label', () => (K.label(ctx, 'Actinides', 65, 627, window.EXPLAIN.parts.progress(K.stage(o)), { size: 28 })));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, chosen ? chosen.z + ' · ' + chosen.symbol + ' · ' + chosen.name : result.count + ' element records', 226, 116, window.EXPLAIN.parts.progress(K.stage(o)))));
      }
    }
    window.EXPLAIN.parts.leaf(ctx, "label-group-3-placeholders-detached-rows-within-periods-6-and-7", 'label', () => (K.note(ctx, 'Group-3 placeholders · detached rows within periods 6 and 7.', o)));
    ctx.restore(); return result;
  }
  K.publish('periodicTable', { draw, position, validate, categories, regionFor });
})();
