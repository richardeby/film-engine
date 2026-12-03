/* EXPLAIN.planetTypes.draw(ctx,V,{p,t,alpha,labels,highlight,group,planets})
   group 'small' (default) or 'large'. planets: up to 3 {id,label,radius,
   kind:'rocky'|'gas'|'ice',detail}; radius in Earth radii, .1..20.
   Shared linear radius scale WITHIN each panel; Earth reference included.
   Example sizes, not class boundaries. Highlight: planet id. Surface motifs
   are symbolic, NOT observed exoplanet maps. drawBody(ctx,x,y,r,kind,t,hot)
   is separately reusable with any radius in local px. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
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
  function drawBody(ctx, x, y, r, kind, t = 0, hot = false) { return H.scope(ctx, "body", 'region', () => {
    if (!(Number.isFinite(r) && r > 0)) return;
    const color = kind === 'rocky' ? C.teal : kind === 'ice' ? C.blue : C.amber;
    ctx.save(); ctx.translate(x, y); H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, r, color)));
    ctx.beginPath(); ctx.arc(0, 0, r, 0, F.TAU); ctx.clip();
    if (kind === 'rocky') {
      const rnd = F.rng(60);
      for (let j = 0; j < 11; j++) { H.scope(ctx, "particle-" + j, 'region', () => {
        const ax = (rnd() - 0.5) * r * 1.6, ay = (rnd() - 0.5) * r * 1.6, ar = r * (0.06 + rnd() * 0.18);
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, ax, ay, ar, j % 2 ? C.tealDk : C.tealLt, 0.75)));
      }); }
    } else {
      for (let j = -3; j <= 3; j++) { H.scope(ctx, "detail-" + j, 'region', () => {
        const yy = j * r * 0.24;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[-r, yy], [0, yy + Math.sin(t * 0.3 + j) * r * 0.025], [r, yy]],
          kind === 'ice' ? C.blueLt : (j % 2 ? C.amberCore : C.coral), r * 0.095, 0.5)));
      }); }
    }
    H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, r * 0.6, r * 0.15, r * 0.98, C.ink, 0.12))); ctx.restore();
    if (hot) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, x, y, r + 9, C.coral, 0.9)));
  }); }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const list = Array.isArray(o.planets) && o.planets.length ? o.planets.slice(0, 3) : o.group === 'large' ? LARGE : SMALL;
    const planets = list.map(d => Object.assign({}, d || {}, { radius: F.clamp(H.num(d && d.radius, 1), 0.1, 20) }));
    const px = Math.min(34, 108 / Math.max(...planets.map(d => d.radius)));
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Planet types: example sizes', 'Radii in Earth radii • same diameter scale within this panel')));
    planets.forEach((d, i) => { return H.scope(ctx, d.id, 'region', () => {
      const x = 240 + i * 400, r = d.radius * px;
      H.scope(ctx, "planet", 'region', () => (H.item(ctx, o, i, planets.length, x, 330, () => drawBody(ctx, 0, 0, r, d.kind, o.t, H.hot(o, d.id)))));
      H.reference(ctx, d.id, 'label', () => (H.nameCall(ctx, o, d.id, x, 330 - r, x - 130, 180, d.label || 'Example planet', undefined, 'right', i, planets.length)));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, H.number(d.radius) + ' × Earth', x, 490, { align: 'center', color: C.tealLt, i, n: planets.length })));
      H.leaf(ctx, "label", 'label', () => (H.label(ctx, o, d.detail || 'Illustrative radius', x, 542, { align: 'center', i, n: planets.length })));
    }); });
    H.scope(ctx, "Earth-reference", 'region', () => (H.item(ctx, o, 2, 3, 530, 614, () => drawBody(ctx, 0, 0, px, 'rocky', o.t))));
    H.leaf(ctx, "Earth reference", 'label', () => (H.label(ctx, o, 'Earth reference', 590, 626)));
    H.leaf(ctx, "Types overlap; size ≠ composition. Surface details symbolic.", 'label', () => (H.note(ctx, o, 'Types overlap; size ≠ composition. Surface details symbolic.')));
    ctx.restore();
  }
  EX.planetTypes = { draw, drawBody, SMALL, LARGE }; EX.parts.attach(EX.planetTypes, "planetTypes"); EX.pieces.planetTypes = EX.planetTypes;
})();
