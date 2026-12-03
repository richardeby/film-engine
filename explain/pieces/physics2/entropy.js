/* EXPLAIN.entropy.draw(ctx,V,{p,t,alpha,labels,highlight:{macrostate},
     particles:8 [2,10] integer, leftCount:4 [0,N] integer}). Two equal-volume
   halves, independent equiprobable left/right labels. model(o) gives N,k,
   multiplicity=choose(N,k), total=2^N, probability, entropyOverKB=ln Ω.
   Coarse configuration entropy, not full thermodynamic gas entropy. Motion
   is decorative within the selected halves; this is not a diffusion solver. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - i + 1) / i; return Math.round(r); };
  function model(o = {}) {
    const N = Math.round(H.bound(o.particles, 8, 2, 10)), k = Math.round(H.bound(o.leftCount, Math.floor(N / 2), 0, N));
    const multiplicity = choose(N, k), total = 2 ** N;
    return { N, k, multiplicity, total, probability: multiplicity / total, entropyOverKB: Math.log(multiplicity) };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o), x0 = 660, width = 510 / (m.N + 1);
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Entropy and multiplicity', 'Count the arrangements that fit one description')));
    H.scope(ctx, "container", 'region', () => (H.part(ctx, s, 0, 4, () => {
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, 90, 260, 450, 240, C.ink, 24)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[315, 270], [315, 490]], C.tealLt, 2, [6, 8])));
      for (let i = 0; i < m.N; i++) { H.scope(ctx, "particle-" + i, 'region', () => {
        const left = i < m.k, j = left ? i : i - m.k, x = (left ? 130 : 355) + (j % 3) * 62;
        const y = 300 + Math.floor(j / 3) * 50;
        H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, x + Math.sin(s.t * 0.7 + i) * 7, y + Math.cos(s.t * 0.6 + i * 2) * 7, 10, C.tealLt)));
      }); }
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x0, 500], [1180, 500]], C.blueLt, 2)));
    })));
    const max = choose(m.N, Math.floor(m.N / 2));
    for (let k = 0; k <= m.N; k++) { H.scope(ctx, "bar-" + k, 'region', () => {
      const h = choose(m.N, k) / max * 220, x = x0 + k * width;
      H.scope(ctx, "bar", 'region', () => (H.part(ctx, s, k, m.N + 1, () => H.reference(ctx, 'macrostate', 'region', () => (H.box(ctx, x, 500 - h, width - 9, Math.max(2, h), k === m.k ? H.accent(s, 'macrostate', C.coral) : C.blue, 7))))));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, String(k), x + (width - 9) / 2, 545, { align: 'center' })));
    }); }
    H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, m.k + ' left  /  ' + (m.N - m.k) + ' right', 115, 225)));
    H.reference(ctx, "arrangement count Ω", 'label', () => (H.call(ctx, s, 'arrangement count Ω', x0 + m.k * width + (width - 9) / 2, 500 - m.multiplicity / max * 220, 730, 210)));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, s, 'Ω = ' + m.multiplicity + ' of ' + m.total, 90, 580)));
    H.leaf(ctx, "number on left", 'label', () => (H.content(ctx, s, 'number on left', 800, 595)));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, s, 'Sconfig / kB = ln Ω = ' + H.fixed(m.entropyOverKB), 90, 630)));
    H.leaf(ctx, "Toy location states, not full gas entropy; fluctuations are possible.", 'label', () => (H.note(ctx, s, 'Toy location states, not full gas entropy; fluctuations are possible.')));
    ctx.restore();
  }
  H.register('entropy', { draw, model, choose });
})();
