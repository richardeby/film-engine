/* [astro2] EXPLAIN.blackHole.draw(ctx,V,{p,t,alpha,labels,title,highlight,
     mode:'structure'|'tides', massSolar:10, phase:0..1}).
   highlight: horizon | photon | disk | radius | tides (string or strength map).
   Nonrotating, uncharged Schwarzschild model; face-on coordinate diagram,
   NOT an observed shadow or a ray-traced image. Tides are a deformation analogy.
   .radii(massSolar) -> {horizonKm,photonKm,iscoKm}; .tidalRatio(near,far).
   Local plate: 1280x720. phase overrides the clamped t/6 tidal deformation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  function radii(massSolar = 10) {
    const r = 2.953339382 * A.num(massSolar, 10, 0.01, 1e10);
    return {horizonKm: r, photonKm: 1.5 * r, iscoKm: 3 * r};
  }
  const tidalRatio = (near, far) => {
    near = A.num(near, 1, 1e-6, 1e6); far = A.num(far, Math.max(near, 2), near, 1e7);
    return Math.pow(far / near, 2); // Newtonian illustration only.
  };
  function structure(ctx, s) {
    const cx = 470, cy = 375, r = 52, mass = A.num(s.massSolar, 10, 0.01, 1e10), km = radii(mass).horizonKm;
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Black holes: anatomy', `${mass} solar masses: Rs ≈ ${km < 1 ? km.toFixed(2) : km < 1000 ? Math.round(km) : km.toExponential(1)} km`)));
    A.scope(ctx, "disk", 'region', () => (A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 0, 4)), () => {
      // The stable thin disk starts at the Schwarzschild ISCO, 3 Rs.
      for (let k = 0; k < 7; k++) { A.scope(ctx, "ring-" + k, 'region', () => {
        const rr = 3 * r + 3.5 + k * 9; // 7 px stroke: inner boundary is exactly 3 Rs.
        A.reference(ctx, 'disk', 'region', () => (A.ellipse(ctx, cx, cy, rr, rr, null, F.rgba(C.amber, 0.23 + 0.12 * A.light(s, 'disk')), 7)));
        for (let j = 0; j < 9; j++) { A.scope(ctx, "ring-" + j, 'region', () => {
          const a = j / 9 * F.TAU + k * 0.6 + s.t * 0.24 * Math.pow(159.5 / rr, 1.5);
          const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
          A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, x, y, 2 + k % 2, 2 + k % 2, j % 3 ? C.amber : C.coral)));
        }); }
      }); }
      A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, cx - 180, cy - 68, 48, C.amber, 0.18 + 0.12 * A.light(s, 'disk'))));
    })));
    A.scope(ctx, "photon", 'region', () => (A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 1, 4)), () => {
      ctx.save(); ctx.setLineDash([8, 7]);
      A.reference(ctx, 'photon', 'region', () => (A.ellipse(ctx, cx, cy, r * 1.5, r * 1.5, null, C.coral, 3 + 3 * A.light(s, 'photon'))));
      ctx.restore();
      const a = s.t * 0.7; // a symbolic light marker, not a stable photon population.
      A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, cx + r * 1.5 * Math.cos(a), cy + r * 1.5 * Math.sin(a), 15, C.amber, 0.5)));
    })));
    A.scope(ctx, "horizon", 'region', () => (A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 2, 4)), () => {
      A.reference(ctx, 'horizon', 'region', () => (A.ellipse(ctx, cx, cy, r, r, C.ink, A.light(s, 'horizon') ? C.coral : C.tealLt, 3)));
      A.reference(ctx, 'radius', 'edge', () => (A.line(ctx, [[cx, cy], [cx + r, cy]], A.light(s, 'radius') ? C.coral : C.tealLt, 3)));
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, cx, cy, 3, 3, C.tealLt)));
    })));
    A.reference(ctx, "Accretion disk", 'label', () => (A.callout(ctx, s, 'Accretion disk', 'Hot orbiting gas', 294, 263, 56, 188, {color: C.amber, i: 0, n: 4})));
    A.reference(ctx, "Event horizon", 'label', () => (A.callout(ctx, s, 'Event horizon', 'No escape to outside', cx + 0.6 * r, cy - 0.8 * r, 820, 190, {i: 1, n: 4})));
    A.reference(ctx, "Photon sphere", 'label', () => (A.callout(ctx, s, 'Photon sphere', 'r = 1.5 Rs; unstable', cx + 78, cy, 820, 345, {color: C.coral, i: 2, n: 4})));
    A.reference(ctx, "Schwarzschild radius", 'label', () => (A.callout(ctx, s, 'Schwarzschild radius', 'Rs = 2GM / c²', cx + 26, cy, 820, 505, {i: 3, n: 4})));
    A.leaf(ctx, "Nonrotating, uncharged model; coordinate radii.", 'label', () => (A.note(ctx, s, 'Nonrotating, uncharged model; coordinate radii.', 644)));
    A.leaf(ctx, "Face-on schematic, not a camera image. Disk starts at 3 Rs.", 'label', () => (A.note(ctx, s, 'Face-on schematic, not a camera image. Disk starts at 3 Rs.')));
  }
  function tides(ctx, s) {
    const q = A.phase(s), x = F.lerp(470, 640, q), rx = 48 + q * 54, ry = 48 / Math.sqrt(1 + q * 2);
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Tidal stretching: spaghettification', 'Unequal gravity stretches an extended object')));
    A.scope(ctx, "horizon", 'region', () => (A.pop(ctx, 1000, 355, window.EXPLAIN.parts.progress(A.build(s, 0, 3)), () => A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, 1000, 355, 85, 85, C.ink, C.tealLt))))));
    A.scope(ctx, "original", 'region', () => (A.pop(ctx, 230, 355, window.EXPLAIN.parts.progress(A.build(s, 1, 3)), () => {
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, 230, 355, 48, 48, F.rgba(C.teal, 0.3), C.tealLt)));
      for (let j = -1; j <= 1; j++) A.scope(ctx, "ring-" + j, 'region', () => (A.ellipse(ctx, 230 + j * 22, 355, 4, 4, C.tealLt)));
    })));
    A.scope(ctx, "tides", 'region', () => (A.pop(ctx, x, 355, window.EXPLAIN.parts.progress(A.build(s, 2, 3)), () => {
      A.reference(ctx, 'tides', 'region', () => (A.ellipse(ctx, x, 355, rx, ry, C.teal, A.light(s, 'tides') ? C.coral : C.tealLt)));
      for (let j = -2; j <= 2; j++) A.scope(ctx, "ring-" + j, 'region', () => (A.ellipse(ctx, x + j * rx * 0.32, 355, 4, 4, C.tealLt)));
      // BOTH acceleration arrows point toward the hole; the nearer one is longer.
      A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x - rx, 290], [x - rx + 70, 290]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: C.amber, width: 5})));
      A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x + rx, 290], [x + rx + 125, 290]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: C.coral, width: 5})));
      A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x, 355 - ry - 42], [x, 355 - ry - 8]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: C.tealLt, width: 3})));
      A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x, 355 + ry + 42], [x, 355 + ry + 8]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: C.tealLt, width: 3})));
    })));
    A.reference(ctx, "Far side", 'label', () => (A.callout(ctx, s, 'Far side', 'Weaker pull', x - rx + 30, 290, 325, 182, {color: C.amber})));
    A.reference(ctx, "Near side", 'label', () => (A.callout(ctx, s, 'Near side', 'Stronger pull', x + rx + 60, 290, 830, 182, {color: C.coral})));
    A.reference(ctx, "Before", 'label', () => (A.callout(ctx, s, 'Before', '', 230, 403, 64, 535)));
    A.reference(ctx, "Stretches lengthwise", 'label', () => (A.callout(ctx, s, 'Stretches lengthwise', 'Squeezes sideways', x, 355 + ry, 430, 535)));
    A.reference(ctx, "Black hole", 'label', () => (A.callout(ctx, s, 'Black hole', '', 1000, 440, 1210, 535, {side: 'left'})));
    A.leaf(ctx, "Deformation and arrows exaggerated; not to scale.", 'label', () => (A.note(ctx, s, 'Deformation and arrows exaggerated; not to scale.')));
  }
  function draw(ctx, V, o = {}) { A.stage(ctx, V, o, s => s.mode === 'tides' ? tides(ctx, s) : structure(ctx, s)); }
  EX.blackHole = {draw, radii, tidalRatio}; EX.parts.attach(EX.blackHole, "blackHole"); EX.pieces.blackHole = EX.blackHole;
})();
