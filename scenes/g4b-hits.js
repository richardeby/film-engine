/* [moves2-lab] staging g4b: the hit reaction (moves/hit.js) on four soldiers, one blow each at 0.6 s:
   flinch from the front (bullet), stagger from the side (blade), fall from the front (blade), fall from behind (bullet). */
(function () {
  'use strict';
  const M = MOVES;
  const who = (n, x, extra) => STAGE.who(n, x, 9.3, -Math.PI / 2 + 0.0, 'soldier', Object.assign({ costume: 'tactical', look: { camo: 'desert', headgear: 'helmet' }, body: { height: 1.76 }, seed: x * 7 }, extra));
  const P = { flinch: -3.3, stagger: -1.1, fall: 1.1, back: 3.3 };
  const cast = [
    who('F', P.flinch, { perf: M.seq(M.idle({ dur: 0.6 }), M.hit({ from: 'front', by: 'bullet', react: 'flinch', label: 'hit flinch (bullet, front)' }), M.idle({ dur: 3, keep: true })) }),
    who('S', P.stagger, { perf: M.seq(M.idle({ dur: 0.6 }), M.hit({ from: 'left', by: 'blade', react: 'stagger', label: 'hit stagger (blade, left side)' }), M.idle({ dur: 3, keep: true })) }),
    who('L', P.fall, { perf: M.seq(M.idle({ dur: 0.6 }), M.hit({ from: 'front', by: 'blade', react: 'fall', label: 'hit fall (blade, front)' }), M.idle({ dur: 3, keep: true })) }),
    who('K', P.back, { perf: M.seq(M.idle({ dur: 0.6 }), M.hit({ from: 'back', by: 'bullet', react: 'fall', label: 'hit fall (bullet, back)' }), M.idle({ dur: 3, keep: true })) }),
  ];
  window.SCENE = STAGE.film({ duration: 3.8, cast, cam: { x: 0, dz: 9.0, F: 1000, y: 1.2 }, zMid: 9.3 });
})();
