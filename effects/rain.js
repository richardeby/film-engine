/* rain: streaks in depth slabs (so figures stand inside the rain, not behind a screen overlay),
   splashes on the sand, a wet glossy beach that mirrors the sky and any light, an overcast grade.
   FX.make('rain', { intensity: 0.3 (light) .. 1 (heavy), wind: 1.5 (m/s slant), start, dur,
     ramp: 1.0 (s to come in), splashes: true, wet: true, grade: true, seed })
   FX.slabs(...) is shared with snow and the dust storm. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  /* camera-relative depth slabs of falling things. Each slab is a drawable at its depth.
     opts: { depths, density(depth) -> count, draw(ctx, slab, list) } ; drops are placed in metres on
     the slab plane, offset by the camera's yaw and position so pans and moves show parallax. */
  FX.slabs = function (C, out, depths, mk) {
    const cam = C.cam;
    const fwd = [Math.sin(cam.yaw), Math.cos(cam.yaw)], right = [Math.cos(cam.yaw), -Math.sin(cam.yaw)];
    for (const d of depths) {
      const x = cam.x + fwd[0] * d, z = cam.z + fwd[1] * d;
      out.push(Object.assign({ x, z, d }, mk(d, { k: cam.F / d, halfW: (cam.W / 2) / (cam.F / d) * 1.15, right, fwd, cx: x, cz: z })));
    }
  };
  /* the wrap offset of a slab: world position along the slab (so the pattern stays put in the world) */
  const along = (cam, d) => cam.x * Math.cos(cam.yaw) - cam.z * Math.sin(cam.yaw) + cam.yaw * d;

  FX.define('rain', function (o) {
    const I = o.intensity, wind = o.wind === undefined ? 1.5 : o.wind, ramp = o.ramp === undefined ? 1 : o.ramp;
    const m = (t) => smooth(o.start, o.start + ramp, t) * (1 - smooth(o.start + o.dur - ramp, o.start + o.dur, t));
    const DEPTHS = [2.2, 3.4, 5.2, 7.8, 11.5, 17, 26, 42];
    const V = 9.0;   // fall speed m/s
    return {
      gradePal(pal, t) { const k = m(t); return o.grade === false || k <= 0 ? pal : FX.overcast(pal, k * (0.55 + 0.35 * I), 0.55); },
      grade(t, C) {
        const k = m(t); if (k <= 0) return;
        const U = C.U;
        if (o.grade !== false) {
          FX.dimSun(U, C.st, k * (0.6 + 0.4 * I));
          U.uCloudA = [U.uCloudA[0], U.uCloudA[1], U.uCloudA[2] - 0.3 * k, U.uCloudA[3]];
          U.uCloudB = [U.uCloudB[0], U.uCloudB[1], U.uCloudB[2] - 0.35 * k, U.uCloudB[3]];
          U.uMist += 0.5 * k * I;
          U.uWx[2] = Math.max(U.uWx[2], 0.004 * k * I);
          U.uFogCol = FX.lin(SE.mix(C.st.pal.horizon, C.st.pal.mist, 0.5), 1.0);
        }
        U.uRough = U.uRough + 0.03 * k * I;
        if (o.wet !== false) U.uWx[0] = Math.max(U.uWx[0], smooth(o.start, o.start + 2.5, t) * (0.55 + 0.45 * I) * (1 - smooth(o.start + o.dur, o.start + o.dur + 6, t)));
      },
      items(t, C, out) {
        const k = m(t); if (k <= 0) return;
        const cam = C.cam, st = C.st;
        const streakCol = SE.mix(st.pal.horizon, H('#dfe4f0'), 0.45);
        FX.slabs(C, out, DEPTHS, (d, S) => ({
          draw(ctx) {
            const n = Math.round((d < 4 ? 26 : d < 9 ? 60 : 110) * Math.sqrt(I) * (0.4 + 0.6 * Math.sqrt(I)) * k * (o.density || 1));
            const kp = S.k, off = along(cam, d), Wm = S.halfW * 2;
            const top = cam.y + (cam.py) / kp + 1, Hm = top + 0.5;
            const len = (V / 24) * 1.1 * (0.85 + 0.3 * I), slant = wind / V;
            ctx.strokeStyle = css(streakCol, clamp((d < 4 ? 0.26 : 0.38) * (0.75 + 0.25 * I) * (1 - smooth(18, 50, d) * 0.5), 0, 1));
            ctx.lineWidth = clamp(0.006 * kp, 0.5, 2.2); ctx.lineCap = 'round';
            ctx.beginPath();
            const seed = Math.round(d * 13);
            for (let i = 0; i < n; i++) {
              const h1 = FX.hash2(i, seed), h2 = FX.hash2(i + 77, seed), h3 = FX.hash2(i + 191, seed);
              let u = (h1 * Wm - off) % Wm; if (u < 0) u += Wm; u -= Wm / 2;
              const ph = (t * V * (0.9 + 0.2 * h3) + h2 * Hm) % Hm;
              const y = top - ph, x = u + wind * (t * 0.0) + slant * (top - y);
              const xw = S.cx + S.right[0] * x, zw = S.cz + S.right[1] * x;
              const a = cam.p(xw, y, zw), b = cam.p(xw - S.right[0] * slant * len * 0.9, y + len * (0.8 + 0.4 * h3), zw - S.right[1] * slant * len * 0.9);
              ctx.moveTo(b[0], b[1]); ctx.lineTo(a[0], a[1]);
            }
            ctx.stroke();
          },
        }));
        // splashes: tiny crowns and rings on the sand around the camera
        if (o.splashes !== false) for (const band of [[1.5, 4], [4, 7], [7, 10.5], [10.5, 16]]) {
          const ns = Math.round(140 * I * k);
          out.push({
            x: cam.x + Math.sin(cam.yaw) * band[0], z: cam.z + Math.cos(cam.yaw) * band[0], d: band[0],
            draw(ctx) {
              ctx.strokeStyle = css(SE.mix(streakCol, st.pal.horizon, 0.3), 0.5); ctx.lineCap = 'round';
              for (let i = 0; i < ns; i++) {
                const per = lerp(0.35, 0.7, FX.hash2(i, 3)), ph = FX.hash2(i, 5);
                const c = t / per + ph, cyc = Math.floor(c), u = c - cyc; if (u > 0.3) continue;
                const fx = FX.hash2(i * 7 + cyc, 11), fz = FX.hash2(i * 3 + cyc, 13);
                const dz = lerp(1.5, 16, fz * fz), dx = (fx - 0.5) * dz * 1.3;
                if (dz < band[0] || dz >= band[1]) continue;
                const x = cam.x + Math.cos(cam.yaw) * dx + Math.sin(cam.yaw) * dz, z = cam.z - Math.sin(cam.yaw) * dx + Math.cos(cam.yaw) * dz;
                if (FILM && C.set && z > C.set.z0 - 0.5) continue;      // not on the water
                const q = cam.pk(x, 0, z), kk = q[3], s = u / 0.3;
                ctx.globalAlpha = 0.65 * (1 - s);
                ctx.lineWidth = Math.max(0.5, 0.006 * kk);
                const hh = 0.05 * kk * Math.sin(s * Math.PI), ww = 0.05 * kk * (0.4 + s);
                ctx.beginPath(); ctx.moveTo(q[0] - ww, q[1] - hh * 0.6); ctx.lineTo(q[0] - ww * 0.3, q[1]); ctx.moveTo(q[0] + ww, q[1] - hh * 0.6); ctx.lineTo(q[0] + ww * 0.3, q[1]); ctx.moveTo(q[0], q[1] - hh); ctx.lineTo(q[0], q[1] - hh * 0.3); ctx.stroke();
                ctx.beginPath(); ctx.ellipse(q[0], q[1], ww * 1.2, Math.max(0.5, ww * 1.2 * clamp(cam.y / q[2], 0.05, 1)), 0, 0, Math.PI * 2); ctx.stroke();
              }
              ctx.globalAlpha = 1;
            },
          });
        }
      },
    };
  });
})();
