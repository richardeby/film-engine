/* explosion: flash, a cel-painted fireball that cools into a rising smoke column, debris with
   smoke trails, a shock ring of dust along the ground, a scorch mark, and a sky flash.
   FX.make('explosion', {
     at: [x, 0, z], start, intensity: 1 (a shell: ~4 m fireball) .. 4 (a fuel dump),
     smokeDur: 6 (s the column keeps feeding), layer: 'near' | 'mid' (over the water: reflected),
     light: { color, k, r }, seed })
   Near and far are the same module: far ones are bigger, sit in 'mid' and take the haze. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const FR = 1 / 24;
  const H = (c) => SE.hex(c);
  const COL = { white: H('#fff6dc'), yellow: H('#ffd25a'), orange: H('#ff8a2a'), red: H('#c43a1c'), ember: H('#7a2418'), soot: H('#2e2628'), smoke: H('#4a4248') };
  /* fire colour by heat 1 (white hot) .. 0 (cold) */
  function heatCol(h) {
    if (h > 0.75) return SE.mix(COL.yellow, COL.white, (h - 0.75) / 0.25);
    if (h > 0.5) return SE.mix(COL.orange, COL.yellow, (h - 0.5) / 0.25);
    if (h > 0.25) return SE.mix(COL.red, COL.orange, (h - 0.25) / 0.25);
    return SE.mix(COL.soot, COL.red, h / 0.25);
  }
  FX.heatCol = heatCol;

  FX.define('explosion', function (o) {
    const I = o.intensity, R0 = 2.0 * Math.pow(I, 0.8);          // fireball radius (m)
    const L = FX.light(o, { color: '#ffa052', k: 9, r: 3.5 * I });
    const r = SE.rng(o.seed * 2654 + 11);
    const fire = [], smoke = [], debris = [], ring = [], embers = [];
    for (let i = 0; i < 9; i++) {
      const th = r() * Math.PI * 2, el = lerp(-0.15, 1.1, r());
      fire.push({ d: [Math.cos(th) * Math.cos(el), Math.sin(el), Math.sin(th) * Math.cos(el)], dist: lerp(0.25, 0.65, r()), rad: lerp(0.38, 0.6, r()), cool: lerp(0.45, 0.95, r()) * Math.pow(I, 0.3), sd: r() * 100, rise: lerp(0.6, 1.2, r()) });
    }
    const smokeDur = o.smokeDur === undefined ? 6 : o.smokeDur;
    const ns = Math.round(10 + 6 * smokeDur / 6);
    for (let i = 0; i < ns; i++) smoke.push({ t0: 0.25 + Math.pow(i / ns, 1.4) * smokeDur, dx: (r() - 0.5) * R0 * 0.6, dz: (r() - 0.5) * R0 * 0.4, vy: lerp(1.0, 1.8, r()) * Math.sqrt(I), rad: lerp(0.45, 0.75, r()) * R0, sd: r() * 100, life: lerp(4, 6.5, r()) });
    const nd = Math.round(9 * Math.sqrt(I) + 4);
    for (let i = 0; i < nd; i++) debris.push({ v: FX.cone([0, 1, 0], 1.15, r).map((x) => x * lerp(5, 13, r()) * Math.sqrt(I)), sz: lerp(0.05, 0.14, r()) * Math.sqrt(I), spin: lerp(-12, 12, r()), trail: r() < 0.45, sd: r() * 100, pts: [0, 1, 2, 3, 4].map((k) => [Math.cos(k / 5 * 6.28 + r()), Math.sin(k / 5 * 6.28 + r()) * lerp(0.5, 1, r())]) });
    const nr = 16;
    for (let i = 0; i < nr; i++) { const a = (i + r() * 0.7) / nr * Math.PI * 2; ring.push({ a, v: lerp(5, 9, r()) * Math.sqrt(I), rad: lerp(0.25, 0.45, r()) * Math.sqrt(I), sd: r() * 100, life: lerp(1.4, 2.2, r()) }); }
    for (let i = 0; i < 14; i++) embers.push({ v: FX.cone([0, 1, 0], 1.2, r).map((x) => x * lerp(3, 9, r()) * Math.sqrt(I)), life: lerp(0.6, 1.6, r()) });
    const END = Math.max(3, smokeDur + 6.5);
    const at = o.at;

    function fireball(i, a) {
      const f = fire[i], grow = 1 - Math.exp(-a * 9), R = R0 * grow;
      const cold = Math.max(0, a - f.cool);
      const rise = f.rise * 0.9 * Math.sqrt(I) * a * a / (1 + a * 0.4) + a * 0.5 * Math.sqrt(I) + cold * 1.1 * Math.sqrt(I);
      const c = [at[0] + f.d[0] * f.dist * R + 0.45 * cold, at[1] + R0 * 0.45 * grow + f.d[1] * f.dist * R + rise, at[2] + f.d[2] * f.dist * R];
      const heat = 1 - a / f.cool;
      const rad = f.rad * R0 * (0.35 + 0.65 * grow) * (1 + 0.12 * cold);
      return { c, heat, rad };
    }

    return {
      lights(t, C, out) {
        if (!L) return;
        const a = t - o.start; if (a < 0 || a > 3) return;
        const fl = 0.85 + 0.15 * SE.noise1(a * 18 + o.seed);
        const k = a < FR ? 1 : a < 2 * FR ? 0.55 : 0.4 * Math.exp(-(a - 2 * FR) * 1.6) * fl;
        out.push({ p: [at[0], at[1] + R0 * 0.6 + a * 0.6, at[2]], c: FX.lin(L.color, L.k * k), r: L.r * (a < 2 * FR ? 1.4 : 1) });
      },
      grade(t, C) {
        const a = t - o.start; if (a < 0 || a > 0.6) return;
        const d = C.cam.depthXZ(at[0], at[2]);
        const k = (a < FR ? 1 : Math.exp(-(a - FR) * 9)) * clamp(I * 0.12, 0, 0.5) * clamp(40 / Math.max(d, 1), 0.25, 1);
        C.U.uWx[3] = Math.max(C.U.uWx[3], k);
        C.U.uFlashCol = FX.lin('#ffb070', 1);
      },
      items(t, C, out) {
        const a = t - o.start; if (a < 0 || a > END) return;
        const cam = C.cam, st = C.st;
        const hz = st.hazeK(at[0], at[2]) * (o.layer === 'mid' ? 1 : 0.3), hc = st.hazeColXZ(at[0], at[2]);
        const haze = (c, k) => SE.mix(c, hc, hz * (k === undefined ? 1 : k));
        const sb = SE.mix(H('#2e2826'), st.shade('#3a3236', 1.0), 0.45);
        const smokeBody = haze(sb), smokeLit = haze(SE.mix(sb, SE.mix(st.pal.smokeSun, st.pal.smoke, 0.3), 0.5), 0.7);
        const dustCol = haze(st.shade('#9a7c62', 1.1)), dustLit = haze(SE.mix(st.pal.rim, H('#9a7c62'), 0.4), 0.7);
        const sunD = (q) => FX.sunDir(st, q[0], q[1]);
        out.push({
          x: at[0], z: at[2], layer: o.layer || 'near', reflect: true,
          draw(ctx, mirror) {
            // scorch mark
            if (a > 0.04 && !mirror) {
              const e = P.groundEllipse(cam, at[0], at[2], R0 * 0.75);
              ctx.save(); ctx.translate(e[0], e[1]); ctx.scale(1, e[3] / e[2]);
              const g = ctx.createRadialGradient(0, 0, 0, 0, 0, e[2]);
              g.addColorStop(0, css(H('#1a1416'), 0.75)); g.addColorStop(0.6, css(H('#2a2224'), 0.45)); g.addColorStop(1, css(H('#2a2224'), 0));
              ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, e[2], 0, Math.PI * 2); ctx.fill(); ctx.restore();
            }
            // the smoke column (behind the fireball): puffs rising from the blast, swelling, leaning downwind
            for (const s of smoke) {
              const b = a - s.t0; if (b < 0 || b > s.life) continue;
              const y = at[1] + 0.3 + s.vy * b * 1.25;
              const lean = 0.45 * b + 0.05 * b * b;
              const x = at[0] + s.dx * 0.5 + lean, z = at[2] + s.dz * 0.5 + 0.1 * b;
              const q = cam.pk(x, y, z, mirror);
              const R = s.rad * (0.22 + 0.55 * clamp(y / (3.5 * R0), 0, 1)) * (1 + 0.2 * b) * q[3];
              const al = 0.8 * smooth(0, 0.3, b) * (1 - smooth(s.life * 0.4, s.life, b));
              const warm = clamp(1 - (a - 0.3) / 1.6, 0, 1) * (1 - smooth(0, 3, b));
              const body = SE.mix(smokeBody, haze(H('#6a2a1a'), 0.6), warm * 0.6);
              const sd = sunD(q);
              P.puff(ctx, q[0], q[1], R, { body: css(body), lit: css(smokeLit), lx: sd[0], ly: sd[1], litW: 0.16, litA: 0.6, a: al, rough: 0.3, seed: s.sd, ph: b * 0.25, n: 24, soft: 0.04 });
            }
            // the fireball: billows go white -> yellow -> orange -> red -> soot, then join the smoke
            const order = fire.map((f, i) => ({ i, d: f.d[2] })).sort((p, q) => q.d - p.d);
            for (const { i } of order) {
              const B = fireball(i, a), f = fire[i];
              if (B.heat < -4.5) continue;
              const q = cam.pk(B.c[0], B.c[1], B.c[2], mirror);
              const R = B.rad * q[3];
              const sd = sunD(q);
              if (B.heat > 0) {
                const outer = haze(heatCol(B.heat * 0.85), 0.5), inner = haze(heatCol(Math.min(1, B.heat * 1.25 + 0.1)), 0.4);
                P.puff(ctx, q[0], q[1], R, { body: css(outer), lit: null, a: 1, rough: 0.3, seed: f.sd, ph: a * 1.4 });
                // the hot core sits low and toward the centre of the blast
                const cq = cam.p(at[0], at[1] + R0 * 0.4, at[2], mirror);
                const ox = (cq[0] - q[0]) * 0.18, oy = (cq[1] - q[1]) * 0.18 + R * 0.12;
                P.puff(ctx, q[0] + ox, q[1] + oy, R * 0.66, { body: css(inner), lit: null, a: 1, rough: 0.32, seed: f.sd + 3, ph: a * 1.8 });
              } else {
                // cooled: the billow splits into three wisps that drift apart, thin out and lighten
                const k = clamp(-B.heat / 4.5, 0, 1);
                const warm = clamp(1 + B.heat * 1.2, 0, 1);
                const body = SE.mix(SE.mix(smokeBody, haze(H('#5a2418'), 0.6), warm * 0.8), SE.mix(smokeBody, smokeLit, 0.45), smooth(0.2, 1, k));
                const lit = css(SE.mix(smokeLit, haze(H('#ff8a3a'), 0.5), warm * 0.6));
                const spread = smooth(0, 0.7, k);
                for (let j = 0; j < 3; j++) {
                  const an = f.sd * 2.1 + j * 2.09, dd = R * 0.55 * spread;
                  const RR = R * (j === 0 ? 0.9 : 0.62) * (1 - 0.25 * spread);
                  P.puff(ctx, q[0] + Math.cos(an) * dd + 0.3 * R * spread, q[1] + Math.sin(an) * dd * 0.6 - 0.2 * R * spread, RR, { body: css(body), lit, lx: sd[0] * (1 - warm), ly: sd[1] * (1 - warm) + warm, litW: 0.16, litA: 0.55, a: 0.72 * (1 - smooth(0.05, 0.85, k)) * (j === 0 ? 1 : spread), rough: 0.32, seed: f.sd + j * 5, ph: a * 0.5, n: 22, soft: 0.04 + 0.08 * spread });
                }
              }
            }
            // shock ring: dust rolling out low along the ground
            for (const g of ring) {
              if (a > g.life) continue;
              const e = (1 - Math.exp(-3.2 * a)) / 3.2;
              const x = at[0] + Math.cos(g.a) * (R0 * 0.3 + g.v * e), z = at[2] + Math.sin(g.a) * (R0 * 0.3 + g.v * e);
              const q = cam.pk(x, 0.1 + 0.25 * a, z, mirror);
              const R = (0.2 + g.rad * (0.5 + 1.2 * a)) * q[3];
              const al = 0.8 * smooth(0, 0.06, a) * (1 - smooth(g.life * 0.3, g.life, a));
              const sd = sunD(q);
              P.puff(ctx, q[0], q[1] - R * 0.25, R, { body: css(dustCol), lit: css(dustLit), lx: sd[0], ly: sd[1], litW: 0.2, litA: 0.6, a: al, rough: 0.32, seed: g.sd, ph: a * 0.7, sq: 0.55, soft: 0.06 });
            }
            // debris: tumbling dark chunks; some trail smoke
            for (const d of debris) {
              const pa = FX.ball(at, d.v, a, 0.35, 9.8); if (pa[1] < 0) continue;
              if (d.trail) for (let j = 1; j <= 7; j++) {
                const b = a - j * 0.06; if (b < 0.02) break;
                const pt = FX.ball(at, d.v, b, 0.35, 9.8), q = cam.pk(pt[0], pt[1] + 0.05 * j * 0.06, pt[2], mirror);
                P.puff(ctx, q[0], q[1], (0.06 + 0.03 * j) * Math.sqrt(I) * q[3], { body: css(smokeBody), lit: null, a: 0.5 * (1 - j / 8) * (1 - smooth(1.2, 2.4, a)), rough: 0.25, seed: d.sd + j, ph: 0, n: 12 });
              }
              const q = cam.pk(pa[0], pa[1], pa[2], mirror), s = d.sz * q[3], ang = d.spin * a;
              ctx.fillStyle = css(haze(st.shade('#2a2224', 0.7), 0.6));
              ctx.beginPath();
              d.pts.forEach((p, k) => { const x = q[0] + (p[0] * Math.cos(ang) - p[1] * Math.sin(ang)) * s, y = q[1] + (p[0] * Math.sin(ang) + p[1] * Math.cos(ang)) * s; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
              ctx.closePath(); ctx.fill();
            }
            // the flash: a white-hot ball on the first frame, a smaller one on the second
            if (a < 2 * FR) {
              const q = cam.pk(at[0], at[1] + R0 * 0.35, at[2], mirror), R = R0 * (a < FR ? 0.75 : 0.95) * q[3];
              P.puff(ctx, q[0], q[1], R, { body: css(a < FR ? COL.white : COL.yellow), lit: null, a: 1, rough: 0.22, seed: o.seed, ph: 0, n: 24 });
            }
          },
          emit(ctx, mirror) {
            const q0 = cam.pk(at[0], at[1] + R0 * 0.5, at[2], mirror), k0 = q0[3];
            const fade = o.layer === 'mid' ? 1 - hz * 0.6 : 1;
            if (a < 2 * FR) {
              P.glow(ctx, q0[0], q0[1], R0 * 4.5 * k0, H('#ffd8a0'), (a < FR ? 1 : 0.6) * fade, 0.2);
              if (a < FR && o.layer !== 'mid') { ctx.fillStyle = css(H('#ffe0b0'), clamp(0.12 * I * 10 / Math.max(q0[2], 5), 0, 0.3)); ctx.fillRect(0, 0, cam.W, cam.H); }
            }
            // the burning core glows while the fireball is hot
            for (let i = 0; i < fire.length; i++) {
              const B = fireball(i, a); if (B.heat <= 0.1) continue;
              const q = cam.pk(B.c[0], B.c[1], B.c[2], mirror);
              P.glow(ctx, q[0], q[1], B.rad * 1.5 * q[3], heatCol(B.heat), 0.38 * B.heat * fade);
            }
            if (a < 2.5) P.glow(ctx, q0[0], q0[1], R0 * 2.4 * k0, H('#ff7a30'), 0.22 * Math.exp(-a * 1.4) * fade);
            // embers
            for (const e of embers) {
              if (a > e.life) continue;
              const pa = FX.ball(at, e.v, a, 1.2, 4), pb = FX.ball(at, e.v, Math.max(0, a - 0.04), 1.2, 4);
              const qa = cam.pk(pa[0], pa[1], pa[2], mirror), qb = cam.p(pb[0], pb[1], pb[2], mirror);
              ctx.fillStyle = css(heatCol(0.6 * (1 - a / e.life) + 0.3), 0.9 * (1 - a / e.life) * fade);
              P.streak(ctx, qb[0], qb[1], qa[0], qa[1], 0.6, Math.max(1.3, 0.03 * qa[3]));
            }
          },
        });
      },
    };
  });
})();
