/* EXPLAIN.cpu.draw(ctx, V, {p,t,labels,alpha,highlight,detail:'package'|'core',cores:1..4})
   Highlight: core0..core3, l1, l2, l3, alu, control, registers.
   Example CPU: private split L1, private L2, shared L3. Not a silicon floorplan.
   Core detail is one representative core, not an exhaustive execution engine. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = H.options(options), detail = o.detail === 'core', n = H.int(o.cores, 1, 4, 4);
    H.begin(ctx, V, o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, detail ? 'Inside one CPU core' : 'Inside a CPU', detail ? 'ALU = arithmetic and logic unit' : 'Example: private L1 / L2, shared L3')));
    window.EXPLAIN.parts.leaf(ctx, String('package'), 'card', () => (H.panel(ctx, o, 'package', 320, 145, 640, 455, window.EXPLAIN.parts.progress(o.p), C.indigo, () => H.pins(ctx, 320, 145, 640, 455, 24))));
    if (!detail) {
      for (let i = 0; i < n; i++) { const _partC906 = window.EXPLAIN.parts.begin(ctx, 'core'+i, 'card', undefined, 'package'); try {
        const x = 350 + (i % 2) * 300, y = 175 + Math.floor(i / 2) * 160;
        const q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, n + 1));
        window.EXPLAIN.parts.leaf(ctx, String('core' + i), 'card', () => (H.panel(ctx, o, 'core' + i, x, y, 280, 140, q, C.tealDk, () => {
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Core ' + (i + 1), x + 140, y + 48, 1, { align: 'center' })));
          ['L1', 'L2'].forEach((s, k) => { const _partC1234 = window.EXPLAIN.parts.begin(ctx, s.toLowerCase(), 'card', undefined); try {
            window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 20 + k * 130, y + 72, 110, 50, k ? C.blue : C.teal, window.EXPLAIN.parts.hot(s.toLowerCase(), H.hot(o, s.toLowerCase())) ? C.coral : undefined, 10)));
            window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, x + 75 + k * 130, y + 110, 1, { align: 'center' })));
          } finally { window.EXPLAIN.parts.end(_partC1234); } });
          window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 80, y + 130], [x + 80, y + 140]], o, true, i / 4)));
        })));
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 140, y + 140], [x + 140, 520]], Object.assign({}, o, { p: q }), window.EXPLAIN.parts.hot('l3', H.hot(o, 'l3')) > 0, i / 4)));
      } finally { window.EXPLAIN.parts.end(_partC906); } }
      window.EXPLAIN.parts.link(ctx, 'l3', 'card', 'package', () => (H.panel(ctx, o, 'l3', 350, 520, 580, 55, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), n, n + 1)), C.blue, () => {
        window.EXPLAIN.parts.leaf(ctx, "l3-cache", 'label', () => (H.text(ctx, 'L3 cache', 640, 560, 1, { align: 'center' })));
      })));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package', () => (H.call(ctx, o, [350, 205], 50, 215, 'CPU cores')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package', () => (H.call(ctx, o, [370, 270], 50, 405, 'L1 + L2', 'per core')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package/l3', () => (H.call(ctx, o, [930, 548], 1230, 440, 'Shared L3', undefined, 'left')));
    } else {
      const blocks = [
        ['control', 355, 190, 245, 135, 'Control', C.tealDk],
        ['alu', 665, 190, 245, 135, 'ALU', C.blue],
        ['registers', 355, 375, 555, 70, 'Registers', C.teal],
        ['l1', 355, 490, 555, 65, 'L1 instruction | L1 data', C.blue],
      ];
      window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[600, 255], [665, 255]], o, true)));
      window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[790, 325], [790, 375]], o, true, 0.3)));
      window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[478, 375], [478, 325]], o, true, 0.6)));
      window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 490], [640, 445]], o, window.EXPLAIN.parts.hot('l1', H.hot(o, 'l1')) > 0, 0.8)));
      blocks.forEach(([id, x, y, w, h, label, col], i) => window.EXPLAIN.parts.link(ctx, id, 'card', 'package', () => (window.EXPLAIN.parts.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 4)), col, () => {
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, label, x + w / 2, y + h / 2 + 13, 1, { align: 'center' })));
        if (id === 'registers') for (let j = 0; j < 12; j++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 25 + j * 46, y + 58, 2, C.blueLt)));
      }))))));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package/control', () => (H.call(ctx, o, [355, 255], 50, 230, 'Control unit')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package/registers', () => (H.call(ctx, o, [355, 410], 50, 425, 'Registers')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package/alu', () => (H.call(ctx, o, [910, 250], 1230, 220, 'ALU', 'operations', 'left')));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'package/l1', () => (H.call(ctx, o, [910, 525], 1230, 510, 'L1 caches', undefined, 'left')));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified architecture; cache sharing and core designs vary.')));
    ctx.restore();
  }
  H.register('cpu', { draw });
})();
