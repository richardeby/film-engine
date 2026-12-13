/* EXPLAIN.iron.draw(ctx,V,o): two qualitative interaction panels.
   Common p,t,alpha,labels,highlight,title,subtitle,note; highlights 'vitaminC',
   'teaCoffee'. comparisons: two {id,title,example,input,modifier,outcome,color?}.
   Each panel has two food symbols and a direction arrow; no particles counted,
   no claimed percentage or bar measuring absorption. Reusable for interactions
   in other topics by replacing comparisons and ALL surrounding text. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, C = window.FLAT.C;
  const COMPARISONS = [
    { id: 'vitaminC', title: 'Iron + vitamin C', example: 'e.g. lentils + pepper', input: 'lentils', modifier: 'pepper', outcome: 'Absorption increases', color: C.tealLt },
    { id: 'teaCoffee', title: 'Iron + tea / coffee', example: 'Polyphenols can reduce it', input: 'lentils', modifier: 'cup', outcome: 'Absorption decreases', color: C.coral },
  ];
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    const {title='Iron: what shares the meal matters',
      subtitle='Plant foods supply non-heme iron; absorption varies.',
      note='Qualitative meal effects; no absorption percentage shown.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const data = Array.isArray(o.comparisons) && o.comparisons.length === 2 ? o.comparisons : COMPARISONS;
      data.forEach((entry, i) => { return P.part(ctx, (entry || COMPARISONS[i]).id, 'row', () => {
        const d = entry || COMPARISONS[i], x = 48 + i * 616, p = K.progress(o.p,H.timing[7][i + 1]), light = K.hot(o.highlight,{id:d.id});
        H.panel(ctx, x, 160, 568, 454, p, light);
        {
          P.leaf(ctx, "label-title", 'label', () => (K.text(ctx,{...H.ink,text:d.title,x:x + 32,y:214,p:P.progress(p),size: 38})));
          P.leaf(ctx, "label-example", 'label', () => (K.text(ctx,{...H.dimInk,text:d.example,x:x + 32,y:267,p:P.progress(p)})));
          P.leaf(ctx, "label-caption", 'label', () => (K.text(ctx,{...H.ink,text:'+',x:x + 284,y:361,p:K.progress(o.p,H.timing[7][i + 2]),size: 48,align: 'center'})));
        }
        H.icon(ctx, d.input, x + 148, 355, 137, K.progress(o.p,H.timing[7][i + 2]), o.t);
        H.icon(ctx, d.modifier, x + 420, 355, 132, K.progress(o.p,H.timing[7][i + 3]), o.t + 0.7, light);
        H.route(ctx, [[x + 284, 399], [x + 140, 443], [x + 92, 479]], K.progress(o.p,H.timing[7][i + 4]), o.t, { color: d.color || C.amber });
        K.scope(ctx,H.labelPart,()=> (K.callout(ctx,{t:o.t,labels:o.labels,x: x + 92,y: 486,lx: x + 120,
      ly: 554,text: d.outcome,color: d.color || C.tealLt,p: K.progress(o.p,H.timing[7][i + 5]),part:H.labelPart})));
      }); });
      P.leaf(ctx, "label-qualitative-meal-effects-no-absorption-percentage-shown", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('iron',{draw,COMPARISONS});
})();
