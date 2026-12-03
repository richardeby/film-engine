/* EXPLAIN.chemMolecule.draw(ctx, V, {id:'H2O', mode:'ball-and-stick'|'space-filling',
   p:1, t:0, labels:true, highlight: atomIndex|symbol, yaw, pitch, spin:0, alpha})
   V centres the molecule; s=1 gives ~100 design px per bond unit. All H explicit.
   get(id), project(id, options), count(id), library are reusable data APIs.
   Unknown ids draw an error caption and return null. See FACTS-CHEM.md.
   NaCl is a finite lattice fragment; glucose is connectivity only, no stereo. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  const A = (el, x, y, z = 0, charge = 0) => ({ el, x, y, z, charge });
  const library = {};
  function add(id, name, formula, atoms, bonds, note, view = {}) {
    library[id] = { id, name, formula, atoms, bonds, note, view };
  }
  add('H2', 'Hydrogen', 'H₂', [A('H', -0.5, 0), A('H', 0.5, 0)], [[0, 1, 1]], 'Single covalent bond');
  add('O2', 'Oxygen', 'O₂', [A('O', -0.6, 0), A('O', 0.6, 0)], [[0, 1, 2]], 'Double bond; electron spins omitted');
  add('N2', 'Nitrogen', 'N₂', [A('N', -0.6, 0), A('N', 0.6, 0)], [[0, 1, 3]], 'Triple covalent bond');
  const halfWater = 104.5 * Math.PI / 360;
  add('H2O', 'Water', 'H₂O', [A('O', 0, 0), A('H', -Math.sin(halfWater), Math.cos(halfWater)), A('H', Math.sin(halfWater), Math.cos(halfWater))],
    [[0, 1, 1], [0, 2, 1]], 'Bent · H–O–H ≈ 104.5°');
  add('CO2', 'Carbon dioxide', 'CO₂', [A('C', 0, 0), A('O', -1.16, 0), A('O', 1.16, 0)], [[0, 1, 2], [0, 2, 2]], 'Linear · O–C–O = 180°');
  const tetra = [A('C', 0, 0), A('H', 0, -1), A('H', Math.sqrt(8 / 9), 1 / 3),
    A('H', -Math.sqrt(2 / 9), 1 / 3, Math.sqrt(2 / 3)), A('H', -Math.sqrt(2 / 9), 1 / 3, -Math.sqrt(2 / 3))];
  add('CH4', 'Methane', 'CH₄', tetra, [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
    'Tetrahedral · 3D angles ≈ 109.5°', { yaw: 0.5, pitch: -0.6 });
  // Three equivalent N-H directions with a mutual angle of 107 degrees.
  const nh = Math.sqrt((Math.cos(107 * Math.PI / 180) + 0.5) / 1.5), nr = Math.sqrt(1 - nh * nh);
  const ammonia = [A('N', 0, -0.15)];
  for (let i = 0; i < 3; i++) ammonia.push(A('H', nr * Math.cos(i * F.TAU / 3), nh - 0.15, nr * Math.sin(i * F.TAU / 3)));
  add('NH3', 'Ammonia', 'NH₃', ammonia, [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
    'Trigonal pyramidal · ≈ 107°', { yaw: 0.5, pitch: -0.8 });
  add('ethanol', 'Ethanol', 'C₂H₆O', [A('C', -0.75, 0), A('C', 0.75, 0), A('O', 1.7, -0.85),
    A('H', -1.35, -0.8), A('H', -1.25, 0.6, 0.7), A('H', -1.25, 0.6, -0.7),
    A('H', 0.95, 0.75, 0.7), A('H', 0.95, 0.75, -0.7), A('H', 2.5, -0.55)],
    [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]],
    'Connectivity model · conformation simplified', { yaw: 0.65, pitch: -0.15 });
  // O5-C1-C2-C3-C4-C5 ring; a C6 side group; five hydroxyls.
  const glucose = [A('O', 0, -1), A('C', 0.866, -0.5), A('C', 0.866, 0.5), A('C', 0, 1), A('C', -0.866, 0.5), A('C', -0.866, -0.5), A('C', -1.7, -1.35)];
  const gb = [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [5, 0, 1], [5, 6, 1]];
  for (const [parent, dx, dy] of [[1, 0.85, -0.55], [2, 0.95, 0.35], [3, 0.1, 1], [4, -0.9, 0.45], [6, -0.95, -0.1]]) {
    const q = glucose[parent], oi = glucose.length;
    glucose.push(A('O', q.x + dx, q.y + dy));
    glucose.push(A('H', q.x + dx * 1.65, q.y + dy * 1.65));
    gb.push([parent, oi, 1], [oi, oi + 1, 1]);
  }
  for (let i = 1; i <= 6; i++) {
    const q = glucose[i], hi = glucose.length;
    glucose.push(A('H', q.x * 0.6, q.y * 0.6, 0.8)); gb.push([i, hi, 1]);
    if (i === 6) { glucose.push(A('H', q.x - 0.1, q.y - 0.8, -0.6)); gb.push([i, glucose.length - 1, 1]); }
  }
  add('glucose', 'Glucose ring', 'C₆H₁₂O₆', glucose, gb, 'Simplified ring connectivity · no stereochemistry', { yaw: 0, pitch: 0.5 });
  const lattice = [], lb = [];
  for (let z = 0; z < 2; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const isNa = (x + y + z) % 2 === 0;
    lattice.push(A(isNa ? 'Na' : 'Cl', (x - 1.5) * 1.05, (y - 1.5) * 1.05, (z - 0.5) * 1.05, isNa ? 1 : -1));
  }
  lattice.forEach((a, i) => lattice.forEach((b, j) => {
    if (j > i && Math.abs(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) - 1.05) < 1e-6) lb.push([i, j, 1]);
  }));
  add('NaCl', 'Sodium chloride', 'NaCl', lattice, lb, 'Lattice fragment · lines mark neighbours', { yaw: 0.45, pitch: -0.25 });
  // Small species reused by the equation animator. In solution these are ions.
  add('HCl', 'Hydrogen chloride', 'HCl', [A('H', -0.55, 0), A('Cl', 0.55, 0)], [[0, 1, 1]], 'Gas molecule; acid dissociates in water');
  add('Hplus', 'Hydrogen ion', 'H⁺', [A('H', 0, 0, 0, 1)], [], 'H⁺ is shorthand for hydrated proton');
  add('OHminus', 'Hydroxide', 'OH⁻', [A('O', 0, 0, 0, -1), A('H', 0.95, 0)], [[0, 1, 1]], 'Hydroxide ion');
  add('NaPlus', 'Sodium ion', 'Na⁺', [A('Na', 0, 0, 0, 1)], [], 'Spectator ion in neutralization');
  add('ClMinus', 'Chloride ion', 'Cl⁻', [A('Cl', 0, 0, 0, -1)], [], 'Spectator ion in neutralization');
  const get = id => K.has(library, id) ? library[id] : null;
  function count(id) {
    const m = typeof id === 'string' ? get(id) : id, counts = {};
    if (!m) return counts;
    m.atoms.forEach(a => { counts[a.el] = (counts[a.el] || 0) + 1; }); return counts;
  }
  function project(id, o = {}) {
    const m = get(id); if (!m) return null;
    const yaw = K.finite(o.yaw, m.view.yaw || 0) + K.time(o) * K.finite(o.spin), pitch = K.finite(o.pitch, m.view.pitch || 0);
    return m.atoms.map(a => {
      const x = a.x * Math.cos(yaw) + a.z * Math.sin(yaw), z = -a.x * Math.sin(yaw) + a.z * Math.cos(yaw);
      return { el: a.el, charge: a.charge, x: x * 100, y: (a.y * Math.cos(pitch) - z * Math.sin(pitch)) * 100, z: a.y * Math.sin(pitch) + z * Math.cos(pitch) };
    });
  }
  function bond(ctx, a, b, order, p, style = 'line', color = C.blueLt) {return window.EXPLAIN.parts.leaf(ctx,"bond",'edge',()=>{
    if (p <= 0) return;
    const e = F.ease.out(p), end = [F.lerp(a.x, b.x, e), F.lerp(a.y, b.y, e)], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    if (style === 'wedge') {
      const g = ctx.createLinearGradient(end[0] - dy / d * 11, end[1] + dx / d * 11, end[0] + dy / d * 11, end[1] - dx / d * 11);
      g.addColorStop(0, F.mixHex(color, C.ink, 0.4)); g.addColorStop(0.4, F.mixHex(color, C.text, 0.25)); g.addColorStop(1, color);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a.x, a.y);
      ctx.lineTo(end[0] - dy / d * 11, end[1] + dx / d * 11); ctx.lineTo(end[0] + dy / d * 11, end[1] - dx / d * 11); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); return;
    }
    if (style === 'hash') {
      for (let j = 1; j <= Math.ceil(e * 9); j++) { const _partToken2 = window.EXPLAIN.parts.begin(ctx, 'wedge-dash-' + j, 'group'); try { const u = j / 10, x = F.lerp(a.x, b.x, u), y = F.lerp(a.y, b.y, u), w = 10 * u;
        window.EXPLAIN.parts.leaf(ctx, "tube", 'edge', () => (K.tube(ctx, [x - dy / d * w, y + dx / d * w], [x + dy / d * w, y - dx / d * w], 3, color))); } finally { window.EXPLAIN.parts.end(_partToken2); } }
      return;
    }
    for (let j = 0; j < order; j++) { const _partToken5 = window.EXPLAIN.parts.begin(ctx, 'bond-line-' + j, 'group'); try { const off = (j - (order - 1) / 2) * 10;
      window.EXPLAIN.parts.leaf(ctx, "tube", 'edge', () => (K.tube(ctx, [a.x - dy / d * off, a.y + dx / d * off], [end[0] - dy / d * off, end[1] + dx / d * off], 7, color))); } finally { window.EXPLAIN.parts.end(_partToken5); } }
  });}
  function draw(ctx, V, o = {}) {
    if (!K.enter(ctx, V, o)) return null;
    const m = get(o.id || 'H2O');
    if (!m) { if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-unknown-molecule", 'label', () => (K.label(ctx, 'Unknown molecule', 0, 0))); ctx.restore(); return null; }
    const pts = project(m.id, o), space = o.mode === 'space-filling', minType = 28 / Math.max(0.001, K.finite(V && V.s, 1));
    if (!space) m.bonds.forEach((b, i) => { return window.EXPLAIN.parts.part(ctx, String('bond-' + b[0] + '-' + b[1]), 'edge', () => {
      let style = 'line';
      if ((m.id === 'CH4' || m.id === 'NH3') && b[2] === 1) style = pts[b[1]].z > 0.25 ? 'wedge' : pts[b[1]].z < -0.25 ? 'hash' : 'line';
      bond(ctx, pts[b[0]], pts[b[1]], b[2], window.EXPLAIN.parts.progress(K.stage(o, i, m.bonds.length)), style, m.id === 'NaCl' ? C.tealDk : C.blueLt);
    }); });
    pts.map((q, i) => ({ q, i })).sort((a, b) => a.q.z - b.q.z).forEach(({ q, i }) => { return window.EXPLAIN.parts.part(ctx, String('atom-' + i), 'node', () => {
      let r = space ? ({ H: 60, C: 85, N: 77.5, O: 76, Cl: 87.5, Na: 90 }[q.el] || 70) : K.radii[q.el] || 30;
      if (m.id === 'glucose' && !space) r *= 0.62;
      if (m.id === 'NaCl') r = space ? (q.el === 'Na' ? 38 : 68) : (q.el === 'Na' ? 23 : 32);
      const hit = window.EXPLAIN.parts.hot(null, o.highlight === i) || window.EXPLAIN.parts.hot(null, o.highlight === q.el);
      window.EXPLAIN.parts.leaf(ctx, "atom", 'mark', () => (K.atomBall(ctx, q.el, q.x, q.y, r, window.EXPLAIN.parts.progress(K.stage(o, i, pts.length)), hit, true, minType)));
      if (q.charge && r >= minType * 0.7) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, q.charge > 0 ? '+' : '−', q.x + r * 0.85, q.y - r * 0.7, window.EXPLAIN.parts.progress(K.stage(o, i, pts.length)), { size: Math.max(28, minType) })));
    }); });
    if (o.labels !== false) {
      const ymax = Math.max(...pts.map(q => q.y)) + (space ? 110 : 65);
      window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, m.formula + ' · ' + m.name, 0, ymax, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { align: 'center', size: Math.max(36, minType) })));
    }
    ctx.restore(); return { molecule: m, points: pts };
  }
  K.publish('chemMolecule', { draw, get, project, count, library, bond });
})();
