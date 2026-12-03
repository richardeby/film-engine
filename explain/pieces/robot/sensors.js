/* EXPLAIN.robotSensors.draw(ctx,V,{p,t,labels,alpha,highlight:<kind>,
     kinds:['camera','lidar','imu'] | ['encoder','force','touch'], phase:0..1}).
   At most three panels. Library entries expose exact measurement captions.
   phase drives illustration only; no fabricated quantitative measurements. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  const library = {
    camera: { name: 'Camera', lines: ['Image intensity', 'and colour'] },
    lidar: { name: 'Lidar', lines: ['Range to surfaces', 'along each beam'] },
    imu: { name: 'IMU', lines: ['Specific force', '+ angular rate'] },
    encoder: { name: 'Wheel encoder', lines: ['Shaft rotation', 'via counts'] },
    force: { name: 'Force sensor', lines: ['Applied force', 'at the sensor'] },
    touch: { name: 'Touch sensor', lines: ['Contact at', 'a sensing pad'] },
  };
  function icon(ctx, kind, x, y, phase) {
    if (kind === 'camera') {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 120, y - 55, 158, 110, C.teal, 20))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 92, y - 75, 58, 25, C.tealLt, 8)));
      window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 32, y, 40))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 42, y - 12, 10, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + 65, y - 55, 72, 110, C.ink, 8)));
      for (let row = 0; row < 6; row++) for (let col = 0; col < 4; col++) window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + 71 + col * 16, y - 48 + row * 17, 12, 13, (row + col) % 3 ? C.blue : C.tealLt, 2, 0.55 + 0.35 * Math.sin(row + col + phase * 6))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 20, y - 30], [x + 63, y - 48]], C.amber, 2, 0.6)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 20, y + 30], [x + 63, y + 48]], C.amber, 2, 0.6)));
    } else if (kind === 'lidar') {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + 108, y - 100, 20, 200, C.blue, 8)));
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 125, y - 28, 68, 56, C.teal, 15))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 65, y, 14, C.tealLt)));
      for (let i = 0; i < 7; i++) { const _partC1794 = window.EXPLAIN.parts.begin(ctx, 'beam-'+(i+1), 'edge', undefined); try {
        const end = [x + 108, y - 90 + 30 * i]; window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 65, y], end], C.amber, 2, 0.20)));
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, end[0], end[1], 5, C.amber)));
        if (i === Math.min(6, Math.floor(phase * 7))) {
          window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 65, y - 3], [end[0], end[1] - 3]], phase * 6)));
          window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[end[0], end[1] + 6], [x - 65, y + 6]], window.EXPLAIN.parts.progress(1), { color: C.coral, width: 2 })));
        }
      } finally { window.EXPLAIN.parts.end(_partC1794); } }
    } else if (kind === 'imu') {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 53, y - 45, 106, 90, C.tealDk, 16))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 28, y - 26, 56, 52, C.blue, 8)));
      for (let k = -2; k <= 2; k++) { window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 68, y + k * 16], [x - 53, y + k * 16]], C.tealLt, 4))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 53, y + k * 16], [x + 68, y + k * 16]], C.tealLt, 4))); }
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, y], [x + 125, y]], window.EXPLAIN.parts.progress(1), { color: C.amber })));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, y], [x, y - 110]], window.EXPLAIN.parts.progress(1), { color: C.amber })));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, y], [x - 95, y + 78]], window.EXPLAIN.parts.progress(1), { color: C.amber })));
      window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, x, y, 83, -2.7 + phase * 0.4, -0.65 + phase * 0.4, C.coral, 4, true)));
    } else if (kind === 'encoder') {
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 35, y, 91, C.blue))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 35, y, 61, C.ink)));
      for (let i = 0; i < 16; i++) { const a = i / 16 * F.TAU + phase * F.TAU; window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 35 + 67 * Math.cos(a), y + 67 * Math.sin(a)], [x - 35 + 82 * Math.cos(a), y + 82 * Math.sin(a)]], C.blueLt, 7))); }
      window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 35, y, 22))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + 39, y - 19, 44, 38, C.teal, 7)));
      const pts = [[x + 90, y + 45]]; for (let i = 0; i < 3; i++) pts.push([x + 90 + i * 16, y + 45], [x + 90 + i * 16, y + 8], [x + 98 + i * 16, y + 8], [x + 98 + i * 16, y + 45]);
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, C.amber, 3)));
    } else if (kind === 'force') {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 105, y + 55, 210, 23, C.blue, 9))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 72, y - 15, 144, 60, C.teal, 12)));
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 105, y - 43, 210, 24, C.blueLt, 9)));
      const zig = []; for (let i = 0; i <= 8; i++) zig.push([x - 50 + i * 12.5, y + 15 + (i % 2 ? 15 : -15)]); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, zig, C.tealDk, 4)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, y - 115], [x, y - 54]], window.EXPLAIN.parts.progress(1), { color: C.amber, width: 7 })));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 73, y + 15], [x + 126, y + 15], [x + 126, y + 65]], C.amber, 3)));
    } else if (kind === 'touch') {
      const k = Math.min(5, Math.floor(phase * 6));
      for (let i = 0; i < 6; i++) window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 112 + (i % 3) * 77, y - 15 + Math.floor(i / 3) * 58, 68, 48, i === k ? C.amber : C.teal, 12)));
      const px = x - 78 + (k % 3) * 77, py = y + 7 + Math.floor(k / 3) * 58;
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[px, py - 92], [px, py - 10]], C.blueLt, 23)));
      window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx, px, py, 12, 36, F.mod(phase * 6, 1), C.amber, 3)));
    }
  }
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    let kinds = Array.isArray(o.kinds) ? o.kinds.filter(k => Object.prototype.hasOwnProperty.call(library, k)).slice(0, 3) : ['camera', 'lidar', 'imu'];
    if (!kinds.length) kinds = ['camera'];
    const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(o.t * 0.18, 1);
    kinds.forEach((kind, i) => { const _partC4814 = window.EXPLAIN.parts.begin(ctx, kind, 'card', undefined); try {
      const x = 640 + (i - (kinds.length - 1) / 2) * 400, d = library[kind];
      H.part(ctx, o, i, kinds.length, x, 370, (p) => {
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 185, 166, 370, 447, C.ink, 24, 0.38)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d.name, x, 216, o, { align: 'center', color: C.tealLt })));
        icon(ctx, kind, x, 355, phase);
        window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, 355, 125, window.EXPLAIN.parts.hot(null, o.highlight === kind), o.t)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, d.lines[0], x + 65, 402, x - 151, 516, Object.assign({}, o, { p }), { sub: d.lines[1] })));
      });
    } finally { window.EXPLAIN.parts.end(_partC4814); } });
    ctx.restore();
  }
  H.register('robotSensors', { draw, library });
})();
