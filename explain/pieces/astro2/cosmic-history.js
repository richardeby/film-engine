/* [astro2] EXPLAIN.cosmicHistory.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'early'|'late', phase:0..1,
     highlight:'inflation'|'plasma'|'atoms'|'stars'|'galaxies'|'today'}).
   .events is the ordered six-entry library; .draw also takes events (1..3 objects
   {key,label,sub,kind}), heading, subtitle, note for other schematic timelines.
   Times are approximate. Equal visual spacing is explicitly NOT a time scale.
   Inflation is shown before the hot plasma era, as a proposed precursor. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  const events = [
    {key: 'inflation', label: 'Inflation', sub: 'Proposed early era', kind: 'inflation'},
    {key: 'plasma', label: 'Hot Big Bang', sub: 'Hot, dense plasma', kind: 'plasma'},
    {key: 'atoms', label: 'Neutral atoms', sub: '≈380,000 years', kind: 'atoms'},
    {key: 'stars', label: 'First stars', sub: '≈100–200 million yr', kind: 'stars'},
    {key: 'galaxies', label: 'Early galaxies', sub: 'In first billion yr', kind: 'galaxies'},
    {key: 'today', label: 'Today', sub: '≈13.8 billion yr', kind: 'today'}
  ];
  function icon(ctx, x, y, kind, s, i) { return A.scope(ctx, kind, 'region', () => {
    const R = F.rng(320 + i);
    A.leaf(ctx, "box", 'region', () => (A.box(ctx, x - 155, y - 112, 310, 224, F.rgba(C.navy, 0.6), A.light(s, kind) ? C.coral : C.tealDk)));
    if (kind === 'inflation') {
      const spread = F.lerp(0.65, 1.15, A.phase(s));
      for (let j = -2; j <= 2; j++) { A.scope(ctx, "detail-" + j, 'region', () => {
        A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[x - 110, y + j * 32 * spread], [x + 110, y + j * 32 * spread]], C.tealDk, 2)));
        A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[x + j * 45 * spread, y - 80], [x + j * 45 * spread, y + 80]], C.tealDk, 2)));
      }); }
      for (const sg of [-1, 1]) A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x + sg * 24, y], [x + sg * 110, y]], 1, {color: C.tealLt})));
    } else if (kind === 'plasma') {
      for (let j = 0; j < 40; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
        const px = x - 125 + R() * 250, py = y - 85 + R() * 170;
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px + Math.sin(s.t + j) * 3, py, 3 + j % 3, 3 + j % 3, j % 2 ? C.amber : C.coral)));
        if (j % 9 === 0) A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, px, py, 24, C.amber, 0.18)));
      }); }
    } else if (kind === 'atoms') {
      // Symbolic neutral hydrogen; diffuse electron cloud, not a classical orbit.
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x - 28, y, 55, 55, F.rgba(C.blue, 0.2), F.rgba(C.blueLt, 0.5))));
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x - 28, y, 11, 11, C.coral)));
      for (let j = 0; j < 34; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
        const a = R() * F.TAU, r = Math.sqrt(R()) * 49;
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x - 28 + Math.cos(a) * r, y + Math.sin(a) * r, 1.7, 1.7, C.blueLt)));
      }); }
      for (let j = -1; j <= 1; j++) A.scope(ctx, "ray-" + j, 'region', () => (F.arrow(ctx, [[x + 45, y + j * 45], [x + 124, y + j * 45]], 1, {color: C.amber, width: 3})));
    } else if (kind === 'stars') {
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x, y, 112, 73, F.rgba(C.teal, 0.17))));
      for (let j = 0; j < 18; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
        const px = x - 100 + R() * 200, py = y - 60 + R() * 120;
        A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, px, py, 10 + j % 4 * 3, C.amber, 0.2 + 0.05 * Math.sin(s.t + j))));
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px, py, 2.5, 2.5, C.amberCore)));
      }); }
    } else if (kind === 'galaxies') {
      // Irregular clumps, not a claim that first galaxies were modern spirals.
      for (let j = 0; j < 5; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
        const px = x + (R() - 0.5) * 185, py = y + (R() - 0.5) * 110;
        A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, px, py, 30, 20, F.rgba(C.teal, 0.35))));
        for (let k = 0; k < 10; k++) A.scope(ctx, "ring-" + k, 'region', () => (A.ellipse(ctx, px + (R() - 0.5) * 40, py + (R() - 0.5) * 25, 2, 2, C.amberCore)));
      }); }
    } else A.leaf(ctx, "galaxy", 'region', () => (A.galaxy(ctx, x, y, 110, C.tealLt, s.t)));
  }); }
  function draw(ctx, V, o = {}) {
    A.stage(ctx, V, o, s => {
      const custom = Array.isArray(s.events) && s.events.length > 0;
      const ev = custom ? s.events.filter(e => e && typeof e.label === 'string').slice(0, 3) : events.slice(s.mode === 'late' ? 3 : 0, s.mode === 'late' ? 6 : 3);
      A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, s.heading || 'History of the universe', s.subtitle || (custom ? 'Schematic sequence' : s.mode === 'late' ? 'Approximate ages since the hot Big Bang' : 'Early hot state ≈13.8 billion years ago'))));
      A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[100, 415], [1180, 415]], C.tealDk, 6, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
      ev.forEach((e, i) => { return A.scope(ctx, e.key, 'region', () => {
        const x = ev.length === 1 ? 640 : 230 + i * 820 / (ev.length - 1), b = window.EXPLAIN.parts.progress(A.build(s, i, ev.length));
        A.scope(ctx, "event-icon", 'region', () => (A.pop(ctx, x, 292, b, () => icon(ctx, x, 292, e.kind || e.key, s, i))));
        A.scope(ctx, "timeline-marker", 'region', () => (A.pop(ctx, x, 415, b, () => A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x, 415, 9, 9, A.light(s, e.key) ? C.coral : C.tealLt))))));
        A.reference(ctx, "callout", 'label', () => (A.nameCall(ctx, s, e.label, e.sub || '', x, 415, x - 160, 480, {i, n: ev.length})));
      }); });
      A.leaf(ctx, "Sequence schematic; spacing is not elapsed time.", 'label', () => (A.note(ctx, s, 'Sequence schematic; spacing is not elapsed time.', 638)));
      A.leaf(ctx, "note", 'label', () => (A.note(ctx, s, s.note || (custom ? 'Symbols are illustrative.' : s.mode === 'late' ? 'First-star timing is estimated; symbols are illustrative.' : 'Inflation is proposed; atoms let CMB light travel freely.'))));
    });
  }
  EX.cosmicHistory = {draw, events}; EX.parts.attach(EX.cosmicHistory, "cosmicHistory"); EX.pieces.cosmicHistory = EX.cosmicHistory;
})();
