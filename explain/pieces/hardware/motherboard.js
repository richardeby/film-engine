/* EXPLAIN.motherboard.draw(ctx,V,{p,t,labels,alpha,highlight})
   highlight: socket,ram,pcie,chipset,m2,power,cpuPower,io (also accepts a map).
   Generic desktop arrangement, not a wiring/pinout or installation guide.
   anchor(name,V) returns a stable callout point. Lines on PCB are decorative,
   not claims about which components connect to CPU vs chipset. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  const ANCHORS = { socket: [550, 300], ram: [738, 270], pcie: [555, 510], chipset: [815, 485], m2: [705, 412], power: [885, 290], cpuPower: [510, 183], io: [395, 330] };
  function draw(ctx, V, options = {}) {
    const o = H.options(options);
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A motherboard map')));
    window.EXPLAIN.parts.leaf(ctx, String('board'), 'card', () => (H.panel(ctx, o, 'board', 350, 145, 570, 455, window.EXPLAIN.parts.progress(o.p), C.tealDk, () => {
      [[370, 165], [900, 165], [370, 580], [900, 580]].forEach(a => { window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, a[0], a[1], 9, C.ink))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, a[0], a[1], 4, C.blueLt))); });
      for (let i = 0; i < 9; i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[430 + i * 12, 400], [430 + i * 12, 425], [400 + i * 12, 440]], F.rgba(C.tealLt, 0.23), 2)));
      for (let i = 0; i < 7; i++) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 450 + i * 29, 210, 17, 24, C.blue, undefined, 4)));
      for (let i = 0; i < 5; i++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 850, 380 + i * 32, 7, C.blueLt)));
    })));
    window.EXPLAIN.parts.link(ctx, 'socket', 'card', 'board', () => (H.panel(ctx, o, 'socket', 470, 240, 180, 140, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 0, 8)), C.indigo, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 490, 255, 140, 105, C.blue, C.tealLt, 10)));
      for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 505 + c * 15, 270 + r * 18, 2, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[655, 250], [665, 250], [665, 375], [645, 375]], C.blueLt, 4)));
    })));
    window.EXPLAIN.parts.link(ctx, 'ram', 'group', 'board', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 8)), 738, 295, () => {
      for (let i = 0; i < 4; i++) { const _partC1759 = window.EXPLAIN.parts.begin(ctx, 'slot-'+(i+1), 'card', undefined); try {
        const x = 690 + i * 30;
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, 200, 22, 190, i % 2 ? C.blue : C.indigo, window.EXPLAIN.parts.hot('ram', H.hot(o, 'ram')) ? C.coral : C.tealLt, 5)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 11, 210], [x + 11, 292]], C.blueLt, 2))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 11, 307], [x + 11, 380]], C.blueLt, 2)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x - 2, 195, 26, 11, C.blueLt, undefined, 3))); window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x - 2, 385, 26, 11, C.blueLt, undefined, 3)));
      } finally { window.EXPLAIN.parts.end(_partC1759); } }
    })));
    window.EXPLAIN.parts.link(ctx, 'pcie', 'group', 'board', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 8)), 555, 475, () => {
      [450, 505, 550].forEach((y, i) => { const _partC2251 = window.EXPLAIN.parts.begin(ctx, 'slot-'+(i+1), 'card', undefined); try {
        const w = i === 2 ? 125 : 270;
        window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 425, y, w, 22, C.indigo, window.EXPLAIN.parts.hot('pcie', H.hot(o, 'pcie')) ? C.coral : C.blueLt, 5)));
        for (let x = 435; x < 425 + w - 10; x += 13) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y + 5], [x, y + 16]], C.tealLt, 1)));
      } finally { window.EXPLAIN.parts.end(_partC2251); } });
    })));
    window.EXPLAIN.parts.link(ctx, 'chipset', 'card', 'board', () => (H.panel(ctx, o, 'chipset', 775, 445, 70, 80, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 3, 8)), C.blue, () => {
      for (let x = 785; x < 840; x += 10) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 455], [x, 515]], C.blueLt, 3)));
    })));
    window.EXPLAIN.parts.link(ctx, 'm2', 'card', 'board', () => (H.panel(ctx, o, 'm2', 645, 402, 115, 25, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 4, 8)), C.teal, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 655, 407, 34, 15, C.ink, undefined, 3))); window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 697, 407, 34, 15, C.ink, undefined, 3))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 752, 414, 4, C.blueLt)));
    })));
    window.EXPLAIN.parts.link(ctx, 'power', 'card', 'board', () => (H.panel(ctx, o, 'power', 872, 220, 27, 140, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 5, 8)), C.indigo, () => {
      for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 880 + i * 11, 228 + j * 11, 3, C.blueLt)));
    })));
    window.EXPLAIN.parts.link(ctx, 'cpuPower', 'card', 'board', () => (H.panel(ctx, o, 'cpuPower', 470, 172, 85, 25, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 6, 8)), C.indigo, () => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 481 + i * 20, 180 + j * 10, 3, C.blueLt)));
    })));
    window.EXPLAIN.parts.link(ctx, 'io', 'card', 'board', () => (H.panel(ctx, o, 'io', 370, 240, 45, 170, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 7, 8)), C.blue, () => {
      for (let i = 0; i < 5; i++) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 380, 250 + i * 31, 25, 20, C.ink, C.blueLt, 4)));
    })));
    const calls = [
      ['cpuPower', 50, 130, 'CPU power', 'right'], ['socket', 50, 270, 'CPU socket', 'right'],
      ['io', 50, 420, 'Rear I/O', 'right'], ['pcie', 50, 560, 'PCIe slots', 'right'],
      ['ram', 1230, 190, 'RAM slots', 'left'], ['power', 1230, 330, 'Board power', 'left'],
      ['m2', 1230, 470, 'M.2 storage', 'left'], ['chipset', 1230, 600, 'Chipset', 'left'],
    ];
    calls.forEach(([id, x, y, s, side]) => window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'board/'+id, () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, ANCHORS[id], x, y, s, undefined, side, window.EXPLAIN.parts.hot(id, H.hot(o, id)) ? C.coral : C.amber))))));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Schematic desktop board; connectors and routing vary.')));
    ctx.restore();
  }
  H.register('motherboard', { draw, ANCHORS, anchor: (name, V) => F.pt(ANCHORS[name] || ANCHORS.socket, H.view(V)) });
})();
