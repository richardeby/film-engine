/* EXPLAIN.effectSignificance.draw(ctx,V,{p,t,labels,highlight,studies,threshold:0.5,title}).
   studies: up to 3 {label,effect,se}, difference scale, null=0; se must be >0.
   Known-SE normal model: two-sided p and 95% CI computed, not read from labels.
   threshold marks caller-chosen positive practical threshold, not a universal rule.
   summarize(effect,se) -> {z,p,lo,hi}, null for invalid se. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  const defaults = [{ label: 'Small, precise', effect: 0.1, se: 0.025 }, { label: 'Larger, uncertain', effect: 0.8, se: 0.5 }];
  function summarize(effect, se) { if (!Number.isFinite(effect) || !Number.isFinite(se) || se <= 0) return null; const z = effect / se; return { z, p: H.normalP(z), lo: effect - 1.95996398454 * se, hi: effect + 1.95996398454 * se }; }
  H.register('effectSignificance', function (ctx, S) {
    const studies = H.arr(S.studies, defaults).slice(0, 3).filter(q => q && summarize(q.effect, q.se)), threshold = F.clamp(H.num(S.threshold, 0.5), 0, 10000);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Effect size and statistical significance', 'A small p-value does not tell you the effect is important')));
    if (!studies.length) { window.EXPLAIN.parts.leaf(ctx, "label-supply-finite-effects-and-positive-standard-errors", 'label', () => (H.text(ctx, S, 'Supply finite effects and positive standard errors', 60, 300))); return; }
    const stats = studies.map(q => summarize(q.effect, q.se)), lo = Math.min(0, ...stats.map(q => q.lo)) - 0.15, hi = Math.max(threshold, ...stats.map(q => q.hi)) + 0.15;
    const map = x => 540 + (x - lo) / (hi - lo) * 640;
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[map(0), 170], [map(0), 495]], C.blueLt, 2, [7, 5])));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[map(threshold), 170], [map(threshold), 495]], C.amber, 3, [7, 5])));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('threshold'), 'label', () => (H.call(ctx, S, 'threshold', map(threshold), 180, 900, 160, 'Practical threshold')));
    studies.forEach((q, i) => H.item(ctx, S, i, studies.length, 600, 225 + i * 125, () => {
      const st = stats[i], y = 235 + i * 125;
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, H.str(q.label, 'Study ' + (i + 1)), 60, y - 15)));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, (S.labels ? (st.p < 0.001 ? 'p < 0.001' : 'p = ' + H.fmt(st.p, 3)) + '; effect ' : 'effect ') + H.fmt(q.effect), 60, y + 28, { color: C.textDim })));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.interval(ctx, map(st.lo), map(st.hi), y, H.on(S, i) ? C.coral : i % 2 ? C.blueLt : C.tealLt, map(q.effect))));
    }));
    window.EXPLAIN.parts.leaf(ctx, "axis", 'axis', () => (H.axis(ctx, S, { x: 540, y: 510, w: 640 }, [[(0 - lo) / (hi - lo), '0'], [1, H.fmt(hi, 1)]], 'Effect (difference units)')));
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (H.note(ctx, S, 'Bars: 95% CIs. Amber: chosen practical threshold ' + H.fmt(threshold) + '.\nNormal model, known SE; precision changes p at a given effect.')));
  }, { summarize });
})();
