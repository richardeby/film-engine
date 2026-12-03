/* City place 1: the neon street in night rain (5.8 s).
   Shot A (0-3.2 s), wide across the street from the near sidewalk: people under umbrellas pass
   under the signs, a man in a hood waits under the HOTEL sign, steam rises from a manhole, the
   man in the long coat and fedora walks toward the BAR sign, and the sedan comes in from the left
   with its headlights on, slowing.
   Shot B (3.2-5.8 s), a new angle from the road, down the street: the sedan rolls to a stop by the
   curb (brake lamps in the wet road), the man stops under the signs, turns to the car and looks
   round. The blade signs recede down the far side. */
(function () {
  'use strict';
  const M = MOVES;
  const Z = { walkFar: 10.5, shops: 11.5 };
  /* an umbrella holder's right arm: the forearm raised, the hand in front of the chest */
  const UMB = (c) => { c.rFlex = 0.42; c.rElb = 1.95; c.rAbd = 0.2; c.rTw = 0.25; c.rWr = 0.0; };
  const car = VEH.sedan({ x: -30, z: 6.7, th: 0, v0: 10, duration: 7,
    legs: [{ path: [[-12, 6.7], [3.6, 6.7]], speed: 10, accel: 2, decel: 3.1, stop: true }],
    col: '#3a4a5c', lights: true, wet: 1 });
  const hero = { name: 'coat', costume: 'street', reflect: true, body: { height: 1.8 }, x: -3.4, z: Z.walkFar, th: 0,
    look: { garment: 'coat', top: '#5a4a3a', coat: '#5a4a3a', shirt: '#8c8476', belt: '#2e261e', legs: '#24242c', hat: 'fedora', hatCol: '#2c2826', band: '#121010' },
    perf: M.seq(
      M.walk({ to: [1.5, Z.walkFar], speed: 1.35, v0: 1.35 }),
      M.turnTo({ to: [3.0, 7.0], dur: 0.8 }),
      M.lookAround({ dur: 2.4, wide: 0.8, first: 'right' }),
      M.idle({ dur: 2 })) };
  const u1 = { name: 'red-umbrella', costume: 'street', reflect: true, body: { height: 1.7 }, x: 8.5, z: Z.shops, th: Math.PI,
    look: { garment: 'jacket', top: '#3a3a44', shirt: '#7a7068', legs: '#2c3448', hairStyle: 'long', hair: '#1c1412' },
    items: [FILM.hold('umbrella', { hand: 1, col: '#8a2630' })],
    perf: M.seq(M.walk({ to: [-14, Z.shops], speed: 1.15, v0: 1.15, post: UMB })) };
  const u2 = { name: 'dark-umbrella', costume: 'street', reflect: true, body: { height: 1.76 }, x: -9.0, z: 9.9, th: 0,
    look: { garment: 'coat', top: '#2e3440', coat: '#2e3440', legs: '#1e1e24', belt: null },
    items: [FILM.hold('umbrella', { hand: 1, col: '#1e2230' })],
    perf: M.seq(M.walk({ to: [16, 9.9], speed: 1.3, v0: 1.3, post: UMB })) };
  const hood = { name: 'hood', costume: 'street', reflect: true, body: { height: 1.74 }, x: -5.6, z: 11.8, th: -Math.PI / 2 + 0.25,
    look: { garment: 'hoodie', top: '#3a4656', hood: '#3a4656', legs: '#26262c', feet: '#cfcac0' },
    perf: M.seq(M.idle({ dur: 2.2, pose: M.drama.relax(FIG.body({ height: 1.74 }), { lFlex: 0.15, rFlex: 0.15, lElb: 1.2, rElb: 1.2, lAbd: 0.3, rAbd: 0.3 }) }),
      M.walk({ to: [-12, 11.6], speed: 1.1 }), M.idle({ dur: 3 })) };
  window.SCENE = FILM.make({
    duration: 5.8,
    set: { name: 'neon-street' },
    cast: [hood, u1, u2, hero],
    props: [car],
    effects: [
      FX.make('rain', { intensity: 0.7, density: 0.75, start: -5, dur: 100, ramp: 0.05, wind: 1.2, grade: false, seed: 4 }),
    ],
    shots: [
      { start: 0, end: 3.2, at: 0, cam: { from: { x: -1.2, y: 1.75, z: -3.0, yaw: 0.0, F: 1020, py: 370 }, to: { x: -0.2, y: 1.75, z: -3.0, yaw: 0.0, F: 1020, py: 370 }, ease: 'io' } },
      { start: 3.2, end: 5.8, at: 3.2, cam: { from: { x: -7.2, y: 1.42, z: 7.7, yaw: 1.36, F: 980, py: 380 }, to: { x: -6.7, y: 1.42, z: 7.75, yaw: 1.38, F: 1000, py: 380 }, ease: 'io' } },
    ],
  });
})();
