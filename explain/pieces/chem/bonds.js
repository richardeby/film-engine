/* EXPLAIN.bonds.draw(ctx, V, {kind:'covalent'|'ionic'|'hydrogen', p:1,t:0,
   u:0..1 (defaults clamp(t/3)), labels:true, highlight:true, alpha})
   Frame panel. u is sharing/transfer progress, independent of p (build-on).
   Ionic view explicitly shows only the initially outer electrons; core omitted.
   Hydrogen bond is O-H···O between water molecules, never a solid covalent line. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  function draw(ctx, V, o = {}) {
    if (!K.enter(ctx, V, o)) return;
    const kind = ['covalent', 'ionic', 'hydrogen'].includes(o.kind) ? o.kind : 'covalent';
    const u = F.clamp(K.finite(o.u, K.time(o) / 3)), p = K.progress(o), e = F.ease.inOut(u);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, { covalent: 'Covalent bond · a shared pair', ionic: 'Ionic bonding · electron transfer', hydrogen: 'Hydrogen bond · between molecules' }[kind], o)));
    if (kind === 'covalent') {
      for (const [x, i] of [[435, 0], [725, 1]]) {
        const b = window.EXPLAIN.parts.progress(K.stage(o, i, 2));
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x, 365, 175 * F.ease.back(b), C.teal, 0.14 * F.ease.out(b))));
        ctx.strokeStyle = F.rgba(C.tealLt, 0.6 * F.ease.out(b)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, 365, 175 * F.ease.back(b), 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
        window.EXPLAIN.parts.leaf(ctx, "atom", 'mark', () => (K.atomBall(ctx, 'H', x, 365, 38, b, false, true)));
      }
      const ex1 = F.lerp(370, 580, e), ex2 = F.lerp(790, 580, e);
      window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, ex1, 345, 10 * F.ease.back(p), C.amber)));
      window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, ex2, 385, 10 * F.ease.back(p), C.amber)));
      if (o.highlight) { ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(580, 365, 35, 65, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke())); }
      if (o.labels !== false) {
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, u === 1 ? 'Shared electron pair' : 'Two electrons', 580, 150, p, { align: 'center', color: C.amber })));
        window.EXPLAIN.parts.leaf(ctx, "label-two-hydrogen-nuclei", 'label', () => (K.label(ctx, 'Two hydrogen nuclei', 580, 600, p, { align: 'center' })));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-h-schematic-sharing-circles-are-not-electron-paths", 'label', () => (K.note(ctx, 'H₂ · schematic sharing; circles are not electron paths.', o)));
    } else if (kind === 'ionic') {
      const a = [310, 360], b = [950, 360], radius = 128;
      [a, b].forEach((q, i) => { return window.EXPLAIN.parts.part(ctx, i?'acceptor-atom':'donor-atom', 'group', () => {
        const v = window.EXPLAIN.parts.progress(K.stage(o, i, 2)); ctx.strokeStyle = F.rgba(C.blueLt, 0.6 * F.ease.out(v)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(q[0], q[1], radius * F.ease.back(v), 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
        window.EXPLAIN.parts.leaf(ctx, "atom", 'mark', () => (K.atomBall(ctx, i ? 'Cl' : 'Na', q[0], q[1], 54, v, false, true)));
      }); });
      for (let i = 0; i < 7; i++) { const _partToken14 = window.EXPLAIN.parts.begin(ctx, 'valence-electron-' + i, 'group'); try { const a0 = Math.PI + (i + 1) * F.TAU / 8;
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, b[0] + radius * Math.cos(a0), b[1] + radius * Math.sin(a0), 9 * F.ease.back(window.EXPLAIN.parts.progress(K.stage(o, i, 7))), C.tealLt))); } finally { window.EXPLAIN.parts.end(_partToken14); } }
      const x = F.lerp(a[0] + radius, b[0] - radius, e), y = 360 - 105 * Math.sin(e * Math.PI);
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[465, 315], [630, 220], [795, 315]], p, { color: C.amber, width: 3 })));
      window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x, y, 11 * F.ease.back(p), C.amber)));
      if (o.highlight) window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.ring(ctx, x, y, 15, 28, F.mod(K.time(o) * 0.6, 1), C.coral, 2)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (K.label(ctx, u === 1 ? 'Na⁺ · 10 electrons' : 'Na · 11 electrons', a[0], 560, p, { align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-b-0", 'label', () => (K.label(ctx, u === 1 ? 'Cl⁻ · 18 electrons' : 'Cl · 17 electrons', b[0], 560, p, { align: 'center' })));
      }
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-one-electron-transferred", 'label', () => (K.label(ctx, 'One electron transferred', 640, 155, p, { align: 'center', color: C.amber })));
      window.EXPLAIN.parts.leaf(ctx, "label-initially-outer-electrons-only-inner-electrons-omitted", 'label', () => (K.note(ctx, 'Initially outer electrons only; inner electrons omitted.', o, 620)));
      window.EXPLAIN.parts.leaf(ctx, "label-opposite-ions-attract-throughout-a-crystal-not-just-in-pairs", 'label', () => (K.note(ctx, 'Opposite ions attract throughout a crystal, not just in pairs.', o)));
    } else {
      // Donor O at 355,360 with one H to the right. Acceptor O at 760,360.
      const angle = 104.5 * Math.PI / 180, donor = [{ x: 355, y: 360, el: 'O' }, { x: 465, y: 360, el: 'H' },
        { x: 355 + 110 * Math.cos(angle), y: 360 + 110 * Math.sin(angle), el: 'H' }];
      const acceptor = [{ x: 790, y: 360, el: 'O' }, { x: 875, y: 427, el: 'H' }, { x: 835, y: 260, el: 'H' }];
      // Exact water angle for the second molecule, oriented into the right half.
      acceptor[1].x = 790 + 110 * Math.cos(0.65); acceptor[1].y = 360 + 110 * Math.sin(0.65);
      acceptor[2].x = 790 + 110 * Math.cos(0.65 - angle); acceptor[2].y = 360 + 110 * Math.sin(0.65 - angle);
      [donor, acceptor].forEach((m, j) => { return window.EXPLAIN.parts.part(ctx, j?'acceptor-molecule':'donor-molecule', 'group', () => {
        [1, 2].forEach(i => window.EXPLAIN.parts.part(ctx, 'bond-'+i, 'group', () => (EX.chemMolecule.bond(ctx, m[0], m[i], 1, window.EXPLAIN.parts.progress(K.stage(o, j, 2))))));
        m.forEach((a, i) => window.EXPLAIN.parts.part(ctx, String('atom-' + i), 'group', () => (window.EXPLAIN.parts.leaf(ctx, "atom", 'mark', () => (K.atomBall(ctx, a.el, a.x, a.y, a.el === 'O' ? 43 : 29, window.EXPLAIN.parts.progress(K.stage(o, j * 3 + i, 6)), false, true))))));
      }); });
      const end = F.lerp(505, 739, e);
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[505, 360], [end, 360]], o.highlight ? C.coral : C.amber, 5, F.ease.out(p), [10, 12])));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.leader(ctx, o, { x: 622, y: 345, route: [[622, 260], [500, 260], [500, 188], [530, 188]], lx: 540, ly: 175, text: 'Hydrogen bond', sub: 'O–H···O', color: C.amber })));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'δ−', 330, 302, p))); window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'δ+', 450, 315, p))); window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'δ−', 772, 303, p)));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-partial-charges", 'label', () => (K.label(ctx, 'Partial charges', 470, 565, p)));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-dashed-intermolecular-attraction-geometry-simplified", 'label', () => (K.note(ctx, 'Dashed = intermolecular attraction · geometry simplified.', o)));
    }
    ctx.restore(); return { kind, u };
  }
  K.publish('bonds', { draw });
})();
