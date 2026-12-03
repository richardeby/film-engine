/* [enginefilm-lab] Look B kit proof: one still per frame (render frames 0..10). Not part of the film.
   0-2 the sheet in cyan, cream, mint | 3-5 a library piece (EXPLAIN.aiNetwork) mid-draw, mid-flood, filled |
   6 dashed arcs with travelling pieces | 7 faceless figures | 8 title block and dimension line |
   9 a frame-B-style composition (for the side-by-side) | 10 library icons drawing on and filling, on cream */
(function () {
  'use strict';
  const F = window.FLAT, BP = window.BLUEPRINT, EX = window.EXPLAIN, W = 1280, H = 720, C = BP.C;
  const net = () => EX.aiNetwork.make({ layers: [4, 5, 4, 3], seed: 12 });
  const marks = (ctx, tint) => {
    const T = BP.tint(tint);
    BP.construction(ctx, 190, 170, 96, 1, { color: T.pencil });
    BP.crosshair(ctx, 640, 92, 34, 1);
    BP.dim(ctx, [100, 600], [520, 600], { offset: -26, text: '420' });
    BP.dim(ctx, [1180, 180], [1180, 560], { offset: -22 });
    BP.pen(ctx, BP.circlePts(1240, 330, 300, Math.PI * 0.62, Math.PI * 0.62), 1, { color: T.pencil, alpha: 0.6, width: 1.1 });
  };
  const networkAt = (ctx, prog, V, o = {}) => BP.drawOn(ctx, (c) => EX.aiNetwork.draw(c, V, { p: 1, t: 3.2, labels: false, signal: 1, model: net() }), prog, o);
  const gearBoard = (c, x, y, s) => {
    // a gear locked to a circuit board, from the library's gear icon plus kit shapes
    c.fillStyle = C.purple; c.beginPath(); F.rrect(c, x + 40 * s, y - 120 * s, 190 * s, 240 * s, 14 * s); c.fill();
    c.fillStyle = C.mustard; c.fillRect(x + 150 * s, y - 80 * s, 40 * s, 26 * s);
    c.fillStyle = C.coral; c.fillRect(x + 175 * s, y + 50 * s, 30 * s, 20 * s);
    c.fillStyle = '#6f4f98'; c.fillRect(x + 110 * s, y - 30 * s, 60 * s, 60 * s);
    c.strokeStyle = C.mustard; c.lineWidth = 3 * s;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 170 * s, y - 20 * s + i * 10 * s); c.lineTo(x + 215 * s, y - 20 * s + i * 10 * s); c.lineTo(x + 228 * s, y - 50 * s + i * 22 * s); c.stroke(); }
    EX.icons.draw(c, { ox: 0, oy: 0, s: 1 }, 'gear', { x: x, y: y, size: 230 * s, p: 1, labels: false, color: C.teal, accent: C.cream });
  };
  const views = [
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'cyan' }); marks(ctx, 'cyan'); },
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'cream' }); marks(ctx, 'cream'); },
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'mint' }); marks(ctx, 'mint'); },
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'cyan' }); networkAt(ctx, { line: 0.55, fill: 0 }, { ox: 0, oy: 0, s: 1 }); },
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'cyan' }); networkAt(ctx, { line: 1, fill: 0.5 }, { ox: 0, oy: 0, s: 1 }); },
    (ctx) => { BP.sheet(ctx, W, H, { tint: 'cyan' }); networkAt(ctx, { line: 1, fill: 1 }, { ox: 0, oy: 0, s: 1 }); },
    (ctx) => {
      BP.sheet(ctx, W, H, { tint: 'cream' });
      const chip = (col) => (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a - 0.3); BP.shape(c, [[-26, -12], [26, -12], [26, 12], [-26, 12]], { line: 1, fill: 1 }, { color: col, dir: 'right' }); c.restore(); };
      BP.flight(ctx, [180, 520], [620, 300], 0.55, chip(C.coral), { bend: 0.3 });
      BP.flight(ctx, [660, 260], [1120, 480], 1, chip(C.teal), { bend: 0.28, trail: 'full', head: true });
      BP.flight(ctx, [240, 200], [1040, 160], 0.8, (c, x, y) => BP.shape(c, BP.circlePts(x, y, 15, 0, Math.PI * 2, 32), { line: 1, fill: 1 }, { color: C.mustard }), { bend: 0.18 });
      BP.flight(ctx, [1100, 620], [320, 640], 0.35, (c, x, y) => BP.shape(c, [[x - 18, y + 14], [x, y - 18], [x + 18, y + 14]], { line: 1, fill: 0.6 }, { color: C.purple, dir: 'up' }), { bend: 0.22 });
      BP.crosshair(ctx, 640, 380, 26, 1);
    },
    (ctx) => {
      BP.sheet(ctx, W, H, { tint: 'mint' });
      const cols = [C.coral, C.mustard, C.purple, C.teal], st = [{ line: 0.6, fill: 0 }, { line: 1, fill: 0.5 }, { line: 1, fill: 1 }, { line: 1, fill: 1 }];
      cols.forEach((col, i) => BP.figure(ctx, 150 + i * 135, 600, 330, st[i], { color: col, pose: i === 3 ? 'wave' : 'stand' }));
      BP.pen(ctx, [[80, 600], [700, 600]], 1, { color: C.ink, width: 1.6 });
      BP.drawOn(ctx, (c) => { BP.draftingTable(c, 900, 600, 300, {}); BP.person(c, 900, 600, 300, { color: C.purple, pose: 'sit' }); }, { line: 1, fill: 1 }, { skin: false });
      BP.pen(ctx, [[780, 600], [1220, 600]], 1, { color: C.ink, width: 1.6 });
      BP.dim(ctx, [110, 600], [110, 270], { offset: 30, p: 1 });
    },
    (ctx) => {
      BP.sheet(ctx, W, H, { tint: 'mint' });
      BP.titleBlock(ctx, W - 28 - 330, H - 28 - 96, 330, 96, { text: 'Nov 25–29, 2026', p: 1 });
      BP.titleBlock(ctx, 120, 420, 330, 96, { text: 'Nov 25–29, 2026', p: 0.5 });
      BP.dim(ctx, [160, 250], [900, 250], { offset: 0, text: 'about 90 min', p: 1 });
      BP.dim(ctx, [160, 330], [600, 330], { offset: 0, text: 'about 90 min', p: 0.55 });
      BP.label(ctx, 'Approved script', 160, 205, 1, { size: 24, weight: 700, align: 'left' });
      BP.label(ctx, 'Finished cut', 900, 205, 1, { size: 24, weight: 700, align: 'right' });
    },
    (ctx) => {
      // a frame-B-style composition: people, a network, a gear on a board, dashed arcs, a caption
      BP.sheet(ctx, W, H, { tint: 'cyan' });
      BP.construction(ctx, 165, 140, 70, 1, { color: BP.TINTS.cyan.pencil });
      BP.crosshair(ctx, 510, 86, 26, 1);
      BP.pen(ctx, BP.circlePts(1100, 330, 270, -Math.PI * 0.55, Math.PI * 0.8), 1, { color: BP.TINTS.cyan.pencil, alpha: 0.55, width: 1.1 });
      const cols = [C.coral, C.mustard, C.purple, C.teal], st = [{ line: 1, fill: 0.6 }, { line: 1, fill: 1 }, { line: 1, fill: 1 }, { line: 1, fill: 0.45 }];
      cols.forEach((col, i) => BP.figure(ctx, 104 + i * 92, 478, 238, st[i], { color: col, dir: i === 3 ? 'left' : 'right' }));
      BP.pen(ctx, [[56, 478], [440, 478]], 1, { color: C.ink, width: 1.5 });
      BP.dim(ctx, [72, 478], [72, 240], { offset: 16 });
      BP.dim(ctx, [110, 478], [356, 478], { offset: -34 });
      networkAt(ctx, { line: 1, fill: 1 }, { ox: 380, oy: 75, s: 0.46 }, { text: false });   // the film's default: no piece labels
      BP.drawOn(ctx, (c) => gearBoard(c, 980, 330, 0.95), { line: 1, fill: 0.62 });
      const chip = (col, w = 22, h = 10) => (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a - 0.35); BP.shape(c, [[-w, -h], [w, -h], [w, h], [-w, h]], { line: 1, fill: 1 }, { color: col }); c.restore(); };
      BP.flight(ctx, [300, 210], [560, 170], 0.5, chip(C.coral), { bend: 0.35, trail: 'full', head: true });
      BP.flight(ctx, [690, 160], [930, 150], 0.45, chip(C.teal, 16, 12), { bend: 0.35, trail: 'full', head: true });
      BP.flight(ctx, [760, 520], [960, 470], 0.4, chip(C.purple, 16, 12), { bend: -0.3, trail: 'full', head: true });
      BP.flight(ctx, [560, 470], [420, 330], 1, null, { bend: 0.25, trail: 'full', head: true });
      BP.text(ctx, 'I know people. I know AI. I know tech.', W / 2, 640, { size: 56, weight: 700, align: 'center', color: C.ink });
    },
    (ctx) => {
      // library icons in a drafted grid, on cream: closed boxes draw, then fill (frame B-2's grid)
      BP.sheet(ctx, W, H, { tint: 'cream' });
      const names = ['brain', 'atom', 'dna', 'gear', 'globe', 'leaf', 'sun', 'heart', 'book', 'computer', 'lock', 'energy', 'clock', 'plane', 'water', 'check', 'question', 'person'];
      const x0 = 300, y0 = 130, cw = 120, ch = 140;
      BP.drawOn(ctx, (c) => { c.fillStyle = '#fffaf0'; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { c.beginPath(); c.rect(x0 + k * cw + 6, y0 + r * ch + 6, cw - 12, ch - 12); c.fill(); } }, { line: 1, fill: 1 }, { skin: false, hatch: false });
      const hues = [C.coral, C.mustard, C.purple, C.teal];
      names.forEach((nm, i) => {
        const r = Math.floor(i / 6), k = i % 6, cx = x0 + k * cw + cw / 2, cy = y0 + r * ch + ch / 2, q = i / names.length;
        const prog = { line: F.clamp(1.6 - q * 1.2), fill: F.clamp(1.2 - q * 1.9) };
        BP.drawOn(ctx, (c) => EX.icons.draw(c, { ox: 0, oy: 0, s: 1 }, nm, { x: cx, y: cy, size: 80, p: 1, labels: false, color: hues[(i * 5 + r) % 4] }), prog, { dir: 'up' });
      });
      // packs on the left, their pieces travelling into the grid on dashed arcs (frame B-2's arrows)
      const pack = (y, col) => BP.drawOn(ctx, (c) => { c.fillStyle = '#fffaf0'; c.beginPath(); c.rect(96, y - 34, 120, 68); c.fill(); c.fillStyle = col; c.beginPath(); c.rect(96, y - 34, 120, 14); c.fill(); }, { line: 1, fill: 1 }, { skin: false });
      [[250, C.coral], [400, C.teal], [550, C.mustard]].forEach(([y, col], j) => pack(y, col));
      const chip = (col) => (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a - 0.3); BP.shape(c, [[-12, -9], [12, -9], [12, 9], [-12, 9]], { line: 1, fill: 1 }, { color: col }); c.restore(); };
      BP.flight(ctx, [216, 240], [x0 + cw * 1.5, y0 + ch * 0.5 - 6], 0.62, chip(C.coral), { bend: 0.32, trail: 'full', head: true });
      BP.flight(ctx, [216, 400], [x0 + cw * 2.5, y0 + ch * 1.5], 0.5, chip(C.teal), { bend: -0.22, trail: 'full', head: true });
      BP.flight(ctx, [216, 560], [x0 + cw * 0.5, y0 + ch * 2.5 + 8], 0.7, chip(C.mustard), { bend: -0.3, trail: 'full', head: true });
      BP.dim(ctx, [x0, y0 + 3 * ch], [x0 + 6 * cw, y0 + 3 * ch], { offset: -26 });
      BP.dim(ctx, [x0 + 6 * cw, y0], [x0 + 6 * cw, y0 + 3 * ch], { offset: -24 });
      BP.crosshair(ctx, 150, 110, 30, 1);
    },
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: views.length / 24,
    prepare: () => BP.boot(window.SCENE),
    draw(ctx, t, frame) {
      const k = Math.max(0, Math.min(views.length - 1, Math.floor(frame)));
      views[k](ctx);
    },
  };
})();
