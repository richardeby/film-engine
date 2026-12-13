/* EXPLAIN.cpu.draw(ctx, V, {p,t,labels,alpha,highlight,detail:'package'|'core',cores:1..4})
   Highlight: core0..core3, l1, l2, l3, alu, control, registers.
   Example CPU: private split L1, private L2, shared L3. Not a silicon floorplan.
   Core detail is one representative core, not an exhaustive execution engine. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts,M=EXPLAIN.motion, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options), detail = o.detail === 'core', n = Math.round(K.number(o.cores,{fallback:4,min:1,max:4}));
    const time=K.number(o.t,{min:0,max:16});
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
          P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 80, y + 130], [x + 80, y + 140]], {...o,t:16}, true, i / 4)));
        })));
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[x + 140, y + 140], [x + 140, 520]], Object.assign({}, o, { p: q, t:16 }), P.hot('l3', H.hot(o, 'l3')) > 0, i / 4)));
      } finally { P.end(_partC906); } }
      P.link(ctx, 'l3', 'card', 'package', () => (H.panel(ctx, o, 'l3', 350, 520, 580, 55, K.progress(P.progress(o.p),{i:n,n:n + 1,spread:.45}), C.blue, () => {
        P.leaf(ctx, "l3-cache", 'label', () => (H.text(ctx, 'L3 cache', 640, 560, 1, { align: 'center' })));
      })));
      P.link(ctx, 'caption', 'label', 'package', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[350, 205][0],y:[350, 205][1],lx:50,ly:215,text:'CPU cores',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[370, 270][0],y:[370, 270][1],lx:50,ly:405,text:'L1 + L2',sub:'per core',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/l3', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[930, 548][0],y:[930, 548][1],lx:1230,ly:440,text:'Shared L3',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
    } else {
      const blocks = [
        ['control', 355, 190, 245, 135, 'Control', C.tealDk],
        ['alu', 665, 190, 245, 135, 'ALU', C.blue],
        ['registers', 355, 375, 555, 70, 'Registers', C.teal],
        ['l1', 355, 490, 555, 65, 'L1 instruction | L1 data', C.blue],
      ];
      // Retain the original final wire accents as static ink; the shared mover carries activity.
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[600, 255], [665, 255]], {...o,t:16}, true)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[790, 325], [790, 375]], {...o,t:16}, true, 0.3)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[478, 375], [478, 325]], {...o,t:16}, true, 0.6)));
      P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[640, 490], [640, 445]], {...o,t:16}, P.hot('l1', H.hot(o, 'l1')) > 0, 0.8)));
      blocks.forEach(([id, x, y, w, h, label, col], i) => P.link(ctx, id, 'card', 'package', () => (P.leaf(ctx, String(id), 'card', () => (H.panel(ctx, o, id, x, y, w, h, K.progress(P.progress(o.p),{i,n:4,spread:.45}), col, () => {
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, label, x + w / 2, y + h / 2 + 13, 1, { align: 'center' })));
        if (id === 'registers') for (let j = 0; j < 12; j++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 25 + j * 46, y + 58, 2, F.mixHex(C.textDim,C.blueLt,F.smooth(F.seg(time,j<6?6.5:13.5,j<6?7.1:14.1))))));
      }))))));
      P.link(ctx, 'caption', 'label', 'package/control', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[355, 255][0],y:[355, 255][1],lx:50,ly:230,text:'Control unit',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/registers', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[355, 410][0],y:[355, 410][1],lx:50,ly:425,text:'Registers',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/alu', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[910, 250][0],y:[910, 250][1],lx:1230,ly:220,text:'ALU',sub:'operations',side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'package/l1', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[910, 525][0],y:[910, 525][1],lx:1230,ly:510,text:'L1 caches',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:16,labels:o.labels!==false}))));
    }
    if(detail){
      // Two instruction/data exchanges; each result stays in the register marks.
      for(const start of [1,8]){
        const legs=[
          [0,1,[[640,490],[640,445]],[355,375,555,70]],
          [1.3,2.3,[[478,375],[478,325]],[355,190,245,135]],
          [2.8,4,[[600,255],[665,255]],[665,190,245,135]],
          [4.5,5.5,[[790,325],[790,375]],[355,375,555,70],'data']
        ];
        for(const [a,b,path,target,label] of legs){
          M.mover(ctx,time,{start:start+a,end:start+b,path,label});
          M.arrival(ctx,F.seg(time,start+b,start+b+.35),target);
        }
      }
    }else{
      // The package view uses the same shared-cache connection, one core at a time.
      for(let i=0;i<Math.min(n,3);i++){
        const x=490+(i%2)*300,y=315+Math.floor(i/2)*160,start=1+i*4.5;
        M.mover(ctx,time,{start,end:start+2,path:[[x,520],[x,y]]});
        M.arrival(ctx,F.seg(time,start+2,start+2.4),[x-140,y-140,280,140]);
      }
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified architecture; cache sharing and core designs vary.')));
    });
  }
  K.register('cpu',{ draw });
})();
