/* EXPLAIN.mathCompoundInterest.draw(ctx,V,{p,t,labels,highlight,alpha,
   principal:100,rate:0.1,periods:5,cursor}). Fixed per-period rate; no payments.
   model(o) exposes total(n), simple(n). highlight:'compound'|'simple'.
   Money is rounded only for labels, never between periods. Illustration only. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math, M = EXPLAIN.motion, K = EXPLAIN.kit;
  function model(o = {}) {
    const principal = H.limit(o.principal, 100, 1, 100000), rate = H.limit(o.rate, 0.1, 0, 1), periods = H.integer(o.periods, 5, 1, 20);
    return { principal, rate, periods, total: n => principal * (1 + rate) ** n, simple: n => principal * (1 + rate * n) };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, {...o,p:1,t:16}); if (!s) return; const d = model(o);
    // The site's cursor is its existing normalized playback input.
    const time=H.limit(o.cursor,H.num(o.t,0)/16*d.periods,0,d.periods)/d.periods*16;
    const stops=[0,Math.min(1,d.periods),Math.min(2,d.periods),d.periods];
    let n=0,shown=0;
    for(let i=0;i<3;i++){
      const start=1.2+i*4.4;
      n+= (stops[i+1]-stops[i])*F.smooth(F.seg(time,start,start+2.5));
      shown+=(stops[i+1]-stops[i])*F.smooth(F.seg(time,start+3.3,start+4.1));
    }
    const g = H.plot({ x: 160, y: 215, w: 670, h: 330, xmax: d.periods, ymax: d.total(d.periods) * 1.1 });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Interest earns interest', '$' + H.fmt(d.principal) + ' at ' + H.fmt(d.rate * 100) + '% per period')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, [0, d.periods], [0, d.principal, Math.round(d.total(d.periods))], { x: 'periods', y: 'balance ($)' })));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.curve(ctx, s, g, d.simple, window.EXPLAIN.parts.hot(null, s.highlight === 'simple') ? C.coral : C.blueLt)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.curve(ctx, s, g, d.total, window.EXPLAIN.parts.hot(null, s.highlight === 'compound') ? C.coral : C.amber)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.dot(ctx, g.X(d.periods), g.Y(d.total(d.periods)), C.amber, s)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "period-caption") ? H.text(ctx, s, 'At n = ' + H.fmt(shown), 900, 220) : undefined)));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.text(ctx, s, 'Compound', 900, 300, { color: C.amber })));
    window.EXPLAIN.parts.fragment(ctx, "compound", 'region', null, () => (H.text(ctx, s, '$' + H.fmt(d.total(shown)), 900, 352, { size: 40 })));
    window.EXPLAIN.parts.fragment(ctx, "simple", 'region', null, () => (H.text(ctx, s, 'Simple interest', 900, 440, { color: C.blueLt })));
    window.EXPLAIN.parts.fragment(ctx, "simple", 'region', null, () => (H.text(ctx, s, '$' + H.fmt(d.simple(shown)), 900, 492, { size: 40 })));
    // One balance follows the curve, then carries its result into the reading.
    // The last pass covers the remaining periods on the existing continuous curve.
    for(let i=0;i<3;i++){
      const start=1.2+i*4.4,from=stops[i],to=stops[i+1];
      M.mover(ctx,time,{start,end:start+2.5,position:t=>{
        const v=F.lerp(from,to,F.smooth(F.seg(t,start,start+2.5)));
        return [g.X(v),g.Y(d.total(v))];
      }});
      // Carry the point into the clear reading gutter before widening it into a pill.
      M.mover(ctx,time,{start:start+2.5,end:start+2.9,path:[[g.X(to),g.Y(d.total(to))],[800,384]]});
      M.mover(ctx,time,{start:start+2.9,end:start+3.3,path:[[800,384],[1010,384]],label:'$'+H.fmt(d.total(to))});
      M.arrival(ctx,F.seg(time,start+3.3,start+3.6),[890,310,290,60]);
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Fixed rate, no fees or payments; curves interpolate period balances.'))); ctx.restore();
  }
  H.register('mathCompoundInterest', { draw, model });
})();
