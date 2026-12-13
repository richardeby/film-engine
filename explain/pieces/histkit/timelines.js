/* EXPLAIN.histTimeline.draw(ctx, V, o)
   Common p/t/alpha/labels/highlight (row id); data=[{id,name,scope,start,end,approx}],
   domain=[-3500,1600], ticks, page=0, pageSize=5 (max 5). Linear historical-year axis.
   Selected periods, NOT complete lifetimes of peoples or cultures. Defaults and
   chronological conventions are documented in FACTS-HISTKIT.md. API: data. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const data = [
    { id: 'egypt', name: 'Egypt', scope: 'dynastic period', start: -3100, end: -30, approx: true },
    { id: 'mesopotamia', name: 'Mesopotamia', scope: 'cities to Babylon', start: -3500, end: -539, approx: true },
    { id: 'indus', name: 'Indus Valley', scope: 'Mature Harappan', start: -2600, end: -1900, approx: true },
    { id: 'china', name: 'China', scope: 'Shang + Zhou', start: -1600, end: -256, approx: true },
    { id: 'greece', name: 'Greece', scope: 'Archaic–Hellenistic', start: -800, end: -31, approx: true },
    { id: 'rome', name: 'Rome', scope: 'Republic to West', start: -509, end: 476, approx: true },
    { id: 'maya', name: 'Maya', scope: 'Classic period', start: 250, end: 900, approx: true },
    { id: 'persia', name: 'Persia', scope: 'Achaemenid', start: -550, end: -330, approx: true },
    { id: 'aksum', name: 'Aksum', scope: 'kingdom', start: 100, end: 940, approx: true },
    { id: 'inca', name: 'Andes', scope: 'Inca expansion', start: 1438, end: 1533, approx: true },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, {...o,p:1})) return;
    const time=K.unit(o.p)*16;
    const S = H.state({...o,p:1,t:16}), d = H.domain(o.domain, [-3500, 1600]);
    const valid = H.list(o.data, data).filter(r => H.validYear(r.start) && H.validYear(r.end) && H.year(r.end) >= H.year(r.start));
    const count = Math.max(1, Math.min(5, Math.floor(K.num(o.pageSize, 5))));
    const page = Math.max(0, Math.floor(K.num(o.page))), rows = valid.slice(page * count, (page + 1) * count);
    if (S.labels) H.title(ctx, o.title || 'Civilisations in parallel', 'Selected periods; cultures continued beyond these bars', S.p);
    const x = 540, w = 650, axisY = 205;
    H.axis(ctx, d, Array.isArray(o.ticks) ? o.ticks : [-3000, -1500, 1, 1500], x, axisY, w, S.p, S.labels);
    if (!rows.length) H.empty(ctx, S.p, S.labels);
    rows.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rows.length)), y = 248 + i * 79, hot = H.hot(o, r.id);
      if (p <= 0) return;
      const a = Math.max(H.year(d[0]), H.year(r.start)), b = Math.min(H.year(d[1]), H.year(r.end));
      const sx = x + (a - H.year(d[0])) / (H.year(d[1]) - H.year(d[0])) * w;
      const ex = x + (b - H.year(d[0])) / (H.year(d[1]) - H.year(d[0])) * w;
      H.line(ctx, [[x, y], [x + w, y]], F.rgba(C.blueLt, 0.12), 2, p);
      if (b >= a) H.part(ctx, sx, y, p, () => {
        H.box(ctx, 0, -11, Math.max(2, (ex - sx) * F.ease.out(p)), 22, F.mixHex(i % 2 ? C.blue : C.teal, C.coral, hot), 11);
        H.line(ctx, [[1, -5], [Math.max(1, (ex - sx) * F.ease.out(p) - 3), -5]], F.rgba(C.tealLt, 0.65), 2);
      });
       {
        H.text(ctx, r.name || r.id || 'Period', 56, y + 1, p);
        H.text(ctx, r.scope || '', 56, y + 39, p, { color: C.textDim });
        H.text(ctx, H.range(r.start, r.end, r.approx), x, y + 39, p, { color: hot ? C.coral : C.textDim });
      }
    }); });
    // Three calendar readings: the same position selects every overlapping span.
    // Dates and measured bar lengths remain fixed; this does not imply influence.
    const readings=[-2600,-1600,-800],beats=[1.2,5.5,9.8];
    readings.forEach((year,j)=>{
      const start=beats[j],at=start+2.4;
      const from=H.yearX(j?readings[j-1]:d[0],d,x,w),to=H.yearX(year,d,x,w);
      if(to<x||to>x+w)return;
      EX.motion.mover(ctx,time,{start,end:at,path:[[from,axisY],[to,axisY]]});
      EX.motion.mover(ctx,time,{start:at,end:at+1.5,point:[to,axisY],echoes:0});
      rows.forEach((r,i)=>{
        if(H.year(year)<H.year(r.start)||H.year(year)>H.year(r.end))return;
        const left=Math.max(x,H.yearX(r.start,d,x,w)),right=Math.min(x+w,H.yearX(r.end,d,x,w));
        if(right>left)EX.motion.arrival(ctx,F.seg(time,at,at+1.5),[left,237+i*79,right-left,22],{inset:2,width:2,radius:8});
      });
    });
    if (S.labels) {
      // A separate two-year inset: its leader is anchored to an actual mark.
      H.line(ctx, [[778, 628], [812, 628]], C.amber, 3, S.p);
      H.dot(ctx, 778, 628, 5 * F.ease.out(S.p), C.amber);
      H.dot(ctx, 812, 628, 5 * F.ease.out(S.p), C.amber);
      H.callout(ctx, { x: 812, y: 628, lx: 850, ly: 666, text: '1 BCE → 1 CE', color: C.amber }, S.p, S.t);
    }
    if (S.labels) H.text(ctx, 'Approximate boundaries • no year zero', 56, 666, S.p, { color: C.textDim });
    ctx.restore();
  }
  K.register('histTimeline', { draw, data });
})();
