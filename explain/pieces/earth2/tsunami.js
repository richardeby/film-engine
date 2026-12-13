/* EXPLAIN.tsunami.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'source'|'shoaling',travel:0..1}). Highlights: fault, water, deep,
   shallow. Optional travel drives the shoaling pulse; otherwise t drives it.
   speed(depthMeters) -> km/h from sqrt(g*h), nonnegative depth.
   Long-wave shallow-water approximation, valid when wavelength >> depth.
   No inundation model; heights, depths, wavelength and time are exaggerated. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  const speed = (depth) => Math.sqrt(9.81 * Math.max(0, K.number(depth))) * 3.6;
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:Q.progress(o.p || Q.build(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(Q.progress(q.p || Q.build(q.p))),
      skip:Q.progress(q.p || Q.build(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const source = o.mode !== 'shoaling';
    K.scope(ctx,O.heading,() => (H.heading(ctx, source ? 'Tsunami • displacing the water column' : 'Tsunami • faster deep, taller near shore', q)));
    const left = 75, right = 1205, sea = 325;
    K.box(ctx,{x:left,y:sea,w:right - left,h:270,fill:F.rgba(C.blue,0.5),radius:14,isolate:false,part:O.box});
    if (source) {
      K.path(ctx,{...O.path56,points:[[75, 535], [483, 535], [618, 511], [1205, 511], [1205, 603], [75, 603]]});
      K.scope(ctx,{...O.route,id:'fault'},() => (K.path(ctx,{points:[[471, 603], [618, 511]],stroke:F.rgba(H.color(o,'fault',C.coral),1),width:7,dash:[]})));
      K.path(ctx,{...O.path57,points:[[75, 535], [483, 535], [618, 511], [1205, 511]],dash:[]});
      const lift = 23, pts = [];
      for (let x = left; x <= right; x += 8) pts.push([x, sea - lift * Math.exp(-(((x - 615) / 130) ** 2))]);
      K.scope(ctx,{...O.route,id:'water'},() => (K.path(ctx,{points:pts,stroke:F.rgba(H.color(o,'water',C.blueLt),1),width:5,dash:[]})));
      K.scope(ctx,{...O.route,id:"flow"},() => (H.flow(ctx, [[615, 493], [615, 440], [615, 350]], Q.progress(q.p || Q.build(q.p)), q.t, C.tealLt, 4)));
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[550, 297], [360, 297], [230, 297]], Q.progress(q.p || Q.build(q.p)), { color: C.tealLt, width: 4 })));
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[680, 297], [845, 297], [1010, 297]], Q.progress(q.p || Q.build(q.p)), { color: C.tealLt, width: 4 })));
      K.scope(ctx,{...O.ref,id:"Seafloor shifts"},() => (H.call(ctx, q, { x: 557, y: 551, lx: 90, ly: 432, text: 'Seafloor shifts', sub: 'Vertical displacement', color: C.coral })));
      K.scope(ctx,{...O.ref,id:"Water column displaced"},() => (H.call(ctx, q, { x: 616, y: 312, lx: 710, ly: 142, text: 'Water column displaced', sub: 'Waves spread outward' })));
      K.scope(ctx,O.note,() => (H.note(ctx, ['Some large undersea earthquakes shift the seafloor vertically.',
        'Schematic snapshot • not every undersea earthquake makes a tsunami.'], q)));
    } else {
      const bottom = [[75, 584], [590, 584], [790, 530], [970, 440], [1130, 350], [1205, 317]];
      K.path(ctx,{...O.path56,points:bottom.concat([[1205, 605], [75, 605]])});
      K.path(ctx,{...O.path57,points:bottom,dash:[]});
      // Phase coordinate stretches in deep water and compresses on the shelf.
      // Equal increments in phase need progressively smaller distances rightward.
      const phaseAt = (x) => (x - 75) / 310 + 4 * Math.max(0, (x - 650) / 550) ** 2;
      const progress = Number.isFinite(o.travel) ? K.number(o.travel,O.n0) : F.mod(q.t * 0.12, 1);
      const centerPhase = F.lerp(0.8, 5.6, progress), pts = [];
      // Stop offshore: breaking, shoreline interaction and run-up are not modeled.
      for (let x = 75; x <= 1100; x += 4) {
        const near = F.clamp((x - 650) / 550), phase = phaseAt(x), envelope = Math.exp(-(((phase - centerPhase) / 1.05) ** 2));
        const height = F.lerp(9, 45, near ** 1.4);
        pts.push([x, sea - Math.cos((phase - centerPhase) * F.TAU) * envelope * height]);
      }
      K.path(ctx,{points:pts,stroke:F.rgba(C.blueLt,1),width:5,dash:[],part:O.line});
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[230, 394], [540, 394]], Q.progress(q.p || Q.build(q.p)), { color: H.color(o,'deep',C.tealLt), width: 5 })));
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[1000, 387], [1060, 387]], Q.progress(q.p || Q.build(q.p)), { color: H.color(o,'shallow',C.tealLt), width: 5 })));
      K.scope(ctx,{...O.ref,id:"Deep ocean"},() => (H.call(ctx, q, { x: 352, y: 326, lx: 95, ly: 143, text: 'Deep ocean', sub: '4,000 m → ~710 km/h' })));
      K.scope(ctx,{...O.ref,id:"Shallow water"},() => (H.call(ctx, q, { x: 1065, y: 326, lx: 770, ly: 143, text: 'Shallow water', sub: '10 m → ~36 km/h' })));
      K.scope(ctx,O.text,() => ((q.labels && H.text(ctx, 'c ≈ √(g × depth)', 100, 505, Q.progress(q.p || Q.build(q.p)), { color: C.textDim }))));
      K.scope(ctx,O.note,() => (H.note(ctx, ['Shoaling slows and shortens waves; height often increases.',
        'Exaggerated section • speed examples are calculated, not site depths.'], q)));
    }
    });
  }
  K.register('tsunami',{ draw, speed });
})();
