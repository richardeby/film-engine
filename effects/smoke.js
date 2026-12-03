/* smoke: a thin column, a thick black plume, or low battlefield haze.
   FX.make('smoke', {
     kind: 'column' | 'plume' | 'haze',
     at: [x, y, z] (source; column / plume),  area: { x0, x1, z0, z1 } (haze),
     rate (puffs/s), rise (m/s), size (puff radius at birth, m), spread (m), life (s),
     wind: [wx, wz] (m/s drift), warm: 0..1 (underside lit by a fire below),
     layer: 'near' | 'mid', intensity (opacity), start, dur, seed })
   Puffs are flat two-tone gouache masses: a body colour and a lit edge toward the sun. Each puff
   is a pure function of its birth time, so any frame can be drawn on its own. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  const KIND = {
    column: { rate: 2.2, rise: 0.9, size: 0.12, spread: 0.08, life: 7, grow: 0.16, alpha: 0.42, body: '#9a92a4', soft: 0.1 },
    plume: { rate: 2.6, rise: 1.6, size: 0.5, spread: 0.4, life: 9, grow: 0.45, alpha: 0.92, body: '#2a2426', soft: 0.03 },
  };
  FX.define('smoke', function (o) {
    if ((o.kind || 'column') === 'haze') return haze(o);
    const K = Object.assign({}, KIND[o.kind || 'column'], o);
    const wind = o.wind || [0.5, 0.08], I = o.intensity;
    const start = o.start, end = o.start + o.dur;
    const puff = (i) => ({ tb: start + i / K.rate, h1: FX.hash(i * 3.17 + o.seed * 11), h2: FX.hash(i * 7.31 + o.seed * 5), h3: FX.hash(i * 1.93 + o.seed * 17) });
    return {
      items(t, C, out) {
        if (t < start) return;
        const cam = C.cam, st = C.st, p0 = FX.pos(o, t, C.W);
        const hz = st.hazeK(p0[0], p0[2]) * (o.layer === 'mid' ? 1 : 0.35), hc = st.hazeColXZ(p0[0], p0[2]);
        const raw = H(K.body), body0 = SE.mix(raw, st.shade(K.body, 1.05), 0.5);
        const i0 = Math.max(0, Math.ceil((t - start - K.life) * K.rate)), i1 = Math.floor((Math.min(t, end) - start) * K.rate);
        if (i1 < i0) return;
        out.push({
          x: p0[0], z: p0[2], layer: o.layer || 'near', reflect: true,
          draw(ctx, mirror) {
            for (let i = i0; i <= i1; i++) {
              const p = puff(i), b = t - p.tb; if (b < 0 || b > K.life) continue;
              const y = p0[1] + K.rise * b * (1 - 0.04 * b) + K.size;
              const sway = (SE.noise1(b * 0.5 + p.h1 * 9) - 0.5) * 0.6 * Math.sqrt(b);
              const x = p0[0] + (p.h1 - 0.5) * K.spread + wind[0] * b * (0.4 + 0.15 * b) + sway, z = p0[2] + (p.h2 - 0.5) * K.spread + wind[1] * b;
              const q = cam.pk(x, y, z, mirror);
              const R = (K.size + K.grow * b) * (0.8 + 0.4 * p.h3) * q[3];
              const al = K.alpha * I * smooth(0, 0.5, b) * (1 - smooth(K.life * 0.35, K.life, b));
              const warm = (o.warm || 0) * (1 - smooth(0.2, 2.5, b));
              let body = SE.mix(body0, H('#7a3018'), warm * 0.7);
              body = SE.mix(body, hc, clamp(hz + b * 0.02, 0, 0.8));
              const lit = SE.mix(body, SE.mix(st.pal.smokeSun, st.pal.rim, 0.4), 0.55 * (st.sunVis * 0.7 + 0.3));
              const sd = FX.sunDir(st, q[0], q[1]);
              P.puff(ctx, q[0], q[1], R, { body: css(body), lit: css(lit), lx: warm > 0.3 ? 0 : sd[0], ly: warm > 0.3 ? 1 : sd[1], litW: 0.17, litA: 0.7, a: al, rough: 0.3, seed: p.h1 * 100, ph: b * 0.3, n: R > 40 ? 26 : 18, soft: K.soft });
            }
          },
        });
      },
    };
  });

  /* low haze: long flat banks at several depths, drifting slowly; each bank is its own item so
     figures walk in and out of it */
  function haze(o) {
    const A = o.area || { x0: -12, x1: 12, z0: 8, z1: 30 }, I = o.intensity;
    const r = SE.rng(o.seed * 4001 + 9), banks = [];
    const n = o.n || 7;
    for (let i = 0; i < n; i++) banks.push({ z: lerp(A.z0, A.z1, (i + 0.3 + r() * 0.4) / n), x: lerp(A.x0, A.x1, r()), len: lerp(0.35, 0.7, r()) * (A.x1 - A.x0), h: lerp(0.5, 1.2, r()) * (o.height || 1), sd: r() * 100, v: lerp(0.15, 0.4, r()) * (o.drift || 1) });
    const col = o.color || '#a49cb0';
    return {
      items(t, C, out) {
        if (t < o.start || t > o.start + o.dur) return;
        const cam = C.cam, st = C.st, m = smooth(o.start, o.start + 1, t) * (1 - smooth(o.start + o.dur - 1, o.start + o.dur, t));
        for (const b of banks) {
          const xc = b.x + b.v * t;
          out.push({
            x: xc, z: b.z,
            draw(ctx, mirror) {
              const q = cam.pk(xc, b.h * 0.45, b.z, mirror), k = q[3];
              const hz = st.hazeK(xc, b.z), body = SE.mix(SE.mix(H(col), st.shade(col, 1.2), 0.5), st.hazeColXZ(xc, b.z), hz * 0.7);
              const sd = FX.sunDir(st, q[0], q[1]);
              // a bank = a few overlapping squashed masses
              for (let j = 0; j < 4; j++) {
                const u = (j - 1.5) / 3, x = q[0] + u * b.len * k * 0.8, y = q[1] + Math.sin(j * 2.1 + b.sd) * b.h * k * 0.12;
                P.puff(ctx, x, y, b.len * k * 0.32, { body: css(body), lit: css(SE.mix(body, st.pal.rim, 0.35)), lx: sd[0], ly: sd[1], litW: 0.06, litA: 0.5, a: 0.16 * I * m, rough: 0.25, seed: b.sd + j, ph: t * 0.08, sq: clamp(b.h / (b.len * 0.32), 0.08, 0.6), n: 26, soft: 0.06 });
              }
            },
          });
        }
      },
    };
  }
})();
