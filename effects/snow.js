/* snow: soft flakes in depth slabs that drift and tumble; the beach whitens; a cold grade.
   With blizzard > 0 the wind drives the flakes sideways into streaks, white-out veils sweep
   across, and the distance fogs out.
   FX.make('snow', { intensity: 0.2 .. 1, blizzard: 0 .. 1, wind: 0.6 (m/s), cover: 0.8 (how white
     the ground gets), start, dur, ramp, seed, night, rimFloor })
   night: true [port-back 2] (off by default, so every scene without it is unchanged): the fog takes the
     set's own pal.mist (a night set's dark mist, as the set gives it, before this effect's own overcast
     grade lightens the palette) instead of the daylight white-out mixed toward #d8dce8,
     and the rims keep at least rimFloor (0.7 with night; any number works without night too), which the
     sun dimming would otherwise take. The moon itself still dims: scenes/pass-blizzard.js keeps its inline
     night-fog grade for a pale moon burning through. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  FX.define('snow', function (o) {
    const I = o.intensity, B = o.blizzard || 0, ramp = o.ramp === undefined ? 1 : o.ramp;
    const wind = (o.wind === undefined ? 0.6 : o.wind) + B * 9;
    const m = (t) => smooth(o.start, o.start + ramp, t) * (1 - smooth(o.start + o.dur - ramp, o.start + o.dur, t));
    const DEPTHS = [2.0, 3.1, 4.6, 6.8, 10, 15, 23, 36];
    const V = 1.1 + B * 0.8;
    let mist0 = null;   // night: the set's mist before this effect's overcast (gradePal runs first each frame)
    return {
      gradePal(pal, t) {
        const k = m(t); if (k <= 0) return pal;
        if (o.night) mist0 = pal.mist || null;
        return FX.overcast(pal, k * (0.6 + 0.3 * B), 0.75 + 0.2 * B, [0.78, 0.82, 0.95]);
      },
      grade(t, C) {
        const k = m(t); if (k <= 0) return;
        const U = C.U, st = C.st;
        FX.dimSun(U, st, k * (0.7 + 0.3 * B));
        U.uCloudA = [U.uCloudA[0], U.uCloudA[1], U.uCloudA[2] - 0.3 * k, U.uCloudA[3]];
        U.uCloudB = [U.uCloudB[0], U.uCloudB[1], U.uCloudB[2] - 0.35 * k, U.uCloudB[3]];
        U.uWx[1] = Math.max(U.uWx[1], (o.cover === undefined ? 0.8 : o.cover) * k);
        U.uWx[2] = Math.max(U.uWx[2], (0.003 * I + 0.03 * B) * k);
        const mist = o.night ? mist0 || st.pal.mist : null;
        U.uFogCol = mist ? FX.lin(mist, 1.0) : FX.lin(SE.mix(st.pal.horizon, H('#d8dce8'), 0.5), 0.9);
        const rimFloor = o.rimFloor !== undefined ? o.rimFloor : o.night ? 0.7 : 0;
        if (rimFloor > 0) st.rimA = Math.max(st.rimA, rimFloor * k);
        U.uMist += 0.4 * k;
        if (B > 0) { const hk = st.hazeK; st.hazeK = (x, z) => Math.max(hk(x, z), 1 - Math.exp(-C.cam.depthXZ(x, z) * 0.03 * B * k)); }
      },
      items(t, C, out) {
        const k = m(t); if (k <= 0) return;
        const cam = C.cam, st = C.st;
        const flake = SE.mix(H('#eef0f8'), st.pal.horizon, 0.25);
        FX.slabs(C, out, DEPTHS, (d, S) => ({
          draw(ctx) {
            const n = Math.round((d < 3.5 ? 22 : d < 8 ? 55 : 110) * I * k * (1 + B * 0.8));
            const kp = S.k, Wm = S.halfW * 2 + wind * 2;
            const off = cam.x * Math.cos(cam.yaw) - cam.z * Math.sin(cam.yaw) + cam.yaw * d;
            const top = cam.y + cam.py / kp + 0.5, Hm = top + 0.4;
            const seed = Math.round(d * 17) + 3;
            const r0 = clamp(0.014 * kp, 0.9, 8);
            ctx.fillStyle = css(flake, clamp(0.8 - smooth(12, 40, d) * 0.4, 0, 1));
            if (d < 3.5) ctx.filter = 'blur(' + (1.5 + B).toFixed(1) + 'px)';
            ctx.strokeStyle = css(flake, 0.55); ctx.lineCap = 'round';
            for (let i = 0; i < n; i++) {
              const h1 = FX.hash2(i, seed), h2 = FX.hash2(i + 37, seed), h3 = FX.hash2(i + 101, seed);
              const fall = (t * V * (0.7 + 0.6 * h3) + h2 * Hm) % Hm, y = top - fall;
              const drift = Math.sin(t * (0.8 + h3) + h1 * 20) * 0.25 + wind * t;
              let u = (h1 * Wm - off + drift) % Wm; if (u < 0) u += Wm; u -= Wm / 2;
              const xw = S.cx + S.right[0] * u, zw = S.cz + S.right[1] * u;
              const q = cam.p(xw, y, zw), rr = r0 * (0.6 + 0.6 * h2);
              if (B > 0.3) {     // driven snow: streaks along the wind
                const q2 = cam.p(xw - S.right[0] * wind / 24 * 1.4, y + V / 24, zw - S.right[1] * wind / 24 * 1.4);
                ctx.lineWidth = rr * 1.4; ctx.beginPath(); ctx.moveTo(q2[0], q2[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
              } else { ctx.beginPath(); ctx.ellipse(q[0], q[1], rr, rr * 0.8, h1 * 3, 0, Math.PI * 2); ctx.fill(); }
            }
            ctx.filter = 'none';
            // white-out veils sweeping across in a blizzard
            if (B > 0 && d > 3 && d < 30) {
              const sd = FX.sunDir(st, cam.W / 2, cam.py);
              for (let j = 0; j < 2; j++) {
                const xv = ((t * wind * 0.9 + j * 17 + d * 3) % 40) - 20;
                const xw = S.cx + S.right[0] * xv, zw = S.cz + S.right[1] * xv;
                const q = cam.pk(xw, 1.2, zw);
                P.puff(ctx, q[0], q[1], 6 * q[3], { body: css(SE.mix(flake, st.pal.horizon, 0.3)), lit: null, a: 0.14 * B * k, rough: 0.3, seed: j + d, ph: t * 0.3, sq: 0.45, n: 24, soft: 0.05 });
              }
            }
          },
        }));
      },
    };
  });
})();
