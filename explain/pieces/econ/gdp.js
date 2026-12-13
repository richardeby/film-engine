/* EXPLAIN.gdp.draw(ctx,V,{p,t,labels,highlight,values:{C:600,I:200,G:250,
   X:100,M:150},unit:'illustrative units'}). highlight: C | I | G | X | M.
   calculate(o) computes C+I+G+X-M from period expenditure values.
   I is gross PRIVATE domestic investment; G includes public investment.
   Negative investment (e.g. inventory rundown) and net exports are allowed. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function calculate(o = {}) {
    const values = Object.assign({ C: 600, I: 200, G: 250, X: 100, M: 150 }, o.values || {});
    if (!['C', 'I', 'G', 'X', 'M'].every((k) => Number.isFinite(values[k]))) return { valid: false, reason: 'All five expenditure values must be finite numbers.' };
    const total = values.C + values.I + values.G + values.X - values.M;
    return { valid: Number.isFinite(total), reason: 'The total exceeds the numeric range.', values, total, netExports: values.X - values.M };
  }
  function draw(ctx, V, o = {}) {
    const clock = K.unit(o.p) * 16, M = window.EXPLAIN.motion;
    // Build progress is the page clock; the complete plate stays still.
    o = Object.assign({}, o, { p: 1, t: 16 });
    const m = calculate(o); if (!m.valid) return H.invalid(ctx, V, o, 'Gross domestic product', m.reason);
    if (!H.begin(ctx, V, o, 'GDP = C + I + G + (X − M)', 'Final domestic production, measured by expenditure')) return;
    const specs = [['C', 'Consumption'], ['I', 'Private', 'investment'], ['G', 'Government', 'purchases'], ['X', 'Exports'], ['M', 'Imports']];
    specs.forEach((a, i) => window.EXPLAIN.parts.part(ctx,String(a[0]),'group',()=> (H.item(ctx, o, i, 5, () => {
      const x = 56 + i * 238, w = 216;
      H.box(ctx, x, 210, w, 270, i % 2 ? C.blue : C.teal, H.on(o, a[0]), K.num(o.t, 0) + i);
      H.text(ctx, a[0], x + w / 2, 285, o, { align: 'center', size: 58, color: i === 4 ? C.coral : C.amber });
      H.lines(ctx, a.slice(1), x + w / 2, 344, o, { align: 'center', size: 36 });
      H.text(ctx, (i === 4 ? '−' : '') + H.fmt(m.values[a[0]]), x + w / 2, 447, o, { align: 'center', size: 42 });
    }))));
    const total = specs.reduce((sum, a, i) => sum + (i === 4 ? -1 : 1) * m.values[a[0]] * F.smooth(F.seg(clock, 3 + i * 2.45, 3.5 + i * 2.45)), 0);
    H.annotation(ctx, 'GDP = ' + H.fmt(total), 56, 564, o, { size: 48, color: C.amber });
    H.annotation(ctx, String(o.unit || 'Illustrative units'), 56, 622, o);
    H.callout(ctx, [1116, 480], 760, 550, 'Subtract imports', 'Included within C, I or G', o, C.coral);
    // Each expenditure is read, then carried into the running sum. Imports
    // take the same route with a minus sign, visibly reducing the total.
    specs.forEach((a, i) => {
      const x = 164 + i * 238, start = 1.2 + i * 2.45;
      M.mover(ctx, clock, { start, end: start + .6, path: [[x, 298], [x, 410]] });
      M.arrival(ctx, F.seg(clock, start + .6, start + .9), [x - 94, 410, 188, 56]);
      M.mover(ctx, clock, { start: start + .9, end: start + 1.8,
        path: [[x, 450], [x, 496], [430, 496], [430, 548]],
        label: (i === 4 ? '−' : '+') + H.fmt(m.values[a[0]]) });
      M.arrival(ctx, F.seg(clock, start + 1.8, start + 2.1), [50, 520, 460, 58]);
    });
    H.end(ctx, o, 'Gross investment includes depreciation; transfers are excluded.');
  }
  K.register('gdp', { draw, calculate });
})();
