/* EXPLAIN.energyLevels.draw(ctx,V,{p,t,alpha,labels,highlight:{transition},
     mode:'levels'|'spectrum', upper:3 [3,6], phase:0..1 optional}). Hydrogen
   Balmer emission n=3..6 -> 2, reduced-mass Bohr model, vacuum wavelengths.
   transition(n) -> {upper,lower,energyEV,wavelengthNm}; energy(n) -> eV.
   Level layout expanded, spectrum positions linear. Colors use kit tokens,
   NOT the actual spectral colors. phase drives a schematic emitted photon. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const RH = 10967758.340, hcEVm = 1.2398419843320026e-6;
  const energy = (n) => -hcEVm * RH / Math.pow(Math.round(H.bound(n, 2, 1, 100)), 2);
  function transition(n = 3) {
    const upper = Math.round(H.bound(n, 3, 3, 6)), lower = 2;
    const waveNumber = RH * (1 / 4 - 1 / (upper * upper));
    return { upper, lower, energyEV: hcEVm * waveNumber, wavelengthNm: 1e9 / waveNumber };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), tr = transition(o.upper), spec = o.mode === 'spectrum';
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, spec ? 'Hydrogen: the Balmer spectrum' : 'Hydrogen: quantised energy levels', 'Photon energy: Eγ = Eupper − Elower = hf = hc/λ')));
    if (spec) {
      const x = (nm) => 150 + (nm - 400) * 3.2;
      H.scope(ctx, "spectrum-axis", 'region', () => (H.part(ctx, s, 0, 5, () => {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 140, 240, 990, 240, C.ink, 20)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[150, 500], [1110, 500]], C.blueLt, 3)));
      })));
      for (let n = 3; n <= 6; n++) { H.scope(ctx, "level-" + n, 'region', () => {
        const a = transition(n), xx = x(a.wavelengthNm), i = n - 3;
        H.scope(ctx, "spectral-line", 'region', () => (H.part(ctx, s, i, 5, () => {
          H.reference(ctx, 'transition', 'edge', () => (H.line(ctx, [[xx, 260], [xx, 460]], n === tr.upper ? H.accent(s, 'transition', C.coral) : C.amber, 6)));
          H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, xx, 360, 40, C.amber, 0.16 + 0.03 * Math.sin(s.t * 2 + n))));
        })));
        // Alternating label lanes prevent the close 410/434 nm pair colliding.
        const lx = [950, 540, 295, 75][i], ly = [570, 570, 195, 570][i];
        H.reference(ctx, "call", 'label', () => (H.call(ctx, s, H.fixed(a.wavelengthNm, 1) + ' nm', xx, ly < 250 ? 260 : 460, lx, ly)));
      }); }
      H.leaf(ctx, "Vacuum wavelengths; colors and line brightness are symbolic.", 'label', () => (H.note(ctx, s, 'Vacuum wavelengths; colors and line brightness are symbolic.')));
    } else {
      const y = (n) => 500 - (n - 2) * 73;
      for (let n = 2; n <= 6; n++) H.scope(ctx, "level-" + n, 'region', () => (H.part(ctx, s, n - 2, 5, () => {
        H.reference(ctx, 'transition', 'edge', () => (H.line(ctx, [[340, y(n)], [680, y(n)]], n === tr.upper ? H.accent(s, 'transition', C.coral) : C.tealLt, 5)));
      })));
      for (let n = 2; n <= 6; n++) H.scope(ctx, "level-" + n, 'region', () => (H.content(ctx, s, 'n=' + n + '   ' + H.fixed(energy(n), 2) + ' eV', 65, y(n) + 12)));
      H.scope(ctx, "transition", 'region', () => (H.part(ctx, s, 3, 5, () => {
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[555, y(tr.upper) + 8], [555, y(2) - 10]], 1, { color: C.amber, width: 5 })));
        const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(s.t * 0.25, 1);
        H.leaf(ctx, "wave", 'region', () => (H.wave(ctx, 740, 1120, 400, s.t * 3, C.amber, 16)));
        H.leaf(ctx, "photon", 'region', () => (H.photon(ctx, 740 + phase * 380, 400, s.t)));
      })));
      H.reference(ctx, "call", 'label', () => (H.call(ctx, s, tr.upper + ' → 2 emission', 555, (y(tr.upper) + y(2)) / 2, 790, 235)));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, H.fixed(tr.wavelengthNm, 1) + ' nm', 825, 315, { size: 44 })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, 'Eγ ≈ ' + H.fixed(tr.energyEV, 3) + ' eV', 790, 520)));
      H.leaf(ctx, "Bound states have E < 0; ionisation is E = 0.", 'label', () => (H.label(ctx, s, 'Bound states have E < 0; ionisation is E = 0.', 65, 600)));
      H.leaf(ctx, "Spacing expanded; n=1 omitted. Lines are energies, not orbits.", 'label', () => (H.note(ctx, s, 'Spacing expanded; n=1 omitted. Lines are energies, not orbits.')));
    }
    ctx.restore();
  }
  H.register('energyLevels', { draw, energy, transition });
})();
