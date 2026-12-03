/* Staging props for the effects tests (not effects): an oil drum (metal) and a crate (wood).
   Same contract as FILM.rock: depth(cam), draw(ctx, cam, st, mirror), shadow(...), plus box(cam)
   so effect light can light them. */
(function () {
  'use strict';
  const { css, clamp, Paint } = SE;
  const FXP = {};
  const boxOf = (cam, pts) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); } return [x0 - 8, y0 - 8, x1 + 8, y1 + 8]; };

  FXP.drum = function (o) {
    const R = o.r || 0.29, Hh = o.h || 0.88;
    return {
      kind: 'drum', x: o.x, z: o.z, w: R * 2, h: Hh, layer: 'near', col: o.col || '#4a5a5a',
      depth(cam) { return cam.toCam(this.x, 0, this.z)[2]; },
      box(cam) { return boxOf(cam, [cam.p(this.x - R, 0, this.z), cam.p(this.x + R, 0, this.z), cam.p(this.x - R, Hh, this.z), cam.p(this.x + R, Hh, this.z), cam.p(this.x, Hh, this.z - R), cam.p(this.x, 0, this.z - R)]); },
      draw(ctx, cam, st, mirror) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const c0 = cam.pk(this.x, 0, this.z, mirror), c1 = cam.pk(this.x, Hh, this.z, mirror), k = c0[3];
        const rx = R * k, ry0 = R * k * clamp(cam.y / c0[2], 0.05, 1), ry1 = R * c1[3] * clamp((cam.y - Hh) / c1[2], -1, 1);
        const path = (c) => { c.beginPath(); c.ellipse(c0[0], c0[1], rx, Math.abs(ry0), 0, 0, Math.PI); c.lineTo(c1[0] - rx, c1[1]); c.ellipse(c1[0], c1[1], rx, Math.abs(ry1), 0, Math.PI, 0, ry1 < 0); c.closePath(); };
        const dx = st.sunXY[0] - c1[0], dy = st.sunXY[1] - c1[1], l = Math.hypot(dx, dy) || 1, rw = clamp(0.025 * k, 0.8, 3);
        Paint.rim(ctx, path, css(st.shade(this.col, 0.8)), css(st.pal.rim), dx / l * rw, dy / l * rw, st.rimA * 0.8);
        ctx.save(); path(ctx); ctx.clip();
        const g = ctx.createLinearGradient(c0[0] - rx, 0, c0[0] + rx, 0);
        g.addColorStop(0, css(st.pal.veil, 0.35)); g.addColorStop(0.55, css(st.pal.upper, 0.1)); g.addColorStop(1, css(st.pal.veil, 0.4));
        ctx.fillStyle = g; ctx.fillRect(c0[0] - rx - 2, c1[1] - 40, rx * 2 + 4, c0[1] - c1[1] + 80);
        ctx.strokeStyle = css(st.shade(this.col, 0.5), 0.7); ctx.lineWidth = Math.max(1, 0.02 * k);
        for (const u of [0.33, 0.66]) { const y = c0[1] + (c1[1] - c0[1]) * u; ctx.beginPath(); ctx.ellipse(c0[0], y, rx, Math.abs(ry0 + (ry1 - ry0) * u), 0, 0, Math.PI); ctx.stroke(); }
        ctx.fillStyle = css(st.shade('#7a4a30', 0.7), 0.35);
        for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(c0[0] + (i * 0.37 - 0.8) * rx, c0[1] + (c1[1] - c0[1]) * (0.2 + 0.15 * i), rx * 0.18, rx * 0.08, 0.3, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
        if (ry1 > 0) { ctx.fillStyle = css(st.shade(this.col, 1.05)); ctx.beginPath(); ctx.ellipse(c1[0], c1[1], rx * 0.98, ry1 * 0.98, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = css(st.pal.rim, st.rimA * 0.5); ctx.lineWidth = Math.max(0.8, 0.012 * k); ctx.stroke(); }
      },
      shadow(ctx, cam, sd, tanE) {
        ctx.fillStyle = '#000'; const Lh = Hh * 0.9 / tanE, q = [];
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; q.push(cam.p(this.x + Math.cos(a) * R, 0, this.z + Math.sin(a) * R)); q.push(cam.p(this.x + Math.cos(a) * R + sd[0] * Lh, 0, this.z + Math.sin(a) * R + sd[2] * Lh)); }
        const cx = q.reduce((s, p) => s + p[0], 0) / q.length, cy = q.reduce((s, p) => s + p[1], 0) / q.length;
        q.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
        ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (const p of q) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
      },
    };
  };

  FXP.crate = function (o) {
    const w = o.w || 0.8, d = o.d || 0.8, Hh = o.h || 0.7;
    return {
      kind: 'crate', x: o.x, z: o.z, w, h: Hh, layer: 'near', col: o.col || '#8a6a48',
      depth(cam) { return cam.toCam(this.x, 0, this.z)[2]; },
      corners(cam, mirror) { const out = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0, Hh]) out.push(cam.pk(this.x + sx * w / 2, y, this.z + sz * d / 2, mirror)); return out; },
      box(cam) { return boxOf(cam, this.corners(cam, false)); },
      draw(ctx, cam, st, mirror) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const x0 = this.x - w / 2, x1 = this.x + w / 2, z0 = this.z - d / 2, z1 = this.z + d / 2;
        const Pp = (x, y, z) => cam.p(x, y, z, mirror);
        const faces = [
          { pts: [[x0, 0, z0], [x1, 0, z0], [x1, Hh, z0], [x0, Hh, z0]], n: [0, 0, -1], k: 0.85 },
          { pts: [[x0, 0, z1], [x0, 0, z0], [x0, Hh, z0], [x0, Hh, z1]], n: [-1, 0, 0], k: 0.7 },
          { pts: [[x1, 0, z0], [x1, 0, z1], [x1, Hh, z1], [x1, Hh, z0]], n: [1, 0, 0], k: 0.7 },
          { pts: [[x0, Hh, z0], [x1, Hh, z0], [x1, Hh, z1], [x0, Hh, z1]], n: [0, 1, 0], k: 1.15 },
        ];
        const k = cam.pk(this.x, Hh / 2, this.z)[3];
        for (const f of faces) {
          const c = [this.x + f.n[0] * w / 2, Hh / 2 + f.n[1] * Hh / 2, this.z + f.n[2] * d / 2];
          const v = [cam.x - c[0], cam.y - c[1], cam.z - c[2]];
          if (v[0] * f.n[0] + v[1] * f.n[1] + v[2] * f.n[2] <= 0) continue;
          const q = f.pts.map((p) => Pp(p[0], p[1], p[2]));
          ctx.fillStyle = css(st.shade(this.col, f.k)); ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (const p of q) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = css(st.shade('#3a2a1c', 0.8), 0.6); ctx.lineWidth = Math.max(0.8, 0.015 * k);
          if (f.n[1] === 0) for (const u of [0.33, 0.66]) { const a = [lerp3(f.pts[0], f.pts[3], u), lerp3(f.pts[1], f.pts[2], u)].map((p) => Pp(p[0], p[1], p[2])); ctx.beginPath(); ctx.moveTo(a[0][0], a[0][1]); ctx.lineTo(a[1][0], a[1][1]); ctx.stroke(); }
          ctx.strokeStyle = css(st.pal.rim, st.rimA * (f.n[1] > 0 ? 0.55 : 0.25)); ctx.lineWidth = Math.max(0.8, 0.012 * k);
          ctx.beginPath(); ctx.moveTo(q[2][0], q[2][1]); ctx.lineTo(q[3][0], q[3][1]); ctx.stroke();
        }
      },
      shadow(ctx, cam, sd, tanE) {
        ctx.fillStyle = '#000'; const Lh = Hh / tanE, q = [];
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = this.x + sx * w / 2, z = this.z + sz * d / 2; q.push(cam.p(x, 0, z)); q.push(cam.p(x + sd[0] * Lh, 0, z + sd[2] * Lh)); }
        const cx = q.reduce((s, p) => s + p[0], 0) / q.length, cy = q.reduce((s, p) => s + p[1], 0) / q.length;
        q.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
        ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (const p of q) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
      },
    };
  };
  function lerp3(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }

  /* a rifle held by an actor: drawn from the butt (at the right shoulder) to the muzzle */
  FXP.rifle = function (butt, muzzle) {
    return {
      part(S, cam, st, fi, A, mirror) {
        const a = cam.pk(butt[0], butt[1], butt[2], mirror), b = cam.pk(muzzle[0], muzzle[1], muzzle[2], mirror);
        return {
          d: Math.min(a[2], b[2]) - 0.02, kind: 'rifle',
          draw(ctx, Pp) {
            ctx.fillStyle = css(st.shade('#2a2426', 0.7));
            const m = [a[0] + (b[0] - a[0]) * 0.3, a[1] + (b[1] - a[1]) * 0.3];
            Paint.taper(ctx, [[a[0], a[1] + 0.03 * a[3]], [m[0], m[1] + 0.015 * a[3]], [b[0], b[1]]], 0.07 * a[3], 0.02 * b[3]);
            ctx.fillStyle = css(st.shade('#1e1a1c', 0.6)); const mg = [a[0] + (b[0] - a[0]) * 0.42, a[1] + (b[1] - a[1]) * 0.42];
            Paint.taper(ctx, [[mg[0], mg[1]], [mg[0] + 0.01 * a[3], mg[1] + 0.13 * a[3]]], 0.035 * a[3], 0.03 * a[3]);
            ctx.strokeStyle = css(st.pal.rim, st.rimA * 0.5); ctx.lineWidth = Math.max(0.7, 0.008 * a[3]);
            ctx.beginPath(); ctx.moveTo(m[0], m[1] - 0.012 * a[3]); ctx.lineTo(b[0], b[1] - 0.006 * b[3]); ctx.stroke();
          },
        };
      },
    };
  };
  window.FXP = FXP;
})();
