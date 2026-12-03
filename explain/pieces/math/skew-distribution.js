/* EXPLAIN.skewDistribution.draw(ctx,V,{p,t,labels,highlight,alpha,
   direction:'right'|'left',scale:1}). Exponential or its reflection.
   highlight:'mean'|'median'|'tail'. statistics(o) returns full-distribution
   mean/median/mode/pdf. View truncates the tail at six scale units. */
(function () {
  'use strict'; const C = FLAT.C, H = EXPLAIN.math;
  function statistics(o = {}) {
    const scale = H.limit(o.scale, 1, 0.1, 10), sign = o.direction === 'left' ? -1 : 1;
    return { scale, sign, mean:sign*scale, median:sign*scale*Math.LN2, mode:0, pdf:x=>sign*x>=0?Math.exp(-sign*x/scale)/scale:0 };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return; const d = statistics(o);
    const g = H.plot({ x:150,y:230,w:690,h:320,xmin:d.sign<0?-6*d.scale:0,xmax:d.sign<0?0:6*d.scale,ymax:1.15/d.scale });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,d.sign>0?'Right-skewed: a tail to the right':'Left-skewed: a tail to the left','Exponential example' + (d.sign<0?' (reflected)':'') + '; the mean is nearer the tail.')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx,s,g,[0,2*d.sign*d.scale,4*d.sign*d.scale,6*d.sign*d.scale],[0],{y:'density'})));
    window.EXPLAIN.parts.leaf(ctx, "area", 'mark', () => (H.area(ctx,s,g,d.pdf,g.xmin,g.xmax,C.teal))); window.EXPLAIN.parts.fragment(ctx, "tail", 'region', null, () => (H.curve(ctx,s,g,d.pdf,window.EXPLAIN.parts.hot(null, s.highlight==='tail')?C.coral:C.tealLt)));
    for (const [key,col] of [['median',C.blueLt],['mean',C.amber]]) window.EXPLAIN.parts.fragment(ctx, key, 'region', null, () => (H.line(ctx,[[g.X(d[key]),g.Y(0)],[g.X(d[key]),g.Y(d.pdf(d[key]))]],window.EXPLAIN.parts.hot(null, s.highlight===key)?C.coral:col,3,window.EXPLAIN.parts.progress(s.p))));
    window.EXPLAIN.parts.fragment(ctx, "mean", 'region', null, () => (H.callout(ctx,s,{x:g.X(d.mean),y:g.Y(d.pdf(d.mean)),lx:920,ly:240,text:'Mean = '+H.fmt(d.mean),color:C.amber})));
    window.EXPLAIN.parts.fragment(ctx, "median", 'region', null, () => (H.callout(ctx,s,{x:g.X(d.median),y:g.Y(d.pdf(d.median)),lx:920,ly:440,text:'Median ≈',sub:H.fmt(d.median,3),color:C.blueLt})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,'Tail continues beyond this view; statistics use the full distribution.')));ctx.restore();
  }
  H.register('skewDistribution',{draw,statistics});
})();
