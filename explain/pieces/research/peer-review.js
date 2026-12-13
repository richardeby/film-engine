/* EXPLAIN.peerReview.draw(ctx,V,{p,t,labels,highlight,mode,title}).
   mode:'journal' (default)|'open'; highlight:submit|editor|review|revise|accept|
   reject|publish|preprint|replicate. Simplified paths; no promise of acceptance. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C, K=EXPLAIN.kit;
  K.register('peerReview',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Peer review and publication', S.mode === 'open' ? 'Preprints and replication are separate parts of the process' : 'Review informs an editorial decision; revision can repeat')));
    if (S.mode === 'open') {
      K.scope(ctx,{id:String('submit'),kind:'card'},() => (H.card(ctx, S, 'submit', 60, 225, 290, 120, 'Manuscript', 0, 4)));
      K.scope(ctx,{id:String('preprint'),kind:'card'},() => (H.card(ctx, S, 'preprint', 490, 170, 320, 125, 'Preprint\nPublic draft', 1, 4, C.indigo)));
      K.scope(ctx,{id:String('review'),kind:'card'},() => (H.card(ctx, S, 'review', 490, 420, 320, 125, 'Journal\npeer review', 2, 4)));
      K.scope(ctx,{id:'edge-' + String('preprint'),kind:'edge'},() => (H.arrow(ctx, S, 'preprint', [[350, 255], [475, 230]], 1, 4)));
      K.scope(ctx,{id:'edge-' + String('review'),kind:'edge'},() => (H.arrow(ctx, S, 'review', [[350, 320], [410, 320], [410, 480], [475, 480]], 2, 4)));
      K.scope(ctx,{id:String('replicate'),kind:'card'},() => (H.card(ctx, S, 'replicate', 935, 280, 290, 150, 'Independent\nreplication', 3, 4)));
      K.scope(ctx,{id:'edge-' + String('replicate'),kind:'edge'},() => (H.arrow(ctx, S, 'replicate', [[810, 230], [880, 230], [925, 295]], 3, 4, [6, 5])));
      K.scope(ctx,{id:'edge-' + String('replicate'),kind:'edge'},() => (H.arrow(ctx, S, 'replicate', [[810, 480], [880, 480], [925, 410]], 3, 4, [6, 5])));
      K.scope(ctx,{id:"label-preprints-usually-precede-formal-journal-peer-review-replica",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Preprints usually precede formal journal peer review.\nReplication tests findings with new data; it is not guaranteed.')));
    } else {
      const nodes = [
        ['submit', 55, 185, 'Submit'], ['editor', 360, 185, 'Editor'], ['review', 665, 185, 'Reviewers'], ['revise', 970, 185, 'Revision'],
        ['reject', 360, 455, 'Reject'], ['accept', 665, 455, 'Accept'], ['publish', 970, 455, 'Publish']];
      nodes.forEach((n, i) => K.scope(ctx,{id:String(n[0]),kind:'card'},() => (H.card(ctx, S, n[0], n[1], n[2], 245, 100, n[3], i, 7, n[0] === 'reject' ? C.indigo : C.tealDk))));
      K.scope(ctx,{id:'edge-' + String('submit'),kind:'edge'},() => (H.arrow(ctx, S, 'submit', [[300, 235], [345, 235]], 1, 7)));
      K.scope(ctx,{id:'edge-' + String('review'),kind:'edge'},() => (H.arrow(ctx, S, 'review', [[605, 235], [650, 235]], 2, 7)));
      K.scope(ctx,{id:'edge-' + String('revise'),kind:'edge'},() => (H.arrow(ctx, S, 'revise', [[910, 235], [955, 235]], 3, 7)));
      K.scope(ctx,{id:'edge-' + String('editor'),kind:'edge'},() => (H.arrow(ctx, S, 'editor', [[785, 185], [785, 143], [480, 143], [480, 175]], 3, 7)));
      K.scope(ctx,{id:'edge-' + String('editor'),kind:'edge'},() => (H.arrow(ctx, S, 'editor', [[1090, 285], [1090, 350], [480, 350], [480, 300]], 4, 7)));
      K.scope(ctx,{id:'edge-' + String('reject'),kind:'edge'},() => (H.arrow(ctx, S, 'reject', [[425, 285], [425, 440]], 5, 7)));
      K.scope(ctx,{id:'edge-' + String('accept'),kind:'edge'},() => (H.arrow(ctx, S, 'accept', [[550, 285], [550, 350], [790, 350], [790, 440]], 5, 7)));
      K.scope(ctx,{id:'edge-' + String('publish'),kind:'edge'},() => (H.arrow(ctx, S, 'publish', [[910, 505], [955, 505]], 6, 7)));
      K.scope(ctx,{id:"label-decision",kind:'label',mode:'leaf'},() => (H.content(ctx, S, 'Decision', 565, 405, { color: C.textDim })));
      K.scope(ctx,{id:"label-editors-may-reject-before-review-or-decide-after-review-peer",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'Editors may reject before review or decide after review.\nPeer review checks work; publication does not establish truth.')));
    }
  })});
})();
