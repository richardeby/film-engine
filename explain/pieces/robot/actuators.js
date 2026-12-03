/* EXPLAIN.robotActuators.draw(ctx,V,{p,t,alpha,labels,highlight:<kind>,
     kinds:['dc','servo'] | ['stepper','hydraulic'], phase:0..1}).
   Two schematic panels maximum. Servo is a position-controlled assembly;
   stepper is an ideal two-phase full-step example; hydraulics is a cylinder.
   Without explicit phase, cylinder extension clamps at t=5 (no reset/retraction). */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  const library = {
    dc: { name: 'DC motor', lines: ['Current produces torque', 'Rotation shown schematically'] },
    servo: { name: 'Position servo', lines: ['Angle command + feedback', 'Motor, sensor and controller'] },
    stepper: { name: 'Stepper motor', lines: ['Sequenced phase currents', 'Ideal full steps; no load'] },
    hydraulic: { name: 'Hydraulic cylinder', lines: ['Pressure drives a piston', 'Fluid in; fluid out'] },
  };
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    let kinds = Array.isArray(o.kinds) ? o.kinds.filter(k => Object.prototype.hasOwnProperty.call(library, k)).slice(0, 2) : ['dc', 'servo'];
    if (!kinds.length) kinds = ['dc'];
    const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(o.t / 5, 1);
    kinds.forEach((kind, i) => { const _partC1327 = window.EXPLAIN.parts.begin(ctx, kind, 'card', undefined); try {
      const x = 640 + (i - (kinds.length - 1) / 2) * 600, y = 350, d = library[kind];
      H.part(ctx, o, i, kinds.length, x, y, (p) => {
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 282, 165, 564, 450, C.ink, 26, 0.38)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d.name, x, 214, o, { align: 'center', color: C.tealLt })));
        if (kind === 'dc' || kind === 'stepper') {
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, 99, C.tealDk))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y, 75, C.ink)));
          const angle = kind === 'dc' ? phase * F.TAU : Math.floor(phase * 4) % 4 * Math.PI / 2;
          const count = kind === 'dc' ? 2 : 4;
          for (let k = 0; k < count; k++) { const _partC1916 = window.EXPLAIN.parts.begin(ctx, 'pole-'+(k+1), 'region', undefined); try {
            const a = k / count * F.TAU, px = x + 89 * Math.cos(a), py = y + 89 * Math.sin(a);
            window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, px - 22, py - 22, 44, 44, kind === 'stepper' && k === Math.floor(phase * 4) % 4 ? C.amber : C.blue, 10)));
            for (let j = -1; j <= 1; j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[px - 12, py + j * 10], [px + 12, py + j * 10]], C.blueLt, 2)));
          } finally { window.EXPLAIN.parts.end(_partC1916); } }
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 53 * Math.cos(angle), y - 53 * Math.sin(angle)], [x + 53 * Math.cos(angle), y + 53 * Math.sin(angle)]], C.tealLt, 24)));
          window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x, y, 20))); window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, x, y, 124, -1.5, 0.6, C.amber, 4, true)));
          if (kind === 'dc') window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 220, y - 60], [x - 145, y - 60], [x - 145, y + 35]], o.t, p)));
          if (kind === 'stepper') for (let k = 0; k < 4; k++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 60 + k * 40, y + 148, 9, k === Math.floor(phase * 4) % 4 ? C.amber : C.blue)));
        } else if (kind === 'servo') {
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 105, y - 65, 210, 130, C.teal, 21)));
          for (const dx of [-88, 88]) for (const dy of [-48, 48]) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + dx, y + dy, 4, C.tealLt)));
          window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x + 25, y - 10, 30)));
          const a = -Math.PI / 2 + Math.sin(phase * F.TAU) * 0.8;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 25, y - 10], [x + 25 + 85 * Math.cos(a), y - 10 + 85 * Math.sin(a)]], C.blueLt, 16)));
          window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 230, y - 5], [x - 121, y - 5]], o.t, p)));
          window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x + 106, y + 5], [x + 174, y + 5], [x + 174, y + 112], [x - 173, y + 112], [x - 173, y + 20]], o.t - 1, p, C.amber)));
        } else {
          const extension = Number.isFinite(o.phase) ? phase : F.clamp(o.t / 5);
          const piston = x - 35 + extension * 95;
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 180, y - 68, 310, 136, C.blueLt, 18)));
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 168, y - 55, piston - (x - 168), 110, C.teal, 8)));
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, piston, y - 55, x + 118 - piston, 110, C.blue, 8)));
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, piston, y - 53, 22, 106, C.ink, 5))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, piston + 12, y - 12, 193, 24, C.blueLt, 9)));
          window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 135, y + 130], [x - 135, y + 77]], o.t, p)));
          window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x + 88, y + 77], [x + 88, y + 130]], o.t - 0.5, p)));
          window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x - 60, y - 95], [x + 70, y - 95]], window.EXPLAIN.parts.progress(1), { color: C.amber, width: 5 })));
        }
        window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, y, 139, window.EXPLAIN.parts.hot(null, o.highlight === kind), o.t)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, d.lines[0], x + 110, y + 15, x - 240, 534, Object.assign({}, o, { p }))));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((kind === 'servo' || kind === 'hydraulic' ? H.text : H.annotation)(ctx, d.lines[1], x - 240, 590, o, { size: 36, color: C.textDim })));
      });
    } finally { window.EXPLAIN.parts.end(_partC1327); } }); ctx.restore();
  }
  H.register('robotActuators', { draw, library });
})();
