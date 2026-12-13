/* EXPLAIN.sampling.draw(ctx,V,{p,t,labels,highlight,N:48,n:12,seed:8,draw:1,title}).
   highlight:population|sample|chance. draw:0..1 moves selected IDs into the sample;
   N 4..80, n 1..N, uniform sampling without replacement via seeded shuffle.
   EXPLAIN.sampling.select(N,n,seed) returns selected zero-based IDs. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C, K=EXPLAIN.kit;
  function select(N, n, seed) { N = Math.round(K.number(N,{fallback:48,min:4,max:80})); return H.sample(N, Math.round(K.number(n,{fallback:12,min:1,max:N})), Math.round(K.number(seed,{fallback:8,min:0,max:2147483647}))); }
  K.register('sampling',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const N = Math.round(K.number(S.N,{fallback:48,min:4,max:80})), n = Math.round(K.number(S.n,{fallback:12,min:1,max:N})), ids = select(N, n, S.seed), d = F.ease.inOut(F.clamp(H.num(S.draw, 1)));
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Population and random sample', 'Equal selection chances; no replacement')));
    K.scope(ctx,H.scope17,() => (H.box(ctx, 55, 165, 480, 390, C.indigo))); K.scope(ctx,H.scope17,() => (H.box(ctx, 745, 165, 480, 390, C.tealDk)));
    for (let i = 0; i < N; i++) H.item(ctx, S, i, N, 90 + (i % 10) * 45, 200 + Math.floor(i / 10) * 44, () => {
      const x = 90 + (i % 10) * 45, y = 200 + Math.floor(i / 10) * 44, k = ids.indexOf(i);
      K.scope(ctx,H.scope8,() => (H.dot(ctx, x, y, 10, k >= 0 ? C.coral : C.tealLt, k >= 0 && d > 0.01)));
      if (k >= 0) {
        const tx = 780 + (k % 10) * 45, ty = 200 + Math.floor(k / 10) * 44;
        K.scope(ctx,H.scope8,() => (H.dot(ctx, F.lerp(x, tx, d), F.lerp(y, ty, d), 10, C.coral)));
      }
    });
    K.scope(ctx,{id:'edge-' + String('chance'),kind:'edge'},() => (H.arrow(ctx, S, 'chance', [[560, 345], [720, 345]], 1, 3)));
    K.scope(ctx,{id:'label-' + String('population'),kind:'label'},() => (H.nameCall(ctx, S, 'population', 290, 555, 70, 592, 'Population: ' + N)));
    K.scope(ctx,{id:'label-' + String('sample'),kind:'label'},() => (H.nameCall(ctx, S, 'sample', 980, 555, 760, 592, 'Sample: ' + n)));
    K.scope(ctx,H.scope14,() => (H.note(ctx, S, 'Each member has chance n / N = ' + K.format(n / N,{digits:3}) + ' of selection.\nRandom sampling differs from random treatment assignment.')));
  }), select });
})();
