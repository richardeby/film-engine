/* EXPLAIN.stringsDimensions.draw(ctx,V,{p,t,alpha,labels,highlight,
   compact:0.5 [0,1],parts,only,except}). compact reduces the drawn circular
   direction in a cylinder analogy. It is NOT a measured compactification radius.
   Six-dimensional Calabi-Yau icon is deliberately symbolic, not a manifold mesh
   or faithful projection. 9 space+1 time is the critical superstring context;
   not every string construction compactifies identically. Parts: title,
   cylinder/{surface,long-direction,circle-direction,label}, calabi-yau/{shape,
   label,meaning}, count, note, status. t changes the icon's drawing angle only. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const compact = H.unit(o.compact, 0.5), radius = F.lerp(76, 18, compact);
      K.title(ctx, s, 'Extra dimensions can be compact', 'Superstrings: 9 spatial dimensions + 1 time dimension');
      K.part(ctx, s, 'cylinder', 'group', q => {
        K.part(ctx, q, 'surface', 'region', r => {
          K.box(ctx, r, 92, 335 - radius, 484, radius * 2, C.tealDk, 4);
          K.line(ctx, r, [[92, 335 - radius], [576, 335 - radius]], C.tealLt, 3);
          K.line(ctx, r, [[92, 335 + radius], [576, 335 + radius]], C.tealLt, 3);
        });
        K.part(ctx, q, 'circle-direction', 'region', r => {
          const pts = Array.from({ length: 81 }, (_, i) => [340 + 27 * Math.cos(i / 80 * F.TAU), 335 + radius * Math.sin(i / 80 * F.TAU)]);
          K.line(ctx, r, pts, C.amber, 5);
          K.label(ctx, r, 'label', 'Small circular direction', 64, 464);
          K.line(ctx, r, [[340, 335 + radius + 8], [340, 425]], C.amber, 2);
        });
        K.part(ctx, q, 'long-direction', 'edge', r => {
          K.arrow(ctx, r, [[94, 218], [570, 218]], C.tealLt);
          K.label(ctx, r, 'label', 'Large direction', 94, 188);
        });
        K.label(ctx, q, 'label', 'Analogy: 1 large + 1 small', 56, 520, { color: C.textDim });
      });
      K.part(ctx, s, 'calabi-yau', 'group', q => {
        K.part(ctx, q, 'shape', 'region', r => {
          // Original flat teaching symbol. No claim to embed a six-real-dimensional manifold.
          for (let j = 0; j < 5; j++) {
            const pts = Array.from({ length: 97 }, (_, i) => {
              const a = i / 96 * F.TAU, twist = j * F.TAU / 5 + 0.12 * Math.sin(s.t);
              const u = 118 * Math.cos(a) * (0.76 + 0.24 * Math.cos(3 * a));
              const v = 56 * Math.sin(a);
              return [953 + u * Math.cos(twist) - v * Math.sin(twist), 330 + u * Math.sin(twist) + v * Math.cos(twist)];
            });
            K.polygon(ctx, r, pts, j % 2 ? C.indigo : C.tealDk);
            K.line(ctx, r, pts, j % 2 ? C.blueLt : C.tealLt, 3);
          }
        });
        K.label(ctx, q, 'label', 'Calabi–Yau schematic', 953, 188, { align: 'center', size: 38 });
        K.lines(ctx, q, 'meaning', ['Symbol for a compact', 'six-dimensional space'], 953, 476, { align: 'center' });
      });
      K.label(ctx, s, 'count', 'Common models: 3 large + 6 compact spatial dimensions.', 56, 589);
      K.note(ctx, s, 'Enlarged symbols, not a literal six-dimensional view.');
      K.status(ctx, s);
    });
  }
  H.register('stringsDimensions', { draw });
})();
