/* muzzleFlash: a painted flash at a gun's muzzle (single shot or an automatic burst), the
   remnant fireball on the next frame, gun smoke that builds up and drifts, and ejected casings.
   FX.make('muzzleFlash', {
     at: [x, y, z] | (t, W) => [x, y, z],     muzzle position (world m)
     dir: [dx, dy, dz] | (t, W) => [...],      where the barrel points
     start, dur,                               a burst lasts dur seconds
     rate: 0 (single shot) | rounds per second (8..12 for a rifle on automatic)
     intensity: 1 (0.6 pistol .. 1.6 heavy MG), light: { color, k, r }, seed,
     smoke: true, casings: true })
   Each round is a 1-frame flash (24 fps) plus a 1-frame remnant: the way a camera (and hand
   animation) records a muzzle flash. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const FR = 1 / 24;
  const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

  FX.define('muzzleFlash', function (o) {
    const L = FX.light(o, { color: '#ffb35a', k: 3.4, r: 2.4 });
    const I = o.intensity;
    const rate = o.rate || 0, n = rate > 0 ? Math.max(1, Math.round(o.dur * rate)) : 1;
    const r = SE.rng(o.seed * 7919 + 13);
    const shots = [];
    for (let i = 0; i < n; i++) {
      shots.push({
        t: o.start + (rate > 0 ? i / rate + (r() - 0.5) * 0.01 : 0), s: 0.75 + r() * 0.5, tilt: (r() - 0.5) * 0.25,
        pet: [0.45 + r() * 0.35, 0.45 + r() * 0.35, 0.3 + r() * 0.3, 0.3 + r() * 0.3], ph: r() * 10,
        cv: [lerp(1.2, 2.2, r()), lerp(1.6, 2.6, r()), lerp(-0.4, 0.2, r())], sd: r() * 100,
      });
    }
    const dirOf = (t, W) => nrm(typeof o.dir === 'function' ? o.dir(t, W) : (o.dir || [1, 0, 0]));
    const live = (t) => { for (const s of shots) { const a = t - s.t; if (a >= -1e-6 && a < 2 * FR) return { s, f: a < FR ? 0 : 1 }; } return null; };
    const end = shots[shots.length - 1].t;

    /* screen frame of the flash: muzzle point, axis angle, px per metre */
    function frameOf(t, C, mirror) {
      const p = FX.pos(o, t, C.W), d = dirOf(t, C.W), cam = C.cam;
      const m = cam.pk(p[0], p[1], p[2], mirror), a = cam.p(p[0] + d[0] * 0.3, p[1] + d[1] * 0.3, p[2] + d[2] * 0.3, mirror);
      // foreshortening: a barrel pointing at the camera gives a round flash
      const fl = clamp(Math.hypot(a[0] - m[0], a[1] - m[1]) / (0.3 * m[3]), 0.25, 1);
      return { p, d, m, ang: Math.atan2(a[1] - m[1], a[0] - m[0]), k: m[3], fl };
    }
    /* the star: forward prong, two side petals, two small back petals */
    function star(F, s, sc) {
      const k = F.k * I * s.s * sc, Lf = 0.42 * k * F.fl, pts = [];
      const tips = [[0, Lf], [0.62, Lf * 0.42 * s.pet[0]], [1.25, 0.2 * k * s.pet[2]], [2.3, 0.08 * k], [-2.3, 0.08 * k], [-1.25, 0.2 * k * s.pet[3]], [-0.62, Lf * 0.42 * s.pet[1]]];
      for (let i = 0; i < tips.length; i++) {
        const a = tips[i][0] + s.tilt * 0.3, b = tips[(i + 1) % tips.length][0] + s.tilt * 0.3;
        let mid = (a + b) / 2; if (i === 3) mid = Math.PI;
        pts.push([Math.cos(a) * tips[i][1], Math.sin(a) * tips[i][1]]);
        const v = 0.05 * k * (i === 3 ? 0.6 : 1);
        pts.push([Math.cos(mid) * v, Math.sin(mid) * v]);
      }
      return pts;
    }

    return {
      lights(t, C, out) {
        if (!L) return;
        const v = live(t); if (!v) return;
        const p = FX.pos(o, t, C.W);
        out.push({ p, c: FX.lin(L.color, L.k * I * v.s.s * (v.f === 0 ? 1 : 0.2)), r: L.r });
      },
      items(t, C, out) {
        if (t < o.start - 0.01 || t > end + 2.4) return;
        const st = C.st, v = live(t);
        const p0 = FX.pos(o, t, C.W);
        // the flash itself (just in front of the gun)
        if (v) {
          out.push({
            x: p0[0], z: p0[2], d: C.cam.depthXZ(p0[0], p0[2]) - 0.06,
            draw(ctx, mirror) {
              const F = frameOf(t, C, mirror);
              ctx.translate(F.m[0], F.m[1]); ctx.rotate(F.ang);
              if (v.f === 0) {
                ctx.fillStyle = css(SE.hex('#ff7b2c'), 0.92); ctx.beginPath(); P.poly(ctx, star(F, v.s, 1)); ctx.fill();
                ctx.fillStyle = css(SE.hex('#ffc35a')); ctx.beginPath(); P.poly(ctx, star(F, v.s, 0.66)); ctx.fill();
                ctx.fillStyle = css(SE.hex('#fff2cf')); ctx.beginPath(); ctx.ellipse(0.07 * F.k * I * F.fl, 0, 0.12 * F.k * I * v.s.s * F.fl, 0.035 * F.k * I, 0, 0, Math.PI * 2); ctx.fill();
              } else {
                const R = 0.045 * F.k * I * v.s.s;
                P.puff(ctx, 0.1 * F.k * I * F.fl, 0, R, { body: css(SE.hex('#c86a3a')), lit: css(SE.hex('#ffc070')), lx: -1, ly: 0, litW: 0.35, a: 0.7, rough: 0.4, seed: v.s.sd, ph: 0, soft: 0.1 });
              }
            },
            emit(ctx, mirror) {
              const F = frameOf(t, C, mirror);
              const R = F.k * I * v.s.s;
              if (v.f === 0) {
                P.glow(ctx, F.m[0] + Math.cos(F.ang) * 0.12 * R, F.m[1] + Math.sin(F.ang) * 0.12 * R, 0.85 * R, SE.hex('#ff9c48'), 0.32);
                ctx.translate(F.m[0], F.m[1]); ctx.rotate(F.ang);
                ctx.fillStyle = css(SE.hex('#ffb860'), 0.55); ctx.beginPath(); P.poly(ctx, star(F, v.s, 1)); ctx.fill();
                ctx.fillStyle = css(SE.hex('#ffe6b0'), 1.0); ctx.beginPath(); P.poly(ctx, star(F, v.s, 0.6)); ctx.fill();
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                P.glow(ctx, F.m[0], F.m[1], 0.16 * R, SE.hex('#fff4dc'), 1.0, 0.4);
              } else P.glow(ctx, F.m[0], F.m[1], 0.3 * R, SE.hex('#ff8a3a'), 0.22);
            },
          });
        }
        // gun smoke: one small puff per round, swelling, rising and drifting away
        if (o.smoke !== false) {
          out.push({
            x: p0[0], z: p0[2], d: C.cam.depthXZ(p0[0], p0[2]) - 0.03,
            draw(ctx, mirror) {
              const cam = C.cam, d = dirOf(t, C.W);
              for (const s of shots) {
                const a = t - s.t - 0.03; if (a < 0 || a > 2.3) continue;
                const fw = 0.5 * (1 - Math.exp(-a * 5));
                const x = p0[0] + d[0] * (0.1 + fw) + 0.25 * a, y = p0[1] + d[1] * (0.1 + fw) + 0.1 * a + 0.04 * a * a, z = p0[2] + d[2] * (0.1 + fw) + 0.05 * a;
                const q = cam.pk(x, y, z, mirror);
                const R = (0.05 + 0.2 * (1 - Math.exp(-a * 2.2))) * q[3] * I;
                const al = 0.34 * Math.exp(-a * 1.5) * smooth(0, 0.05, a);
                const sd = FX.sunDir(st, q[0], q[1]);
                P.puff(ctx, q[0], q[1], R, { body: css(st.shade('#b0a8b8', 1.0)), lit: css(st.pal.rim), lx: sd[0], ly: sd[1], litW: 0.25, litA: 0.55, a: al, rough: 0.32, seed: s.sd, ph: a * 0.8, sq: 0.8, soft: 0.12 });
              }
            },
          });
        }
        // ejected casings: brass flicks arcing out to the shooter's right
        if (o.casings !== false) {
          out.push({
            x: p0[0], z: p0[2], d: C.cam.depthXZ(p0[0], p0[2]) - 0.2,
            draw(ctx, mirror) {
              const cam = C.cam, d = dirOf(t, C.W), R = [d[2], 0, -d[0]];
              ctx.strokeStyle = css(SE.mix(SE.hex('#d8a850'), st.pal.rim, 0.3)); ctx.lineCap = 'round';
              for (const s of shots) {
                const a = t - s.t; if (a < 0 || a > 0.55) continue;
                const b = [p0[0] - d[0] * 0.62, p0[1] + 0.03, p0[2] - d[2] * 0.62];
                const vx = R[0] * s.cv[0] + d[0] * s.cv[2], vz = R[2] * s.cv[0] + d[2] * s.cv[2], vy = s.cv[1];
                const y = b[1] + vy * a - 4.9 * a * a; if (y < 0.01) continue;
                const q0 = cam.pk(b[0] + vx * a, y, b[2] + vz * a, mirror), q1 = cam.p(b[0] + vx * (a - 0.02), y - (vy - 9.8 * a) * 0.02, b[2] + vz * (a - 0.02), mirror);
                ctx.lineWidth = Math.max(1, 0.012 * q0[3]);
                ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q0[0], q0[1]); ctx.stroke();
              }
            },
          });
        }
      },
    };
  });
})();
