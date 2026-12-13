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
    if (!H.begin(ctx, V, {...o,p:1})) return;
    const time=K.unit(o.p)*16;
    const S = H.state({...o,p:1,t:16}), size = Math.max(1, Math.min(5, Math.floor(K.num(o.pageSize, 5)))), page = Math.max(0, Math.floor(K.num(o.page)));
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
    const web=rows.findIndex(r=>r.id==='web'),network=rows.findIndex(r=>r.id==='arpanet');
    if(web>=0&&network>=0){
      const y=205+web*98,ny=205+network*98;
      // First distinguish the earlier network milestone from the Web.
      EX.motion.arrival(ctx,F.seg(time,1,2),{x:365,y:ny+5,r:24});
      EX.motion.mover(ctx,time,{start:2,end:4.5,path:[[365,ny+5],[365,y+5]]});
      EX.motion.arrival(ctx,F.seg(time,4.5,5.2),{x:365,y:y+5,r:24});
      if(S.labels){
        // Follow the existing Web rail above the three fixed milestone labels.
        ctx.save();ctx.font=F.font(36,400);
        const a=430+ctx.measureText('Proposal').width/2;
        const b=430+ctx.measureText('Proposal → ').width+ctx.measureText('implementation').width/2;
        const c=430+ctx.measureText('Proposal → implementation → ').width+ctx.measureText('release').width/2;
        const widths=['Proposal','implementation','release'].map(s=>ctx.measureText(s).width);
        ctx.restore();
        const xs=[a,b,c],starts=[5.2,8.3,11.4];
        xs.forEach((x,i)=>{
          const start=starts[i],at=start+2;
          EX.motion.mover(ctx,time,{start,end:at,path:i?[[xs[i-1],y+14],[x,y+14]]:[[365,y+5],[395,y+14],[430,y+14],[x,y+14]]});
          EX.motion.mover(ctx,time,{start:at,end:at+.9,point:[x,y+14],echoes:0});
          EX.motion.arrival(ctx,F.seg(time,at,at+.9),[x-widths[i]/2-6,y+26,widths[i]+12,45]);
        });
      }
    }
    if (S.labels) H.text(ctx, o.note || 'Milestones are not claims of a single inventor or origin', 56, 697, S.p, { color: C.textDim });
    if (!rows.length) H.empty(ctx, S.p, S.labels);
    ctx.restore();
  }
  K.register('histInventions', { draw, data });
})();
