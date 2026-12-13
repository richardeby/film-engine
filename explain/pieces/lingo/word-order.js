/* EXPLAIN.wordOrder.draw(ctx, V, o)
   p,t,alpha,labels,highlight (order ID); mode:'shares' | 'roles'.
   data:[{id,language,count}] replaces share data (up to 7 rows).
   denominator defaults to sum(count). source supplies the chart subtitle.
   roles:[order IDs] (up to 3); tokens:{S,V,O}; from:'SVO'; move:0..1.
   Role blocks interpolate from the old order with fixed grammatical identity.
   English tokens are SCHEMATIC glosses, never claimed to be translations.
   Counts: WALS 81A, 2013 edition, 1,377-language sample, NOT speaker shares. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const orders = [
    { id: 'SOV', language: 'Japanese', count: 565 }, { id: 'SVO', language: 'English', count: 488 },
    { id: 'VSO', language: 'Welsh', count: 95 }, { id: 'VOS', language: 'Malagasy', count: 25 },
    { id: 'OVS', language: 'Hixkaryana', count: 11 }, { id: 'OSV', language: 'Warao', count: 4 },
    { id: 'No dominant', language: 'Warlpiri', count: 189 },
  ];
  const validOrder = (s) => typeof s === 'string' && /^(SOV|SVO|VSO|VOS|OVS|OSV)$/.test(s);
  const colors = { S: C.teal, V: C.blue, O: C.tealDk };
  function draw(ctx, V, options) {
    H.scope(ctx, V, H.mechanism(options, 'build', options && options.mode === 'roles'), (o) => {
      if (o.mode === 'roles') {
        H.heading(ctx, o, 'Word order: the same roles, different slots', 'S = subject · V = verb · O = object');
        const data = (Array.isArray(o.roles) ? o.roles : ['SVO', 'SOV', 'VSO']).filter(validOrder).slice(0, 3);
        const tokens = Object.assign({ S: 'Maya', V: 'eats', O: 'rice' }, o.tokens || {});
        const from = validOrder(o.from) ? o.from : null, move = F.ease.inOut(H.unit(o.move));
        data.forEach((order, row) => window.EXPLAIN.parts.part(ctx,String(order),'group',()=> (H.item(ctx, o, row, data.length, 56, 163 + row * 150, (q) => {
          H.nameCall(ctx, Object.assign({}, o, { p: q }), order, 16, 52, 48, 58,
            { color: H.highlight(o, order) ? C.coral : C.tealLt });
          ['S', 'V', 'O'].forEach((role) => { return window.EXPLAIN.parts.part(ctx,String(role),'group',()=>{
            const a = (from || order).indexOf(role), b = order.indexOf(role);
            const x = 370 + F.lerp(a, b, move) * 280;
            // A slight arch keeps the moving blocks visually distinct while swapping.
            const y = -Math.sin(move * Math.PI) * (a !== b ? (role === 'V' ? 32 : -16) : 0);
            H.box(ctx, x - 118, y + 5, 236, 110, colors[role]);
            H.text(ctx, role, x, y + 42, q, { align: 'center', color: C.textDim });
            const arrival=[3.8,8.2,12.8][row];
            H.text(ctx, tokens[role], x, y + 91, q, { size: 42, align: 'center',color:role==='V'?H.resultColor(o.clock,arrival):C.text });
            if(role==='V') {
              (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,arrival,(arrival)+.3),[x-118,y+5,236,110]));
              H.receipt(ctx,o.clock,arrival,x-98,y+103,196);
            }
          }); });
        }))));
        // Follow the SAME verb: second in SVO, last in SOV, first in VSO.
        // The role rides with the word; the full slot diagrams remain fixed.
        data.forEach((order,row)=>window.EXPLAIN.parts.part(ctx,String(order),'group',()=>{
          const x=426+order.indexOf('V')*280,y=278+row*150;
          const previous=row?[426+data[row-1].indexOf('V')*280,y-150]:[228,221];
          (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:[1.2,5.2,9.6][row],end:[3.8,8.2,12.8][row],sample:H.deliverySample(ctx,[1.2,5.2,9.6][row],[3.8,8.2,12.8][row],[previous,[previous[0],y-130],[x,y-130],[x,y]],'V '+tokens.V)}));
        }));
        H.note(ctx, o, 'English words rearranged as role diagrams, not translations.');
      } else {
        const data = (Array.isArray(o.data) ? o.data : orders).filter((d) => d && typeof d.id === 'string' && Number.isFinite(d.count) && d.count >= 0).slice(0, 7);
        const sum = data.reduce((n, d) => n + d.count, 0), denominator = Math.max(sum, H.num(o.denominator, sum), 1);
        const max = Math.max(1, ...data.map((d) => d.count));
        H.heading(ctx, o, 'Dominant word order: rough sample shares', o.source || 'WALS 81A (2013): 1,377 languages, not speakers');
        {
          H.text(ctx, 'Order', 56, 173, o.p, { color: C.textDim });
          H.text(ctx, 'Example', 325, 173, o.p, { color: C.textDim });
          H.text(ctx, 'Share', 1188, 173, o.p, { color: C.textDim, align: 'right' });
        }
        data.forEach((d, i) => window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, data.length, 56, 216 + i * 55, (q) => {
          const hi = H.highlight(o, d.id), width = 418 * d.count / max;
          ctx.fillStyle = F.rgba(C.blueLt, 0.1); ctx.beginPath(); F.rrect(ctx, 570, -25, 418, 30, 12); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
          if (width > 0) {
            ctx.fillStyle = hi ? C.coral : i % 2 ? C.blue : C.teal;
            ctx.beginPath(); F.rrect(ctx, 570, -25, width * F.ease.out(q), 30, Math.min(12, width / 2)); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
          }
          {
            H.text(ctx, d.id, 0, 8, q);
            H.text(ctx, d.language || '', 269, 8, q, { weight: 400 });
            H.text(ctx, (100 * d.count / denominator).toFixed(1) + '%', 1132, 8, q, { align: 'right' });
          }
        }))));
        H.callout(ctx, o, 'No dominant ≠ no grammar', 606, 556, 280, 620);
        H.note(ctx, o, 'Rounded sample percentages; languages can allow other orders.');
      }
    });
  }
  H.register('wordOrder', { draw, orders });
})();
