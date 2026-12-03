/* ============================================================================
   PROP: rock  -  a lumpy, rim-lit gouache rock (a seat or an obstacle).
   Ported unchanged from engine v2 (FILM.rock), so the v2 tests render the same.
   Options: x, z, w (width), d (depth), h (height), seed, col (body colour), depthBias.
   Scenes use it as {prop: 'rock', x, z, w, h, ...} (FILM.rock(o) still works and
   returns that descriptor).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, Paint } = SE;
  const FIG = SE.FIG;
  const TAU = Math.PI * 2;
  /* -------- a rock on the sand: a rim-lit gouache mass (seat, obstacle) -------- */
  const makeRock = function (o) {
    const r = SE.rng(o.seed || 7);
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) { const a = i / n * TAU; pts.push([Math.cos(a) * (1 + (r() - 0.5) * 0.22), Math.sin(a) * (1 + (r() - 0.5) * 0.22)]); }
    return {
      kind: 'rock', seed: o.seed || 7, x: o.x, z: o.z, w: o.w, d: o.d || o.w * 0.8, h: o.h, col: o.col || '#6a5c54', layer: 'near',
      top: (x, z) => o.h,
      depth(cam) { return cam.toCam(this.x, 0, this.z)[2]; },
      draw(ctx, cam, st, mirror) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const c = cam.pk(this.x, this.h * 0.45, this.z, mirror), k = c[3];
        // a lumpy half-ellipsoid: project points on its surface and take the convex hull
        const all = [];
        for (const [u, v] of pts) for (const e of [0, 0.3, 0.55, 0.75, 0.9]) {
          const rr = Math.pow(Math.cos(e * Math.PI / 2), 0.6), hy = Math.pow(Math.sin(e * Math.PI / 2), 0.8) * this.h * (1 + 0.1 * u * v);
          all.push(cam.p(this.x + u * rr * this.w * 0.5, hy, this.z + v * rr * this.d * 0.5, mirror));
        }
        const hull = FILM.hull(all);
        const sm = FIG.chaikin(hull, 2);
        const Lt = st.lightAt(this.x, this.h, this.z);
        const rw = clamp(0.02 * k, 0.8, 3);
        Paint.rim(ctx, FIG.pathOf([sm]), css(st.shade(this.col, 0.78)), css(st.pal.rim), Lt.lx * rw, (mirror ? -Lt.ly : Lt.ly) * rw, st.rimA * Lt.prox);
        // top plane catches sky light
        ctx.save(); FIG.pathOf([sm])(ctx); ctx.clip();
        const tp = cam.p(this.x, this.h, this.z, mirror);
        const g = ctx.createRadialGradient(tp[0], tp[1], 0, tp[0], tp[1], this.w * 0.5 * k);
        g.addColorStop(0, css(st.pal.upper, 0.13)); g.addColorStop(1, css(st.pal.upper, 0));
        ctx.fillStyle = g; ctx.fillRect(tp[0] - this.w * k, tp[1] - this.w * k, this.w * 2 * k, this.w * 2 * k);
        // lichen and grain: a few seeded dabs, darker toward the ground
        const rr = SE.rng(this.seed || 3);
        for (let i = 0; i < 26; i++) {
          const u = (rr() - 0.5) * 0.9, e = rr() * 0.85, q = cam.p(this.x + u * this.w * 0.5, this.h * e, this.z - this.d * 0.42 * Math.cos(u), mirror);
          ctx.fillStyle = css(st.shade(rr() < 0.5 ? '#4a4040' : '#8a7a62', 0.8), 0.12);
          ctx.beginPath(); ctx.ellipse(q[0], q[1], (0.04 + rr() * 0.07) * k, (0.02 + rr() * 0.03) * k, rr() * 0.6, 0, TAU); ctx.fill();
        }
        const lg = ctx.createLinearGradient(0, tp[1], 0, cam.p(this.x, 0, this.z - this.d * 0.5, mirror)[1]);
        lg.addColorStop(0, css(st.pal.veil, 0)); lg.addColorStop(1, css(st.pal.veil, 0.35));
        ctx.fillStyle = lg; ctx.fillRect(tp[0] - this.w * k, tp[1], this.w * 2 * k, this.w * 2 * k);
        ctx.strokeStyle = css(st.shade(this.col, 0.55), 0.5); ctx.lineWidth = Math.max(0.6, 0.012 * k);
        for (let i = 0; i < 3; i++) { const a = cam.p(this.x - this.w * (0.3 - i * 0.25), this.h * 0.9, this.z - this.d * 0.2, mirror), b = cam.p(this.x - this.w * (0.36 - i * 0.22), this.h * 0.25, this.z - this.d * 0.45, mirror); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        ctx.restore();
      },
      shadow(ctx, cam, sd, tanE) {
        ctx.fillStyle = '#000';
        const q = [];
        for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const x = this.x + Math.cos(a) * this.w * 0.5, z = this.z + Math.sin(a) * this.d * 0.5; q.push(cam.p(x, 0, z)); }
        const L = this.h * 0.8 / tanE;
        for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const x = this.x + Math.cos(a) * this.w * 0.42 + sd[0] * L, z = this.z + Math.sin(a) * this.d * 0.42 + sd[2] * L; q.push(cam.p(x, 0, z)); }
        const cx = q.reduce((s, p) => s + p[0], 0) / q.length, cy = q.reduce((s, p) => s + p[1], 0) / q.length;
        q.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
        ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (const p of q) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
      },
    };
  };

  LIB.registerProp('rock', {
    label: 'Rock (sand)',
    about: 'A lumpy half-ellipsoid of rock with a sky-lit top, lichen dabs and cracks; seat or obstacle.',
    defaults: { w: 1.2, h: 0.55 },
    catalog: { set: 'shore-dawn', at: { x: 0, z: 6 }, o: { w: 1.4, d: 1.1, h: 0.62, seed: 12, col: '#a6825c' }, cam: { x: 0.2, y: 0.9, z: 2.6, yaw: 0, F: 1200, py: 300 } },
    make(o) { const r = makeRock(o); if (o.depthBias) r.depthBias = o.depthBias; return r; },
  });
})();
