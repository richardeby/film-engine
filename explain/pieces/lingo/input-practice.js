/* EXPLAIN.inputPractice.draw(ctx, V, o)
   p,t,alpha,labels,highlight ('input'|'output'|'feedback'), phase:0..1 optional
   holds the travelling practice cue; otherwise t drives it. The cue is a visual
   reading guide, not a measured learning rate. nodes:[{id,label,lines:[...]}]
   replaces the 3 nodes; theory:[line,line] replaces the two-line theory caption.
   Krashen's i+1 is marked as a hypothesis. The loop additionally draws on output
   and interaction research; it is NOT a diagram of Krashen's theory alone. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const nodes = [
    { id: 'input', label: 'Input', lines: ['listen / read', 'understand meaning'] },
    { id: 'output', label: 'Output', lines: ['speak / write', 'try expressing meaning'] },
    { id: 'feedback', label: 'Feedback', lines: ['notice / clarify / revise'] },
  ];
  const positions = [[300, 275], [980, 275], [640, 493]];
  const paths = [[[520, 275], [610, 259], [760, 275]], [[980, 358], [972, 445], [866, 493]], [[414, 493], [310, 445], [300, 358]]];
  function draw(ctx, V, options) {
    H.scope(ctx, V, options, (o) => {
      H.heading(ctx, o, 'Input, output, feedback', 'A learning loop: input + output + interaction research');
      const data = (Array.isArray(o.nodes) ? o.nodes : nodes).filter((d) => d && typeof d.label === 'string' && Array.isArray(d.lines)).slice(0, 3);
      const phase = Number.isFinite(o.phase) ? F.mod(o.phase, 1) : F.mod(o.t / 9, 1);
      paths.forEach((pts, i) => { return window.EXPLAIN.parts.part(ctx,String(['input-to-notice','notice-to-practice','practice-to-input'][i]),'edge',()=>{
        const q = window.EXPLAIN.parts.progress(F.stagger(o.p, i, 3));
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, pts, F.ease.out(q), { color: C.tealLt, width: 4 })));
        if (q > 0.95) window.EXPLAIN.parts.leaf(ctx,String("spark"),'mark',()=> (F.spark(ctx, F.poly(F.sample(pts, false, 10)), phase * 3 - i, 0.18, C.amber, 4, 0.9)));
      }); });
      data.forEach((d, i) => window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, data.length, positions[i][0], positions[i][1], (q) => {
        const active = F.bump(phase * 3, i, 0.38), hi = H.highlight(o, d.id);
        H.box(ctx, -214, -75, 428, 150, i === 1 ? C.blue : C.teal, hi);
        H.dot(ctx, -188, -46, 5 + active * 2, C.amber);
        if (active) window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, -188, -46, 26, C.amber, active * 0.5)));
        {
          H.text(ctx, d.label, 0, -28, q, { size: 42, align: 'center' });
          d.lines.slice(0, 2).forEach((s, j) => window.EXPLAIN.parts.part(ctx,String(s),'group',()=> ((H.text(ctx, s, 0, 19 + j * 43, q, { align: 'center', weight: 400, color: C.textDim })))));
        }
      }))));
      H.callout(ctx, o, 'Meaning first', 300, 200, 78, 163);
      const theory = Array.isArray(o.theory) ? o.theory : [
        'Krashen’s input hypothesis: i + 1',
        'Understand language a little beyond your current level.',
      ];
      if (o.labels) theory.slice(0, 2).forEach((s, i) => window.EXPLAIN.parts.part(ctx,String(s),'group',()=> (H.text(ctx, s, 56, 624 + i * 52, o.p,
        { color: i ? C.textDim : C.amberCore, weight: i ? 400 : 600 }))));
    });
  }
  H.register('inputPractice', { draw, nodes });
})();
