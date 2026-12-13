/* EXPLAIN.memory.draw(ctx, V, o)
   p,t,alpha,labels,highlight ('curve', or 'review:0' etc).
   mode:'forgetting' | 'spacing'; day:cursor time (default 7).
   reviewTimes:[0,1,3,7,15], strengths:[1,2,4,8,12], endDay:16.
   reviewTimes are sorted, deduplicated, nonnegative; max 8 events. strengths
   belong to this sorted sequence. decayScale:1.6 for the no-review curve.
   curve(age,scale) returns exp(-age/scale). This is an ILLUSTRATION, not a fit
   to Ebbinghaus, an individual's recall forecast, or an optimal review schedule.
   Review jumps to 1 and improved stability are illustrative assumptions. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const reviewTimes = [0, 1, 3, 7, 15], strengths = [1, 2, 4, 8, 12];
  const curve = (age, scale = 1.6) => Math.exp(-Math.max(0, K.number(age)) / Math.max(0.001, K.number(scale,{fallback:1.6})));
  function schedule(times) {
    const clean = (Array.isArray(times) ? times : reviewTimes).filter((v) => Number.isFinite(v) && v >= 0);
    return [...new Set([0, ...clean])].sort((a, b) => a - b).slice(0, 8);
  }
  function draw(ctx, V, options) {
    const o=K.state(options);
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      const spacing = o.mode === 'spacing', times = schedule(o.reviewTimes);
      const end = Math.max(spacing ? times[times.length - 1] + 1 : 8, K.number(o.endDay,{fallback:spacing ? 16 : 8}));
      const st = Array.isArray(o.strengths) ? o.strengths : strengths;
      const X = (d) => 170 + d / end * 980, Y = (r) => 500 - r * 290;
      H.heading(ctx, o, spacing ? 'Spaced repetition: longer gaps between reviews' : 'Forgetting: loss can be steepest early',
        spacing ? 'Illustrative schedule and curves; not a prescription' : 'After Ebbinghaus; schematic, not his measured data');
      K.path(ctx,{points:[[170, 180], [170, 500], [1170, 500]],p:F.ease.out(o.p),trim:true,part:H.pathPart});
      for (let i = 0; i < 4; i++) K.path(ctx,{points:[[170, 210 + i * 96.67], [1150, 210 + i * 96.67]],p:F.ease.out(o.p),trim:true,stroke:F.rgba(C.blueLt, 0.15),width:1,dash:[5, 10],part:H.pathPart});
      {
        H.text(ctx, 'Higher', 56, 210, o.p, { weight: 400 }); H.text(ctx, 'Lower', 56, 500, o.p, { weight: 400 });
        H.text(ctx, 'Schematic retention', 190, 167, o.p, { color: C.textDim });
      }
      if (spacing) {
        times.forEach((day, i) => { return R.part(ctx,String('review-day-'+day),'group',()=>{
          const q = R.progress(F.stagger(o.p, i, times.length)), next = i < times.length - 1 ? times[i + 1] : end;
          const scale = Math.max(0.01, K.number(st[i],{fallback:Math.pow(2, i)}));
          const pts = [];
          for (let j = 0; j <= 40; j++) { const d = F.lerp(day, next, j / 40); pts.push([X(d), Y(curve(d - day, scale))]); }
          K.path(ctx,{points:pts,p:F.ease.out(q),trim:true,stroke:C.tealLt,width:4,part:H.pathPart});
          K.path(ctx,{points:[[X(day), 500], [X(day), 210]],p:F.ease.out(q),trim:true,stroke:F.rgba(C.blueLt, 0.45),width:2,dash:[4, 7],part:H.pathPart});
          if (i > 0) K.path(ctx,{points:[[X(day), Y(curve(day - times[i - 1], K.number(st[i - 1],{fallback:Math.pow(2, i - 1)})))], [X(day), 210]],p:F.ease.out(q),trim:true,stroke:C.amber,width:4,part:H.pathPart});
          H.dot(ctx, X(day), 210, 6 * F.ease.back(q), C.amber);
          const hi = Math.max(K.hot(o.highlight,{id:'review:' + i}), F.bump(K.number(o.day,{fallback:7}), day, 0.3));
          if (hi > 0) R.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, X(day), 210, 35, C.amber, hi * (0.4 + 0.08 * Math.sin(o.t * 3)) * q)));
          H.text(ctx, day, X(day), 540, q, { align: 'center' });
          if (i < times.length - 1) {
            K.path(ctx,{points:[[X(day) + 3, 559], [X(day) + 3, 570], [X(next) - 3, 570], [X(next) - 3, 559]],p:F.ease.out(q),trim:true,width:2,part:H.pathPart});
            H.text(ctx, (next - day) + 'd', (X(day) + X(next)) / 2, 612, q, { align: 'center', color: C.amberCore });
          }
        }); });
        H.note(ctx, o, o.reviewTimes ? 'Days since initial study · gaps are illustrative'
          : 'Days since initial study · review gaps: 1, 2, 4, 8 days', 666);
      } else {
        const pts = [];
        for (let i = 0; i <= 100; i++) { const day = end * i / 100; pts.push([X(day), Y(curve(day, K.number(o.decayScale,{fallback:1.6})))]); }
        K.path(ctx,{points:pts,p:F.ease.out(o.p),trim:true,stroke:K.hot(o.highlight,{id:'curve'}) ? C.coral : C.tealLt,width:5,part:H.pathPart});
        K.callout(ctx,{text:'Slower decline later',x:X(end * 0.62),y:Y(curve(end * 0.62, K.number(o.decayScale,{fallback:1.6}))),lx:650,ly:305,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,part:{id:'callout',kind:'label',mode:'leaf'}});
        H.note(ctx, o, 'Time after study (arbitrary units)', 585);
        H.note(ctx, o, 'Ebbinghaus measured relearning savings, not this curve.', 680);
      }
    });
  }
  K.register('memory',{ draw, curve, schedule, reviewTimes, strengths });
})();
