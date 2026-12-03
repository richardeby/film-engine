/* [astro2] EXPLAIN.orbitalTransfer.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'transfer'|'window', phase:0..1, days:0, innerAU:1, outerAU:1.524,
     highlight:'transfer'|'departure'|'arrival'|'window'}).
   Ideal outward Hohmann transfer between circular coplanar SOLAR orbits.
   phase is elapsed fraction of flight time; t/6 drives it if omitted.
   Window mode holds inner planet at angle zero and shows relative phase at days.
   .solution(innerAU,outerAU), .state(phase,innerAU,outerAU) use Kepler's equation.
   Units: AU, Julian years (365.25 days), radians, km/s. No ephemeris or launch dates.
   Supported innerAU 0.1..20, outerAU 1.05..3 times innerAU. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  function solution(innerAU = 1, outerAU = 1.524) {
    const r1 = A.num(innerAU, 1, 0.1, 20), r2 = A.num(outerAU, 1.524, r1 * 1.05, r1 * 3);
    // Re-clamp the fallback when only innerAU was supplied.
    const outer = F.clamp(r2, r1 * 1.05, r1 * 3), a = (r1 + outer) / 2, e = (outer - r1) / (outer + r1);
    const period1 = Math.pow(r1, 1.5), period2 = Math.pow(outer, 1.5), tof = Math.pow(a, 1.5) / 2;
    const n1 = F.TAU / period1, n2 = F.TAU / period2, phaseAngle = Math.PI - n2 * tof;
    const circular1 = 29.78469183 / Math.sqrt(r1), circular2 = 29.78469183 / Math.sqrt(outer);
    return {r1, r2: outer, a, e, period1, period2, tof, days: tof * 365.25, n1, n2, phaseAngle,
      synodic: 1 / (1 / period1 - 1 / period2),
      dv1: circular1 * (Math.sqrt(2 * outer / (r1 + outer)) - 1),
      dv2: circular2 * (1 - Math.sqrt(2 * r1 / (r1 + outer)))};
  }
  function state(phase = 0, innerAU = 1, outerAU = 1.524) {
    const S = solution(innerAU, outerAU), u = A.unit(phase), M = Math.PI * u;
    let E = M;
    for (let i = 0; i < 12; i++) E -= (E - S.e * Math.sin(E) - M) / (1 - S.e * Math.cos(E));
    return {solution: S, eccentricAnomaly: E, ship: [S.a * (Math.cos(E) - S.e), S.a * Math.sqrt(1 - S.e * S.e) * Math.sin(E)],
      inner: [S.r1 * Math.cos(S.n1 * S.tof * u), S.r1 * Math.sin(S.n1 * S.tof * u)],
      outer: [S.r2 * Math.cos(S.phaseAngle + S.n2 * S.tof * u), S.r2 * Math.sin(S.phaseAngle + S.n2 * S.tof * u)]};
  }
  function draw(ctx, V, o = {}) {
    A.stage(ctx, V, o, s => {
      const S = solution(s.innerAU, s.outerAU), isMars = Math.abs(S.r1 - 1) < 1e-8 && Math.abs(S.r2 - 1.524) < 1e-8;
      const windowMode = s.mode === 'window', q = A.phase(s), st = state(q, S.r1, S.r2), scale = 213 / S.r2, cx = 415, cy = 370;
      const point = v => [cx + v[0] * scale, cy - v[1] * scale], innerR = S.r1 * scale;
      A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, windowMode ? 'Orbital transfers: launch windows' : isMars ? 'Earth → Mars: Hohmann transfer' : 'Hohmann transfer between solar orbits',
        'Ideal circular, coplanar heliocentric orbits')));
      A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 0, 4)), () => {
        A.reference(ctx, "inner-orbit", 'region', () => (A.ellipse(ctx, cx, cy, innerR, innerR, null, F.rgba(C.blueLt, 0.55), 2)));
        A.reference(ctx, "outer-orbit", 'region', () => (A.ellipse(ctx, cx, cy, 213, 213, null, F.rgba(C.coral, 0.65), 2)));
        A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, cx, cy, 50, C.amber, 0.2 + 0.02 * Math.sin(s.t))));
        A.reference(ctx, "Sun", 'region', () => (A.ellipse(ctx, cx, cy, 18, 18, C.amber)));
      });
      let p1, p2;
      if (windowMode) {
        const days = A.num(s.days, 0, -1e6, 1e6), angle = S.phaseAngle + (S.n2 - S.n1) * days / 365.25;
        p1 = point([S.r1, 0]); p2 = point([S.r2 * Math.cos(angle), S.r2 * Math.sin(angle)]);
        const arc = [];
        for (let i = 0; i <= 40; i++) { const a = S.phaseAngle * i / 40; arc.push([cx + innerR * 0.67 * Math.cos(a), cy - innerR * 0.67 * Math.sin(a)]); }
        A.leaf(ctx, "line", 'edge', () => (A.line(ctx, arc, C.amber, 4, window.EXPLAIN.parts.progress(A.build(s, 1, 4)))));
        A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[cx, cy], point([S.r2, 0])], C.tealDk, 2, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), [6, 6])));
        A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[cx, cy], point([S.r2 * Math.cos(S.phaseAngle), S.r2 * Math.sin(S.phaseAngle)])], C.tealLt, 2, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), [6, 6])));
        A.reference(ctx, 'window', 'label', () => (A.callout(ctx, s, `≈${Math.round(S.phaseAngle * 180 / Math.PI)}° ahead`, 'Outer planet at departure', ...arc[20], 800, 278,
          {color: A.light(s, 'window') ? C.coral : C.amber})));
        A.reference(ctx, "callout", 'label', () => (A.callout(ctx, s, `≈${Math.round(S.synodic * 12)} months`, 'Between alignments', ...p2, 800, 463, {i: 2, n: 4, color: C.coral})));
      } else {
        p1 = point(st.inner); p2 = point(st.outer);
        const path = [];
        for (let i = 0; i <= 100; i++) { const E = Math.PI * i / 100; path.push(point([S.a * (Math.cos(E) - S.e), S.a * Math.sqrt(1 - S.e * S.e) * Math.sin(E)])); }
        A.reference(ctx, 'transfer', 'edge', () => (A.line(ctx, path, A.light(s, 'transfer') ? C.coral : C.amber, 5, window.EXPLAIN.parts.progress(A.build(s, 1, 4)))));
        const ship = point(st.ship);
        A.scope(ctx, "spacecraft", 'region', () => (A.pop(ctx, ship[0], ship[1], window.EXPLAIN.parts.progress(A.build(s, 2, 4)), () => {
          A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, ship[0], ship[1], 22, C.amber, 0.4)));
          A.reference(ctx, "spacecraft", 'region', () => (A.ellipse(ctx, ship[0], ship[1], 7, 7, C.amberCore, C.amber, 2)));
        })));
        // Positive tangential impulses at both ends for an outward transfer.
        A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[cx + innerR, cy], [cx + innerR, cy - 55]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: A.light(s, 'departure') ? C.coral : C.amber, width: 4})));
        A.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[cx - 213, cy], [cx - 213, cy + 55]], window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), {color: A.light(s, 'arrival') ? C.coral : C.amber, width: 4})));
        A.reference(ctx, "Transfer ellipse", 'label', () => (A.callout(ctx, s, 'Transfer ellipse', `≈${Math.round(S.days)} days in flight`, ...ship, 800, 273, {color: C.amber})));
        A.reference(ctx, "Two prograde burns", 'label', () => (A.callout(ctx, s, 'Two prograde burns', 'Departure and arrival', cx + innerR, cy - 35, 800, 455, {color: C.amber, i: 2, n: 4})));
      }
      [ [p1, C.blueLt], [p2, C.coral] ].forEach(([pt, col], i) => A.scope(ctx, i ? "arrival" : "departure", 'region', () => (A.pop(ctx, pt[0], pt[1], window.EXPLAIN.parts.progress(A.build(s, i + 2, 4)), () => A.reference(ctx, "planet", 'region', () => (A.ellipse(ctx, pt[0], pt[1], 10, 10, col, C.navy, 2)))))));
      A.leaf(ctx, "text", 'label', () => (A.text(ctx, s, isMars ? 'Earth' : 'Inner planet', 75, 598, {color: C.blueLt})));
      A.leaf(ctx, "text", 'label', () => (A.text(ctx, s, isMars ? 'Mars' : 'Outer planet', 330, 598, {color: C.coral})));
      A.leaf(ctx, "Sun", 'label', () => (A.text(ctx, s, 'Sun', cx + 29, cy + 13, {color: C.amber})));
      A.leaf(ctx, "Orbits share a distance scale; bodies and burns enlarged.", 'label', () => (A.note(ctx, s, 'Orbits share a distance scale; bodies and burns enlarged.', 643)));
      A.leaf(ctx, "Ideal geometry only; real missions need ephemerides.", 'label', () => (A.note(ctx, s, 'Ideal geometry only; real missions need ephemerides.')));
    });
  }
  EX.orbitalTransfer = {draw, solution, state}; EX.parts.attach(EX.orbitalTransfer, "orbitalTransfer"); EX.pieces.orbitalTransfer = EX.orbitalTransfer;
})();
