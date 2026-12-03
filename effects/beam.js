/* beam: a cone of light in haze (flashlight, searchlight), with dust motes in it, a glare at the
   lamp, and a pool of light where it meets the ground.
   FX.make('beam', { at: [x,y,z] | (t, W) => ..., dir: [dx,dy,dz] | (t, W) => ..., len: 9 (m),
     spread: 0.12 (half angle, rad), haze: 0.5 (how much the air shows the beam),
     color: '#fff2d8', intensity, light: { k, r } (the pool), start, dur, seed })
   Searchlight: FX.make('beam', { at: [x, 8, z], dir: (t) => [...sweeping...], len: 70, spread: 0.05 }) */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  FX.define('beam', function (o) {
    const len = o.len || 9, sp = o.spread || 0.12, I = o.intensity, col = H(o.color || '#fff2d8');
    const L = FX.light(o, { color: o.color || '#fff2d8', k: 2.2, r: Math.max(1.2, len * Math.tan(sp) * 1.4) });
    const on = (t) => t >= o.start && t <= o.start + o.dur;
    const geo = (t, W) => {
      const a = FX.pos(o, t, W), d = nrm(typeof o.dir === 'function' ? o.dir(t, W) : o.dir);
      let reach = len, hit = null;
      if (d[1] < -1e-3) { const s = -a[1] / d[1]; if (s < len) { reach = s; hit = [a[0] + d[0] * s, 0, a[2] + d[2] * s]; } }
      return { a, d, reach, hit, e: [a[0] + d[0] * reach, a[1] + d[1] * reach, a[2] + d[2] * reach] };
    };
    return {
      lights(t, C, out) {
        if (!on(t) || !L) return;
        const g = geo(t, C.W);
        if (g.hit) out.push({ p: [g.hit[0], 0.35, g.hit[2]], c: FX.lin(L.color, L.k * I * clamp(6 / g.reach, 0.3, 1.5)), r: L.r });
      },
      items(t, C, out) {
        if (!on(t)) return;
        const cam = C.cam, g = geo(t, C.W);
        out.push({
          x: g.a[0], z: g.a[2], d: cam.depthXZ(g.a[0], g.a[2]) - 0.05,
          draw() {},
          emit(ctx, mirror) {
            const A = cam.pk(g.a[0], g.a[1], g.a[2], mirror);
            if (A[2] < 0.3) return;
            // the cone, sampled along its length so perspective holds; three soft layers
            const N = 14, haze = (o.haze === undefined ? 0.5 : o.haze) * I;
            ctx.filter = 'blur(' + clamp(0.1 * A[3], 3, 12).toFixed(1) + 'px)';
            for (const [wk, al] of [[1.0, 0.035], [0.62, 0.05], [0.3, 0.07]]) {
              const Lp = [], Rp = [];
              for (let i = 0; i <= N; i++) {
                const s = (i / N) * g.reach, c = [g.a[0] + g.d[0] * s, g.a[1] + g.d[1] * s, g.a[2] + g.d[2] * s];
                const q = cam.pk(c[0], c[1], c[2], mirror); if (q[2] < 0.3) continue;
                const rad = (0.04 + s * Math.tan(sp) * wk) * q[3];
                const nx = cam.p(c[0] + g.d[0] * 0.5, c[1] + g.d[1] * 0.5, c[2] + g.d[2] * 0.5, mirror);
                let dx = nx[0] - q[0], dy = nx[1] - q[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
                Lp.push([q[0] - dy * rad, q[1] + dx * rad]); Rp.push([q[0] + dy * rad, q[1] - dx * rad]);
              }
              if (Lp.length < 2) continue;
              const E = cam.p(g.e[0], g.e[1], g.e[2], mirror);
              const gr = ctx.createLinearGradient(A[0], A[1], E[0], E[1]);
              gr.addColorStop(0, css(col, al * haze * 2.2)); gr.addColorStop(0.5, css(col, al * haze)); gr.addColorStop(1, css(col, al * haze * (g.hit ? 0.7 : 0.05)));
              ctx.fillStyle = gr; ctx.beginPath(); Lp.concat(Rp.reverse()).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
            }
            ctx.filter = 'none';
            // motes drifting through the beam
            ctx.fillStyle = css(col, 0.5 * haze);
            for (let i = 0; i < 26; i++) {
              const s = ((FX.hash(i * 3.1 + o.seed) + t * 0.03) % 1) * g.reach;
              const off = (FX.hash(i * 7.7 + o.seed) - 0.5) * 2 * s * Math.tan(sp) * 0.8;
              const side = nrm([g.d[2], 0, -g.d[0]]);
              const c = [g.a[0] + g.d[0] * s + side[0] * off, g.a[1] + g.d[1] * s + Math.sin(t * 0.7 + i) * 0.05 * s * sp * 10, g.a[2] + g.d[2] * s + side[2] * off];
              const q = cam.pk(c[0], c[1], c[2], mirror); if (q[2] < 0.5) continue;
              ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(0.6, 0.006 * q[3]), 0, Math.PI * 2); ctx.fill();
            }
            // the pool where it lands, and the glare at the lamp
            if (g.hit) { const e = P.groundEllipse(cam, g.hit[0], g.hit[2], g.reach * Math.tan(sp) * 1.3); ctx.save(); ctx.translate(e[0], e[1]); ctx.scale(1, Math.max(0.05, e[3] / e[2])); P.glow(ctx, 0, 0, e[2], col, 0.35 * I, 0.3); ctx.restore(); }
            const facing = clamp(-(g.d[0] * Math.sin(cam.yaw) + g.d[2] * Math.cos(cam.yaw)), 0, 1);
            P.glow(ctx, A[0], A[1], (0.25 + 1.2 * facing) * A[3] * Math.max(0.4, sp * 6), col, (0.45 + 0.55 * facing) * I);
          },
        });
      },
    };
  });
})();
