/* EXPLAIN.numberSets.draw(ctx,V,{p,t,labels,highlight,alpha,includeZero:true}).
   highlight: 'real'|'rational'|'integer'|'natural'|'irrational'.
   Schematic regions encode inclusion, not size/cardinality; irrationals occupy
   the real region OUTSIDE rationals. This is not a chain of five nested sets. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math, M = EXPLAIN.motion, K = EXPLAIN.kit;
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, {...o,p:1,t:16}); if (!s) return;
    const time=K.unit(o.p)*16;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Number sets', 'Natural ⊂ integer ⊂ rational ⊂ real')));
    const regions = [
      ['real', 70, 155, 1140, 450, C.blue, 'Real numbers', 105, 205],
      ['rational', 95, 235, 700, 340, C.tealDk, 'Rational: a/b, b ≠ 0', 120, 284],
      ['integer', 120, 320, 630, 230, C.blue, 'Integers: …, −2, −1', 145, 370],
      ['natural', 145, 405, 560, 120, C.teal, o.includeZero === false ? 'Natural: 1, 2, 3, …' : 'Natural: 0, 1, 2, …', 170, 474],
    ];
    regions.forEach((r, i) => window.EXPLAIN.parts.link(ctx, r[0], 'region', [null,'real','real/rational','real/rational/integer'][i], () => (H.group(ctx, s, i, 5, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, r[1], r[2], r[3], r[4], r[5], 0.78)));
      if (window.EXPLAIN.parts.hot(null, s.highlight === r[0])) { ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.beginPath(); F.rrect(ctx, r[1], r[2], r[3], r[4], 16); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, r[6], r[7], r[8])));
    }))));
    window.EXPLAIN.parts.link(ctx, 'examples', 'label', 'real/rational', () => (H.text(ctx, s, '1/2, −3/4', 520, 284, { color: C.tealLt, i: 2, n: 5 })));
    window.EXPLAIN.parts.link(ctx, 'irrational', 'region', 'real', () => (H.nameCall(ctx, s, { x: 1020, y: 480, lx: 850, ly: 312, text: 'Irrational', sub: '√2, π', color: window.EXPLAIN.parts.hot(null, s.highlight === 'irrational') ? C.coral : C.amber })));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'real/irrational', () => ((H.text(ctx, s, 'Real, but not a/b', 855, 535, { size: 36 }))));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s, 'In a/b, a and b are integers.', 120, 638)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, o.includeZero === false ? 'Convention here: natural numbers start at 1. Regions not to scale.' : 'Convention here: 0 is natural. Regions are not to scale.')));
    // Classification is a route: a natural is also an integer, rational and real.
    // Fractions stop in the rational region; sqrt(2) stays outside it.
    const itinerary=[
      [1.2,2.8,[[650,485],[680,390]],'1',[120,320,630,230]],
      [3.1,4.7,[[680,390],[735,305]],'1',[95,235,700,340]],
      [5,6.6,[[735,305],[775,215]],'1',[70,155,1140,450]],
      [7.2,9.4,[[775,215],[775,300],[610,300]],'1/2',[95,235,700,340]],
      [10.2,12.3,[[775,215],[1080,215],[1080,435]],'√2',[820,235,365,330]],
      [12.6,14.5,[[1080,435],[1080,485],[990,485]],'√2',[845,495,350,55]]
    ];
    for(const [start,end,path,label,target] of itinerary){
      M.mover(ctx,time,{start,end,path,label});
      M.arrival(ctx,F.seg(time,end,end+.3),target);
    }
    ctx.restore();
  }
  H.register('numberSets', { draw });
})();
