/* EXPLAIN.motherboard.draw(ctx,V,{p,t,labels,alpha,highlight})
   highlight: socket,ram,pcie,chipset,m2,power,cpuPower,io (also accepts a map).
   Generic desktop arrangement, not a wiring/pinout or installation guide.
   anchor(name,V) returns a stable callout point. Lines on PCB are decorative,
   not claims about which components connect to CPU vs chipset. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  const ANCHORS = { socket: [550, 300], ram: [738, 270], pcie: [555, 510], chipset: [815, 485], m2: [705, 412], power: [885, 290], cpuPower: [510, 183], io: [395, 330] };
  function draw(ctx, V, options = {}) {
    const o = K.state(options);
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A motherboard map')));
    P.leaf(ctx, 'board', 'card', () => (H.panel(ctx, o, 'board', 350, 145, 570, 455, P.progress(o.p), C.tealDk, () => {
      [[370, 165], [900, 165], [370, 580], [900, 580]].forEach(a => { P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, a[0], a[1], 9, C.ink))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, a[0], a[1], 4, C.blueLt))); });
      for (let i = 0; i < 9; i++) P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[430 + i * 12, 400], [430 + i * 12, 425], [400 + i * 12, 440]], F.rgba(C.tealLt, 0.23), 2)));
      for (let i = 0; i < 7; i++) P.leaf(ctx, "box", 'card', () => (H.box(ctx, 450 + i * 29, 210, 17, 24, C.blue, undefined, 4)));
      for (let i = 0; i < 5; i++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 850, 380 + i * 32, 7, C.blueLt)));
    })));
    P.link(ctx, 'socket', 'card', 'board', () => (H.panel(ctx, o, 'socket', 470, 240, 180, 140, K.progress(P.progress(o.p),{n:8,spread:.45}), C.indigo, () => {
      P.leaf(ctx, "box", 'card', () => (H.box(ctx, 490, 255, 140, 105, C.blue, C.tealLt, 10)));
      for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 505 + c * 15, 270 + r * 18, 2, C.blueLt)));
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[655, 250], [665, 250], [665, 375], [645, 375]], C.blueLt, 4)));
    })));
    P.link(ctx, 'ram', 'group', 'board', () => (H.item(ctx, K.progress(P.progress(o.p),{i:1,n:8,spread:.45}), 738, 295, () => {
      for (let i = 0; i < 4; i++) { const _partC1759 = P.begin(ctx, 'slot-'+(i+1), 'card', undefined); try {
        const x = 690 + i * 30;
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x, 200, 22, 190, i % 2 ? C.blue : C.indigo, P.hot('ram', H.hot(o, 'ram')) ? C.coral : C.tealLt, 5)));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 11, 210], [x + 11, 292]], C.blueLt, 2))); P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 11, 307], [x + 11, 380]], C.blueLt, 2)));
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, x - 2, 195, 26, 11, C.blueLt, undefined, 3))); P.leaf(ctx, "box", 'card', () => (H.box(ctx, x - 2, 385, 26, 11, C.blueLt, undefined, 3)));
      } finally { P.end(_partC1759); } }
    })));
    P.link(ctx, 'pcie', 'group', 'board', () => (H.item(ctx, K.progress(P.progress(o.p),{i:2,n:8,spread:.45}), 555, 475, () => {
      [450, 505, 550].forEach((y, i) => { const _partC2251 = P.begin(ctx, 'slot-'+(i+1), 'card', undefined); try {
        const w = i === 2 ? 125 : 270;
        P.leaf(ctx, "box", 'card', () => (H.box(ctx, 425, y, w, 22, C.indigo, P.hot('pcie', H.hot(o, 'pcie')) ? C.coral : C.blueLt, 5)));
        for (let x = 435; x < 425 + w - 10; x += 13) P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y + 5], [x, y + 16]], C.tealLt, 1)));
      } finally { P.end(_partC2251); } });
    })));
    P.link(ctx, 'chipset', 'card', 'board', () => (H.panel(ctx, o, 'chipset', 775, 445, 70, 80, K.progress(P.progress(o.p),{i:3,n:8,spread:.45}), C.blue, () => {
      for (let x = 785; x < 840; x += 10) P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 455], [x, 515]], C.blueLt, 3)));
    })));
    P.link(ctx, 'm2', 'card', 'board', () => (H.panel(ctx, o, 'm2', 645, 402, 115, 25, K.progress(P.progress(o.p),{i:4,n:8,spread:.45}), C.teal, () => {
      P.leaf(ctx, "box", 'card', () => (H.box(ctx, 655, 407, 34, 15, C.ink, undefined, 3))); P.leaf(ctx, "box", 'card', () => (H.box(ctx, 697, 407, 34, 15, C.ink, undefined, 3))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 752, 414, 4, C.blueLt)));
    })));
    P.link(ctx, 'power', 'card', 'board', () => (H.panel(ctx, o, 'power', 872, 220, 27, 140, K.progress(P.progress(o.p),{i:5,n:8,spread:.45}), C.indigo, () => {
      for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 880 + i * 11, 228 + j * 11, 3, C.blueLt)));
    })));
    P.link(ctx, 'cpuPower', 'card', 'board', () => (H.panel(ctx, o, 'cpuPower', 470, 172, 85, 25, K.progress(P.progress(o.p),{i:6,n:8,spread:.45}), C.indigo, () => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 481 + i * 20, 180 + j * 10, 3, C.blueLt)));
    })));
    P.link(ctx, 'io', 'card', 'board', () => (H.panel(ctx, o, 'io', 370, 240, 45, 170, K.progress(P.progress(o.p),{i:7,n:8,spread:.45}), C.blue, () => {
      for (let i = 0; i < 5; i++) P.leaf(ctx, "box", 'card', () => (H.box(ctx, 380, 250 + i * 31, 25, 20, C.ink, C.blueLt, 4)));
    })));
    const calls = [
      ['cpuPower', 50, 130, 'CPU power', 'right'], ['socket', 50, 270, 'CPU socket', 'right'],
      ['io', 50, 420, 'Rear I/O', 'right'], ['pcie', 50, 560, 'PCIe slots', 'right'],
      ['ram', 1230, 190, 'RAM slots', 'left'], ['power', 1230, 330, 'Board power', 'left'],
      ['m2', 1230, 470, 'M.2 storage', 'left'], ['chipset', 1230, 600, 'Chipset', 'left'],
    ];
    calls.forEach(([id, x, y, s, side]) => P.link(ctx, 'caption', 'label', 'board/'+id, () => (P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:ANCHORS[id][0],y:ANCHORS[id][1],lx:x,ly:y,text:s,sub:undefined,side,color:P.hot(id, H.hot(o, id)) ? C.coral : C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false})))))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Schematic desktop board; connectors and routing vary.')));
    });
  }
  K.register('motherboard',{ draw, ANCHORS, anchor: (name, V) => F.pt(ANCHORS[name] || ANCHORS.socket, H.view(V)) });
})();
