/* EXPLAIN.reaction.draw(ctx, V, {id:'methane'|'water'|'photosynthesis'|'neutralization',
   u:0..1 (or t/duration, default duration=8), p:1,t:0, labels:true, highlight:atomId,
   alpha}). A full panel: one conserved set moves from reactants to products.
   compile(id), sample(id,u), audit(id), library: pure inspectable data APIs.
   This is balanced-equation bookkeeping, NOT a molecular reaction mechanism.
   Neutralization uses separated aqueous ions and preserves spectator ions.
   Invalid/unbalanced definitions produce a visible message, never a half-run. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  const library = {
    methane: { title: 'Methane combustion', equation: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', left: [['CH4', 1], ['O2', 2]], right: [['CO2', 1], ['H2O', 2]], note: 'Complete combustion; ignition and radical steps omitted.' },
    water: { title: 'Making water', equation: '2 H₂ + O₂ → 2 H₂O', left: [['H2', 2], ['O2', 1]], right: [['H2O', 2]], note: 'Ignition and intermediate steps omitted.' },
    photosynthesis: { title: 'Photosynthesis · overall', equation: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂', left: [['CO2', 6], ['H2O', 6]], right: [['glucose', 1], ['O2', 6]], note: 'Net equation; light needed; no atom-origin tracing.', light: true },
    neutralization: { title: 'Strong acid + strong base', equation: 'HCl + NaOH → NaCl + H₂O', left: [['Hplus', 1], ['ClMinus', 1], ['NaPlus', 1], ['OHminus', 1]], right: [['H2O', 1], ['ClMinus', 1], ['NaPlus', 1]], note: 'Aqueous ions shown; H⁺ + OH⁻ → H₂O. Solvent omitted.' },
  };
  function expand(terms, side, id) {
    const instances = [];
    for (const [key, n] of terms) {
      if (!EX.chemMolecule.get(key) || !Number.isInteger(n) || n < 1 || n > 12) throw new Error('Invalid library term');
      for (let i = 0; i < n; i++) instances.push(key);
    }
    const cols = instances.length > 4 ? 4 : instances.length, rows = Math.ceil(instances.length / cols), atoms = [], bonds = [], groups = [];
    instances.forEach((key, j) => {
      const m = EX.chemMolecule.get(key), pts = EX.chemMolecule.project(key), row = Math.floor(j / cols), col = j % cols;
      let x = 115 + (col + 0.5) * 1050 / cols, y = rows === 1 ? 370 : 220 + (row + 0.5) * 330 / rows;
      if (id === 'neutralization') {
        if (key === 'ClMinus') { x = 1080; y = 315; }
        else if (key === 'NaPlus') { x = 1080; y = 465; }
        else if (key === 'Hplus') { x = 220; y = 365; }
        else if (key === 'OHminus') { x = 625; y = 365; }
        else { x = 440; y = 365; }
      }
      const spanX = Math.max(...pts.map(a => a.x)) - Math.min(...pts.map(a => a.x)) + 90,
        spanY = Math.max(...pts.map(a => a.y)) - Math.min(...pts.map(a => a.y)) + 90;
      const scale = Math.min(0.9, (1050 / cols - 32) / spanX, (rows === 1 ? 250 : 330 / rows - 16) / spanY);
      const centerX = (Math.max(...pts.map(a => a.x)) + Math.min(...pts.map(a => a.x))) / 2;
      const centerY = (Math.max(...pts.map(a => a.y)) + Math.min(...pts.map(a => a.y))) / 2;
      const start = atoms.length;
      pts.forEach((a, i) => atoms.push({ id: side + ':' + (start + i), el: a.el, charge: a.charge, x: x + (a.x - centerX) * scale, y: y + (a.y - centerY) * scale, radius: Math.max(9, Math.min(24, (K.radii[a.el] || 30) * scale)), species: key }));
      m.bonds.forEach(b => bonds.push([start + b[0], start + b[1], b[2]]));
      groups.push({ formula: m.formula, x, y, scale });
    });
    return { atoms, bonds, groups };
  }
  function tally(atoms) {
    const counts = {}; let charge = 0;
    atoms.forEach(a => { counts[a.el] = (counts[a.el] || 0) + 1; charge += a.charge || 0; }); return { counts, charge };
  }
  function compile(id) {
    if (!K.has(library, id)) return { error: 'Unknown reaction' };
    try {
      const def = library[id], left = expand(def.left, 'a', id), right = expand(def.right, 'b', id), a = tally(left.atoms), b = tally(right.atoms);
      const elements = [...new Set(Object.keys(a.counts).concat(Object.keys(b.counts)))].sort();
      if (elements.some(el => a.counts[el] !== b.counts[el]) || a.charge !== b.charge) return { error: 'Equation is not balanced' };
      const used = new Set(), mapping = right.atoms.map(target => {
        let i = left.atoms.findIndex((source, j) => !used.has(j) && source.el === target.el && source.species === target.species);
        if (i < 0) i = left.atoms.findIndex((source, j) => !used.has(j) && source.el === target.el);
        used.add(i); return i;
      });
      const targets = new Array(left.atoms.length);
      right.atoms.forEach((q, j) => { targets[mapping[j]] = q; });
      const targetBonds = right.bonds.map(bond => [mapping[bond[0]], mapping[bond[1]], bond[2]]);
      const key = bond => [Math.min(bond[0], bond[1]), Math.max(bond[0], bond[1]), bond[2]].join(':');
      const oldKeys = new Set(left.bonds.map(key)), newKeys = new Set(targetBonds.map(key));
      return { def, left, right, targets, elements, counts: a.counts, charge: a.charge, mapping,
        retained: left.bonds.filter(q => newKeys.has(key(q))), broken: left.bonds.filter(q => !newKeys.has(key(q))), formed: targetBonds.filter(q => !oldKeys.has(key(q))) };
    } catch (err) { return { error: 'Invalid reaction data: ' + err.message }; }
  }
  function sample(id, progress) {
    const c = compile(id); if (c.error) return c;
    const u = F.clamp(K.finite(progress)), e = F.ease.inOut(F.seg(u, 0.35, 0.65));
    const atoms = c.left.atoms.map((a, i) => {
      const b = c.targets[i], stationary = a.x === b.x && a.y === b.y;
      return { id: a.id, el: a.el, charge: u < 0.9 ? a.charge : b.charge,
        x: F.lerp(a.x, b.x, e), y: F.lerp(a.y, b.y, e) + (stationary ? 0 : Math.sin(e * Math.PI) * ((i % 5) - 2) * 13), radius: F.lerp(a.radius, b.radius, e) };
    });
    const phase = u < 0.1 ? 'Reactants' : u < 0.35 ? 'Bonds breaking' : u < 0.65 ? 'Atoms regrouping' : u < 0.9 ? 'Bonds forming' : 'Products';
    return { compiled: c, u, atoms, phase, breakAlpha: 1 - F.seg(u, 0.1, 0.35), formAlpha: F.seg(u, 0.65, 0.9) };
  }
  function audit(id) { const c = compile(id); return c.error ? { balanced: false, error: c.error } : { balanced: true, left: tally(c.left.atoms), right: tally(c.right.atoms), atoms: c.left.atoms.length }; }
  function draw(ctx, V, o = {}) {
    const bookkeeping = o.id === 'photosynthesis';
    const clock = 16 * F.clamp(K.finite(o.u, K.time(o) / 16));
    if (bookkeeping) o = Object.assign({}, o, { p: 1 });
    if (!K.enter(ctx, V, o)) return;
    const duration = Math.max(0.01, K.finite(o.duration, 8)), s = sample(o.id || 'methane', bookkeeping ? 1 : K.finite(o.u, K.time(o) / duration));
    if (s.error) { window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, s.error, o))); ctx.restore(); return s; }
    const c = s.compiled;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, c.def.title, o)));
    {
      window.EXPLAIN.parts.leaf(ctx, "label-c-def-equation", 'label', () => (K.label(ctx, c.def.equation, 48, 123, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36 })));
      if (o.labels !== false) {
      const active = s.u < 0.35 ? 0 : s.u < 0.65 ? 1 : 2;
      ['1 · Break bonds', '2 · Regroup atoms', '3 · Form bonds'].forEach((label, i) => { return window.EXPLAIN.parts.part(ctx, 'step-' + (i + 1), 'card', () => {
        window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, 52 + i * 385, 153, 358, 60, window.EXPLAIN.parts.progress(K.stage(o, i, 3)), active === i ? (i === 0 ? F.mixHex(C.navy, C.coral, 0.18) : C.tealDk) : C.navy)));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, label, 72 + i * 385, 194, window.EXPLAIN.parts.progress(K.stage(o, i, 3)), { size: 36, color: active === i ? (i === 0 ? C.coral : C.tealLt) : C.textDim })));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-s-phase", 'label', () => {
        K.label(ctx, bookkeeping ? 'Reactants' : s.phase, 52, 257, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36, color: C.tealLt });
        if (bookkeeping) EX.kit.text(ctx, { text: 'Products', x: 662, y: 257, size: 36, color: C.tealLt, enter: 'none' });
      });
    }
    }
    // Uniform scaling keeps every molecular angle intact and reserves count panels.
    const pts = s.atoms.map(a => Object.assign({}, a, {
      x: (bookkeeping ? 944 : 640) + (a.x - 640) * (bookkeeping ? .5 : .78),
      y: 350 + (a.y - 370) * (bookkeeping ? .5 : .78), radius: a.radius * (bookkeeping ? .5 : .78) }));
    const reactantPts = bookkeeping ? c.left.atoms.map(a => Object.assign({}, a, {
      x: 334 + (a.x - 640) * .5, y: 350 + (a.y - 370) * .5, radius: a.radius * .5 })) : null;
    const bond = (b, progress, color = C.blueLt) => {
      if (progress <= 0) return;
      EX.chemMolecule.bond(ctx, pts[b[0]], pts[b[1]], b[2], K.progress(o) * progress, 'line', color);
    };
    c.retained.forEach(b => bond(b, 1));
    c.broken.forEach(b => { return window.EXPLAIN.parts.part(ctx, 'breaking-bond-'+[pts[b[0]].id,pts[b[1]].id].sort().join('-'), 'group', () => {
      // Retain the selectable input bond fragments in the complete arrangement.
      // Their halves meet instead of displaying a fictitious broken intermediate.
      if (bookkeeping) EX.chemMolecule.bond(ctx, reactantPts[b[0]], reactantPts[b[1]], b[2], 1, 'line', C.blueLt);
      if (!bookkeeping && s.u < 0.1) { bond(b, 1); return; }
      if (!bookkeeping && s.breakAlpha <= 0) return;
      const a = (bookkeeping ? reactantPts : pts)[b[0]], z = (bookkeeping ? reactantPts : pts)[b[1]], dx = z.x - a.x, dy = z.y - a.y, length = Math.hypot(dx, dy) || 1;
      const gap = bookkeeping ? 0 : 0.12 + (1 - s.breakAlpha) * 0.6;
      const width = bookkeeping ? 3 : 6, color = bookkeeping ? C.blueLt : C.coral;
      for (let j = 0; !bookkeeping && j < b[2]; j++) { const _partToken9 = window.EXPLAIN.parts.begin(ctx, 'bond-line-' + j, 'group'); try {
        const off = (j - (b[2] - 1) / 2) * 10, ax = a.x - dy / length * off, ay = a.y + dx / length * off, bx = z.x - dy / length * off, by = z.y + dx / length * off;
        window.EXPLAIN.parts.leaf(ctx, "tube", 'edge', () => (K.tube(ctx, [ax, ay], [F.lerp(ax, bx, (1 - gap) / 2), F.lerp(ay, by, (1 - gap) / 2)], width, color)));
        window.EXPLAIN.parts.leaf(ctx, "tube", 'edge', () => (K.tube(ctx, [F.lerp(ax, bx, (1 + gap) / 2), F.lerp(ay, by, (1 + gap) / 2)], [bx, by], width, color)));
      } finally { window.EXPLAIN.parts.end(_partToken9); } }
      const mx = (a.x + z.x) / 2, my = (a.y + z.y) / 2;
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, (bookkeeping ? [[a.x, a.y], [mx, my]] : [[mx - 5, my - 5], [mx + 5, my + 5]]), color, 2.5, K.progress(o))));
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, (bookkeeping ? [[mx, my], [z.x, z.y]] : [[mx - 5, my + 5], [mx + 5, my - 5]]), color, 2.5, K.progress(o))));
    }); });
    c.formed.forEach(b => bond(b, s.formAlpha, s.u < 0.9 ? C.tealLt : C.blueLt));
    pts.forEach((a, i) => { return window.EXPLAIN.parts.part(ctx, 'atom-'+a.id, 'group', () => {
      window.EXPLAIN.parts.leaf(ctx, "atom", 'mark', () => (K.atomBall(ctx, a.el, a.x, a.y, a.radius, window.EXPLAIN.parts.progress(K.stage(o, i, s.atoms.length)), window.EXPLAIN.parts.hot(null, o.highlight === a.id), true)));
      if (bookkeeping) {
        const source = reactantPts[i];
        // Both arrangements share the conserved atom ID, so a selection marks
        // its bookkeeping match without asserting a biological origin trace.
        EX.parts.fragment(ctx, 'atom-' + a.id, 'group', null, () =>
          K.atomBall(ctx, source.el, source.x, source.y, source.radius, 1, EX.parts.hot(null, o.highlight === a.id), true));
      }
      if (a.charge) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, a.charge > 0 ? '+' : '−', a.x + a.radius + 6, a.y - a.radius * 0.6, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36 })));
    }); });
     {
      [c.left, c.right].forEach((side, i) => { return window.EXPLAIN.parts.part(ctx, i?'products':'reactants', 'group', () => {
        const x = 52 + i * 610, counts = tally(side.atoms).counts;
        window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, x, 514, 564, 112, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), C.navy)));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, i ? 'Product atoms' : 'Reactant atoms', x + 22, 549, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 36, color: C.textDim })));
        c.elements.forEach((el, j) => { return window.EXPLAIN.parts.part(ctx, 'element-'+el, 'group', () => {
          const cx = x + 25 + j * (520 / c.elements.length);
          window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, cx + 4, 589, 7, K.color[el] || C.teal)));
          window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, el, cx + 20, 602, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 36 })));
          const counted = bookkeeping && i === 1 ? Math.round(counts[el] * F.smooth(F.seg(clock, 3.8 + j * 4, 4.6 + j * 4))) : counts[el];
          window.EXPLAIN.parts.leaf(ctx, "label-counts-el", 'label', () => (K.label(ctx, counted, cx + (el.length > 1 ? 72 : 58), 604, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 48, color: C.tealLt })));
        }); });
      }); });
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-c-def-note", 'label', () => (K.label(ctx, c.def.note, 52, 657, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 36, color: C.textDim })));
      if (o.labels !== false) if (c.def.light) window.EXPLAIN.parts.leaf(ctx, "label-light-energy", 'label', () => (K.label(ctx, 'Light energy', 1055, 257, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36, color: C.amber })));
    }
    if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-atom-bookkeeping-not-a-reaction-mechanism", 'label', () => (K.label(ctx, 'Atom bookkeeping · not a reaction mechanism.', 52, 693, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 36, color: C.textDim })));
    if (bookkeeping) {
      // Carry each conserved subtotal across the equation, then count it into
      // the product ledger. This does not pretend to trace biological atoms.
      c.elements.forEach((el, j) => {
        const start = 1.4 + j * 4, source = 52 + 25 + j * (520 / c.elements.length) + 58;
        const target = source + 610;
        EX.motion.mover(ctx, clock, { start, end: start + 2.4,
          path: [[source, 579], [source, 478], [target, 478], [target, 579]], label: String(c.counts[el]) });
        EX.motion.arrival(ctx, F.seg(clock, start + 2.4, start + 2.7), [target - 34, 563, 85, 55]);
      });
    }
    ctx.restore(); return s;
  }
  K.publish('reaction', { draw, compile, sample, audit, library });
})();
