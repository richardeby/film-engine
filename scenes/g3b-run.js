/* Moves lab, group 3b: run in panic (looking back), stumble forward out of the run and recover,
   run on; a bystander stumbles back as he passes. Camera trucks with the runner. */
(function () {
  'use strict';
  const M = MOVES;
  const z = 9.3;
  const P = STAGE.who('P', -11.5, z, 0, 'civ', { perf: M.seq(
    M.walk({ to: [-7.6, z], speed: 4.4, v0: 4.4, stop: false }),
    M.runPanic({ to: [-1.2, z], speed: 4.4, v0: 4.4, stop: false, lookBack: [0.45], label: 'runPanic' }),
    M.stumble({ dir: 'forward', steps: 3, label: 'stumble-forward' }),
    M.runPanic({ to: [7.5, z], speed: 4.2, v0: 0, lookBack: [0.9], lookSide: 1, label: 'runPanic-start' }),
    M.idle({ dur: 3, keep: false })) });
  const Q = STAGE.who('Q', 3.2, z + 0.7, Math.PI, 'civ2', { perf: M.seq(M.idle({ dur: 4.4 }), M.stumble({ dir: 'back', steps: 3, label: 'stumble-back' }), M.idle({ dur: 4, keep: false })) });
  window.SCENE = STAGE.film({ duration: 7.4, cast: [P, Q], follow: ['P'], cam: { dz: 7.2, lag: 0.7, lead: 0.6 }, zMid: z });
})();
