/* EXPLAIN.langTree.draw(ctx,V,{p,t,labels,page:0|1,highlight:languageId})
   A deliberately selective influence graph, NOT a single-parent genealogy.
   Library records carry year AND milestone: early research languages had no
   modern public release. '*' on a year means a research/report milestone.
   Exported nodes/edges are the audit data; FACTS-LANG.md defines every date.
   page 0: early languages; page 1: modern languages + repeated C/C++/ML. */
(function () {
  'use strict';
  const C = FLAT.C, H = EXPLAIN.langHelpers;
  const nodes = [
    ['fortran', 'FORTRAN', 1957, 'compiler', false],
    ['lisp', 'Lisp', 1958, 'early implementation', true],
    ['algol', 'ALGOL', 1958, 'ALGOL 58 report', true],
    ['cobol', 'COBOL', 1960, 'initial report / implementations', true],
    ['c', 'C', 1972, 'early language', true],
    ['smalltalk', 'Smalltalk', 1972, 'Smalltalk-72 research system', true],
    ['ml', 'ML', 1973, 'early LCF metalanguage', true],
    ['cpp', 'C++', 1985, 'Release 1.0', false],
    ['python', 'Python', 1991, '0.9.0', false],
    ['java', 'Java', 1995, 'public alpha (1.0 in 1996)', false],
    ['js', 'JavaScript', 1995, 'Netscape browser release', false],
    ['cs', 'C#', 2000, 'public preview (1.0 in 2002)', false],
    ['go', 'Go', 2009, 'public open-source release', false],
    ['rust', 'Rust', 2012, '0.1 (announced in 2010)', false],
    ['swift', 'Swift', 2014, '1.0', false],
    ['ts', 'TypeScript', 2012, '0.8 public release', false],
    ['kotlin', 'Kotlin', 2012, 'M1 preview (announced in 2011)', false],
  ].map(([id, name, year, milestone, research]) => ({ id, name, year, milestone, research }));
  // Omitted intermediates are explicitly dashed (ALGOL -> C via CPL/BCPL/B).
  const edges = [
    { from: 'fortran', to: 'algol', kind: 'influence' },
    { from: 'algol', to: 'c', kind: 'via CPL / BCPL / B' },
    { from: 'lisp', to: 'smalltalk', kind: 'influence' },
    { from: 'lisp', to: 'ml', kind: 'influence' },
    { from: 'c', to: 'cpp', kind: 'extension' },
    { from: 'cpp', to: 'java', kind: 'influence' },
    { from: 'cpp', to: 'cs', kind: 'influence' },
    { from: 'c', to: 'go', kind: 'influence' },
    { from: 'cpp', to: 'rust', kind: 'influence' },
    { from: 'ml', to: 'rust', kind: 'influence' },
    { from: 'rust', to: 'swift', kind: 'influence' },
    { from: 'js', to: 'ts', kind: 'extension' },
    { from: 'java', to: 'kotlin', kind: 'influence' },
  ];
  const layouts = [
    { fortran: [180, 210], algol: [600, 210], c: [1070, 210], lisp: [180, 390], smalltalk: [600, 390], cpp: [1070, 390], cobol: [180, 570], ml: [600, 570], python: [1070, 570] },
    { c: [175, 210], cpp: [485, 210], ml: [795, 210], js: [1105, 210], go: [175, 390], java: [485, 390], rust: [795, 390], ts: [1105, 390], cs: [175, 570], kotlin: [485, 570], swift: [795, 570] },
  ];
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), page = o.page === 1 ? 1 : 0, layout = layouts[page], ids = Object.keys(layout);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Language family: selected influences', 'Years: first public release, or *early research/report milestone.', o)));
    edges.filter((e) => layout[e.from] && layout[e.to]).forEach((e, i) => { const _partC3259 = window.EXPLAIN.parts.begin(ctx, 'influence-'+e.from+'-to-'+e.to, 'edge', undefined); try {
      const a = layout[e.from], b = layout[e.to], horizontal = a[1] === b[1];
      const active = window.EXPLAIN.parts.hot(null, o.highlight === e.from) || window.EXPLAIN.parts.hot(null, o.highlight === e.to);
      let path;
      if (horizontal) path = [[a[0] + 124, a[1]], [b[0] - 124, b[1]]];
      else if (a[0] === b[0]) path = [[a[0], a[1] + 50], [b[0], b[1] - 50]];
      else if (b[1] - a[1] > 180) {
        // Long links travel in a gutter, never through an intermediate card.
        const lane = b[0] < a[0] ? 28 : 640;
        path = [[a[0], a[1] + 50], [a[0], a[1] + 104], [lane, a[1] + 104], [lane, b[1]], [b[0] - 124, b[1]]];
      } else {
        // Orthogonal routing in the empty 80px inter-row band.
        const mid = a[1] + 90 + (i % 3) * 12;
        path = [[a[0], a[1] + 50], [a[0], mid], [b[0], mid], [b[0], b[1] - 50]];
      }
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, path, window.EXPLAIN.parts.progress(H.part(o, ids.indexOf(e.to), ids.length)), active ? C.amber : C.blueLt, e.kind.startsWith('via') ? [8, 7] : undefined)));
      if (active) window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, path, o)));
    } finally { window.EXPLAIN.parts.end(_partC3259); } });
    ids.forEach((id, i) => { const _partC4293 = window.EXPLAIN.parts.begin(ctx, id, 'card', undefined); try {
      const n = nodes.find((q) => q.id === id), [x, y] = layout[id];
      window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, 248, 100, [n.name, n.year + (n.research && H.annotationEnabled(o, 'date-footnote') ? '*' : '')], window.EXPLAIN.parts.progress(H.part(o, i, ids.length)), i % 2 ? C.blue : C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === id))));
    } finally { window.EXPLAIN.parts.end(_partC4293); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, page ? 'Selected links only. Missing arrows do not mean no influence.' : 'Dashed: intermediates omitted. Not a time scale; see date notes.', o)));
    H.end(ctx);
  }
  H.register('langTree', { draw, nodes, edges });
})();
