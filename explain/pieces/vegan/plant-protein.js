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
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const FOODS = [
    { id: 'chickpeas', name: 'Chickpeas', icon: 'beans', serving: '1 cup cooked', amount: '164 g', protein: 15 },
    { id: 'tofu', name: 'Firm tofu', icon: 'tofu', serving: 'Calcium-set', amount: '100 g', protein: 17 },
    { id: 'tempeh', name: 'Tempeh', icon: 'tempeh', serving: 'Cooked', amount: '100 g', protein: 20 },
    { id: 'seitan', name: 'Seitan', icon: 'seitan', serving: 'Prepared; example', amount: '85 g', protein: 21 },
    { id: 'lentils', name: 'Lentils', icon: 'lentils', serving: '1 cup cooked', amount: '198 g', protein: 18 },
    { id: 'quinoa', name: 'Quinoa', icon: 'quinoa', serving: '1 cup cooked', amount: '185 g', protein: 8 },
  ];
  function draw(ctx, V, o = {}) {
    const clock=K.number(o.p,{fallback:1,min:0,max:1})*16;
    // Freeze incidental artwork at its original final pose; only the shared mover runs.
    o=K.state({...o,p:1,t:16},{labels:'boolean'});
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      if (o.mode === 'complement') {
        const d = Object.assign({ left: 'Legumes', right: 'Grains', leftSub: 'Often rich in lysine', rightSub: 'Often more methionine*', result: 'Essential amino acids', detail: 'Variety across the day' }, o.complement || {});
        K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    const {title='Protein: variety across foods',
      subtitle='Complementary amino-acid patterns; same meal not required.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
        P.leaf(ctx, 'legumes', 'mark', () => (H.icon(ctx, 'beans', 140, 282, 170, K.progress(o.p,H.timing[7][1]), o.t, K.hot(o.highlight,{id:'legumes'}))));
        P.leaf(ctx, 'grains', 'mark', () => (H.icon(ctx, 'rice', 1140, 282, 170, K.progress(o.p,H.timing[7][2]), o.t, K.hot(o.highlight,{id:'grains'}))));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: 200, y: 300, lx: 240, ly: 410, text: d.left, sub: d.leftSub, p: K.progress(o.p,H.timing[7][2]) })));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: 1080, y: 300, lx: 1040, ly: 410, side: 'left', text: d.right, sub: d.rightSub, p: K.progress(o.p,H.timing[7][3]) })));
        H.route(ctx, [[245, 290], [415, 325], [515, 335]], K.progress(o.p,H.timing[7][3]), o.t);
        H.route(ctx, [[1035, 290], [865, 325], [765, 335]], K.progress(o.p,H.timing[7][4]), o.t);
        P.leaf(ctx, 'pool', 'group', () => (H.pop(ctx, 640, 335, K.progress(o.p,H.timing[7][4]), () => {
          H.ellipse(ctx, 0, 0, 113, 88, C.blue);
          // Three colours mean diverse components, not three amino-acid types.
          for (let i = 0; i < 15; i++) {
            const a = i * 2.39996 + o.t * 0.035, r = Math.sqrt((i + 0.5) / 15) * 78;
            H.ellipse(ctx, Math.cos(a) * r, Math.sin(a) * r * 0.65, 7, 7, [C.tealLt, C.blueLt, C.amber][i % 3]);
          }
          if (K.hot(o.highlight,{id:'pool'})) F.glow(ctx, 0, 0, 110, C.amber, 0.16 * K.hot(o.highlight,{id:'pool'}));
        })));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: 590, y: 410, lx: 700, ly: 550, text: d.result, sub: d.detail, p: K.progress(o.p,H.timing[7][5]) })));
        P.leaf(ctx, "label-relative-pattern-both-groups-contain-both-amino-acids", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    const {note='*Relative pattern; both groups contain both amino acids.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
      } else {
        K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    const {title='Protein from plants',
      subtitle='Well-planned vegan diets can be nutritionally adequate.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
        const foods = Array.isArray(o.foods) ? o.foods.filter(Boolean).slice(0, 6) : FOODS;
        foods.forEach((d, i) => { return P.part(ctx, d.id, 'group', () => {
          const x = 48 + (i % 3) * 400, y = 153 + Math.floor(i / 3) * 242, p = K.progress(o.p,H.timing[8][i + 1]), light = K.hot(o.highlight,{id:d.id});
          H.panel(ctx, x, y, 384, 218, p, light);
          H.icon(ctx, d.icon, x + 60, y + 58, 82, p, o.t + i * 0.3, light);
          K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: x + 84, y: y + 66, lx: x + 126, ly: y + 44, text: d.name || d.id || 'Food', p })));
          {
            K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:(o.labels ? d.serving : String(d.serving || '').replace('; example','')) || '',x:x + 28,y:y + 114,p:P.progress(p),weight: 400})));
            K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.dimInk,text:d.amount || '',x:x + 28,y:y + 159,p:P.progress(p)})));
            K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:'~' + Math.max(0, K.number(d.protein)) + ' g protein',x:x + 28,y:y + 204,p:P.progress(p),size: 38,color: C.tealLt})));
          }
        }); });
        // Three serving lookups. Values are fixed food facts, never counters.
        // The shared token follows the serving lookup in the empty right gutter.
        [0,1,4].forEach((index,round)=>{
          const d=foods[index];if(!d)return;
          const x=48+(index%3)*400,y=153+Math.floor(index/3)*242,start=1.2+round*4.4;
          window.EXPLAIN.motion.mover(ctx,clock,{start,end:start+1.4,
            path:[[x+354,y+76],[x+354,y+132]]});
          window.EXPLAIN.motion.arrival(ctx,F.seg(clock,start+1.4,start+2),
            {x:x+18,y:y+122,w:190,h:46});
          window.EXPLAIN.motion.mover(ctx,clock,{start:start+2,end:start+3.5,
            path:[[x+354,y+132],[x+354,y+184]]});
          window.EXPLAIN.motion.arrival(ctx,F.seg(clock,start+3.5,start+4.2),
            {x:x+18,y:y+166,w:260,h:48});
        });
        P.leaf(ctx, "label-approximate-values-per-serving-foods-and-brands-vary", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    const {note='Approximate values per serving; foods and brands vary.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
      }
    });
  }
  K.register('plantProtein',{draw,FOODS});
})();
