/* [coin-lab] EXPLAIN.blockchain.draw(ctx,V,{p,t,labels,alpha,highlight,
   count:2..4=4, editIndex:-1|0..count-1=-1, rewrite:0..1=0, names:[strings]})
   Symbolic hash pointers. editIndex changes ONE block's content/hash; rewrite
   repairs successive descendants (and changes their hashes). Only the first
   unrepaired pointer mismatches; later descendants are dependent, not magically
   broken. No mining/acceptance implied. model(o), anchor(name,V,index,o) are pure.
   highlight: block index. Use t for secondary motion; p for staggered build. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers, M = window.EXPLAIN.motion;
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
    const time = H.unit(o.p, 1) * 16;
    H.draw(ctx, V, {...o, p:1, t:16}, s => {
      const blocks = model(o), n = blocks.length, step = 306, start = (1280 - ((n - 1) * step + 250)) / 2;
      const edited = blocks.some(b => b.changed), broken = blocks.findIndex(b => b.mismatch);
      H.heading(ctx, s, edited ? 'One edit changes the history' : 'A blockchain: linked by hashes');
      blocks.forEach((b, i) => { return window.EXPLAIN.parts.part(ctx,String('block-'+(i+1)),'group',()=>{
        const x = start + i * step, change = F.smooth(F.seg(time,3.5,4.4)), mismatch = F.smooth(F.seg(time,8,8.8));
        const color = b.changed ? (change === 1 ? C.coral : F.mixHex(C.teal,C.coral,change)) : b.mismatch ? (mismatch === 1 ? C.coral : F.mixHex(C.teal,C.coral,mismatch)) : C.teal;
        if (i > 0) H.arrow(ctx, s, [[x, 352], [x - 27, 352], [x - 27, 421], [x - 56, 421]],
          { color: b.mismatch && time >= 8 ? C.coral : C.blueLt, i, n });
        H.card(ctx, s, x, 256, 250, 222, { color, i, n, active: window.EXPLAIN.parts.hot(null,o.highlight === i) }, () => {
          H.words(ctx, s, H.short((o.names || [])[i], 'Block ' + (i + 1), 11), x + 20, 306);
          H.rect(ctx, x + 16, 324, 218, 46, C.indigo, 10);
          H.words(ctx, s, 'prev ' + b.prev, x + 24, 359);
          for (let j = 0; j < 6; j++) H.rect(ctx, x + 24 + j * 34, 384, 22, 8, b.changed ? (change === 1 ? C.coral : F.mixHex(C.tealLt,C.coral,change)) : C.tealLt, 3);
          // not yet in EXPLAIN.kit: grow only the changed symbolic hash suffix; never count a hash.
          ctx.save();
          if(b.changed && change > 0 && change < 1){
            ctx.font=F.font(36,600);
            const prefix=ctx.measureText('hash '+b.hash.replace('*','')).width;
            ctx.beginPath();ctx.rect(x+24,404,prefix+ctx.measureText('*').width*change,48);ctx.clip();
          }
          H.words(ctx, s, 'hash ' + (change===0 ? b.hash.replace('*','') : b.hash), x + 24, 444, { color: b.changed ? (change === 1 ? C.coral : F.mixHex(C.text,C.coral,change)) : C.text });
          ctx.restore();
        });
        if (b.mismatch && time >= 8) H.item(ctx, s, x - 27, 392, i, n, () => H.cross(ctx, x - 27, 392, 9 * F.smooth(F.seg(time,8,8.8))));
      }); });
      const changed = blocks.findIndex(b=>b.changed);
      if(changed >= 0){
        const x=start+changed*step;
        M.mover(ctx,time,{start:1.5,end:3.5,path:[[x+225,385],[x+225,425]]});
        M.arrival(ctx,F.seg(time,3.5,4.4),{x:x+16,y:410,w:218,h:50});
        if(broken > 0){
          const bx=start+broken*step;
          // The successor follows its backward pointer to compare the stored hash.
          M.mover(ctx,time,{start:5,end:8,path:[[bx,352],[bx-27,352],[bx-27,421],[bx-56,421]]});
          M.arrival(ctx,F.seg(time,8,8.8),{x:bx-27,y:392,r:20});
          if(broken+1<n){
            const nx=bx+step;
            M.mover(ctx,time,{start:10,end:12.8,path:[[nx,352],[nx-27,352],[nx-27,421],[nx-56,421]]});
            M.arrival(ctx,F.seg(time,12.8,13.6),{x:bx,y:256,w:250,h:222});
          }
        }
      }else for(let i=1;i<n;i++){
        const x=start+i*step,at=1.5+(i-1)*4;
        M.mover(ctx,time,{start:at,end:at+2.5,path:[[x,352],[x-27,352],[x-27,421],[x-56,421]]});
        M.arrival(ctx,F.seg(time,at+2.5,at+3.2),{x:x-step,y:256,w:250,h:222});
      }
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
