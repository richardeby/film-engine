/* EXPLAIN.supercell.draw(ctx,V,{p,t,alpha,labels,highlight,tornado:0..1}).
   Highlights: updraft, downdraft, anvil, shear, tornado. tornado=0 is a
   non-tornadic supercell, 1 a fully developed ground-contact vortex.
   Intermediate values depict an illustrative funnel progression; a visible
   condensation funnel need not reach the ground for a real tornado to exist.
   Side-section schematic: broad rotating updraft distinct from small tornado. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const tor = K.number(o.tornado,O.n0);
    K.scope(ctx,O.heading,() => (H.heading(ctx, tor > 0 ? 'Supercell • a possible tornado' : 'Supercell • a rotating updraft', q)));
    K.box(ctx,{x:70,y:574,w:1140,h:35,fill:F.rgba(C.tealDk,0.9),radius:12,isolate:false,part:{...O.ref,id:"ground"}});
    K.scope(ctx,{...O.region,id:"cloud"},() => (H.part(ctx, pr(q.p || bd(q.p)), 0, 4, 610, 325, () => {
      K.path(ctx,{points:[[403, 443], [408, 330], [436, 228], [528, 185], [690, 180], [811, 215], [795, 330], [818, 443]],fill:F.rgba(C.blue,0.85),stroke:null,closed:true,isolate:false,part:{...O.ref,id:"cloud-body"}});
      K.scope(ctx,{...O.ref,id:'anvil'},() => (H.cloud(ctx, 625, 215, 590, 90, pr(q.p || bd(q.p)), q.t, H.color(o,'anvil',C.blueLt))));
      H.cloud(ctx, 585, 419, 450, 60, pr(q.p || bd(q.p)), q.t, C.blue);
      H.cloud(ctx, 528, 449, 175, 33, pr(q.p || bd(q.p)), q.t, C.tealDk);
    })));
    // Precipitation falls on the forward-flank side, separate from inflow.
    K.scope(ctx,{...O.region,id:"precipitation"},() => (H.part(ctx, pr(q.p || bd(q.p)), 1, 4, 750, 493, () => {
      for (let i = 0; i < 30; i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const x = 676 + (i % 10) * 14, y = 461 + F.mod(q.t * 38 + Math.floor(i / 10) * 31 + i * 3, 102);
        K.path(ctx,{points:[[x, y], [x - 4, Math.min(568, y + 11)]],stroke:F.rgba(C.blueLt,0.6),width:2.5,dash:[],part:O.line});
      }); }
    })));
    K.scope(ctx,{...O.route,id:'updraft'},() => (H.flow(ctx, [[307, 551], [414, 528], [492, 390], [515, 279]], pr(q.p || bd(q.p)), q.t, H.color(o,'updraft',C.amber), 5, true)));
    K.scope(ctx,{...O.route,id:'downdraft'},() => (H.flow(ctx, [[730, 336], [790, 450], [845, 544], [965, 555]], pr(q.p || bd(q.p)), q.t, H.color(o,'downdraft',C.blueLt), 5)));
    for (let j = 0; j < 3; j++) { K.scope(ctx,{...O.region,id:"ray-" + j},() => {
      const pts = []; for (let k = 0; k <= 30; k++) {
        const a = -0.2 - k / 30 * Math.PI * 1.55;
        pts.push([511 + 60 * Math.cos(a), 302 + j * 49 + 15 * Math.sin(a)]);
      }
      F.arrow(ctx, pts, F.ease.out(pr(F.stagger(pr(q.p || bd(q.p)), j, 3))), { color: H.color(o,'updraft',C.amber), width: 3, smooth: false });
    }); }
    if (tor > 0) K.scope(ctx,{...O.region,id:"tornado"},() => (H.part(ctx, pr(q.p || bd(q.p)), 3, 4, 535, 520, () => {
      const bottom = 475 + 99 * tor, center = 532 + 5 * Math.sin(q.t * 1.1);
      K.scope(ctx,{...O.ref,id:"anvil"},() => (K.path(ctx,{points:[[496, 470], [554, 470], [546, F.lerp(470, bottom, 0.35)], [center + 10, bottom],
        [center - 10, bottom], [513, F.lerp(470, bottom, 0.4)]],fill:F.rgba(H.color(o,'tornado',C.tealLt),0.8),stroke:null,closed:true,isolate:false})));
      for (let i = 0; i < 6; i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const y = 478 + (bottom - 482) * i / 6, r = F.lerp(25, 9, i / 6);
        K.path(ctx,{points:[[center - r, y + 4 * Math.sin(q.t * 4 + i)], [center, y + 5], [center + r, y - 2]],stroke:F.rgba(C.blue,0.7),dash:[],part:O.line});
      }); }
      if (tor >= 0.98) {
        K.marker(ctx,{x:center,y:574,rx:34,ry:9,fill:F.rgba(C.tealLt,0.4),isolate:false,part:{...O.shape,id:"ellipse"}});
        for (let i = 0; i < 12; i++) { K.scope(ctx,{...O.region,id:"particle-" + i},() => {
          const a = i / 12 * F.TAU + q.t * 2;
          K.marker(ctx,{x:center + Math.cos(a) * 30,y:568 + Math.sin(a) * 8,rx:2,fill:F.rgba(C.blueLt,0.7),isolate:false,part:O.dot});
        }); }
      }
    })));
    K.scope(ctx,{...O.ref,id:"Anvil"},() => (H.call(ctx, q, { x: 707, y: 203, lx: 868, ly: 133, text: 'Anvil', sub: 'Air spreads aloft' })));
    K.scope(ctx,{...O.ref,id:"Rotating updraft"},() => (H.call(ctx, q, { x: 505, y: 348, lx: 65, ly: 182, text: 'Rotating updraft', sub: 'Mesocyclone', color: C.amber })));
    K.scope(ctx,{...O.ref,id:"Downdraft"},() => (H.call(ctx, q, { x: 806, y: 479, lx: 905, ly: 383, text: 'Downdraft', sub: 'Rain-cooled air', color: C.blueLt })));
    if (tor > 0) K.scope(ctx,{...O.ref,id:"call"},() => (H.call(ctx, q, { x: 535, y: 547, lx: 85, ly: 491, text: tor >= 0.98 ? 'Tornado' : 'Funnel developing', color: C.coral })));
    else {
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[120, 397], [240, 397]], pr(q.p || bd(q.p)), { color: H.color(o,'shear',C.tealLt), width: 4 })));
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[120, 448], [195, 448]], pr(q.p || bd(q.p)), { color: H.color(o,'shear',C.tealLt), width: 4 })));
      if (q.labels) K.scope(ctx,O.text,() => (H.text(ctx, 'Wind shear', 82, 505, pr(q.p || bd(q.p)))));
    }
    K.scope(ctx,O.note,() => (H.note(ctx, [tor > 0 ? 'A tornado is a rotating air column in contact with the ground.' : 'Wind shear: wind changes speed and/or direction with height.',
      'Schematic • most supercells do not produce a tornado.'], q)));
    });
  }
  K.register('supercell',{ draw });
})();
