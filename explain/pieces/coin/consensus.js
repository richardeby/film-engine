/* [coin-lab] EXPLAIN.consensus.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'conflict'|'fork'='conflict', resolved:0..1 (default clamp(t/3)),
   payees:['Bob','Carol']}). highlight:'A'|'B'|'tip'.
   Bitcoin-like PoW fork choice: valid chain with greatest accumulated work.
   Fixed fork has equal work per block; A grows by two blocks, B becomes stale.
   It is a selected example, not a finality guarantee or a general simulator.
   Both transactions spend the SAME UTXO; each is individually valid on its
   branch, but no valid history contains both. No peer/head-count voting. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers;
  function conflict(ctx, s, o) {
    H.heading(ctx, s, 'One output. Two conflicting spends.');
    window.EXPLAIN.parts.part(ctx,String("input"),'card',()=> (H.card(ctx, s, 56, 306, 280, 160, { color: C.teal }, () => {
      H.words(ctx, s, 'Same UTXO', 196, 371, { align: 'center' });
      (H.words(ctx, s, 'One spend', 196, 427, { align: 'center', color: C.amber }));
    })));
    [220, 436].forEach((y, i) => { return window.EXPLAIN.parts.part(ctx,String(i?'B':'A'),'group',()=>{
      const letter = i ? 'B' : 'A';
      H.arrow(ctx, s, [[351, 386], [394, 386], [394, y + 62], [466, y + 62]], { flow: true, phase: i * 0.5, i, n: 2 });
      H.card(ctx, s, 482, y, 302, 125, { color: i ? C.blue : C.teal, i, n: 2, active: window.EXPLAIN.parts.hot(null,o.highlight === letter) }, () => {
        H.words(ctx, s, 'Transaction ' + letter, 633, y + 51, { align: 'center' });
        H.words(ctx, s, 'Pay ' + H.short((o.payees || [])[i], i ? 'Carol' : 'Bob', 10), 633, y + 100, { align: 'center', color: C.amber });
      });
      H.arrow(ctx, s, [[800, y + 62], [843, y + 62], [907, 386]], { i, n: 2 });
    }); });
    window.EXPLAIN.parts.part(ctx,String("validate"),'card',()=> (H.card(ctx, s, 923, 277, 301, 230, { color: C.blue }, () => {
      H.words(ctx, s, 'Validate', 1073, 338, { align: 'center', size: 40 });
      (H.words(ctx, s, 'A or B', 1073, 402, { align: 'center', color: C.amber }));
      (H.words(ctx, s, 'Never both', 1073, 463, { align: 'center', color: C.coral }));
    })));
    H.callout(ctx, s, 1073, 277, 1224, 178, 'One valid history', undefined, 'left');
    H.footer(ctx, s, 'Signatures alone do not prevent double-spending.', 'Schematic: consensus orders transactions; nodes reject conflicts.');
  }
  function fork(ctx, s, o) {
    const q = H.unit(o.resolved, F.clamp(s.t / 3)), complete = q >= 1;
    H.heading(ctx, s, 'Consensus: compare valid branches');
    const block = (x, y, text, col, i, active = false, build = s) => window.EXPLAIN.parts.fragment(ctx,String(text),'card',null,()=> (H.card(ctx, build, x, y, 174, 104, { color: col, i, n: 4, active }, () => H.words(ctx, build, text, x + 87, y + 67, { align: 'center' }))));
    block(56, 335, 'Parent', C.teal, 0);
    H.arrow(ctx, s, [[244, 386], [285, 386], [285, 296], [340, 296]]);
    H.arrow(ctx, s, [[244, 386], [285, 386], [285, 507], [340, 507]], { color: complete ? C.coral : C.blueLt });
    block(356, 244, 'A', C.teal, 1, window.EXPLAIN.parts.hot(null,o.highlight === 'A'));
    block(356, 455, 'B', complete ? C.coral : C.blue, 1, window.EXPLAIN.parts.hot(null,o.highlight === 'B'));
    const next = { ...s, p: Math.min(s.p, F.seg(q, 0, 0.55)) }, tip = { ...s, p: Math.min(s.p, F.seg(q, 0.4, 1)) };
    H.arrow(ctx, next, [[546, 296], [644, 296]], { color: C.tealLt, flow: true });
    block(660, 244, 'A + 1', C.teal, 2, false, next);
    H.arrow(ctx, tip, [[849, 296], [948, 296]], { color: C.tealLt, flow: true });
    block(964, 244, 'A + 2', C.teal, 3, window.EXPLAIN.parts.hot(null,o.highlight === 'tip'), tip);
    H.callout(ctx, s, 443, 244, 56, 176, 'Most accumulated work');
    (H.annotationEnabled(s, "chain-result") ? H.words(ctx, s, complete ? 'Selected valid chain' : q <= 0 ? 'Equal work: unresolved tie' : 'Branch A gains work', 790, 398, { align: 'center' }) : undefined);
    if (complete) {
      H.callout(ctx, s, 530, 507, 1224, 467, 'Stale block', 'Often called "orphaned"', 'left', C.coral);
      H.annotation(ctx, s, 'B conflicts with A; B is excluded from this history.', 640, 591, { align: 'center' });
    }
    H.footer(ctx, s, 'Equal work per block here: longer means more accumulated work.', 'Schematic PoW; validity comes first, and confirmations are not finality.');
  }
  const draw = (ctx, V, o = {}) => H.draw(ctx, V, o, s => o.mode === 'fork' ? fork(ctx, s, o) : conflict(ctx, s, o));
  H.register('consensus', { draw, anchor: (name, V) => H.anchor(name === 'stale' ? [443, 507] : name === 'tip' ? [1051, 296] : [196, 386], V) });
})();
