/* ============================================================================
   PROOF (port-back 2): market-crowd  -  a crowd from engine/crowd.js in mixed
   period clothes on the walled market.
   The crowd is FILM.make's own (spec.crowd): the same seed, numbers and window
   as scenes/h1-market.js builds by hand, but dressed by the engine: costume is a
   list to mix (weights w), and each person gets one of that costume's variants.
   The camera is h1-market's first shot, so frame 40 sits beside the lab's
   h1-market-f0040 (the same people on the same paths, dressed by the engine).
   2.75 s at 24 fps, one shot.
   ========================================================================== */
(function () {
  'use strict';
  window.SCENE = FILM.make({
    duration: 2.75,
    set: { name: 'walled-market' },
    crowd: {
      n: 18, seed: 23, x0: -17.5, x1: 1.0, z0: 7.2, z1: 11.4, stagger: 1.6, duration: 8.2,
      costume: [{ costume: 'headscarf-dress', w: 2 }, { costume: 'peasant-tunic', w: 3 }, 'merchant-robe', 'hooded-cloak'],
    },
    shots: [
      { start: 0, end: 2.75, at: 2.0, cam: { from: { x: 0.2, y: 1.75, z: -1.5, yaw: 0.0, F: 860, py: 410 }, to: { x: 0.35, y: 1.72, z: -0.9, yaw: 0.005, F: 860, py: 410 }, ease: 'io' } },
    ],
  });
})();
