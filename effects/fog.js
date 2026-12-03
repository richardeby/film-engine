/* fog: banks of fog drifting at several depths (figures walk into and out of them), depth fog
   over the sand, water and sky, and the far set (houses, reeds) fading into it.
   FX.make('fog', { density: 0.03 (1/m), color: '#c8c4d0', banks: 8, area: {x0,x1,z0,z1},
     drift: 0.3 (m/s), height: 2.2 (m), intensity, start, dur, ramp, seed })
   duststorm: the same machinery, warm and fast: FX.make('duststorm', { intensity, wind: 9 }) */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);

  function veils(o, colOf, alpha) {
    const A = o.area || { x0: -20, x1: 20, z0: 9, z1: 60 };
    const r = SE.rng(o.seed * 733 + 5), banks = [];
    const n = o.banks || 8;
    for (let i = 0; i < n; i++) banks.push({ z: lerp(A.z0, A.z1, Math.pow((i + 0.5 + (r() - 0.5) * 0.6) / n, 1.4)), x: lerp(A.x0, A.x1, r()), len: lerp(8, 18, r()), h: lerp(0.7, 1.3, r()) * (o.height || 2.2), sd: r() * 100, v: lerp(0.6, 1.4, r()) });
    return (t, C, out, k, drift) => {
      const cam = C.cam, st = C.st;
      for (const b of banks) {
        const span = A.x1 - A.x0 + b.len * 2;
        let xc = ((b.x - A.x0 + drift * b.v * t) % span + span) % span + A.x0 - b.len;
        out.push({
          x: xc, z: b.z,
          draw(ctx, mirror) {
            const q = cam.pk(xc, b.h * 0.4, b.z, mirror), kk = q[3];
            if (q[2] < 1) return;
            const body = colOf(st, xc, b.z), sd = FX.sunDir(st, q[0], q[1]);
            for (let j = 0; j < 3; j++) {
              const u = (j - 1) / 2, x = q[0] + u * b.len * kk * 0.55, y = q[1] + Math.sin(j * 2.3 + b.sd) * b.h * kk * 0.1;
              P.puff(ctx, x, y, b.len * kk * 0.42, { body: css(body), lit: css(SE.mix(body, st.pal.rim, 0.25)), lx: sd[0], ly: sd[1], litW: 0.05, litA: 0.4, a: alpha * k, rough: 0.22, seed: b.sd + j, ph: t * 0.05, sq: clamp(b.h / (b.len * 0.42), 0.06, 0.5), n: 28, soft: 0.05 });
            }
          },
        });
      }
    };
  }

  FX.define('fog', function (o) {
    const ramp = o.ramp === undefined ? 1 : o.ramp, I = o.intensity, dens = (o.density || 0.03) * I;
    const m = (t) => smooth(o.start, o.start + ramp, t) * (1 - smooth(o.start + o.dur - ramp, o.start + o.dur, t));
    const col = o.color || '#c8c4d0';
    const fogCol = (st) => SE.mix(SE.mix(H(col), st.pal.horizon, 0.35), st.shade(col, 1.25), 0.3);
    const V = veils(o, (st) => fogCol(st), 0.34 * Math.min(1, I));
    return {
      gradePal(pal, t) { const k = m(t); return k > 0 ? FX.overcast(pal, 0.45 * k, 0.85, [0.85, 0.85, 0.92]) : pal; },
      grade(t, C) {
        const k = m(t); if (k <= 0) return;
        const U = C.U, st = C.st, fc = fogCol(st);
        FX.dimSun(U, st, 0.55 * k);
        U.uWx[2] = Math.max(U.uWx[2], dens * k);
        U.uFogCol = FX.lin(fc, 1);
        const hk = st.hazeK, hc = st.hazeColXZ;
        st.hazeK = (x, z) => Math.max(hk(x, z), 1 - Math.exp(-C.cam.depthXZ(x, z) * dens * k));
        st.hazeColXZ = (x, z) => SE.mix(hc(x, z), fc, k);
      },
      items(t, C, out) { const k = m(t); if (k > 0) V(t, C, out, k, o.drift === undefined ? 0.3 : o.drift); },
    };
  });

  FX.define('duststorm', function (o) {
    const ramp = o.ramp === undefined ? 1.2 : o.ramp, I = o.intensity, wind = o.wind || 9;
    const W = o.wall;   // { z0: 95 (m, where the front starts), v: 20 (m/s toward the camera), x0, x1 }
    const front = (t) => W.z0 - W.v * (t - o.start);
    const m0 = (t) => smooth(o.start, o.start + ramp, t) * (1 - smooth(o.start + o.dur - ramp, o.start + o.dur, t));
    const m = (t) => m0(t) * (W ? lerp(0.3, 1, smooth(W.z0, 4, front(t))) : 1);
    const dustCol = (st) => SE.mix(H('#b08058'), st.pal.horizon, 0.25);
    const wr = SE.rng(o.seed * 5501 + 3), wallP = [];
    if (W) for (let i = 0; i < 26; i++) { const row = i % 2; wallP.push({ x: lerp(W.x0 === undefined ? -70 : W.x0, W.x1 === undefined ? 70 : W.x1, (i + wr() * 0.8) / 26), dz: (wr() - 0.5) * 7, y: row ? lerp(10, 15, wr()) : lerp(3, 5, wr()), R: row ? lerp(6, 8.5, wr()) : lerp(7.5, 10, wr()), ph: wr() * 10, sd: wr() * 100 }); }
    const V = veils(Object.assign({ banks: 10, height: 3.5 }, o), (st) => dustCol(st), 0.4 * Math.min(1, I));
    const DEPTHS = [2.4, 3.8, 6, 9.5, 15, 24];
    return {
      gradePal(pal, t) { const k = m(t); return k > 0 ? FX.overcast(pal, 0.85 * k * Math.min(1, I + 0.2), 0.8, [1.15, 0.78, 0.5]) : pal; },
      grade(t, C) {
        const k = m(t); if (k <= 0) return;
        const U = C.U, st = C.st, dc = dustCol(st);
        FX.dimSun(U, st, 0.6 * k);
        U.uSunVis = Math.max(U.uSunVis, 0.25 * k);     // a pale disc burning through the dust
        U.uWx[2] = Math.max(U.uWx[2], 0.045 * I * k);
        U.uFogCol = FX.lin(dc, 1.05);
        const hk = st.hazeK, hc = st.hazeColXZ;
        st.hazeK = (x, z) => Math.max(hk(x, z), 1 - Math.exp(-C.cam.depthXZ(x, z) * 0.045 * I * k));
        st.hazeColXZ = (x, z) => SE.mix(hc(x, z), dc, k);
      },
      items(t, C, out) {
        const k = m(t); if (k <= 0) return;
        V(t, C, out, k, wind * 0.6);
        const cam = C.cam, st = C.st, grit = SE.mix(dustCol(st), H('#5a4030'), 0.4);
        // the wall of dust rolling in: tall churning billows, dark at the base, sunlit on top
        if (W) {
          const zf = front(t);
          if (zf > cam.z + 6) for (const b of wallP) {
            const z = zf + b.dz, x = b.x + 2 * Math.sin(t * 0.4 + b.ph), y = b.y + 1.2 * Math.sin(t * 0.7 + b.ph * 2);
            out.push({
              x, z, layer: z > (C.set ? C.set.z0 + 1 : 16) ? 'mid' : 'near', reflect: true,
              draw(ctx, mirror) {
                const q = cam.pk(x, y, z, mirror); if (q[2] < 2) return;
                const base = SE.mix(st.shade('#7a5434', 1.1), dustCol(st), 0.3), top = SE.mix(dustCol(st), H('#f0c890'), 0.35);
                const body = SE.mix(base, top, clamp((y - 3) / 12, 0, 1) * 0.6);
                const sd = FX.sunDir(st, q[0], q[1]);
                P.puff(ctx, q[0], q[1], b.R * q[3], { body: css(SE.mix(body, st.hazeColXZ(x, z), st.hazeK(x, z) * 0.5)), lit: css(top), lx: sd[0], ly: sd[1], litW: 0.22, litA: 0.75, a: 0.92 * m0(t), rough: 0.3, seed: b.sd, ph: t * 0.5, n: 26, soft: 0.03 });
              },
            });
          }
        }
        // flying grit: short streaks driven along the wind, in depth slabs
        FX.slabs(C, out, DEPTHS, (d, S) => ({
          draw(ctx) {
            const n = Math.round((d < 4 ? 30 : 70) * I * k);
            const Wm = S.halfW * 2 + wind, top = cam.y + cam.py / S.k, seed = Math.round(d * 7) + 1;
            ctx.strokeStyle = css(grit, 0.5); ctx.lineCap = 'round'; ctx.lineWidth = clamp(0.008 * S.k, 0.5, 2.5);
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
              const h1 = FX.hash2(i, seed), h2 = FX.hash2(i + 41, seed), h3 = FX.hash2(i + 97, seed);
              let u = (h1 * Wm + t * wind * (0.8 + 0.4 * h3)) % Wm; u -= Wm / 2;
              const y = 0.05 + Math.pow(h2, 1.8) * top * 0.9 + 0.15 * Math.sin(t * 3 + h1 * 30);
              const xw = S.cx + S.right[0] * u, zw = S.cz + S.right[1] * u;
              const a = cam.p(xw, y, zw), b = cam.p(xw - S.right[0] * wind * 0.05, y + 0.02, zw - S.right[1] * wind * 0.05);
              ctx.moveTo(b[0], b[1]); ctx.lineTo(a[0], a[1]);
            }
            ctx.stroke();
          },
        }));
      },
    };
  });
})();
