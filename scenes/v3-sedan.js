/* Vehicle test 3: the sedan at night, headlamps on, driving along the wet sand at the waterline (the
   only wet "street" this set has). It brakes to a stop: the brake lamps flare, the nose dips.
   The light moment is regraded to night with set.palFn; the sun is below the horizon.
   Shot 1: low three-quarter front, panning with it (headlamps toward the lens).
   Shot 2: three-quarter rear as it stops (brake lamps, reflections in the wet sand). */
(function () {
  'use strict';
  const z0 = 15.5, shoreZ = FILM.shoreZ({ z0 });
  const along = (x) => [x, shoreZ(x) - 1.35];
  const car = VEH.sedan({
    x: -21, z: shoreZ(-21) - 1.35, v0: 8, duration: 7,
    legs: [{ path: [along(-15), along(-9), along(-3), along(3)], speed: 8, accel: 2, decel: 3.6, stop: true }],
    col: '#7a3434', lights: true, wet: 1, showSeats: !!window.SHOW_SEATS,
  });
  const NIGHT = [0.03, 0.04, 0.095];
  const palFn = (pal) => {
    const o = {};
    for (const k in pal) o[k] = SE.mix(pal[k], NIGHT, 0.72);
    o.zenith = [0.018, 0.022, 0.06]; o.upper = SE.mix(pal.upper, NIGHT, 0.8);
    o.horizon = SE.mix(pal.horizon, [0.14, 0.1, 0.2], 0.72); o.horizonSun = SE.mix(pal.horizonSun, [0.3, 0.16, 0.18], 0.6);
    o.low = SE.mix(pal.low, [0.08, 0.07, 0.16], 0.7); o.lowSun = SE.mix(pal.lowSun, [0.2, 0.12, 0.16], 0.65);
    o.rim = SE.mix(pal.rim, [0.55, 0.62, 0.9], 0.65); o.amb = SE.mix(pal.amb, NIGHT, 0.5);
    o.fire = pal.fire; o.glow = SE.mix(pal.glow, NIGHT, 0.85);
    return o;
  };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { z0, palU: 0.0, sunElev: -0.06, palFn, posts: false, birds: false, tuftZ0: 3, tuftZ1: 12, tuftN: 30 },
    props: [car],
    shots: [
      { start: 0, end: 2.5, at: 0.4, cam: (sceneT, W) => ({ x: 4.5, y: 0.85, z: 6.8, yaw: W.trk1(sceneT), F: 1000, py: 330 }) },
      { start: 2.5, end: 5.0, at: 2.5, cam: { x: -6.5, y: 1.35, z: 7.4, yaw: 0.98, F: 1050, py: 330 } },
    ],
    init(W) {
      W.trk1 = FILM.smoothTrack(W, (fi) => { const m = car.motion(fi / 24); return Math.atan2(m.x + 0.3 * m.v - 4.5, m.z - 6.8); }, 0.9, 0.9);
    },
  });
})();
