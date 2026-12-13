/* EXPLAIN.growthComparison.draw(ctx,V,{p,t,labels,highlight,alpha,steps:8,
   initial:1,add:1,factor:2,cursor}). Compare A+kn and A*r^n at integer n.
   highlight:'linear'|'exponential'. cursor in [0,steps], otherwise t/1.2.
   Values between integer steps are the continuous extensions, clearly labelled. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math, M = EXPLAIN.motion, K = EXPLAIN.kit;
  function values(o = {}) {
    const steps = H.integer(o.steps, 8, 1, 20), initial = H.limit(o.initial, 1, 0.01, 1e6), add = H.limit(o.add, 1, 0, 1e6), factor = H.limit(o.factor, 2, 1.01, 4);
    return { steps, initial, add, factor, linear: n => initial + add * n, exponential: n => initial * factor ** n };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, {...o,p:1,t:16}); if (!s) return; const d = values(o);
    const ymax = Math.max(d.linear(d.steps), d.exponential(d.steps)) * 1.12;
    const g = H.plot({ x: 145, y: 220, w: 700, h: 335, xmax: d.steps, ymax });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Adding versus multiplying', 'Same starting value; two different rules.')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, [0, d.steps / 2, d.steps], [0, Math.round(ymax / 2), Math.round(ymax)], { x: 'steps', y: 'value' })));
    window.EXPLAIN.parts.fragment(ctx, "exponential", 'region', null, () => (H.curve(ctx, s, g, d.linear, window.EXPLAIN.parts.hot(null, s.highlight === 'linear') ? C.coral : C.blueLt)));
    window.EXPLAIN.parts.fragment(ctx, "exponential", 'region', null, () => (H.curve(ctx, s, g, d.exponential, window.EXPLAIN.parts.hot(null, s.highlight === 'exponential') ? C.coral : C.amber)));
    const time=H.limit(o.cursor,H.num(o.t,0)/16*d.steps,0,d.steps)/d.steps*16;
    const stops=[0,Math.min(1,d.steps),Math.min(2,d.steps),d.steps];
    let linearN=0,exponentialN=0;
    for(let i=0;i<3;i++){
      const start=1.2+i*4.4,delta=stops[i+1]-stops[i];
      linearN+=delta*F.smooth(F.seg(time,start,start+1.5));
      exponentialN+=delta*F.smooth(F.seg(time,start+2.1,start+3.6));
    }
    const n=exponentialN;
    H.group(ctx, s, 2, 3, () => {
      window.EXPLAIN.parts.fragment(ctx, "linear", 'region', null, () => (H.dot(ctx, g.X(d.steps), g.Y(d.linear(d.steps)), C.blueLt, s)));
      window.EXPLAIN.parts.fragment(ctx, "exponential", 'region', null, () => (H.dot(ctx, g.X(d.steps), g.Y(d.exponential(d.steps)), C.amber, s)));
    });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "step-caption") ? H.text(ctx, s, 'At step ' + H.fmt(n), 900, 220) : undefined)));
    window.EXPLAIN.parts.fragment(ctx, "linear", 'region', null, () => (H.text(ctx, s, '+ ' + H.fmt(d.add) + ' each step', 900, 298, { color: C.blueLt })));
    window.EXPLAIN.parts.fragment(ctx, "linear", 'region', null, () => (H.text(ctx, s, H.fmt(d.linear(linearN)), 900, 350, { size: 42 })));
    window.EXPLAIN.parts.fragment(ctx, "exponential", 'region', null, () => (H.text(ctx, s, '× ' + H.fmt(d.factor) + ' each step', 900, 438, { color: C.amber })));
    window.EXPLAIN.parts.fragment(ctx, "exponential", 'region', null, () => (H.text(ctx, s, H.fmt(d.exponential(n)), 900, 490, { size: 42 })));
    // Compare the two rules in three passes, one input/return at a time.
    for(let i=0;i<3;i++){
      const start=1.2+i*4.4,from=stops[i],to=stops[i+1];
      for(const [offset,fn,y] of [[0,d.linear,380],[2.1,d.exponential,520]]){
        M.mover(ctx,time,{start:start+offset,end:start+offset+1.5,position:t=>{
          const v=F.lerp(from,to,F.smooth(F.seg(t,start+offset,start+offset+1.5)));
          return [g.X(v),g.Y(fn(v))];
        }});
        // Keep a single readable result pill; its empty echoes resemble stray values.
        M.mover(ctx,time,{start:start+offset+1.5,end:start+offset+2,path:[[g.X(to),g.Y(fn(to))],[870,y],[1030,y]],label:H.fmt(fn(to)),echoes:0});
        M.arrival(ctx,F.seg(time,start+offset+2,start+offset+2.3),[890,y-65,260,50]);
      }
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Smooth curves extend the rules between integer steps.'))); ctx.restore();
  }
  H.register('growthComparison', { draw, values });
})();
