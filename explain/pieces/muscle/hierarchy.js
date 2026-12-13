/* EXPLAIN.muscleHierarchy.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     mode:'overview'|'zoom',level:0..4,shorten:0..1,highlight})
   level interpolates all four nested zooms; integer levels are stable views.
   highlight: muscle|fascicle|fibre|myofibril|sarcomere|actin|myosin|z.
   drawLevel(ctx,V,index,o) is an unlabelled reusable anatomical component,
   centred at local 0,0 in a 600x180 box. All sizes symbolic; human skeletal muscle.
   Shortening is filament sliding, not filament shrinking. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.muscleKit, K=EX.kit, P=EX.parts;
  const names = ['Muscle', 'Fascicle', 'Fibre', 'Myofibril', 'Sarcomere'];
  const ids = names.map(s => s.toLowerCase());
  function body(ctx, index, o) { return P.part(ctx, ['muscle','fascicle','fibre','myofibril','sarcomere'][index], 'region', () => {
    const hi = K.hot(o.highlight,{id:ids[index],arrays:'map'}), col = hi ? C.coral : C.teal;
    if (index === 0) {
      H.box(ctx, -300, -22, 600, 44, C.blueLt, 22);
      ctx.fillStyle = col; ctx.beginPath();
      F.spline(ctx, [[-260, 0], [-170, -62], [0, -90], [170, -62], [260, 0], [170, 62], [0, 90], [-170, 62]], true); ctx.fill();
      for (let i = -2; i <= 2; i++) H.line(ctx, [[-205, i * 17], [-90, i * 27], [90, i * 27], [205, i * 17]], C.tealLt, 5, 0.5);
    } else if (index === 1 || index === 2) {
      H.fibre(ctx, -280, 0, 560, index === 1 ? 160 : 120, { color: col, nuclei: index === 2 });
      if (index === 1) for (let j = -2; j <= 2; j++) H.fibre(ctx, -235, j * 25, 470, 18, { color: C.tealLt, nuclei: false });
      if (index === 2) for (let j = -1; j <= 1; j++) H.line(ctx, [[-220, j * 27], [220, j * 27]], C.tealDk, 12);
      // Cut end: circles represent fibres in a fascicle, myofibrils in a fibre.
      H.ellipse(ctx, 248, 0, 33, index === 1 ? 70 : 48, C.tealDk);
      for (let j = -2; j <= 2; j++) for (let k = -1; k <= 1; k++)
        if (Math.abs(j) + Math.abs(k) < 3) H.ellipse(ctx, 248 + k * 17, j * 19, 6, 7, C.tealLt);
    } else if (index === 3) {
      H.box(ctx, -300, -67, 600, 134, hi ? C.coral : C.tealDk, 24, hi ? 0.22 : 0.5);
      for (let j = 0; j < 3; j++) H.sarcomere(ctx, -285 + j * 190, 0, 190, 100, { t: K.number(o.t), highlight: o.highlight });
    } else {
      if (hi) H.box(ctx, -300, -90, 600, 180, C.coral, 24, 0.15);
      H.sarcomere(ctx, -285, 0, 570, 150, o);
    }
  }); }
  function drawLevel(ctx, V, index, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    P.leaf(ctx, "panel", 'group', () => (H.part(ctx, o.p, 0, 1, 0, 0, () => body(ctx, Math.round(F.clamp(K.number(index), 0, 4)), o))));
    });
  }
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t;
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'From muscle to sarcomere',p:P.progress(o.p)});
    K.text(ctx,{...H.subInk,text:'A hierarchy of nested structures',p:K.progress(o.p,{i:1,n:3})});
})));
    if (o.mode !== 'zoom') {
      const pos = [[225, 283, 0.47], [645, 283, 0.46], [1060, 283, 0.48], [870, 474, 0.58], [330, 474, 0.62]];
      pos.forEach((a, i) => { return P.part(ctx, ids[i], 'region', () => {
        H.part(ctx, p, i, 5, a[0], a[1], () => drawLevel(ctx, { ox: a[0], oy: a[1], s: a[2] }, i, Object.assign({}, o, { p: 1, alpha: 1 })));
        P.leaf(ctx, "label-names-i", 'label', () => (H.cardName(ctx, o, a[0], a[1] + (i < 3 ? -25 : 25), a[0] - 120, i < 3 ? 174 : 574,
          names[i], null, K.hot(o.highlight,{id:ids[i],arrays:'map'}) ? C.coral : C.tealLt, i, 5)));
      }); });
      [[[380, 283], [477, 283]], [[795, 283], [885, 283]], [[1100, 340], [1100, 393], [1000, 425]], [[665, 474], [560, 474]]]
        .forEach((pts, i) => P.part(ctx, ids[i] + '-to-' + ids[i + 1], 'edge', () => (F.arrow(ctx, pts, P.progress(F.stagger(p, i + 1, 5)), { color: C.blueLt, width: 3 }))));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['Fibre = one muscle cell; fascicle = a bundle of fibres.', 'Simplified cutaways and zoom steps; sizes are not to scale.']).slice(0,2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    } else {
      const level = F.clamp(K.number(o.level), 0, 4), lo = Math.floor(level), next = Math.min(4, lo + 1), u = level - lo;
      const innerOptions = Object.assign({}, o, { alpha: 1 });
      // Restrict the existing lens helper to the specimen area, preserving label lanes.
      ctx.save(); ctx.beginPath(); ctx.rect(48, 240, 1184, 280); ctx.clip();
      const base = { ox: 640, oy: 380, s: 1.35, cx: 0, cy: 0 };
      if (u === 0) drawLevel(ctx, base, lo, innerOptions);
      else {
        // FLAT.view centres on 640,360: keep local specimen y=20 in this portal.
        EX.zoom.portal(ctx, 1280, 720, u, {
          V0: F.view(0, -15, 1.35), V1: F.view(0, -4, 4),
          U0: F.view(0, -60, 0.35), U1: F.view(0, -15, 1.35), focusWorld: [0, 0],
          outer: (c, v) => drawLevel(c, v, lo, innerOptions),
          inner: (c, v) => { H.box(c, 48, 240, 1184, 280, C.navy, 0); drawLevel(c, v, next, innerOptions); }, ring: C.tealLt
        });
      }
      ctx.restore();
      if (o.labels !== false) {
        K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:names[lo] + (u > 0 ? '  →  ' + names[next] : ''),x:640,y:190,p:K.number(P.progress(p),{min:0,max:1}),align: 'center',size: 42})));
        if (lo === 4) {
          const q = K.number(o.shorten,{min:0,max:1}), left = 640 + (-285 + 570 * 0.125 * q) * 1.35;
          P.leaf(ctx, "label-z-disc", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:left,y:380,lx:65,ly:572,text:'Z-disc',sub:null,color:C.blueLt,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
          P.leaf(ctx, "label-actin-thin", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:428,y:326,lx:420,ly:572,text:'Actin (thin)',sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
          P.leaf(ctx, "label-myosin-thick", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:715,y:380,lx:865,ly:572,text:'Myosin (thick)',sub:null,color:C.blueLt,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
        } else P.leaf(ctx, "label-5-lo-next", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:640,y:380,lx:65,ly:572,text:names[u < 0.5 ? lo : next],sub:null,p:K.progress(o.p,{}),t:o.t,labels:o.labels}))));
      } else if (lo !== 4) {
        P.leaf(ctx, "label-5-lo-next", 'label', () => (H.cardName(ctx, o, 640, 380, 65, 572, names[u < 0.5 ? lo : next], null, C.tealLt)));
      }
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(lo === 4 ? ['Z-discs move closer; actin and myosin keep their lengths.', 'Simplified filament sliding; molecular sizes and motion enlarged.']
        : ['Muscle → fascicle → fibre → myofibril → sarcomere', 'Schematic zoom; each level is enlarged independently.']).slice(0,2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    }
    });
  }
  K.register('muscleHierarchy',{draw,drawLevel,names: names.slice()});
P.attach(window.EXPLAIN.muscleHierarchy, 'muscleHierarchy', 3, ['drawLevel']);
})();
