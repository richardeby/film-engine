/* EXPLAIN.directImaging.draw(ctx,V,{p,t,alpha,labels,highlight,suppress})
   suppress 0..1 (default 1): remove stellar glare with a symbolic occulting
   mask; not a coronagraph optical simulation. Highlights mask, planet.
   This generic glare/suppression diagram can be used for other faint targets. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const k = K.number(o.suppress,O.n0), q = K.progress(o.p || bd(o.p),{...O.progress,i:1,n:2});
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Finding planets: direct imaging', 'Rare • a faint planet beside a much brighter star')));
    H.item(ctx, o, 0, 2, 400, 357, () => {
      K.marker(ctx,{x:0,y:0,rx:208,fill:null,isolate:false,stroke:F.rgba(C.blueLt,0.18),width:2,part:{...O.ref,id:"orbit"}});
      K.marker(ctx,{x:182,y:-95,rx:10,fill:F.rgba(C.tealLt,1),isolate:false,part:{...O.ref,id:"planet"}});
      K.scope(ctx,{...O.mark,id:"glow"},() => (F.glow(ctx, 0, 0, 300, C.amberCore, 0.95 * (1 - k) + 0.025)));
      K.scope(ctx,O.star,() => (H.star(ctx, 0, 0, 47, C.amberCore, o.t)));
      if (k > 0) { K.marker(ctx,{x:0,y:0,rx:68 * F.ease.out(k),fill:F.rgba(C.ink,1),isolate:false,part:{...O.ref,id:"star"}}); K.marker(ctx,{x:0,y:0,rx:68,fill:null,isolate:false,stroke:F.rgba(C.blueLt,k * 0.65),part:{...O.ref,id:"mask-edge"}}); }
      if (H.hot(o,'planet')) K.marker(ctx,{x:182,y:-95,rx:20,fill:null,isolate:false,stroke:F.rgba(C.coral,1),part:O.ring});
    });
    K.scope(ctx,{...O.ref,id:'planet'},() => (H.callout(ctx, o, 'planet', 582, 262, 760, 225, 'Planet light', 'Separated from the star')));
    K.scope(ctx,{...O.ref,id:'mask'},() => (H.callout(ctx, o, 'mask', 400, 357, 760, 425, 'Suppress starlight', 'Symbolic coronagraph mask')));
    K.scope(ctx,{...O.label,id:"Favours wide, bright planets"},() => (H.label(ctx, o, 'Favours wide, bright planets', 640, 603, { align: 'center', i: 1, n: 2 })));
    if (q > 0) K.scope(ctx,{...O.mark,id:"ring"},() => (F.ring(ctx, 582, 262, 12, 23, F.mod(o.t * 0.2, 1), C.tealLt, 2, 0.4 * q)));
    K.scope(ctx,{...O.label,id:"Schematic contrast; residual glare and optics omitted."},() => (H.note(ctx, o, 'Schematic contrast; residual glare and optics omitted.')));
    });
  }
  K.register('directImaging',{ draw });
})();
