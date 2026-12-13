/* EXPLAIN.histRegions.draw(ctx, V, o)
   Common states; regions=[{id,name,points,label:[x,y]}],
   routes=[{id,kind:'trade'|'migration'|'campaign',points,returnPoints?}],
   kinds=['trade','migration','campaign'] filters routes; flow=1, progress=1.
   Paths have explicit points and arrowheads, not inferred geography. Trade may
   have an explicit return path. Particle count/speed/width encode no quantities.
   labels:false hides annotations, including the schematic disclaimer.
   API: regions, routes. Defaults are fictional regions and invented routes. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const regions = [
    { id: 'a', name: 'Region A', points: [[100, 250], [210, 207], [339, 242], [392, 356], [325, 434], [165, 419], [91, 339]], label: [230, 355] },
    { id: 'b', name: 'Region B', points: [[720, 202], [876, 180], [1045, 230], [1074, 320], [965, 357], [809, 327], [706, 272]], label: [895, 278] },
    { id: 'c', name: 'Region C', points: [[687, 455], [808, 415], [937, 455], [1051, 511], [975, 590], [803, 603], [674, 552]], label: [854, 551] },
  ];
  const routes = [
    { id: 'trade', kind: 'trade', points: [[365, 269], [528, 207], [696, 231]], returnPoints: [[703, 282], [533, 316], [389, 310]] },
    { id: 'migration', kind: 'migration', points: [[380, 401], [510, 487], [665, 502]] },
    { id: 'campaign', kind: 'campaign', points: [[1050, 345], [1155, 404], [1045, 489]] },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const S = H.state(o), rs = H.list(o.regions, regions), selected = Array.isArray(o.kinds) ? o.kinds : ['trade', 'migration', 'campaign'];
    if (S.labels) H.title(ctx, o.title || 'Movement between regions', 'Fictional places • authored routes • no map data', S.p);
    rs.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const pts = H.points(r.points), p = window.EXPLAIN.parts.progress(H.stage(S.p, i, rs.length));
      if (pts.length < 3 || p <= 0) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(p);
      const cx = pts.reduce((sum, pt) => sum + pt[0], 0) / pts.length, cy = pts.reduce((sum, pt) => sum + pt[1], 0) / pts.length;
      H.part(ctx, cx, cy, p, () => {
        const shifted = pts.map(pt => [pt[0] - cx, pt[1] - cy]);
        ctx.fillStyle = H.hot(o, r.id) ? C.coral : (i % 2 ? C.blue : C.tealDk);
        ctx.beginPath(); F.spline(ctx, shifted, true); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
        ctx.strokeStyle = F.rgba(C.tealLt, 0.55); ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
      });
      ctx.restore();
      const at = H.points([r.label])[0];
      if (at && S.labels) H.callout(ctx, { x: at[0] + 40, y: at[1] - 60,
        lx: at[0] - 82, ly: at[1], text: r.name || r.id || 'Region',
        color: H.hot(o, r.id) ? C.coral : C.amber }, p, S.t);
    }); });
    const visible = H.list(o.routes, routes).filter(r => selected.includes(r.kind) && ['trade', 'migration', 'campaign'].includes(r.kind));
    visible.forEach((r, i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, visible.length)), color = r.kind === 'campaign' || H.hot(o, r.id) ? C.coral : C.amber;
      const paths = [H.points(r.points)]; if (r.kind === 'trade') paths.push(H.points(r.returnPoints));
      paths.forEach((pts, j) => { return window.EXPLAIN.parts.part(ctx,String('connection-'+(j+1)),'edge',()=>{
        if (pts.length < 2 || p <= 0) return;
        const P = F.poly(F.sample(pts, false, 12)), reveal = F.ease.out(p) * K.unit(o.progress);
        if (!P.len || reveal <= 0) return;
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, P.pts, reveal, { color, width: 4, head: 15, smooth: false, dash: r.kind === 'campaign' ? [10, 8] : undefined })));
        const u = F.mod(S.t * 0.18 + j * 0.5 + i * 0.29, 1) * reveal;
        if (K.unit(o.flow) && p > 0.85) window.EXPLAIN.parts.leaf(ctx,String("spark"),'mark',()=> (F.spark(ctx, P, u, 0.1, color, 3, K.unit(o.flow) * 0.7)));
      }); });
    }); });
    if (S.labels) {
      const legend = [['trade', 'Trade ↔', 70], ['migration', 'Migration →', 445], ['campaign', 'Campaign →', 865]];
      for (const [kind, label, x] of legend) if (selected.includes(kind)) H.text(ctx, label, x, 167, S.p, { color: kind === 'campaign' ? C.coral : C.amber });
      H.text(ctx, 'Arrow width and travel time do not represent quantities', 56, 700, S.p, { color: C.textDim });
    }
    // The schematic qualification is annotation, controlled with the other labels.
    if (S.labels) H.text(ctx, 'Schematic, not geography', 56, 647, S.p, { size: 40, color: C.textDim });
    ctx.restore();
  }
  K.register('histRegions', { draw, regions, routes });
})();
