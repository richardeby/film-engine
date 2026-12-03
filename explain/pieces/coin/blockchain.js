/* [coin-lab] EXPLAIN.blockchain.draw(ctx,V,{p,t,labels,alpha,highlight,
   count:2..4=4, editIndex:-1|0..count-1=-1, rewrite:0..1=0, names:[strings]})
   Symbolic hash pointers. editIndex changes ONE block's content/hash; rewrite
   repairs successive descendants (and changes their hashes). Only the first
   unrepaired pointer mismatches; later descendants are dependent, not magically
   broken. No mining/acceptance implied. model(o), anchor(name,V,index,o) are pure.
   highlight: block index. Use t for secondary motion; p for staggered build. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers;
  function model(o = {}) {
    const count = H.int(o.count, 4, 2, 4), edit = H.int(o.editIndex, -1, -1, count - 1);
    const repaired = edit < 0 ? 0 : Math.floor(H.unit(o.rewrite) * (count - edit - 1) + 1e-9);
    return Array.from({ length: count }, (_, i) => {
      const changed = edit >= 0 && i >= edit && i <= edit + repaired;
      const hash = 'H' + (i + 1) + (changed ? '*' : '');
      const prev = 'H' + i + (edit >= 0 && i > edit && i <= edit + repaired ? '*' : '');
      return { hash, prev, changed, mismatch: edit >= 0 && i === edit + repaired + 1,
        dependent: edit >= 0 && i > edit + repaired + 1 };
    });
  }
  function draw(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      const blocks = model(o), n = blocks.length, step = 306, start = (1280 - ((n - 1) * step + 250)) / 2;
      const edited = blocks.some(b => b.changed), broken = blocks.findIndex(b => b.mismatch);
      H.heading(ctx, s, edited ? 'One edit changes the history' : 'A blockchain: linked by hashes');
      blocks.forEach((b, i) => { return window.EXPLAIN.parts.part(ctx,String('block-'+(i+1)),'group',()=>{
        const x = start + i * step, color = b.changed || b.mismatch ? C.coral : C.teal;
        if (i > 0) H.arrow(ctx, s, [[x, 352], [x - 27, 352], [x - 27, 421], [x - 56, 421]],
          { color: b.mismatch ? C.coral : C.blueLt, i, n });
        H.card(ctx, s, x, 256, 250, 222, { color, i, n, active: window.EXPLAIN.parts.hot(null,o.highlight === i) }, () => {
          H.words(ctx, s, H.short((o.names || [])[i], 'Block ' + (i + 1), 11), x + 20, 306);
          H.rect(ctx, x + 16, 324, 218, 46, C.indigo, 10);
          H.words(ctx, s, 'prev ' + b.prev, x + 24, 359);
          for (let j = 0; j < 6; j++) H.rect(ctx, x + 24 + j * 34, 384, 22, 8, b.changed ? C.coral : C.tealLt, 3);
          H.words(ctx, s, 'hash ' + b.hash, x + 24, 444, { color: b.changed ? C.coral : C.text });
        });
        if (b.mismatch) H.item(ctx, s, x - 27, 392, i, n, () => H.cross(ctx, x - 27, 392, 9));
      }); });
      H.callout(ctx, s, start + step, 345, 56, 173, 'Previous block hash');
      H.callout(ctx, s, start + (n - 1) * step + 200, 395, 1224, 173,
        edited ? 'Content changes hash' : 'Content commitment', undefined, 'left', edited ? C.coral : C.amber);
      const note = !edited ? 'Each new block stores the previous block\'s hash.'
        : broken >= 0 ? 'Next pointer mismatches; later blocks depend on it.'
          : 'Pointers repaired; every affected hash has changed.';
      H.annotation(ctx, s, note, 640, 546, { align: 'center' });
      if (edited) H.annotation(ctx, s, 'Fix each pointer -> rehash that block -> repeat.', 640, 593, { align: 'center' });
      H.footer(ctx, s, edited ? 'Rewriting history also needs the consensus rules to be met.' : 'Changing content changes its hash, with overwhelming probability.',
        'Schematic hash IDs; * marks changed data, not accepted work.');
    });
  }
  function anchor(name, V, i = 0, o = {}) {
    const count = H.int(o.count, 4, 2, 4), start = (1280 - ((count - 1) * 306 + 250)) / 2;
    return H.anchor([start + H.int(i, 0, 0, count - 1) * 306 + 125, name === 'hash' ? 422 : 350], V);
  }
  H.register('blockchain', { draw, model, anchor });
})();
