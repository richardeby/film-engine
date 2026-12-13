/* EXPLAIN.planetTypes.draw(ctx,V,{p,t,alpha,labels,highlight,group,planets})
   group 'small' (default) or 'large'. planets: up to 3 {id,label,radius,
   kind:'rocky'|'gas'|'ice',detail}; radius in Earth radii, .1..20.
   Shared linear radius scale WITHIN each panel; Earth reference included.
   Example sizes, not class boundaries. Highlight: planet id. Surface motifs
   are symbolic, NOT observed exoplanet maps. drawBody(ctx,x,y,r,kind,t,hot)
   is separately reusable with any radius in local px. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const SMALL = [
    { id: 'rocky', label: 'Rocky', radius: 1, kind: 'rocky', detail: 'Earth-sized example' },
    { id: 'superEarth', label: 'Super-Earth', radius: 1.5, kind: 'rocky', detail: 'Composition can vary' },
    { id: 'miniNeptune', label: 'Mini-Neptune', radius: 2.5, kind: 'gas', detail: 'Gas-rich example' },
  ];
  const LARGE = [
    { id: 'gasGiant', label: 'Gas giant', radius: 11.2, kind: 'gas', detail: 'Jupiter-sized example' },
    { id: 'iceGiant', label: 'Ice giant', radius: 3.9, kind: 'ice', detail: 'Neptune-sized example' },
    { id: 'hotJupiter', label: 'Hot Jupiter', radius: 11.2, kind: 'gas', detail: 'Gas giant, close orbit' },
  ];
  function drawBody(ctx, x, y, r, kind, t = 0, hot = false) { return K.scope(ctx,{...O.region,id:"body"},() => {
    if (!(Number.isFinite(r) && r > 0)) return;
    const color = kind === 'rocky' ? C.teal : kind === 'ice' ? C.blue : C.amber;
    ctx.save(); ctx.translate(x, y); K.marker(ctx,{x:0,y:0,rx:r,fill:F.rgba(color,1),isolate:false,part:O.circle});
    ctx.beginPath(); ctx.arc(0, 0, r, 0, F.TAU); ctx.clip();
    if (kind === 'rocky') {
      const rnd = F.rng(60);
      for (let j = 0; j < 11; j++) { K.scope(ctx,{...O.region,id:"particle-" + j},() => {
        const ax = (rnd() - 0.5) * r * 1.6, ay = (rnd() - 0.5) * r * 1.6, ar = r * (0.06 + rnd() * 0.18);
        K.marker(ctx,{x:ax,y:ay,rx:ar,fill:F.rgba(j % 2 ? C.tealDk : C.tealLt,0.75),isolate:false,part:O.circle});
      }); }
    } else {
      for (let j = -3; j <= 3; j++) { K.scope(ctx,{...O.region,id:"detail-" + j},() => {
        const yy = j * r * 0.24;
        K.path(ctx,{points:[[-r, yy], [0, yy + Math.sin(t * 0.3 + j) * r * 0.025], [r, yy]],stroke:F.rgba(kind === 'ice' ? C.blueLt : (j % 2 ? C.amberCore : C.coral),0.5),width:r * 0.095,part:O.line});
      }); }
    }
    K.marker(ctx,{x:r * 0.6,y:r * 0.15,rx:r * 0.98,fill:F.rgba(C.ink,0.12),isolate:false,part:O.circle}); ctx.restore();
    if (hot) K.marker(ctx,{x,y,rx:r + 9,fill:null,isolate:false,stroke:F.rgba(C.coral,0.9),part:O.ring});
  }); }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const list = Array.isArray(o.planets) && o.planets.length ? o.planets.slice(0, 3) : o.group === 'large' ? LARGE : SMALL;
    const planets = list.map(d => Object.assign({}, d || {}, { radius: F.clamp(K.number(d && d.radius,{fallback:1}), 0.1, 20) }));
    const px = Math.min(34, 108 / Math.max(...planets.map(d => d.radius)));
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Planet types: example sizes', 'Radii in Earth radii • same diameter scale within this panel')));
    planets.forEach((d, i) => { return K.scope(ctx,{...O.region,id:d.id},() => {
      const x = 240 + i * 400, r = d.radius * px;
      K.scope(ctx,{...O.region,id:"planet"},() => (H.item(ctx, o, i, planets.length, x, 330, () => drawBody(ctx, 0, 0, r, d.kind, o.t, H.hot(o,d.id)))));
      K.scope(ctx,{...O.ref,id:d.id},() => (H.nameCall(ctx, o, d.id, x, 330 - r, x - 130, 180, d.label || 'Example planet', undefined, 'right', i, planets.length)));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, H.number(d.radius) + ' × Earth', x, 490, { align: 'center', color: C.tealLt, i, n: planets.length })));
      K.scope(ctx,O.partlabel5,() => (H.label(ctx, o, d.detail || 'Illustrative radius', x, 542, { align: 'center', i, n: planets.length })));
    }); });
    K.scope(ctx,{...O.region,id:"Earth-reference"},() => (H.item(ctx, o, 2, 3, 530, 614, () => drawBody(ctx, 0, 0, px, 'rocky', o.t))));
    K.scope(ctx,{...O.label,id:"Earth reference"},() => (H.label(ctx, o, 'Earth reference', 590, 626)));
    K.scope(ctx,{...O.label,id:"Types overlap; size ≠ composition. Surface details symbolic."},() => (H.note(ctx, o, 'Types overlap; size ≠ composition. Surface details symbolic.')));
    });
  }
  K.register('planetTypes',{ draw, drawBody, SMALL, LARGE });
})();
