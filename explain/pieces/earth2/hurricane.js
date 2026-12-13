/* EXPLAIN.hurricane.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'structure'|'categories',hemisphere:'north'|'south',category:1..5}).
   Highlights: eye, eyewall, rainbands, fuel. category selects a row,
   NEVER changes storm diameter. Categories use NHC one-minute sustained mph;
   this is a wind classification, not a flood/surge risk scale.
   categories is exposed for reuse. Structure is a schematic plan view. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  const categories = [
    { category: 1, mph: '74–95', min: 74, max: 95 },
    { category: 2, mph: '96–110', min: 96, max: 110 },
    { category: 3, mph: '111–129', min: 111, max: 129 },
    { category: 4, mph: '130–156', min: 130, max: 156 },
    { category: 5, mph: '157+', min: 157, max: Infinity },
  ];
  function fuel(ctx, q, o) { return K.scope(ctx,{...O.region,id:"fuel"},() => {
    K.box(ctx,{x:780,y:412,w:410,h:160,fill:F.rgba(C.blue,0.55),isolate:false,part:O.box});
    for (let i = 0; i < 8; i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
      const y = 445 + i * 16;
      K.path(ctx,{points:[[800, y], [900, y + 3], [1000, y], [1180, y + 3]],stroke:F.rgba(C.blueLt,0.2),width:2,dash:[],part:O.line});
    }); }
    H.cloud(ctx, 987, 245, 220, 74, pr(q.p || bd(q.p)), q.t);
    for (let i = 0; i < 3; i++) K.scope(ctx,{...O.region,id:"detail-" + i},() => (H.flow(ctx, [[875 + i * 110, 414], [870 + i * 110, 348], [900 + i * 80, 294]],
      pr(F.stagger(pr(q.p || bd(q.p)), i, 3)), q.t + i, H.color(o,'fuel',C.amber), 3, true)));
    K.scope(ctx,{...O.ref,id:"Moist air rises"},() => (H.call(ctx, q, { x: 931, y: 360, lx: 786, ly: 141, text: 'Moist air rises', sub: 'Condensation releases heat', color: C.amber })));
    if (q.labels) K.scope(ctx,O.text,() => (H.text(ctx, 'Warm ocean', 985, 524, pr(q.p || bd(q.p)), { align: 'center' })));
  }); }
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const cats = o.mode === 'categories';
    K.scope(ctx,O.heading,() => (H.heading(ctx, cats ? 'Hurricanes • wind categories and heat supply' : 'Hurricane • eye, eyewall and rainbands', q)));
    if (cats) {
      const selected = Math.round(F.clamp(K.number(o.category,{fallback:3}), 1, 5));
      K.scope(ctx,O.text,() => (H.text(ctx, 'Category   Sustained wind (mph)', 70, 143, pr(q.p || bd(q.p)), { color: C.textDim })));
      categories.forEach((c, i) => K.scope(ctx,{id:"category-" + c.category,kind:'row',naming:'legacy'},() => (H.part(ctx, pr(q.p || bd(q.p)), i, 5, 380, 210 + i * 77, () => {
        const y = 178 + i * 77, active = c.category === selected;
        K.box(ctx,{x:66,y,w:620,h:65,fill:F.rgba(active ? C.coral : C.tealDk,active ? 0.65 : 0.65),isolate:false,part:O.box});
        K.marker(ctx,{x:110,y:y + 33,rx:24,fill:F.rgba(active ? C.coral : C.teal,1),isolate:false,part:O.dot});
        {
          K.scope(ctx,O.text,() => (H.text(ctx, c.category, 110, y + 45, pr(q.p || bd(q.p)), { align: 'center' })));
          K.scope(ctx,O.text,() => (H.text(ctx, c.mph, 285, y + 45, pr(q.p || bd(q.p)))));
          if (c.category >= 3) K.scope(ctx,O.text,() => (H.text(ctx, 'Major', 524, y + 45, pr(q.p || bd(q.p)), { color: C.textDim })));
        }
      }))));
      fuel(ctx, q, o);
      K.scope(ctx,O.note,() => (H.note(ctx, ['Saffir–Simpson: maximum 1-minute sustained surface wind.',
        'Wind only • rainfall, flooding and storm surge are separate hazards.'], q)));
    } else {
      const cx = 465, cy = 375, sense = o.hemisphere === 'south' ? -1 : 1;
      K.scope(ctx,{...O.region,id:"storm"},() => (H.part(ctx, pr(q.p || bd(q.p)), 0, 4, cx, cy, () => K.marker(ctx,{x:cx,y:cy,rx:225,fill:F.rgba(C.blue,0.16),isolate:false,part:O.dot}))));
      for (let b = 0; b < 4; b++) K.scope(ctx,{...O.region,id:"storm/rainband-" + b},() => (H.part(ctx, pr(q.p || bd(q.p)), b, 4, cx, cy, () => {
        const pts = [];
        for (let k = 0; k <= 60; k++) {
          const u = k / 60, r = 69 + u * 160, a = b * F.TAU / 4 + sense * u * 3.7 - sense * q.t * 0.045;
          pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        K.scope(ctx,{...O.route,id:'rainbands'},() => (K.path(ctx,{points:pts,stroke:F.rgba(H.color(o,'rainbands',C.blue),0.7),width:31,dash:[]})));
        K.path(ctx,{points:pts,stroke:F.rgba(C.blueLt,0.5),width:7,dash:[],part:O.line});
        // Small cloud lobes travel only with the slow pattern rotation.
        for (let k = 4; k < pts.length; k += 6) K.marker(ctx,{x:pts[k][0],y:pts[k][1],rx:10,fill:F.rgba(C.blueLt,0.35),isolate:false,part:{...O.region,id:"particle-" + k}});
      })));
      K.scope(ctx,{...O.region,id:"eyewall"},() => (H.part(ctx, pr(q.p || bd(q.p)), 1, 3, cx, cy, () => {
        K.scope(ctx,{...O.ref,id:'eyewall'},() => (K.marker(ctx,{x:cx,y:cy,rx:74,fill:F.rgba(H.color(o,'eyewall',C.teal),1),isolate:false})));
        for (let i = 0; i < 20; i++) { K.scope(ctx,{...O.region,id:"particle-" + i},() => {
          const a = i / 20 * F.TAU - sense * q.t * 0.08;
          K.marker(ctx,{x:cx + Math.cos(a) * 59,y:cy + Math.sin(a) * 59,rx:12,fill:F.rgba(C.tealLt,0.65),isolate:false,part:O.dot});
        }); }
        K.scope(ctx,{...O.ref,id:'eye'},() => (K.marker(ctx,{x:cx,y:cy,rx:38,fill:F.rgba(H.color(o,'eye',C.navy),1),isolate:false})));
      })));
      const arc = []; for (let i = 0; i <= 40; i++) {
        const a = -sense * (0.2 + i / 40 * 1.65);
        arc.push([cx + 175 * Math.cos(a), cy + 175 * Math.sin(a)]);
      }
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, arc, F.ease.out(pr(q.p || bd(q.p))), { color: C.tealLt, width: 4, smooth: false })));
      K.scope(ctx,{...O.ref,id:"Eye"},() => (H.call(ctx, q, { x: cx, y: cy, lx: 60, ly: 140, text: 'Eye', sub: 'Relatively calm' })));
      K.scope(ctx,{...O.ref,id:"Eyewall"},() => (H.call(ctx, q, { x: cx + 61, y: cy - 12, lx: 835, ly: 198, text: 'Eyewall', sub: 'Strongest winds', color: H.color(o,'eyewall',C.tealLt) })));
      const a = sense * 0.74 * 3.7 - sense * q.t * 0.045, r = 69 + 0.74 * 160;
      K.scope(ctx,{...O.ref,id:"Spiral rainbands"},() => (H.call(ctx, q, { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), lx: 835, ly: 438,
        text: 'Spiral rainbands', sub: 'Bands of thunderstorms' })));
      K.scope(ctx,O.note,() => (H.note(ctx, [o.hemisphere === 'south' ? 'Southern Hemisphere • clockwise circulation (schematic).' : 'Northern Hemisphere • counterclockwise circulation (schematic).',
        'Warm water supplies moisture and heat; wind shear also matters.'], q)));
    }
    });
  }
  K.register('hurricane',{ draw, categories });
})();
