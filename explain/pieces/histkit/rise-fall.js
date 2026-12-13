/* EXPLAIN.histRiseFall.draw(ctx, V, o)
   Common states; mode='extent'|'dynasty'. Extent: data=[{year,value,id}], domain,
   max=100, ticks, title, unit, note; cursor=0..1 reveals by TIME, never arc length.
   Default extent is FICTIONAL, not measurements of a historical empire.
   Dynasty: bands=[{id,name,start,end,breaks?:[[start,end]]}], domain, ticks. Max 3 labelled bands/page;
   page=0. Lengths and gaps use a linear calendar scale, not equal-width cards.
   API: data, bands. Custom labels must fit the documented layout. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const data = [
    { year: 1, value: 12, id: 'start' }, { year: 100, value: 40, id: 'growth' },
    { year: 200, value: 100, id: 'peak' }, { year: 300, value: 82, id: 'retreat' },
    { year: 400, value: 45, id: 'division' }, { year: 500, value: 20, id: 'end' },
  ];
  const bands = [
    { id: 'sui', name: 'Sui', start: 581, end: 618 },
    { id: 'tang', name: 'Tang', start: 618, end: 907, breaks: [[690, 705]] },
    { id: 'song', name: 'Song', start: 960, end: 1279 },
  ];
  function intervals(band) {
    if (!band || !H.validYear(band.start) || !H.validYear(band.end) || H.year(band.end) <= H.year(band.start)) return [];
    let spans = [[H.year(band.start), H.year(band.end)]];
    for (const cut of Array.isArray(band.breaks) ? band.breaks : []) {
      if (!Array.isArray(cut) || !cut.every(H.validYear) || cut.length !== 2 || H.year(cut[1]) <= H.year(cut[0])) continue;
      const a = H.year(cut[0]), b = H.year(cut[1]);
      spans = spans.flatMap(([l, r]) => b <= l || a >= r ? [[l, r]] : [[l, Math.min(r, a)], [Math.max(l, b), r]].filter(([u, v]) => v > u));
    }
    return spans;
  }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o.mode==='dynasty'?{...o,p:1}:o)) return;
    const S = H.state(o.mode==='dynasty'?{...o,p:1,t:16}:o);
    if (o.mode === 'dynasty') strip(ctx, o, S); else extent(ctx, o, S);
    ctx.restore();
  }
  function extent(ctx, o, S) {
    const d = H.domain(o.domain, [1, 500]), max = Math.max(0.001, K.num(o.max, 100));
    const rows = H.list(o.data, data).filter(r => H.validYear(r.year) && Number.isFinite(r.value) && r.value >= 0 && r.value <= max && H.year(r.year) >= H.year(d[0]) && H.year(r.year) <= H.year(d[1])).slice().sort((a, b) => H.year(a.year) - H.year(b.year));
    const x = 155, y = 558, w = 1025, h = 310;
    if (S.labels) H.title(ctx, o.title || 'An empire’s rise and fall', o.unit || 'Relative extent • illustrative index', S.p);
    for (const v of [0, max / 2, max]) {
      const yy = y - v / max * h;
      H.line(ctx, [[x, yy], [x + w, yy]], F.rgba(C.blueLt, 0.2), 2, S.p);
       H.text(ctx, String(Math.round(v * 100) / 100), x - 24, yy + 12, S.p, { align: 'right', color: C.textDim });
    }
    const reveal = F.ease.out(S.p) * K.unit(o.cursor);
    const right = x + w * reveal;
    const pts = rows.map(r => [H.yearX(r.year, d, x, w), y - r.value / max * h]);
    window.EXPLAIN.parts.fragment(ctx,"extent",'region',null,()=>{ctx.save(); ctx.beginPath(); ctx.rect(x - 1, y - h - 8, Math.max(0, right - x + 1), h + 16); ctx.clip();
    if (pts.length > 1) {
      H.polygon(ctx, [[pts[0][0], y], ...pts, [pts[pts.length - 1][0], y]], F.rgba(C.teal, 0.25));
      H.line(ctx, pts, C.tealLt, 5);
    }
    ctx.restore();});
    rows.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const q = pts[i], p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rows.length)); if (q[0] > right || p <= 0) return;
      const hot = H.hot(o, r.id);
      H.dot(ctx, q[0], q[1], 7 * F.ease.back(p), hot ? C.coral : C.tealLt);
      if (hot) window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx, q[0], q[1], 10, 24, F.mod(S.t * 0.5, 1), C.coral, 2, hot)));
    }); });
    const ticks = Array.isArray(o.ticks) ? o.ticks : [1, 200, 400, 500];
    // Bottom dates have their own baseline, separate from zero on the value axis.
    H.line(ctx, [[x, y], [x + w, y]], C.blueLt, 2, S.p);
     for (const tick of ticks.filter(H.validYear)) {
      const xx = H.yearX(tick, d, x, w); if (xx < x || xx > x + w) continue;
      H.text(ctx, H.date(tick), xx, 607, S.p, { align: 'center', color: C.textDim });
    }
    if (S.labels && rows.length) {
      const peak = rows.reduce((a, b) => a.value >= b.value ? a : b), px = H.yearX(peak.year, d, x, w);
      if (px <= right) H.callout(ctx, { x: px, y: y - peak.value / max * h, lx: 770, ly: 199, text: 'Largest shown extent' }, S.p, S.t);
    }
    if (S.labels) H.text(ctx, o.note || 'Fictional example; not measured territory or power', 56, 677, S.p, { color: C.textDim });
    if (!rows.length) H.empty(ctx, S.p, S.labels);
  }
  function strip(ctx, o, S) {
    const time=K.unit(o.p)*16;
    const d = H.domain(o.domain, [550, 1300]);
    const page = Math.max(0, Math.floor(K.num(o.page)));
    const rows = H.list(o.bands, bands).filter(r => H.validYear(r.start) && H.validYear(r.end) && H.year(r.end) > H.year(r.start)).slice(page * 3, page * 3 + 3);
    if (S.labels) H.title(ctx, o.title || 'Dynasties on a shared clock', 'Selected Chinese dynasties • gaps are retained', S.p);
    H.axis(ctx, d, Array.isArray(o.ticks) ? o.ticks : [600, 900, 1200], 90, 562, 1100, S.p, S.labels);
    rows.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const a = F.clamp(H.yearX(r.start, d, 90, 1100), 90, 1190), b = F.clamp(H.yearX(r.end, d, 90, 1100), 90, 1190);
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rows.length)), hot = H.hot(o, r.id);
      if (p <= 0 || b <= a) return;
      const y = 344;
      H.part(ctx, a, y, p, () => {
        const right = a + (b - a) * F.ease.out(p);
        for (const [l, r0] of intervals(r)) {
          const start = Math.max(a, 90 + (l - H.year(d[0])) / (H.year(d[1]) - H.year(d[0])) * 1100);
          const end = Math.min(right, 90 + (r0 - H.year(d[0])) / (H.year(d[1]) - H.year(d[0])) * 1100);
          if (end > start) H.box(ctx, start - a, -32, end - start, 64, hot ? C.coral : (i % 2 ? C.blue : C.teal), 10);
        }
      });
       {
        const lx = [72, 400, 890][i], ly = i === 1 ? 449 : 227;
        H.nameCallout(ctx, S, { x: (a + b) / 2, y: y + (i === 1 ? 28 : -28), lx, ly, text: r.name || r.id, sub: H.range(r.start, r.end), color: hot ? C.coral : C.amber }, p, S.t);
      }
    }); });
    // The calendar cursor crosses real empty intervals as well as painted rule.
    // Extra reading time at 690 and 705 makes the Wu Zhou interruption visible.
    const stops=[581,618,690,705,907,960,1279];
    const beats=[1,2.7,5.2,7.6,10,12,14.4];
    stops.forEach((year,i)=>{
      const x=H.yearX(year,d,90,1100);
      if(x<90||x>1190)return;
      if(i&&i!==3){
        const left=H.yearX(stops[i-1],d,90,1100);
        EX.motion.mover(ctx,time,{start:beats[i-1]+.65,end:beats[i],path:[[left,344],[x,344]]});
      }
      EX.motion.mover(ctx,time,{start:beats[i],end:beats[i]+.65,point:[x,344],echoes:0});
      EX.motion.arrival(ctx,F.seg(time,beats[i],beats[i]+.65),{x,y:344,r:26});
    });
    // The interval readout leaves the empty Tang gap and returns to its end.
    // Shared sample interpolation opens the pill without shrinking its text.
    const gapA=H.yearX(690,d,90,1100),gapB=H.yearX(705,d,90,1100);
    ctx.save();ctx.font=F.font(36,600);
    const pillWidth=ctx.measureText('690\u2013705').width+24;ctx.restore();
    if(gapA>=90&&gapB<=1190)EX.motion.mover(ctx,time,{start:5.85,end:7.6,sample:t=>{
      const q=F.seg(t,5.85,7.6),open=F.smooth(F.seg(q,0,.28))*(1-F.smooth(F.seg(q,.72,1)));
      return {point:EX.motion.moverPoint([[gapA,344],[gapA,390],[gapB,390],[gapB,344]],F.smooth(q)),
        label:S.labels?'690\u2013705':null,width:28+(pillWidth-28)*open,height:28+18*open,textAlpha:open};
    }});
    if (S.labels) H.text(ctx, o.note || 'Tang gap: Wu Zhou (690–705); regional rivals omitted', 56, 677, S.p, { color: C.textDim });
    if (!rows.length) H.empty(ctx, S.p, S.labels);
  }
  K.register('histRiseFall', { draw, data, bands, intervals });
})();
