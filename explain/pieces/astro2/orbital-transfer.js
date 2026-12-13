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
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  function solution(innerAU = 1, outerAU = 1.524) {
    const r1 = K.number(innerAU,O.n9), r2 = K.number(outerAU,{fallback:1.524,min:r1 * 1.05,max:r1 * 3});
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
    const S = solution(innerAU, outerAU), u = K.number(phase,O.n10), M = Math.PI * u;
    let E = M;
    for (let i = 0; i < 12; i++) E -= (E - S.e * Math.sin(E) - M) / (1 - S.e * Math.cos(E));
    return {solution: S, eccentricAnomaly: E, ship: [S.a * (Math.cos(E) - S.e), S.a * Math.sqrt(1 - S.e * S.e) * Math.sin(E)],
      inner: [S.r1 * Math.cos(S.n1 * S.tof * u), S.r1 * Math.sin(S.n1 * S.tof * u)],
      outer: [S.r2 * Math.cos(S.phaseAngle + S.n2 * S.tof * u), S.r2 * Math.sin(S.phaseAngle + S.n2 * S.tof * u)]};
  }
  function draw(ctx, V, o = {}) {
    const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{
      const S = solution(s.innerAU, s.outerAU), isMars = Math.abs(S.r1 - 1) < 1e-8 && Math.abs(S.r2 - 1.524) < 1e-8;
      const windowMode = s.mode === 'window', q = A.phase(s), st = state(q, S.r1, S.r2), scale = 213 / S.r2, cx = 415, cy = 370;
      const point = v => [cx + v[0] * scale, cy - v[1] * scale], innerR = S.r1 * scale;
      K.scope(ctx,O.heading,() => (A.title(ctx, s, windowMode ? 'Orbital transfers: launch windows' : isMars ? 'Earth → Mars: Hohmann transfer' : 'Hohmann transfer between solar orbits',
        'Ideal circular, coplanar heliocentric orbits')));
      A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,n:4}), () => {
        K.marker(ctx,{...O.disk,x:cx,y:cy,rx:innerR,ry:innerR,fill:null,stroke:F.rgba(C.blueLt, 0.55),width:2,part:{...O.ref,id:"inner-orbit"}});
        K.marker(ctx,{...O.disk,x:cx,y:cy,rx:213,ry:213,fill:null,stroke:F.rgba(C.coral, 0.65),width:2,part:{...O.ref,id:"outer-orbit"}});
        K.scope(ctx,O.glow,() => (F.glow(ctx, cx, cy, 50, C.amber, 0.2 + 0.02 * Math.sin(s.t))));
        K.marker(ctx,{...O.disk,x:cx,y:cy,rx:18,ry:18,fill:C.amber,part:{...O.ref,id:"Sun"}});
      });
      let p1, p2;
      if (windowMode) {
        const days = K.number(s.days,O.n11), angle = S.phaseAngle + (S.n2 - S.n1) * days / 365.25;
        p1 = point([S.r1, 0]); p2 = point([S.r2 * Math.cos(angle), S.r2 * Math.sin(angle)]);
        const arc = [];
        for (let i = 0; i <= 40; i++) { const a = S.phaseAngle * i / 40; arc.push([cx + innerR * 0.67 * Math.cos(a), cy - innerR * 0.67 * Math.sin(a)]); }
        K.scope(ctx,O.line,() => (A.line(ctx, arc, C.amber, 4, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:4}))));
        K.scope(ctx,O.line,() => (A.line(ctx, [[cx, cy], point([S.r2, 0])], C.tealDk, 2, pr(s.p || bd(s.p)), [6, 6])));
        K.scope(ctx,O.line,() => (A.line(ctx, [[cx, cy], point([S.r2 * Math.cos(S.phaseAngle), S.r2 * Math.sin(S.phaseAngle)])], C.tealLt, 2, pr(s.p || bd(s.p)), [6, 6])));
        K.scope(ctx,{...O.ref,id:'window'},() => (A.callout(ctx, s, `≈${Math.round(S.phaseAngle * 180 / Math.PI)}° ahead`, 'Outer planet at departure', ...arc[20], 800, 278,
          {color: K.hot(s.highlight,{id:'window',arrays:'map'}) ? C.coral : C.amber})));
        K.scope(ctx,O.callout,() => (A.callout(ctx, s, `≈${Math.round(S.synodic * 12)} months`, 'Between alignments', ...p2, 800, 463, {i: 2, n: 4, color: C.coral})));
      } else {
        p1 = point(st.inner); p2 = point(st.outer);
        const path = [];
        for (let i = 0; i <= 100; i++) { const E = Math.PI * i / 100; path.push(point([S.a * (Math.cos(E) - S.e), S.a * Math.sqrt(1 - S.e * S.e) * Math.sin(E)])); }
        K.scope(ctx,{...O.route,id:'transfer'},() => (A.line(ctx, path, K.hot(s.highlight,{id:'transfer',arrays:'map'}) ? C.coral : C.amber, 5, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:4}))));
        const ship = point(st.ship);
        K.scope(ctx,{...O.region,id:"spacecraft"},() => (A.pop(ctx, ship[0], ship[1], K.progress(s.p || bd(s.p),{...O.progress,i:2,n:4}), () => {
          F.glow(ctx, ship[0], ship[1], 22, C.amber, 0.4);
          K.marker(ctx,{...O.disk,x:ship[0],y:ship[1],rx:7,ry:7,fill:C.amberCore,stroke:C.amber,width:2,part:{...O.ref,id:"spacecraft"}});
        })));
        // Positive tangential impulses at both ends for an outward transfer.
        K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[cx + innerR, cy], [cx + innerR, cy - 55]], pr(s.p || bd(s.p)), {color: K.hot(s.highlight,{id:'departure',arrays:'map'}) ? C.coral : C.amber, width: 4})));
        K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[cx - 213, cy], [cx - 213, cy + 55]], pr(s.p || bd(s.p)), {color: K.hot(s.highlight,{id:'arrival',arrays:'map'}) ? C.coral : C.amber, width: 4})));
        K.scope(ctx,{...O.ref,id:"Transfer ellipse"},() => (A.callout(ctx, s, 'Transfer ellipse', `≈${Math.round(S.days)} days in flight`, ...ship, 800, 273, {color: C.amber})));
        K.scope(ctx,{...O.ref,id:"Two prograde burns"},() => (A.callout(ctx, s, 'Two prograde burns', 'Departure and arrival', cx + innerR, cy - 35, 800, 455, {color: C.amber, i: 2, n: 4})));
      }
      [ [p1, C.blueLt], [p2, C.coral] ].forEach(([pt, col], i) => K.scope(ctx,{...O.region,id:i ? "arrival" : "departure"},() => (A.pop(ctx, pt[0], pt[1], K.progress(s.p || bd(s.p),{...O.progress,i:i + 2,n:4}), () => K.marker(ctx,{...O.disk,x:pt[0],y:pt[1],rx:10,ry:10,fill:col,stroke:C.navy,width:2,part:{...O.ref,id:"planet"}})))));
      K.scope(ctx,O.text,() => (A.text(ctx, s, isMars ? 'Earth' : 'Inner planet', 75, 598, {color: C.blueLt})));
      K.scope(ctx,O.text,() => (A.text(ctx, s, isMars ? 'Mars' : 'Outer planet', 330, 598, {color: C.coral})));
      K.scope(ctx,{...O.label,id:"Sun"},() => (A.text(ctx, s, 'Sun', cx + 29, cy + 13, {color: C.amber})));
      K.scope(ctx,{...O.label,id:"Orbits share a distance scale; bodies and burns enlarged."},() => (A.note(ctx, s, 'Orbits share a distance scale; bodies and burns enlarged.', 643)));
      K.scope(ctx,{...O.label,id:"Ideal geometry only; real missions need ephemerides."},() => (A.note(ctx, s, 'Ideal geometry only; real missions need ephemerides.')));
    });
  }
  K.register('orbitalTransfer',{draw, solution, state});
})();
