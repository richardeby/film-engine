/* EXPLAIN.stringsStandardModel.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'particles'|'charges',parts,only,except}). Complete 17-tile conventional
   SM chart: 6 quark flavors, 6 leptons, g/photon/Z/W, H. W tile groups W+/-;
   gluon tile groups eight gluons; quark colors and antiparticles not separate.
   Parts: title, quarks/{up,charm,top,down,strange,bottom}, leptons/{electron,
   muon,tau,electron-neutrino,muon-neutrino,tau-neutrino}, gauge/{gluon,photon,
   z,w}, higgs, note, spin-note. Tiles own symbol/name or charge labels.
   .particles holds charge in units of e and spin. No mass scale or geometry.
   t modulates highlighted tile markers only. Gravity is outside the SM. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  const particles = [
    ['up', 'u', 'up', 'quarks', 0, 0, '+2/3', 0.5], ['charm', 'c', 'charm', 'quarks', 1, 0, '+2/3', 0.5],
    ['top', 't', 'top', 'quarks', 2, 0, '+2/3', 0.5], ['down', 'd', 'down', 'quarks', 0, 1, '−1/3', 0.5],
    ['strange', 's', 'strange', 'quarks', 1, 1, '−1/3', 0.5], ['bottom', 'b', 'bottom', 'quarks', 2, 1, '−1/3', 0.5],
    ['electron', 'e', 'electron', 'leptons', 0, 0, '−1', 0.5], ['muon', 'μ', 'muon', 'leptons', 1, 0, '−1', 0.5],
    ['tau', 'τ', 'tau', 'leptons', 2, 0, '−1', 0.5], ['electron-neutrino', 'νe', 'electron', 'leptons', 0, 1, '0', 0.5],
    ['muon-neutrino', 'νμ', 'muon', 'leptons', 1, 1, '0', 0.5], ['tau-neutrino', 'ντ', 'tau', 'leptons', 2, 1, '0', 0.5],
    ['gluon', 'g', 'gluon ×8', 'gauge', 0, 0, '0', 1], ['photon', 'γ', 'photon', 'gauge', 1, 0, '0', 1],
    ['z', 'Z', 'Z boson', 'gauge', 0, 1, '0', 1], ['w', 'W⁺/W⁻', 'W bosons', 'gauge', 1, 1, '+1 / −1', 1],
    ['higgs', 'H', 'Higgs boson', 'higgs', 0, 0, '0', 0]
  ].map(([id, symbol, name, group, col, row, charge, spin]) => ({ id, symbol, name, group, col, row, charge, spin }));
  function tile(ctx, s, d, charges) {
    K.part(ctx, s, d.id, 'cell', q => {
      const wide = d.group === 'gauge', higgs = d.group === 'higgs';
      const x = higgs ? 704 : wide ? 704 + d.col * 266 : 56 + d.col * 204;
      const y = higgs ? 434 : (d.group === 'leptons' ? 434 : 198) + d.row * 94;
      const w = higgs ? 516 : wide ? 250 : 192, h = higgs ? 182 : 86;
      K.box(ctx, q, x, y, w, h, d.group === 'quarks' ? C.tealDk : C.indigo);
      K.part(ctx, q, 'accent', 'mark', r => K.dot(ctx, r, x + w - 12, y + 12,
        3 + r.hot * (2 + Math.sin(s.t * 3)), C.tealLt));
      if (higgs) {
        K.content(ctx, q, 'symbol', d.symbol, x + 28, y + 61, { size: 52, color: C.amber });
        K.content(ctx, q, 'name', d.name, x + 106, y + 61, { size: 40 });
        K.content(ctx, q, 'property', charges ? 'charge 0 · spin 0' : 'Scalar boson · spin 0', x + 28, y + 133);
      } else if (charges) {
        K.content(ctx, q, 'symbol', d.symbol, x + 14, y + 37, { size: 38, color: C.tealLt });
        K.content(ctx, q, 'charge', 'Q/e: ' + d.charge, x + 14, y + 76);
      } else if (d.id.includes('neutrino')) {
        K.content(ctx, q, 'name', d.name, x + w / 2, y + 36, { align: 'center' });
        K.content(ctx, q, 'species', 'neutrino', x + w / 2, y + 75, { align: 'center', color: C.blueLt });
      } else {
        K.content(ctx, q, 'symbol', d.symbol, x + 14, y + 36, { size: 38, color: C.tealLt });
        K.content(ctx, q, 'name', d.name, x + 14, y + 75);
      }
    });
  }
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const charges = o.mode === 'charges';
      K.title(ctx, s, 'The Standard Model', charges ? 'Charge Q in units of the positive elementary charge e' :
        'Quarks, leptons, gauge bosons and the Higgs');
      [['quarks', 'Quarks · generations I, II, III', 56, 170], ['leptons', 'Leptons · generations I, II, III', 56, 408],
        ['gauge', 'Gauge bosons · spin 1', 704, 170]].forEach(([id, title, x, y], i) =>
        K.part(ctx, s, id, 'group', q => {
          K.content(ctx, q, 'heading', title, x, y, { color: C.blueLt });
          particles.filter(d => d.group === id).forEach(d => tile(ctx, q, d, charges));
        }, i, 3));
      tile(ctx, s, particles[16], charges);
      K.note(ctx, s, charges ? 'Quarks and leptons: spin ½. Antiparticles reverse charge.' :
        'Quark colors and antiparticles are not separately tiled.', 650);
      K.label(ctx, s, 'spin-note', 'Neutrino masses require extending the minimal model.', 56, 695,
        { color: C.textDim, weight: 400 });
    });
  }
  H.register('stringsStandardModel', { draw, particles });
})();
