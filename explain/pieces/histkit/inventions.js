/* EXPLAIN.histInventions.draw(ctx, V, o)
   Common states; data=[{id,name,detail,year,end?,approx?,dateLabel?}], page=0,
   pageSize=5 (max 5). Sorted by historical year, no year zero. Equal ROW spacing
   is explicitly non-proportional to elapsed time; dateLabel may express a decade.
   Example covers ten milestones, not ten exclusive claims to world priority.
   API: data. Use short name/detail strings that fit the documented row widths. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const data = [
    { id: 'wheel', year: -3500, approx: true, name: 'Wheeled transport', detail: 'Eurasia; origins remain debated' },
    { id: 'writing', year: -3200, approx: true, name: 'Early writing', detail: 'Mesopotamia; other traditions also arose' },
    { id: 'press', year: 1440, approx: true, name: 'Gutenberg’s press', detail: 'European movable metal type' },
    { id: 'newcomen', year: 1712, name: 'Newcomen engine', detail: 'Practical atmospheric pumping engine' },
    { id: 'watt', year: 1769, name: 'Watt’s improvement', detail: 'Separate-condenser patent' },
    { id: 'telephone', year: 1876, name: 'Telephone', detail: 'Bell’s patent; many contributors' },
    { id: 'flight', year: 1903, name: 'Powered aeroplane flight', detail: 'Wrights: controlled, sustained, crewed' },
    { id: 'computers', year: 1940, end: 1949, dateLabel: '1940s CE', name: 'Electronic computers', detail: 'Several pioneering machines' },
    { id: 'arpanet', year: 1969, name: 'ARPANET', detail: 'First host-to-host message' },
    { id: 'web', year: 1989, end: 1991, name: 'World Wide Web', detail: 'Proposal → implementation → release' },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const S = H.state(o), size = Math.max(1, Math.min(5, Math.floor(K.num(o.pageSize, 5)))), page = Math.max(0, Math.floor(K.num(o.page)));
    const rows = H.list(o.data, data).filter(r => H.validYear(r.year) && (r.end === undefined || H.validYear(r.end) && H.year(r.end) >= H.year(r.year))).slice().sort((a, b) => H.year(a.year) - H.year(b.year)).slice(page * size, (page + 1) * size);
    if (S.labels) H.title(ctx, o.title || 'Inventions and their milestones', 'Chronological order • spacing is not to scale', S.p);
    H.line(ctx, [[365, 202], [365, 202 + Math.max(0, rows.length - 1) * 98]], F.rgba(C.tealLt, 0.65), 4, F.ease.out(S.p));
    rows.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rows.length)), y = 205 + i * 98, hot = H.hot(o, r.id);
      if (p <= 0) return;
      H.dot(ctx, 365, y + 5, 8 * F.ease.back(p), hot ? C.coral : C.tealLt);
      if (hot) window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx, 365, y + 5, 12, 26, F.mod(S.t * 0.55, 1), C.coral, 2)));
      {
        if (S.labels) H.text(ctx, r.dateLabel || (r.end ? H.range(r.year, r.end, r.approx) : H.date(r.year, r.approx)), 55, y + 12, p, { color: C.textDim });
        H.nameCallout(ctx, S, { x: 365, y: y + 5, lx: 430, ly: y, text: r.name || r.id || 'Milestone', sub: r.detail || '', color: hot ? C.coral : C.amber }, p, S.t);
      }
    }); });
    if (S.labels) H.text(ctx, o.note || 'Milestones are not claims of a single inventor or origin', 56, 697, S.p, { color: C.textDim });
    if (!rows.length) H.empty(ctx, S.p, S.labels);
    ctx.restore();
  }
  K.register('histInventions', { draw, data });
})();
