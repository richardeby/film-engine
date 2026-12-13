/* [coin-lab] EXPLAIN.proofStake.draw(ctx,V,{p,t,labels,alpha,highlight,
   stakes:[1,2,3,4] (exactly four positive weights), names:['A','B','C','D'],
   pick:0..1 (weighted draw; otherwise seeded per floor(t/4)), seed:7,
   phase:'propose'|'check' (default propose)})
   Generic stake-weighted selection, not a simulation of Ethereum consensus.
   select(o) => weights, total, shares, index. highlight: validator index.
   A proposer is not unilateral consensus; checks are not drawn as finality. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers,K=window.EXPLAIN.kit;
  function select(o = {}) {
    const given = o.stakes, weights = Array.isArray(given) && given.length === 4 && given.every(x => K.num(x) > 0 && x <= 1e9) ? given.slice() : [1, 2, 3, 4];
    const total = weights.reduce((a, b) => a + b, 0), shares = weights.map(x => x / total);
    const pick = o.pick === undefined ? F.rng(H.int(o.seed, 7, 0, 1e6) + Math.floor(Math.max(0, K.num(o.t)) / 4))() : Math.min(1 - Number.EPSILON, H.unit(o.pick));
    let sum = 0, index = 3;
    for (let i = 0; i < 4; i++) { sum += shares[i]; if (pick < sum) { index = i; break; } }
    return { weights, total, shares, index, pick };
  }
  function draw(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      const a = select(o), checking = o.phase === 'check', xs = [185, 485, 785, 1085];
      H.heading(ctx, s, 'Proof of stake: choose a proposer', 'Validators hold stake; selection is weighted here');
      let cursor = 88;
      a.shares.forEach((share, i) => { return window.EXPLAIN.parts.fragment(ctx,String('validator-'+String.fromCharCode(65+i)),'group',null,()=>{
        H.item(ctx, s, cursor + 1104 * share / 2, 245, i, 4, () => {
          H.rect(ctx, cursor, 232, share * 1104, 26, i === a.index ? C.amber : i % 2 ? C.blue : C.teal, 6);
          H.line(ctx, [[cursor, 232], [cursor, 258]], C.ink, 3);
        }); cursor += share * 1104;
      }); });
      xs.forEach((x, i) => { return window.EXPLAIN.parts.fragment(ctx,String('validator-'+String.fromCharCode(65+i)),'group',null,()=>{
        const chosen = i === a.index, color = chosen ? C.amber : C.teal;
        H.item(ctx, s, x, 345, i, 4, () => {
          H.dot(ctx, x, 345, 49, C.ink);
          ctx.strokeStyle = color; ctx.lineWidth = chosen || window.EXPLAIN.parts.hot(null,o.highlight === i) ? 5 : 3;
          ctx.beginPath(); ctx.arc(x, 345, 49, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
          H.words(ctx, s, H.short((o.names || [])[i], String.fromCharCode(65 + i), 3), x, 359, { align: 'center', size: 40 });
          for (let j = 0; j < 3; j++) H.rect(ctx, x - 14 + j * 10, 372, 5, 7, color, 2);
          if (chosen) window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx, x, 345, 52, 67, F.mod(s.t * 0.4, 1), C.amber, 2, 0.7)));
        });
        H.words(ctx, s, H.fmt(a.shares[i] * 100, 1) + '%', x, 437, { align: 'center', color: chosen ? C.amber : C.text });
        if (chosen || checking) H.arrow(ctx, s, [[x, 458], [x, 481], [640, 503]], { i, n: 4, color: chosen ? C.amber : C.blueLt, flow: true, phase: i / 4 });
      }); });
      window.EXPLAIN.parts.part(ctx,String("proposal"),'card',()=> (H.card(ctx, s, 475, 510, 330, 82, { color: C.blue, active: true }, () => H.words(ctx, s, checking ? 'Check proposal' : 'Proposed block', 640, 563, { align: 'center' }))));
      H.callout(ctx, s, 155, 245, 56, 176, 'Stake weights', undefined, 'right');
      H.callout(ctx, s, xs[a.index], 298, 1224, 176, 'Chosen this round', undefined, 'left');
      H.footer(ctx, s, checking ? 'Other validators check; a proposal is not finality.' : 'More stake gives more selection weight, not a guaranteed turn.',
        'Generic PoS schematic; selection and penalties vary by protocol.');
    });
  }
  H.register('proofStake', { draw, select, anchor: (name, V, i = 0) => H.anchor(name === 'block' ? [640, 550] : [[185, 345], [485, 345], [785, 345], [1085, 345]][H.int(i, 0, 0, 3)], V) });
})();
