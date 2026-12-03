/* grade: the light of the scene changed by time of day or weather. Not an effect you see, but
   the effects need it (fire and searchlights want night; rain wants an overcast sky).
   FX.make('grade', { night: 0..1, overcast: 0..1, dark: 0.6, tint: [r,g,b], start, dur, fade: 0 })
   It darkens and re-tints the palette before anything is lit (sky, water, sand, figures, houses),
   hides the sun and its glow, and adds cloud cover. */
(function () {
  'use strict';
  const { FX } = window, { clamp, smooth } = SE;
  FX.define('grade', function (o) {
    const k = (t) => { const a = t - o.start; if (a < 0 || a > o.dur) return 0; return o.fade ? smooth(0, o.fade, a) * (1 - smooth(o.dur - o.fade, o.dur, a)) : 1; };
    return {
      gradePal(pal, t) {
        const m = k(t); if (m <= 0) return pal;
        if (o.overcast) pal = FX.overcast(pal, o.overcast * m, o.dark, o.tint);
        if (o.night) pal = FX.night(pal, o.night * m);
        return pal;
      },
      grade(t, C) {
        const m = k(t); if (m <= 0) return;
        const U = C.U, sun = Math.max(o.night || 0, (o.overcast || 0) * 0.95) * m;
        FX.dimSun(U, C.st, sun);
        if (o.overcast) { U.uCloudA = [U.uCloudA[0], U.uCloudA[1], U.uCloudA[2] - 0.32 * o.overcast * m, U.uCloudA[3]]; U.uCloudB = [U.uCloudB[0], U.uCloudB[1], U.uCloudB[2] - 0.35 * o.overcast * m, U.uCloudB[3]]; U.uMist = U.uMist + 0.3 * o.overcast * m; }
        if (o.night) { U.uExposure = U.uExposure * (1 - 0.1 * o.night * m); U.uBloomK = U.uBloomK * (1 + 0.6 * o.night * m); }
      },
    };
  });
})();
