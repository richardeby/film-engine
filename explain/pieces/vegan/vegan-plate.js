/* EXPLAIN.veganPlate.draw(ctx,V,o): an area-based plate and a small side portion.
   Common p,t,alpha,labels,highlight,title,subtitle,note.
   slices: up to THREE {id,label,detail,value,icons:[1 or 2 icon ids],color?};
   positive values normalize to a whole circle. Default shares 1/2,1/4,1/4.
   side: {id,icon,label,detail}, or false. Highlights use slice/side ids.
   Callout positions are fixed for the default half-left/quarter-right layout;
   labels:false keeps portion names as plain text in those positions; custom
   shares may require only/except part selection and caller-positioned text.
   Area means a flexible meal composition, NOT calories, mass or daily adequacy. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const SLICES = [
    { id: 'produce', label: 'Veg + fruit', detail: '1/2 the plate', value: 2, icons: ['veg', 'fruit'], color: C.tealDk },
    { id: 'grains', label: 'Whole grains', detail: '1/4 the plate', value: 1, icons: ['quinoa'], color: C.blue },
    { id: 'legumes', label: 'Legumes', detail: '1/4 the plate', value: 1, icons: ['beans'], color: C.teal },
  ];
  const SIDE = { id: 'nutsSeeds', icon: 'nuts', label: 'Nuts + seeds', detail: 'Small addition' };
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    const {title='A vegan plate, as a flexible guide',
      subtitle='Vegetables, legumes, whole grains, fruit, nuts and seeds.',
      note='An area guide, not calorie shares. Plan B12 separately.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const slices = (Array.isArray(o.slices) ? o.slices : SLICES).filter(d => d && K.number(d.value) > 0).slice(0, 3);
      const total = slices.reduce((s, d) => s + d.value, 0), cx = 640, cy = 367, radius = 204;
K.scope(ctx,{id:"plate",kind:'group'},()=>{
      H.pop(ctx, cx, cy, K.progress(o.p,H.timing[7][1]), () => {
        H.ellipse(ctx, 0, 0, radius + 15, radius + 15, C.blueLt);
        H.ellipse(ctx, 0, 0, radius + 7, radius + 7, C.ink);
      });
      let angle = Math.PI / 2;
      slices.forEach((d, i) => { return P.part(ctx, d.id, 'edge', () => {
        const share = d.value / total, end = angle + share * F.TAU, mid = (angle + end) / 2, p = K.progress(o.p,H.timing[7][i + 2]);
        const start = angle, light = K.hot(o.highlight,{id:d.id});
        H.pop(ctx, cx, cy, p, () => {
          ctx.fillStyle = F.mixHex(d.color || C.teal, C.coral, light * 0.65);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, radius, start, end); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke();
        });
        const icons = Array.isArray(d.icons) ? d.icons.slice(0, 2) : [];
        icons.forEach((kind, j) => { return P.part(ctx, kind, 'group', () => {
          const a = mid + (icons.length === 2 ? (j - 0.5) * 1.05 : 0);
          H.icon(ctx, kind, cx + Math.cos(a) * 120, cy + Math.sin(a) * 120, icons.length === 2 ? 97 : 104, p, o.t + i + j, light);
        }); });
        const positions = [[350, 227], [930, 230], [930, 435]];
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: cx + Math.cos(mid) * 183, y: cy + Math.sin(mid) * 183, lx: positions[i][0], ly: positions[i][1], side: i === 0 ? 'left' : 'right', text: d.label || d.id, sub: d.detail || '', p })));
        angle = end;
      }); });

});
      if (o.side !== false) {K.scope(ctx,{id:String((o.side && o.side.id) || SIDE.id),kind:'group'},()=>{

        const d = Object.assign({}, SIDE, o.side || {}), p = K.progress(o.p,H.timing[7][5]);
        H.icon(ctx, d.icon, 204, 458, 112, p, o.t, K.hot(o.highlight,{id:d.id}));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: 238, y: 448, lx: 280, ly: 558, text: d.label, sub: d.detail, p })));
      
});
}
      P.leaf(ctx, "label-an-area-guide-not-calorie-shares-plan-b12-separately", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('veganPlate',{draw,SLICES,SIDE});
})();
