/* [coin-lab] EXPLAIN.wallet.draw(ctx,V,{p,t,labels,alpha,highlight,
   mode:'derive'|'sign'='derive', progress:0..1 (default clamp(t/3)),
   names:{private,public,address}}). highlight:'private'|'public'|'address'.
   A self-custody signing wallet schematic: symbolic keys only, no real secrets
   or scannable addresses. Public key derivation and chain-specific address
   encoding are distinct. Signing transfers a signature, never the private key.
   progress drives the signal along the arrows; p builds the entire diagram. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.coinHelpers;
  function draw(ctx, V, o = {}) {
    H.draw(ctx, V, o, s => {
      const sign = o.mode === 'sign', q = H.unit(o.progress, F.clamp(s.t / 3)), names = o.names || {};
      H.heading(ctx, s, sign ? 'Signing: authorize without sharing a secret' : 'Keys and wallets: keys, not coins',
        'Self-custody signing wallet; one key path shown');
      window.EXPLAIN.parts.part(ctx,String('private'),'card',()=> (H.card(ctx, s, 56, 265, 335, 300, { color: C.teal, i: 0, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'private') }, () => {
        H.words(ctx, s, 'Wallet', 82, 319, { size: 40 });
        H.key(ctx, 143, 377);
        H.rect(ctx, 328, 348, 82, 55, C.tealDk, 14); H.dot(ctx, 366, 375, 7, C.tealLt);
        H.words(ctx, s, H.short(names.private, 'Private key', 13), 82, 455);
        (H.words(ctx, s, 'Kept secret', 82, 511, { color: C.amber }));
      })));
      window.EXPLAIN.parts.part(ctx,String('public'),'card',()=> (H.card(ctx, s, 500, 265, 300, 250, { color: C.blue, i: 1, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'public') }, () => {
        H.words(ctx, s, sign ? 'Transaction' : H.short(names.public, 'Public key', 13), 650, 320, { align: 'center' });
        if (sign) {
          for (let j = 0; j < 3; j++) H.rect(ctx, 539, 345 + 16 * j, 180 - j * 32, 6, C.blueLt, 3);
          H.words(ctx, s, 'Signature', 650, 465, { align: 'center', color: C.amber });
          H.line(ctx, [[562, 417], [581, 405], [598, 425], [620, 406], [643, 413], [716, 413]], C.amber, 4);
        } else {
          H.key(ctx, 570, 384, C.blueLt);
          (H.words(ctx, s, 'Can be shared', 650, 465, { align: 'center' }));
        }
      })));
      window.EXPLAIN.parts.part(ctx,String('address'),'card',()=> (H.card(ctx, s, 920, 265, 304, 250, { color: C.teal, i: 2, n: 3, active: window.EXPLAIN.parts.hot(null,o.highlight === 'address') }, () => {
        H.words(ctx, s, sign ? 'Verify' : H.short(names.address, 'Address', 13), 1072, 320, { align: 'center' });
        if (sign) {
          H.words(ctx, s, 'Public key', 1072, 386, { align: 'center' });
          H.words(ctx, s, '+ signature', 1072, 435, { align: 'center', color: C.amber });
          H.words(ctx, s, '+ transaction', 1072, 484, { align: 'center' });
        } else {
          // Symbolic address tag, not a fake QR code or usable address.
          H.rect(ctx, 972, 351, 200, 60, C.indigo, 14);
          for (let j = 0; j < 7; j++) H.rect(ctx, 990 + j * 24, 374, 13, 14, j % 2 ? C.tealLt : C.blueLt, 3);
          (H.words(ctx, s, 'Destination', 1072, 465, { align: 'center' }));
        }
      })));
      const paths = [[[420, 388], [485, 388]], [[814, 388], [906, 388]]];
      paths.forEach((pts, i) => { return window.EXPLAIN.parts.part(ctx,String(['private-to-public','public-to-address'][i]),'edge',()=>{
        H.arrow(ctx, s, pts, { i: i + 1, n: 3 });
        H.item(ctx, s, pts[0][0], 388, i + 1, 3, () => window.EXPLAIN.parts.leaf(ctx,String("spark"),'mark',()=> (F.spark(ctx, F.poly(pts), F.seg(q, i * 0.45, (i + 1) * 0.5), 0.22, C.amber, 3, 0.8))));
      }); });
      H.callout(ctx, s, 540, 266, 56, 180, sign ? 'Sign locally' : 'Derive public key');
      H.callout(ctx, s, 1072, 266, 1224, 180, sign ? 'Check authorization' : 'Chain-specific format', undefined, 'left');
      H.footer(ctx, s, sign ? 'The private key stays in the wallet; the signature can leave.' : 'Wallets manage keys. The ledger records spendable value.',
        sign ? 'Schematic signing flow; no private key is sent to the network.' : 'One key path shown; not all address types encode a public key.');
    });
  }
  H.register('wallet', { draw, anchor: (name, V) => H.anchor(name === 'private' ? [143, 377] : name === 'public' ? [650, 384] : [1072, 381], V) });
})();
