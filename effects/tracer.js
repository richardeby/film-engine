/* tracer: a glowing round streaking from a gun to where it hits.
   FX.make('tracer', { from, to, start, speed: 170 (m/s; real rounds are ~850, film tracers read
     better slower), len: 3.5 (m of streak), color: '#ff8a4a', width: 0.035 (m), intensity, light })
   FX.burst({...}) makes a whole burst: muzzle flash + tracers (every Nth round) + impacts. */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp } = SE;

  FX.define('tracer', function (o) {
    const L = FX.light(o, { color: o.color || '#ff8a4a', k: 0.55, r: 1.1 });
    const speed = o.speed || 170, len = o.len || 3.5, col = SE.hex(o.color || '#ff8a4a'), wid = o.width || 0.035;
    function seg(t, W) {
      const a = t - o.start; if (a < 0) return null;
      const A = typeof o.from === 'function' ? o.from(o.start, W) : o.from, B = typeof o.to === 'function' ? o.to(o.start, W) : o.to;
      const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], D = Math.hypot(dx, dy, dz) || 1;
      const s1 = a * speed; if (s1 > D + 0.5) return null;
      const L1 = Math.max(len, speed / 24 * 1.1);
      const h = Math.min(s1, D), tl = Math.max(0, s1 - L1);
      const at = (s) => [A[0] + dx * s / D, A[1] + dy * s / D, A[2] + dz * s / D];
      return { head: at(h), tail: at(tl), frac: (h - tl) / L1 };
    }
    return {
      hitTime(W) { const A = typeof o.from === 'function' ? o.from(o.start, W) : o.from, B = typeof o.to === 'function' ? o.to(o.start, W) : o.to; return o.start + Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]) / speed; },
      lights(t, C, out) { if (!L) return; const s = seg(t, C.W); if (!s) return; out.push({ p: s.head, c: FX.lin(L.color, L.k * o.intensity), r: L.r }); },
      items(t, C, out) {
        const s = seg(t, C.W); if (!s) return;
        const cam = C.cam;
        const ends = (mirror) => { const h = cam.pk(s.head[0], s.head[1], s.head[2], mirror), q = cam.pk(s.tail[0], s.tail[1], s.tail[2], mirror); return { h, q }; };
        out.push({
          x: s.head[0], z: s.head[2],
          draw(ctx, mirror) {
            const { h, q } = ends(mirror);
            ctx.fillStyle = css(col, 0.9);
            P.streak(ctx, q[0], q[1], h[0], h[1], Math.max(0.6, wid * 0.4 * q[3]), Math.max(1.4, wid * h[3] * o.intensity));
          },
          emit(ctx, mirror) {
            const { h, q } = ends(mirror);
            ctx.fillStyle = css(col, 0.28);
            P.streak(ctx, q[0], q[1], h[0], h[1], Math.max(1, wid * 1.5 * q[3]), Math.max(4, wid * 5 * h[3] * o.intensity));
            ctx.fillStyle = css(SE.hex('#ffe2b0'), 0.95);
            P.streak(ctx, lerp(q[0], h[0], 0.35), lerp(q[1], h[1], 0.35), h[0], h[1], Math.max(0.5, wid * 0.3 * q[3]), Math.max(1.2, wid * 0.8 * h[3] * o.intensity));
            P.glow(ctx, h[0], h[1], Math.max(5, 0.35 * h[3] * o.intensity), col, 0.5);
          },
        });
      },
    };
  });

  /* A burst of fire: muzzle flash at the gun, tracers on every `tracerEvery`th round, impacts where
     the rounds land (spread around the aim point). Returns an array of effects.
     { gun: [x,y,z], aim: [x,y,z], start, dur, rate, spread (m at the target), tracerEvery: 3,
       speed, material: 'dust'|'metal'|'wood' or (i) => material, hitY: (x,z) => surface height,
       intensity, seed, color } */
  FX.burst = function (b) {
    const r = SE.rng((b.seed || 1) * 31337 + 7);
    const out = [];
    const rate = b.rate || 10, n = Math.max(1, Math.round((b.dur || 0.6) * rate));
    const dir = [b.aim[0] - b.gun[0], b.aim[1] - b.gun[1], b.aim[2] - b.gun[2]];
    out.push(FX.make('muzzleFlash', { at: b.gun, dir, start: b.start, dur: n / rate, rate, intensity: b.intensity || 1, seed: b.seed || 1, smoke: b.smoke, casings: b.casings }));
    const speed = b.speed || 170;
    for (let i = 0; i < n; i++) {
      const t0 = b.start + i / rate;
      const sp = b.spread || 0.6;
      const to = [b.aim[0] + (r() - 0.5) * sp, b.aim[1] + (r() - 0.5) * sp * 0.4, b.aim[2] + (r() - 0.5) * sp * 1.6];
      const mat = typeof b.material === 'function' ? b.material(i, to) : (b.material || 'dust');
      if (b.hitY) to[1] = b.hitY(to[0], to[2], mat);
      const D = Math.hypot(to[0] - b.gun[0], to[1] - b.gun[1], to[2] - b.gun[2]);
      if (!b.tracerEvery || i % b.tracerEvery === 0) out.push(FX.make('tracer', { from: b.gun, to, start: t0, speed, color: b.color, intensity: b.tracerI || 1, len: b.len }));
      if (mat) out.push(FX.make('impact', { at: to, normal: b.normal ? (typeof b.normal === 'function' ? b.normal(i, mat) : b.normal) : [0, 1, 0], material: mat, start: t0 + D / speed, intensity: (b.impactI || 1) * lerp(0.75, 1.15, r()), seed: (b.seed || 1) * 100 + i, color: b.dustColor }));
    }
    return out;
  };
})();
