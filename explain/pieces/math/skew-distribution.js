/* EXPLAIN.skewDistribution.draw(ctx,V,{p,t,labels,highlight,alpha,
   direction:'right'|'left',scale:1}). Exponential or its reflection.
   highlight:'mean'|'median'|'tail'. statistics(o) returns full-distribution
   mean/median/mode/pdf. View truncates the tail at six scale units. */
(function () {
  'use strict'; const F=FLAT,C = F.C, H = EXPLAIN.math, M = EXPLAIN.motion, K = EXPLAIN.kit;
  function statistics(o = {}) {
    const scale = H.limit(o.scale, 1, 0.1, 10), sign = o.direction === 'left' ? -1 : 1;
    return { scale, sign, mean:sign*scale, median:sign*scale*Math.LN2, mode:0, pdf:x=>sign*x>=0?Math.exp(-sign*x/scale)/scale:0 };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, {...o,p:1,t:16}); if (!s) return; const d = statistics(o);
    const time=K.unit(o.p)*16;
    // Exponential first-moment contributions over [0,1], [1,3], [3,infinity].
    // The third delivery includes the tail beyond the plotted window, as the note says.
    const moments=[0,1-2*Math.exp(-1),1-4*Math.exp(-3),1];
    let mean=0;
    for(let i=0;i<3;i++)mean+=d.mean*(moments[i+1]-moments[i])*F.smooth(F.seg(time,4.5+i*4.3,5.3+i*4.3));
    const g = H.plot({ x:150,y:230,w:690,h:320,xmin:d.sign<0?-6*d.scale:0,xmax:d.sign<0?0:6*d.scale,ymax:1.15/d.scale });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,d.sign>0?'Right-skewed: a tail to the right':'Left-skewed: a tail to the left','Exponential example' + (d.sign<0?' (reflected)':'') + '; the mean is nearer the tail.')));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx,s,g,[0,2*d.sign*d.scale,4*d.sign*d.scale,6*d.sign*d.scale],[0],{y:'density'})));
    window.EXPLAIN.parts.leaf(ctx, "area", 'mark', () => (H.area(ctx,s,g,d.pdf,g.xmin,g.xmax,C.teal))); window.EXPLAIN.parts.fragment(ctx, "tail", 'region', null, () => (H.curve(ctx,s,g,d.pdf,window.EXPLAIN.parts.hot(null, s.highlight==='tail')?C.coral:C.tealLt)));
    for (const [key,col] of [['median',C.blueLt],['mean',C.amber]]) {const value=key==='mean'?mean:d.median;window.EXPLAIN.parts.fragment(ctx, key, 'region', null, () => (H.line(ctx,[[g.X(value),g.Y(0)],[g.X(value),g.Y(d.pdf(value))]],window.EXPLAIN.parts.hot(null, s.highlight===key)?C.coral:col,3,window.EXPLAIN.parts.progress(s.p))));}
    window.EXPLAIN.parts.fragment(ctx, "mean", 'region', null, () => (H.callout(ctx,s,{x:g.X(mean),y:g.Y(d.pdf(mean)),lx:920,ly:240,text:'Mean = '+H.fmt(mean),color:C.amber})));
    window.EXPLAIN.parts.fragment(ctx, "median", 'region', null, () => (H.callout(ctx,s,{x:g.X(d.median),y:g.Y(d.pdf(d.median)),lx:920,ly:440,text:'Median ≈',sub:H.fmt(d.median,3),color:C.blueLt})));
    for(let i=0;i<3;i++){
      const at=1.2+i*4.3,lo=[0,1,3][i],hi=[1,3,6][i];
      M.mover(ctx,time,{start:at,end:at+2.3,position:t=>{
        const value=d.sign*d.scale*F.lerp(lo,hi,F.smooth(F.seg(t,at,at+2.3)));
        return [g.X(value),g.Y(d.pdf(value))];
      }});
      const value=d.sign*d.scale*hi;
      M.mover(ctx,time,{start:at+2.3,end:at+3.3,path:[[g.X(value),g.Y(d.pdf(value))],[870,590],[1080,590],[1080,280]],label:H.fmt(d.mean*moments[i+1],3)});
      M.arrival(ctx,F.seg(time,at+3.3,at+3.6),[910,200,300,55]);
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,'Tail continues beyond this view; statistics use the full distribution.')));ctx.restore();
  }
  H.register('skewDistribution',{draw,statistics});
})();
