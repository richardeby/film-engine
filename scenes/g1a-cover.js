/* Moves lab, group 1a: sneak, take cover (high wall), peek (aiming), crouch-walk, take cover
   (low wall), peek over. One soldier with a rifle. */
(function () {
  'use strict';
  const M = MOVES;
  const high = STAGE.box({ x: 0.0, z: 10.0, w: 2.4, d: 0.4, h: 2.1, col: '#5e4c44', depthBias: 0.2 });
  const low = STAGE.box({ x: 3.4, z: 9.3, w: 0.5, d: 1.6, h: 1.18, col: '#64503f', course: 0.3, depthBias: 0.3 });
  const A = STAGE.who('A', -1.9, 9.25, 0, 'soldier', { items: [PROPS.rifle()],
    perf: M.seq(
      M.idle({ dur: 0.4 }),
      M.sneak({ to: [0.2, 9.3], speed: 0.62, label: 'sneak' }),
      M.takeCover({ spot: STAGE.coverSpot(high, 'front', 0.85), gait: 'sneak', label: 'takeCover-high' }),
      M.peek({ dur: 0.9, aim: true, label: 'peek-high' }),
      M.crouchWalk({ to: [2.55, 9.3], speed: 1.1, label: 'crouchWalk' }),
      M.takeCover({ spot: STAGE.coverSpot(low, 'left', 0.5), gait: 'crouch', label: 'takeCover-low' }),
      M.peek({ dur: 1.0, aim: true, label: 'peek-low' }),
      M.idle({ dur: 1.0, keep: true }),
    ) });
  window.SCENE = STAGE.film({ duration: 17.0, cast: [A], props: [high, low], cam: { lag: 0.45 }, zMid: 9.3 });
})();
