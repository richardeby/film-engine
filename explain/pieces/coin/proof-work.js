/* [coin-lab] EXPLAIN.proofWork.draw(ctx,V,{p,t,labels,alpha,highlight,
   target:1..256=64, trial:0..39 (default floor(t*2), stops at first success)})
   8-bit toy predicate h < target. h is the FIRST BYTE of SHA-256('coin-lab|N')
   for nonce N. Fixed verified fixtures, no browser crypto/network dependency.
   Bitcoin instead compares the FULL double-SHA-256 header hash <= target.
   highlight:'nonce'|'hash'|'target'. search(o) returns the displayed trial.
   Lower target means fewer accepted values, NOT progress toward a lucky hash. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers,K=window.EXPLAIN.kit, M=window.EXPLAIN.motion;
  const HASHES = Object.freeze([114,41,113,81,178,194,16,254,173,227,15,242,249,207,2,107,39,74,32,196,110,216,40,0,144,247,189,56,114,122,66,11,99,206,215,226,82,139,58,77]);
  function search(o = {}) {
    const target = H.int(o.target, 64, 1, 256), first = HASHES.findIndex(h => h < target);
    const trial = Math.min(H.int(o.trial, Math.floor(Math.max(0, K.num(o.t)) * 2), 0, HASHES.length - 1), first < 0 ? HASHES.length - 1 : first);
    return { target, trial, nonce: trial, hash: HASHES[trial], success: HASHES[trial] < target, first, fraction: target / 256 };
  }
  function draw(ctx, V, o = {}) {
    const time=F.clamp(K.num(o.t),0,16), terminal=search({...o,t:16});
    // All eleven factual trials remain: no skipped nonce is claimed as tested.
    const count=terminal.trial+1,trialSpan=13/count,index=H.int((time-1.2)/trialSpan,0,0,count-1),at=1.2+index*trialSpan;
    const a=search({...o,trial:o.trial === undefined ? index : o.trial}), previous=search({...o,trial:Math.max(0,a.trial-1)});
    const compared=time>=at+trialSpan*.72, result=compared?a:previous;
    const reading=previous.hash+(a.hash-previous.hash)*F.smooth(F.seg(time,at+trialSpan*.72,at+trialSpan*.95));
    H.draw(ctx, V, {...o,p:1,t:16}, s => {
      const x0 = 100, span = 1080, hx = x0 + span * reading / 256, tx = x0 + span * a.target / 256;
      H.heading(ctx, s, 'Proof of work: try, hash, compare', '8-bit toy: first byte of SHA-256("coin-lab|nonce")');
      const cards = [{ x: 60, w: 290, part: 'nonce', title: 'Nonce', value: String(a.nonce) },
        { x: 480, w: 310, part: 'hash', title: 'Toy hash', value: String(a.hash) },
        { x: 920, w: 300, part: 'target', title: 'Target', value: '< ' + a.target }];
      cards.forEach((c, i) => window.EXPLAIN.parts.part(ctx,String(c.part),'group',()=> (H.card(ctx, s, c.x, 234, c.w, 156, { i, n: 3, color: i === 2 ? C.coral : C.teal, active: window.EXPLAIN.parts.hot(null,o.highlight === c.part) }, () => {
        H.words(ctx, s, c.title, c.x + c.w / 2, 291, { align: 'center' });
        // not yet in EXPLAIN.kit: full-size hash glyphs enter their output slot after hashing.
        const reveal=i===1 ? F.smooth(F.seg(time,at+trialSpan*.28,at+trialSpan*.44)) : 1;
        ctx.save();if(reveal<1){ctx.beginPath();ctx.rect(c.x+25,310,c.w-50,52*reveal);ctx.clip();}
        H.words(ctx, s, c.value, c.x + c.w / 2, 355, { align: 'center', size: 48, color: i === 2 ? C.coral : C.amber });ctx.restore();
      }))));
      H.arrow(ctx, s, [[355, 312], [468, 312]], {});
      H.arrow(ctx, s, [[800, 312], [909, 312]], {});
      window.EXPLAIN.parts.part(ctx,String("target-range"),'region',()=> (H.item(ctx, s, 640, 470, 1, 3, () => {
        H.rect(ctx, x0, 465, span, 25, C.ink, 12);
        H.rect(ctx, x0, 465, span * a.fraction, 25, C.teal, Math.min(12, span * a.fraction / 2));
        H.line(ctx, [[tx, 451], [tx, 506]], C.coral, 4);
        H.dot(ctx, hx, 447, 10, C.amber); window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, hx, 447, 36, C.amber, 0.3)));
      })));
      for(let j=0;j<count;j++){
        const start=1.2+j*trialSpan;
        M.mover(ctx,time,{start,end:start+trialSpan*.28,path:[[355,312],[468,312]]});
        M.arrival(ctx,F.seg(time,start+trialSpan*.28,start+trialSpan*.44),{x:480,y:234,w:310,h:156});
        M.mover(ctx,time,{start:start+trialSpan*.44,end:start+trialSpan*.72,path:[[800,312],[909,312]],label:String(HASHES[j])});
        M.arrival(ctx,F.seg(time,start+trialSpan*.72,start+trialSpan*.95),{x:920,y:234,w:300,h:156});
      }
      H.words(ctx, s, '0', x0, 536);
      H.words(ctx, s, '255', x0 + span, 536, { align: 'right' });
      H.words(ctx, s, a.target + ' of 256 values pass', 640, 536, { align: 'center' });
      H.callout(ctx, s, 1070, 234, 1220, 177, 'Lower target = harder', undefined, 'left', C.coral);
      (H.annotationEnabled(s, "search-result") ? H.words(ctx, s, result.success ? result.hash + ' < ' + result.target + ': found after ' + (result.trial + 1) + ' tries' : result.hash + ' >= ' + result.target + ': try another nonce', 640, 594, { align: 'center', color: C.amber }) : undefined);
      H.footer(ctx, s, 'Toy rule: hash < target. No partial progress between tries.', 'Bitcoin uses a 256-bit hash <= target; other validity rules apply.');
    });
  }
  H.register('proofWork', { draw, search, hashes: HASHES, anchor: (name, V) => H.anchor(name === 'target' ? [1070, 312] : name === 'hash' ? [635, 312] : [205, 312], V) });
})();
