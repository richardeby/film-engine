/* EXPLAIN.stringsAlternatives.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'loops'|'approaches',parts,only,except}). Loop quantum gravity spin
   network icon or three distinct research programs (LQG, causal sets,
   asymptotic safety). Graph is abstract, not a lattice in ordinary space.
   Parts loops: network/{link-1..7,node-1..6}, area,volume,meaning;
   approaches: loops,causal-sets,safety. Both: title,note,status.
   t pulses highlighted nodes only; no graph evolution is claimed. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  const nodes = [[142, 293], [326, 206], [511, 291], [181, 470], [385, 463], [557, 401]];
  const links = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [5, 2], [1, 4]];
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const approaches = o.mode === 'approaches';
      K.title(ctx, s, approaches ? 'Other approaches to quantum gravity' : 'Loop quantum gravity: quantized geometry',
        approaches ? 'Different starting points; this is not an exhaustive list' : 'Spin networks label quantum states of spatial geometry');
      if (approaches) {
        [['loops', ['Loop quantum', 'gravity'], ['Quantize geometry', 'using spin networks']],
          ['causal-sets', ['Causal sets'], ['Discrete events', 'with causal order']],
          ['safety', ['Asymptotic', 'safety'], ['Seek a high-energy', 'fixed point']]].forEach(([id, head, body], i) =>
          K.part(ctx, s, id, 'card', q => {
            const x = 56 + i * 402;
            K.box(ctx, q, x, 185, 364, 362, C.indigo);
            K.contentLines(ctx, q, 'heading', head, x + 24, 245, { size: 40, leading: 47 });
            K.contentLines(ctx, q, 'description', body, x + 24, 409, { color: C.blueLt });
            K.part(ctx, q, 'mark', 'mark', r => K.dot(ctx, r, x + 180, 501, 7 + r.hot * Math.sin(s.t * 2), C.tealLt));
          }, i, 3));
        K.note(ctx, s, 'These pursue quantum gravity; their aims and methods differ.');
      } else {
        K.part(ctx, s, 'network', 'group', q => {
          links.forEach(([a, b], i) => K.part(ctx, q, 'link-' + (i + 1), 'edge', r =>
            K.line(ctx, r, [nodes[a], nodes[b]], C.teal, 7)));
          nodes.forEach(([x, y], i) => K.part(ctx, q, 'node-' + (i + 1), 'node', r =>
            K.dot(ctx, r, x, y, 15 + r.hot * (2 + Math.sin(s.t * 2)), C.blueLt)));
        });
        K.part(ctx, s, 'area', 'card', q => {
          K.box(ctx, q, 685, 175, 535, 162);
          K.contentLines(ctx, q, 'label', ['Links: spin labels', 'Discrete area spectrum'], 710, 227);
        });
        K.part(ctx, s, 'volume', 'card', q => {
          K.box(ctx, q, 685, 365, 535, 162);
          K.contentLines(ctx, q, 'label', ['Nodes: intertwiner data', 'Discrete volume spectrum'], 710, 417);
        });
        K.label(ctx, s, 'meaning', 'An abstract graph, not a literal grid of space.', 56, 585);
        K.note(ctx, s, 'Kinematic sketch; dynamics and classical limit omitted.');
      }
      K.status(ctx, s, 'Quantum-gravity proposals remain experimentally unconfirmed.');
    });
  }
  H.register('stringsAlternatives', { draw });
})();
