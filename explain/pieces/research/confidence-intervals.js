/* EXPLAIN.confidenceIntervals.draw(ctx,V,{p,t,labels,highlight,seed:17,count:40,
   mu:0,sigma:1,n:25,show:1,title}). highlight:cover|miss; show:0..1 intervals shown.
   Independent normal samples, known sigma; 95% z intervals, no forced coverage.
   simulate(o) returns [{mean,lo,hi,covers}]. Counts are from those same intervals. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C, Z = 1.959963984540054, K=EXPLAIN.kit;
  function simulate(o = {}) {
    const mu = F.clamp(H.num(o.mu, 0), -10000, 10000), sigma = F.clamp(H.num(o.sigma, 1), 0.001, 10000), n = Math.round(K.number(o.n,{fallback:25,min:1,max:1000000}));
    const R = F.rng(Math.round(K.number(o.seed,{fallback:17,min:0,max:2147483647}))), se = sigma / Math.sqrt(n);
    return Array.from({ length: Math.round(K.number(o.count,{fallback:40,min:5,max:60})) }, () => { const mean = mu + H.normal(R) * se, lo = mean - Z * se, hi = mean + Z * se; return { mean, lo, hi, covers: lo <= mu && hi >= mu }; });
  }
  H.enableMechanism('confidenceIntervals');
  K.register('confidenceIntervals',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const rows = simulate(S), mu = F.clamp(H.num(S.mu, 0), -10000, 10000), all = rows.flatMap(q => [q.lo, q.hi]);
    const span = Math.max(...all.map(x => Math.abs(x - mu))) * 1.07, map = x => 605 + (x - mu) / span * 500;
    const shown = Math.round(rows.length * F.clamp(H.num(S.show, 1))), cover = rows.slice(0, shown).filter(q => q.covers).length;
    // Keep the entire batch visible. Three existing samples are worked through
    // explicitly: mean arrives, interval extends, coverage returns to the tally.
    const time=S.clock,visible=rows.slice(0,shown);
    const chosen=[0,visible.findIndex(q=>!q.covers),visible.length-1]
      .filter((i,k,a)=>i>=0&&i<shown&&a.indexOf(i)===k);
    const rounds=chosen.map((i,k)=>({i,start:1.2+k*4.3,q:rows[i]}));
    const completed=r=>F.smooth(F.seg(time,r.start+3.7,r.start+4));
    const pendingCover=rounds.filter(r=>r.q.covers).reduce((n,r)=>n+1-completed(r),0);
    const pendingMiss=rounds.filter(r=>!r.q.covers).reduce((n,r)=>n+1-completed(r),0);
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Repeated 95% confidence intervals', 'New sample, new interval; the true value stays fixed')));
    K.scope(ctx,H.scope9,() => (H.line(ctx, [[605, 180], [605, 525]], C.amber, 3, [6, 5])));
    rows.slice(0, shown).forEach((q, i) => H.item(ctx, S, i, rows.length, map(q.mean), 190 + i * 325 / rows.length, () => {
      const col = q.covers ? C.tealLt : C.coral, radius = Math.min(3, 120 / rows.length);
      K.scope(ctx,H.scope3,() => {
        const r=rounds.find(r=>r.i===i),y=190+i*325/rows.length;
        const growth=r?F.smooth(F.seg(time,r.start+1.2,r.start+1.9)):1;
        if(growth<1){
          H.interval(ctx,map(q.lo),map(q.hi),y,F.mixHex(C.ink,col,.3),map(q.mean),radius*.6,radius);
          if(growth>0)H.interval(ctx,F.lerp(map(q.mean),map(q.lo),growth),F.lerp(map(q.mean),map(q.hi),growth),y,col,map(q.mean),radius*.6,radius);
        }else H.interval(ctx,map(q.lo),map(q.hi),y,col,map(q.mean),radius*.6,radius);
        if(r)EXPLAIN.motion.arrival(ctx,FLAT.seg(time,r.start+1.2,(r.start+1.2)+.3),[map(q.lo)-6,y-10,map(q.hi)-map(q.lo)+12,20]);
      });
      if (H.on(S, q.covers ? 'cover' : 'miss')) K.scope(ctx,H.scope8,() => (H.dot(ctx, map(q.mean), 190 + i * 325 / rows.length, radius, C.amber)));
    }));
    K.scope(ctx,{id:'label-' + String('truth'),kind:'label'},() => (H.call(ctx, S, 'truth', 605, 525, 760, 570, 'True value = ' + K.format(mu))));
    K.scope(ctx,H.scope7,() => {
      H.text(ctx,S,Math.round(cover-pendingCover)+' cover / '+Math.round(shown-cover-pendingMiss)+' miss',65,580,{color:C.tealLt});
      rounds.forEach(r=>EXPLAIN.motion.arrival(ctx,FLAT.seg(time,r.start+3.7,(r.start+3.7)+.3),[58,545,370,45]));
    });
    K.scope(ctx,{id:"label-about-95-cover-in-the-long-run-this-batch-can-differ-known-s",kind:'label',mode:'leaf'},() => (H.note(ctx, S, 'About 95% cover in the long run; this batch can differ.\nKnown-SD normal model; each interval covers or misses.')));
    K.scope(ctx,{id:'sample-token',kind:'mark'},()=>rounds.forEach(r=>{
      const y=190+r.i*325/rows.length,x=map(r.q.mean);
      EXPLAIN.motion.mover(ctx,time,{start:r.start,end:r.start+1.2,path:[[80,y],[x,y]]});
      EXPLAIN.motion.mover(ctx,time,{start:r.start+2.1,end:r.start+3.7,path:[[x,y],[128,y],[128,535],[485,535],[485,566]],label:r.q.covers?'cover':'miss'});
    }));
  },'confidenceIntervals'), simulate, critical: Z });
})();
