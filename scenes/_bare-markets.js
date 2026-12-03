/* Bare review: same frame list as assets/markets/showcase.json. */
/* [markets] 22 still review plates, NOT a film. No narration or audio.
   One asset/key moment per frame; frozen t=2.4. See assets/markets/showcase.json.
   All prices/returns are hypothetical. Browser/font/artistic review pending. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,V={ox:0,oy:0,s:1};
  const shots=[
    {piece:'marketsShare',label:'Share: 4 of 20 equal shares = 20% ownership',o:{highlight:'holding'}},
    {piece:'marketsOrderBook',label:'Order book: best bid 49.90, best ask 50.10, spread 0.20',o:{highlight:'spread'}},
    {piece:'marketsOrderTypes',label:'Buy orders: market fills, limit waits, stop not triggered',o:{phase:'waiting'}},
    {piece:'marketsOrderTypes',label:'Gap: a buy stop at 52 can fill at 53',o:{phase:'gap',highlight:'stop'}},
    {piece:'marketsIPO',label:'IPO: underwriters, roadshow, offer pricing, listing, lock-up',o:{stage:2}},
    {piece:'marketsIPO',label:'IPO: offer price 20 differs from example first trade 23',o:{stage:3}},
    {piece:'marketsLongCall',label:'Long call: K50, premium5, S60 => profit5 per share',o:{spot:60}},
    {piece:'marketsLongCall',label:'Long call: S40 => loss5; premium is max loss',o:{spot:40}},
    {piece:'marketsLongPut',label:'Long put: K50, premium5, S40 => profit5 per share',o:{spot:40}},
    {piece:'marketsLongPut',label:'Long put: S60 => loss5; break-even45',o:{spot:60}},
    {piece:'marketsCoveredCall',label:'Covered call: S60 => capped combined profit5 per share',o:{spot:60}},
    {piece:'marketsCoveredCall',label:'Covered call: S20 => combined loss25 per share',o:{spot:20}},
    {piece:'marketsDelta',label:'Delta +0.6: stock +1 gives about +0.60 option change',o:{}},
    {piece:'marketsDelta',label:'Delta -0.4: stock +1 gives about -0.40 option change',o:{delta:-.4}},
    {piece:'marketsTheta',label:'Theta -0.05/day: one-day local estimate 5 to 4.95',o:{}},
    {piece:'marketsTheta',label:'Theta: two-day local estimate 5 to 4.90, not a decay law',o:{days:2}},
    {piece:'marketsLeverage',label:'2x exposure: assets -20%, equity -40%',o:{change:-.2}},
    {piece:'marketsLeverage',label:'2x exposure: assets -60%, equity -120%, debt remains',o:{change:-.6}},
    {piece:'marketsDiversification',label:'Mixed: equal weights return -5% versus company A -40%',o:{scenario:'mixed'}},
    {piece:'marketsDiversification',label:'Shared decline: all four and portfolio lose 20%',o:{scenario:'shared'}},
    {piece:'marketsCycles',label:'Illustrative bear decline: index150 to105 is -30%',o:{u:4/6}},
    {piece:'marketsCycles',label:'Possible recovery to144 stays below the earlier150 peak',o:{u:1}}
  ];
  window.SCENE={explain:true,fps:24,duration:shots.length/24,shots,
    info:()=>({frames:shots.map((s,frame)=>({frame,label:s.label})),visualReview:'pending'}),
    draw(ctx,t,frame){const i=Math.max(0,Math.min(shots.length-1,Math.floor(Number.isFinite(frame)?frame:0))),s=shots[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:20,seed:73,alpha:.35},pool:.3});
      E[s.piece].draw(ctx,V,Object.assign({}, {p:1,t:2.4,labels:true,...s.o}, { labels: false }));
    }
  };
})();
