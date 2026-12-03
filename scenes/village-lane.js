/* ============================================================================
   STAGING (places2-lab): village-lane  -  a rider comes down the village lane at
   dusk while villagers cross at the well. [places2-lab]
   The set is village-dusk. The villagers are a crowd in period clothes
   (crowd.costume, CROWD.dress); the rider is the horse with a rider in a hooded
   cloak, walking toward the camera. A woman walks up the verge to the well; a man
   at the hay cart turns his head to watch the rider pass.
   Two shots: a wide down the lane from behind the cart, then a low medium-wide
   from the left verge with the low sun behind the rider.
   5 s at 24 fps.
   ========================================================================== */
(function () {
  'use strict';
  let WW = null;
  const riderHead = () => { const A = WW && WW.get('rider'); return A && A.skel ? A.skel.head : [0.4, 2.4, 14]; };
  window.SCENE = FILM.make({
    duration: 5.0,
    set: { name: 'village-dusk' },
    crowd: {
      n: 9, seed: 31, x0: -11.0, x1: -2.0, z0: 22.0, z1: 25.2, stagger: 1.4, duration: 6.0,
      costume: [{ costume: 'peasant-tunic', w: 3 }, { costume: 'headscarf-dress', w: 3 }, 'hooded-cloak', 'merchant-robe'],
    },
    cast: [
      { animal: 'horse', name: 'horse', coat: 'grey', x: 0.45, z: 21.0, th: -Math.PI / 2,
        rider: { name: 'rider', costume: 'hooded-cloak', body: { height: 1.76 } },
        perf: [{ type: 'move', path: [[0.35, 14.0], [0.2, 9.5]], speed: 1.7, v0: 1.7, stop: false }] },
      { name: 'carter', costume: 'peasant-tunic', look: { top: '#8a4a2e', legs: '#4a3a30' }, x: 3.55, z: 8.6, th: Math.PI * 0.62,
        perf: [{ type: 'hold', dur: 5.0, over: { lookW: (t) => SE.smooth(1.2, 2.2, t) * 0.9, lookAt: () => riderHead() } }] },
      { name: 'woman', costume: 'headscarf-dress', look: { top: '#34506e', scarf: '#d8c8a0', wrap: '#d8c8a0' }, x: -2.6, z: 9.0, th: Math.PI / 2,
        perf: [MOVES.walk({ to: [-2.9, 17.5], speed: 1.15 })] },
    ],
    shots: [
      { start: 0, end: 2.6, at: 0.0, cam: { from: { x: 0.9, y: 1.65, z: 0.2, yaw: 0.02, F: 860, py: 392 }, to: { x: 0.95, y: 1.62, z: 0.9, yaw: 0.025, F: 870, py: 392 }, ease: 'io' } },
      { start: 2.6, end: 5.0, at: 2.6, cam: { from: { x: -2.5, y: 1.25, z: 5.2, yaw: 0.3, F: 1120, py: 368 }, to: { x: -2.4, y: 1.25, z: 5.6, yaw: 0.27, F: 1120, py: 368 }, ease: 'io' } },
    ],
    init(W) { WW = W; },
  });
})();
