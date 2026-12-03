/* EXPLAIN.plantProtein.draw(ctx,V,o): six serving cards or a complement diagram.
   Common options: p,t,alpha,labels,highlight,title,subtitle,note (veganKit).
   mode: 'foods' (default) | 'complement'. foods: up to six objects with
   {id,name,icon,serving,amount,protein}; protein in grams, amount/serving strings.
   complement: {left,right,leftSub,rightSub,result,detail} replaces diagram text.
   Highlights: food ids; or 'legumes','grains','pool'. All numbers are approximate.
   Amino-acid pool is symbolic: no molecule count, chemical bonds or rates.
   Identity V={ox:0,oy:0,s:1}; fit custom labels to the documented slots. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.veganKit;
  const FOODS = [
    { id: 'chickpeas', name: 'Chickpeas', icon: 'beans', serving: '1 cup cooked', amount: '164 g', protein: 15 },
    { id: 'tofu', name: 'Firm tofu', icon: 'tofu', serving: 'Calcium-set', amount: '100 g', protein: 17 },
    { id: 'tempeh', name: 'Tempeh', icon: 'tempeh', serving: 'Cooked', amount: '100 g', protein: 20 },
    { id: 'seitan', name: 'Seitan', icon: 'seitan', serving: 'Prepared; example', amount: '85 g', protein: 21 },
    { id: 'lentils', name: 'Lentils', icon: 'lentils', serving: '1 cup cooked', amount: '198 g', protein: 18 },
    { id: 'quinoa', name: 'Quinoa', icon: 'quinoa', serving: '1 cup cooked', amount: '185 g', protein: 8 },
  ];
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      if (o.mode === 'complement') {
        const d = Object.assign({ left: 'Legumes', right: 'Grains', leftSub: 'Often rich in lysine', rightSub: 'Often more methionine*', result: 'Essential amino acids', detail: 'Variety across the day' }, o.complement || {});
        window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Protein: variety across foods', 'Complementary amino-acid patterns; same meal not required.')));
        window.EXPLAIN.parts.leaf(ctx, 'legumes', 'mark', () => (H.icon(ctx, 'beans', 140, 282, 170, H.step(o, 1, 7), H.num(o.t), H.highlight(o, 'legumes'))));
        window.EXPLAIN.parts.leaf(ctx, 'grains', 'mark', () => (H.icon(ctx, 'rice', 1140, 282, 170, H.step(o, 2, 7), H.num(o.t), H.highlight(o, 'grains'))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: 200, y: 300, lx: 240, ly: 410, text: d.left, sub: d.leftSub, p: H.step(o, 2, 7) })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: 1080, y: 300, lx: 1040, ly: 410, side: 'left', text: d.right, sub: d.rightSub, p: H.step(o, 3, 7) })));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[245, 290], [415, 325], [515, 335]], H.step(o, 3, 7), o.t)));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[1035, 290], [865, 325], [765, 335]], H.step(o, 4, 7), o.t)));
        window.EXPLAIN.parts.leaf(ctx, 'pool', 'group', () => (H.pop(ctx, 640, 335, H.step(o, 4, 7), () => {
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 0, 0, 113, 88, C.blue)));
          // Three colours mean diverse components, not three amino-acid types.
          for (let i = 0; i < 15; i++) {
            const a = i * 2.39996 + H.num(o.t) * 0.035, r = Math.sqrt((i + 0.5) / 15) * 78;
            window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, Math.cos(a) * r, Math.sin(a) * r * 0.65, 7, 7, [C.tealLt, C.blueLt, C.amber][i % 3])));
          }
          if (H.highlight(o, 'pool')) window.EXPLAIN.parts.leaf(ctx, 'pool', 'mark', () => (F.glow(ctx, 0, 0, 110, C.amber, 0.16 * H.highlight(o, 'pool'))));
        })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: 590, y: 410, lx: 700, ly: 550, text: d.result, sub: d.detail, p: H.step(o, 5, 7) })));
        window.EXPLAIN.parts.leaf(ctx, "label-relative-pattern-both-groups-contain-both-amino-acids", 'label', () => (H.note(ctx, o, '*Relative pattern; both groups contain both amino acids.')));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Protein from plants', 'Well-planned vegan diets can be nutritionally adequate.')));
        const foods = Array.isArray(o.foods) ? o.foods.filter(Boolean).slice(0, 6) : FOODS;
        foods.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
          const x = 48 + (i % 3) * 400, y = 153 + Math.floor(i / 3) * 242, p = H.step(o, i + 1, 8), light = H.highlight(o, d.id);
          window.EXPLAIN.parts.leaf(ctx, "panel", 'mark', () => (H.panel(ctx, x, y, 384, 218, p, light)));
          window.EXPLAIN.parts.leaf(ctx, "icon-symbol", 'mark', () => (H.icon(ctx, d.icon, x + 60, y + 58, 82, p, H.num(o.t) + i * 0.3, light)));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: x + 84, y: y + 66, lx: x + 126, ly: y + 44, text: d.name || d.id || 'Food', p })));
          {
            window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, (H.visible(o) ? d.serving : String(d.serving || '').replace('; example','')) || '', x + 28, y + 114, p, { weight: 400 })));
            window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, d.amount || '', x + 28, y + 159, p, { color: C.textDim, weight: 400 })));
            window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, '~' + Math.max(0, H.num(d.protein)) + ' g protein', x + 28, y + 204, p, { size: 38, color: C.tealLt })));
          }
        }); });
        window.EXPLAIN.parts.leaf(ctx, "label-approximate-values-per-serving-foods-and-brands-vary", 'label', () => (H.note(ctx, o, 'Approximate values per serving; foods and brands vary.')));
      }
    });
  }
  EX.plantProtein = { draw, FOODS }; window.EXPLAIN.parts.attach(EX.plantProtein,'plantProtein',2); EX.pieces.plantProtein = EX.plantProtein;
})();
