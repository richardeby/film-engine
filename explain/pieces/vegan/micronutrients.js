/* EXPLAIN.veganMicronutrients.draw(ctx,V,o): two reusable nutrient/source cards.
   Common p,t,alpha,labels,highlight,title,subtitle,note. page: 0 (Ca,D) or 1 (I,Zn).
   items overrides the page with up to TWO {id,name,icon,sources:[3 strings],
   caution:[2 strings]}; highlights use item ids. Source text is not a dose.
   Source rows <=27 characters recommended, at 36px. See FACTS-VEGAN.md. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, C = window.FLAT.C;
  const ITEMS = [
    { id: 'calcium', name: 'Calcium', icon: 'tofu', sources: ['Fortified plant milk', 'Calcium-set tofu', 'Kale / bok choy'], caution: ['Check fortification', 'and tofu coagulant.'] },
    { id: 'vitaminD', name: 'Vitamin D', icon: 'bottle', sources: ['Fortified foods', 'Vegan D2 or lichen D3', 'Check product labels'], caution: ['Sun exposure is variable;', 'food alone may fall short.'] },
    { id: 'iodine', name: 'Iodine', icon: 'salt', sources: ['Iodized salt', 'Supplement if needed', 'Check the iodine amount'], caution: ['Seaweed content varies;', 'kelp can supply too much.'] },
    { id: 'zinc', name: 'Zinc', icon: 'seeds', sources: ['Beans, tofu, tempeh', 'Nuts, seeds, whole grains', 'Fortified cereals'], caution: ['Phytate can reduce', 'zinc absorption.'] },
  ];
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    const {title='Build reliable nutrient sources',
      subtitle='Examples to plan around; fortification varies by product.',
      note='Source choices, not a personal supplement prescription.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const data = Array.isArray(o.items) ? o.items.filter(Boolean).slice(0, 2) : ITEMS.slice(o.page === 1 ? 2 : 0, o.page === 1 ? 4 : 2);
      data.forEach((d, i) => { return P.part(ctx, d.id, 'group', () => {
        const x = 48 + i * 616, p = K.progress(o.p,H.timing[7][i + 1]), light = K.hot(o.highlight,{id:d.id});
        H.panel(ctx, x, 156, 568, 460, p, light);
        H.icon(ctx, d.icon, x + 90, 238, 118, p, o.t + i, light);
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: x + 129, y: 254, lx: x + 180, ly: 224, text: d.name || d.id, size: 42, p })));
        {
          (Array.isArray(d.sources) ? d.sources : []).slice(0, 3).forEach((s, j) => P.part(ctx, 'row-array-is-array-d-sources-d-sources-slice-0-3-' + j, 'group', () => (K.text(ctx,{...H.ink,text:s,x:x + 36,y:342 + j * 54,p:K.progress(o.p,H.timing[7][j + 2])}))));
          (o.labels && Array.isArray(d.caution) ? d.caution : []).slice(0, 2).forEach((s, j) => P.part(ctx, 'row-array-is-array-d-caution-d-caution-slice-0-2-' + j, 'group', () => (K.text(ctx,{...H.dimInk,text:s,x:x + 36,y:538 + j * 46,p:K.progress(o.p,H.timing[7][j + 5])}))));
        }
      }); });
      P.leaf(ctx, "label-source-choices-not-a-personal-supplement-prescription", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('veganMicronutrients',{draw,ITEMS});
})();
