/* Moves lab, group 3c: a standing jump forward, a walk up to a low wall, a vault over it, and on. */
(function () {
  'use strict';
  const M = MOVES;
  const z = 9.3;
  const wall = STAGE.box({ x: 1.2, z: z + 0.1, w: 0.42, d: 2.6, h: 0.95, col: '#64503f', course: 0.32, depthBias: 0.15 });
  const J = STAGE.who('J', -4.6, z, 0, 'scout', { perf: M.seq(
    M.idle({ dur: 0.4 }),
    M.jump({ dist: 1.3, height: 0.38, label: 'jump' }),
    M.walk({ to: [-0.45, z], speed: 1.4 }),
    M.vault({ wall, speed: 2.2, label: 'vault' }),
    M.walk({ to: [4.6, z], speed: 1.6, v0: 0.4 }),
    M.idle({ dur: 2 })) });
  window.SCENE = STAGE.film({ duration: 9.2, cast: [J], props: [wall], cam: { dz: 6.6, lag: 0.6 }, zMid: z });
})();
