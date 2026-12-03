/* sparks: a cut cable arcing (or a grinder): an electric flash at the tip and bursts of sparks
   that streak, fall and bounce once.
   FX.make('sparks', { at: [x,y,z], rate: 2.5 (bursts/s), count: 10, color: '#cfe0ff' (arc),
     start, dur, intensity, light: { k, r }, seed })
   steam: FX.make('steam', { at, dir, ... }) (a white column variant of smoke, in smoke.js terms) */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  FX.define('sparks', function (o) {
    const I = o.intensity, rate = o.rate || 2.5, cnt = o.count || 10, arc = H(o.color || '#cfe0ff');
    const L = FX.light(o, { color: o.color || '#cfe0ff', k: 1.6, r: 1.4 });
    // burst times: irregular, from a hash of the burst index
    const burstAt = (i) => o.start + (i + 0.6 * FX.hash(i * 5.3 + o.seed)) / rate;
    const near = (t) => { const i = Math.floor((t - o.start) * rate); const out = []; for (let j = Math.max(0, i - 2); j <= i; j++) { const b = burstAt(j); if (t >= b && t - b < 0.9) out.push({ j, a: t - b }); } return out; };
    const sparkV = (j, s) => { const th = FX.hash2(j, s) * Math.PI * 2, el = lerp(-0.3, 0.9, FX.hash2(j + 9, s)), v = lerp(1.5, 4.5, FX.hash2(j + 3, s)); return [Math.cos(th) * Math.cos(el) * v, Math.sin(el) * v, Math.sin(th) * Math.cos(el) * v]; };
    const pos = (p0, v, a) => { const p = FX.ball(p0, v, a, 0.6, 9.8); if (p[1] < 0) { const tg = a; p[1] = Math.abs(p[1]) * 0.25; } return p; };
    return {
      lights(t, C, out) {
        if (!L || t < o.start || t > o.start + o.dur) return;
        const bs = near(t); let k = 0.12 + 0.08 * SE.noise1(t * 30);
        for (const b of bs) k += Math.exp(-b.a * 14);
        out.push({ p: FX.pos(o, t, C.W), c: FX.lin(L.color, L.k * I * k), r: L.r });
      },
      items(t, C, out) {
        if (t < o.start || t > o.start + o.dur + 1) return;
        const cam = C.cam, p0 = FX.pos(o, t, C.W), bs = near(t);
        const draw = (ctx, mirror, glow) => {
          for (const b of bs) for (let s = 0; s < cnt; s++) {
            const v = sparkV(b.j * 31 + s, o.seed), life = lerp(0.25, 0.8, FX.hash2(s, b.j + 7)); if (b.a > life) continue;
            const pa = pos(p0, v, b.a), pb = pos(p0, v, Math.max(0, b.a - 0.03));
            const qa = cam.pk(pa[0], pa[1], pa[2], mirror), qb = cam.p(pb[0], pb[1], pb[2], mirror);
            const heat = 1 - b.a / life;
            ctx.fillStyle = css(SE.mix(H('#ff9a3a'), H('#fff6d8'), heat), glow ? 0.7 * heat + 0.1 : 0.95);
            P.streak(ctx, qb[0], qb[1], qa[0], qa[1], 0.5, Math.max(glow ? 2.2 : 1, (glow ? 0.025 : 0.01) * qa[3]));
          }
        };
        out.push({
          x: p0[0], z: p0[2], d: cam.depthXZ(p0[0], p0[2]) - 0.1,
          draw(ctx, mirror) {
            if (o.cable) {   // the hanging cable it spits from
              const a = cam.p(o.cable[0], o.cable[1], o.cable[2], mirror), b = cam.pk(p0[0], p0[1], p0[2], mirror);
              ctx.strokeStyle = css(C.st.shade('#1a1618', 0.7)); ctx.lineWidth = Math.max(1, 0.02 * b[3]); ctx.lineCap = 'round';
              ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 - 0.2 * b[3], (a[1] + b[1]) / 2 + 0.3 * b[3], b[0], b[1]); ctx.stroke();
            }
            draw(ctx, mirror, false);
          },
          emit(ctx, mirror) {
            draw(ctx, mirror, true);
            const q = cam.pk(p0[0], p0[1], p0[2], mirror);
            let k = 0.25 + 0.2 * SE.noise1(t * 40 + o.seed); for (const b of bs) k += 1.2 * Math.exp(-b.a * 18);
            P.glow(ctx, q[0], q[1], 0.35 * q[3], arc, clamp(k, 0, 1) * I, 0.25);
            if (bs.length && bs[bs.length - 1].a < 0.05) { ctx.strokeStyle = css(H('#ffffff'), 0.9); ctx.lineWidth = 1.2; const b = P.bolt(o.seed + bs[bs.length - 1].j, [q[0], q[1]], [q[0] + 0.12 * q[3], q[1] + 0.08 * q[3]], 3, 0.8, 0).main; ctx.beginPath(); b.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
          },
        });
      },
    };
  });
  FX.define('steam', function (o) {
    return FX.kinds.smoke(Object.assign({ kind: 'column', body: '#dcdce6', rise: 2.0, size: 0.07, grow: 0.42, life: 2.4, alpha: 0.5, rate: 9, spread: 0.06, soft: 0.14, wind: [0.4, 0.05] }, o));
  });
})();
