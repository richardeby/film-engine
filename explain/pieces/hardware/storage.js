/* EXPLAIN.storage.draw(ctx,V,{p,t,labels,alpha,highlight,charged:true,media:'both'|'ssd'|'hdd'})
   Highlight: ssd,nand,charge,hdd,platter,head. A single-level-cell NAND
   charge-storage concept is contrasted with a top-down magnetic HDD.
   No universal charge->bit mapping, exact capacity, or mechanical time scale.
   SSD grid stands for cells (not physically separate chips). */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options), ssd = o.media !== 'hdd', hdd = o.media !== 'ssd';
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Storage: charge or magnetism', 'Both retain data without power; mechanisms differ')));
    if (ssd) {
      P.leaf(ctx, 'ssd', 'card', () => (H.panel(ctx, o, 'ssd', 60, 155, 540, 365, P.progress(o.p), C.indigo, () => {
        P.leaf(ctx, "ssd-nand-flash", 'label', () => (H.text(ctx, 'SSD | NAND flash', 330, 205, 1, { align: 'center' })));
      })));
      for (let i = 0; i < 24; i++) { const _partC965 = P.begin(ctx, 'nand-cell-'+(i+1), 'cell', undefined, 'ssd'); try {
        const x = 100 + (i % 8) * 59, y = 235 + Math.floor(i / 8) * 43;
        H.item(ctx, K.progress(P.progress(o.p),{i,n:25,spread:.45}), x + 23, y + 16, () => {
          P.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 45, 30, C.tealDk, P.hot('nand', H.hot(o, 'nand')) ? C.coral : C.tealLt, 6)));
          if ((i * 7) % 5 < 2) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 23, y + 15, 5, C.amber)));
        });
      } finally { P.end(_partC965); } }
      P.link(ctx, 'charge', 'card', 'ssd', () => (H.panel(ctx, o, 'charge', 140, 395, 380, 90, K.progress(P.progress(o.p),{i:24,n:25,spread:.45}), C.tealDk, () => {
        // Enlarged charge-storage layer, insulated from a channel beneath it.
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 406, 330, 16, C.blue, undefined, 5)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 430, 330, 23, C.blueLt, undefined, 5)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, 165, 461, 330, 10, C.teal, undefined, 5)));
        if (o.charged !== false) for (let i = 0; i < 9; i++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 184 + i * 36, 442, 5, C.amber)));
      })));
      P.link(ctx, 'caption', 'label', 'ssd', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[120, 292][0],y:[120, 292][1],lx:60,ly:570,text:'NAND cells',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'ssd/charge', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[330, 442][0],y:[330, 442][1],lx:600,ly:625,text:o.charged === false ? 'Less stored charge' : 'Stored charge',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    }
    if (hdd) {
      P.leaf(ctx, 'hdd', 'card', () => (H.panel(ctx, o, 'hdd', 680, 155, 540, 365, K.progress(P.progress(o.p),{i:1,n:3,spread:.45}), C.indigo, () => {
        P.leaf(ctx, "hdd-magnetic-disk", 'label', () => (H.text(ctx, 'HDD | magnetic disk', 950, 205, 1, { align: 'center' })));
      })));
      P.link(ctx, 'platter', 'region', 'hdd', () => (H.item(ctx, K.progress(P.progress(o.p),{i:1,n:3,spread:.45}), 940, 360, () => {
        P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 140, C.tealDk)));
        for (let r = 50; r <= 130; r += 16) {
          ctx.strokeStyle = P.hot('platter', H.hot(o, 'platter')) ? C.coral : F.rgba(C.blueLt, 0.45); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(940, 360, r, 0, F.TAU); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        }
        for (let i = 0; i < 12; i++) {
          const a = o.t * 0.65 + i * F.TAU / 12;
          P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[940 + 55 * Math.cos(a), 360 + 55 * Math.sin(a)], [940 + 135 * Math.cos(a), 360 + 135 * Math.sin(a)]], F.rgba(C.tealLt, 0.18), 2)));
        }
        P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 32, C.blue))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 940, 360, 11, C.ink)));
      })));
      const angle = -0.45 + Math.sin(o.t * 0.45) * 0.55, hx = 1138 - 170 * Math.cos(angle), hy = 260 - 170 * Math.sin(angle);
      P.link(ctx, 'head', 'region', 'hdd', () => (H.item(ctx, K.progress(P.progress(o.p),{i:2,n:3,spread:.45}), 1138, 260, () => {
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[1138, 260], [hx, hy]], C.blueLt, 17)));
        P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 1138, 260, 24, C.blue)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, hx - 10, hy - 8, 20, 16, P.hot('head', H.hot(o, 'head')) ? C.coral : C.amber, undefined, 4)));
      })));
      P.link(ctx, 'caption', 'label', 'hdd/platter', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[940, 480][0],y:[940, 480][1],lx:1230,ly:570,text:'Magnetic platter',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.link(ctx, 'caption', 'label', 'hdd/head', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[hx, hy][0],y:[hx, hy][1],lx:1230,ly:625,text:'Read/write head',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified SLC cell; disks move, NAND has no moving parts.')));
    });
  }
  K.register('storage',{ draw });
})();
