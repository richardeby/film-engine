/* EXPLAIN.boot.draw(ctx,V,{p,t,labels,alpha,highlight,firmware:'uefi'|'bios',step,stepDuration:2})
   step:0..3 overrides time. Time progresses once then holds at user space.
   Highlight: firmware,bootloader,kernel,userspace. phase(o) -> integer step.
   A typical PC boot chain, with distinct UEFI and legacy BIOS captions.
   Conceptual order, not an exact boot log, timing or universal OS procedure. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  const phase = (o = {}) => Number.isFinite(o.step) ? Math.round(K.number(o.step,{min:0,max:3}))
    : Math.round(K.number(Math.floor(Math.max(0, K.number(o.t)) / Math.max(0.1, K.number(o.stepDuration,{fallback:2}))),{min:0,max:3}));
  function draw(ctx, V, options = {}) {
    const o = K.state(options), step = phase(o), bios = o.firmware === 'bios';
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
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Boot: passing control forward', bios ? 'Legacy BIOS path | boot-sector stages collapsed' : 'Typical UEFI path | an OS loader is an EFI program')));
    for (let i = 0; i < 4; i++) { const _partC1880 = P.begin(ctx, ids[i], 'card', undefined); try {
      const x = 50 + i * 310, q = K.progress(P.progress(o.p),{i,n:4,spread:.45});
      P.leaf(ctx, String(ids[i]), 'card', () => (H.panel(ctx, o, ids[i], x, 275, 250, 215, q, i <= step ? C.tealDk : C.indigo, () => {
        for (let j = 0; j < 6; j++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 32 + j * 36, 465, 3, C.blueLt)));
        {
          P.leaf(ctx, "caption", 'label', () => (H.text(ctx, names[i], x + 125, 325, 1, { align: 'center', color: i === step ? C.amberCore : C.text })));
          lines[i].forEach((s, j) => P.part(ctx, 'row-'+(j+1), 'row', () => (P.leaf(ctx, "caption", 'label', () => ((H.text(ctx, s, x + 125, 390 + j * 45, 1, { align: 'center', color: C.textDim })))))));
        }
      })));
      if (i < 3) {
        P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x + 263, 375], [x + 292, 375]], P.progress(q), { color: i < step ? C.amber : C.blueLt, width: 3, head: 8 })));
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 263, 375], [x + 292, 375]], Object.assign({}, o, { p: q }), i === step - 1, i / 3)));
      }
    } finally { P.end(_partC1880); } }
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[175 + step * 310, 275][0],y:[175 + step * 310, 275][1],lx:60 + step * 310,ly:210,text:'Control now',sub:undefined,color:C.coral,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    if (o.labels) P.leaf(ctx, "caption", 'label', () => (H.text(ctx, descriptions[step], 640, 585, P.progress(o.p), { align: 'center' })));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified PC sequence; boot paths and firmware details vary.')));
    return { step, firmware: bios ? 'bios' : 'uefi' };
    });
  }
  K.register('boot',{ draw, phase });
})();
