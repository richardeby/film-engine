/* EXPLAIN.atom.draw(ctx, V, {z:6, mass:12, symbol:'C', view:'shell'|'cloud',
   p:1, t:0, labels:true, highlight:'nucleus'|'electron'|shellIndex, alpha})
   Frame-sized panel. data({z,mass}) returns neutral ground-state shell counts.
   Integer Z=1..20 only. Supply the isotope mass explicitly for teaching.
   Default A=2Z (H:1) is an illustrative isotope, NOT an abundance claim.
   Cloud view is specifically hydrogen 1s, not a many-electron orbital solver. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  function data(o = {}) {
    const z = o.z === undefined ? 6 : o.z;
    if (!Number.isInteger(z) || z < 1 || z > 20) return { error: 'Choose an integer Z from 1 to 20' };
    const mass = o.mass === undefined ? (z === 1 ? 1 : z * 2) : o.mass;
    if (!Number.isInteger(mass) || mass < z || mass > 60) return { error: 'Choose integer A ≥ Z, at most 60' };
    let left = z;
    const shells = [2, 8, 8, 2].map(capacity => { const n = Math.min(left, capacity); left -= n; return n; }).filter(n => n > 0);
    return { z, mass, protons: z, neutrons: mass - z, electrons: z, shells, illustrative: o.mass === undefined };
  }
  function nucleus(ctx, x, y, d, o) {
    const n = d.mass, spacing = n > 35 ? 11 : 14, r = spacing * 0.48, sites = [];
    for (let row = -6; row <= 6; row++) for (let col = -6; col <= 6; col++) {
      const dx = (col + (Math.abs(row) % 2) / 2) * spacing, dy = row * spacing * 0.866;
      sites.push({ dx, dy, d: dx * dx + dy * dy });
    }
    sites.sort((a, b) => a.d - b.d);
    let protons = 0;
    for (let i = 0; i < n; i++) { const _partToken1 = window.EXPLAIN.parts.begin(ctx, 'nucleon-' + i, 'group'); try {
      const isProton = Math.floor((i + 1) * d.z / n) > Math.floor(i * d.z / n);
      if (isProton) protons++;
      const q = sites[i], p = window.EXPLAIN.parts.progress(K.stage(o, i, n));
      window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x + q.dx, y + q.dy, r * F.ease.back(p), isProton ? C.coral : C.blue, F.ease.out(p))));
      if (isProton && p > 0.5) {
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x + q.dx - 2.5, y + q.dy], [x + q.dx + 2.5, y + q.dy]], C.text, 1.2)));
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x + q.dx, y + q.dy - 2.5], [x + q.dx, y + q.dy + 2.5]], C.text, 1.2)));
      }
    } finally { window.EXPLAIN.parts.end(_partToken1); } }
    return protons;
  }
  function draw(ctx, V, o = {}) {
    const clock = K.progress(o) * 16;
    // Build progress is this page's playback input; the complete atom stays put.
    o = Object.assign({}, o, { p: 1, t: 0 });
    if (!K.enter(ctx, V, o)) return;
    const cloud = o.view === 'cloud', d = cloud ? data({ z: 1, mass: 1 }) : data(o);
    if (d.error) { window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, d.error, o))); ctx.restore(); return d; }
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, cloud ? 'An atom · the probability picture' : 'An atom · shell bookkeeping', o)));
    const cx = 405, cy = 355;
    const counted = d.shells.reduce((sum, count, i) => sum + count * F.smooth(F.seg(clock, 3.1 + i * 3.15, 3.8 + i * 3.15)), 0);
    if (cloud) {
      // Exact radial sampling for hydrogen 1s: r/a0 ~ Gamma(3, scale=1/2).
      // Project three-dimensional samples; fixed sample, no electron trajectories.
      const random = F.rng(6719);
      for (let i = 0; i < 1600; i++) { const _partToken8 = window.EXPLAIN.parts.begin(ctx, 'probability-sample-' + i, 'group'); try {
        const rad = -35 * Math.log(Math.max(1e-12, random() * random() * random())), u = 2 * random() - 1, a = random() * F.TAU;
        const x = rad * Math.sqrt(1 - u * u) * Math.cos(a), y = rad * u;
        if (Math.abs(x) > 250 || Math.abs(y) > 240) continue;
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, cx + x, cy + y, 1.7 * F.ease.back(window.EXPLAIN.parts.progress(K.stage(o, i % 16, 16))), C.tealLt, 0.29)));
      } finally { window.EXPLAIN.parts.end(_partToken8); } }
      nucleus(ctx, cx, cy, d, o);
       {
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, 746, 213, 8, C.tealLt, K.progress(o))));
        window.EXPLAIN.parts.leaf(ctx, "label-hydrogen-1s", 'label', () => (K.label(ctx, 'Hydrogen 1s', 775, 225, window.EXPLAIN.parts.progress(K.stage(o)))));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-probability-density", 'label', () => (K.label(ctx, 'Probability density', 775, 277, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36, color: C.textDim })));
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, 746, 398, 8, C.coral, K.progress(o))));
        window.EXPLAIN.parts.leaf(ctx, "label-one-proton", 'label', () => (K.label(ctx, 'One proton', 775, 410, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.coral })));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-one-electron-in-this-state", 'label', () => (K.label(ctx, 'One electron in this state', 775, 462, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36, color: C.textDim })));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-more-accurate-model-no-fixed-electron-path", 'label', () => (K.note(ctx, 'More accurate model: no fixed electron path.', o, 612)));
      window.EXPLAIN.parts.leaf(ctx, "label-dots-sample-probability-not-many-electrons-not-to-scale", 'label', () => (K.note(ctx, 'Dots sample probability, not many electrons. Not to scale.', o)));
    } else {
      d.shells.forEach((count, i) => { return window.EXPLAIN.parts.part(ctx, String('electron-shell-' + i), 'group', () => {
        const p = window.EXPLAIN.parts.progress(K.stage(o, i, d.shells.length)), radius = 73 + 41 * i, col = window.EXPLAIN.parts.hot(null, o.highlight === i) ? C.coral : C.blueLt;
        ctx.strokeStyle = F.rgba(col, 0.5 * F.ease.out(p)); ctx.lineWidth = window.EXPLAIN.parts.hot(null, o.highlight === i) ? 4 : 2;
        ctx.beginPath(); ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + F.TAU * F.ease.out(p)); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
        for (let j = 0; j < count; j++) { const _partToken21 = window.EXPLAIN.parts.begin(ctx, 'electron-' + j, 'group'); try {
          const a = j / count * F.TAU - Math.PI / 2 + i * 0.19, ep = window.EXPLAIN.parts.progress(K.stage(o, j, count));
          const x = cx + radius * Math.cos(a), y = cy + radius * Math.sin(a);
          window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x, y, 9 * F.ease.back(ep), C.tealLt, F.ease.out(ep))));
          if (window.EXPLAIN.parts.hot(null, o.highlight === 'electron')) { ctx.strokeStyle = F.rgba(C.coral, 0.65 + 0.15 * Math.sin(K.time(o) * 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 14, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
        } finally { window.EXPLAIN.parts.end(_partToken21); } }
      }); });
      nucleus(ctx, cx, cy, d, o);
      if (window.EXPLAIN.parts.hot(null, o.highlight === 'nucleus')) { ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 60, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
       {
        // Colour keys keep annotation lines out of the nested shells.
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, 748, 193, 8, C.coral, K.progress(o))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, d.protons + ' protons (+)', 780, 205, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.coral })));
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, 748, 251, 8, C.blue, K.progress(o))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, d.neutrons + ' neutrons (0)', 780, 263, window.EXPLAIN.parts.progress(K.stage(o)))));
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, 748, 398, 8, C.tealLt, K.progress(o))));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, Math.round(counted) + ' electrons (−)', 780, 410, window.EXPLAIN.parts.progress(K.stage(o)))));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-neutral-atom", 'label', () => (K.label(ctx, 'Neutral atom', 780, 462, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36, color: C.textDim })));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, (o.symbol ? o.symbol + ' · ' : '') + 'Z = ' + d.z + ' · A = ' + d.mass, 52, 125, window.EXPLAIN.parts.progress(K.stage(o)))));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Shells: ' + d.shells.join(' · '), 65, 603, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)))));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, d.illustrative ? 'Illustrative isotope' : 'Selected isotope', 780, 575, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)))));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-bohr-style-simplification-circles-are-not-real-paths", 'label', () => (K.note(ctx, 'Bohr-style simplification · circles are not real paths.', o)));
      // A shell subtotal travels to the electron tally, not around an orbit.
      d.shells.forEach((count, i) => {
        const start = 1.2 + i * 3.15, radius = 73 + 41 * i;
        const source = [cx + radius * Math.sin(i * .19), cy - radius * Math.cos(i * .19)];
        EX.motion.arrival(ctx, F.seg(clock, start, start + .3), { x: source[0], y: source[1], r: 23 });
        EX.motion.mover(ctx, clock, { start, end: start + 1.9,
          path: [source, [680, source[1]], [680, 398], [748, 398]], label: String(count) });
        EX.motion.arrival(ctx, F.seg(clock, start + 1.9, start + 2.2), [732, 374, 470, 54]);
      });
      EX.motion.arrival(ctx, F.seg(clock, 13.4, 13.7), [768, 429, 300, 50]);
    }
    ctx.restore(); return d;
  }
  K.publish('atom', { draw, data });
})();
