/* EXPLAIN.vitaminB12.draw(ctx,V,o): a reusable two-source nutrient diagram.
   Common options p,t,alpha,labels,highlight,title,subtitle,note.
   nutrient (default 'B12'); sources: two {id,icon,label,detail}; benefits: two
   short strings. Highlights: source ids ('fortified','supplement'), 'nutrient'.
   Routes indicate sources, not a dose, absorption model or treatment schedule.
   For other topics replace ALL text fields including headings and note. */
(function () {
  'use strict';
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C = F.C;
  const SOURCES = [
    { id: 'fortified', icon: 'carton', label: 'Fortified foods', detail: 'Check B12 on label' },
    { id: 'supplement', icon: 'bottle', label: 'Supplement', detail: 'Use a reliable schedule' },
  ];
  function draw(ctx, V, o = {}) {
    const clock=K.number(o.p,{fallback:1,min:0,max:1})*16;
    // Freeze incidental artwork at its original final pose; only the shared mover runs.
    o=K.state({...o,p:1,t:16},{labels:'boolean'});
    const {title='B12 needs a reliable source',
      subtitle='Supports nerves, DNA and red blood cell formation.',
      note='Unfortified plant foods are not a reliable B12 source.'}=o;
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
      const sources = Array.isArray(o.sources) && o.sources.length === 2 ? o.sources : SOURCES;
      sources.forEach((d, i) => { return P.part(ctx, d.id, 'edge', () => {
        d = d || SOURCES[i];
        const x = i ? 1160 : 120, p = K.progress(o.p,H.timing[7][i + 1]);
        H.icon(ctx, d.icon, x, 275, 178, p, o.t + i, K.hot(o.highlight,{id:d.id}));
        K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: x + (i ? -35 : 35), y: 335, lx: i ? 1090 : 190, ly: 430, side: i ? 'left' : 'right', text: d.label, sub: d.detail, p: K.progress(o.p,H.timing[7][i + 2]) })));
        H.route(ctx, [[i ? 1060 : 220, 265], [i ? 880 : 400, 244], [i ? 742 : 538, 276]], K.progress(o.p,H.timing[7][i + 3]), o.t + i * 1.6);
      }); });
      P.leaf(ctx, 'nutrient', 'mark', () => (H.token(ctx, o.nutrient || 'B12', 640, 280, 88, K.progress(o.p,H.timing[7][3]), { labels: o.labels, light: K.hot(o.highlight,{id:'nutrient'}) })));
      const benefits = Array.isArray(o.benefits) && o.benefits.length === 2 ? o.benefits : ['Reliable source', 'Regular intake'];
K.scope(ctx,{id:"benefits",kind:'card'},()=>{
      if (o.labels) H.panel(ctx, 400, 535, 480, 108, K.progress(o.p,H.timing[7][5]), K.hot(o.highlight,{id:'nutrient'}));
      if (o.labels) {
        P.leaf(ctx, "label-benefits-0", 'label', () => (K.text(ctx,{...H.ink,text:benefits[0],x:640,y:578,p:K.progress(o.p,H.timing[7][5]),align: 'center',color: C.tealLt})));
        P.leaf(ctx, "label-benefits-1", 'label', () => (K.text(ctx,{...H.ink,text:benefits[1],x:640,y:624,p:K.progress(o.p,H.timing[7][6]),align: 'center'})));
      }

});
      // Repeated dependable intake, not a dose or absorption simulation.
      for(let round=0;round<3;round++){
        const start=1.2+round*4.4,right=round===1;
        const route=right?[[1060,265],[880,244],[742,276]]:[[220,265],[400,244],[538,276]];
        window.EXPLAIN.motion.mover(ctx,clock,{start,end:start+1.8,path:F.sample(route,false,8)});
        window.EXPLAIN.motion.arrival(ctx,F.seg(clock,start+1.8,start+2.4),{x:640,y:280,r:88});
        window.EXPLAIN.motion.mover(ctx,clock,{start:start+2.4,end:start+3.6,
          path:[[640,382],[592,410],[592,510],[640,515]],label:o.nutrient||'B12'});
        if(o.labels)window.EXPLAIN.motion.arrival(ctx,F.seg(clock,start+3.6,start+4.2),{x:400,y:535,w:480,h:108});
      }
      P.leaf(ctx, "label-unfortified-plant-foods-are-not-a-reliable-b12-source", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
    });
  }
  K.register('vitaminB12',{draw,SOURCES});
})();
