/* EXPLAIN.stringsLandscape.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'landscape'|'tests',parts,only,except}). Qualitative landscape and
   testability debate. No claimed count/probability of vacua or universes.
   Parts landscape: possibilities/{heading,branch-a/b/c}, vacuum-a/b/c,
   challenge. Tests: model,prediction,data,arrow-1/2,challenge. Both: title,
   note,status. t gently pulses selected marks; positions carry no data. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const tests = o.mode === 'tests';
      K.title(ctx, s, tests ? 'Testability: what would the model predict?' : 'The landscape problem', tests ?
        'Testing a model differs from testing the whole framework' :
        'Compactifications can give different low-energy physics');
      if (tests) {
        const cards = [
          ['model', ['Specify', 'a model'], ['Choose geometry', 'and parameters']],
          ['prediction', ['Predict', 'observables'], ['Particles or', 'cosmic signals']],
          ['data', ['Compare', 'with data'], ['Exclude models', 'or constrain them']]
        ];
        cards.forEach(([id, head, body], i) => K.part(ctx, s, id, 'card', q => {
          const x = 56 + i * 402;
          K.box(ctx, q, x, 196, 364, 294, C.indigo);
          K.contentLines(ctx, q, 'heading', head, x + 24, 251, { size: 40, leading: 47 });
          K.contentLines(ctx, q, 'description', body, x + 24, 390, { color: C.blueLt });
        }, i, 3));
        [0, 1].forEach(i => K.part(ctx, s, 'arrow-' + (i + 1), 'edge', q =>
          K.arrow(ctx, q, [[426 + i * 402, 334], [447 + i * 402, 334]], C.amber)));
        K.label(ctx, s, 'challenge', 'Many proposed signals are indirect and model-dependent.', 56, 567);
        K.note(ctx, s, 'Ruling out one model need not rule out the entire framework.');
      } else {
        K.part(ctx, s, 'possibilities', 'group', q => {
          K.label(ctx, q, 'heading', 'Choices of compact geometry and fields', 640, 184, { align: 'center' });
          ['a', 'b', 'c'].forEach((id, i) => K.part(ctx, q, 'branch-' + id, 'edge', r =>
            K.arrow(ctx, r, [[640, 206], [640, 234], [238 + i * 402, 277]], C.blueLt)));
        });
        ['a', 'b', 'c'].forEach((id, i) => K.part(ctx, s, 'vacuum-' + id, 'card', q => {
          const x = 56 + i * 402, cx = x + 182;
          K.box(ctx, q, x, 295, 364, 197, C.tealDk);
          K.content(ctx, q, 'heading', 'Vacuum ' + id.toUpperCase(), cx, 345, { size: 40, align: 'center' });
          K.contentLines(ctx, q, 'description', ['Possible fields', 'and constants'], cx, 412, { align: 'center' });
          K.part(ctx, q, 'mark', 'mark', r => K.dot(ctx, r, cx, 472, 5 + r.hot * Math.sin(s.t * 2), C.tealLt));
        }, i, 3));
        K.label(ctx, s, 'challenge', 'Which vacuum, if any, describes our universe?', 56, 567);
        K.note(ctx, s, 'Illustrative possibilities; not a count of universes.');
      }
      K.status(ctx, s);
    });
  }
  H.register('stringsLandscape', { draw });
})();
