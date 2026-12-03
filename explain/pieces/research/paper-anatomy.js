/* EXPLAIN.paperAnatomy.draw(ctx,V,{p,t,labels,highlight,questions,title}).
   questions: six short question strings, defaults below. highlight:abstract|
   introduction|methods|results|discussion|references. Conventional IMRaD map;
   journal formats vary. Rows are not proportional to section length. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  const parts = ['Abstract', 'Introduction', 'Methods', 'Results', 'Discussion', 'References'];
  const questions = ['What is the overview?', 'Why this question?', 'How was it studied?', 'What was found?', 'What does it mean?', 'What sources were cited?'];
  const keys = ['abstract', 'introduction', 'methods', 'results', 'discussion', 'references'];
  H.register('paperAnatomy', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'The anatomy of a research paper', 'Find the section that answers your question')));
    const q = H.arr(S.questions, questions);
    for (let i = 0; i < 6; i++) {
      const y = 155 + i * 73;
      window.EXPLAIN.parts.part(ctx, String(keys[i]), 'card', () => (H.card(ctx, S, keys[i], 65, y, 345, 60, parts[i], i, 6, i % 2 ? C.indigo : C.tealDk)));
      window.EXPLAIN.parts.part(ctx, 'label-' + String(keys[i]), 'label', () => (H.call(ctx, S, keys[i], 435, y + 30, 600, y + 39, H.str(q[i], questions[i]), null, 'right', i, 6)));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-simplified-imra-d-style-map-journal-formats-vary-abstracts-s", 'label', () => (H.note(ctx, S, 'Simplified IMRaD-style map; journal formats vary.\nAbstracts summarise. Methods and limitations need full reading.')));
  }, { sections: keys.slice() });
})();
