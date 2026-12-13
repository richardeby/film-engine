/* EXPLAIN.doubleSlit.draw(ctx,V,{p,t,alpha,labels,highlight:{slits,screen},
     distinguishability:0 [0,1], slitRatio:.18 [.05,.45], fringes:4 [2,8],
     phase:0 radians, count:260 [0,400], seed:71}). Equal coherent slits,
   ideal path tagging: visibility=sqrt(1-D^2). D=1 removes the cross term.
   intensity(u,o): unnormalised far-field sinc² envelope * (1+V*cos(...)).
   Hits are a seeded sample of this distribution, not particle trajectories. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C,K=window.EXPLAIN.kit;
  function model(o = {}) {
    const D = H.bound(o.distinguishability, 0, 0, 1);
    return { D, visibility: Math.sqrt(1 - D * D), slitRatio: H.bound(o.slitRatio, 0.18, 0.05, 0.45),
      fringes: H.bound(o.fringes, 4, 2, 8), phase: K.num(o.phase) };
  }
  function intensity(u, o = {}) {
    const m = model(o), a = Math.PI * m.slitRatio * m.fringes * u;
    const sinc = Math.abs(a) < 1e-10 ? 1 : Math.sin(a) / a;
    return sinc * sinc * (1 + m.visibility * Math.cos(F.TAU * m.fringes * u + m.phase));
  }
  function hits(o = {}) {
    const n = Math.floor(H.bound(o.count, 260, 0, 400)), R = F.rng(K.num(o.seed, 71));
    // Inverse CDF with fixed bins: bounded work, no rejection loop.
    const cdf = [0], bins = 720;
    for (let i = 0; i < bins; i++) cdf.push(cdf[i] + intensity(-1 + (i + 0.5) * 2 / bins, o));
    const out = [], total = cdf[bins];
    for (let j = 0; j < n; j++) {
      const q = R() * total; let lo = 0, hi = bins;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cdf[mid] < q) lo = mid; else hi = mid; }
      out.push([-1 + (lo + R()) * 2 / bins, R()]);
    }
    return out;
  }
  function draw(ctx, V, o = {}) {
    const clock=K.unit(o.p)*16;
    const s = H.begin(ctx, V, {...o,p:1,t:16}), m = model(o), samples=hits(o);
    const first=Math.max(0,samples.length-3);
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Two slits, one detection at a time', m.D === 1 ? 'Distinguishable paths: no interference cross term' : m.D === 0 ? 'Indistinguishable paths: interference remains' : 'Partial path information reduces fringe visibility')));
    H.part(ctx, s, 0, 4, () => {
      H.reference(ctx, "source", 'region', () => (H.box(ctx, 85, 325, 80, 65, C.teal)));
      H.reference(ctx, "incoming-wave", 'region', () => (H.wave(ctx, 170, 320, 357, s.t * 2, C.amber, 7)));
      for (const [y, h] of [[215, 84], [318, 78], [415, 100]]) H.reference(ctx, "barrier", 'region', () => (H.box(ctx, 330, y, 20, h, H.accent(s, 'slits', C.blue), 7)));
      // Waves indicate amplitudes, not assigned paths of individual particles.
      ctx.save(); ctx.beginPath(); ctx.rect(355, 215, 250, 300); ctx.clip();
      for (const sy of [308, 406]) for (let j = 0; j < 6; j++) { H.scope(ctx, "ring-" + j, 'region', () => {
        const r = 25 + j * 48 + F.mod(s.t * 22, 48);
        ctx.strokeStyle = F.rgba(C.amber, 0.3); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(345, sy, r, -Math.PI / 2, Math.PI / 2); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      }); }
      ctx.restore();
      if (m.D > 0) for (const y of [308, 406]) H.scope(ctx, "detail-" + y, 'region', () => (H.box(ctx, 363, y - 9, 27, 18, F.rgba(C.coral, m.D), 5)));
    });
    H.scope(ctx, "screen", 'region', () => (H.part(ctx, s, 1, 4, () => {
      H.reference(ctx, 'screen', 'region', () => (H.box(ctx, 620, 205, 120, 320, H.accent(s, 'screen', C.ink), 16)));
      const pts = [];
      for (let i = 0; i <= 200; i++) { const u = -1 + i / 100; pts.push([810 + intensity(u, o) * 160, 365 + u * 150]); }
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[810, 215], [810, 515]], C.blueLt, 2)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, C.amber, 4)));
      samples.forEach(([u,x],i)=>H.leaf(ctx,"dot",'region',()=>{
        const at=4.3+(i-first)*4.5;
        const radius=i<first?2.5:2.5*F.smooth(F.seg(clock,at,at+.4));
        if(radius>0)H.dot(ctx,630+x*100,365+150*u,radius,C.amberCore);
      }));
    })));
    H.reference(ctx, "call", 'label', () => (H.call(ctx, s, m.D > 0 ? 'path tags' : 'two slits', 345, 308, 60, 570)));
    H.reference(ctx, "screen hits", 'label', () => (H.call(ctx, s, 'screen hits', 680, 480, 515, 570)));
    H.reference(ctx, "intensity", 'label', () => (H.call(ctx, s, 'intensity', 970, 365, 965, 570)));
    H.leaf(ctx, "Far-field model; path information matters, not human awareness.", 'label', () => (H.note(ctx, s, 'Far-field model; path information matters, not human awareness.')));
    // Three samples of the combined intensity become individual screen hits.
    // This is the distribution-to-detection calculation, not a hidden path
    // taken by a particle through either slit. The complete wave field stays.
    for(let i=first;i<samples.length;i++){
      const start=1.2+(i-first)*4.5,at=start+3.1,[u,x]=samples[i];
      const curve=Array.from({length:81},(_,j)=>{
        const v=u*j/80;return [810+intensity(v,o)*160,365+150*v];
      });
      window.EXPLAIN.motion.mover(ctx,clock,{start,end:start+1.6,path:curve,ease:'linear'});
      const pick=curve[curve.length-1],hit=[630+x*100,365+150*u];
      window.EXPLAIN.motion.arrival(ctx,F.seg(clock,start+1.6,start+2),{x:pick[0],y:pick[1],r:22});
      window.EXPLAIN.motion.mover(ctx,clock,{start:start+2,end:at,path:[pick,hit],label:'+1'});
      window.EXPLAIN.motion.arrival(ctx,F.seg(clock,at,at+.6),{x:hit[0],y:hit[1],r:18});
    }
    ctx.restore();
  }
  H.register('doubleSlit', { draw, model, intensity, hits });
})();
