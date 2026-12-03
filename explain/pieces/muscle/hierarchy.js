/* EXPLAIN.muscleHierarchy.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     mode:'overview'|'zoom',level:0..4,shorten:0..1,highlight})
   level interpolates all four nested zooms; integer levels are stable views.
   highlight: muscle|fascicle|fibre|myofibril|sarcomere|actin|myosin|z.
   drawLevel(ctx,V,index,o) is an unlabelled reusable anatomical component,
   centred at local 0,0 in a 600x180 box. All sizes symbolic; human skeletal muscle.
   Shortening is filament sliding, not filament shrinking. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.muscleKit;
  const names = ['Muscle', 'Fascicle', 'Fibre', 'Myofibril', 'Sarcomere'];
  const ids = names.map(s => s.toLowerCase());
  function body(ctx, index, o) { return window.EXPLAIN.parts.part(ctx, ['muscle','fascicle','fibre','myofibril','sarcomere'][index], 'region', () => {
    const hi = H.selected(o, ids[index]), col = hi ? C.coral : C.teal;
    if (index === 0) {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -300, -22, 600, 44, C.blueLt, 22)));
      ctx.fillStyle = col; ctx.beginPath();
      F.spline(ctx, [[-260, 0], [-170, -62], [0, -90], [170, -62], [260, 0], [170, 62], [0, 90], [-170, 62]], true); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      for (let i = -2; i <= 2; i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-205, i * 17], [-90, i * 27], [90, i * 27], [205, i * 17]], C.tealLt, 5, 0.5)));
    } else if (index === 1 || index === 2) {
      H.fibre(ctx, -280, 0, 560, index === 1 ? 160 : 120, { color: col, nuclei: index === 2 });
      if (index === 1) for (let j = -2; j <= 2; j++) H.fibre(ctx, -235, j * 25, 470, 18, { color: C.tealLt, nuclei: false });
      if (index === 2) for (let j = -1; j <= 1; j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-220, j * 27], [220, j * 27]], C.tealDk, 12)));
      // Cut end: circles represent fibres in a fascicle, myofibrils in a fibre.
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 248, 0, 33, index === 1 ? 70 : 48, C.tealDk)));
      for (let j = -2; j <= 2; j++) for (let k = -1; k <= 1; k++)
        if (Math.abs(j) + Math.abs(k) < 3) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 248 + k * 17, j * 19, 6, 7, C.tealLt)));
    } else if (index === 3) {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -300, -67, 600, 134, hi ? C.coral : C.tealDk, 24, hi ? 0.22 : 0.5)));
      for (let j = 0; j < 3; j++) H.sarcomere(ctx, -285 + j * 190, 0, 190, 100, { t: H.time(o), highlight: o.highlight });
    } else {
      if (hi) window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -300, -90, 600, 180, C.coral, 24, 0.15)));
      H.sarcomere(ctx, -285, 0, 570, 150, o);
    }
  }); }
  function drawLevel(ctx, V, index, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.part(ctx, H.progress(o), 0, 1, 0, 0, () => body(ctx, Math.round(F.clamp(H.num(index), 0, 4)), o))));
    H.end(ctx);
  }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'From muscle to sarcomere', 'A hierarchy of nested structures', o)));
    if (o.mode !== 'zoom') {
      const pos = [[225, 283, 0.47], [645, 283, 0.46], [1060, 283, 0.48], [870, 474, 0.58], [330, 474, 0.62]];
      pos.forEach((a, i) => { return window.EXPLAIN.parts.part(ctx, ids[i], 'region', () => {
        window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.part(ctx, p, i, 5, a[0], a[1], () => drawLevel(ctx, { ox: a[0], oy: a[1], s: a[2] }, i, Object.assign({}, o, { p: 1, alpha: 1 })))));
        window.EXPLAIN.parts.leaf(ctx, "label-names-i", 'label', () => (H.cardName(ctx, o, a[0], a[1] + (i < 3 ? -25 : 25), a[0] - 120, i < 3 ? 174 : 574,
          names[i], null, H.selected(o, ids[i]) ? C.coral : C.tealLt, i, 5)));
      }); });
      [[[380, 283], [477, 283]], [[795, 283], [885, 283]], [[1100, 340], [1100, 393], [1000, 425]], [[665, 474], [560, 474]]]
        .forEach((pts, i) => window.EXPLAIN.parts.part(ctx, ids[i] + '-to-' + ids[i + 1], 'edge', () => (window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, window.EXPLAIN.parts.progress(F.stagger(p, i + 1, 5)), { color: C.blueLt, width: 3 }))))));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['Fibre = one muscle cell; fascicle = a bundle of fibres.', 'Simplified cutaways and zoom steps; sizes are not to scale.'], o)));
    } else {
      const level = F.clamp(H.num(o.level), 0, 4), lo = Math.floor(level), next = Math.min(4, lo + 1), u = level - lo;
      const innerOptions = Object.assign({}, o, { alpha: 1 });
      // Restrict the existing lens helper to the specimen area, preserving label lanes.
      ctx.save(); ctx.beginPath(); ctx.rect(48, 240, 1184, 280); ctx.clip();
      const base = { ox: 640, oy: 380, s: 1.35, cx: 0, cy: 0 };
      if (u === 0) drawLevel(ctx, base, lo, innerOptions);
      else {
        // FLAT.view centres on 640,360: keep local specimen y=20 in this portal.
        EX.zoom.portal(ctx, 1280, 720, u, {
          V0: F.view(0, -15, 1.35), V1: F.view(0, -4, 4),
          U0: F.view(0, -60, 0.35), U1: F.view(0, -15, 1.35), focusWorld: [0, 0],
          outer: (c, v) => drawLevel(c, v, lo, innerOptions),
          inner: (c, v) => { H.box(c, 48, 240, 1184, 280, C.navy, 0); drawLevel(c, v, next, innerOptions); }, ring: C.tealLt
        });
      }
      ctx.restore();
      if (o.labels !== false) {
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, names[lo] + (u > 0 ? '  →  ' + names[next] : ''), 640, 190, p, { align: 'center', size: 42 })));
        if (lo === 4) {
          const q = H.unit(o.shorten), left = 640 + (-285 + 570 * 0.125 * q) * 1.35;
          window.EXPLAIN.parts.leaf(ctx, "label-z-disc", 'label', () => (H.call(ctx, o, left, 380, 65, 572, 'Z-disc', null, C.blueLt)));
          window.EXPLAIN.parts.leaf(ctx, "label-actin-thin", 'label', () => (H.call(ctx, o, 428, 326, 420, 572, 'Actin (thin)', null, C.tealLt)));
          window.EXPLAIN.parts.leaf(ctx, "label-myosin-thick", 'label', () => (H.call(ctx, o, 715, 380, 865, 572, 'Myosin (thick)', null, C.blueLt)));
        } else window.EXPLAIN.parts.leaf(ctx, "label-5-lo-next", 'label', () => (H.call(ctx, o, 640, 380, 65, 572, names[u < 0.5 ? lo : next], null, C.tealLt)));
      } else if (lo !== 4) {
        window.EXPLAIN.parts.leaf(ctx, "label-5-lo-next", 'label', () => (H.cardName(ctx, o, 640, 380, 65, 572, names[u < 0.5 ? lo : next], null, C.tealLt)));
      }
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, lo === 4 ? ['Z-discs move closer; actin and myosin keep their lengths.', 'Simplified filament sliding; molecular sizes and motion enlarged.']
        : ['Muscle → fascicle → fibre → myofibril → sarcomere', 'Schematic zoom; each level is enlarged independently.'], o)));
    }
    H.end(ctx);
  }
  EX.muscleHierarchy = { draw, drawLevel, names: names.slice() };
  window.EXPLAIN.parts.attach(EX.muscleHierarchy,'muscleHierarchy',2); EX.pieces.muscleHierarchy = EX.muscleHierarchy;
window.EXPLAIN.parts.attach(window.EXPLAIN.muscleHierarchy, 'muscleHierarchy', 3, ['drawLevel']);
})();
