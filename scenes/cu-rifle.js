/* [closeup-lab] Rifle grip test: a soldier at low ready, then aiming, in a medium close shot from the side.
   The hands on the rifle (A.mx wR / wL) take the grip pose. */
(function () {
  'use strict';
  const M = MOVES;
  window.SCENE = FILM.make({
    duration: 3.6,
    set: { name: 'shore-dawn', z0: 14.5, palU: 0.62, posts: false, tuftZ0: 4, tuftZ1: 12 },
    cast: [{ name: 's', body: { height: 1.76 }, x: 0, z: 2.6, th: 0.25, items: [FILM.hold('rifle')],
      look: { skin: '#8a5434', top: '#4a5038', legs: '#3a3a30', sleeves: 'long', hair: '#1a1210', face: { expr: 'resolve' } },
      perf: M.seq(M.idle({ dur: 1.2 }), M.aim({ at: [12, 1.5, 6], hold: 1.6 })) }],
    shots: [{ closeups: true, start: 0, end: 3.6, at: 0, cam: { x: 0.25, y: 1.35, z: 0.55, yaw: 0.05, F: 1000, py: 330 } }],
  });
})();
