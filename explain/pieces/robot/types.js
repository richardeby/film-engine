/* EXPLAIN.robotTypes.draw(ctx,V,{p,t,alpha,labels,highlight:<kind>,
     kinds:['arm','wheeled','legged'] | ['drone','humanoid'],phase:0..1}).
   Up to three reusable silhouettes; categories overlap (humanoids are legged).
   Secondary motion is small joint/rotor illustration, not validated gait/flight physics. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  const library = {
    arm: { name: 'Robot arm', lines: ['Manipulates objects', 'Linked joints + tool'] },
    wheeled: { name: 'Wheeled robot', lines: ['Rolls on wheels', 'Mobile base'] },
    legged: { name: 'Legged robot', lines: ['Moves with legs', 'Foot contacts'] },
    drone: { name: 'Multirotor drone', lines: ['Rotors generate thrust', 'Aerial robot'] },
    humanoid: { name: 'Humanoid robot', lines: ['Humanlike layout', 'A legged robot, too'] },
  };
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    let kinds = Array.isArray(o.kinds) ? o.kinds.filter(k => Object.prototype.hasOwnProperty.call(library, k)).slice(0, 3) : ['arm', 'wheeled', 'legged'];
    if (!kinds.length) kinds = ['arm'];
    const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(o.t / 4, 1);
    kinds.forEach((kind, i) => { const _partC1301 = window.EXPLAIN.parts.begin(ctx, kind, 'card', undefined); try {
      const x = 640 + (i - (kinds.length - 1) / 2) * 400, y = 355, d = library[kind], wave = Math.sin(phase * F.TAU);
      H.part(ctx, o, i, kinds.length, x, y, (p) => {
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 185, 166, 370, 450, C.ink, 24, 0.38)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d.name, x, 218, o, { align: 'center', color: C.tealLt })));
        if (kind === 'arm') {
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 112, y + 82, 140, 28, C.blue, 10)));
          const a = window.EXPLAIN.parts.part(ctx, 'arm', 'group', () => (H.arm(ctx, [x - 45, y + 78], 76, 1.15 + wave * 0.04, -1.0, 1.6, 1.3)));
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[a.tip[0] - 6, a.tip[1] - 15], [a.tip[0] + 12, a.tip[1] - 15], [a.tip[0] + 12, a.tip[1] + 15], [a.tip[0] - 6, a.tip[1] + 15]], C.blueLt, 5)));
        } else if (kind === 'wheeled') {
          for (const dx of [-76, 76]) { window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + dx, y + 65, 35, C.blue))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x + dx, y + 65, 18))); }
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 122, y - 15, 244, 75, C.teal, 23))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 59, y - 70, 118, 60, C.tealDk, 15)));
          window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x + 30, y - 44, 18))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 30, y - 70], [x - 30, y - 96]], C.blueLt, 5)));
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 30, y - 100, 8, C.amber, 0.7 + 0.2 * wave)));
        } else if (kind === 'legged') {
          for (const side of [-1, 1]) for (const depth of [0, 1]) { const _partC2512 = window.EXPLAIN.parts.begin(ctx, (side<0?'left':'right')+'-'+(depth?'front':'rear')+'-leg', 'region', undefined); try {
            const hip = [x + side * 68, y - 5 + depth * 22], knee = [x + side * (105 + depth * 8), y + 44], foot = [x + side * (84 + depth * 34), y + 100];
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [hip, knee, foot], depth ? C.tealLt : C.blue, 15))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, ...knee, 10))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[foot[0] - 12, foot[1]], [foot[0] + 12, foot[1]]], C.blueLt, 9)));
          } finally { window.EXPLAIN.parts.end(_partC2512); } }
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 100, y - 53, 200, 70, C.teal, 24))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + 65, y - 78, 57, 52, C.tealDk, 13))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 106, y - 58, 8, C.blueLt)));
        } else if (kind === 'drone') {
          for (const dx of [-1, 1]) for (const dy of [-1, 1]) { const _partC3117 = window.EXPLAIN.parts.begin(ctx, (dx<0?'left':'right')+'-'+(dy<0?'front':'rear')+'-rotor', 'region', undefined); try {
            const rx = x + dx * 103, ry = y + dy * 62;
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [rx, ry]], C.teal, 17))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, rx, ry, 13)));
            ctx.strokeStyle = F.rgba(C.blueLt, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rx, ry, 57, 15, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
            const a = phase * F.TAU * 6 * dx * dy;
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[rx - 54 * Math.cos(a), ry - 13 * Math.sin(a)], [rx + 54 * Math.cos(a), ry + 13 * Math.sin(a)]], C.blueLt, 7)));
          } finally { window.EXPLAIN.parts.end(_partC3117); } }
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 45, y - 30, 90, 60, C.tealDk, 20))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, y + 10, 12, C.blue)));
          window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, y - 45], [x, y - 110]], window.EXPLAIN.parts.progress(1), { color: C.amber, width: 4 })));
        } else {
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 30, y - 106, 60, 48, C.tealLt, 17))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 22, y - 94, 44, 14, C.ink, 6)));
          window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 43, y - 46, 86, 92, C.teal, 22))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x, y - 10, 17)));
          for (const s of [-1, 1]) {
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + s * 44, y - 32], [x + s * (65 + wave * 2), y + 9], [x + s * 71, y + 51]], C.tealLt, 16)));
            window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x + s * 65, y + 9, 10)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + s * 24, y + 45], [x + s * 28, y + 76], [x + s * 37, y + 110]], C.blue, 20)));
            window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x + s * 28, y + 76, 12))); window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x + s * 37 - 22, y + 106, 44, 14, C.blueLt, 7)));
          }
        }
        window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, y, 136, window.EXPLAIN.parts.hot(null, o.highlight === kind), o.t)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, d.lines[0], x + 95, y + 28, x - 158, 530, Object.assign({}, o, { p }), { sub: d.lines[1] })));
      });
    } finally { window.EXPLAIN.parts.end(_partC1301); } }); ctx.restore();
  }
  H.register('robotTypes', { draw, library });
})();
