/* Moves lab, group 1b: aim / fire / reload with a rifle (standing, then kneeling) and a pistol
   (two hands, then one hand). Both shoot at a point off screen right. */
(function () {
  'use strict';
  const M = MOVES;
  const T = [9.0, 1.35, 9.6];
  const A = STAGE.who('A', -2.3, 9.2, 0.0, 'soldier', { items: [PROPS.rifle()],
    perf: M.seq(
      M.idle({ dur: 0.5 }),
      M.aim({ at: T, hold: 0.4, label: 'aim-rifle' }),
      M.fire({ shots: 3, rate: 7, label: 'fire-rifle' }),
      M.reload({ label: 'reload-rifle' }),
      M.fire({ shots: 2, rate: 5, settle: 0.3 }),
      M.aim({ at: T, stance: 'kneel', hold: 0.4, label: 'aim-rifle-kneel' }),
      M.fire({ shots: 3, rate: 8, label: 'fire-rifle-kneel' }),
      M.idle({ dur: 2, keep: true }),
    ) });
  const B = STAGE.who('B', 0.7, 9.4, 0.3, 'scout', { items: [PROPS.pistol()],
    perf: M.seq(
      M.idle({ dur: 0.9 }),
      M.aim({ at: T, hold: 0.4, label: 'aim-pistol' }),
      M.fire({ shots: 3, label: 'fire-pistol' }),
      M.reload({ label: 'reload-pistol' }),
      M.aim({ at: T, oneHand: true, hold: 0.3, label: 'aim-pistol-1hand' }),
      M.fire({ shots: 2, label: 'fire-pistol-1hand' }),
      M.idle({ dur: 3, keep: true }),
    ) });
  window.SCENE = STAGE.film({ duration: 10.5, cast: [A, B], cam: { x: -0.7, dz: 6.6 }, zMid: 9.3 });
})();
