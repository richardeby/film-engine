/* [coin-lab] EXPLAIN.smartContract.draw(ctx,V,{p,t,labels,alpha,highlight,
   authorized:true, progress:0..1 (default clamp(t/3)),
   gasUsed:50000, gasPriceGwei:20}). highlight:'call'|'code'|'state'|'gas'.
   Schematic Ethereum execution: a transaction invokes stored code. An example
   authorization condition succeeds or REVERTs; even an included reverted call
   pays gas used. fee(o) returns gasUsed * effective gasPrice, not a gas limit.
   Values are hypothetical units, never market prices. No autonomous trigger,
   oracle, deployed bytecode or claim that every condition is handled this way. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers;
  function fee(o = {}) {
    const gasUsed = H.int(o.gasUsed, 50000, 21000, 1000000), gasPriceGwei = H.int(o.gasPriceGwei, 20, 1, 999);
    return { gasUsed, gasPriceGwei, totalGwei: gasUsed * gasPriceGwei, eth: gasUsed * gasPriceGwei / 1e9 };
  }
  function draw(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      const allowed = o.authorized !== false, q = H.unit(o.progress, F.clamp(s.t / 3)), done = q >= 1, bill = fee(o);
      H.heading(ctx, s, allowed ? 'Smart contracts: invoke, check, update' : 'A reverted call still uses gas');
      window.EXPLAIN.parts.part(ctx,String("call"),'card',()=> (H.card(ctx, s, 56, 290, 280, 204, { color: C.teal, i: 0, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'call') }, () => {
        H.words(ctx, s, 'Transaction', 196, 349, { align: 'center' });
        for (let i = 0; i < 3; i++) H.rect(ctx, 97, 372 + 14 * i, 194 - i * 32, 6, C.tealLt, 3);
        (H.words(ctx, s, 'Calls code', 196, 461, { align: 'center' }));
      })));
      window.EXPLAIN.parts.part(ctx,String("code"),'card',()=> (H.card(ctx, s, 450, 246, 380, 288, { color: C.blue, i: 1, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'code') }, () => {
        H.words(ctx, s, 'Stored code', 640, 307, { align: 'center', size: 40 });
        H.rect(ctx, 471, 329, 338, 72, C.indigo, 14);
        H.words(ctx, s, 'Authorized?', 640, 377, { align: 'center' });
        (H.words(ctx, s, q < 0.5 ? 'Check condition' : allowed ? 'Yes: update' : 'No: revert', 640, 451,
          { align: 'center', color: allowed ? C.tealLt : C.coral }));
        for (let i = 0; i < 9; i++) H.rect(ctx, 500 + i * 32, 485, 19, 8, i / 9 < q ? C.amber : C.dusk, 4);
      })));
      window.EXPLAIN.parts.part(ctx,String("state"),'card',()=> (H.card(ctx, s, 944, 290, 280, 204, { color: !allowed && done ? C.coral : C.teal, i: 2, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'state') }, () => {
        H.words(ctx, s, 'App state', 1084, 349, { align: 'center' });
        (H.words(ctx, s, done && allowed ? 'Updated' : 'Unchanged', 1084, 418, { align: 'center', color: done && !allowed ? C.coral : C.tealLt }));
        for (let i = 0; i < 6; i++) H.rect(ctx, 987 + i * 33, 450, 19, 10, done && allowed ? C.amber : C.blueLt, 3);
      })));
      H.arrow(ctx, s, [[352, 392], [433, 392]], { flow: q < 0.5 });
      if (allowed) H.arrow(ctx, { ...s, p: Math.min(s.p, F.seg(q, 0.5, 1)) }, [[845, 392], [927, 392]], { color: C.tealLt });
      else window.EXPLAIN.parts.part(ctx,String("rejected-call"),'region',()=> (H.item(ctx, s, 887, 392, 2, 3, () => {
        H.line(ctx, [[846, 392], [925, 392]], C.coral, 3); if (q >= 0.5) H.cross(ctx, 887, 392, 12);
      })));
      H.callout(ctx, s, 196, 290, 56, 177, 'Execution is invoked');
      H.callout(ctx, s, 640, 246, 1224, 177, 'Example condition', undefined, 'left');
      if (done) {
        (H.annotationEnabled(s, "gas-example") ? H.words(ctx, s, H.fmt(bill.gasUsed) + ' gas x ' + bill.gasPriceGwei + ' gwei = ' + H.fmt(bill.eth, 9) + ' ETH', 640, 589,
          { align: 'center', color: window.EXPLAIN.parts.hot(null,o.highlight === 'gas') ? C.amber : C.text }) : undefined);
      } else (H.annotationEnabled(s, "gas-description") ? H.words(ctx, s, 'Gas meters execution work', 640, 589, { align: 'center', color: C.amber }) : undefined);
      H.footer(ctx, s, allowed ? 'A transaction invokes code; nodes execute the same rules.' : 'An included reverted call pays for gas used; its changes roll back.',
        'Schematic; hypothetical gas and effective gas price, not a quote.');
    });
  }
  H.register('smartContract', { draw, fee, anchor: (name, V) => H.anchor(name === 'state' ? [1084, 392] : name === 'call' ? [196, 392] : name === 'gas' ? [640, 589] : [640, 365], V) });
})();
