/* EXPLAIN.circularFlow.draw(ctx,V,{p,t,labels,highlight,households:'Households',
   firms:'Firms',flow:1}). highlight: factors | income | goods | spending.
   flow controls symbolic travelling signals 0..1, not transaction amounts.
   Two-sector closed economy with no saving: expenditure = factor income.
   Names can be replaced to reuse the flow diagram; direction is semantic. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.econHelpers, C = F.C,K=window.EXPLAIN.kit;
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o, 'The circular flow of income', 'Real resources and money travel in opposite directions')) return;
    const t = K.num(o.t, 0), flow = K.unit(o.flow);
    [56, 944].forEach((x, i) => window.EXPLAIN.parts.part(ctx,String(i?'firms':'households'),'group',()=> (H.item(ctx, o, i, 2, () => {
      H.box(ctx, x, 235, 280, 330, i ? C.blue : C.teal, false, t);
      // People and a workshop, both built from the kit's round geometry.
      if (!i) {
        [x + 105, x + 175].forEach((cx, j) => { return window.EXPLAIN.parts.part(ctx,String('item-'+(j+1)),'group',()=>{
          ctx.fillStyle = j ? C.blueLt : C.tealLt; ctx.beginPath(); ctx.arc(cx, 330, 21, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
          ctx.beginPath(); F.rrect(ctx, cx - 27, 359, 54, 83, 23); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
        }); });
      } else {
        ctx.fillStyle = C.blue; ctx.beginPath(); F.rrect(ctx, x + 60, 315, 160, 128, 16); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
        for (let j = 0; j < 6; j++) {
          ctx.fillStyle = C.blueLt; ctx.beginPath(); F.rrect(ctx, x + 80 + (j % 3) * 42, 336 + Math.floor(j / 3) * 40, 22, 23, 4); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
        }
      }
      H.text(ctx, String(i ? o.firms || 'Firms' : o.households || 'Households'), x + 140, 505, o, { align: 'center' });
    }))));
    const lanes = [
      { y: 270, label: 'Labour & other inputs', key: 'factors', right: true, col: C.tealLt },
      { y: 365, label: 'Wages, rent & profit', key: 'income', right: false, col: C.amber },
      { y: 460, label: 'Goods & services', key: 'goods', right: false, col: C.blueLt },
      { y: 555, label: 'Consumption spending', key: 'spending', right: true, col: C.amber }
    ];
    lanes.forEach((l, i) => window.EXPLAIN.parts.part(ctx,String(l.key),'group',()=> (H.item(ctx, o, i, 4, () => {
      const pts = l.right ? [[360, l.y], [920, l.y]] : [[920, l.y], [360, l.y]];
      H.arrow(ctx, pts, o, H.on(o, l.key) ? C.coral : l.col, flow > 0);
      H.text(ctx, l.label, 640, l.y - 24, o, { align: 'center', color: l.col });
    }))));
    H.callout(ctx, [870, 555], 760, 625, 'Money flows', null, o);
    H.end(ctx, o, 'Simplified: no government, saving, financial sector or foreign trade.');
  }
  K.register('circularFlow', { draw });
})();
