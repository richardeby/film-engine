/* EXPLAIN.stringsForces.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'strengths'|'carriers',parts,only,except}). Default strengths.
   Dimensionless coupling estimates at E=1 GeV, NOT universal force ratios.
   Strong order-one; EM low-energy alpha rounded; weak G_F E^2; gravity
   (E/E_P)^2, natural units. Log marker positions encode these estimates.
   Parts: title, axis, strong/electromagnetic/weak/gravity (name, value,
   marker OR mediator, role), note, convention. t only pulses emphasis.
   .data lists the fixed illustrative entries; no string theory is asserted. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  const data = [
    { id: 'strong', name: 'Strong', value: 1, text: 'order 1', mediator: 'Gluons', role: 'Bind quarks', color: C.teal },
    { id: 'electromagnetic', name: 'Electromagnetic', value: 1 / 137.036, text: '≈ 7 × 10⁻³', mediator: 'Photon', role: 'Electric charge', color: C.blue },
    { id: 'weak', name: 'Weak', value: 1.1663787e-5, text: '≈ 1 × 10⁻⁵', mediator: 'W⁺, W⁻, Z', role: 'Beta decay', color: C.teal },
    { id: 'gravity', name: 'Gravity', value: 6.7088e-39, text: '≈ 7 × 10⁻³⁹', mediator: 'Graviton?', role: 'Not observed', color: C.blue }
  ];
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const carriers = o.mode === 'carriers';
      K.title(ctx, s, 'The four fundamental interactions', carriers ?
        'Known quantum mediators; a graviton remains hypothetical' : 'Coupling measures at E ≈ 1 GeV; logarithmic scale');
      if (!carriers) K.part(ctx, s, 'axis', 'axis', q => {
        K.line(ctx, q, [[785, 184], [1205, 184]], C.blueLt, 2);
        [-40, -20, 0].forEach((e, i) => {
          const x = 785 + (e + 40) / 40 * 420;
          K.line(ctx, q, [[x, 174], [x, 563]], C.dusk, 2);
          K.content(ctx, q, 'tick-' + i, ['10⁻⁴⁰', '10⁻²⁰', '1'][i], x, 166, { align: 'center' });
        });
      });
      data.forEach((d, i) => K.part(ctx, s, d.id, 'row', q => {
        const y = 239 + i * 99;
        K.box(ctx, q, 52, y - 42, 700, 78, C.indigo);
        K.content(ctx, q, 'name', d.name, 72, y + 9, { color: C.text });
        if (carriers) {
          K.content(ctx, q, 'mediator', d.mediator, 462, y + 9, { color: C.tealLt });
          (d.id==='gravity'?K.label:K.content)(ctx, q, 'role', d.role, 825, y + 9, { color: C.textDim });
        } else {
          K.content(ctx, q, 'value', d.text, 715, y + 9, { align: 'right', color: C.tealLt });
          K.part(ctx, q, 'marker', 'mark', r => {
            const x = 785 + (Math.log10(d.value) + 40) / 40 * 420;
            K.line(ctx, r, [[785, y], [1205, y]], C.dusk, 2);
            K.dot(ctx, r, x, y, 10 + 2 * r.hot * Math.sin(s.t * 3), d.color);
          });
        }
      }, i, 4));
      K.note(ctx, s, carriers ? 'Gravity couples to energy and momentum, including mass.' : 'Strength depends on energy, particles and process.', 613);
      K.label(ctx, s, 'convention', carriers ? 'The Standard Model includes the first three interactions.' :
        'Different coupling conventions; these are not force ratios.', 56, 674, { color: C.textDim, weight: 400 });
    });
  }
  H.register('stringsForces', { draw, data });
})();
