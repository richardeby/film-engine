/* EXPLAIN.lightClock.draw(ctx,V,{p,t,alpha,labels,highlight:{path,mirrors},
     beta:0.6 [0,.9], phase:0..1 optional}). phase is one LAB-frame round trip;
   absent phase loops with t (rest period 2 animation seconds). Same pair of
   emission/return events in two inertial frames. model(o) gives beta,gamma.
   Transverse mirror spacing is identical; no acceleration or twin paradox. */
(function () {
  'use strict';
  const F = window.FLAT, EX=window.EXPLAIN, K=EX.kit, H = EX.physics2, C = F.C;
  const model = (o = {}) => { const beta = H.bound(o.beta, 0.6, 0, 0.9); return { beta, gamma: 1 / Math.sqrt(1 - beta * beta) }; };
  function draw(ctx, V, o = {}) {
    const clock=K.number(o.t,{min:0,max:16});
    const s = H.begin(ctx, V, {...o,p:1}), m = model(o), h = 120;
    const rest=Number.isFinite(o.phase)?K.unit(o.phase):F.seg(clock,1.2,5.2);
    const lab=Number.isFinite(o.phase)?K.unit(o.phase):F.seg(clock,6.4,6.4+4*m.gamma);
    const dx=2*h*m.beta*m.gamma;
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'A light clock: time dilation', 'Two descriptions of the same emission and return')));
    H.reference(ctx, "rest-clock", 'label', () => (H.label(ctx, s, "Clock's rest frame", 95, 210)));
    H.reference(ctx, "lab-clock", 'label', () => (H.label(ctx, s, 'Lab frame: moving clock', 670, 210)));
    H.scope(ctx, "rest-clock", 'region', () => (H.part(ctx, s, 0, 4, () => {
      for (const y of [290, 410]) H.scope(ctx, "detail-" + y, 'region', () => (H.box(ctx, 265, y - 6, 70, 12, H.accent(s, 'mirrors', C.tealLt), 6)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[300, 410], [300, 290]], C.blueLt, 3, [6, 7])));

    })));
    H.scope(ctx, "lab-clock", 'region', () => (H.part(ctx, s, 1, 4, () => {
      for (const y of [290, 410]) { H.scope(ctx, "detail-" + y, 'region', () => {
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[650, y], [650 + dx, y]], F.rgba(C.blueLt, 0.35), 2, [5, 7])));
        H.reference(ctx, 'mirrors', 'region', () => {
          H.box(ctx,615+dx,y-6,70,12,H.accent(s,'mirrors',C.tealLt),6);
          // Fixed event positions: emission below, reflection above.
          H.box(ctx,615+(y===290?dx/2:0),y-6,70,12,H.accent(s,'mirrors',C.tealLt),6);
        });
      }); }
      const path = [[650, 410], [650 + dx / 2, 290], [650 + dx, 410]];
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, path, C.blueLt, 3, [7, 8])));
      H.leaf(ctx, "glowStroke", 'mark', () => (F.glowStroke(ctx, path, H.accent(s, 'path', C.amber), 3, 0.75)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[665, 250], [785, 250]], window.EXPLAIN.parts.progress(H.step(s, 1)), { color: C.tealLt })));
    })));
    H.reference(ctx, "rest-clock", 'label', () => (H.call(ctx, s, 'vertical light path', 300, 350, 80, 495)));
    H.reference(ctx, "lab-clock", 'label', () => (H.call(ctx, s, 'longer light path', 650 + dx / 2, 290, 805, 495)));
    H.reference(ctx, "rest-clock", 'label', () => (H.label(ctx, s, 'Δτ / T₀ = ' + H.fixed(rest), 100, 555)));
    H.reference(ctx, "lab-clock", 'label', () => (H.label(ctx, s, 'Δt / T₀ = ' + H.fixed(lab * m.gamma), 805, 555)));
    H.reference(ctx, "time-dilation", 'label', () => (H.label(ctx, s, 'Δt = γ Δτ', 100, 610, { size: 44 })));
    H.reference(ctx, "Lorentz-factor", 'label', () => (H.label(ctx, s, 'γ = 1 / √(1 − β²) = ' + H.fixed(m.gamma), 560, 610)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'T₀: rest round trip   •   β = v/c = ' + H.fixed(m.beta) + '   •   c unchanged; slowed.')));
    // The same round trip is inspected in each frame in turn, at the same
    // drawn light speed: 240 px / 4 s versus (240 gamma) px / (4 gamma) s.
    // A completed trip holds; the old 16 s mid-trip endpoint was not a result.
    if(!Number.isFinite(o.phase)){
      EX.motion.mover(ctx,clock,{start:1.2,end:5.2,
        path:[[300,410],[300,290],[300,410]],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,5.2,5.7),[90,516,400,56]);
      EX.motion.mover(ctx,clock,{start:6.4,end:6.4+4*m.gamma,
        path:[[650,410],[650+dx/2,290],[650+dx,410]],ease:'linear'});
      EX.motion.arrival(ctx,F.seg(clock,6.4+4*m.gamma,6.9+4*m.gamma),[795,516,410,56]);
    }
    ctx.restore();
  }
  H.register('lightClock', { draw, model });
})();
