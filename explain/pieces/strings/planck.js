/* EXPLAIN.stringsPlanck.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   Planck scales derived from hbar,G,c (non-reduced Planck energy), not a proven
   smallest length or measured failure boundary. Parts: title, relativity/grid,
   quantum/wave, question, length, time, energy, note, limit.
   t animates a schematic wave; no quantum spacetime simulation. .constants()
   returns lengthM,timeS,energyGeV from the stated SI values. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  function constants() {
    const hbar = 1.054571817e-34, G = 6.67430e-11, c = 299792458, e = 1.602176634e-19;
    return { lengthM: Math.sqrt(hbar * G / c ** 3), timeS: Math.sqrt(hbar * G / c ** 5),
      energyGeV: Math.sqrt(hbar * c ** 5 / G) / (e * 1e9) };
  }
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      K.title(ctx, s, 'Where quantum gravity matters', 'The Planck scale: a theoretical guide, not a measured cutoff');
      K.part(ctx, s, 'relativity', 'card', q => {
        K.box(ctx, q, 56, 149, 550, 222);
        K.content(ctx, q, 'heading', 'General relativity', 80, 196, { size: 40 });
        K.part(ctx, q, 'grid', 'region', r => {
          for (let j = 0; j < 4; j++) {
            const pts = Array.from({ length: 41 }, (_, i) => [90 + i * 12, 222 + j * 23 + 27 * Math.exp(-(((i - 20) / 7) ** 2))]);
            K.line(ctx, r, pts, C.teal, 3);
          }
        });
        K.content(ctx, q, 'description', s.labels === false ? 'Dynamical geometry' : 'Dynamical geometry (sketch)', 80, 349);
      });
      K.part(ctx, s, 'quantum', 'card', q => {
        K.box(ctx, q, 674, 149, 550, 222);
        K.content(ctx, q, 'heading', 'Quantum field theory', 698, 196, { size: 40 });
        K.part(ctx, q, 'wave', 'region', r => {
          const pts = Array.from({ length: 81 }, (_, i) => [712 + i * 6, 268 + 37 * Math.sin(i / 80 * F.TAU * 3 - s.t * 2) * Math.sin(i / 80 * Math.PI)]);
          K.line(ctx, r, pts, C.amber, 4);
        });
        K.content(ctx, q, 'description', s.labels === false ? 'Quantum fields' : 'Quantum fields (sketch)', 698, 349);
      });
      K.lines(ctx, s, 'question', ['Near Planck energies, the low-energy expansion fails.',
        'A quantum description of spacetime is then needed.'], 56, 420, { leading: 45 });
      [['length', 'Planck length', '≈ 1.62 × 10⁻³⁵ m'], ['time', 'Planck time', '≈ 5.39 × 10⁻⁴⁴ s'],
        ['energy', 'Planck energy', '≈ 1.22 × 10¹⁹ GeV']].forEach(([id, title, value], i) =>
        K.part(ctx, s, id, 'card', q => {
          const x = 56 + i * 400;
          K.box(ctx, q, x, 492, 374, 112, C.tealDk);
          K.content(ctx, q, 'name', title, x + 18, 536);
          K.content(ctx, q, 'value', value, x + 18, 584, { color: C.amberCore });
        }, i, 3));
      K.note(ctx, s, 'Low-energy gravity works as an effective quantum theory.', 649);
      K.label(ctx, s, 'limit', 'Planck length is not a proven smallest length.', 56, 695,
        { color: C.textDim, weight: 400 });
    });
  }
  H.register('stringsPlanck', { draw, constants });
})();
