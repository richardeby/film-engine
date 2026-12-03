/* EXPLAIN.conflicts.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   types:['person','self','nature'],examples:[three strings]}).
   One to three types per frame: person,self,nature,society,technology,fate.
   highlight: type key or card index. Symbols illustrate obstacles, not moral
   judgments. The six categories overlap and are not an exhaustive taxonomy. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const types = {
    person: ['Person', 'A rival blocks\nthe doorway.'], self: ['Self', 'Fear clashes\nwith duty.'],
    nature: ['Nature', 'A storm blocks\nthe crossing.'], society: ['Society', 'A law bars\nentry.'],
    technology: ['Technology', 'A machine locks\nthe exit.'], fate: ['Fate', 'A prophecy\nforetells exile.'],
  };
  function obstacle(ctx, type, x, y, p, t) {
    if (type === 'person') window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.person(ctx, x, y, p, C.blueLt, t + 1, false)));
    else if (type === 'self') {
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.person(ctx, x, y, p, C.blueLt, t, true)));
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[x - 44, y - 55], [x - 70, y], [x - 44, y + 45]], p, C.coral)));
    } else if (type === 'nature') {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 66, y + 50], [x - 15, y - 45], [x + 8, y - 2], [x + 34, y - 29], [x + 74, y + 50]], p, C.blueLt, 8)));
      for (let i = 0; i < 3; i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 55 + i * 46, y - 75], [x - 64 + i * 46, y - 49]], p, C.tealLt, 4)));
    } else if (type === 'society') {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 63, y - 20], [x, y - 57], [x + 63, y - 20], [x - 63, y - 20]], p, C.blueLt, 6)));
      for (let i = -1; i <= 1; i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + i * 42, y - 10], [x + i * 42, y + 45]], p, C.blueLt, 11)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 66, y + 58], [x + 66, y + 58]], p, C.blueLt, 6)));
    } else if (type === 'technology') {
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x - 58, y - 49, 116, 104, p, C.blue)));
      for (let j = 0; j < 3; j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 40, y - 24 + j * 24], [x + 20, y - 24 + j * 24]], p, C.blueLt, 5)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 39, y + 28, 7, p, C.coral, t)));
    } else {
      // A symbolic written prophecy: no claim that real events are predetermined.
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x - 55, y - 58, 110, 125, p, C.blue)));
      for (let j = 0; j < 4; j++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 35, y - 33 + j * 23], [x + 31 - (j % 2) * 18, y - 33 + j * 23]], p, C.blueLt, 4)));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x + 44, y + 50, 12, p, C.amber, t, .4)));
    }
  }
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Types of conflict: person against...', 'Overlapping craft categories; examples are invented.')));
    const requested = Array.isArray(s.types) ? s.types.filter((k) => Object.prototype.hasOwnProperty.call(types, k)).slice(0, 3) : ['person', 'self', 'nature'];
    const list = requested.length ? requested : ['person', 'self', 'nature'];
    list.forEach((type, i) => { return window.EXPLAIN.parts.part(ctx, String(type), 'card', () => {
      const x = 55 + i * 405 + (3 - list.length) * 202.5, p = window.EXPLAIN.parts.progress(H.st(s, i, list.length)), h = H.hi(s, type, i);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 165, 360, 452, p, C.teal, h)));
      // Self is drawn as one person with a competing inward loop.
      if (type !== 'self') window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.person(ctx, x + 75, 365, p, C.tealLt, s.t, false)));
      obstacle(ctx, type, x + (type === 'self' ? 180 : 262), 365, p, s.t);
      if (type !== 'self') {
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[x + 115, 351], [x + 171, 351]], p, C.coral)));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[x + 171, 380], [x + 115, 380]], p, C.blueLt)));
      }
       {
        window.EXPLAIN.parts.leaf(ctx, "label-types-type-0", 'label', () => (H.nameCall(ctx, s, [x + (type === 'self' ? 180 : 262), 312], x + 25, 235, types[type][0], p, { color: h ? C.coral : C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.lines(ctx, Array.isArray(s.examples) ? H.str(s.examples[i], types[type][1]) : types[type][1], x + 180, 516, p, { align: 'center', weight: 400 })));
      }
    }); });
  }); }
  H.register('conflicts', draw, { types });
})();
