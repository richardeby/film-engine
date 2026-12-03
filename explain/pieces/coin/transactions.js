/* [coin-lab] EXPLAIN.transactions.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'utxo'|'account'='utxo', settled:boolean (default t>=2),
   inputs:[7000,3000], payment:6000, fee:1000 (integer satoshis; 1..2 inputs),
   senderGwei:10000000000, receiverGwei:2000000000, amountGwei:3000000000,
   feeGwei:1000000, nonce:7 (account mode; exact integer gwei, ETH on screen)})
   utxo(o) and account(o) validate conservation before drawing. Bad arithmetic
   produces a labelled error panel instead of a false diagram. No partial
   balance tween: settled changes the ledger atomically. highlight:'input',
   'output','transaction','sender','receiver'. Fees are not UTXO outputs. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers;
  const safe = x => Number.isSafeInteger(x) && x >= 0;
  function utxo(o = {}) {
    const inputs = o.inputs === undefined ? [7000, 3000] : o.inputs;
    const payment = o.payment === undefined ? 6000 : o.payment, fee = o.fee === undefined ? 1000 : o.fee;
    if (!Array.isArray(inputs) || inputs.length < 1 || inputs.length > 2 || !inputs.every(x => safe(x) && x > 0) || !safe(payment) || payment <= 0 || !safe(fee)) return { valid: false };
    const total = inputs.reduce((a, b) => a + b, 0), change = total - payment - fee;
    if (!safe(total) || !safe(change) || total > 99999999) return { valid: false };
    return { valid: true, inputs: inputs.slice(), payment, fee, total, change, outputTotal: payment + change };
  }
  function account(o = {}) {
    const get = (key, fallback) => o[key] === undefined ? fallback : o[key];
    const sender = get('senderGwei', 10000000000), receiver = get('receiverGwei', 2000000000), amount = get('amountGwei', 3000000000), fee = get('feeGwei', 1000000), nonce = get('nonce', 7);
    const afterSender = sender - amount - fee, afterReceiver = receiver + amount;
    if (![sender, receiver, amount, fee, nonce, afterSender, afterReceiver, nonce + 1].every(safe) || amount === 0 || Math.max(sender, afterReceiver) > 999e9) return { valid: false };
    return { valid: true, sender, receiver, amount, fee, nonce, afterSender, afterReceiver };
  }
  function drawUTXO(ctx, s, o) {
    const a = utxo(o); if (!a.valid) { error(ctx, s); return; }
    const settled = o.settled === undefined ? s.t >= 2 : !!o.settled;
    H.heading(ctx, s, 'Bitcoin: consume outputs, create outputs');
    a.inputs.forEach((value, i) => { return window.EXPLAIN.parts.part(ctx,String('input-'+(i+1)),'group',()=>{
      const y = a.inputs.length === 1 ? 325 : 260 + i * 145;
      H.card(ctx, s, 56, y, 295, 112, { i, n: 3, color: settled ? C.blue : C.teal, active: window.EXPLAIN.parts.hot(null,o.highlight === 'input') }, () => {
        H.words(ctx, s, H.fmt(value) + ' sat', 78, y + 51);
        H.words(ctx, s, settled ? 'Spent' : 'Unspent', 78, y + 94, { color: settled ? C.textDim : C.tealLt });
      });
      H.arrow(ctx, s, [[366, y + 56], [399, y + 56], [447, 382]], { i, n: 2, flow: !settled });
    }); });
    window.EXPLAIN.parts.part(ctx,String('transaction'),'card',()=> (H.card(ctx, s, 462, 306, 323, 150, { color: C.blue, i: 1, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'transaction') }, () => {
      H.words(ctx, s, 'Transaction', 624, 370, { align: 'center' });
      H.words(ctx, s, H.fmt(a.total) + ' sat in', 624, 424, { align: 'center', color: C.amber });
    })));
    const outputs = [{ label: 'Recipient', value: a.payment, y: 250 }];
    if (a.change > 0) outputs.push({ label: 'Change', value: a.change, y: 407 });
    outputs.forEach((out, i) => { return window.EXPLAIN.parts.part(ctx,String(out.label),'group',()=>{
      H.arrow(ctx, s, [[800, 382], [850, 382], [850, out.y + 60], [908, out.y + 60]], { i: 2, n: 3, flow: !settled });
      H.card(ctx, s, 924, out.y, 300, 120, { color: C.teal, i: 2, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'output') }, () => {
        H.words(ctx, s, out.label, 948, out.y + 49);
        H.words(ctx, s, H.fmt(out.value) + ' sat', 948, out.y + 98, { color: C.tealLt });
      });
    }); });
    H.arrow(ctx, s, [[624, 466], [624, 504]], { color: C.amber, dash: [6, 8] });
    H.words(ctx, s, 'Fee: ' + H.fmt(a.fee) + ' sat', 624, 551, { align: 'center', color: C.amber });
    H.callout(ctx, s, 148, a.inputs.length === 1 ? 325 : 260, 56, 176, 'Inputs: spent in full');
    H.nameCall(ctx, s, 1080, 250, 1224, 176, settled ? 'New UTXOs' : 'Proposed outputs', undefined, 'left');
    H.footer(ctx, s, H.fmt(a.total) + ' in = ' + H.fmt(a.outputTotal) + ' out + ' + H.fmt(a.fee) + ' fee (sat)',
      'Schematic; fee is the difference, not an extra transaction output.');
  }
  function drawAccount(ctx, s, o) {
    const a = account(o); if (!a.valid) { error(ctx, s); return; }
    const settled = o.settled === undefined ? s.t >= 2 : !!o.settled, eth = n => H.fmt(n / 1e9, 9) + ' ETH';
    H.heading(ctx, s, 'Ethereum: update account balances');
    [{ x: 56, name: 'Sender', before: a.sender, after: a.afterSender, part: 'sender' },
      { x: 864, name: 'Receiver', before: a.receiver, after: a.afterReceiver, part: 'receiver' }].forEach((c, i) => { return window.EXPLAIN.parts.part(ctx,String(c.part),'group',()=>{
      H.card(ctx, s, c.x, 270, 360, 258, { color: i ? C.blue : C.teal, i, n: 2, active: window.EXPLAIN.parts.hot(null,o.highlight === c.part) }, () => {
        H.words(ctx, s, c.name, c.x + 26, 325, { size: 40 });
        H.words(ctx, s, 'Before: ' + eth(c.before), c.x + 26, 394);
        H.words(ctx, s, settled ? eth(c.after) : eth(c.before), c.x + 26, 458, { color: C.amber });
        (H.words(ctx, s, settled ? 'After inclusion' : 'Current balance', c.x + 26, 505, { color: C.textDim }));
      });
    }); });
    H.arrow(ctx, s, [[430, 409], [846, 409]], { flow: !settled });
    window.EXPLAIN.parts.part(ctx,String('transaction'),'card',()=> (H.card(ctx, s, 474, 303, 332, 82, { color: C.blue, active: window.EXPLAIN.parts.hot(null,o.highlight === 'transaction') }, () => H.words(ctx, s, eth(a.amount), 640, 356, { align: 'center', color: C.amber }))));
    H.words(ctx, s, 'Transfer', 640, 462, { align: 'center' });
    H.callout(ctx, s, 147, 270, 56, 176, 'Accounts keep state');
    H.callout(ctx, s, 1142, 270, 1224, 176, 'No change output', undefined, 'left');
    (H.annotationEnabled(s, "account-summary") ? H.words(ctx, s, 'Fee: ' + eth(a.fee) + '   |   Sender nonce: ' + a.nonce + (settled ? ' -> ' + (a.nonce + 1) : ''), 640, 591, { align: 'center' }) : undefined);
    H.footer(ctx, s, 'The sender pays the transfer amount plus the gas fee.', 'Simple ETH transfer; fee split into burn and tip is omitted.');
  }
  function error(ctx, s) {
    H.heading(ctx, s, 'Transaction example needs valid amounts');
    (H.annotationEnabled(s, "invalid") ? H.words(ctx, s, 'Use nonnegative integers; inputs must cover payment + fee.', 640, 360, { align: 'center', color: C.coral }) : undefined);
  }
  const draw = (ctx, V, o = {}) => H.draw(ctx, V, o, s => o.mode === 'account' ? drawAccount(ctx, s, o) : drawUTXO(ctx, s, o));
  H.register('transactions', { draw, utxo, account, anchor: (name, V) => H.anchor(name === 'input' ? [205, 316] : name === 'output' ? [1074, 310] : [624, 382], V) });
})();
