/* EXPLAIN.neuromuscularJunction.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     phase:0..4,highlight:'ach'|'ap'|'calcium'|'contraction'})
   phase overrides elapsed animation t. Default phase=clamp(t,0,4), no loop.
   0 ready; 0..1 ACh release/binding; 1..2 muscle AP along sarcolemma/T-tubule;
   2..3 Ca2+ from SR; 3..4 activation/shortening. Sequence slowed nonuniformly.
   state(o) reports cumulative stage progress; molecular channels symbolic.
   No physical time calibration, relaxation, transmitter clearance or force model. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  function state(o = {}) {
    const phase = F.clamp(H.num(o.phase, H.time(o)), 0, 4);
    return { phase, ach: F.seg(phase, 0, 1), ap: F.seg(phase, 1, 2), calcium: F.seg(phase, 2, 3), contraction: F.seg(phase, 3, 4) };
  }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o), st = state(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Nerve signal → muscle contraction', 'Neuromuscular junction and excitation–contraction coupling', o)));
    window.EXPLAIN.parts.leaf(ctx, "nerve-terminal", 'region', () => (H.part(ctx, p, 0, 4, 290, 275, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 94, 243, 145, 32, C.teal, 16)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 197, 204, 256, 107, C.teal, 48)));
      for (let k = 0; k < 5; k++) {const _scopeA1291 = window.EXPLAIN.parts.begin(ctx, 'vesicle-' + (k + 1), 'cell', undefined); try {

        const vx = 245 + k * 40, fuse = F.seg(st.ach, 0, 0.25);
        const vy = k === 2 ? 294 + 14 * fuse : 251 + Math.sin(k) * 14;
        if (k === 2) {
          const gap = fuse * 1.05;
          ctx.strokeStyle = C.tealLt; ctx.lineWidth = 3; ctx.beginPath();
          ctx.arc(vx, vy, 15, Math.PI / 2 + gap, Math.PI * 2.5 - gap); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
        } else window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, vx, vy, 15, 15, C.tealDk)));
        if (k !== 2 || fuse < 0.6) for (let j = 0; j < 3; j++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, vx - 5 + j * 5, vy, 2.5, 2.5, C.amber)));
      
} finally { window.EXPLAIN.parts.end(_scopeA1291); }
}
      // Presynaptic Ca2+ entry is separately drawn; SR calcium is below/right.
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[168, 237], [222, 255]], window.EXPLAIN.parts.progress(F.stagger(p, 1, 4)), { color: C.amber, width: 3 })));
      window.EXPLAIN.parts.leaf(ctx, "label-ca2", 'label', () => (H.text(ctx, 'Ca2+', 78, 235, 1, { color: C.amber })));
      for (let k = 0; k < 9; k++) {const _scopeA2121 = window.EXPLAIN.parts.begin(ctx, 'acetylcholine-' + (k + 1), 'mark', undefined); try {

        const u = F.seg(st.ach, 0.08 + (k % 3) * 0.06, 0.85 + (k % 3) * 0.06);
        if (u > 0) {
          const x = F.lerp(325, 266 + (k % 5) * 33, F.ease.inOut(u)) + Math.sin(u * 7 + k) * 7 * (1 - u);
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x, F.lerp(317, 355, F.ease.inOut(u)), 4, 4, C.amber)));
          window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x, F.lerp(317, 355, F.ease.inOut(u)), 12, C.amber, 0.22)));
        }
      
} finally { window.EXPLAIN.parts.end(_scopeA2121); }
}
    })));
    window.EXPLAIN.parts.leaf(ctx, "muscle-fibre", 'region', () => (H.part(ctx, p, 1, 4, 640, 460, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 75, 365, 1128, 225, C.tealDk, 28, 0.65)));
      // The T-tubule lumen is continuous with extracellular space.
const _scopeA2682 = window.EXPLAIN.parts.begin(ctx, "t-tubule", 'region', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 620, 353, 42, 165, C.navy, 20)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[90, 365], [620, 365], [620, 497], [641, 517], [662, 497], [662, 365], [1185, 365]], C.tealLt, 5)));

} finally { window.EXPLAIN.parts.end(_scopeA2682); }
      for (let k = 0; k < 5; k++) {const _scopeA2884 = window.EXPLAIN.parts.begin(ctx, 'receptor-' + (k + 1), 'region', undefined); try {

        const x = 254 + k * 33;
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, x, 353, 9, 27, st.ach > 0.7 ? C.amber : C.blueLt, 4)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, x + 15, 353, 9, 27, st.ach > 0.7 ? C.amber : C.blueLt, 4)));
      
} finally { window.EXPLAIN.parts.end(_scopeA2884); }
}
      if (st.ap > 0) {
        const path = F.poly([[425, 365], [620, 365], [620, 497]]);
        window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, path, st.ap, 0.22, C.amber, 4, 1)));
        // Surface propagation in both directions, not ACh travelling inside.
        window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly([[320, 365], [95, 365]]), st.ap, 0.22, C.amber, 3, 0.8)));
      }
const _scopeA3393 = window.EXPLAIN.parts.begin(ctx, "calcium-store", 'region', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 703, 421, 451, 34, C.blue, 15)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 703, 548, 451, 24, C.blue, 12)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[1136, 439], [1167, 500], [1136, 560]], C.blue, 18)));

} finally { window.EXPLAIN.parts.end(_scopeA3393); }
      for (let j = 0; j < 13; j++) {const _scopeA3599 = window.EXPLAIN.parts.begin(ctx, 'calcium-' + (j + 1), 'mark', undefined); try {

        const u = st.calcium, x = 732 + j * 30;
        const y = F.lerp(437, 471 + (j % 3) * 12, u);
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x, y, 3.4, 3.4, u > 0 ? C.amber : C.blueLt)));
        if (u > 0) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x, y, 13, C.amber, u * 0.22)));
      
} finally { window.EXPLAIN.parts.end(_scopeA3599); }
}
      H.sarcomere(ctx, 750, 510, 335, 65, { shorten: st.contraction, t, highlight: H.selected(o, 'contraction') ? 'myosin' : '' });
    })));
    const steps = ['1  ACh', '2  Muscle AP', '3  SR calcium', '4  Contraction'];
    steps.forEach((s, i) => { return window.EXPLAIN.parts.part(ctx, ['ach','ap','calcium','contraction'][i], 'label', () => {
      const id = ['ach', 'ap', 'calcium', 'contraction'][i], on = st[id] > 0;
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, s, 57 + i * 308, 169, window.EXPLAIN.parts.progress(F.stagger(p, i, 4)), { color: on || H.selected(o, id) ? C.amber : C.textDim })));
    }); });
    window.EXPLAIN.parts.link(ctx, "label", 'label', "muscle-fibre/receptor-3", () => (H.call(ctx, o, 330, 365, 72, 570, 'ACh receptors', null, C.tealLt)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "muscle-fibre/t-tubule", () => (H.call(ctx, o, 641, 438, 526, 286, 'T-tubule', null, C.tealLt)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "muscle-fibre/calcium-store", () => (H.call(ctx, o, 989, 438, 811, 286, 'Calcium store (SR)', null, C.blueLt)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['ACh = acetylcholine; AP = action potential; SR = calcium store.',
      'Simplified and slowed; Ca2+ acts via troponin. ATP is required.'], o)));
    H.end(ctx);
  }
  EX.neuromuscularJunction = { draw, state };
  window.EXPLAIN.parts.attach(EX.neuromuscularJunction,'neuromuscularJunction',2); EX.pieces.neuromuscularJunction = EX.neuromuscularJunction;
})();
