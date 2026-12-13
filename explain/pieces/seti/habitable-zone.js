/* EXPLAIN.habitableZone.draw(ctx,V,{p,t,alpha,labels,highlight,stars})
   stars: up to 3 {id,label,luminosity,color} (L in Suns); default illustrative
   cool M / Sun-like G / hot A main-sequence examples. Highlight: star id.
   zone(L,{innerFlux:1.1,outerFlux:.35}) -> [innerAU,outerAU].
   Fixed solar-relative flux bounds, NOT a stellar-spectrum climate model.
   Fixed 0..6 AU display; custom out-of-range bands are clipped and flagged. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const STARS = [
    { id: 'M', label: 'Cool M star', luminosity: 0.04, color: C.coral },
    { id: 'G', label: 'Sun-like G star', luminosity: 1, color: C.amberCore },
    { id: 'A', label: 'Hot A star', luminosity: 9, color: C.blueLt },
  ];
  function zone(L, limits = {}) {
    const inner = Math.max(1e-9, K.number(limits.innerFlux,{fallback:1.1}));
    const outer = F.clamp(K.number(limits.outerFlux,{fallback:0.35}), 1e-10, inner);
    L = Math.max(0, K.number(L,{fallback:1})); return [Math.sqrt(L / inner), Math.sqrt(L / outer)];
  }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:1},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const time=16*K.unit(input.p);
    const stars = Array.isArray(o.stars) && o.stars.length ? o.stars.slice(0, 3) : STARS;
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'The habitable zone', 'Main-sequence examples • possible surface liquid water')));
    stars.forEach((raw, i) => { return K.scope(ctx,{...O.region,id:raw.id},() => {
      const d = raw || {}, L = Math.max(0, K.number(d.luminosity,{fallback:1})), z = zone(L), y = 220 + i * 150;
      K.scope(ctx,{...O.region,id:"star-system"},() => (H.item(ctx, o, i, stars.length, 0, y, () => {
        K.path(ctx,{points:[[400, 0], [1180, 0]],stroke:F.rgba(C.blueLt,0.45),width:2,part:O.line});
        for (let a = 0; a <= 6; a++) K.path(ctx,{points:[[400 + a * 130, -7], [400 + a * 130, 7]],stroke:F.rgba(C.blueLt,0.6),width:2,part:{...O.region,id:"detail-" + a}});
        const x0 = 400 + Math.min(6, z[0]) * 130, x1 = 400 + Math.min(6, z[1]) * 130;
        const start=1.2+i*4.4,arrival=start+3.5;
        const progress=F.smooth(F.seg(time,start+1.4,arrival));
        // The complete zone silhouette is present immediately; the arriving
        // luminosity sample fills its already labelled distance interval.
        if (x1 > x0) {
          const color=H.hot(o,d.id)?C.coral:C.teal;
          K.box(ctx,{x:x0,y:-27,w:x1-x0,h:54,fill:F.rgba(color,progress===1?.65:.14),radius:22,isolate:false});
          if(progress>0&&progress<1) Q.unowned(ctx,()=>{
            ctx.save();ctx.beginPath();ctx.rect(x0,-27,(x1-x0)*progress,54);ctx.clip();
            K.box(ctx,{x:x0,y:-27,w:x1-x0,h:54,fill:F.rgba(color,.65),radius:22});ctx.restore();
          });
        }
        EX.motion.mover(ctx,time,{start,end:start+1.4,path:[[400,0],[x0,0]]});
        EX.motion.mover(ctx,time,{start:start+1.4,end:arrival,path:[[x0,0],[x1,0]]});
        EX.motion.arrival(ctx,F.seg(time,arrival,arrival+.7),[x0,-27,Math.max(12,x1-x0),54]);
        H.star(ctx, 400, 0, 24, d.color || C.amberCore, 16, H.hot(o,d.id));
      })));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, d.label || 'Example star', 48, y - 10, { i, n: stars.length })));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, H.number(L) + ' × Sun light', 48, y + 38, { color: C.textDim, i, n: stars.length })));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, z[0].toFixed(2) + '–' + z[1].toFixed(2) + ' AU' + (o.labels && z[1] > 6 ? ' (clipped)' : ''),
        1180, y - 45, { align: 'right', color: C.tealLt, i, n: stars.length })));
    }); });
    if (!o.stars) {
      const z = zone(1);
      K.scope(ctx,{...O.ref,id:'G'},() => (H.callout(ctx, o, 'G', 400 + (z[0] + z[1]) * 65, 370, 665, 280, 'Liquid-water zone')));
    }
    for (let a = 0; a <= 6; a++) K.scope(ctx,{...O.region,id:"ring-" + a},() => (H.content(ctx, o, String(a), 400 + a * 130, 590, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Distance from star (AU) • same linear scale"},() => (H.content(ctx, o, o.labels ? 'Distance from star (AU) • same linear scale' : 'Distance from star (AU)', 790, 640, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Flux model only; needs suitable air. Star sizes symbolic."},() => (H.note(ctx, o, 'Flux model only; needs suitable air. Star sizes symbolic.')));
    });
  }
  K.register('habitableZone',{ draw, zone, STARS });
})();
