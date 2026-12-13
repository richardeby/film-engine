/* EXPLAIN.nutrientChecklist.draw(ctx,V,o): a reusable 2-column planning list.
   Common p,t,alpha,labels,highlight,title,subtitle,note. items: <=8 {id,label,
   detail}; checked: {id:true} (default all false) or array of ids.
   prompt: {label,detail} replaces the spare-slot callout; false hides it.
   A check means a SOURCE HAS BEEN PLANNED, never lab-tested nutrient adequacy.
   Default seven watch nutrients. Entry order is down the left, then right.
   Each id supports independent highlights and externally driven checkbox state. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const ITEMS = [
    { id: 'b12', label: 'B12', detail: 'Fortified food / supplement' },
    { id: 'vitaminD', label: 'Vitamin D', detail: 'Fortified foods / vegan D' },
    { id: 'omega3', label: 'Omega-3', detail: 'ALA; consider algae oil' },
    { id: 'iron', label: 'Iron', detail: 'Iron foods + vitamin C' },
    { id: 'calcium', label: 'Calcium', detail: 'Calcium-set tofu / fortified' },
    { id: 'iodine', label: 'Iodine', detail: 'Reliable measured source' },
    { id: 'zinc', label: 'Zinc', detail: 'Beans, nuts, seeds, grains' },
  ];
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    const {title='Nutrients to watch: plan a source',
      subtitle='A planning checklist; checks do not prove nutritional adequacy.',
      note='General education; not a deficiency test or personal advice.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const list = (Array.isArray(o.items) ? o.items : ITEMS).filter(Boolean).slice(0, 8);
      list.forEach((d, i) => { return P.part(ctx, d.id, 'group', () => {
        const x = 48 + (i >= 4 ? 616 : 0), y = 151 + (i % 4) * 120, p = K.progress(o.p,H.timing[9][i + 1]), light = K.hot(o.highlight,{id:d.id});
        H.panel(ctx, x, y, 568, 104, p, light);
        H.pop(ctx, x + 51, y + 40, p, () => {
          ctx.strokeStyle = F.mixHex(C.tealLt, C.coral, light); ctx.lineWidth = 3;
          ctx.beginPath(); F.rrect(ctx, -17, -17, 34, 34, 8); ctx.stroke();
          const checked = Array.isArray(o.checked) ? o.checked.includes(d.id) : !!(o.checked && o.checked[d.id]);
          if (checked) H.stroke(ctx, [[-9, 0], [-2, 7], [11, -8]], C.tealLt, 4);
        });
        {
          [
      {id:"label",text:d.label || d.id,x:x + 85,y:y + 42,size:38},
      {id:"label",text:d.detail || '',x:x + 32,y:y + 88,color:C.textDim,weight:400}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,p:P.progress(p),...caption})));
        }
      }); });
      if (o.labels && list.length < 8 && o.prompt !== false) {
        const prompt = Object.assign({ label: 'Plan a source', detail: 'for each nutrient' }, o.prompt || {});
        K.scope(ctx,H.labelPart,()=> (K.callout(ctx,{...H.callInk,t:o.t,labels:o.labels,x: 712,y: 547,lx: 770,ly: 540,text: prompt.label,sub: prompt.detail,p: K.progress(o.p,H.timing[9][8])})));
      }
      P.leaf(ctx, "label-general-education-not-a-deficiency-test-or-personal-advice", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('nutrientChecklist',{draw,ITEMS});
})();
