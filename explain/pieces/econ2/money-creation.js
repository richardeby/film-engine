/* [econ2] EXPLAIN.moneyCreation.draw(ctx,V,{p,t,alpha,labels,highlight,
     emphasis,mode:'lending'|'centralBank',deposit:1000,reserveRatio:.1,
     reserves:150,currency:50,equity:0,purchase:100})
   lending(o): three rounds of a textbook redeposit chain, plus infinite limit.
   centralBank(o): purchases bonds FROM A COMMERCIAL BANK at unchanged price.
   Initial CB assets are all bonds, equal to reserves+currency+equity. Buying
   adds bonds and reserve liabilities equally; no household deposit is created.
   highlight:'reserves'|'loans'|'purchase'. Toy reserve ratio is NOT a claim
   about a current legal requirement or a mechanical modern lending rule. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, C = window.FLAT.C, H = EX.econ2, K=EX.kit;
  function lending(o = {}) {
    const deposit = o.deposit === undefined ? 1000 : o.deposit, reserveRatio = o.reserveRatio === undefined ? .1 : o.reserveRatio;
    if (!H.valid(deposit, 0, 1000000) || !H.valid(reserveRatio, .01, 1)) return H.bad('Use deposit $0..$1m and reserve ratio 1%..100%.');
    const rounds = []; let next = deposit;
    for (let i = 0; i < 3; i++) { const reserve = next * reserveRatio, loan = next - reserve; rounds.push({ deposit: next, reserve, loan }); next = loan; }
    return { ok: true, deposit, reserveRatio, rounds, shownDeposits: rounds.reduce((a, b) => a + b.deposit, 0), depositLimit: deposit / reserveRatio, loanLimit: deposit / reserveRatio - deposit };
  }
  function centralBank(o = {}) {
    const read = (k, v) => o[k] === undefined ? v : o[k];
    const reserves = read('reserves', 150), currency = read('currency', 50), equity = read('equity', 0), purchase = read('purchase', 100);
    if (![reserves, currency, equity, purchase].every((v) => H.valid(v, 0, 1000000))) return H.bad('Use nonnegative balance-sheet amounts.');
    const before = { bonds: reserves + currency + equity, reserves, currency, equity };
    const after = { bonds: before.bonds + purchase, reserves: reserves + purchase, currency, equity };
    return { ok: true, before, after, purchase, bankBondChange: -purchase, bankReserveChange: purchase, householdDepositChange: 0 };
  }
  function draw(ctx, V, o = {}) {
    const S = K.state(o,{labels:'boolean'}), cb = o.mode === 'centralBank', M = cb ? centralBank(o) : lending(o);
    H.stage(ctx, V, S, () => {
      if (!M.ok) return H.problem(ctx, S, M);
      if (!cb) {
        H.heading(ctx, 'Textbook deposit expansion', 'Toy ' + K.format(M.reserveRatio,H.percent) + ' reserve model; not a modern lending rule.', S);
        M.rounds.forEach((r, i) => K.scope(ctx,{id:String('bank-'+String.fromCharCode(65+i)),kind:'group'},()=> (H.part(ctx, S, i, 3, () => {
          const x = 60 + i * 410;
          H.panel(ctx, x, 227, 340, 312, i % 2 ? C.blue : C.teal);
          H.text(ctx, 'Bank ' + String.fromCharCode(65 + i), x + 170, 277, S, { align: 'center', size: 40 });
          [['Deposit', r.deposit], ['Reserve', r.reserve], ['Loan', r.loan]].forEach(([label, amount], j) => { return K.scope(ctx,{id:String('reserves'),kind:'group'},()=>{
            const selected = (j === 1 && window.EXPLAIN.parts.hot(null,S.highlight === 'reserves')) || (j === 2 && window.EXPLAIN.parts.hot(null,S.highlight === 'loans'));
            H.text(ctx, label, x + 20, 345 + j * 78, S, { color: selected ? C.coral : j === 2 ? C.amber : C.textDim });
            H.text(ctx, K.format(amount,{...H.moneyFixed,digits:amount % 1 ? 2 : 0,minDigits:amount % 1 ? 2 : 0}), x + 320, 345 + j * 78, S, { align: 'right', color: selected ? C.coral : j === 2 ? C.amber : C.text });
          }); });
          if (i < 2) H.flow(ctx, [x + 345, 391], [x + 395, 391], S, C.amber, i * .3);
        }))));
        H.call(ctx, S, { x: 640, y: 227, lx: 90, ly: 180, text: 'Each loan is spent and redeposited', color: C.amber });
        H.annotation(ctx, 'Model limit: ' + K.format(M.depositLimit,H.moneyFixed) + ' deposits', 60, 597, S, { size: 42, color: C.amber });
        H.note(ctx, 'Includes initial ' + K.format(M.deposit,H.moneyFixed) + '; three rounds shown, later rounds omitted.', 640, S);
        H.note(ctx, 'All loans redeposited; no extra reserves held; no cash leakage.', 685, S);
      } else {
        H.heading(ctx, 'A central bank\u2019s balance sheet', 'Example: central bank buys ' + K.format(M.purchase,H.moneyFixed) + ' of bonds from a commercial bank.', S);
        const A = M.after;
        K.scope(ctx,{id:String("assets"),kind:'region'},()=> (H.part(ctx, S, 0, 2, () => {
          H.panel(ctx, 60, 250, 540, 300, C.teal, window.EXPLAIN.parts.hot(null,S.highlight === 'purchase') ? S.emphasis : 0);
          H.text(ctx, 'Assets', 85, 301, S, { size: 42, color: C.tealLt });
          H.text(ctx, 'Bonds', 85, 375, S); H.text(ctx, K.format(A.bonds,H.moneyFixed), 570, 375, S, { align: 'right', size: 42 });
          H.text(ctx,'Before: ' + K.format(M.before.bonds,H.moneyFixed),85,439,S,H.dim);
          H.line(ctx, [[85, 472], [575, 472]], C.blueLt, 2, .5);
          H.text(ctx, 'Total ' + K.format(A.bonds,H.moneyFixed), 85, 526, S, { size: 42 });
        })));
        K.scope(ctx,{id:String("liabilities"),kind:'region'},()=> (H.part(ctx, S, 1, 2, () => {
          H.panel(ctx, 680, 250, 540, 300, C.blue, window.EXPLAIN.parts.hot(null,S.highlight === 'reserves') || window.EXPLAIN.parts.hot(null,S.highlight === 'purchase') ? S.emphasis : 0);
          H.text(ctx, 'Liabilities + equity', 705, 301, S, { size: 40, color: C.blueLt });
          [['Bank reserves', A.reserves], ['Currency', A.currency], ['Equity', A.equity]].forEach(([name, amount], i) => { return K.scope(ctx,{id:String(name),kind:'group'},()=>{
            H.text(ctx, name, 705, 362 + i * 49, S); H.text(ctx, K.format(amount,H.moneyFixed), 1190, 362 + i * 49, S, { align: 'right' });
          }); });
          H.line(ctx, [[705, 482], [1195, 482]], C.blueLt, 2, .5);
          H.text(ctx, 'Total ' + K.format(A.reserves + A.currency + A.equity,H.moneyFixed), 705, 529, S, { size: 42 });
        })));
        H.call(ctx, S, { x: 570, y: 250, lx: 80, ly: 194, text: 'Bonds +' + K.format(M.purchase,H.moneyFixed), color: C.amber });
        H.call(ctx, S, { x: 1180, y: 250, lx: 700, ly: 194, text: 'Reserves +' + K.format(M.purchase,H.moneyFixed), color: C.amber });
        H.text(ctx, '=', 640, 427, S, { align: 'center', size: 48 });
        H.note(ctx, 'Selling bank: bonds \u2212' + K.format(M.purchase,H.moneyFixed) + '; reserves +' + K.format(M.purchase,H.moneyFixed) + '.', 615, S);
        H.note(ctx, 'No household deposit is created in this purchase from a bank.', 676, S);
      }
    });
  }
  K.register('moneyCreation',{ draw, lending, centralBank });
})();
