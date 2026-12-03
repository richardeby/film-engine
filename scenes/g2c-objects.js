/* Moves lab, group 2c: pickUp, handOver (two people), setDown, kneel, salute.
   A picks a bundle up off the sand, walks over and hands it to B; B turns, sets it down on a
   crate, turns back and salutes while A goes down on one knee. */
(function () {
  'use strict';
  const M = MOVES, S = STAGE, D = MOVES.drama;
  const Z = 9.2;
  const bundle = D.thing({ x: -1.42, z: Z + 0.06, th: 0.3 });
  const crate = S.box({ x: 1.95, z: Z, w: 0.6, d: 0.6, h: 0.6, col: '#5e4836', depthBias: 0.35, course: 0.2 });
  const h = M.handOver({ from: 'A', to: 'B', thing: bundle, take: 'l', label: 'handOver' });
  const A = S.who('A', -1.9, Z, 0, 'civ', { items: [bundle.item('A')],
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.pickUp({ thing: bundle, label: 'pickUp' }),
      M.walk({ to: [-0.5, Z], speed: 1.1 }),
      h.A,
      M.idle({ dur: 0.5 }),
      M.kneel({ knee: 'r', label: 'kneel' }),
      M.idle({ dur: 4.0, keep: true }),
    ) });
  const B = S.who('B', 0.68, Z, Math.PI, 'civ2', { items: [bundle.item('B')], body: { height: 1.7, bulk: 0.95 },
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      h.B,
      M.turnTo({ to: 0, dur: 1.0 }),
      M.walk({ to: [1.2, Z], speed: 0.9 }),
      M.setDown({ thing: bundle, at: [1.78, 0.6, Z + 0.02], label: 'setDown' }),
      M.turnTo({ to: Math.PI, dur: 1.0 }),
      M.salute({ dur: 1.2, label: 'salute' }),
      M.idle({ dur: 2.0, keep: true }),
    ) });
  window.SCENE = S.film({ duration: 13.5, cast: [A, B], props: [crate, bundle.prop], cam: { x: 0.0, dz: 6.6, F: 1100, py: 335 }, zMid: Z, drawGround: D.trackFi });
})();
