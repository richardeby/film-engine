/* EXPLAIN.effectSignificance.draw(ctx,V,{p,t,labels,highlight,studies,threshold:0.5,title}).
   studies: up to 3 {label,effect,se}, difference scale, null=0; se must be >0.
   Known-SE normal model: two-sided p and 95% CI computed, not read from labels.
   threshold marks caller-chosen positive practical threshold, not a universal rule.
   summarize(effect,se) -> {z,p,lo,hi}, null for invalid se. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C, K=EXPLAIN.kit;
  const defaults = [{ label: 'Small, precise', effect: 0.1, se: 0.025 }, { label: 'Larger, uncertain', effect: 0.8, se: 0.5 }];
  function summarize(effect, se) { if (!Number.isFinite(effect) || !Number.isFinite(se) || se <= 0) return null; const z = effect / se; return { z, p: H.normalP(z), lo: effect - 1.95996398454 * se, hi: effect + 1.95996398454 * se }; }
  K.register('effectSignificance',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
    const studies = H.arr(S.studies, defaults).slice(0, 3).filter(q => q && summarize(q.effect, q.se)), threshold = F.clamp(H.num(S.threshold, 0.5), 0, 10000);
    K.scope(ctx,H.scope1,() => (H.heading(ctx, S, 'Effect size and statistical significance', 'A small p-value does not tell you the effect is important')));
    if (!studies.length) { K.scope(ctx,{id:"label-supply-finite-effects-and-positive-standard-errors",kind:'label',mode:'leaf'},() => (H.text(ctx, S, 'Supply finite effects and positive standard errors', 60, 300))); return; }
    const stats = studies.map(q => summarize(q.effect, q.se)), lo = Math.min(0, ...stats.map(q => q.lo)) - 0.15, hi = Math.max(threshold, ...stats.map(q => q.hi)) + 0.15;
    const map = x => 540 + (x - lo) / (hi - lo) * 640;
    K.scope(ctx,H.scope9,() => (H.line(ctx, [[map(0), 170], [map(0), 495]], C.blueLt, 2, [7, 5])));
    K.scope(ctx,H.scope9,() => (H.line(ctx, [[map(threshold), 170], [map(threshold), 495]], C.amber, 3, [7, 5])));
    K.scope(ctx,{id:'label-' + String('threshold'),kind:'label'},() => (H.call(ctx, S, 'threshold', map(threshold), 180, 900, 160, 'Practical threshold')));
    studies.forEach((q, i) => H.item(ctx, S, i, studies.length, 600, 225 + i * 125, () => {
      const st = stats[i], y = 235 + i * 125;
      K.scope(ctx,H.scope7,() => (H.content(ctx, S, H.str(q.label, 'Study ' + (i + 1)), 60, y - 15)));
      K.scope(ctx,H.scope7,() => (H.content(ctx, S, (S.labels ? (st.p < 0.001 ? 'p < 0.001' : 'p = ' + K.format(st.p,{digits:3})) + '; effect ' : 'effect ') + K.format(q.effect), 60, y + 28, { color: C.textDim })));
      K.scope(ctx,H.scope3,() => (H.interval(ctx, map(st.lo), map(st.hi), y, H.on(S, i) ? C.coral : i % 2 ? C.blueLt : C.tealLt, map(q.effect))));
    }));
    K.scope(ctx,H.scope16,() => (H.axis(ctx, S, { x: 540, y: 510, w: 640 }, [[(0 - lo) / (hi - lo), '0'], [1, K.format(hi,{digits:1})]], 'Effect (difference units)')));
    K.scope(ctx,H.scope14,() => (H.note(ctx, S, 'Bars: 95% CIs. Amber: chosen practical threshold ' + K.format(threshold) + '.\nNormal model, known SE; precision changes p at a given effect.')));
  }), summarize });
})();
