/* EXPLAIN.cpu.draw(ctx, V, {p,t,labels,alpha,highlight,detail:'package'|'core',cores:1..4})
   Highlight: core0..core3, l1, l2, l3, alu, control, registers.
   Example CPU: private split L1, private L2, shared L3. Not a silicon floorplan.
   Core detail is one representative core, not an exhaustive execution engine. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options), detail = o.detail === 'core', n = Math.round(K.number(o.cores,{fallback:4,min:1,max:4}));
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, detail ? 'Inside one CPU core' : 'Inside a CPU', detail ? 'ALU = arithmetic and logic unit' : 'Example: private L1 / L2, shared L3')));
    P.leaf(ctx, 'package', 'card', () => (H.panel(ctx, o, 'package', 320, 145, 640, 455, P.progress(o.p), C.indigo, () => H.pins(ctx, 320, 145, 640, 455, 24))));
    if (!detail) {
      for (let i = 0; i < n; i++) { const _partC906 = P.begin(ctx, 'core'+i, 'card', undefined, 'package'); try {
        const x = 350 + (i % 2) * 300, y = 175 + Math.floor(i / 2) * 160;
        const q = K.progress(P.progress(o.p),{i,n:n + 1,spread:.45});
        P.leaf(ctx, String('core' + i), 'card', () => (H.panel(ctx, o, 'core' + i, x, y, 280, 140, q, C.tealDk, () => {
          P.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Core ' + (i + 1), x + 140, y + 48, 1, { align: 'center' })));
          ['L1', 'L2'].forEach((s, k) => { const _partC1234 = P.begin(ctx, s.toLowerCase(), 'card', undefined); try {
            P.leaf(ctx, "box", 'card', () => (H.box(ctx, x + 20 + k * 130, y + 72, 110, 50, k ? C.blue : C.teal, P.hot(s.toLowerCase(), H.hot(o, s.toLowerCase())) ? C.coral : undefined, 10)));
            P.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, x + 75 + k * 130, y + 110, 1, { align: 'center' })));
          } finally { P.end(_partC1234); } });
          P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 80, y + 130], [x + 80, y + 140]], o, true, i / 4)));
        })));
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 140, y + 140], [x + 140, 520]], Object.assign({}, o, { p: q }), P.hot('l3', H.hot(o, 'l3')) > 0, i / 4)));
      } finally { P.end(_partC906); } }
      P.link(ctx, 'l3', 'card', 'package', () => (H.panel(ctx, o, 'l3', 350, 520, 580, 55, K.progress(P.progress(o.p),{i:n,n:n + 1,spread:.45}), C.blue, () => {
        P.leaf(ctx, "l3-cache", 'label', () => (H.text(ctx, 'L3 cache', 640, 560, 1, { align: 'center' })));
      })));
      P.link(ctx, 'caption', 'label', 'package', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[350, 205][0],y:[350, 205][1],lx:50,ly:215,text:'CPU cores',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[370, 270][0],y:[370, 270][1],lx:50,ly:405,text:'L1 + L2',sub:'per core',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/l3', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[930, 548][0],y:[930, 548][1],lx:1230,ly:440,text:'Shared L3',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    } else {
      const blocks = [
        ['control', 355, 190, 245, 135, 'Control', C.tealDk],
        ['alu', 665, 190, 245, 135, 'ALU', C.blue],
        ['registers', 355, 375, 555, 70, 'Registers', C.teal],
        ['l1', 355, 490, 555, 65, 'L1 instruction | L1 data', C.blue],
      ];
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[600, 255], [665, 255]], o, true)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[790, 325], [790, 375]], o, true, 0.3)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[478, 375], [478, 325]], o, true, 0.6)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 490], [640, 445]], o, P.hot('l1', H.hot(o, 'l1')) > 0, 0.8)));
      blocks.forEach(([id, x, y, w, h, label, col], i) => P.link(ctx, id, 'card', 'package', () => (P.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, K.progress(P.progress(o.p),{i,n:4,spread:.45}), col, () => {
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, label, x + w / 2, y + h / 2 + 13, 1, { align: 'center' })));
        if (id === 'registers') for (let j = 0; j < 12; j++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 25 + j * 46, y + 58, 2, C.blueLt)));
      }))))));
      P.link(ctx, 'caption', 'label', 'package/control', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[355, 255][0],y:[355, 255][1],lx:50,ly:230,text:'Control unit',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/registers', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[355, 410][0],y:[355, 410][1],lx:50,ly:425,text:'Registers',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/alu', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[910, 250][0],y:[910, 250][1],lx:1230,ly:220,text:'ALU',sub:'operations',side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/l1', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[910, 525][0],y:[910, 525][1],lx:1230,ly:510,text:'L1 caches',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified architecture; cache sharing and core designs vary.')));
    });
  }
  K.register('cpu',{ draw });
})();
