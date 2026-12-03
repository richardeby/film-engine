/* fire: hand-animated flame tongues (three flat colour layers), tips that tear off and rise,
   an ember bed, sparks, and the light it throws.
   FX.make('fire', {
     at: [x, y, z] base centre,  size: 0.6 (flame height m; 0.5 campfire .. 2.5 a burning roof),
     w: 0.5, d: 0.4 (m: the burning area),  logs: true (a campfire's logs and ember bed),
     layer: 'near' | 'mid',  intensity, start, dur, light: { color, k, r }, seed, wind: 0.25 })
   Tongues live their own short cycles (grow, lick, tear off at the tip), the way fire is drawn
   in hand animation, rather than as a particle spray. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  const C3 = [H('#d8401a'), H('#ff8f26'), H('#ffe07a')];

  FX.define('fire', function (o) {
    const size = o.size || 0.6, w = o.w || size * 0.8, d = o.d || size * 0.6, I = o.intensity;
    const L = FX.light(o, { color: '#ff9440', k: 2.4 * Math.sqrt(size / 0.6), r: 2.4 * Math.sqrt(size / 0.6) });
    const r = SE.rng(o.seed * 977 + 3);
    const nT = Math.round(clamp(5 + 9 * w * d / (size * size), 6, 26));
    const tongues = [];
    for (let i = 0; i < nT; i++) {
      const u = (i + 0.5) / nT;
      tongues.push({ x: (u - 0.5) * w + (r() - 0.5) * w / nT, z: (r() - 0.5) * d, h: (r() < 0.25 ? lerp(1.0, 1.35, r()) : lerp(0.35, 0.95, r())) * size * (1 - 0.45 * Math.pow(Math.abs(u - 0.5) * 2, 2)), wd: lerp(0.16, 0.24, r()) * size, per: lerp(0.45, 0.8, r()), ph: r(), sd: r() * 100 });
    }
    const sparks = []; for (let i = 0; i < 10; i++) sparks.push({ per: lerp(0.9, 1.8, r()), ph: r(), dx: (r() - 0.5) * w, vx: (r() - 0.5) * 0.8, vy: lerp(1.2, 2.4, r()) * Math.sqrt(size / 0.6) });
    const logs = o.logs ? [[-0.32, 0.18, 0.5], [0.3, -0.12, -0.6], [0.0, 0.25, 2.2]].map((v) => ({ x: v[0] * size, z: v[1] * size, a: v[2] })) : [];
    const wind = o.wind === undefined ? 0.25 : o.wind;
    const on = (t) => t >= o.start && t <= o.start + o.dur;
    const ramp = (t) => smooth(o.start, o.start + 0.6, t) * (1 - smooth(o.start + o.dur - 0.8, o.start + o.dur, t));
    /* one tongue at time t: base (world), height, bend (m), and its torn-off tip */
    function tongue(T, t) {
      const c = (t / T.per + T.ph), k = c - Math.floor(c), cyc = Math.floor(c);
      const grow = smooth(0, 0.35, k), tear = smooth(0.55, 0.95, k);
      const hn = SE.noise1(t * 2.3 + T.sd) * 0.5 + 0.6;
      const h = T.h * hn * (0.55 + 0.45 * grow) * (1 - 0.35 * tear);
      const bend = (SE.noise1(t * 1.7 + T.sd * 2) - 0.5) * 0.5 * T.h + wind * h * 0.6;
      return { h, bend, k, cyc, tearH: T.h * hn };
    }
    const at = (t, W) => FX.pos(o, t, W);
    return {
      lights(t, C, out) {
        if (!L || !on(t)) return;
        const p = at(t, C.W), fl = 0.82 + 0.18 * SE.noise1(t * 9 + o.seed) + 0.06 * Math.sin(t * 23 + o.seed);
        out.push({ p: [p[0], p[1] + size * 0.45, p[2]], c: FX.lin(L.color, L.k * I * fl * ramp(t)), r: L.r });
      },
      items(t, C, out) {
        if (!on(t)) return;
        const cam = C.cam, st = C.st, p0 = at(t, C.W), m = ramp(t);
        const hz = st.hazeK(p0[0], p0[2]) * (o.layer === 'mid' ? 1 : 0.3), hc = st.hazeColXZ(p0[0], p0[2]);
        const col = (c) => SE.mix(c, hc, hz * 0.5);
        const T = tongues.map((tg) => ({ tg, s: tongue(tg, t), dz: cam.depthXZ(p0[0] + tg.x, p0[2] + tg.z) })).sort((a, b) => b.dz - a.dz);
        out.push({
          x: p0[0], z: p0[2], layer: o.layer || 'near', reflect: true,
          draw(ctx, mirror) {
            // logs and the ember bed
            for (const lg of logs) {
              const a0 = cam.pk(p0[0] + lg.x - Math.cos(lg.a) * size * 0.45, p0[1] + 0.05, p0[2] + lg.z - Math.sin(lg.a) * size * 0.3, mirror);
              const a1 = cam.pk(p0[0] + lg.x + Math.cos(lg.a) * size * 0.45, p0[1] + 0.07, p0[2] + lg.z + Math.sin(lg.a) * size * 0.3, mirror);
              ctx.fillStyle = css(st.shade('#3a2a22', 0.8)); P.streak(ctx, a0[0], a0[1], a1[0], a1[1], 0.09 * a0[3], 0.08 * a1[3]);
              ctx.fillStyle = css(H('#c8501c'), 0.6 * m); P.streak(ctx, a0[0], a0[1] - 0.02 * a0[3], a1[0], a1[1] - 0.02 * a1[3], 0.03 * a0[3], 0.02 * a1[3]);
            }
            if (logs.length) { const e = P.groundEllipse(cam, p0[0], p0[2], size * 0.42, p0[1]); ctx.fillStyle = css(H('#7a2614'), 0.85 * m); ctx.beginPath(); ctx.ellipse(e[0], e[1], e[2], Math.max(2, e[3]), 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = css(H('#ff7a26'), 0.7 * m); ctx.beginPath(); ctx.ellipse(e[0], e[1], e[2] * 0.55, Math.max(1.2, e[3] * 0.5), 0, 0, Math.PI * 2); ctx.fill(); }
            // the tongues, in three flat layers each; torn-off tips rise and shrink
            for (const { tg, s } of T) {
              const b = cam.pk(p0[0] + tg.x, p0[1], p0[2] + tg.z, mirror), k = b[3];
              const hh = s.h * m * k, ww = tg.wd * k * (0.8 + 0.2 * m), bend = s.bend * k;
              if (hh < 1) continue;
              for (let j = 0; j < 3; j++) {
                const sc = [1, 0.72, 0.42][j];
                ctx.fillStyle = css(col(C3[j]), j === 0 ? 0.9 : 1);
                ctx.beginPath(); P.path(ctx, P.tongue(b[0] + bend * 0.1 * (1 - sc), b[1] + (j ? 0.04 * k * size : 0), ww * sc * (j === 2 ? 0.8 : 1), hh * (j === 0 ? 1 : j === 1 ? 0.74 : 0.42), bend * sc, tg.sd + j * 0.3, t * 3.1, 8)); ctx.fill();
              }
              if (s.k > 0.55) {   // the tip tears off as a wisp
                const u = (s.k - 0.55) / 0.45, y = b[1] - (s.tearH * (0.85 + 0.9 * u)) * k * m, x = b[0] + bend * (1 + u);
                const R = tg.wd * k * 0.45 * (1 - u);
                if (R > 0.6) { ctx.fillStyle = css(col(u < 0.5 ? C3[1] : C3[0]), 0.9 * (1 - u)); ctx.beginPath(); P.path(ctx, P.tongue(x, y + R, R, R * 3.2, bend * 0.2, tg.sd + 9, t * 4, 6)); ctx.fill(); }
              }
            }
          },
          emit(ctx, mirror) {
            const c = cam.pk(p0[0], p0[1] + size * 0.4, p0[2], mirror), k = c[3];
            const fl = 0.85 + 0.15 * SE.noise1(t * 9 + o.seed);
            const fade = o.layer === 'mid' ? 1 - hz * 0.5 : 1;
            P.glow(ctx, c[0], c[1], (size * 2.6 + w * 0.6) * k, H('#ff7a2a'), 0.3 * fl * m * I * fade);
            for (const { tg, s } of T) {
              const b = cam.pk(p0[0] + tg.x, p0[1], p0[2] + tg.z, mirror), kk = b[3];
              const hh = s.h * m * kk; if (hh < 1) continue;
              ctx.fillStyle = css(H('#ffc860'), 0.45 * fade);
              ctx.beginPath(); P.path(ctx, P.tongue(b[0], b[1], tg.wd * kk * 0.45, hh * 0.55, s.bend * kk * 0.5, tg.sd + 1, t * 3.1, 8)); ctx.fill();
            }
            // sparks lifting off the fire
            for (const sp of sparks) {
              const c2 = (t / sp.per + sp.ph), u = c2 - Math.floor(c2), a = u * sp.per;
              const x = p0[0] + sp.dx * 0.6 + sp.vx * a + wind * a * 0.8, y = p0[1] + size * 0.5 + sp.vy * a, z = p0[2];
              const q = cam.pk(x + 0.15 * Math.sin(a * 7 + sp.ph * 9), y, z, mirror);
              ctx.fillStyle = css(H('#ffb050'), 0.9 * (1 - u) * m * fade);
              ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(0.8, 0.012 * q[3]), 0, Math.PI * 2); ctx.fill();
            }
          },
        });
      },
    };
  });
})();
