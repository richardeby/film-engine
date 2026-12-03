/* EXPLAIN.threeAct.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,names,
   beats:[{at:0..1,label:string}]}). Up to six beats; optional names: three act labels.
   highlight: setup|confrontation|resolution, beat0..beat5, or index (acts 0..2,
   beats 3..8). Shared state conventions in _helpers.js. Positions are illustrative. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const defaults = [{ at: 0.12, label: 'Inciting\nincident' }, { at: 0.25, label: 'Plot point 1' },
    { at: 0.5, label: 'Midpoint' }, { at: 0.75, label: 'Plot point 2' },
    { at: 0.88, label: 'Climax' }, { at: 0.99, label: 'Resolution' }];
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Three-act structure', 'One screenwriting model; beat positions are illustrative.')));
    const acts = ['Setup', 'Confrontation', 'Resolution'], keys = ['setup', 'confrontation', 'resolution'];
    const boxes = [[80, 264], [360, 560], [936, 264]];
    boxes.forEach(([x, w], i) => { return window.EXPLAIN.parts.part(ctx, String(keys[i]), 'card', () => {
      const p = window.EXPLAIN.parts.progress(H.st(s, i, 3)), h = H.hi(s, keys[i], i);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 300, w, 145, p, i === 1 ? C.blue : C.teal, h)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, 'Act ' + (i + 1), x + w / 2, 349, p, { align: 'center', color: C.textDim })));
        window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.text(ctx, Array.isArray(s.names) ? H.str(s.names[i], acts[i]) : acts[i], x + w / 2, 407, p, { align: 'center' })));
      }
    }); });
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[80, 477], [1200, 477]], s.p, C.blueLt)));
    const beats = (Array.isArray(s.beats) ? s.beats : defaults).slice(0, 6);
    beats.forEach((raw, i) => { return window.EXPLAIN.parts.part(ctx, String('beat' + i), 'group', () => {
      const b = H.options(raw), at = F.clamp(H.num(b.at, (i + 0.5) / Math.max(1, beats.length))), x = 80 + 1120 * at;
      const p = window.EXPLAIN.parts.progress(H.st(s, i, beats.length)), h = H.hi(s, 'beat' + i, i + 3);
      const top = i % 2 === 0, ly = top ? 190 : 570, by = top ? 270 : 477;
      const lx = !Array.isArray(s.beats) ? [70, 285, 560, 790, 1000, 1025][i] : Math.max(70, Math.min(1000, x - 60));
      if (top) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 270], [x, 298]], p, C.amber, 3)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x, by, 10, p, h ? C.coral : C.amber, s.t, h)));
      const text = H.str(b.label, 'Beat ' + (i + 1)).split('\n');
      window.EXPLAIN.parts.leaf(ctx, "label-text-0", 'label', () => (H.stageName(ctx, s, [x, by], lx, ly, text[0], p, { sub: text[1], color: h ? C.coral : C.amber })));
    }); });
  }); }
  H.register('threeAct', draw, { defaults });
})();
