/* [econ2] EXPLAIN.market.draw(ctx,V,{p,t,alpha,labels,highlight,emphasis,
     mode:'shares'|'index', totalShares:100, held:10, baseIndex:100,
     stocks:[{name:'A',shares:100,base:10,price:12}, ...]})
   ownership(o) -> fraction. index(o) -> fixed-divisor market-cap PRICE index.
   highlight:'ownership'|'exchange'|'index'. Three fictional constituents by
   default; 1..4 configurable. Repeated trade sparks are symbolic, not prices
   or volumes. Secondary-market sale: buyer's cash goes to the existing seller.
   No dividends, corporate actions, order book, fund, advice or live data. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.econ2, K=EX.kit;
  function ownership(o = {}) {
    const total = o.totalShares === undefined ? 100 : o.totalShares, held = o.held === undefined ? 10 : o.held;
    if (!H.valid(total, 1, 1000000000) || !H.valid(held, 0, total)) return H.bad('Holdings must be between 0 and total shares.');
    return { ok: true, total, held, fraction: held / total };
  }
  function index(o = {}) {
    const stocks = o.stocks === undefined ? [{ name: 'A', shares: 100, base: 10, price: 12 }, { name: 'B', shares: 100, base: 20, price: 18 }, { name: 'C', shares: 100, base: 30, price: 33 }] : o.stocks;
    const baseIndex = o.baseIndex === undefined ? 100 : o.baseIndex;
    if (!Array.isArray(stocks) || stocks.length < 1 || stocks.length > 4 || !H.valid(baseIndex, 1, 10000)) return H.bad('Use 1..4 stocks and a positive base index.');
    if (!stocks.every((s) => s && H.short(s.name) && H.valid(s.shares, 1, 1000000000) && H.valid(s.base, .01, 100000) && H.valid(s.price, 0, 100000))) return H.bad('Each stock needs a name, shares and valid prices.');
    const baseCap = stocks.reduce((v, s) => v + s.base * s.shares, 0), cap = stocks.reduce((v, s) => v + s.price * s.shares, 0), divisor = baseCap / baseIndex;
    return { ok: true, stocks: stocks.map((s) => Object.assign({}, s)), baseIndex, baseCap, cap, divisor, value: cap / divisor, change: cap / baseCap - 1 };
  }
  function draw(ctx, V, o = {}) {
    const S = K.state(o,{labels:'boolean'}), indexed = o.mode === 'index', M = indexed ? index(o) : ownership(o);
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      if (!indexed) {
        H.heading(ctx, 'Shares & an exchange', 'A share is an ownership claim in a company.', S);
        K.scope(ctx,{id:String('ownership'),kind:'region'},()=> (H.part(ctx, S, 0, 4, () => {
          H.panel(ctx, 60, 161, 620, 183, C.teal, window.EXPLAIN.parts.hot(null,S.highlight === 'ownership') ? S.emphasis : 0);
          H.dot(ctx, 164, 251, 65, C.tealDk);
          if (M.fraction > 0) { ctx.fillStyle = C.tealLt; ctx.beginPath(); ctx.moveTo(164, 251); ctx.arc(164, 251, 65, -Math.PI / 2, -Math.PI / 2 + F.TAU * M.fraction); ctx.closePath(); K.scope(ctx,{id:String("shape"),kind:'region',mode:'leaf'},()=> (ctx.fill())); }
          H.call(ctx, S, { x: 164, y: 190, lx: 275, ly: 205, text: K.format(M.held,H.locale) + ' of ' + K.format(M.total,H.locale) + ' shares', color: C.tealLt });
          H.text(ctx, K.format(M.fraction,{...H.percent,digits:2}) + ' ownership', 275, 285, S);
          H.annotation(ctx, 'Equal shares (example)', 275, 328, S, { size: 36, color: C.textDim });
        })));
        H.annotation(ctx, 'Secondary-market trade', 732, 212, S, { color: C.amber });
        H.annotation(ctx, 'An existing share', 732, 264, S);
        H.annotation(ctx, 'changes owner.', 732, 312, S);
        [230, 640, 1050].forEach((x, i) => K.scope(ctx,{id:String(['buyer','exchange','seller'][i]),kind:'group'},()=> (H.part(ctx, S, i + 1, 4, () => {
          H.panel(ctx, x - 130, 425, 260, 100, i === 1 ? C.blue : C.teal, i === 1 && window.EXPLAIN.parts.hot(null,S.highlight === 'exchange') ? S.emphasis : 0);
          H.text(ctx, ['Buyer', 'Exchange', 'Seller'][i], x, 487, S, { align: 'center', size: 40 });
        }))));
        H.flow(ctx, [1020, 385], [260, 385], S, C.blueLt);
        H.text(ctx, 'Share', 640, 370, S, { align: 'center', color: C.blueLt });
        H.flow(ctx, [260, 565], [1020, 565], S, C.amber, .4);
        H.text(ctx, 'Cash', 640, 611, S, { align: 'center', color: C.amber });
        H.note(ctx, 'The exchange matches orders. Cash goes to the seller here.', 679, S);
      } else {
        H.heading(ctx, 'An index summarizes a basket', 'Toy market-cap-weighted price index; base level ' + K.format(M.baseIndex,H.locale) + '.', S);
        H.text(ctx, 'Stock', 80, 202, S); H.text(ctx, 'Shares', 245, 202, S); H.text(ctx, 'Base price', 425, 202, S); H.text(ctx, 'Now', 650, 202, S);
        M.stocks.forEach((s, i) => K.scope(ctx,{id:String('stock-'+s.name),kind:'group'},()=> (H.part(ctx, S, i + 1, M.stocks.length + 1, () => {
          const y = 229 + i * 77;
          H.panel(ctx, 60, y, 725, 67, i % 2 ? C.blue : C.teal);
          H.text(ctx, s.name, 80, y + 47, S); H.text(ctx, K.format(s.shares,H.locale), 245, y + 47, S);
          H.text(ctx, K.format(s.base,{...H.moneyFixed,digits:s.base % 1 ? 2 : 0,minDigits:s.base % 1 ? 2 : 0}), 425, y + 47, S); H.text(ctx, K.format(s.price,{...H.moneyFixed,digits:s.price % 1 ? 2 : 0,minDigits:s.price % 1 ? 2 : 0}), 650, y + 47, S);
        }))));
        K.scope(ctx,{id:String('index'),kind:'region'},()=> (H.part(ctx, S, 0, 3, () => {
          H.panel(ctx, 830, 245, 390, 279, C.blue, window.EXPLAIN.parts.hot(null,S.highlight === 'index') ? S.emphasis : 0);
          H.text(ctx, 'Total market value', 850, 294, S);
          H.text(ctx, K.format(M.cap,H.moneyFixed), 850, 347, S, { size: 44 });
          H.text(ctx, '/ divisor ' + K.format(M.divisor,{...H.locale,digits:2}), 850, 398, S);
          H.text(ctx, '= ' + K.format(M.value,{...H.locale,digits:2}), 850, 480, S, { size: 60, color: C.amber });
        })));
        H.call(ctx, S, { x: 1030, y: 524, lx: 800, ly: 586, side: 'left', text: 'Divisor = base market value / base index', color: C.amber });
        H.note(ctx, 'Market value = sum of price \u00d7 shares. Fixed shares and divisor.', 641, S);
        H.note(ctx, 'Fictional prices; dividends omitted. An index is a measure.', 687, S);
      }
    });
  }
  K.register('market',{ draw, ownership, index });
})();
