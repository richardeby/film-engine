/* impact: where a round lands.
   FX.make('impact', { at: [x,y,z], normal: [0,1,0], material: 'dust' | 'metal' | 'wood',
     start, intensity: 1, color: dust colour (default warm sand), seed, light })
   dust : billows thrown up and out, clods on ballistic arcs, a low ring of dust along the ground
   metal: a white spark flash, sparks that streak and fall, a wisp of grey smoke
   wood : splinters that spin and fall, chips, a pale puff of wood dust */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const FR = 1 / 24;
  /* closed-form flight with linear drag c and gravity g: position at age a */
  FX.ball = function (p0, v0, a, c, g) {
    const e = c > 1e-4 ? (1 - Math.exp(-c * a)) / c : a;
    const gy = c > 1e-4 ? (g / c) * (e - a) : -0.5 * g * a * a;
    return [p0[0] + v0[0] * e, p0[1] + v0[1] * e + gy, p0[2] + v0[2] * e];
  };
  const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  /* random direction in a cone of half angle h around n */
  FX.cone = function (n, h, r) {
    n = nrm(n);
    const t1 = nrm(Math.abs(n[1]) < 0.9 ? cross(n, [0, 1, 0]) : cross(n, [1, 0, 0])), t2 = cross(n, t1);
    const th = h * Math.sqrt(r()), ph = r() * Math.PI * 2, s = Math.sin(th), c = Math.cos(th);
    return nrm([n[0] * c + (t1[0] * Math.cos(ph) + t2[0] * Math.sin(ph)) * s, n[1] * c + (t1[1] * Math.cos(ph) + t2[1] * Math.sin(ph)) * s, n[2] * c + (t1[2] * Math.cos(ph) + t2[2] * Math.sin(ph)) * s]);
  };

  FX.define('impact', function (o) {
    const mat = o.material || 'dust', I = o.intensity, r = SE.rng(o.seed * 4111 + 17);
    const n = nrm(o.normal || [0, 1, 0]);
    const L = FX.light(o, mat === 'metal' ? { color: '#ffd27a', k: 1.6, r: 1.0 } : mat === 'dust' ? { color: '#ffb070', k: 0.0, r: 0.5 } : { color: '#ffb070', k: 0.0, r: 0.5 });
    const dustCol = o.color || (mat === 'wood' ? '#b89878' : '#9a7c62');
    const up = n[1] > 0.5;
    const billows = [], clods = [], ring = [], sparks = [], splinters = [], fingers = [];
    if (mat === 'dust') {
      // a narrow fan of sand fingers thrown straight up, then a low soft cloud that lingers
      const nf = Math.round(4 + 2 * I);
      for (let i = 0; i < nf; i++) fingers.push({ v: FX.cone(n, 0.38, r).map((x) => x * lerp(3.2, 6.8, r()) * Math.sqrt(I)), w: lerp(0.03, 0.055, r()) * Math.sqrt(I), life: lerp(0.3, 0.45, r()) });
      const nb = Math.round(3 + 1.5 * I);
      for (let i = 0; i < nb; i++) billows.push({ v: FX.cone(n, 1.0, r).map((x) => x * lerp(0.5, 1.6, r()) * Math.sqrt(I)), c: lerp(3, 5, r()), r1: lerp(0.14, 0.28, r()) * I, life: lerp(1.3, 2.1, r()), sd: r() * 100, rise: lerp(0.08, 0.18, r()), soft: true });
      const nc = Math.round(7 + 5 * I);
      for (let i = 0; i < nc; i++) clods.push({ v: FX.cone(n, 0.75, r).map((x) => x * lerp(2.0, 6.0, r()) * Math.sqrt(I)), sz: lerp(0.01, 0.022, r()), dark: r() });
      if (up) for (let i = 0; i < 4; i++) { const a = (i + r() * 0.6) / 4 * Math.PI * 2; ring.push({ v: [Math.cos(a) * lerp(0.8, 1.8, r()) * I, 0.15, Math.sin(a) * lerp(0.8, 1.8, r()) * I], sd: r() * 100, r1: lerp(0.12, 0.2, r()) * I, life: lerp(1.0, 1.6, r()) }); }
    } else if (mat === 'metal') {
      const ns = Math.round(8 + 8 * I);
      for (let i = 0; i < ns; i++) sparks.push({ v: FX.cone(n, 1.0, r).map((x) => x * lerp(4, 12, r())), life: lerp(0.1, 0.42, r()), w: lerp(0.6, 1.2, r()) });
      for (let i = 0; i < 2; i++) billows.push({ v: FX.cone(n, 0.5, r).map((x) => x * lerp(0.8, 1.6, r())), c: 4, r1: lerp(0.06, 0.12, r()) * I, life: lerp(0.6, 1.0, r()), sd: r() * 100, rise: 0.25, grey: true, soft: true });
    } else if (mat === 'wood') {
      const ns = Math.round(5 + 4 * I);
      for (let i = 0; i < ns; i++) splinters.push({ v: FX.cone(n, 0.85, r).map((x) => x * lerp(2.0, 5.5, r())), spin: lerp(-26, 26, r()), len: lerp(0.03, 0.075, r()), a0: r() * 6.28, tone: r() });
      for (let i = 0; i < 4; i++) clods.push({ v: FX.cone(n, 1.0, r).map((x) => x * lerp(1.5, 4.5, r())), sz: lerp(0.008, 0.016, r()), dark: 0.5 + r() * 0.5 });
      for (let i = 0; i < 3; i++) billows.push({ v: FX.cone(n, 0.6, r).map((x) => x * lerp(1.2, 2.6, r())), c: 6, r1: lerp(0.06, 0.13, r()) * I, life: lerp(0.6, 1.1, r()), sd: r() * 100, rise: 0.1, soft: true });
    }
    const LIFE = mat === 'dust' ? 2.2 : 1.3;
    return {
      lights(t, C, out) {
        if (!L || L.k <= 0) return;
        const a = t - o.start; if (a < 0 || a > 0.3) return;
        const k = a < FR ? 1 : 0.25 * Math.exp(-(a - FR) * 12);
        out.push({ p: [o.at[0] + n[0] * 0.1, o.at[1] + n[1] * 0.1, o.at[2] + n[2] * 0.1], c: FX.lin(L.color, L.k * I * k), r: L.r });
      },
      items(t, C, out) {
        const a = t - o.start; if (a < 0 || a > LIFE) return;
        const cam = C.cam, st = C.st, p0 = o.at;
        const dust = st.shade(dustCol, 1.15), dustLit = SE.mix(st.pal.rim, SE.hex(dustCol), 0.35);
        out.push({
          x: p0[0], z: p0[2], d: cam.depthXZ(p0[0], p0[2]) - 0.05 - (up ? 0 : 0.1),
          draw(ctx, mirror) {
            // low ring of dust rolling out along the ground
            for (const b of ring) {
              const e = (1 - Math.exp(-3.5 * a)) / 3.5;
              const q = cam.pk(p0[0] + b.v[0] * e, 0.05 + 0.05 * a, p0[2] + b.v[2] * e, mirror);
              const R = (0.04 + b.r1 * (1 - Math.exp(-a * 2.5))) * q[3];
              const al = 0.5 * smooth(0, 0.05, a) * (1 - smooth(b.life * 0.3, b.life, a));
              const sd = FX.sunDir(st, q[0], q[1]);
              P.puff(ctx, q[0], q[1] - R * 0.3, R, { body: css(dust), lit: css(dustLit), lx: sd[0], ly: sd[1], litW: 0.2, litA: 0.45, a: al * 0.8, rough: 0.3, seed: b.sd, ph: a * 0.6, sq: 0.5, soft: 0.14 });
            }
            // billows thrown out along the normal
            for (const b of billows) {
              if (a > b.life) continue;
              const pp = FX.ball(p0, b.v, a, b.c, 1.2); pp[1] += b.rise * a;
              const q = cam.pk(pp[0] + 0.15 * a, pp[1], pp[2], mirror);
              const R = (0.03 + b.r1 * (1 - Math.exp(-a * 3.2))) * q[3];
              const al = (b.grey ? 0.42 : 0.55) * smooth(0, 0.05, a) * (1 - smooth(b.life * 0.25, b.life, a));
              const sd = FX.sunDir(st, q[0], q[1]);
              const body = b.grey ? st.shade('#8a8494', 1.1) : dust;
              P.puff(ctx, q[0], q[1], R, { body: css(body), lit: css(dustLit), lx: sd[0], ly: sd[1], litW: 0.22, litA: 0.5, a: al, rough: 0.32, seed: b.sd, ph: a * 0.9, soft: b.soft ? 0.12 : 0 });
            }
            // sand fingers: tapered spurts that shoot up, thin out and fall apart
            for (const f of fingers) {
              if (a > f.life) continue;
              const tip = FX.ball(p0, f.v, a, 1.5, 9.8), base = FX.ball(p0, f.v, Math.max(0, a - 0.07) * 0.75, 1.5, 9.8);
              const qt = cam.pk(tip[0], tip[1], tip[2], mirror), qb = cam.pk(base[0], Math.max(base[1], 0), base[2], mirror);
              const fade = 1 - smooth(f.life * 0.45, f.life, a), brk = smooth(0.05, 0.22, a);
              ctx.fillStyle = css(st.shade(dustCol, 0.95));
              // early: one tapered spurt; later it breaks into clumps strung along the arc
              ctx.globalAlpha = 0.85 * fade * (1 - brk);
              P.streak(ctx, qb[0], qb[1], qt[0], qt[1], Math.max(1.1, f.w * qb[3]), Math.max(0.8, f.w * 0.45 * qt[3]));
              if (brk > 0) {
                ctx.globalAlpha = 0.85 * fade;
                for (let j = 0; j < 5; j++) {
                  const u = j / 4, x = qb[0] + (qt[0] - qb[0]) * u, y = qb[1] + (qt[1] - qb[1]) * u;
                  const rr = Math.max(0.7, f.w * qt[3] * (0.75 - 0.35 * u) * (0.6 + 0.4 * FX.hash(j + f.w * 999)));
                  ctx.beginPath(); ctx.ellipse(x + (FX.hash(j * 3.1 + f.w * 77) - 0.5) * rr * 2 * brk, y, rr, rr * 1.4, Math.atan2(qt[0] - qb[0], qb[1] - qt[1]), 0, Math.PI * 2); ctx.fill();
                }
              }
              ctx.globalAlpha = 1;
            }
            // clods and chips on ballistic arcs (a short motion-blur dash each)
            for (const c of clods) {
              const pa = FX.ball(p0, c.v, a, 0.8, 9.8); if (pa[1] < -0.01 && up) continue;
              const pb = FX.ball(p0, c.v, Math.max(0, a - 0.022), 0.8, 9.8);
              const qa = cam.pk(pa[0], pa[1], pa[2], mirror), qb = cam.p(pb[0], pb[1], pb[2], mirror);
              ctx.fillStyle = css(st.shade(mat === 'wood' ? '#7a5a40' : '#5a4436', lerp(0.6, 1.1, c.dark)));
              const w = Math.max(1.1, c.sz * qa[3]);
              P.streak(ctx, qb[0], qb[1], qa[0], qa[1], w * 0.7, w);
            }
            // splinters: thin pale shards that spin
            for (const s of splinters) {
              const pa = FX.ball(p0, s.v, a, 1.2, 9.8); if (pa[1] < -0.01) continue;
              const q = cam.pk(pa[0], pa[1], pa[2], mirror);
              const ang = s.a0 + s.spin * a, Lx = s.len * q[3] * 0.5, Wd = Math.max(0.9, 0.012 * q[3]);
              ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ang);
              ctx.fillStyle = css(st.shade('#d8b080', lerp(1.0, 1.4, s.tone))); ctx.beginPath(); ctx.moveTo(-Lx, 0); ctx.lineTo(0, -Wd); ctx.lineTo(Lx, 0); ctx.lineTo(0, Wd * 0.6); ctx.closePath(); ctx.fill();
              ctx.fillStyle = css(st.pal.rim, 0.6); ctx.fillRect(-Lx * 0.6, -Wd * 0.9, Lx * 1.2, Math.max(0.6, Wd * 0.4));
              ctx.restore();
            }
            // metal: the spark burst on the first frame
            if (sparks.length && a < FR * 1.5) {
              const q = cam.pk(p0[0], p0[1], p0[2], mirror), k = q[3] * I;
              ctx.fillStyle = css(SE.hex('#fff0c0'));
              for (let i = 0; i < 7; i++) { const an = i / 7 * Math.PI * 2 + o.seed * 1.7, l = 0.1 * k * (i % 2 ? 0.45 : 1); P.streak(ctx, q[0], q[1], q[0] + Math.cos(an) * l, q[1] + Math.sin(an) * l, Math.max(0.9, 0.01 * k), 0.3); }
            }
            for (const s of sparks) {
              if (a > s.life) continue;
              const pa = FX.ball(p0, s.v, a, 2.2, 9.8), pb = FX.ball(p0, s.v, Math.max(0, a - 0.03), 2.2, 9.8);
              const qa = cam.pk(pa[0], pa[1], pa[2], mirror), qb = cam.p(pb[0], pb[1], pb[2], mirror);
              const heat = 1 - a / s.life;
              ctx.fillStyle = css(SE.mix(SE.hex('#ff8a30'), SE.hex('#fff2c8'), heat), 0.95);
              P.streak(ctx, qb[0], qb[1], qa[0], qa[1], 0.5, Math.max(1, 0.012 * qa[3] * s.w));
            }
          },
          emit(ctx, mirror) {
            if (!sparks.length) return;
            const q = cam.pk(p0[0], p0[1], p0[2], mirror);
            if (a < FR * 1.5) P.glow(ctx, q[0], q[1], 0.3 * q[3] * I, SE.hex('#ffd890'), 0.75);
            for (const s of sparks) {
              if (a > s.life) continue;
              const pa = FX.ball(p0, s.v, a, 2.2, 9.8), pb = FX.ball(p0, s.v, Math.max(0, a - 0.03), 2.2, 9.8);
              const qa = cam.pk(pa[0], pa[1], pa[2], mirror), qb = cam.p(pb[0], pb[1], pb[2], mirror);
              const heat = 1 - a / s.life;
              ctx.fillStyle = css(SE.mix(SE.hex('#ff7020'), SE.hex('#ffe0a0'), heat), 0.7 * heat + 0.2);
              P.streak(ctx, qb[0], qb[1], qa[0], qa[1], 0.8, Math.max(2, 0.03 * qa[3] * s.w));
            }
          },
        });
      },
    };
  });
})();
