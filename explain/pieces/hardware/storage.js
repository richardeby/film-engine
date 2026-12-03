/* EXPLAIN.storage.draw(ctx,V,{p,t,labels,alpha,highlight,charged:true,media:'both'|'ssd'|'hdd'})
   Highlight: ssd,nand,charge,hdd,platter,head. A single-level-cell NAND
   charge-storage concept is contrasted with a top-down magnetic HDD.
   No universal charge->bit mapping, exact capacity, or mechanical time scale.
   SSD grid stands for cells (not physically separate chips). */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = H.options(options), ssd = o.media !== 'hdd', hdd = o.media !== 'ssd';
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Storage: charge or magnetism', 'Both retain data without power; mechanisms differ')));
    if (ssd) {
      window.EXPLAIN.parts.leaf(ctx, String('ssd'), 'card', () => (H.panel(ctx, o, 'ssd', 60, 155, 540, 365, window.EXPLAIN.parts.progress(o.p), C.indigo, () => {
        window.EXPLAIN.parts.leaf(ctx, "ssd-nand-flash", 'label', () => (H.text(ctx, 'SSD | NAND flash', 330, 205, 1, { align: 'center' })));
      })));
      for (let i = 0; i < 24; i++) { const _partC965 = window.EXPLAIN.parts.begin(ctx, 'nand-cell-'+(i+1), 'cell', undefined, 'ssd'); try {
        const x = 100 + (i % 8) * 59, y = 235 + Math.floor(i / 8) * 43;
        H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 25)), x + 23, y + 16, () => {
          window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 45, 30, C.tealDk, window.EXPLAIN.parts.hot('nand', H.hot(o, 'nand')) ? C.coral : C.tealLt, 6)));
          if ((i * 7) % 5 < 2) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 23, y + 15, 5, C.amber)));
        });
      } finally { window.EXPLAIN.parts.end(_partC965); } }
      window.EXPLAIN.parts.link(ctx, 'charge', 'card', 'ssd', () => (H.panel(ctx, o, 'charge', 140, 395, 380, 90, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 24, 25)), C.tealDk, () => {
        // Enlarged charge-storage layer, insulated from a channel beneath it.
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 406, 330, 16, C.blue, undefined, 5)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 430, 330, 23, C.blueLt, undefined, 5)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 461, 330, 10, C.teal, undefined, 5)));
        if (o.charged !== false) for (let i = 0; i < 9; i++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 184 + i * 36, 442, 5, C.amber)));
      })));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'ssd', () => (H.call(ctx, o, [120, 292], 60, 570, 'NAND cells')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'ssd/charge', () => (H.call(ctx, o, [330, 442], 600, 625, o.charged === false ? 'Less stored charge' : 'Stored charge', undefined, 'left')));
    }
    if (hdd) {
      window.EXPLAIN.parts.leaf(ctx, String('hdd'), 'card', () => (H.panel(ctx, o, 'hdd', 680, 155, 540, 365, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 3)), C.indigo, () => {
        window.EXPLAIN.parts.leaf(ctx, "hdd-magnetic-disk", 'label', () => (H.text(ctx, 'HDD | magnetic disk', 950, 205, 1, { align: 'center' })));
      })));
      window.EXPLAIN.parts.link(ctx, 'platter', 'region', 'hdd', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 3)), 940, 360, () => {
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 140, C.tealDk)));
        for (let r = 50; r <= 130; r += 16) {
          ctx.strokeStyle = window.EXPLAIN.parts.hot('platter', H.hot(o, 'platter')) ? C.coral : F.rgba(C.blueLt, 0.45); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(940, 360, r, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        }
        for (let i = 0; i < 12; i++) {
          const a = o.t * 0.65 + i * F.TAU / 12;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[940 + 55 * Math.cos(a), 360 + 55 * Math.sin(a)], [940 + 135 * Math.cos(a), 360 + 135 * Math.sin(a)]], F.rgba(C.tealLt, 0.18), 2)));
        }
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 32, C.blue))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 11, C.ink)));
      })));
      const angle = -0.45 + Math.sin(o.t * 0.45) * 0.55, hx = 1138 - 170 * Math.cos(angle), hy = 260 - 170 * Math.sin(angle);
      window.EXPLAIN.parts.link(ctx, 'head', 'region', 'hdd', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 3)), 1138, 260, () => {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[1138, 260], [hx, hy]], C.blueLt, 17)));
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 1138, 260, 24, C.blue)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, hx - 10, hy - 8, 20, 16, window.EXPLAIN.parts.hot('head', H.hot(o, 'head')) ? C.coral : C.amber, undefined, 4)));
      })));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'hdd/platter', () => (H.call(ctx, o, [940, 480], 1230, 570, 'Magnetic platter', undefined, 'left')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'hdd/head', () => (H.call(ctx, o, [hx, hy], 1230, 625, 'Read/write head', undefined, 'left')));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified SLC cell; disks move, NAND has no moving parts.')));
    ctx.restore();
  }
  H.register('storage', { draw });
})();
