/* lightning: a jagged branching bolt from the cloud base to the ground, a flicker of re-strikes,
   a flash that lights the whole sky and throws a cold rim on everyone.
   FX.make('lightning', { at: [x, 0, z] (where it strikes; far away, z 150..600), strikes: [t, ...]
     (scene times), height: 300 (m, cloud base), intensity, color: '#dcd6ff', seed }) */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  const FR = 1 / 24;
  /* flicker pattern of one strike: frame 0 full, 1 dim, 2 full, 3..5 fading */
  const FLICK = [1, 0.35, 0.9, 0.5, 0.25, 0.1];
  FX.define('lightning', function (o) {
    const strikes = o.strikes || [o.start], I = o.intensity, col = H(o.color || '#dcd6ff');
    const hgt = o.height || 300;
    const live = (t) => { for (let i = 0; i < strikes.length; i++) { const a = t - strikes[i]; if (a >= -1e-6 && a < FLICK.length * FR) return { i, f: Math.floor(a / FR + 1e-6), k: FLICK[Math.floor(a / FR + 1e-6)] }; } return null; };
    const sky = (t) => { let k = 0; for (const s of strikes) { const a = t - s; if (a >= -1e-6 && a < 0.6) k = Math.max(k, a < FLICK.length * FR ? FLICK[Math.floor(a / FR + 1e-6)] : 0.1 * Math.exp(-(a - 0.25) * 8)); } return k; };
    function boltPts(C, i) {
      const cam = C.cam, top = cam.p(o.at[0] + (FX.hash(i + o.seed) - 0.5) * hgt * 0.4, hgt, o.at[2]), bot = cam.p(o.at[0], 0, o.at[2]);
      return P.bolt(o.seed * 31 + i * 7, top, bot, 7, 0.55, 0.12);
    }
    const strokeAll = (ctx, b, w) => {
      for (const line of [b.main].concat(b.branches)) {
        ctx.lineWidth = line === b.main ? w : w * 0.5;
        ctx.beginPath(); line.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      }
    };
    return {
      lights(t, C, out) {
        const k = sky(t); if (k <= 0.02) return;
        const q = C.cam.p(o.at[0], hgt * 0.4, o.at[2]);
        out.push({ far: true, sx: q[0], sy: Math.min(q[1], C.cam.py - 200), front: -0.3, c: FX.lin(col, 1.4 * k * I) });
      },
      grade(t, C) {
        const k = sky(t); if (k <= 0) return;
        C.U.uWx[3] = Math.max(C.U.uWx[3], k * I * 0.9);
        C.U.uFlashCol = FX.lin(SE.mix(col, H('#8a84c8'), 0.4), 1);
        C.st.rimA = Math.max(C.st.rimA, 0.9 * k);
      },
      items(t, C, out) {
        const v = live(t); if (!v) return;
        out.push({
          x: o.at[0], z: o.at[2], layer: 'mid', reflect: true,
          draw(ctx, mirror) {
            if (mirror) return;
            const b = boltPts(C, v.i);
            ctx.strokeStyle = css(SE.mix(col, H('#ffffff'), 0.5), v.k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            strokeAll(ctx, b, 2.2);
          },
          emit(ctx, mirror) {
            if (mirror) return;
            const b = boltPts(C, v.i);
            ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            ctx.strokeStyle = css(col, 0.18 * v.k); strokeAll(ctx, b, 16);
            ctx.strokeStyle = css(col, 0.4 * v.k); strokeAll(ctx, b, 6);
            ctx.strokeStyle = css(H('#ffffff'), 0.9 * v.k); strokeAll(ctx, b, 2);
            const g = b.main[b.main.length - 1];
            P.glow(ctx, g[0], g[1], 60, col, 0.5 * v.k);
          },
        });
      },
    };
  });
})();
