/* EXPLAIN.histPopulation.draw(ctx, V, o)
   Common states; mode='history'|'range'; data=[{id,year,value,low?,high?,approx?}],
   values in BILLIONS. For ranges, value is a drawing anchor, not a new estimate.
   History: domain=[1,2022], max=8, ticks=[1,1000,2022], callouts=[{id,lx,ly,text,sub}].
   Range: index=0, rangeMax=0.4 (magnified vertical range; not a time series).
   Defaults use selected rounded historical estimates and UN's 2022 milestone
   chronology, not a census taken on the milestone day. API: data.
   Straight joins are schematic interpolation. No implied annual measurements. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const data = [
    { id: 'early', year: 1, value: 0.25, low: 0.2, high: 0.3, approx: true },
    { id: 'one', year: 1804, value: 1 }, { id: 'two', year: 1927, value: 2 },
    { id: 'eight', year: 2022, value: 8 },
  ];
  const callouts = [
    { id: 'early', lx: 235, ly: 328, text: 'About 0.2–0.3 billion', sub: '1 CE • selected estimates' },
    { id: 'one', lx: 555, ly: 466, text: '1 billion', sub: 'around 1804' },
    { id: 'two', lx: 800, ly: 340, text: '2 billion', sub: '1927 milestone' },
    { id: 'eight', lx: 990, ly: 171, text: '8 billion', sub: '2022 milestone' },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const S = H.state(o);
    const rows = H.list(o.data, data).filter(r => H.validYear(r.year) && Number.isFinite(r.value) && r.value >= 0 &&
      (r.low === undefined && r.high === undefined || Number.isFinite(r.low) && Number.isFinite(r.high) && r.low >= 0 && r.high >= r.low && r.value >= r.low && r.value <= r.high));
    if (o.mode === 'range') range(ctx, rows, o, S); else history(ctx, rows, o, S);
    ctx.restore();
  }
  function history(ctx, rows, o, S) {
    const d = H.domain(o.domain, [1, 2022]), max = Math.max(0.01, K.num(o.max, 8));
    rows = rows.filter(r => H.year(r.year) >= H.year(d[0]) && H.year(r.year) <= H.year(d[1]) && K.num(r.high, r.value) <= max).slice().sort((a, b) => H.year(a.year) - H.year(b.year));
    const x = 155, y = 570, w = 1030, h = 320;
    if (S.labels) H.title(ctx, o.title || 'World population over two millennia', 'Billions of people • selected estimates and milestones', S.p);
    const pos = r => [H.yearX(r.year, d, x, w), y - r.value / max * h];
    for (const v of [0, max / 4, max / 2, max * 3 / 4, max]) {
      const yy = y - v / max * h;
      H.line(ctx, [[x, yy], [x + w, yy]], F.rgba(C.blueLt, 0.18), 2, S.p);
       H.text(ctx, String(v), x - 24, yy + 11, S.p, { align: 'right', color: C.textDim });
    }
    // Calendar-position reveal, with straight joins (no smoothing overshoot).
    window.EXPLAIN.parts.fragment(ctx,"population-curve",'region',null,()=>{ctx.save(); ctx.beginPath(); ctx.rect(x - 1, y - h - 12, w * F.ease.out(window.EXPLAIN.parts.progress(S.p)) + 2, h + 24); ctx.clip();
    H.line(ctx, rows.map(pos), C.tealLt, 4);
    ctx.restore();});
    rows.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const q = pos(r), p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rows.length)), hot = H.hot(o, r.id);
      if (p <= 0) return;
      if (r.low !== undefined) {
        const top = y - r.high / max * h, bot = y - r.low / max * h;
        H.line(ctx, [[q[0], top], [q[0], bot]], C.amber, 4, p);
        for (const yy of [top, bot]) H.line(ctx, [[q[0] - 7, yy], [q[0] + 7, yy]], C.amber, 2, p);
      } else H.dot(ctx, q[0], q[1], 7 * F.ease.back(p), hot ? C.coral : C.tealLt);
      if (hot) window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx, q[0], q[1], 10, 23, F.mod(S.t * 0.45, 1), C.coral, 2)));
      if (S.labels) {
        const spec = H.list(o.callouts, o.data ? [] : callouts).find(c => c.id === r.id);
        if (spec && Number.isFinite(spec.lx) && Number.isFinite(spec.ly)) H.callout(ctx, Object.assign({}, spec, { x: q[0], y: q[1], color: hot ? C.coral : C.amber }), p, S.t);
      }
    }); });
     {
      for (const tick of (Array.isArray(o.ticks) ? o.ticks : [1, 1000, 2022]).filter(H.validYear)) {
        const xx = H.yearX(tick, d, x, w); if (xx >= x && xx <= x + w) H.text(ctx, H.date(tick), xx, 619, S.p, { align: 'center', color: C.textDim });
      }
      if (S.labels) H.text(ctx, o.note || 'Straight joins connect milestones; not annual estimates', 56, 681, S.p, { color: C.textDim });
    }
    if (!rows.length) H.empty(ctx, S.p, S.labels);
  }
  function range(ctx, rows, o, S) {
    const r = rows[Math.max(0, Math.floor(K.num(o.index)))];
    if (!r || r.low === undefined) { H.empty(ctx, S.p, S.labels); return; }
    const max = Math.max(r.high, K.num(o.rangeMax, 0.4), 0.001), y = 565, h = 330;
    if (S.labels) H.title(ctx, o.title || 'Early population is an estimate', H.date(r.year) + ' • a magnified range, in billions', S.p);
    for (const v of [0, max / 2, max]) {
      const yy = y - v / max * h;
      H.line(ctx, [[365, yy], [815, yy]], F.rgba(C.blueLt, 0.25), 2, S.p);
       H.text(ctx, String(Number(v.toFixed(3))), 335, yy + 12, S.p, { align: 'right', color: C.textDim });
    }
    const top = y - r.high / max * h, bot = y - r.low / max * h;
    window.EXPLAIN.parts.part(ctx,String("estimate-range"),'region',()=> (H.part(ctx, 585, (top + bot) / 2, S.p, () => {
      H.box(ctx, -65, -(bot - top) / 2, 130, Math.max(1, bot - top), F.rgba(C.teal, 0.65), 10);
      H.line(ctx, [[0, -(bot - top) / 2], [0, (bot - top) / 2]], C.tealLt, 4);
      for (const yy of [-(bot - top) / 2, (bot - top) / 2]) H.line(ctx, [[-75, yy], [75, yy]], H.hot(o, r.id) ? C.coral : C.amber, 4);
    })));
    if (S.labels) {
      window.EXPLAIN.parts.fragment(ctx,'estimate-range','region',null,()=> (H.callout(ctx, { x: 660, y: top, lx: 865, ly: 285, text: 'About ' + r.high + ' billion' }, S.p, S.t)));
      window.EXPLAIN.parts.fragment(ctx,'estimate-range','region',null,()=> (H.callout(ctx, { x: 660, y: bot, lx: 865, ly: 465, text: 'About ' + r.low + ' billion' }, S.p, S.t)));
      H.text(ctx, o.note || 'Selected rounded estimates; not all published bounds', 56, 628, S.p, { color: C.textDim });
      H.text(ctx, o.footer || 'This is not a statistical confidence interval', 56, 682, S.p, { color: C.textDim });
    }
  }
  K.register('histPopulation', { draw, data });
})();
