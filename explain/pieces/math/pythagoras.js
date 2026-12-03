/* EXPLAIN.pythagoras.draw(ctx,V,{p,t,labels,highlight,alpha,a:3,b:4,u}).
   u=0..1 rearranges four congruent right triangles in the right board.
   If u omitted, clamp(t/3). highlight:'squares'|'triangles'.
   layout(a,b,u) returns exact vertices in units of a,b; rigid translations
   and rotations, never vertex morphs. Transit can overlap; only endpoints tile. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  function layout(a = 3, b = 4, u = 0) {
    a = H.limit(a, 3, 1, 10); b = H.limit(b, 4, 1, 10); u = F.clamp(H.num(u, 0));
    const L = a + b, starts = [[0, 0, 0], [L, 0, Math.PI / 2], [L, L, Math.PI], [0, L, -Math.PI / 2]];
    const ends = [[a, a, -Math.PI / 2], [L, 0, Math.PI / 2], [a, L, Math.PI], [0, a, 0]];
    const triangles = starts.map((v, i) => {
      const e = ends[i], x = F.lerp(v[0], e[0], u), y = F.lerp(v[1], e[1], u), angle = F.lerp(v[2], e[2], u);
      return [[x, y], [x + a * Math.cos(angle), y + a * Math.sin(angle)], [x - b * Math.sin(angle), y + b * Math.cos(angle)]];
    });
    return { a, b, c: Math.hypot(a, b), L, triangles, center: [[a, 0], [L, a], [b, L], [0, b]] };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const u = F.ease.inOut(H.limit(o.u, s.t / 3, 0, 1)), d = layout(o.a, o.b, u), start = layout(d.a, d.b, 0), size = 350, scale = size / d.L;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'Pythagoras by rearrangement', 'Right triangle: a = ' + H.fmt(d.a) + ', b = ' + H.fmt(d.b) + ', c = √(a² + b²)')));
    const colors = [C.teal, C.blue, C.tealLt, C.blueLt];
    const board = (ox, data, right) => window.EXPLAIN.parts.part(ctx, right?'right-board':'left-board', 'group', () => (H.group(ctx, s, right ? 1 : 0, 3, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, ox, 210, size, size, C.ink, 0.6, 0)));
      const map = pts => pts.map(q => [ox + q[0] * scale, 210 + q[1] * scale]);
      if (!right) { window.EXPLAIN.parts.part(ctx, 'c-square', 'region', () => (H.poly(ctx, map(d.center), window.EXPLAIN.parts.hot(null, s.highlight === 'squares') ? C.coral : C.amber, 0.35))); window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'left-board/c-square', () => (H.text(ctx, s, 'c²', ox + 175, 400, { size: 48, align: 'center' }))); }
      if (right && u === 1) {
        window.EXPLAIN.parts.part(ctx, 'a-square', 'region', () => (H.box(ctx, ox, 210, d.a * scale, d.a * scale, C.amber, 0.35, 0)));
        window.EXPLAIN.parts.part(ctx, 'b-square', 'region', () => (H.box(ctx, ox + d.a * scale, 210 + d.a * scale, d.b * scale, d.b * scale, C.amber, 0.35, 0)));
        window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'right-board/a-square', () => (H.text(ctx, s, 'a²', ox + d.a * scale / 2, 222 + d.a * scale / 2, { size: 42, align: 'center' })));
        window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'right-board/b-square', () => (H.text(ctx, s, 'b²', ox + (d.a + d.b / 2) * scale, 222 + (d.a + d.b / 2) * scale, { size: 42, align: 'center' })));
      }
      data.triangles.forEach((tr, i) => { const _partC2441 = window.EXPLAIN.parts.begin(ctx, 'triangle-'+(i+1), 'region', undefined); try {
        window.EXPLAIN.parts.outline(ctx,map(tr));window.EXPLAIN.parts.leaf(ctx, "poly", 'mark', () => (H.poly(ctx, map(tr), window.EXPLAIN.parts.hot(null, s.highlight === 'triangles') ? F.mixHex(colors[i], C.coral, 0.35) : colors[i], 0.95, C.navy)));
        // Right-angle corner marker follows this rigid triangle's two legs.
        const [r, v, w] = tr, q = 0.08;
        const A = [r[0] + (v[0] - r[0]) * q, r[1] + (v[1] - r[1]) * q];
        const B = [A[0] + (w[0] - r[0]) * q, A[1] + (w[1] - r[1]) * q];
        const D = [r[0] + (w[0] - r[0]) * q, r[1] + (w[1] - r[1]) * q];
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, map([A, B, D]), C.ink, 2)));
      } finally { window.EXPLAIN.parts.end(_partC2441); } });
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[ox,210],[ox+size,210],[ox+size,560],[ox,560],[ox,210]], C.blueLt, 2)));
    })));
    board(145, start, false); board(785, d, true);
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(s, "outer-area-explanation") ? H.text(ctx, s, 'Same outer area: (a + b)²', 640, 175, { align: 'center' }) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[560, 385], [700, 385]], window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(s.p)), { color: C.amber })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((u === 1 ? H.text : H.annotation)(ctx, s, u === 1 ? 'c² = a² + b²' : 'Move the same four triangles', 640, 625, { align: 'center', size: 42 })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, u > 0 && u < 1 ? 'Rigid pieces overlap in transit; only the endpoints are tilings.' : 'Equal outer squares − the same four triangles = equal leftover areas.'))); ctx.restore();
  }
  H.register('pythagoras', { draw, layout });
})();
