/* EXPLAIN.radialVelocity.draw(ctx,V,{p,t,alpha,labels,highlight,phase})
   phase default mod(t/8,1); observer BELOW the top-view orbit schematic,
   lying in its plane (the orbit is therefore edge-on to that observer).
   state(phase) -> starX,starY,planetX,planetY,vr (positive = receding).
   Displacements and spectral shifts exaggerated; circular orbit. Highlight
   star, planet, barycentre, spectrum. Spectrum is a generic absorption line. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function state(phase) {
    const a = K.number(phase) * F.TAU;
    return { starX: 35 * Math.cos(a), starY: 35 * Math.sin(a),
      planetX: -210 * Math.cos(a), planetY: -210 * Math.sin(a), vr: -Math.cos(a) };
  }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const phase = K.number(o.phase,{fallback:F.mod(o.t / 8, 1),min:0,max:1}), s = state(phase), toward = s.vr < -0.001;
    const col = toward ? C.blueLt : s.vr > 0.001 ? C.coral : C.text;
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Finding planets: radial velocity', 'Star and planet orbit their shared centre of mass')));
    H.item(ctx, o, 0, 3, 350, 337, () => {
      // The orbit is seen from above; the observer lies below in its plane.
      // Stellar orbital radius is exaggerated independently of the planet's.
      K.marker(ctx,{x:0,y:0,rx:210,fill:null,isolate:false,stroke:F.rgba(C.blueLt,0.22),width:2,part:O.ring}); K.marker(ctx,{x:0,y:0,rx:35,fill:null,isolate:false,stroke:F.rgba(C.blueLt,0.35),width:2,part:O.ring});
      K.path(ctx,{...O.path38,points:[[-10, 0], [10, 0]]}); K.path(ctx,{...O.path38,points:[[0, -10], [0, 10]]});
      K.scope(ctx,{...O.ref,id:'star'},() => (H.star(ctx, s.starX, s.starY, 24, C.amber, o.t, H.hot(o,'star'))));
      K.marker(ctx,{x:s.planetX,y:s.planetY,rx:12,fill:F.rgba(C.tealLt,1),isolate:false,part:O.circle});
      if (H.hot(o,'planet')) K.marker(ctx,{x:s.planetX,y:s.planetY,rx:20,fill:null,isolate:false,stroke:F.rgba(C.coral,1),part:O.ring});
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[s.starX, s.starY], [s.starX - 48 * Math.sin(phase * F.TAU), s.starY + 48 * Math.cos(phase * F.TAU)]],
        1, { color: col, width: 3 })));
    });
    K.scope(ctx,{...O.ref,id:'barycentre'},() => (H.callout(ctx, o, 'barycentre', 350, 337, 70, 185, 'Shared centre')));
    K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[350, 555], [350, 575]], F.ease.out(pr(o.p || bd(o.p))), { color: C.tealLt })));
    K.scope(ctx,{...O.label,id:"Observer below ↓"},() => (H.label(ctx, o, 'Observer below ↓', 350, 648, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Top view of orbit"},() => (H.label(ctx, o, 'Top view of orbit', 350, 610, { align: 'center', color: C.textDim })));
    K.scope(ctx,{...O.label,id:"Absorption line"},() => (H.label(ctx, o, 'Absorption line', 900, 186, { align: 'center' })));
    K.scope(ctx,{...O.region,id:"spectrum"},() => (H.item(ctx, o, 1, 3, 0, 0, () => {
      K.box(ctx,{x:650,y:218,w:550,h:104,fill:F.rgba(C.textDim,1),radius:22,isolate:false,part:O.box});
      const rest = 925, shifted = rest + s.vr * 95;
      K.path(ctx,{points:[[rest, 211], [rest, 330]],stroke:F.rgba(C.tealDk,0.8),width:2,part:O.line});
      K.path(ctx,{points:[[shifted, 229], [shifted, 310]],stroke:F.rgba(C.ink,1),width:12,part:O.line});
      K.scope(ctx,{...O.route,id:'spectrum'},() => (K.path(ctx,{points:[[shifted - 12, 333], [shifted + 12, 333]],stroke:F.rgba(H.hot(o,'spectrum') ? C.coral : col,1),width:4})));
    })));
    K.scope(ctx,{...O.label,id:"Shorter λ"},() => (H.content(ctx, o, 'Shorter λ', 650, 372, { color: C.blueLt })));
    K.scope(ctx,{...O.label,id:"Longer λ"},() => (H.content(ctx, o, 'Longer λ', 1200, 372, { align: 'right', color: C.coral })));
    K.scope(ctx,O.partlabel5,() => (H.label(ctx, o, toward ? 'Toward us → blueshift' : s.vr > 0.001 ? 'Away from us → redshift' : 'No radial shift at this instant',
      925, 438, { align: 'center', color: col })));
    const pts = Array.from({ length: 161 }, (_, i) => [i / 160, state(i / 160).vr]);
    const map = K.scope(ctx,{...O.shape,id:"chart"},() => (H.chart(ctx, pts, [695, 485, 460, 100], [0, 1, -1.2, 1.2], C.tealLt, K.progress(o.p || bd(o.p),{...O.progress,i:2,n:3}))));
    K.scope(ctx,O.line,() => (K.path(ctx,{points:[map(0, 0), map(1, 0)],stroke:F.rgba(C.blueLt,0.4 * pr(o.p || bd(o.p))),width:1})));
    const xy = map(phase, s.vr); K.scope(ctx,O.circle,() => (K.marker(ctx,{x:xy[0],y:xy[1],rx:7 * F.ease.out(pr(o.p || bd(o.p))),fill:F.rgba(col,1),isolate:false})));
    K.scope(ctx,{...O.label,id:"Radial velocity vs time"},() => (H.content(ctx, o, 'Radial velocity vs time', 925, 641, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Wobble and shift exaggerated. Thin line: rest wavelength."},() => (H.note(ctx, o, 'Wobble and shift exaggerated. Thin line: rest wavelength.')));
    });
  }
  K.register('radialVelocity',{ draw, state });
})();
