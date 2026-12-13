/* EXPLAIN.histTree.draw(ctx, V, o)
   Common states, highlight=node/union/edge id. nodes=[{id,name,x,y,w=190,h=88}],
   unions=[{id,partners:[id,id]}], links=[{id,from,to,type:'child'|'succession',via?:[[x,y]]}].
   A child link may start at a union or one named parent. Succession links are
   dashed arrows and do NOT assert descent. A union is an explicit marriage.
   Positions are authored in the 1280x720 design frame; no automatic genealogy
   inference/layout. Names can be arrays of lines. Default people are fictional.
   API: nodes, unions, links. Invalid/missing endpoints are skipped. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const nodes = [
    { id: 'a', name: 'Ruler A', x: 360, y: 230 }, { id: 'b', name: 'Partner B', x: 640, y: 230 },
    { id: 'c', name: 'Ruler C', x: 360, y: 416 }, { id: 'e', name: 'Partner E', x: 640, y: 416 },
    { id: 'd', name: 'Sibling D', x: 970, y: 416 }, { id: 'f', name: 'Ruler F', x: 500, y: 587 },
  ];
  const unions = [{ id: 'ab', partners: ['a', 'b'] }, { id: 'ce', partners: ['c', 'e'] }];
  const links = [
    { id: 'abc', from: 'ab', to: 'c', type: 'child' }, { id: 'abd', from: 'ab', to: 'd', type: 'child' },
    { id: 'cef', from: 'ce', to: 'f', type: 'child' },
    { id: 'ac', from: 'a', to: 'c', type: 'succession', via: [[202, 230], [202, 416]] },
    { id: 'cf', from: 'c', to: 'f', type: 'succession', via: [[164, 416], [164, 587]] },
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const S = H.state(o), ns = H.list(o.nodes, nodes).filter(n => typeof n.id === 'string' && Number.isFinite(n.x) && Number.isFinite(n.y));
    const map = new Map(); ns.forEach(n => map.set(n.id, Object.assign({}, n, { w: Math.max(60, K.num(n.w, 190)), h: Math.max(50, K.num(n.h, 88)) })));
    const us = H.list(o.unions, unions).filter(u => Array.isArray(u.partners) && u.partners.length === 2 && u.partners.every(id => map.has(id)));
    const joins = new Map();
    us.forEach(u => { const a = map.get(u.partners[0]), b = map.get(u.partners[1]); joins.set(u.id, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }); });
    if (S.labels) {
      H.title(ctx, o.title || 'Family ties and succession', 'Fictional people • relationships are supplied explicitly', S.p);
      H.line(ctx, [[70, 162], [120, 162]], C.tealLt, 3, S.p);
      H.text(ctx, 'child', 136, 174, S.p, { color: C.textDim });
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[800, 162], [860, 162]], S.p, { color: C.amber, dash: [8, 7], width: 3 })));
      H.text(ctx, 'succession', 880, 174, S.p, { color: C.textDim });
    }
    const ls = H.list(o.links, links);
    ls.forEach((e, i) => { return window.EXPLAIN.parts.part(ctx,String(e.id),'edge',()=>{
      const a = joins.get(e.from) || map.get(e.from), b = map.get(e.to);
      if (!a || !b || !['child', 'succession'].includes(e.type)) return;
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, i, ls.length)), hot = H.hot(o, e.id), via = H.points(e.via);
      if (p <= 0) return;
      if (e.type === 'succession') {
        const pts = [[a.x - (a.w || 0) / 2, a.y], ...via, [b.x - b.w / 2 - 10, b.y]];
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, pts, F.ease.out(p), { color: hot ? C.coral : C.amber, dash: [8, 7], smooth: false, width: 3, head: 12 })));
      } else {
        const ay = a.y + (a.h || 0) / 2, by = b.y - b.h / 2;
        const mid = (ay + by) / 2;
        H.line(ctx, [[a.x, ay], ...(via.length ? via : [[a.x, mid], [b.x, mid]]), [b.x, by]], hot ? C.coral : C.tealLt, 3, F.ease.out(p));
      }
    }); });
    us.forEach((u, i) => { return window.EXPLAIN.parts.part(ctx,String(u.id),'group',()=>{
      const a = map.get(u.partners[0]), b = map.get(u.partners[1]), j = joins.get(u.id), p = window.EXPLAIN.parts.progress(H.stage(S.p, i, us.length));
      const left = a.x <= b.x ? a : b, right = a.x <= b.x ? b : a;
      for (const dy of [-4, 4]) H.line(ctx, [[left.x + left.w / 2, left.y + dy], [right.x - right.w / 2, right.y + dy]], H.hot(o, u.id) ? C.coral : C.blueLt, 3, F.ease.out(p));
      H.dot(ctx, j.x, j.y, 5 * F.ease.out(p), C.blueLt);
    }); });
    ns.forEach((raw, i) => { return window.EXPLAIN.parts.part(ctx,String(raw.id),'node',()=>{
      const n = map.get(raw.id), p = window.EXPLAIN.parts.progress(H.stage(S.p, i, ns.length)), hot = H.hot(o, n.id);
      H.part(ctx, n.x, n.y, p, () => {
        H.box(ctx, -n.w / 2, -n.h / 2, n.w, n.h, hot ? C.coral : C.tealDk);
        H.box(ctx, -n.w / 2 + 14, -n.h / 2 + 10, n.w - 28, 4, hot ? C.amberCore : C.tealLt, 2);
         {
          const lines = Array.isArray(n.name) ? n.name : [n.name || n.id];
          H.lines(ctx, lines, 0, 12 - (lines.length - 1) * 21, p, { align: 'center' });
        }
      });
      if (hot && p > 0) window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx, n.x + n.w / 2 - 14, n.y - n.h / 2 + 14, 5, 18, F.mod(S.t * 0.5, 1), C.coral, 2)));
    }); });
    if (S.labels && !o.nodes && joins.has('ab')) H.callout(ctx, { x: 500, y: 230, lx: 500, ly: 174, text: 'marriage', color: C.blueLt }, S.p, S.t);
    if (S.labels) H.text(ctx, o.note || 'A succession arrow does not imply parentage or a right to rule', 56, 688, S.p, { color: C.textDim });
    if (!ns.length) H.empty(ctx, S.p, S.labels);
    ctx.restore();
  }
  K.register('histTree', { draw, nodes, unions, links });
})();
