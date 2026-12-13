/* EXPLAIN.histCauses.draw(ctx, V, o)
   Common states; nodes=[{id,lines,x,y,w,h}], edges=[{id,from,to,points}],
   flow=0..1 (default 1) controls moving emphasis; highlight accepts node/edge ids.
   Explicit coordinates; arrows encode contributing links, not probabilities,
   necessity, sufficient causes, or a measured chronology. Default: WWI.
   API: nodes, edges. Custom data must provide its own title/subtitle/note/footer. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const nodes = [
    { id: 'militarism', lines: ['Militarism'], x: 180, y: 242, w: 250, h: 86 },
    { id: 'alliances', lines: ['Alliances'], x: 488, y: 242, w: 250, h: 86 },
    { id: 'imperialism', lines: ['Imperialism'], x: 796, y: 242, w: 250, h: 86 },
    { id: 'nationalism', lines: ['Nationalism'], x: 1100, y: 242, w: 250, h: 86 },
    { id: 'trigger', lines: ['Franz Ferdinand', 'assassinated', '28 June 1914'], x: 246, y: 458, w: 380, h: 150 },
    { id: 'crisis', lines: ['July Crisis', 'decisions, 1914'], x: 735, y: 458, w: 340, h: 130 },
    { id: 'war', lines: ['European', 'war'], x: 1114, y: 458, w: 220, h: 130 },
  ];
  const edges = [
    ...['militarism', 'alliances', 'imperialism', 'nationalism'].map((id, i) => ({ id: id + '-crisis', from: id, to: 'crisis', points: [[nodes[i].x, 290], [nodes[i].x, 323 + i * 14], [640 + i * 62, 382]] })),
    { id: 'spark', from: 'trigger', to: 'crisis', points: [[445, 458], [548, 458]] },
    { id: 'escalation', from: 'crisis', to: 'war', points: [[915, 458], [987, 458]] },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, {...o,p:1})) return;
    const time=K.unit(o.p)*16;
    const S = H.state({...o,p:1,t:16}), ns = H.list(o.nodes, nodes).filter(n => typeof n.id === 'string' && Number.isFinite(n.x) && Number.isFinite(n.y));
    const ids = new Set(ns.map(n => n.id));
    if (S.labels) H.title(ctx, o.title || 'Why did war break out in 1914?', o.subtitle || 'Four broad factors • one trigger • political choices', S.p);
    H.list(o.edges, edges).forEach((e, i, all) => { return window.EXPLAIN.parts.part(ctx,String(e.id),'edge',()=>{
      if (!ids.has(e.from) || !ids.has(e.to)) return;
      const pts = H.points(e.points), p = window.EXPLAIN.parts.progress(H.stage(S.p, i, all.length));
      if (pts.length < 2 || p <= 0) return;
      const hot = Math.max(H.hot(o, e.id), H.hot(o, e.from)), color = hot ? C.coral : C.amber;
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, pts, F.ease.out(p), { color, width: 3, smooth: false, head: 12, alpha: 0.6 + 0.4 * hot })));
      // Contributing links are examined separately, not automatic switches.
      const start=i<4?1+i*1.65:i===4?8:12.2;
      const end=i<4?start+1.05:i===4?9.8:14.3;
      if(K.unit(o.flow)) window.EXPLAIN.parts.leaf(ctx,String("spark"),'mark',()=>
        EX.motion.mover(ctx,time,{start,end,path:pts}));

    }); });
    ns.forEach((n, i) => { return window.EXPLAIN.parts.part(ctx,String(n.id),'node',()=>{
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, ns.length)), hot = H.hot(o, n.id), w = Math.max(60, K.num(n.w, 250)), h = Math.max(50, K.num(n.h, 90));
      H.part(ctx, n.x, n.y, p, () => {
        H.box(ctx, -w / 2, -h / 2, w, h, hot ? C.coral : (n.id === 'crisis' ? C.blue : C.tealDk));
        // A received link completes the stage accent, not a measured blame score.
        const received=n.id==='crisis'?F.smooth(F.seg(time,9.8,11.6)):n.id==='war'?F.smooth(F.seg(time,14.3,15.1)):1;
        H.box(ctx, -w / 2 + 16, -h / 2 + 10, (w - 32)*(.12+.88*received), 3, hot ? C.amberCore : C.tealLt, 1.5);
        const lines = Array.isArray(n.lines) ? n.lines : [n.lines || n.id];
         H.lines(ctx, lines, 0, 12 - (lines.length - 1) * 21, p, { align: 'center' });
      });
    }); });
    // Emphasis is painted after the nodes so their opaque faces cannot hide it.
    H.list(o.edges,edges).forEach((e,i)=>{
      const n=ns.find(n=>n.id===e.to),at=i<4?2.05+i*1.65:i===4?9.8:14.3;
      const w=Math.max(60,K.num(n?.w,250)),h=Math.max(50,K.num(n?.h,90));
      if(n&&K.unit(o.flow)) EX.motion.arrival(ctx,F.seg(time,at,at+(i===4?1.8:.6)),
        [n.x-w/2,n.y-h/2,w,h]);
    });
    if (S.labels) {
      H.text(ctx, o.note || 'Contributing factors; war was not inevitable', 56, 615, S.p, { color: C.textDim });
      H.text(ctx, o.footer || 'Arrows show connections, not equal blame or elapsed time', 56, 675, S.p, { color: C.textDim });
      if (!o.nodes) H.callout(ctx, { x: 246, y: 533, lx: 708, ly: 562, text: 'Trigger, not a sole cause', color: C.coral }, S.p, S.t);
    }
    if (!ns.length) H.empty(ctx, S.p, S.labels);
    ctx.restore();
  }
  K.register('histCauses', { draw, nodes, edges });
})();
