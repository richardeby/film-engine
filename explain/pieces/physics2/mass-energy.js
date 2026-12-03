/* EXPLAIN.massEnergy.draw(ctx,V,{p,t,alpha,labels,highlight:{mass,energy},
     massKg:.001 [1e-12,1e6]}). model(o) gives rest energy in J and kWh.
   Shows equivalent quantities, not a device that converts matter to energy.
   Energy bars are symbolic; values use exact SI c = 299792458 m/s. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C, c = 299792458;
  const model = (o = {}) => { const massKg = H.bound(o.massKg, 0.001, 1e-12, 1e6); return { massKg, joules: massKg * c * c, kWh: massKg * c * c / 3600000 }; };
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o);
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Mass and rest energy', 'E₀ = mc²   •   c = 299,792,458 m/s')));
    H.scope(ctx, "mass", 'region', () => (H.part(ctx, s, 0, 4, () => {
      H.reference(ctx, 'mass', 'region', () => (H.box(ctx, 155, 260, 220, 170, H.accent(s, 'mass', C.teal), 35)));
      for (let i = 0; i < 25; i++) H.scope(ctx, "particle-" + i, 'region', () => (H.dot(ctx, 185 + (i % 5) * 40, 290 + Math.floor(i / 5) * 28, 4, C.tealLt)));
    })));
    H.leaf(ctx, "≡", 'label', () => (H.content(ctx, s, '≡', 575, 365, { size: 76 })));
    H.scope(ctx, "energy", 'region', () => (H.part(ctx, s, 1, 4, () => {
      for (let i = 0; i < 5; i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const y = 270 + i * 33;
        H.reference(ctx, 'energy', 'region', () => (H.box(ctx, 820, y, 280, 18, H.accent(s, 'energy', C.amber), 9)));
        H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 820 + 280 * F.mod(s.t * 0.15 + i / 5, 1), y + 9, 30, C.amber, 0.2)));
      }); }
    })));
    H.reference(ctx, "call", 'label', () => (H.call(ctx, s, m.massKg === 0.001 ? '1 g = 0.001 kg' : 'mass: ' + m.massKg.toExponential(2) + ' kg', 265, 350, 65, 490)));
    H.reference(ctx, "rest energy", 'label', () => (H.call(ctx, s, 'rest energy', 960, 350, 800, 490)));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, s, 'E₀ = ' + m.joules.toExponential(3) + ' J', 65, 585, { size: 42 })));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, s, '≈ ' + m.kWh.toExponential(3) + ' kWh', 750, 585)));
    H.leaf(ctx, "Equivalent energy; ordinary reactions release only a fraction.", 'label', () => (H.note(ctx, s, 'Equivalent energy; ordinary reactions release only a fraction.')));
    ctx.restore();
  }
  H.register('massEnergy', { draw, model, c });
})();
