/* EXPLAIN.peerReview.draw(ctx,V,{p,t,labels,highlight,mode,title}).
   mode:'journal' (default)|'open'; highlight:submit|editor|review|revise|accept|
   reject|publish|preprint|replicate. Simplified paths; no promise of acceptance. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('peerReview', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Peer review and publication', S.mode === 'open' ? 'Preprints and replication are separate parts of the process' : 'Review informs an editorial decision; revision can repeat')));
    if (S.mode === 'open') {
      window.EXPLAIN.parts.part(ctx, String('submit'), 'card', () => (H.card(ctx, S, 'submit', 60, 225, 290, 120, 'Manuscript', 0, 4)));
      window.EXPLAIN.parts.part(ctx, String('preprint'), 'card', () => (H.card(ctx, S, 'preprint', 490, 170, 320, 125, 'Preprint\nPublic draft', 1, 4, C.indigo)));
      window.EXPLAIN.parts.part(ctx, String('review'), 'card', () => (H.card(ctx, S, 'review', 490, 420, 320, 125, 'Journal\npeer review', 2, 4)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('preprint'), 'edge', () => (H.arrow(ctx, S, 'preprint', [[350, 255], [475, 230]], 1, 4)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('review'), 'edge', () => (H.arrow(ctx, S, 'review', [[350, 320], [410, 320], [410, 480], [475, 480]], 2, 4)));
      window.EXPLAIN.parts.part(ctx, String('replicate'), 'card', () => (H.card(ctx, S, 'replicate', 935, 280, 290, 150, 'Independent\nreplication', 3, 4)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('replicate'), 'edge', () => (H.arrow(ctx, S, 'replicate', [[810, 230], [880, 230], [925, 295]], 3, 4, [6, 5])));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('replicate'), 'edge', () => (H.arrow(ctx, S, 'replicate', [[810, 480], [880, 480], [925, 410]], 3, 4, [6, 5])));
      window.EXPLAIN.parts.leaf(ctx, "label-preprints-usually-precede-formal-journal-peer-review-replica", 'label', () => (H.note(ctx, S, 'Preprints usually precede formal journal peer review.\nReplication tests findings with new data; it is not guaranteed.')));
    } else {
      const nodes = [
        ['submit', 55, 185, 'Submit'], ['editor', 360, 185, 'Editor'], ['review', 665, 185, 'Reviewers'], ['revise', 970, 185, 'Revision'],
        ['reject', 360, 455, 'Reject'], ['accept', 665, 455, 'Accept'], ['publish', 970, 455, 'Publish']];
      nodes.forEach((n, i) => window.EXPLAIN.parts.part(ctx, String(n[0]), 'card', () => (H.card(ctx, S, n[0], n[1], n[2], 245, 100, n[3], i, 7, n[0] === 'reject' ? C.indigo : C.tealDk))));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('submit'), 'edge', () => (H.arrow(ctx, S, 'submit', [[300, 235], [345, 235]], 1, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('review'), 'edge', () => (H.arrow(ctx, S, 'review', [[605, 235], [650, 235]], 2, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('revise'), 'edge', () => (H.arrow(ctx, S, 'revise', [[910, 235], [955, 235]], 3, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('editor'), 'edge', () => (H.arrow(ctx, S, 'editor', [[785, 185], [785, 143], [480, 143], [480, 175]], 3, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('editor'), 'edge', () => (H.arrow(ctx, S, 'editor', [[1090, 285], [1090, 350], [480, 350], [480, 300]], 4, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('reject'), 'edge', () => (H.arrow(ctx, S, 'reject', [[425, 285], [425, 440]], 5, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('accept'), 'edge', () => (H.arrow(ctx, S, 'accept', [[550, 285], [550, 350], [790, 350], [790, 440]], 5, 7)));
      window.EXPLAIN.parts.part(ctx, 'edge-' + String('publish'), 'edge', () => (H.arrow(ctx, S, 'publish', [[910, 505], [955, 505]], 6, 7)));
      window.EXPLAIN.parts.leaf(ctx, "label-decision", 'label', () => (H.content(ctx, S, 'Decision', 565, 405, { color: C.textDim })));
      window.EXPLAIN.parts.leaf(ctx, "label-editors-may-reject-before-review-or-decide-after-review-peer", 'label', () => (H.note(ctx, S, 'Editors may reject before review or decide after review.\nPeer review checks work; publication does not establish truth.')));
    }
  });
})();
