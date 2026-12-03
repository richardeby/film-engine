/* EXPLAIN.boot.draw(ctx,V,{p,t,labels,alpha,highlight,firmware:'uefi'|'bios',step,stepDuration:2})
   step:0..3 overrides time. Time progresses once then holds at user space.
   Highlight: firmware,bootloader,kernel,userspace. phase(o) -> integer step.
   A typical PC boot chain, with distinct UEFI and legacy BIOS captions.
   Conceptual order, not an exact boot log, timing or universal OS procedure. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  const phase = (o = {}) => Number.isFinite(o.step) ? H.int(o.step, 0, 3)
    : H.int(Math.floor(Math.max(0, H.num(o.t)) / Math.max(0.1, H.num(o.stepDuration, 2))), 0, 3);
  function draw(ctx, V, options = {}) {
    const o = H.options(options), step = phase(o), bios = o.firmware === 'bios';
    const ids = ['firmware', 'bootloader', 'kernel', 'userspace'], names = [bios ? 'Legacy BIOS' : 'UEFI', 'Bootloader', 'Kernel', 'User space'];
    const lines = [['Hardware', 'setup'], ['Load the', 'OS kernel'], ['Drivers +', 'memory'], ['Services', 'and apps']];
    const descriptions = bios ? [
      'Firmware initializes hardware and starts boot-sector code.',
      'Boot code leads to a loader that loads the kernel.',
      'The kernel takes control and initializes the operating system.',
      'The system starts user-space services and applications.',
    ] : [
      'Firmware initializes hardware and selects an EFI program.',
      'An OS loader loads the kernel and hands over control.',
      'The kernel takes control and initializes the operating system.',
      'The system starts user-space services and applications.',
    ];
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Boot: passing control forward', bios ? 'Legacy BIOS path | boot-sector stages collapsed' : 'Typical UEFI path | an OS loader is an EFI program')));
    for (let i = 0; i < 4; i++) { const _partC1880 = window.EXPLAIN.parts.begin(ctx, ids[i], 'card', undefined); try {
      const x = 50 + i * 310, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 4));
      window.EXPLAIN.parts.leaf(ctx, String(ids[i]), 'card', () => (H.panel(ctx, o, ids[i], x, 275, 250, 215, q, i <= step ? C.tealDk : C.indigo, () => {
        for (let j = 0; j < 6; j++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 32 + j * 36, 465, 3, C.blueLt)));
        {
          window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, names[i], x + 125, 325, 1, { align: 'center', color: i === step ? C.amberCore : C.text })));
          lines[i].forEach((s, j) => window.EXPLAIN.parts.part(ctx, 'row-'+(j+1), 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.text(ctx, s, x + 125, 390 + j * 45, 1, { align: 'center', color: C.textDim })))))));
        }
      })));
      if (i < 3) {
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x + 263, 375], [x + 292, 375]], window.EXPLAIN.parts.progress(q), { color: i < step ? C.amber : C.blueLt, width: 3, head: 8 })));
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 263, 375], [x + 292, 375]], Object.assign({}, o, { p: q }), i === step - 1, i / 3)));
      }
    } finally { window.EXPLAIN.parts.end(_partC1880); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [175 + step * 310, 275], 60 + step * 310, 210, 'Control now', undefined, 'right', C.coral)));
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, descriptions[step], 640, 585, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified PC sequence; boot paths and firmware details vary.')));
    ctx.restore(); return { step, firmware: bios ? 'bios' : 'uefi' };
  }
  H.register('boot', { draw, phase });
})();
