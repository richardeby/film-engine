/* EXPLAIN.robotLoop.draw(ctx, V, {p=1,t=0,labels=true,alpha=1,
     highlight:'sense'|'think'|'act'|'world', phase:0..1}).
   A generic feedback loop, with optional explicit phase instead of t/6.
   Labels are an abstraction, not a mandated serial software architecture. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(o.t / 6, 1);
    const xs = [240, 640, 1040], keys = ['sense', 'think', 'act'];
    const labels = ['Sense', 'Think', 'Act'], subs = ['Measurements', 'Estimate + decide', 'Motor commands'];
    for (let i = 0; i < 3; i++) window.EXPLAIN.parts.part(ctx, keys[i], 'group', () => (H.part(ctx, o, i, 4, xs[i], 310, (p) => {
      const x = xs[i]; window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 150, 210, 300, 200, i === 1 ? C.blue : C.tealDk, 28)));
      for (let k = 0; k < 5; k++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 100 + k * 50, 388, 3, C.blueLt, 0.5)));
      if (i === 0) { window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 65, 258, 130, 85, C.teal))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x, 299, 32))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 10, 290, 7, C.tealLt))); }
      if (i === 1) {
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 45, 250, 90, 90, C.ink, 15)));
        for (let k = 0; k < 4; k++) { window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 60, 262 + 22 * k], [x - 45, 262 + 22 * k]], C.tealLt, 4))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 45, 262 + 22 * k], [x + 60, 262 + 22 * k]], C.tealLt, 4))); }
        window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 25, 315], [x, 275], [x + 25, 315]], o.t, p)));
      }
      if (i === 2) {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 65, 340], [x - 25, 270], [x + 55, 295]], C.tealLt, 22)));
        window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 65, 340))); window.EXPLAIN.parts.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 25, 270))); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 55, 280], [x + 55, 309]], C.blueLt, 7)));
      }
      window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, 300, 76, window.EXPLAIN.parts.hot(null, o.highlight === keys[i]), o.t)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx, labels[i], x, 253, x - 95, 181, Object.assign({}, o, { p }))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.text(ctx, subs[i], x, 466, o, { align: 'center' }))));
    })));
    window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[400, 307], [475, 307]], phase * 12, window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p), 1, 4)))));
    window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[800, 307], [875, 307]], phase * 12 - 0.6, window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p), 2, 4)))));
    window.EXPLAIN.parts.part(ctx, 'world', 'group', () => (H.part(ctx, o, 3, 4, 640, 567, (p) => {
      window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, 440, 525, 400, 85, C.indigo, 24)));
      window.EXPLAIN.parts.leaf(ctx, "robot-world", 'label', () => (H.text(ctx, 'Robot + world', 640, 578, o, { align: 'center' })));
      window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[1040, 490], [1040, 567], [865, 567]], phase * 12 - 1.2, p)));
      window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[415, 567], [240, 567], [240, 490]], phase * 12 - 1.8, p)));
      window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, 640, 565, 112, window.EXPLAIN.parts.hot(null, o.highlight === 'world'), o.t)));
    })));
    ctx.restore();
  }
  H.register('robotLoop', { draw });
})();
